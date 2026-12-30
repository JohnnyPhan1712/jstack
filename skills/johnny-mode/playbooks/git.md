# Git workflow

1. Check project policy, remotes, target, branch, worktrees, upstream, index and untracked files before editing. Protect existing work. Follow local naming or use `type/issue-short-description`. Use a separate worktree when switching or isolation would disturb a session. Keep one review goal per PR. Use an integration branch for related changes, stack only for real dependencies.
2. After checks, commit each independent reversible unit locally unless held or prohibited. Include required docs/tests. Stage named files or scoped hunks. Inspect the staged diff and keep unrelated staged changes out of the commit. If inseparable, leave it uncommitted and report why. Preserve one `Agent: <name>` trailer per contributor including on squash. Report IDs, contributors, outstanding changes and upstream comparison.
3. Ask before every push by default. A run may explicitly cover repeated pushes including CI fixes only to named working branches for named work. Always ask separately for main. End grants at completion, withdrawal, changed scope or unverifiable handoff. Check the actual remote URL, base, head, range, credentials, CI and side effects before writing. Stop on divergence. Never force main or shared/protected branches. Only an expressly authorized private rewrite may use `--force-with-lease=refs/heads/<branch>:<verified-sha>`. Stop on mismatch.
4. Verify the remote SHA and checks after an authorized push. Opening a draft, marking ready, merging, releasing and deploying each require their own permission. Permission never overrides project checks. After a confirmed merge or push to the default branch, [reconcile related issues](../SKILL.md#tracker) and [clean up worktrees](#worktree-cleanup) before handoff.

## Worktree cleanup

After a confirmed merge, or when resuming merged work, check the project's linked worktrees with `git worktree list --porcelain`. Johnny grants standing permission across his projects to remove one without asking when all four checks pass. Stricter project rules, read-only requests and holds take priority.

1. **Landed:** its PR is merged into the intended target and the worktree HEAD equals the PR's final head (`gh pr view <n> --json state,baseRefName,headRefOid`). A squash merge hides this from ancestry checks.
2. **Saved:** `git status --short --untracked-files=all` prints nothing.
3. **Idle:** unlocked, with no session or process using it. Check the host's session list and running processes. Treat unknown as in use.
4. **Notes kept:** `git worktree remove` deletes ignored files without warning, so list them with `git status --short --ignored --untracked-files=all`. Copy notes and evidence to `archive/<worktree>/` in the [notes folder](../SKILL.md#work-waiting-for-the-user), overwriting nothing, and compare every file. Dependencies and build output can go. For anything else, such as `.env` or local data, keep the worktree and ask.

From the main checkout run `git worktree remove <path>` without `--force`. Keep the branch. List again, then report what was removed, where its notes went, and which check held back each remaining worktree. Unmerged experiments, branches and every other deletion need specific approval. Leave caches and simulators alone.
