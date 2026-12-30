import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { versionOf, reviewDue, scratchDir } from './trials.mjs';
import { prepare, summarize } from './no-prose.mjs';
import { syncCatalog } from './sync-catalog.mjs';
import { references } from './issue-status.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, approvalErrors, dependencyProblems } from './trials.mjs';

test('issue review uses exact reference lines and the latest commit per issue', () => {
  const log = 'abc1234\nTitle #2\n\nRefs: #18\nRefs: #1\0\ndef5678\nRefs: #1\nRefs: #4 extra\n\0';
  assert.deepEqual([...references(log)], [[18, 'abc1234'], [1, 'abc1234']]);
  assert.equal(references('').size, 0);
});

test('catalog keeps topics and descriptions, repairs links and derives trials and unique sources', () => {
  const table = ['<tr><th colspan="2" align="left">Planning</th></tr>',
    '<tr><td><code>example</code></td><td>Track work</td></tr>', '<!-- derived -->', '<!-- /derived -->'].join('\r\n');
  const skills = new Map(['example', 'johnny-mode'].map(name =>
    [name, { name, status: 'trial', source: { repo: 'https://github.com/a/b' } }]));
  const result = syncCatalog(table, skills);
  assert.match(result, /Planning.*\r\n.*skills\/example\/SKILL.md.*docs\/skills\/example.md.*Track work/);
  assert.match(result, /In trial.*example.*johnny-mode/);
  assert.equal(result.split('https://github.com/a/b').length, 2);
  assert.equal(syncCatalog(result, skills), result);
  skills.get('example').status = 'trusted';
  const one = syncCatalog(result, skills);
  assert.doesNotMatch(one, /In trial.*example/);
  skills.get('johnny-mode').status = 'trusted';
  assert.match(syncCatalog(one, skills), /No skills in trial/);
  assert.throws(() => syncCatalog('', skills), /derived/);
});

test('review reminders start on the six-month anniversary, including month ends', () => {
  assert.equal(reviewDue('2023-08-31', '2024-02-28'), false);
  assert.equal(reviewDue('2023-08-31', '2024-02-29'), true);
  assert.equal(reviewDue('2024-08-31', '2025-02-28'), true);
  assert.equal(reviewDue(null), false);
});

test('audit workspaces exclude parent rules, sibling variants and answer keys', t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-test-'));
  t.after(() => fs.rmSync(temp, { recursive: true }));
  const input = path.join(temp, 'input');
  fs.mkdirSync(input);
  for (const f of ['task.txt', 'full.md', 'domain.md', 'minimal.md', 'answers.txt', 'AGENTS.md'])
    fs.writeFileSync(path.join(input, f), f);
  assert.throws(() => prepare(input, input), /Inherited project/);
  const runs = prepare(input, temp);
  assert.equal(new Set(runs.map(r => r.dir)).size, 9);
  for (const { arm, dir } of runs) {
    assert.deepEqual(fs.readdirSync(dir).sort(), ['AGENTS.md', 'task.txt']);
    assert.equal(fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8'), arm + '.md');
    assert.equal(fs.readFileSync(path.join(dir, 'task.txt'), 'utf8'), 'task.txt');
  }
});

test('instruction audits reject incomplete runs and block cuts on leaks or lost probes', () => {
  const runs = ['full', 'domain', 'minimal'].flatMap(arm =>
    [0, 1, 2].map(i => ({ id: arm + i, arm, bits: '11', inherited: false, crossRead: false })));
  const card = { runs, probes: ['path', 'language'], threshold: 2,
    isolated: true, transcripts: true, independent: true };
  assert.equal(summarize(card).groups.domain.candidate, true);
  for (const field of ['inherited', 'crossRead']) {
    for (const value of [true, undefined]) {
      const result = summarize({ ...card, runs: [{ ...runs[0], [field]: value }, ...runs.slice(1)] });
      assert.deepEqual(result.unverified, ['full0']);
      assert.equal(result.groups.domain.candidate, false);
    }
  }
  for (const key of ['isolated', 'transcripts', 'independent'])
    assert.equal(summarize({ ...card, [key]: false }).groups.domain.candidate, false);
  runs[3].bits = '01';
  const { domain } = summarize(card).groups;
  assert.equal(domain.median, 2);
  assert.deepEqual(domain.lost, ['path']);
  assert.equal(domain.candidate, false);
  assert.throws(() => summarize({ ...card, runs: runs.slice(1) }));
  assert.throws(() => summarize({ ...card, runs: runs.map(r => ({ ...r, id: 'x' })) }));
  assert.throws(() => summarize({ ...card, runs: runs.map(r => ({ ...r, arm: 'full' })) }));
});

const job = (task) => ({ task, date: '2024-12-25', evidence: 'run ' + task, passed: true, model: 'small', effort: 'low',
  mode: 'live', matched: true, independent: true, without: 'manual steps', withSkill: 'automated steps', verified: true, benefit: 'win', judge: 'agent' });
const common = {
  version: 'a'.repeat(64), kind: 'better', target: 'Find more confirmed bugs',
  jobs: [job('a'), job('b')], issues: [], scope: { passed: true, evidence: 'scope.md' },
  group: { passed: true, evidence: 'group.md' },
  compatibility: { claude: 'live', antigravity: 'live', chatgpt: 'static', codex: 'live' },
};
const state = (extra = {}, deps = []) => assess({ ...common, ...extra }, common.version, deps).state;

for (const kind of ['better', 'easier']) test(kind + ' requires two or three verified comparisons and a gain', () => {
  const check = jobs => state({ kind, jobs });
  const tie = { ...job('a'), benefit: 'tie' };
  assert.equal(check([tie, job('b')]), 'ready');
  assert.equal(check([...common.jobs, job('c')]), 'ready');
  for (const jobs of [[job('a')], [job('a'), job(' A ')], [tie, { ...tie, task: 'b' }],
    [...common.jobs, job('c'), job('d')]]) assert.notEqual(check(jobs), 'ready');
  for (const patch of [{ mode: 'simulation' }, { mode: 'static' }, { matched: false }, { independent: false }, { verified: false }, { model: '' }, { effort: '' }, { without: '' },
    { withSkill: '' }, { passed: false }, { benefit: 'loss' }, { evidence: '' }, { date: 'wrong' }])
    assert.notEqual(check([...common.jobs, { ...job('c'), ...patch }]), 'ready');
  assert.notEqual(state({ compatibility: {} }), 'ready');
});

test('personal comparisons wait for Johnny even when technical checks pass', () => {
  const check = patch => state({ jobs: [job('a'), { ...job('b'), judge: 'johnny', blind: true, independent: true, matched: true, ...patch }] });
  assert.equal(check({ judge: undefined }), 'collecting');
  assert.equal(check({}), 'collecting');
  assert.equal(check({ johnnyVerdict: 'win' }), 'ready');
  for (const flag of ['blind', 'independent', 'matched'])
    assert.notEqual(check({ johnnyVerdict: 'win', [flag]: false }), 'ready');
  assert.equal(check({ johnnyVerdict: 'tie', benefit: 'tie' }), 'ready');
  assert.equal(check({ johnnyVerdict: 'tie' }), 'blocked');
  assert.equal(check({ johnnyVerdict: 'loss', benefit: 'loss' }), 'blocked');
  assert.equal(check({ passed: false }), 'blocked');
});

test('missing, changed or blocked evidence cannot reach review', () => {
  assert.equal(assess(null, common.version, []).state, 'unstarted');
  assert.equal(state({ version: 'old' }), 'blocked');
  assert.equal(state({ comparison: { pairs: 2 } }), 'blocked');
  assert.equal(state({ issues: ['broken mobile flow'] }), 'blocked');
  assert.equal(state({}, ['missing helper']), 'blocked');
  assert.notEqual(state({ kind: 'other' }), 'ready');
  assert.notEqual(state({ scope: 'failed', group: 'not run' }), 'ready');
  assert.notEqual(state({ group: { passed: false, evidence: 'failed.md' } }), 'ready');
  assert.notEqual(assess(common, common.version, [], file => file !== 'run a').state, 'ready');
});

test('a required dependency must be trusted, an optional route can be absent', () => {
  const skills = new Map([['helper', { status: 'trial' }]]);
  assert.deepEqual(dependencyProblems(['Optional skills: helper'], skills), []);
  assert.equal(dependencyProblems(['Skills: helper, missing'], skills).length, 2);
  skills.get('helper').status = 'trusted';
  assert.deepEqual(dependencyProblems(['Skill: helper'], skills), []);
});

test('readiness still requires a version-specific approval record', () => {
  const receipt = { version: common.version, kind: 'better', jobs: 2, outcome: 'improved',
    approved_at: '2024-12-25', summary: 'Found more verified bugs on two cases' };
  assert.deepEqual(approvalErrors(receipt, common.version), []);
  for (const change of [{ approved_at: null }, { approved_at: '2999-12-25' }, { version: 'old' }, { jobs: 1 }, { summary: '' },
    { kind: 'easier' }, { outcome: 'tie' }])
    assert.ok(approvalErrors({ ...receipt, ...change }, common.version).length);
  assert.ok(approvalErrors(null, common.version).length);
});

test('only editorial changes preserve the tested version', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-version-'));
  const source = path.join(dir, 'source.json');
  const skill = path.join(dir, 'SKILL.md');
  t.after(() => { fs.unlinkSync(source); fs.unlinkSync(skill); fs.rmdirSync(dir); });
  fs.writeFileSync(skill, 'initial');
  const set = fields => fs.writeFileSync(source, JSON.stringify({ needs: [], ...fields }));
  set({ status: 'trial', changes: ['first'] });
  const version = versionOf(dir);
  set({ status: 'trusted', changes: ['reworded'], reviewed_at: '2025-01-01', trust: {} });
  assert.equal(versionOf(dir), version);
  set({ needs: ['Skill: helper'] });
  assert.notEqual(versionOf(dir), version);
  set({});
  fs.writeFileSync(skill, 'different instructions');
  assert.notEqual(versionOf(dir), version);
});

test('direct approval from use is limited to the router and approved UI review version', () => {
  const receipt = { kind: 'easier', outcome: 'owner-use', approved_at: '2025-01-01',
    version: common.version, summary: 'Used and approved by the owner' };
  const errors = (patch, name = 'johnny-mode') =>
    approvalErrors({ ...receipt, ...patch }, common.version, name);
  assert.ok(errors({}).length);
  const old = '7d6568cfffed5d1d50583165edf4b4a6a41edf982460b80ce4690ca3b93fb385';
  assert.deepEqual(approvalErrors({ ...receipt, version: old }, old, 'johnny-mode'), []);
  assert.ok(errors({}, 'other').length);
  const version = 'dc87700427fa1b82a21be11d40971979f977c259dc3b1b73d5f84c89aaf2ed41';
  const ui = { ...receipt, version, kind: 'better' };
  assert.deepEqual(approvalErrors(ui, version, 'impeccable'), []);
  assert.ok(approvalErrors({ ...ui, version: 'new' }, 'new', 'impeccable').length);
  assert.ok(approvalErrors(ui, version, 'other').length);
  assert.ok(approvalErrors({ ...ui, jobs: 2 }, version, 'impeccable').length);
  for (const patch of [{ kind: 'better' }, { version: 'old' }, { jobs: 2 },
    { approved_at: null }, { summary: '' }]) assert.ok(errors(patch).length);
});

test('revisions must fix the original failure, generalize and preserve working behavior', () => {
  const jobs = ['failure', 'transfer', 'regression'].map(role => ({
    ...job(role), role, before: 'original result', without: undefined,
    benefit: role === 'failure' ? 'win' : 'tie'
  }));
  const check = patch => state({ baseline: 'b'.repeat(64), jobs, ...patch });
  assert.equal(check({}), 'ready');
  for (const baseline of [null, '', common.version, 'invalid']) assert.equal(check({ baseline }), 'blocked');
  assert.notEqual(check({ jobs: jobs.slice(0, 2) }), 'ready');
  for (const patch of [{ role: 'transfer' }, { before: '' }, { passed: false }, { benefit: 'loss' }])
    assert.notEqual(check({ jobs: [...jobs.slice(0, 2), { ...jobs[2], ...patch }] }), 'ready');
  assert.notEqual(check({ jobs: [{ ...jobs[0], benefit: 'tie' }, { ...jobs[1], benefit: 'win' }, jobs[2]] }), 'ready');
});

test('snapshot and revision CLI preserve evidence and detect a modified baseline', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-revision-'));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const skill = path.join(dir, 'skills/example');
  const trials = path.join(dir, 'scratch/trials/example');
  const script = path.join(dir, 'scripts/trials.mjs');
  fs.mkdirSync(path.dirname(script), { recursive: true });
  fs.mkdirSync(skill, { recursive: true });
  fs.copyFileSync(new URL('./trials.mjs', import.meta.url), script);
  fs.writeFileSync(path.join(skill, 'source.json'), '{}');
  const body = path.join(skill, 'SKILL.md');
  fs.writeFileSync(body, 'original');
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  for (const metadata of [{}, { status: 'review' }, { status: 'unknown' }]) {
    fs.writeFileSync(path.join(skill, 'source.json'), JSON.stringify(metadata));
    assert.match(run().stderr, /status must be trial or trusted/);
  }
  fs.writeFileSync(path.join(skill, 'source.json'), JSON.stringify({ status: 'trial' }));
  assert.equal(run('--start', 'example', 'better', 'goal').status, 0);
  const file = path.join(trials, 'trial.json');
  const first = fs.readFileSync(file, 'utf8');
  const hash = run('--snapshot', 'example').stdout.trim();
  assert.equal(hash, versionOf(skill));
  const improve = () => run('--improve', 'example', 'better', 'goal', hash);
  assert.notEqual(improve().status, 0);
  fs.writeFileSync(body, 'revised');
  assert.equal(improve().status, 0);
  assert.equal(fs.readFileSync(path.join(trials, 'versions', hash + '.json'), 'utf8'), first);
  assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).baseline, hash);
  assert.notEqual(improve().status, 0);
  fs.writeFileSync(path.join(trials, 'versions', hash, 'SKILL.md'), 'edited');
  assert.match(run('example').stdout, /blocked .*original snapshot changed/);
});

test('linked worktrees share the main checkout scratch, other copies keep their own', t => {
  const base = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-scratch-')));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  // A commit hook sets GIT_DIR and friends. Keep them away from this throwaway repo.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const main = path.join(base, 'main');
  const linked = path.join(base, 'linked');
  const git = (...args) => {
    const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-C', main, ...args], { encoding: 'utf8', env });
    assert.equal(r.status, 0, r.stderr);
  };
  fs.mkdirSync(main);
  git('init', '-q');
  git('commit', '-q', '--allow-empty', '-m', 'init');
  git('worktree', 'add', '-q', '-b', 'feat', linked);
  const shared = path.join(main, 'scratch');
  assert.equal(path.resolve(scratchDir(main)), shared);
  assert.equal(path.resolve(scratchDir(linked)), shared);
  const copy = path.join(shared, 'copy');
  fs.mkdirSync(copy, { recursive: true });
  assert.equal(path.resolve(scratchDir(copy)), path.join(copy, 'scratch'));

  // The checker must read the private word list from the main checkout.
  const root = fileURLToPath(new URL('../', import.meta.url));
  for (const name of ['docs', '.agents', 'skills', 'scripts', '.githooks', '.github', 'AGENTS.md', 'CONTRIBUTING.md', 'README.md', 'SCOPE.md', 'LICENSE'])
    fs.cpSync(path.join(root, name), path.join(linked, name), { recursive: true });
  fs.writeFileSync(path.join(shared, 'private-words.txt'), 'zebrawordzz\n');
  fs.appendFileSync(path.join(linked, 'AGENTS.md'), '\nzebrawordzz\n');
  const r = spawnSync(process.execPath, [path.join(root, 'scripts/check.mjs'), linked], { encoding: 'utf8', env });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /AGENTS\.md.*private list/);
});

test('direct evidence needs observed behavior and a concrete benefit, without a second model run', () => {
  for (const method of ['workflow', 'objective']) {
    const jobs = common.jobs.map(j => ({ ...j, method, without: undefined, expected: 'unchanged total',
      observed: 'total matched', gain: 'caught rounding before export', mode: 'live' }));
    const check = patch => state({ jobs: jobs.map(j => ({ ...j, ...patch })) });
    assert.equal(check({}), 'ready');
    for (const bad of [{ expected: '' }, { observed: '' }, { gain: '' }, { mode: 'static' },
      { judge: 'johnny' }, { verified: false }, { benefit: 'tie' }, { method: 'guess' }])
      assert.notEqual(check(bad), 'ready');
    assert.notEqual(check({ mode: 'simulation' }), 'ready');
    assert.equal(state({ jobs: [jobs[0], { ...jobs[1], mode: 'simulation', benefit: 'tie' }] }), method === 'workflow' ? 'ready' : 'collecting');
    assert.notEqual(state({ jobs, baseline: 'b'.repeat(64) }), 'ready');
  }
});

test('detect broken helpers, resources and drift between otherwise valid guide and skill links', t => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const dest = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-links-'));
  t.after(() => fs.rmSync(dest, { recursive: true }));
  for (const name of ['docs', '.agents', 'skills', 'scripts', '.githooks', '.github', 'AGENTS.md', 'CONTRIBUTING.md', 'README.md', 'SCOPE.md', 'LICENSE'])
    fs.cpSync(path.join(root, name), path.join(dest, name), { recursive: true });
  const check = () => spawnSync(process.execPath, [path.join(root, 'scripts/check.mjs'), dest], { encoding: 'utf8' });
  const control = check();
  assert.equal(control.status, 0, control.stderr);
  const dir = path.join(dest, 'skills', 'automate-me');
  fs.appendFileSync(path.join(dir, 'SKILL.md'), '\nUse **ghost-skill**. Read `references/unknown.md` and [absent](gone.md).\n');
  const meta = path.join(dir, 'source.json');
  const src = JSON.parse(fs.readFileSync(meta, 'utf8'));
  src.needs = [];
  fs.writeFileSync(meta, JSON.stringify(src));
  const replace = (name, from, to) => {
    const file = path.join(dest, name);
    const value = fs.readFileSync(file, 'utf8');
    assert.ok(value.includes(from));
    fs.writeFileSync(file, value.replace(from, to));
  };
  replace('docs/guide/README.md', '02 ·', '01 ·');
  replace('docs/skills/johnny-mode.md', '/playbooks/feature.md)', '/playbooks/plan.md)');
  replace('skills/johnny-mode/SKILL.md', '(playbooks/skills.md)', '(playbooks/plan.md)');
  replace('docs/guide/principles.md', 'principle-laziness-protocol.md', 'principle-foundational-thinking.md');
  const broken = check();
  assert.equal(broken.status, 1);
  for (const fragment of ['declare helper "recall"', 'missing bundled reference', 'broken link: gone.md', 'unknown helper "ghost-skill"',
    'chapter sequence', 'playbook link: feature', 'playbook link: skills', 'principle link: principle-laziness-protocol'])
    assert.ok(broken.stderr.includes(fragment), broken.stderr);
});


test('web totals exclude skipped and broken links', () => {
  // Exercise the public command offline, including the no-gh path.
  const mock = `const statuses = new Map();
    globalThis.fetch = async url => {
      if (!statuses.has(url)) statuses.set(url, [429, 404][statuses.size] ?? 200);
      return { status: statuses.get(url) };
    };`;
  const script = fileURLToPath(new URL('./check.mjs', import.meta.url));
  const result = spawnSync(process.execPath,
    ['--import', 'data:text/javascript,' + encodeURIComponent(mock), script, '--links'],
    { encoding: 'utf8', env: { ...process.env, PATH: '', Path: '' } });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /does not open \(404\)/);
  assert.match(result.stdout, /site is limiting requests/);
  const counts = result.stdout.match(/(\d+)\/(\d+) web links opened/);
  assert.ok(counts, result.stdout);
  assert.equal(Number(counts[2]) - Number(counts[1]), 2);
});
