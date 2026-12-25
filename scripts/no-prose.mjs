// Prepare separate workspaces or summarize one task after blind grading.
import fs from 'node:fs';
import os from 'node:os';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const arms = ['full', 'domain', 'minimal'];

export function prepare(input, temp = os.tmpdir()) {
  const parent = fs.realpathSync(temp);
  for (let dir = parent; ; dir = path.dirname(dir)) {
    for (const name of ['.git', 'AGENTS.md', 'AGENTS.override.md', 'CLAUDE.md', 'GEMINI.md']) {
      if (fs.existsSync(path.join(dir, name))) throw Error('Inherited project context at ' + dir);
    }
    if (dir === path.dirname(dir)) break;
  }
  const sources = ['task.txt', ...arms.map(a => a + '.md')].map(name => {
    const file = path.join(input, name);
    if (!fs.lstatSync(file).isFile()) throw Error('Expected a regular file: ' + name);
    const text = fs.readFileSync(file, 'utf8');
    if (!text.trim()) throw Error('Empty input: ' + name);
    return text;
  });
  const [task, ...variants] = sources;
  if (new Set(variants.map(s => s.trim().replaceAll('\r\n', '\n'))).size !== 3)
    throw Error('Expected three distinct instruction sets');
  return arms.flatMap((arm, i) => Array.from({ length: 3 }, () => {
    const id = randomUUID();
    const dir = fs.mkdtempSync(path.join(parent, 'audit-'));
    fs.writeFileSync(path.join(dir, 'task.txt'), task);
    fs.writeFileSync(path.join(dir, 'AGENTS.md'), variants[i]);
    return { id, arm, dir };
  })).sort((a, b) => a.id.localeCompare(b.id));
}

export function summarize({ probes, runs, threshold, isolated, transcripts, independent }) {
  if (!Array.isArray(probes) || !probes.length || new Set(probes).size !== probes.length ||
      !probes.every(p => typeof p === 'string' && p.trim()) ||
      !Number.isInteger(threshold) || threshold < 1 || threshold > probes.length)
    throw Error('Specify distinct probes and a positive threshold within the score scale');
  if (!Array.isArray(runs) || runs.length !== 9 || new Set(runs.map(r => r.id)).size !== 9 ||
      runs.some(r => typeof r.id !== 'string' || !r.id.trim() || typeof r.bits !== 'string' ||
        r.bits.length !== probes.length || /[^01]/.test(r.bits)))
    throw Error('Provide nine distinct run IDs with one binary grade per probe');
  const groups = {};
  for (const arm of arms) {
    const rows = runs.filter(r => r.arm === arm);
    if (rows.length !== 3) throw Error('Need three runs per condition');
    const scores = rows.map(r => r.bits.split('1').length - 1).sort((a, b) => a - b);
    const passes = probes.map((_, i) => rows.filter(r => r.bits[i] === '1').length);
    groups[arm] = { scores, median: scores[1], passes };
  }
  const unverified = runs.filter(r => r.inherited !== false || r.crossRead !== false).map(r => r.id);
  const exploratory = unverified.length > 0 || [isolated, transcripts, independent].some(v => v !== true);
  for (const shorter of [groups.domain, groups.minimal]) {
    shorter.lost = probes.filter((_, i) => shorter.passes[i] < groups.full.passes[i]);
    shorter.candidate = !exploratory && !shorter.lost.length &&
      groups.full.median - shorter.median < threshold;
  }
  return { exploratory, unverified, probes, groups };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [, , action, dir] = process.argv;
    if (!action || (action === '--prepare' && !dir))
      throw Error('Usage: node scripts/no-prose.mjs <scorecard.json> | --prepare <input-dir>');
    const result = action === '--prepare' ? prepare(dir) : summarize(JSON.parse(fs.readFileSync(action, 'utf8')));
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
