// Local evidence lives in ignored scratch/. Only an approved summary travels with a skill.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const kinds = { better: { jobs: 2, outcome: 'blind-win' }, easier: { jobs: 3, outcome: 'keep' } };
const agents = ['claude', 'antigravity', 'chatgpt', 'codex'];
const text = v => typeof v === 'string' && v.trim().length > 0;
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const date = v => /^\d{4}-\d\d-\d\d$/.test(v) && v <= today && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().startsWith(v);
const read = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const folders = dir => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name) : [];

// A shelf move or review date alone preserves the evidence. Local edits invalidate it.
export function versionOf(dir) {
  const hash = createHash('sha256');
  function visit(sub) {
    for (const name of fs.readdirSync(path.join(dir, sub)).sort()) {
      if (name === '__pycache__') continue;
      const file = sub + name;
      const full = path.join(dir, file);
      const stat = fs.lstatSync(full);
      if (stat.isDirectory()) { visit(file + '/'); continue; }
      if (!stat.isFile()) throw new Error('Unexpected link in skill: ' + file);
      let bytes;
      if (file === 'source.json') {
        const { reviewed_at, trust, ...source } = read(full);
        bytes = Buffer.from(JSON.stringify(source));
      } else bytes = fs.readFileSync(full);
      hash.update(JSON.stringify([file, bytes.length])).update(bytes);
    }
  }
  visit('');
  return hash.digest('hex');
}

export function skillNames(needs, requiredOnly = false) {
  if (!Array.isArray(needs)) return [];
  return needs.flatMap(line => {
    const match = typeof line === 'string' && line.match(/^(Skills?|Optional skills?):\s*(.+)$/);
    if (!match || (requiredOnly && match[1].startsWith('Optional'))) return [];
    return match[2].split(',').map(n => n.trim()).filter(Boolean);
  });
}

export function dependencyProblems(needs, skills) {
  return skillNames(needs, true).filter(n => skills.get(n)?.shelf !== 'trusted')
    .map(n => 'requires ' + n + ' (' + (skills.get(n)?.shelf ?? 'missing') + ')');
}

export function approvalErrors(trust, version) {
  if (!trust || !Object.hasOwn(kinds, trust.kind)) return ['missing trust record or unknown kind'];
  const rule = kinds[trust.kind];
  const errors = [];
  if (trust.version !== version) errors.push('skill changed since approval, retest in trial');
  if (!date(trust.approved_at)) errors.push('missing Johnny approval date');
  if (!Number.isInteger(trust.jobs) || trust.jobs < rule.jobs || trust.outcome !== rule.outcome || !text(trust.summary))
    errors.push('missing qualifying result or evidence summary');
  return errors;
}

export function assess(record, version, deps, hasEvidence = text) {
  if (!record) return { state: 'unstarted', missing: deps };
  if (record.version !== version) return { state: 'blocked', missing: ['changed version, retest'] };
  if (!Object.hasOwn(kinds, record.kind) || !Array.isArray(record.jobs) || !Array.isArray(record.issues))
    return { state: 'blocked', missing: ['invalid record'] };
  const { jobs, kind, comparison: c } = record;
  const blockers = [...deps, ...record.issues];
  const missing = [...blockers];
  const passed = check => check?.passed === true && text(check.evidence) && hasEvidence(check.evidence);
  const good = jobs.filter(j => passed(j) && date(j.date) && text(j.task) &&
    (kind === 'better' || (j.real === true && text(j.repeats))));
  const count = new Set(good.map(j => j.task.trim().toLowerCase())).size;
  const minimum = kinds[kind].jobs;
  if (!text(record.target)) missing.push('goal and pass criteria');
  if (count < minimum) missing.push(count + '/' + minimum + (kind === 'better' ? ' jobs' : ' real jobs'));
  if (!passed(record.scope)) missing.push('scope check');
  if (!passed(record.group)) missing.push('trusted-only run');
  for (const agent of agents)
    if (!['live', 'static'].includes(record.compatibility?.[agent])) missing.push('check ' + agent);
  if (kind === 'better' && !(text(c?.pilot) && Number.isInteger(c.pairs) && c.pairs >= 2 &&
    c.verified === true && c.independent === true && c.forward === 'win' && c.reverse === 'win' &&
    c.aboveNoise === true && text(c.evidence) && hasEvidence(c.evidence))) missing.push('verified blind win in both orders');
  return { state: blockers.length ? 'blocked' : missing.length ? 'collecting' : 'ready', missing, count };
}

const trials = path.join(root, 'scratch', 'trials');
function localEvidence(ref) {
  if (path.isAbsolute(ref) || ref.split(/[\\/]/).includes('..')) return false;
  try {
    const file = fs.realpathSync(path.join(trials, ref));
    const stat = fs.statSync(file);
    return file.startsWith(fs.realpathSync(trials) + path.sep) && stat.isFile() && stat.size > 0;
  } catch { return false; }
}

function main(args) {
  const skills = new Map();
  for (const shelf of ['trial', 'trusted']) {
    const base = path.join(root, 'skills', shelf);
    for (const topic of folders(base)) for (const name of folders(path.join(base, topic))) {
      const dir = path.join(base, topic, name);
      skills.set(name, { dir, shelf, source: read(path.join(dir, 'source.json')) });
    }
  }
  const [action, name, kind, target] = args;
  const start = action === '--start';
  if (start && (args.length !== 4 || !Object.hasOwn(kinds, kind) || !text(target)))
    throw new Error('Usage: node scripts/trials.mjs --start <name> better|easier "<goal and pass criteria>"');
  const names = start ? [name] : args.length ? args : [...skills.keys()].filter(n => skills.get(n).shelf === 'trial');
  const counts = {};
  for (const n of names) {
    const skill = skills.get(n);
    if (skill?.shelf !== 'trial') throw new Error('Not in trial: ' + n);
    const file = path.join(trials, n, 'trial.json');
    const version = versionOf(skill.dir);
    if (start) {
      const record = { version, kind, target, jobs: [], issues: [],
        scope: { passed: false, evidence: '' }, group: { passed: false, evidence: '' },
        compatibility: Object.fromEntries(agents.map(a => [a, ''])),
        ...(kind === 'better' && { comparison: { pilot: '', pairs: 0, verified: false, independent: false,
          forward: '', reverse: '', aboveNoise: false, evidence: '' } }) };
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n', { flag: 'wx' });
    }
    let record = null;
    if (fs.existsSync(file)) {
      try { record = read(file); }
      catch { record = {}; }
      if (!record?.version) {
        console.log(n + ' | blocked | unreadable or invalid trial.json');
        counts.blocked = (counts.blocked ?? 0) + 1;
        process.exitCode = 1;
        continue;
      }
    }
    const result = assess(record, version, dependencyProblems(skill.source.needs, skills), localEvidence);
    counts[result.state] = (counts[result.state] ?? 0) + 1;
    if (record || args.length) console.log(n + ' | ' + result.state + ' | ' +
      (result.missing.join(', ') || (record ? result.count + ' jobs, needs Johnny’s decision' : 'no record')));
  }
  console.log(Object.entries(counts).map(([k, v]) => k + ': ' + v).join(', '));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
