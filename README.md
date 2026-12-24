# jstack

Agent skills for everyday work, collected by Johnny and shared with others. Most are good skills made by other people, read and tested before they are trusted.

## Skills

Type [`/johnny-mode`](skills/trial/skill-tools/johnny-mode/SKILL.md) and your goal. It picks the skills below, does the work, and shows proof. It is based on Lauren Tan's [`poteto-mode`](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md). You can also start any skill by its own name.

Skills in `trial` or `trusted` are ready to use. "Only you" means the agent will not start the skill by itself in Claude Code; `/johnny-mode` counts as you asking.

| Topic | Skill | Use it when | Who starts it | Shelf | Source |
|---|---|---|---|---|---|
| documents | [`docx`](skills/trial/documents/docx/SKILL.md) | You need to make, read, or edit a Word file | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/docx), changed |
| documents | [`pptx`](skills/trial/documents/pptx/SKILL.md) | You need to make, read, or edit a PowerPoint file | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/pptx), changed |
| documents | [`xlsx`](skills/trial/documents/xlsx/SKILL.md) | You need to make, read, or fix a spreadsheet | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/xlsx), changed |
| documents | [`unslop`](skills/trial/documents/unslop/SKILL.md) | Writing sounds like a machine wrote it | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md) |
| learning | [`how`](skills/trial/learning/how/SKILL.md) | You want to know how something works | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md), changed |
| learning | [`why`](skills/trial/learning/why/SKILL.md) | You want to know why it was made that way | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md) |
| learning | [`teach`](skills/trial/learning/teach/SKILL.md) | You want something explained until you understand it | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/teach/SKILL.md), changed |
| learning | [`recall`](skills/trial/learning/recall/SKILL.md) | You forgot where your recent work stands | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md), changed |
| learning | [`bro`](skills/trial/learning/bro/SKILL.md) | The last answer was hard to understand | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/bro/SKILL.md), changed |
| learning | [`ketchup`](skills/trial/learning/ketchup/SKILL.md) | You were away and want to know what changed in this chat | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup/SKILL.md), changed |
| coding | [`architect`](skills/trial/coding/architect/SKILL.md) | A change touches several parts, or will be hard to change later | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md), changed |
| coding | [`tdd`](skills/trial/coding/tdd/SKILL.md) | A bug can be caught by a cheap test | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md) |
| coding | [`create-verification-skill`](skills/trial/coding/create-verification-skill/SKILL.md) | A project has no way for agents to test the real app | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md), changed |
| coding | [`maintain-verification-skill`](skills/trial/coding/maintain-verification-skill/SKILL.md) | The app changed and its testing skill is out of date | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md), changed |
| design | [`impeccable`](skills/trial/design/impeccable/SKILL.md) | You design, review, or polish a screen | You or the agent | trial | [Paul Bakaus](https://github.com/pbakaus/impeccable) |
| teamwork | [`show-me-your-work`](skills/trial/teamwork/show-me-your-work/SKILL.md) | An agent works long or alone, and you want to review its decisions later | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/show-me-your-work/SKILL.md), changed |
| teamwork | [`handoff`](skills/trial/teamwork/handoff/SKILL.md) | Another agent must continue this conversation | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md) |
| teamwork | [`to-questionnaire`](skills/trial/teamwork/to-questionnaire/SKILL.md) | Someone else holds the answers you need | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/to-questionnaire/SKILL.md) |
| skill-tools | [`find-skills`](skills/trial/skill-tools/find-skills/SKILL.md) | You want to know if a skill exists for a job | You or the agent | trial | [Vercel](https://github.com/vercel-labs/skills/tree/main/skills/find-skills), changed |
| skill-tools | [`skill-security`](skills/trial/skill-tools/skill-security/SKILL.md) | You want to know if a skill is safe | You or the agent | trial | [Superagent](https://github.com/superagent-ai/skills/tree/main/skills/skill-security) |
| skill-tools | [`writing-for-agents`](skills/trial/skill-tools/writing-for-agents/SKILL.md) | You write or change a skill or an `AGENTS.md` | You or the agent | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md) |
| skill-tools | [`skill-stocktake`](skills/trial/skill-tools/skill-stocktake/SKILL.md) | You want to find skills that overlap or are out of date | Only you | trial | [ECC](https://github.com/affaan-m/ECC/blob/main/skills/skill-stocktake/SKILL.md), changed |

## Using the skills

Read [docs/](docs/README.md). To link the skills into Claude Code and Antigravity from a copy of this repo, run `node scripts/link-skills.mjs`, check the preview, then run it again with `--apply`.

## Suggesting or changing something

Read [SCOPE.md](SCOPE.md) first: what jstack takes in, and who decides.

## Looking after the repo

`node scripts/check.mjs` finds broken links, missing records, and other slips. Run `git config core.hooksPath .githooks` once, and git runs it before every commit.

These files guide agents, but people read and approve them too.

| File | What it holds |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Short rules for agents that edit this repo |
| [`managing-skills.md`](.agents/managing-skills.md) | How a skill gets in, earns trust, changes, and leaves |
| [`writing-docs.md`](.agents/writing-docs.md) | How to write the guide and skill pages |
| [`rejected.md`](.agents/rejected.md) | Skills turned down, and why |
| [`references.md`](.agents/references.md) | Sources that help make jstack better, and what we took from each |
| [`adr/`](.agents/adr/) | Big decisions, and why |
| [`todo.md`](.agents/todo.md) | What is still open, and what to do before going public |
