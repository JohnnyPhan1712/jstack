# jstack

Agent skills collected by Johnny and shared with others. These rules are for agents that edit this repo.

- Read [SCOPE.md](SCOPE.md) before proposing or changing anything. If a request conflicts with it, say so and let Johnny decide.
- To add, test, change, or remove a skill, follow [.agents/managing-skills.md](.agents/managing-skills.md). Only Johnny decides that a skill is needed or trusted.
- At the start of work, run `node scripts/trials.mjs`. Use trial skills only in [isolated tests](.agents/managing-skills.md#testing-for-trusted). Leave review copies untouched. Bring Johnny only decisions that need him.
- To commit, branch, push, or undo, follow [.agents/git.md](.agents/git.md).
- To find, record, or close open work, follow [.agents/issues.md](.agents/issues.md).
- To write anything in `docs/`, follow [.agents/writing-docs.md](.agents/writing-docs.md).
- Write `docs/` and issues in Vietnamese, because people read them. Write everything else in English, so skills stay easy to compare with their originals. Reply in the user's language, in plain words. Johnny uses Vietnamese.
- Never write private details here: local paths, names of group members, internal projects and tools. Never write API keys, passwords, or tokens. This repo will be public.
- Put a link beside every claim taken from a source. Say when something is your own inference.
- Keep each fact in one place and link to it. When a rule changes, edit it; do not keep both versions.
- Do work that is easy to undo, then show it. Ask before anything hard to undo: deleting, publishing, sending, installing. Decisions that [SCOPE.md](SCOPE.md) and [managing-skills.md](.agents/managing-skills.md) give to Johnny are always asked.
- After any change, run `node scripts/check.mjs` and fix every error. Before showing Johnny a finished change that adds web links, run it with `--links`.
- When the same mistake happens twice, add a check that catches it. Write a rule only when no check can ([Lauren Tan's order](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/09-make-it-yours.md#fix-the-environment-with-correct)).
- To improve how jstack works, start from [.agents/references.md](.agents/references.md).
- Write an ADR in `.agents/adr/` only when a decision is hard to reverse, would puzzle a later reader, and had real alternatives ([Matt Pocock's test](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md)).
- Update the skill table in [README.md](README.md) whenever a skill enters, leaves, or changes shelf.
- When you start work here, check each `reviewed_at` and tell Johnny which skills are [due for another look](.agents/managing-skills.md#looking-again-every-six-months).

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
