# Git

How changes to jstack are saved, shared, and undone.

## Saving work

Before work, [match the task to open issues](issues.md#matching-work-to-issues). Preserve the reference in the final commit when squashing.

- **Commit each finished piece on this computer without asking**, unless Johnny said to wait. A commit is easy to undo; a pile of unsaved work is not.
- **One purpose per commit.** Split pieces that can pass checks and be reverted independently. Keep a skill with its required page, README row and routing. Separate adoption, improvements and later promotion when each step stands alone. Keep unrelated skills in separate commits.
- **Look at `git status` first, and stage files by name.** Another agent may be working in the same folder. Leave its files alone.
- **Title: `area: what changed`**, in English, such as `retro: name where its helper skill lives`. The area is a skill, `docs`, `rules`, `scripts`, or `github`. Add a short body when the reason is not obvious. See [Matt Pocock’s example](https://github.com/mattpocock/skills/commit/a4351dd7ce7ab86cc94a183efb05abaccbae2470).
- **Never skip the commit check** with `--no-verify`. Fix what it reports.
- **Use a GitHub noreply address** for commits here. Check with `git config user.email`.

## Reporting finished work

Report [related issue status](issues.md#matching-work-to-issues) with the Git result.

After the last change, run `git status --short --branch` and `git log -1 --oneline`. Report the commits made for this task, any remaining edits and the total commits ahead of the upstream branch, including earlier work. A clean tree can still have unpublished commits. The [post-commit hook](../.githooks/post-commit) prints the local comparison on each commit.

When there is no ahead count, distinguish an up-to-date branch from a missing upstream or detached HEAD. Report any behind count separately. Local tracking refs may be stale. Verify remote state when asked about GitHub. Never push just to clear the count.

## Working apart

A host may read a linked checkout or a managed copy. Verify its real path. Keep the main copy on `main`. For a branch, use `git worktree add` in a folder outside the repo. Write temporary notes to the main copy's `scratch/`, never the worktree's. The [trial board](../scripts/trials.mjs) and [checker](../scripts/check.mjs) already use it from any linked worktree.

## Sharing

- **Push finished work without asking** when every check below passes. Johnny granted this for jstack only, `main` included. It replaces the per-push approval in [Johnny mode's Git workflow](../skills/johnny-mode/playbooks/git.md). If a check fails, keep the commits local and name the check.
  1. The work is finished, and nothing in it is on hold or waiting for Johnny's choice.
  2. `node --test scripts/trials.test.mjs` and `node scripts/check.mjs --links` pass on the commit to push.
  3. After `git fetch`, the branch is ahead of its verified remote target and not behind. Use a plain push.
  4. You read every commit in the range, including earlier ones and other agents' work. Each is finished and free of [private details](../AGENTS.md).
  5. The change may go directly to `main` under the next rule. Opening or merging a pull request still needs its own permission.
- **One review goal per pull request.** Group related commits that Johnny can review together. Separate unrelated goals. Johnny's small, low-risk edits can go directly to `main`. Use a PR for contributions from others, large workflow changes or risky changes. Choose the branch before starting. Write the PR with [`pr`](../skills/pr/SKILL.md).
- **Merge a pull request as one commit** (squash), then [clean up its worktree](../skills/johnny-mode/playbooks/git.md#worktree-cleanup).
- After a push, look at the check on GitHub. If it fails, fixing it comes first. Then [reconcile the related issues](issues.md#matching-work-to-issues).

## Undoing

- **Not pushed yet:** a commit may be changed or redone.
- **Already pushed:** use `git revert`. Never force-push `main` or rewrite it.
- **A key or password got out:** tell Johnny at once. Cancel the key first, because [deleting it from history does not make it safe](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
