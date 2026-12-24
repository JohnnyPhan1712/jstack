# Git

How changes to jstack are saved, shared, and undone.

## Saving work

- **Commit each finished piece on this computer without asking**, unless Johnny said to wait. A commit is easy to undo; a pile of unsaved work is not.
- **One purpose per commit.** A skill comes in, or leaves, together with its page, its README row, and its mention in `johnny-mode`, because `check.mjs` compares them.
- **Look at `git status` first, and stage files by name.** Another agent may be working in the same folder. Leave its files alone.
- **Title: `area: what changed`**, in English, such as `retro: name where its helper skill lives`. The area is a skill, `docs`, `rules`, `scripts`, or `github`. Add a short body when the reason is not obvious. The shape comes from [Matt Pocock's history](https://github.com/mattpocock/skills/commits/main/).
- **Never skip the commit check** with `--no-verify`. Fix what it reports.
- **Use a GitHub noreply address** for commits here. Check with `git config user.email`.

## Working apart

The skills folders of Claude Code and Antigravity link to the main copy of this repo, so **switching branches there changes the skills in use**. Keep the main copy on `main`. For a branch, use `git worktree add` in a folder outside the repo.

## Sharing

- **Push only when Johnny says so**, each time. First run `node scripts/check.mjs --links`, and show Johnny the list from `git log origin/main..main`.
- **Johnny's own small changes go straight to `main`.** Everyone else's changes, and large or risky ones, go through a pull request that Johnny reads. Write its text with [`pr`](../skills/trial/teamwork/pr/SKILL.md).
- **Merge a pull request as one commit** (squash), then delete its branch.
- After a push, look at the check on GitHub. If it fails, fixing it comes first.

## Undoing

- **Not pushed yet:** a commit may be changed or redone.
- **Already pushed:** use `git revert`. Never force-push `main` or rewrite it.
- **A key or password got out:** tell Johnny at once. Cancel the key first, because [deleting it from history does not make it safe](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
