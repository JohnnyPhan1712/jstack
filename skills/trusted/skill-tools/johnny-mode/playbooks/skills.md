# Skills

**Read a candidate:** When the built-in reader cannot get a public source, follow [source lookup](investigate.md#source-lookup). Keep the review incomplete until you can inspect the required files.

**Find one:** Search the catalog first, then inspect the strongest external candidates and their required files. Compare them with existing skills, `SCOPE.md`, and `rejected.md` before proposing one.

**Check one for safety:** use **skill-security**. Never run anything from the skill before this. Its score is a starting point: open each finding, then decide.

**Check compatibility before adopting:** confirm the skill works in every agent named in jstack's `SCOPE.md` (paths, slash commands, tools, and subagents, with no Cursor-only or harness-locked leftovers). State clearly anything that could not be run live.

**Choose the workflow.** For an existing external skill, follow [intake](../../../../../.agents/managing-skills.md#adding-a-skill). For a new skill, check that no existing one fits and follow [creation](../../../../../.agents/managing-skills.md#creating-a-skill). For an existing jstack skill, [save the original before editing](../../../../../.agents/managing-skills.md#changing-a-skill). Use **writing-for-agents** for new or revised instructions. For repeated mistakes use [correct](correct.md). To test whether instructions earn their context cost, use [no-prose](no-prose.md) before the revision comparison.

**Review skills that overlap or are out of date:** suggest **skill-stocktake** and let the user start it. It takes 20 to 30 minutes.

**Test a skill.** In jstack follow the [approval procedure](../../../../../.agents/managing-skills.md#testing-for-trusted). The main agent designs and grades the tasks. Use two independent low-cost subagents per task, comparing a new skill to no skill or a revision to the saved original. Keep the prompt, model, effort and tools equal. Run the pair in parallel when possible. Outside jstack, agree on the intended benefit and use two or three realistic requests. Report gains, correctness and regressions separately.

**When tuning jstack for Antigravity**, turn approved Codex or Claude Code work into observable checks. Compare both runs on Antigravity and report remaining gaps against the reference. Disclose missing live runs.

**Done when** Johnny has one recommendation per skill with evidence and limits. A tie alone leaves the benefit unproven. Use [final review](../../../../../.agents/managing-skills.md#final-review) to promote a fully verified version under Johnny’s standing approval without asking again. Wait for any required personal judgment. Only Johnny decides removal.
