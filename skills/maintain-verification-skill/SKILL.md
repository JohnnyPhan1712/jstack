---
name: maintain-verification-skill
description: "Periodic pass that keeps a project's verification skill and feature map honest: one source review per feature file, a coordinator-led live pass and at most one authorized PR of proven corrections. Use for /maintain-verification-skill or \"audit the verify skill\"."
disable-model-invocation: true
---

# Maintain a verification skill

Run this command on its own with an existing project verification skill and feature map, including handwritten ones. Its generator is optional. If the map is missing, stop and suggest creation as a separate task.

Cover every feature file from source and exercise every feature live. Use the project's approved test surface and synthetic data. Separate the right to inspect, edit locally, push a named branch and open a draft or ready PR. This workflow grants no publication, messaging, merge or deployment rights.

## Outcomes

Report one outcome.

- **clean** — every feature got source and live coverage; nothing worth shipping. No branch, no PR.
- **changed** — every feature was covered and the corrections were verified. Report local results and any separately authorized PR.
- **blocked** — coverage could not finish or a correction could not be verified safely. Say what blocked it. No PR.

## Edit scope

Only edit the verification skill's own directory (its SKILL.md, features/, and any harness scripts it owns). Never edit product code during a run: a behavior the map describes that the app no longer does is either doc drift (fix the map) or a product regression (report it, don't paper over it in docs).

## Pass

0. **Locate the target.** Find the verification skill to maintain: the project-local skill whose body has launch/drive sections and a feature map (usually `.claude/skills/verify-*/` or `.agents/skills/verify-*/`). Resolve links to avoid duplicate copies. Several unresolved candidates → ask which one; none → stop and point at `/create-verification-skill` instead of inventing a target.

1. **Index hygiene.** Read the feature map README and glob its sibling files. List missing, extra, duplicate or dead entries. Verify drift before editing the index.

2. **Source wave.** When this workflow is authorized and the host and budget allow, assign one read-only subagent per feature file. Batch readers to the available slots. Give each its file, current revision, relevant source paths and the return format below. If unavailable or disallowed, do the same read-only review serially and disclose the lack of independent readers. Each reader explains the user-facing behavior from source, cites any likely documentation drift and returns one live verification recipe. Children never drive the app and never edit files. Return shape: feature summary / source entry points / likely drift or none / one recipe.

3. **Reconcile.** Require a source summary for every feature file. Merge overlapping recipes into as few app states as practical. Check cited source and intended behavior against this revision before changing any instructions. Reconcile missing or conflicting reports. Sweep recent churn for user-facing surfaces missing from the map — require a concrete source path before calling one missing.

4. **Live pass.** Required even when source looks clean. The coordinator owns all driving; follow the verification skill's own launch model — one long-lived instance driven serially for servers and UIs, or a fresh isolated session per drive for short-lived CLIs (the skill's Launch section decides, not this one). For each feature record action, observed result and relevant side effects. Exercise every feature at least once.

   - Never drive an instance you haven't health-checked since it last did something surprising — doctor before first drive, doctor on each fresh session where sessions are the unit, doctor again after any failed drive, and where doctor can't see the failure (a wedged UI state on a healthy process), reset to a known state or relaunch rather than hoping.
   - Evidence captured so far survives every cleanup, checked at its named location, not assumed.
   - Nothing a drive started outlives that drive's usefulness — failed-iteration residue is cleaned whether the session is stuck, exited, or shared (for a shared instance, clean the residue, not the instance).

   A doctor failure caused by skill drift is drift: fix it under edit scope and retry once — restart whatever the fix invalidated, nothing more — before calling the pass `blocked`. A feature that can't be reached is `verified-unreachable` only with the concrete prerequisite (auth, entitlement, OS, external state) and the route attempted; if the map omits that prerequisite, that's drift. Mark it untested. Incomplete required coverage stays blocked. Any harness fix from triage gets re-driven live before it ships. Keep the shared instance until all rechecks finish.

5. **Triage.** Wrong or missing user-POV description → doc drift, fix it. Working behavior the harness can't drive → harness gap, fix it; a harness fix follows the same helpers rule as generation (scripts executable, invocation documented in the skill body). App behavior that's actually broken → product gap; record it for the user, keep it out of this PR.

6. **Verify and hand off.** Replay corrected steps from a fresh state. When an isolated known-broken fixture is available, verify that the revised checks still catch the defect and that a valid build passes. Preserve the failed evidence and distinguish an unavailable negative check from a pass. Re-read every changed file and recheck the revision and edit scope. Tear down only the resources created for this run, including on failure or interruption, and verify the evidence survives at the named location. Choose the [outcome](#outcomes) supported by that coverage and evidence.

7. **Publication.** Only for changed, follow the project's Git workflow. Save independent local corrections when permitted. Group only verified maintenance changes into a single PR. Without the necessary push and PR grants, keep the changes and draft local and report publication pending. Never open a PR for clean or blocked work. Do not include product fixes.

Keep concise run notes (features covered, unreachable prerequisites, confirmed drift, outcome) in a scratch location; don't commit them.
