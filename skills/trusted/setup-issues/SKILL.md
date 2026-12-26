---
name: setup-issues
description: "Set up a repo so agents track its work as issues: pick the tracker, write its rules, and create the state labels. Run once per repo."
disable-model-invocation: true
---

# Setup issues

Give a repo one place for work that is still open, and tell every agent how to use it:

- **Issue tracker**: where issues live (GitHub by default; GitLab and local markdown also work)
- **State labels**: the five labels that say who acts next

This is a prompt-driven skill, not a deterministic script. Explore, present what you found, confirm with the user, then write. Talk to the user, and write the issues, in the user's language.

## 1. Explore

Read whatever exists; don't assume:

- `git remote -v`: is this a GitHub or GitLab repo? Which one? Is it public?
- `AGENTS.md` and `CLAUDE.md` at the repo root: does either exist? Do they already say where work is tracked, or where rules for agents live?
- `docs/agents/`, or the folder the repo uses for agent rules: does this skill's prior output already exist?
- `.scratch/`: a sign that local markdown issues are already in use.
- Identify unfinished tasks in TODOs, backlogs and plans. Cite the open entry for each proposed ticket. Exclude completed items and standing instructions such as build steps. Ask about ambiguous entries before treating them as work.
- The labels and open issues the tracker already has.

## 2. Present findings and ask

Summarise what's present and what's missing. Then ask, one question at a time, leading with the recommended answer so the user can accept it in a word. Skip a question that the exploration or the user has already settled.

**Where should issues live?** If a `git remote` points at GitHub, propose GitHub. If it points at GitLab, propose GitLab. Otherwise, or if the user prefers, offer:

- **GitHub**: issues live in the repo's GitHub Issues (uses the `gh` CLI)
- **GitLab**: issues live in the repo's GitLab Issues (uses the [`glab`](https://gitlab.com/gitlab-org/cli) CLI)
- **Local markdown**: issues live as files under `.scratch/<feature>/` in this repo (good for solo projects or repos without a remote)
- **Other** (Jira, Linear, etc.): ask the user to describe the workflow in one paragraph, and record it as prose

A GitHub or GitLab tracker needs a reachable repo. If no `git remote` points at that host, get the repo URL from the user before going further. Done when `gh repo view` / `glab repo view` prints the project from inside this directory; if it can't, stop and tell the user what's missing.

**Keep the default labels?** (recommended: **yes**) They are `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix`. Only if the user says no, usually because the tracker already uses other names, collect the names to use instead of creating duplicates.

**Move existing work?** Only offer migration for confirmed open entries. If the user wants existing work left in place, skip migration entirely.

## 3. Show the draft

Resolve the rules path before drafting. Reuse the existing tracker rules file, otherwise put `issue-tracker.md` in the project’s agent rules folder (default `docs/agents/`). Use that path in both the draft and the pointer. Local `.scratch/` holds tickets and specs only.

Show the user, and let them edit before you write:

- The rules file: the seed template for the chosen tracker, followed by [labels.md](./labels.md)
- The pointer to it in `AGENTS.md` or `CLAUDE.md`
- The labels to create, and the issues to create

Creating labels and issues is seen by everyone who can open the repo, so it needs the user's yes.

## 4. Write

**The rules file** goes at the approved path from step 3. Start from the template and cut what this repo will not use:

- [issue-tracker-github.md](./issue-tracker-github.md)
- [issue-tracker-gitlab.md](./issue-tracker-gitlab.md)
- [issue-tracker-local.md](./issue-tracker-local.md)

**The pointer** makes agents read that file:

- If `CLAUDE.md` only imports `AGENTS.md`, edit `AGENTS.md`.
- Else if `CLAUDE.md` exists, edit it. Else if `AGENTS.md` exists, edit it.
- If neither exists, ask the user which one to create; don't pick for them.

If that file already lists where rules live, add a line there. Otherwise add this block, or update it in place if it is already there:

```markdown
## Issue tracker

[one-line summary of where issues are tracked]. See `<resolved rules path>`.
```

Don't overwrite user edits to the surrounding sections.

**The labels:** create each one the tracker lacks (`gh label create` / `glab label create`), with the meaning from the table as its description. Local markdown has no labels to create.

**The issues**, if the user said yes: create them in dependency order, blockers first. Remove the old list only after every item in it has an issue, and only if the user agreed to remove it.

## 5. Check and finish

List the issues and labels back from the tracker and compare them with the draft. Then tell the user what was created, that they can edit the rules file directly, and that re-running this skill is only needed to switch trackers.
