# jstack

Agent skills collected by Johnny and shared with others. These rules are for agents that edit this repo.

- Read [SCOPE.md](SCOPE.md) before proposing or changing anything. If a request conflicts with it, say so and let Johnny decide.
- To add, test, change, or remove a skill, follow [.agents/managing-skills.md](.agents/managing-skills.md). Johnny decides intake and removal. Apply [standing approval](.agents/managing-skills.md#final-review) for promotion.
- Start with `node scripts/trials.mjs` and report [reviews due](.agents/managing-skills.md#looking-again-every-six-months). Trial skills are [installed and usable](.agents/managing-skills.md). Leave review copies untouched. Bring Johnny only decisions that need him.
- When starting or resuming work, check [who worked on it](#cross-agent-review).
- To commit, branch, push, undo or [report finished work](.agents/git.md#reporting-finished-work), follow the Git rules.
- Before edits, [match open issues](.agents/issues.md#matching-work-to-issues). Follow [.agents/issues.md](.agents/issues.md) for updates and closure.
- To write anything in `docs/`, follow [.agents/writing-docs.md](.agents/writing-docs.md).
- Write `docs/` and issues in Vietnamese, because people read them. Write everything else in English, so skills stay easy to compare with their originals. Reply in the user's language, in plain words. Johnny uses Vietnamese.
- Never write private details here: local paths, names of group members, internal projects and tools. Never write API keys, passwords, or tokens. This repo will be public.
- Put a link beside every claim taken from a source. Say when something is your own inference.
- Keep each fact in one place and link to it. When a rule changes, edit it; do not keep both versions.
- Do work that is easy to undo, then show it. Ask before anything hard to undo: deleting, publishing, sending, installing. Ask for decisions reserved to Johnny under [scope](SCOPE.md) and [skill management](.agents/managing-skills.md).
- After any change, run `node scripts/check.mjs` and fix every error. Before showing Johnny a finished change that adds web links, run it with `--links`.
- On the second occurrence, [prevent the mistake](skills/trusted/johnny-mode/playbooks/correct.md). Before cutting uncertain instructions, [test their value](.agents/managing-skills.md#auditing-instructions).
- To improve how jstack works, start from [.agents/references.md](.agents/references.md).
- Write an ADR in `.agents/adr/` only when a decision is hard to reverse, would puzzle a later reader, and had real alternatives ([Matt Pocock's test](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md)).
- Add or remove [README](README.md) rows on entry or exit. After a move run `node scripts/sync-catalog.mjs --apply`.

## Cross-agent review

Johnny chooses the working agent. Never launch another provider for review.

- End each commit message with one `Agent: Codex`, `Agent: Claude Code` or `Agent: Antigravity` trailer per actual contributor. Preserve contributors when squashing. For uncommitted work, name the agent and files in the existing task record when available. Leave uncertain authorship unknown.
- Inspect relevant commits and local changes for the current task. Codex offers to check Antigravity's work. Claude Code offers to check Codex's, Antigravity's or both. Antigravity makes no automatic offer. Exclude your own contributions from independent review.
- Use `git log` for the relevant paths. Add `--show-notes=agent-review` if `git show-ref --verify --quiet refs/notes/agent-review` succeeds. Group pending changes in one question with authors, scope and risk. Continue unrelated work. Skip a declined offer for the same revision and reviewer. An explicit review request is already permission.
- After a decision, append a local note to each affected commit with `git notes --ref=agent-review append -m "Codex | declined" <sha>` or the actual reviewer, result and evidence. Mark a pass only for the scope checked. A Claude Code pass covers a Codex offer too. A Codex pass still leaves Claude Code the option. Report open findings and recheck new fixes separately.

## Where does this go?

| What you have | Where |
|---|---|
| What gets in, what stays out, who decides | [SCOPE.md](SCOPE.md) |
| Steps for taking in, checking, changing, or removing a skill | [managing-skills.md](.agents/managing-skills.md) |
| How to write docs | [writing-docs.md](.agents/writing-docs.md) |
| How to commit, branch, push, and undo | [git.md](.agents/git.md) |
| A habit for working with agents | [docs/guide/](docs/guide/) |
| How to use one skill in `trial` or `trusted` | [docs/skills/](docs/skills/README.md) |
| Which skills exist, and who starts them | The table in [README.md](README.md) |
| Where a skill came from, what it needs, what we changed | Its own `source.json` |
| A source that teaches us to run jstack better | [references.md](.agents/references.md) |
| Work still to do, and skills to consider | A GitHub issue, following [issues.md](.agents/issues.md) |
| A skill turned down | [rejected.md](.agents/rejected.md) |
| A big decision | [adr/](.agents/adr/) |
| Temporary notes, in any language | `scratch/`. Git ignores it, so never link to a file in it |

If something fits two places, put it where its reader will look and link from the other. If it fits none, ask Johnny.
