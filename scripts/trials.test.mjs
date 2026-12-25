import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, approvalErrors, dependencyProblems } from './trials.mjs';

const job = (task) => ({ task, date: '2024-12-25', evidence: 'run ' + task, passed: true, real: true, repeats: 'none' });
const common = {
  version: 'a'.repeat(64), kind: 'better', target: 'Find more confirmed bugs',
  jobs: [job('a'), job('b')], issues: [], scope: { passed: true, evidence: 'scope.md' },
  group: { passed: true, evidence: 'group.md' },
  compatibility: { claude: 'live', antigravity: 'live', chatgpt: 'static', codex: 'live' },
  comparison: { pilot: 'room to improve', pairs: 2, verified: true, independent: true,
    forward: 'win', reverse: 'win', evidence: 'two passes', aboveNoise: true },
};
const state = (extra = {}, deps = []) => assess({ ...common, ...extra }, common.version, deps).state;

test('review requires two distinct completed jobs, a verified win and both orders', () => {
  assert.equal(state(), 'ready');
  for (const change of [{ jobs: [job('a'), job('a')] }, { scope: '' }, { group: null },
    { compatibility: { codex: 'live' } }, { comparison: null },
    ...[{ reverse: 'tie' }, { forward: 'loss' }, { pairs: 1 }, { verified: false }, { independent: false },
      { aboveNoise: false }, { evidence: '' }].map(v => ({ comparison: { ...common.comparison, ...v } }))])
    assert.notEqual(state(change), 'ready');
});

test('real use needs three jobs, never counts a rehearsal or assumes feedback', () => {
  const jobs = [...common.jobs, job('c')];
  assert.equal(state({ kind: 'easier', jobs }), 'ready');
  for (const patch of [{ real: false }, { passed: false }, { repeats: '' }, { evidence: '' }, { date: 'wrong' }])
    assert.notEqual(state({ kind: 'easier', jobs: [...common.jobs, { ...job('c'), ...patch }] }), 'ready');
  assert.equal(common.jobs[0].verdict, undefined);
});

test('missing, changed or blocked evidence cannot reach review', () => {
  assert.equal(assess(null, common.version, []).state, 'unstarted');
  assert.equal(state({ version: 'old' }), 'blocked');
  assert.equal(state({ issues: ['broken mobile flow'] }), 'blocked');
  assert.equal(state({}, ['missing helper']), 'blocked');
  assert.notEqual(state({ kind: 'other' }), 'ready');
  assert.notEqual(state({ scope: 'failed', group: 'not run' }), 'ready');
  assert.notEqual(state({ group: { passed: false, evidence: 'failed.md' } }), 'ready');
  assert.notEqual(assess(common, common.version, [], file => file !== 'run a').state, 'ready');
  assert.notEqual(assess(common, common.version, [], file => file !== 'two passes').state, 'ready');
});

test('a required dependency must be trusted, an optional route can be absent', () => {
  const skills = new Map([['helper', { shelf: 'trial' }]]);
  assert.deepEqual(dependencyProblems(['Optional skills: helper'], skills), []);
  assert.equal(dependencyProblems(['Skills: helper, missing'], skills).length, 2);
  skills.get('helper').shelf = 'trusted';
  assert.deepEqual(dependencyProblems(['Skill: helper'], skills), []);
});

test('readiness never substitutes for an explicit, version-specific approval', () => {
  const receipt = { version: common.version, kind: 'better', jobs: 2, outcome: 'blind-win',
    approved_at: '2024-12-25', summary: 'Found more verified bugs in both orders' };
  assert.deepEqual(approvalErrors(receipt, common.version), []);
  for (const change of [{ approved_at: null }, { approved_at: '2999-12-25' }, { version: 'old' }, { jobs: 1 }, { summary: '' },
    { kind: 'easier' }, { outcome: 'tie' }])
    assert.ok(approvalErrors({ ...receipt, ...change }, common.version).length);
  assert.ok(approvalErrors(null, common.version).length);
});
