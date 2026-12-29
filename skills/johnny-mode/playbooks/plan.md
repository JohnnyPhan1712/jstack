# Plan

For plan-only requests, deliver a plan and stop. When implementation is already requested, pass the checked plan to the chosen route.

## Revising an existing plan

When revising a roadmap or sequence of work, return the revised plan itself. Stop for planning-only requests. Use these three sections:

1. **Gap.** Explain what the old grouping hides. Examples set no limit unless the user says so.
2. **Revision.** Map existing work → outcome → acceptance check in a table. Keep existing groups and dependencies by default. Show higher-level goals over them without counting the same work twice. Apply recurring checks to each part. Account for every prior commitment, including handover conditions.
3. **Decision.** Recommend the smallest change and explain the tradeoff. Name any proposed replacement explicitly. Ask only for a blocking choice or approval of specific shared edits.

## Making a new plan

1. If it is one small, obvious change, say so and skip the plan.
2. Write the goal, what is out of scope, and how you will know it worked.
3. List what you do not know. Settle what you can by reading or with a [prototype](prototype.md). When the open questions are the user's to decide, use **grilling**. When project terms are fuzzy or a hard-to-reverse decision needs a record, use **domain-modeling**. When a tangled codebase needs refactoring candidates first, suggest **improve-codebase-architecture** and let the user start it. When the answer is in another person's head, suggest **to-questionnaire** and let the user start it.
4. Split the work into parts that are each useful and can be checked alone. For each: what it needs first, who or what does it, what it touches, and its check.
5. Put the riskiest unknown first. Mark which parts can run at the same time.
6. Read it once as the person doing the work, and fix what is unclear.

## From a large feature to issues

1. Read [Tracker](../SKILL.md#tracker). Synthesize the problem, user outcome, stories, domain terms, implementation decisions, test boundaries, exclusions and open notes from existing evidence, adapting [Matt’s spec](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/to-spec/SKILL.md). Avoid another interview when settled.
2. Triage current records first. Confirm defects, separate duplicates, preserve history and identify what is blocked on input, permission or a personal call. Use a parent for a goal, [independent end-to-end tickets](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/to-tickets/SKILL.md) as sub-issues, checklists for steps. Avoid duplicate tracking. For wide migrations expand, migrate callers, then contract after proof.
3. Write each issue as scope and exclusions, tasks, observable result, verification and approval points. Use native dependency links only when the outcome cannot start without the other. Check cycles, uncovered commitments and newly unblocked work. Use the project's agent-ready label only for actionable items. Without write authority keep a local draft.
4. Sequence delivery by review goal, mapping many issues to a PR when appropriate. Name bases, independence and touched areas. For each show unit, real-surface and performance checks with pass conditions and reasons for omissions. Require user review before merging interaction changes.

**Done when** each outcome has an order, owner and check, and the user can see what changed from the previous plan.
