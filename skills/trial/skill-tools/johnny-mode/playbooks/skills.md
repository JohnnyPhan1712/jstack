# Skills

**Find one:** use **find-skills**. It reads top candidates and compares them with existing skills, `SCOPE.md`, and `rejected.md` before proposing.

**Check one for safety:** use **skill-security**. Never run anything from the skill before this. Its score is a starting point: open each finding, then decide.

**Check compatibility before adopting:** confirm the skill works in every agent named in jstack's `SCOPE.md` (paths, slash commands, tools, and subagents, with no Cursor-only or harness-locked leftovers). State clearly anything that could not be run live.

**Take one into jstack:** follow `.agents/managing-skills.md` in the jstack repo.

**Write or change one:** use **writing-for-agents**. After a rough session with avoidable agent mistakes, suggest **retro** to fix the environment.

**Look for skills that overlap or are out of date:** suggest **skill-stocktake** and let the user start it. It takes 20 to 30 minutes.

**Test whether one really helps.** In jstack, follow the [trial procedure](../../../../../.agents/managing-skills.md#testing-for-trusted). Use the agreed goal for the skill or batch. Elsewhere, agree on the goal before testing. Each kind has its own test:

- **Better results**, such as fewer bugs or a safer check: run the comparison below.
- **Easier work**, such as less to remember, type, or repeat: use the real-use check below.

**When tuning jstack for Antigravity**, extract acceptance checks from an approved Codex or Claude Code result. Run the comparison below on Antigravity with the same brief, inputs and model, varying only the guidance under test. Report separately what improved over its own baseline and which reference checks still fail. Without live runs, leave the improvement unverified.

**Comparison, for better results.** It takes several runs.

1. Write down first: the task, what a good result looks like, and how much better is enough. Grade what the skill is meant to add, not only what any good answer has.
2. Pick one or two tasks the user really does, worded the way they would say them. A prompt that already spells out what the skill teaches hides its effect.
3. Run a one-shot unassisted pilot baseline first. If working without the skill already hits the ceiling, raise the task's difficulty before running the full trial.
4. Run each task in fresh sessions, some with the skill and some without. Same task, same model. At least two of each. Do not mention a test. Save the exact prompts with the results.
5. Confirm from the record of each run that the skill was read when it should be, and not read when it should not.
6. Check facts first: does it work, is it right, how long did it take. Keep failed runs in the score. Give the results, unmarked, to an agent that ran none of them, and judge across two passes with swapped A/B order (if the verdict flips when order swaps, count it as a tie). Watch for verbosity bias. Only show the user working, unmarked options for taste or prose. Keep the originals and score any repairs separately.
7. Read every result yourself. If the difference is no bigger than between two runs of the same kind, say it is not proven. Not proven is not the same as useless.

**Real-use check, for easier work.**

1. Use the skill on about three real jobs, as they come up. Do not invent jobs for it.
2. After each one, record the date, job, proof, repeats or corrections, and any feedback already given. Leave missing feedback open for the final review. Silence never counts as approval.
3. If the user also wants a comparison, give the side without the skill the short request they would normally type, not a carefully written one. Count how much they had to add or repeat.
4. After about three uses, show the notes and ask whether they want to keep using it.

**Done when** you can say keep, change, or drop, with the results or notes to back it. A tie means keep testing, not drop.
