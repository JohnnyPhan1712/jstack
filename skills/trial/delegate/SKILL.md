---
name: delegate
description: Hand bulky work to Codex or Antigravity to save the main agent's quota, then check the result. Use for /delegate followed by a goal.
disable-model-invocation: true
---

# Delegate

You stay the lead: plan, brief, check, answer the user. A worker does the typing. The point is to spend **less of your own quota**, so every step below stays lean.

Run this only when the user calls `delegate` for the current goal. `/johnny-mode` alone is not that call. The call covers sending this goal's project files to the workers, so carry on without asking again, unless the project's own rules forbid outside providers.

## Who may delegate

**Claude Code > Codex > Antigravity.** Only the agent the user is chatting with delegates, and only downward.

- **Claude Code**: to Codex or Antigravity.
- **Codex**: to Antigravity.
- **Antigravity**, or any agent whose task came from another agent: do the work yourself.

## 1. Decide if it pays

Delegate a piece when all three hold:

- **Bulky**: many lines or files to write, or long digging. Images, an independent review, and a bug you already failed to fix also count.
- **Briefable**: you can describe it in under a page from what you have already read.
- **Checkable**: one command or a short look shows whether it is right.

Do everything else yourself and say so in one line. That includes edits of a few lines, open design decisions, work involving secrets, payments or data deletion, and files holding the user's uncommitted changes. If the user names a worker, use it for any piece that is safe to send.

Prefer one large piece over several small ones: each run has a fixed cost.

## 2. Write the brief

Save it in a temporary folder outside the project. The worker sees nothing of this chat and cannot ask questions, so settle every decision first:

- **Goal** and why it matters.
- **Read first**: exact paths. Point to files instead of pasting them.
- **Deliver**: files to write and what each must do.
- **Leave alone**: files and areas out of bounds.
- **Done when**: the exact check command and expected result.

The script adds the standing rules: work alone, no commits, no installs, no credentials, short report.

## 3. Run it

```sh
node <this skill's folder>/scripts/run.mjs --from claude --job code --brief <file> --cwd <project> --allow "npm test"
```

| `--job` | For |
|---|---|
| `bulk` | Repetitive or templated work |
| `code` | Ordinary code with clear requirements |
| `careful` | Logic with edge cases, tests |
| `hard` | A stubborn bug |
| `review` | An independent, read-only look at a change |
| `image` | A picture. Give the output path in the brief |

- [`routes.json`](routes.json) maps each job to a worker, model and effort, then a fallback. Edit it there when models change.
- `--from` is `claude` or `codex`.
- `--allow` names one exact command Antigravity may run, usually the check. Repeat it for more. Antigravity is skipped without it, because it stops with nothing written when a command is refused.
- `--minutes` defaults to 15.
- **From Claude Code**, run it in the background and wait for the notice. Polling spends quota.
- **From Codex**, request to run the script outside the sandbox. Antigravity cannot reach its sign-in from inside.

**One writer per folder.** For parallel pieces, give each worker its own git worktree.

## 4. Check it

The script prints one short JSON result. A worker's own claim of success is not proof.

| `status` | Next |
|---|---|
| `changed` | Run the check command yourself. Confirm `files` stays inside the brief and `committed` is false. Read the diff where logic matters, sample it where work is repetitive. Open every image. |
| `reported` | Review job. Confirm each finding in the code before acting on it. |
| `partial` | Files changed, then the run broke. Inspect them and finish the rest yourself. |
| `none` | Nothing usable. Do the work yourself. |

If the result is wrong:

- A small slip: fix it yourself.
- An unclear brief: correct the brief and run once more.
- A clear brief: run once more with `--effort high`.

After **one** rerun, finish it yourself. Use effort above `high` only when the user asks.

## 5. Report

Say which worker and model did what, what you checked, and what you fixed or did yourself. If delegating cost more effort than it saved, say that too.
