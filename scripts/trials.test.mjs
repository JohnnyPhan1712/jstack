import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { versionOf, reviewDue } from './trials.mjs';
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

test('catalog sync changes only the status of a promoted skill', () => {
  const row = '<tr><td><a href="skills/setup-issues/SKILL.md"><code>setup-issues</code></a></td><td>Track work</td><td>Only you</td><td>trial</td><td>Original</td></tr>';
  const other = row.replaceAll('setup-issues', 'other');
  const heading = '<tr><th colspan="5" align="left">Planning</th></tr>';
  const table = (...lines) => ['<tbody>', heading, ...lines, '</tbody>'].join('\r\n');
  const locations = [['trusted', 'setup-issues']];
  const result = syncCatalog(table(row, other), locations);
  assert.equal(result, table(row.replaceAll('trial', 'trusted'), other));
  assert.equal(syncCatalog(result, locations), result);
  assert.throws(() => syncCatalog(row, locations.concat(locations)));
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
  without: 'manual steps', withSkill: 'automated steps', verified: true, benefit: 'win', judge: 'agent' });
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
  for (const patch of [{ verified: false }, { model: '' }, { effort: '' }, { without: '' },
    { withSkill: '' }, { passed: false }, { benefit: 'loss' }, { evidence: '' }, { date: 'wrong' }])
    assert.notEqual(check([...common.jobs, { ...job('c'), ...patch }]), 'ready');
  assert.notEqual(state({ compatibility: {} }), 'ready');
});

test('personal comparisons wait for Johnny even when technical checks pass', () => {
  const check = patch => state({ jobs: [job('a'), { ...job('b'), judge: 'johnny', ...patch }] });
  assert.equal(check({ judge: undefined }), 'collecting');
  assert.equal(check({}), 'collecting');
  assert.equal(check({ johnnyVerdict: 'win' }), 'ready');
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

test('link preview includes trusted and trial skills and respects named rollouts', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-links-'));
  fs.mkdirSync(path.join(dir, 'scripts'));
  const script = path.join(dir, 'scripts', 'link-skills.mjs');
  fs.copyFileSync(new URL('./link-skills.mjs', import.meta.url), script);
  fs.copyFileSync(new URL('./trials.mjs', import.meta.url), path.join(path.dirname(script), 'trials.mjs'));
  fs.mkdirSync(path.join(dir, '.codex'));
  for (const status of ['trial', 'trusted']) {
    const target = path.join(dir, 'skills', status + '-example');
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, 'source.json'), JSON.stringify({ status }));
    fs.writeFileSync(path.join(target, 'SKILL.md'), 'example');
  }
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const preview = (...args) => spawnSync(process.execPath, [script, ...args], {
    env: { ...process.env, HOME: dir, USERPROFILE: dir }, encoding: 'utf8'
  });
  const all = preview();
  assert.equal(all.status, 0);
  for (const status of ['trusted', 'trial']) assert.match(all.stdout, new RegExp('\\+ ' + status + '-example'));
  assert.equal(preview('--check-linked').status, 0);
  assert.notEqual(preview('--check').status, 0);
  assert.doesNotMatch(preview('trial-example').stdout, /\+ trusted-example/);
});

test('fresh install links trusted and trial skills in three app homes and is idempotent', t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack install '));
  t.after(() => fs.rmSync(temp, { recursive: true }));
  const home = path.join(temp, 'profile');
  const repo = path.join(temp, 'repo');
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  const run = (...args) => spawnSync(process.execPath, args, { env, encoding: 'utf8' });
  assert.equal(run('-p', 'require("node:os").homedir()').stdout.trim(), home);
  for (const app of ['.claude', '.gemini/config', '.codex'])
    fs.mkdirSync(path.join(home, app), { recursive: true });
  const script = path.join(repo, 'scripts/link-skills.mjs');
  fs.mkdirSync(path.dirname(script), { recursive: true });
  fs.copyFileSync(new URL('./link-skills.mjs', import.meta.url), script);
  fs.copyFileSync(new URL('./trials.mjs', import.meta.url), path.join(path.dirname(script), 'trials.mjs'));
  for (const status of ['trusted', 'trial']) {
    const source = path.join(repo, 'skills', status + '-example');
    fs.mkdirSync(source, { recursive: true });
    fs.writeFileSync(path.join(source, 'source.json'), JSON.stringify({ status }));
    fs.writeFileSync(path.join(source, 'SKILL.md'), status);
  }
  const dirs = ['.claude/skills', '.gemini/config/skills', '.agents/skills'].map(p => path.join(home, p));
  assert.equal(run(script).status, 0);
  assert.ok(dirs.every(dir => !fs.existsSync(dir)));
  assert.equal(run(script, '--check').status, 1);
  assert.equal(run(script, '--apply').status, 0);
  assert.equal(run(script, '--check').status, 0);
  const link = path.join(dirs[0], 'trial-example');
  fs.unlinkSync(link);
  fs.symlinkSync(path.join(repo, 'skills', 'trial', 'trial-example'), link, 'junction');
  assert.equal(run(script, '--check-linked').status, 1);
  assert.equal(run(script, '--apply').status, 0);
  assert.equal(run(script, '--check-linked').status, 0);
  const again = run(script, '--apply');
  assert.equal(again.status, 0);
  assert.equal(again.stdout.match(/linked 0, removed 0 old, already right 2/g)?.length, 3);
  for (const dir of dirs) {
    assert.deepEqual(fs.readdirSync(dir), ['trial-example', 'trusted-example']);
    for (const status of ['trial', 'trusted'])
      assert.equal(fs.realpathSync(path.join(dir, status + '-example')),
        fs.realpathSync(path.join(repo, 'skills', status + '-example')));
  }
});

test('direct approval from use is limited to the router and approved UI review version', () => {
  const receipt = { kind: 'easier', outcome: 'owner-use', approved_at: '2025-01-01',
    version: common.version, summary: 'Used and approved by the owner' };
  const errors = (patch, name = 'johnny-mode') =>
    approvalErrors({ ...receipt, ...patch }, common.version, name);
  assert.deepEqual(errors({}), []);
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
