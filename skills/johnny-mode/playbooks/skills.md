# Skills

## Tool gaps

1. Identify the blocked step. Check whether an existing connection just needs sign-in or narrower access. Otherwise search official directories, project docs and upstream sources yourself, using public terms. Check compatibility and safety before recommending anything. If search is unavailable, say what remains unverified.
2. Recommend the smallest fit. Prefer an official plugin or connector for platform integration, a project-local dependency or skill for one repo, or a global skill managed through CC Switch for recurring cross-project work without a suitable plugin. Avoid duplicate installations. Adding a skill to jstack is a separate decision.
3. Give the name, source link, benefit over current tools, installation scope, permissions, data exposure and cost. Ask for any missing approval before installing, signing in, granting access or spending. If the user must act, give the exact step. Continue independent work while waiting.
4. After setup, confirm this agent can use it and retry the blocked step on the real task. Report the evidence or remaining gap. Resume the original playbook.

## Skill management

The repository links below apply when working in a jstack checkout. For a standalone installation use the target project’s rules and the checks below. If a decision needs unavailable jstack records, leave it open and identify the missing evidence.

**Read a candidate:** When the built-in reader cannot get a public source, follow [source lookup](investigate.md#source-lookup). Keep the review incomplete until you can inspect the required files.

**Find one:** Search the catalog first, then inspect the strongest external candidates and their required files. Compare them with existing skills, `SCOPE.md`, and `rejected.md` before proposing one.

**Check one for safety:** use **skill-security**. Never run anything from the skill before this. Its score is a starting point: open each finding, then decide.

**Check compatibility before adopting:** confirm the skill works in every agent named in jstack's `SCOPE.md` (paths, slash commands, tools, and subagents, with no Cursor-only or harness-locked leftovers). State clearly anything that could not be run live.

**Choose the workflow.** For an existing external skill, follow [intake](../../../.agents/managing-skills.md#adding-a-skill). For a new skill, check that no existing one fits and follow [creation](../../../.agents/managing-skills.md#creating-a-skill). For an existing jstack skill, [save the original before editing](../../../.agents/managing-skills.md#changing-a-skill). Use **writing-for-agents** for new or revised instructions. For repeated mistakes use [correct](correct.md). To test whether instructions earn their context cost, use [no-prose](no-prose.md) before the revision comparison.

**Review skills that overlap or are out of date:** suggest **skill-stocktake** and let the user start it. It takes 20 to 30 minutes.

**Test a skill.** Use host authoring tools where available and validate the actual files, frontmatter, relative links, references, required helpers and optional fallbacks. For installed copies without repo rules, follow local policy and report gaps. In jstack use [the evidence and approval procedure](../../../.agents/managing-skills.md#testing-for-trusted).

For workflows inspect actual decisions including a blocked case. For measurable outputs run independent checks on real artifacts. For taste or uncertain attribution use independent blind versions with identical inputs, model, effort and tools. Verify technical quality before asking the user. A leak, tie or unmatched setup proves no winner. Never buy extra runs implicitly.

**When tuning jstack for Antigravity**, turn approved Codex or Claude Code work into observable checks. Check observed behavior on Antigravity and report remaining gaps against the reference. Disclose missing live runs.

**Done when** Johnny has one recommendation per skill with evidence and limits. A tie alone leaves the benefit unproven. Use [final review](../../../.agents/managing-skills.md#final-review) to promote a fully verified version under Johnny’s standing approval without asking again. Wait for any required personal judgment. Only Johnny decides removal.
