# Pause safely

Only for an explicit stop. Leaving the machine with instructions to continue keeps the run active.

1. Stop nested agents and watchers. Start no new work. Finish or unwind only the atomic step in progress if safe and permitted. An immediate no-writes hold takes priority.
2. Inspect Git and running state. Preserve unrelated edits and staged work. For separable unfinished edits, when permitted, save a scoped local `wip:` commit with agent attribution, checks and any broken state in the body. Follow project hooks. Leave unsafe or blocked edits intact, explain why. Skip empty commits.
3. Save the note below when permitted. Read it back and confirm paths and Git state. Report what is durable, what is pending and the first step on return. Never push, open a PR or shut down as a side effect.

## Resume note

Maintain one private file per task, in the main checkout even when working in a linked worktree. Prefer the project's designated ignored location (jstack uses `scratch/resume/issue-<n>.md`), otherwise `.johnny/resume/` only after verifying local Git exclusion, then `~/.johnny/resume/<project>/` if project writes are unavailable and local writes permitted. If no location is allowed, hand back the note directly. Never include credentials.

Record the goal, decisions and holds, branch, worktree, revision, files, verified and inherited evidence, unfinished or broken state, caveats and next action. Link existing records. Update the same note on pause and mark complete at completion. Resume via [pick-up](pick-up.md).
