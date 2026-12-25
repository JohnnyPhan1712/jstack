# Skills

**Find one:** use **find-skills**. It reads top candidates and compares them with existing skills, `SCOPE.md`, and `rejected.md` before proposing.

**Check one for safety:** use **skill-security**. Never run anything from the skill before this. Its score is a starting point: open each finding, then decide.

**Check compatibility before adopting:** confirm the skill works in every agent named in jstack's `SCOPE.md` (paths, slash commands, tools, and subagents, with no Cursor-only or harness-locked leftovers). State clearly anything that could not be run live.

**Take one into jstack:** follow `.agents/managing-skills.md` in the jstack repo.

**Write or change one:** use **writing-for-agents**. After a rough session with avoidable agent mistakes, suggest **retro** to fix the environment.

**Look for skills that overlap or are out of date:** suggest **skill-stocktake** and let the user start it. It takes 20 to 30 minutes.

**Test a skill.** In jstack follow the [approval procedure](../../../../../.agents/managing-skills.md#testing-for-trusted). The main agent designs and grades the tasks. Use two independent low-cost subagents per task, one with the candidate and one without. Keep the prompt, model, effort and tools equal. Run the pair in parallel when possible. Outside jstack, agree on the intended benefit and use two or three realistic requests. Report gains, correctness and regressions separately.

**When tuning jstack for Antigravity**, turn approved Codex or Claude Code work into observable checks. Compare both runs on Antigravity and report remaining gaps against the reference. Disclose missing live runs.

**Done when** Johnny has one recommendation per skill with evidence and limits. A tie alone leaves the benefit unproven. Only Johnny approves promotion or removal.
