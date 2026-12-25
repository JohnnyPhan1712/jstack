// Summarize one task after blind grading. Never modify instructions.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
  for (const arm of ['full', 'domain', 'minimal']) {
    const rows = runs.filter(r => r.arm === arm);
    if (rows.length !== 3) throw Error('Need three runs per condition');
    const scores = rows.map(r => r.bits.split('1').length - 1).sort((a, b) => a - b);
    const passes = probes.map((_, i) => rows.filter(r => r.bits[i] === '1').length);
    groups[arm] = { scores, median: scores[1], passes };
  }
  const exploratory = [isolated, transcripts, independent].some(v => v !== true);
  for (const shorter of [groups.domain, groups.minimal]) {
    shorter.lost = probes.filter((_, i) => shorter.passes[i] < groups.full.passes[i]);
    shorter.candidate = !exploratory && !shorter.lost.length &&
      groups.full.median - shorter.median < threshold;
  }
  return { exploratory, probes, groups };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (!process.argv[2]) throw Error('Usage: node scripts/no-prose.mjs <scorecard.json>');
    console.log(JSON.stringify(summarize(JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
