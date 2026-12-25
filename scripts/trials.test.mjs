import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { versionOf } from './trials.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, approvalErrors, dependencyProblems } from './trials.mjs';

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
  const skills = new Map([['helper', { shelf: 'trial' }]]);
  assert.deepEqual(dependencyProblems(['Optional skills: helper'], skills), []);
  assert.equal(dependencyProblems(['Skills: helper, missing'], skills).length, 2);
  skills.get('helper').shelf = 'trusted';
  assert.deepEqual(dependencyProblems(['Skill: helper'], skills), []);
});

test('readiness never substitutes for an explicit, version-specific approval', () => {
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
  set({ changes: ['first'] });
  const version = versionOf(dir);
  set({ changes: ['reworded'], reviewed_at: '2025-01-01', trust: {} });
  assert.equal(versionOf(dir), version);
  set({ needs: ['Skill: helper'] });
  assert.notEqual(versionOf(dir), version);
  set({});
  fs.writeFileSync(skill, 'different instructions');
  assert.notEqual(versionOf(dir), version);
});

test('link preview includes only trusted skills and respects named rollouts', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jstack-links-'));
  fs.mkdirSync(path.join(dir, 'scripts'));
  const script = path.join(dir, 'scripts', 'link-skills.mjs');
  fs.copyFileSync(new URL('./link-skills.mjs', import.meta.url), script);
  fs.mkdirSync(path.join(dir, '.codex'));
  for (const shelf of ['review', 'trial', 'trusted']) {
    const target = path.join(dir, 'skills', shelf, 'topic', shelf + '-example');
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, 'SKILL.md'), 'example');
  }
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const preview = (...args) => spawnSync(process.execPath, [script, ...args], {
    env: { ...process.env, HOME: dir, USERPROFILE: dir }, encoding: 'utf8'
  });
  const all = preview();
  assert.equal(all.status, 0);
  assert.match(all.stdout, /\+ trusted-example/);
  assert.doesNotMatch(all.stdout, /\+ (review|trial)-example/);
  assert.doesNotMatch(preview('trial-example').stdout, /\+ trusted-example/);
});

test('direct approval from use is limited to the versioned personal router', () => {
  const receipt = { kind: 'easier', outcome: 'owner-use', approved_at: '2025-01-01',
    version: common.version, summary: 'Used and approved by the owner' };
  const errors = (patch, name = 'johnny-mode') =>
    approvalErrors({ ...receipt, ...patch }, common.version, name);
  assert.deepEqual(errors({}), []);
  assert.ok(errors({}, 'other').length);
  for (const patch of [{ kind: 'better' }, { version: 'old' }, { jobs: 2 },
    { approved_at: null }, { summary: '' }]) assert.ok(errors(patch).length);
});
