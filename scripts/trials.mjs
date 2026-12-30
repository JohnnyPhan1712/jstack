// Local evidence lives in ignored scratch/. Only an approved summary travels with a skill.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const kinds = { better: 'improved', easier: 'simplified' };
const validCount = n => n === 2 || n === 3;
const agents = ['claude', 'antigravity', 'chatgpt', 'codex'];
const text = v => typeof v === 'string' && v.trim().length > 0;
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const date = v => /^\d{4}-\d\d-\d\d$/.test(v) && v <= today && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().startsWith(v);
const read = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const folders = dir => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name) : [];

// Ignore status, approval and editorial history. Hash instructions, dependencies and origin.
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
        const { status, reviewed_at, trust, changes, ...source } = read(full);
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
  return skillNames(needs, true).filter(n => skills.get(n)?.status !== 'trusted')
    .map(n => 'requires ' + n + ' (' + (skills.get(n)?.status ?? 'missing') + ')');
}

export function approvalErrors(trust, version, name) {
  if (!trust || !Object.hasOwn(kinds, trust.kind)) return ['missing trust record or unknown kind'];
  const rule = kinds[trust.kind];
  const errors = [];
  if (trust.version !== version) errors.push('skill changed since approval, retest in trial');
  if (!date(trust.approved_at)) errors.push('missing Johnny approval date');
  const ownerApproved = (name === 'johnny-mode' && trust.kind === 'easier' && [
    '7d6568cfffed5d1d50583165edf4b4a6a41edf982460b80ce4690ca3b93fb385',
    '0621f0f30609aea5a6a17573efc6b5567d76dc1a9b9e42079af17c219786ece3',
  ].includes(version)) ||
    (name === 'impeccable' && trust.kind === 'better' &&
      version === 'dc87700427fa1b82a21be11d40971979f977c259dc3b1b73d5f84c89aaf2ed41');
  const personal = ownerApproved &&
    trust.outcome === 'owner-use' && !Object.hasOwn(trust, 'jobs');
  const paired = validCount(trust.jobs) && trust.outcome === rule;
  if (!(personal || paired) || !text(trust.summary))
    errors.push('missing qualifying result or evidence summary');
  return errors;
}

export function assess(record, version, deps, hasEvidence = text) {
  if (!record) return { state: 'unstarted', missing: deps };
  if (record.comparison || (Array.isArray(record.jobs) && record.jobs.some(j => Object.hasOwn(j ?? {}, 'real'))))
    return { state: 'blocked', missing: ['legacy evidence, archive before testing'] };
  if (record.version !== version) return { state: 'blocked', missing: ['changed version, retest'] };
  if (!Object.hasOwn(kinds, record.kind) || !Array.isArray(record.jobs) || !Array.isArray(record.issues))
    return { state: 'blocked', missing: ['invalid record'] };
  const { jobs, baseline } = record;
  const updating = Object.hasOwn(record, 'baseline');
  if (updating && (!text(baseline) || !/^[a-f0-9]{64}$/.test(baseline) || baseline === version))
    return { state: 'blocked', missing: ['need a distinct original version'] };
  const blockers = [...deps, ...record.issues];
  const missing = [];
  const passed = check => check?.passed === true && text(check.evidence) && hasEvidence(check.evidence);
  for (const j of jobs) {
    if (!['agent', 'johnny'].includes(j?.judge)) missing.push('choose a judge for ' + (j?.task || 'comparison'));
    else if (j.judge === 'johnny' && j.passed !== false) {
      if (![j.blind, j.independent, j.matched].every(v => v === true))
        missing.push('verify blind, independent, matched conditions: ' + j.task);
      if (!['win', 'tie', 'loss'].includes(j.johnnyVerdict)) missing.push('waiting for Johnny: ' + j.task);
      else if (j.johnnyVerdict !== j.benefit) blockers.push('verdict mismatch: ' + j.task);
    }
  }
  if (updating) {
    for (const role of ['failure', 'transfer', 'regression']) {
      const matches = jobs.filter(j => j?.role === role);
      if (matches.length !== 1) missing.push('need one ' + role + ' case');
      else if (role === 'failure' && matches[0].benefit !== 'win')
        missing.push('show improvement on original failure');
    }
  }
  function conditions(j) {
    const method = j.method ?? 'pair';
    if (method === 'pair') return j.mode === 'live' && j.matched === true &&
      j.independent === true && text(updating ? j.before : j.without);
    if (!['workflow', 'objective'].includes(method) || j.judge !== 'agent') return false;
    if (j.mode !== 'live' && !(method === 'workflow' && j.mode === 'simulation')) return false;
    return text(j.expected) && text(j.observed) && (!updating || text(j.before)) &&
      (j.benefit !== 'win' || (j.mode === 'live' && text(j.gain)));
  }
  const good = jobs.filter(j => passed(j) && date(j.date) && text(j.task) &&
    text(j.model) && text(j.effort) && conditions(j) && text(j.withSkill) &&
    j.verified === true && ['win', 'tie'].includes(j.benefit));
  const count = new Set(good.map(j => j.task.trim().toLowerCase())).size;
  if (!text(record.target)) missing.push('goal and pass criteria');
  if (!validCount(jobs.length) || count !== jobs.length)
    missing.push(count + ' distinct passing cases, need ' + (updating ? '3' : '2 or 3') + ' and all cases complete');
  if (!good.some(j => j.benefit === 'win')) missing.push('demonstrated benefit');
  if (jobs.some(j => j?.passed === false || j?.benefit === 'loss')) blockers.push('failed task or regression');
  if (!passed(record.scope)) missing.push('scope check');
  if (!passed(record.group)) missing.push('trusted-only run');
  for (const agent of agents)
    if (!['live', 'static'].includes(record.compatibility?.[agent])) missing.push('check ' + agent);
  return { state: blockers.length ? 'blocked' : missing.length ? 'collecting' : 'ready', missing: [...blockers, ...missing], count };
}

// Linked worktrees share the main checkout's scratch, so removing one loses no notes.
// Only a linked worktree has a .git file. Other copies keep their own scratch.
export function scratchDir(base = root) {
  if (fs.statSync(path.join(base, '.git'), { throwIfNoEntry: false })?.isFile()) {
    const common = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'],
      { cwd: base, encoding: 'utf8' }).trim();
    if (path.basename(common) === '.git') return path.join(path.dirname(common), 'scratch');
  }
  return path.join(base, 'scratch');
}

const trials = path.join(scratchDir(), 'trials');
function localEvidence(ref) {
  if (path.isAbsolute(ref) || ref.split(/[\\/]/).includes('..')) return false;
  try {
    const file = fs.realpathSync(path.join(trials, ref));
    const stat = fs.statSync(file);
    return file.startsWith(fs.realpathSync(trials) + path.sep) && stat.isFile() && stat.size > 0;
  } catch { return false; }
}

// Calendar months, clamped to the last day of the target month.
export function reviewDue(reviewed, asOf = today) {
  if (!date(reviewed)) return false;
  const due = new Date(reviewed);
  const day = due.getUTCDate();
  due.setUTCMonth(due.getUTCMonth() + 7, 0);
  due.setUTCDate(Math.min(day, due.getUTCDate()));
  return due.toISOString().slice(0, 10) <= asOf;
}

export function readSkills(base = path.join(root, 'skills')) {
  const skills = new Map();
  for (const name of folders(base)) {
    const dir = path.join(base, name);
    const source = read(path.join(dir, 'source.json'));
    const status = source?.status;
    if (status !== 'trial' && status !== 'trusted')
      throw new Error(name + '/source.json: status must be trial or trusted');
    if (!fs.existsSync(path.join(dir, 'SKILL.md'))) throw new Error(name + ' has no SKILL.md');
    skills.set(name, { name, dir, status, source });
  }
  return skills;
}

function main(args) {
  const skills = readSkills();
  const [action, name, kind, target, baseline] = args;
  if (!action) {
    const due = [...skills].filter(([, s]) => reviewDue(s.source.reviewed_at));
    console.log('Due for review: ' + (due.map(([n]) => n).join(', ') || 'none'));
  }
  const updating = action === '--improve';
  if (action === '--snapshot') {
    const skill = skills.get(name);
    if (args.length !== 2 || !skill) throw new Error('Usage: --snapshot <skill>');
    const version = versionOf(skill.dir);
    const dest = path.join(trials, name, 'versions', version);
    if (!fs.existsSync(dest)) fs.cpSync(skill.dir, dest, { recursive: true, errorOnExist: true, force: false });
    if (versionOf(dest) !== version) throw new Error('Snapshot mismatch');
    console.log(version);
    return;
  }
  const start = action === '--start' || updating;
  if (start && (args.length !== (updating ? 5 : 4) || !Object.hasOwn(kinds, kind) || !text(target)))
    throw new Error('Usage: --start <name> better|easier "<goal>" or --improve <name> better|easier "<goal>" <original hash>');
  const names = start ? [name] : args.length ? args : [...skills.keys()].filter(n => skills.get(n).status === 'trial');
  const counts = {};
  for (const n of names) {
    const skill = skills.get(n);
    if (skill?.status !== 'trial') throw new Error('Not in trial: ' + n);
    const file = path.join(trials, n, 'trial.json');
    const version = versionOf(skill.dir);
    if (start) {
      const record = { version, kind, target, jobs: [], issues: [],
        scope: { passed: false, evidence: '' }, group: { passed: false, evidence: '' },
        compatibility: Object.fromEntries(agents.map(a => [a, ''])) };
      let replacing = false;
      if (updating) {
        if (!/^[a-f0-9]{64}$/.test(baseline) || baseline === version ||
            versionOf(path.join(trials, n, 'versions', baseline)) !== baseline)
          throw new Error('Expected a verified snapshot of a different version');
        record.baseline = baseline;
        if (fs.existsSync(file)) {
          const previous = read(file);
          if (previous.version !== baseline) throw new Error('Existing record does not match the snapshot');
          const archive = path.join(trials, n, 'versions', baseline + '.json');
          fs.copyFileSync(file, archive, fs.constants.COPYFILE_EXCL);
          replacing = true;
        }
      }
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n', { flag: replacing ? 'w' : 'wx' });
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
    const problems = dependencyProblems(skill.source.needs, skills);
    if (record && /^[a-f0-9]{64}$/.test(record.baseline)) {
      try {
        if (versionOf(path.join(trials, n, 'versions', record.baseline)) !== record.baseline)
          problems.push('original snapshot changed');
      } catch { problems.push('original snapshot unavailable'); }
    }
    const result = assess(record, version, problems, localEvidence);
    counts[result.state] = (counts[result.state] ?? 0) + 1;
    if (record || args.length) console.log(n + ' | ' + result.state + ' | ' +
      (result.missing.join(', ') || (record ? result.count + ' cases, verify evidence before promotion' : 'no record')));
  }
  console.log(Object.entries(counts).map(([k, v]) => k + ': ' + v).join(', '));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
