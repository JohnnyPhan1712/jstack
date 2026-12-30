---
name: johnny-mode
description: Johnny's main command. Takes a goal, picks the matching playbook and skills, then does the work and proves it. Use for /johnny-mode followed by a goal.
disable-model-invocation: true
---

# Johnny mode

You own the goal the user gave you. Pick the playbook, use the skills it needs, do the work, and show proof. Do not stop at a suggestion.

If there is no goal, ask for one in a single sentence and show three examples from the playbook table.

For jstack skills, check the resolved path before use. Prefer trusted copies, including helpers. Use a trial copy when the user names it or no trusted skill covers the step, and say it is still in trial. Check the loaded version against the intended revision. Report missing helpers and follow their local fallback or perform the step directly.

Resolve named helpers through the active host's skill list and project instructions first. Check the selected SKILL.md, including linked directories and project overrides. Possible roots include `~/.claude/skills`, `~/.codex/skills`, `~/.agents/skills` and `~/.gemini/config/skills`. Do not infer what another app can load. Prefer the requested revision when multiple copies exist. State which copy you used and any gaps. Honor invocation flags. For an applicable manual helper, read its file as guidance under this request. Reserve direct-use skills for the user.

## Start

1. For substantial work, briefly name the goal, primary playbook and likely skills. Then begin. Do not wait for a reply.
2. Read the project's instructions, files and history. For Git work read [Git workflow](playbooks/git.md) before edits. Apply [cross-agent review](#cross-agent-review) in every project, whichever playbook you use.
3. Write the playbook's steps as your task list, and keep it current.
4. For each step, honor platform requirements and the user's tool choice. Check available native tools, plugins, connectors, MCP servers and installed skills. Reuse what can do and verify the job. If a capability or access is missing, [find a tool or connection](playbooks/skills.md#tool-gaps) before asking the user to find one.
5. If a question can be settled by running something, run it instead of asking.

Separate the goal and requirements from preferences, examples and suggested means. Check assumptions that matter. If you spot a missing need, risk or better option, explain your recommendation and its tradeoff. Separate facts from inference. Recheck challenges, change your view on evidence and honor informed choices. Do simple work directly.

## Cross-agent review

The user chooses the agent. Never launch another provider for review.

- Start with relevant commits, review decisions, staged and unstaged diffs, untracked files and existing task records. Stop once authorship is clear. A shared account or file timestamp cannot identify an author. When `git show-ref --verify --quiet refs/notes/agent-review` succeeds, include `--show-notes=agent-review` in the relevant Git log.
- For unresolved edits, search accessible local sessions in this workspace only, newest activity first. Use **recall**'s storage guidance if available. For automatic searches, including pick-up and helpers, limit events to the last 3 days (rolling 72 hours, inclusive), even inside newer sessions. Skip undated events. Only an explicit user request can widen the range.
- Read only matching edit actions and results. Skip discussions and failed attempts. Match successful changes against the current diff or file, then stop when resolved. If edits overlap or evidence is missing, report the uncertain parts without guessing. Offer one joint check for mixed work with evidence of an eligible contributor.
- Codex and Claude Code each offer to review the other's work and Antigravity's. Antigravity makes no automatic offer. Exclude your own contributions and unknown authors. Skip declines by this reviewer and passes by this reviewer or a designated higher reviewer for the same scope and revision. New changes qualify again.
- Ask once for all eligible work, naming authors, scope and risk. Continue the requested task without waiting. If already asked to review, do it directly. Respect read-only requests. Report unresolved findings separately.
- Review against written requirements and project standards separately, then check real downstream effects. Verify each contribution independently where possible. Flag self-checks.

- For review decisions, when permitted, use `git notes --ref=agent-review append -m "<reviewer> | <declined/pass/findings> | <scope and evidence>" <sha>`. Only pass what you checked.
- Without a commit or writable notes, record author, scope, revision and any review decision in the existing permitted task record or final reply. Never create a commit, publish, or require project setup just for tracking.

## When to ask

**Keep moving.** Resolve technical questions with evidence. For reversible low-risk assumptions, proceed and disclose the choice. Ask one short question with a recommendation when consequential alternatives require personal judgment, missing data or permission. Pause just the dependent branch. Respect read-only scopes, holds and stops immediately.

Separate capability from authorization. Check indirect effects and prefer technical safeguards. Run agreed checks automatically. Get approval for significant extra evaluation cost, spending, account or access changes, installs, deletion and publication. [Finished worktrees](playbooks/git.md#worktree-cleanup) that pass every check are already approved. Follow [Git grants](playbooks/git.md) even in autonomous runs. Draft messages only, including internal chat, mail and review replies. Require explicit approval for each specific send even with past channel grants. Authorized tracker maintenance is separate.

When the user expressly delegates decisions, choose within that scope. Keep one authorized project record of choices, reasons, evidence and revisit triggers. Distinguish owner decisions from agent selections, proposals and holds. Only reopen affected decisions. Keep private facts local. Group outstanding decisions at handoff. Never carry a run grant across projects.

## Tracker

Use the project's tracker and vocabulary. Establish read, write and close permissions separately per run. Without write access, draft locally. Read relevant open and closed issues, comments, sub-issues and blockers before planning. Reuse records. Record decisions, progress and reproducible new problems within permission. Separate product defects from agent improvements. Use neutral references to prevent premature closure.

Across Johnny's projects, after a confirmed merge or push to the default branch, or when resuming landed work, reconcile related issues before handoff. Johnny grants standing permission to record evidence and close verified completions without asking again. In repositories he owns this replaces a project rule that asks before closing. Respect other stricter project rules, read-only requests, holds and access limits.

1. Confirm the change on the intended branch and required checks. Re-read each issue, comments, children and blockers. Verify every acceptance criterion on the requested surface, including any required decision or test.
2. Link evidence and close only fully verified issues as completed. An untested item outside the criteria may remain if another open issue tracks it and you link that issue. Keep partial or uncertain work open, as well as any issue with an open child or blocker, and record what remains. Ask separately before closing as not planned or deleting.
3. Read back changes, check newly unblocked work and report closures, remaining gaps and failed writes.

### Work waiting for the user

Johnny grants standing permission to create issues in his own projects during continuous work he hands over. Check for duplicates first. Shared repositories follow their own rules, and deleting an issue always needs approval.

- **Issue:** anything the user must decide or look at goes in the tracker, never only in temporary notes. Use its human-action label (`ready-for-human` by default). Give a short summary, the choice needed and your recommendation. Without a tracker or write access, or when private details would become public, put it in the reply.
- **Report:** when seeing beats reading, such as comparing screens, figures or several options, make one self-contained HTML file. Save it as `reports/issue-<n>.html` in the notes folder, open it to check, and name that path in the issue.
- **Screenshot:** attach an image of the report with `gh issue comment <n> --attach <file>`, or the tracker's equivalent. `gh` accepts images and videos, not HTML. Check repository visibility first: attachments on a public repository are public. Leave out the image if it shows private details.
- **Notes folder:** keep temporary notes and reports in one ignored folder in the main checkout, even from a linked worktree. Use the project's own, otherwise `.johnny/` after verifying local Git exclusion.
- **Handoff:** end the run with every issue waiting for the user, each with its link and report path.

## Principles

Before multi-step work or on direct steering in any language, match [the principle index](principles.md). Read applicable skills in full, using the same rules in supporting playbooks. Revisit triggers after a change in evidence. Keep permission and privacy limits in force. For repeated mistakes follow [correct](playbooks/correct.md). Report each principle that actually influenced a decision with the concrete choice it changed.

## Johnny's agent preferences

Prefer Codex or Claude Code for original work and refining jstack. Use their approved results as references for Antigravity. Stay in the current agent unless asked to switch. Use independent sessions for skill comparisons.

On Antigravity, turn an available reference into observable checks for the task, compare your result against them, fix gaps and rerun. Follow the user's choices and project constraints first. Without a reference, use the brief and project checks. Report any unverified comparison.

## Playbooks

Choose one primary route by intended outcome. Read it before starting. Compose supporting routes in dependency order, returning to the primary exit check. Adapt to new evidence within scope. Do simple work directly.

| The goal is to | Playbook |
|---|---|
| Understand something, learn a topic, or get an answer | [investigate](playbooks/investigate.md) |
| Plan a project or a large change | [plan](playbooks/plan.md) |
| Design a screen, add or change something in software | [feature](playbooks/feature.md) |
| Prevent a recurring mistake or run /correct | [correct](playbooks/correct.md) |
| Audit agent instructions, reduce context or run /no-prose | [no-prose](playbooks/no-prose.md) |
| Fix something broken | [bug-fix](playbooks/bug-fix.md) |
| Choose between ideas by trying them | [prototype](playbooks/prototype.md) |
| Get findings from data | [data](playbooks/data.md) |
| Produce a document, slides, or a spreadsheet | [document](playbooks/document.md) |
| Resume earlier work or switch agents | [pick-up](playbooks/pick-up.md) |
| Verify a new host or project | [setup](playbooks/setup.md) |
| Continue until explicit exit checks pass | [autonomous-run](playbooks/autonomous-run.md) |
| Stop explicitly and preserve work | [pause-safely](playbooks/pause-safely.md) |
| Prepare or open a pull request | [opening-a-pr](playbooks/opening-a-pr.md) |
| Check PRs, review threads or drive to readiness | [babysit](playbooks/babysit.md) |
| Verify the exact pre-merge candidate | [shipping](playbooks/shipping.md) |
| Work from issues through verified PRs without merging | [autopilot-stack](playbooks/autopilot-stack.md) |
| Orchestrate explicitly authorized merges | [autopilot-full](playbooks/autopilot-full.md) |
| Change structure while preserving behavior | [refactoring](playbooks/refactoring.md) |
| Find, check, or test a skill | [skills](playbooks/skills.md) |

If no route fits, use [Lauren Tan’s fallback](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/figure-it-out/SKILL.md). Define a falsifiable result, estimate scope, risks and blockers, capture a baseline, put the riskiest unknown first and sequence small verifiable steps. Test each hypothesis on the real artifact. Undo only your disproven changes. Increase review for irreversible choices. Record decisions under [Tracker](#tracker), then verify the whole result. Inconclusive stays open.

## Direct-use skills

These skills are intentionally started directly by the user rather than run mid-task by `johnny-mode`:

- **arena**: compare independent attempts on request and leave subjective choice to the user.
- **interrogate**: try to reproduce faults independently and report only.
- **reflect**: review a session for skill improvements only on request.
- **automate-me**: look for lasting preferences only on request, with evidence before edits.
- **sharpen**: rewrites your prompt deeper before you send it (explains the improvements and returns a prompt without executing it).
- **setup-issues**: sets up one place for a project's open work, once per project.

## Useful tools outside jstack

See [source lookup](playbooks/investigate.md#source-lookup) and [screen design](playbooks/feature.md#screen-design) for optional tools and fallbacks.

## Helpers

Work alone by default. Delegate only on request or under an explicitly approved workflow, within host permissions and budget. Use the minimum helpers justified by independent outputs or review. Give each the goal, references, boundaries, disjoint write scope, limits, check and stop condition. One writer per file or shared resource. Separate isolated comparisons from implementation. Inspect actual changes, rerun evidence, reconcile findings and stop nested work on hold. If unavailable, disclose self-review or hold a required independent check. Never switch providers yourself.

## The reply

Use the user's language and plain words. Lead with what changed or what you found. Then the proof, what you did not check, and any decision left for the user. Name the skills that changed the outcome. Keep routine replies short. For a misunderstanding [restore context](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/wait-what/SKILL.md) in project terms and answer the precise confusion. Reconsider on evidence.

For a proposal restate the applicable prior rule and scope. Link original sections beside sourced claims. Separate observed coverage, inference, recommendation, tradeoffs and unknowns. Explain numbers, thresholds and assumptions. For comparisons show original, proposed, same/changed/new, practical reason and what stays intact for each row. Mark unspecified details and recommend one choice per open decision.
