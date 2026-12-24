# Letting agents run

How to get a lot done without watching every step. Based on [Lauren Tan's page on overnight work](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/07-overnight.md), which was written for code.

Grow in this order. Skipping ahead only produces unchecked work faster.

```text
one job, you watch  →  one job, it runs alone  →  several jobs at once
```

## Before you leave one alone

All four must be true:

- [ ] You have done this kind of job once, or watched an agent do it, so you know what good looks like.
- [ ] The agent has everything it needs: files, tools, access.
- [ ] Every step can be checked, and a failed check stops the work. For an app, [set up a way to test it](checking-the-result.md#give-each-app-a-way-to-be-tested) first.
- [ ] Mistakes you saw before now have a check or a tool that prevents them.

## What to say when you hand it over

```text
Move every page to the new layout, in a separate copy of the project.
Done means no page uses the old layout and every page opens without errors.
Make one small change at a time, check it, and keep a log of your decisions and why.
You may save your work without asking. Do not publish, delete data, or message anyone.
If you are stuck, stop and write down what you tried.
```

It covers what "done" means, where to work, what is allowed, and when to stop. "Work on this for four hours" is not a finish line: you get four hours of activity, not a result.

## When should it ask you?

| Kind of action | The agent should |
|---|---|
| Easy to undo: edit a copy, write a draft, split a task | Do it, then show you |
| Hard to undo: delete data, send messages, publish, spend money | Ask first, every time |
| What the product should be | Ask you. That choice is yours |

From [Never Block on the Human](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-never-block-on-the-human/SKILL.md). Spending money is our addition.

## When you come back

Read the decisions, not every line of work. Ask:

```text
Catch me up. What did you decide and why, what is the evidence, and what needs my attention?
```

## Several jobs at once

- **Pick jobs that do not depend on each other.**
- **Give each one its own copy** of the project, such as its own git worktree. Agents sharing one folder overwrite each other.
- **Have a different agent check the work.** The one that made it should not be the one that approves it.
- **Keep the final yes for yourself** until the checks have earned your trust.

Shipping many pull requests this way needs two more things: [a way for agents to test the app](checking-the-result.md#give-each-app-a-way-to-be-tested), and something that follows each pull request until it is merged. jstack has nothing for the second yet.
