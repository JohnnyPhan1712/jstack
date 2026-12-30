# Issues

Work still to do, and skills to consider, live as GitHub issues of this repo. Use the `gh` CLI from inside the repo. There is no to-do file. Anything waiting for Johnny follows [the shared rule](../skills/johnny-mode/SKILL.md#work-waiting-for-the-user), with reports in `scratch/reports/`.

Made with [`setup-issues`](../skills/setup-issues/SKILL.md), from [Matt Pocock's template](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/issue-tracker-github.md).

## What goes in an issue

- **One problem per issue**, short enough for one screen.
- **Four parts:** the problem, what is already known, what to do next, and how to tell it is done.
- **Write it in Vietnamese**, because Johnny reads it and decides from it. Someone else may write in English.
- **No private details**, as in [AGENTS.md](../AGENTS.md). Issues are public.
- **Look for an open or closed issue about the same thing first.**
- **Attach [source labels](#source-labels) at creation**, alongside the state label. Verify both on the new issue.

In jstack only, Johnny authorizes relevant issue creation, status and evidence updates, labels and relationships. Read the latest comments, children and dependencies first. Preserve existing IDs, history, source labels and other people's text. Use the existing record for progress and decisions. Separate product problems from workflow improvements. Label only actionable work ready for an agent. Use sub-issues for independently verifiable outcomes and native blockers only for prerequisites. Keep steps within an issue.

Apply [Johnny's standing permission for verified completions](../skills/johnny-mode/SKILL.md#tracker). Get specific approval to change someone else's text, delete an issue or close outside that grant. A rejection, a commit or a label alone never grants it. Use neutral references and check indirect closure. Keep unrelated messages as unsent drafts. Re-read the result and record discrepancies.

## Matching work to issues

1. Before changing the repo, run `node scripts/issue-status.mjs` to list open issues and related commits. Read the completion criteria and comments of likely matches, including general tasks and older issues without references. If offline, report that the match is pending and retry before sharing.
2. For each related issue, put `Refs: #123` on its own line in the commit body with the actual number. A reference records work, never permission to close. Keep unrelated commits free of references.
3. At handoff, report each match with evidence and remaining criteria. Distinguish partial, done locally awaiting push, and verified on GitHub. The script uses available history and local tracking refs. It cannot infer completion from a title or a commit.
4. After a push or merge, verify the change on the default branch, re-read the issue and check dependencies. For a decision without code, verify the decision directly. Then follow [Tracker](../skills/johnny-mode/SKILL.md#tracker). Group any closures outside that permission for Johnny.

## Review milestones

Study one large skill collection at a time. Use one GitHub milestone per review round. Keep a [single skill](#a-skill-to-consider) in an issue. [Scope](../SCOPE.md) still limits what we take in.

1. **Queue.** Reuse the milestone if it exists. Give each new round a numbered Vietnamese title naming the source in review order. Mark it active or queued in its description. Record other leads without starting another review.
2. **Inventory.** When a round starts, link the exact upstream commit and directory. Use the description or an existing index issue to map the layout, setup, agents, skills, routing, playbooks, principles, scripts, automation and docs to decisions. Group related files. Mark gaps explicitly.
3. **Classify.** Search open and closed issues, comments and Git history. Assign each issue to the round whose question it answers. Keep all [source labels](#source-labels). Link comparisons from other rounds. Keep general maintenance, separate long-term trials and work on hold outside the milestone, with links from the review where relevant. Preserve issue state and relationships.
4. **Reconcile.** Before changing an earlier choice, link it and compare the new source with current jstack. Record the difference and why it matters. Keep the earlier evidence and mark what the new decision supersedes.
5. **Finish.** Verify every entry has an outcome and every adopted change passed its checks on the target branch. Resolve conflicts and link approved holds with reasons and conditions for revisiting. Summarize changes and exclusions, close the finished milestone, then start the next review. [Promotion](managing-skills.md#final-review) can continue separately. For a later round, link the previous one and review the changes since its pinned revision.

### Decision record

Use the existing issue's four parts. Link evidence where it lives and leave missing history marked unknown.

| Part | What to record |
|---|---|
| Problem | The question and how jstack worked before |
| Known | The original behavior with a pinned link, what stayed, changed or was added, and why |
| Next | The proposal or decision, who made it (Johnny or a delegated agent), and any follow-up |
| Done | The outcome, affected file, commit or PR, checks and limits. For a rejection or hold, give the reason and when to revisit |

An adaptation can reuse an idea without taking the skill. A hold leaves the [skill verdict](managing-skills.md#how-we-judge-a-skill) open. Link the skill's [source.json](managing-skills.md#sourcejson), [rejection](rejected.md) or [reference](references.md) as applicable.

## A skill to consider

- Title: `[Skill] <name>`. First line: `Link: <the original>`, with nothing else on it but other links to the same group.
- Say what was tested and what came out. When Johnny is choosing between unmarked versions, do not say which side made which.
- When Johnny decides, follow [the verification and approval steps](#matching-work-to-issues). With closure permission mark an accepted skill completed after it enters `trial`, or a rejected one not planned with its line in [rejected.md](rejected.md). For a group, account for every suggestion first.

## Labels

Every open issue has one state label. It says who acts next.

| Label | Meaning |
|---|---|
| `needs-triage` | Johnny needs to look at it |
| `needs-info` | Waiting for more information from the person who reported it. Use after an approved request. Recheck stale requests manually and obtain approval before closing |
| `ready-for-agent` | Fully described; an agent can do it without asking |
| `ready-for-human` | Johnny has to decide or do it |
| `wontfix` | Will not be done |

A new issue without one gets `needs-triage` [by itself](../.github/workflows/triage-label.yml).

### Progress labels

Keep these separate from the one state label. Use `status:local` for work on an unpublished branch, `status:trial` for a skill awaiting evidence and `status:deferred` for a hold. Recheck the state and progress labels when the branch lands, evidence changes or the hold ends. A label grants no permission.

### Source labels

This convention applies only to jstack. Keep it out of shared skills and project templates.

1. Identify the repositories whose work the issue evaluates, compares or adapts. Check the original links and each relevant skill's `source.json`. Ignore incidental links and mentions.
2. Use `source:pstack` for pstack inside `cursor/plugins` and `source:<owner>/<repo>` for other repositories, such as `source:mattpocock/skills`. Use `source:jstack` for Johnny's own requirements or decisions. Include every relevant source when comparing approaches. A link back to jstack alone does not count.
3. Reuse names from `gh label list --limit 200`. Create a missing label only for a confirmed source, under the same approval rule as other shared changes. Pass one `--label` per source to `gh issue create`. Read back the labels and add any missing ones. Keep source labels when changing state or closing an issue.

## Commands

- **What an agent can start:** `gh issue list --label ready-for-agent --search "-is:blocked"`
- **Read:** `gh issue view <number> --json title,body,labels,comments`
- **Create** (example for a comparison): `gh issue create --title "..." --label ready-for-human --label source:pstack --label source:mattpocock/skills --body-file <file>`
- **One waits for another:** `gh issue edit <number> --add-blocked-by <number>`
- **Change the state:** `gh issue edit <number> --remove-label <old> --add-label <new>`
- **Close:** say why with `gh issue comment <number> --body "..."`, then `gh issue close <number>`. For work that will not be done, add `--reason "not planned"`.
