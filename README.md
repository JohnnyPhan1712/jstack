# jstack

Agent skills for everyday work, collected by Johnny and shared with others. Most are good skills made by other people, read and tested before they are trusted.

## Skills

Type [`/johnny-mode`](skills/trusted/skill-tools/johnny-mode/SKILL.md) and your goal. This command is `trusted`. It picks available trusted skills, does the work, and shows proof. It is based on Lauren Tan's [`poteto-mode`](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md). You can also start any installed skill by its own name. ChatGPT uses another sign: `@johnny-mode` in the app, `$johnny-mode` in Codex.

Only `trusted` skills are ready for everyday use. Skills in `trial` are for isolated tests. Copies in `review` are saved for later. See [how approval works](.agents/managing-skills.md#testing-for-trusted). "Only you" means the agent will not start the skill by itself in Claude Code or ChatGPT; `/johnny-mode` counts as you asking.

| Topic | Skill | Use it when | Who starts it | Shelf | Source |
|---|---|---|---|---|---|
| planning | [`grilling`](skills/trusted/planning/grilling/SKILL.md) | A plan or idea still has open questions | You or the agent | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md), changed |
| planning | [`sharpen`](skills/trusted/planning/sharpen/SKILL.md) | Your request gets shallow, general answers | Only you | trusted | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md), changed |
| planning | [`setup-issues`](skills/trusted/planning/setup-issues/SKILL.md) | A project needs one place for open work that every agent can read | Only you | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md), changed |
| documents | [`docx`](skills/trial/documents/docx/SKILL.md) | You need to make, read, or edit a Word file | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/docx), changed |
| documents | [`pptx`](skills/trial/documents/pptx/SKILL.md) | You need to make, read, or edit a PowerPoint file | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/pptx), changed |
| documents | [`xlsx`](skills/trial/documents/xlsx/SKILL.md) | You need to make, read, or fix a spreadsheet | Only you | trial | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/xlsx), changed |
| documents | [`unslop`](skills/trial/documents/unslop/SKILL.md) | Writing sounds like a machine wrote it | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md), changed |
| learning | [`how`](skills/trusted/learning/how/SKILL.md) | You want to know how something works | Only you | trusted | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md), changed |
| learning | [`why`](skills/trial/learning/why/SKILL.md) | You want to know why it was made that way | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md), changed |
| learning | [`teach`](skills/trial/learning/teach/SKILL.md) | You want something explained until you understand it | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/teach/SKILL.md), changed |
| learning | [`course`](skills/trial/learning/course/SKILL.md) | You want to learn a topic over several sessions in its own folder | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md), changed |
| learning | [`reframe`](skills/trial/learning/reframe/SKILL.md) | You do not know the expert words for what you are building | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md), changed |
| learning | [`recall`](skills/trial/learning/recall/SKILL.md) | You forgot where your recent work stands | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md), changed |
| learning | [`ketchup`](skills/trial/learning/ketchup/SKILL.md) | You were away and want to know what changed in this chat | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup/SKILL.md), changed |
| coding | [`architect`](skills/trial/coding/architect/SKILL.md) | A change touches several parts, or will be hard to change later | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md), changed |
| coding | [`codebase-design`](skills/trusted/coding/codebase-design/SKILL.md) | You design or simplify a module's interface so it is easier to use and test | You or the agent | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) |
| coding | [`domain-modeling`](skills/trial/coding/domain-modeling/SKILL.md) | The team needs shared names for project terms or a record of big decisions | You or the agent | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md) |
| coding | [`improve-codebase-architecture`](skills/trial/coding/improve-codebase-architecture/SKILL.md) | A codebase feels tangled and you want to find places worth restructuring | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md), changed |
| coding | [`blast-radius`](skills/trial/coding/blast-radius/SKILL.md) | A small change might break something elsewhere | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md), changed |
| coding | [`two-axis-review`](skills/trial/coding/two-axis-review/SKILL.md) | You finished a change that has a written spec, and want it checked before merging | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md), changed |
| coding | [`tdd`](skills/trusted/coding/tdd/SKILL.md) | A bug can be caught by a cheap test | Only you | trusted | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md), changed |
| coding | [`create-verification-skill`](skills/trial/coding/create-verification-skill/SKILL.md) | A project has no way for agents to test the real app | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md), changed |
| coding | [`maintain-verification-skill`](skills/trial/coding/maintain-verification-skill/SKILL.md) | The app changed and its testing skill is out of date | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md), changed |
| coding | [`retro`](skills/trial/coding/retro/SKILL.md) | An agent kept making avoidable mistakes in a session | Only you | trial | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md), changed |
| design | [`impeccable`](skills/trial/design/impeccable/SKILL.md) | You design, review, or polish a screen | You or the agent | trial | [Paul Bakaus](https://github.com/pbakaus/impeccable) |
| design | [`lucian-uxui`](skills/trial/design/lucian-uxui/SKILL.md) | You want ready-made interactive UI parts or motion from Lucian UX/UI Prompt | Only you | trial | [Seokwoooo](https://github.com/Seokwoooo/lucian-uxui/tree/main/skills/lucian-uxui), changed |
| teamwork | [`show-me-your-work`](skills/trial/teamwork/show-me-your-work/SKILL.md) | An agent works long or alone, and you want to review its decisions later | Only you | trial | [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/show-me-your-work/SKILL.md), changed |
| teamwork | [`to-questionnaire`](skills/trusted/teamwork/to-questionnaire/SKILL.md) | Someone else holds the answers you need | Only you | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/to-questionnaire/SKILL.md) |
| teamwork | [`pr`](skills/trusted/teamwork/pr/SKILL.md) | You are ready to write a GitHub pull request description | You or the agent | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md) |
| skill-tools | [`find-skills`](skills/trial/skill-tools/find-skills/SKILL.md) | You want to know if a skill exists for a job | You or the agent | trial | [Vercel](https://github.com/vercel-labs/skills/tree/main/skills/find-skills), changed |
| skill-tools | [`skill-security`](skills/trusted/skill-tools/skill-security/SKILL.md) | You want to know if a skill is safe | You or the agent | trusted | [Superagent](https://github.com/superagent-ai/skills/tree/main/skills/skill-security), changed |
| skill-tools | [`writing-for-agents`](skills/trusted/skill-tools/writing-for-agents/SKILL.md) | You write or change a skill or an `AGENTS.md` | You or the agent | trusted | [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md) |
| skill-tools | [`skill-stocktake`](skills/trial/skill-tools/skill-stocktake/SKILL.md) | You want to find skills that overlap or are out of date | Only you | trial | [ECC](https://github.com/affaan-m/ECC/blob/main/skills/skill-stocktake/SKILL.md), changed |

## Using the skills

Read the Vietnamese [guide](docs/guide/README.md) and [skill pages](docs/skills/README.md).

### Link trusted skills

Keep a local copy of this repository in a stable folder. With Git, Node.js and access to this repo, start from a terminal in the parent folder. Skip the first two commands if you are already inside your copy.

```sh
git clone https://github.com/JohnnyPhan1712/jstack.git
cd jstack
node scripts/link-skills.mjs
```

Review the preview for Claude Code, Antigravity and ChatGPT (including Codex). The [linker](scripts/link-skills.mjs) selects only `skills/trusted`. It skips apps whose settings folders are missing. If an app is skipped, open it once and check the preview again. A line starting with `!` means a name is already taken. Inspect the existing folder before deciding which copy to use.

```sh
node scripts/link-skills.mjs --apply
node scripts/link-skills.mjs --check
```

For each intended app, expect zero additions and removals and a positive “already right” count. Open a new session and check that `johnny-mode` is available. Links point into this copy, so moving or editing it affects the linked skills. After `git pull --ff-only`, repeat the preview, apply and check steps to pick up changes in membership.

If using a separate installer, limit discovery to `skills/trusted`. The repo root also contains skills awaiting evaluation.

## Suggesting or changing something

Read [CONTRIBUTING.md](CONTRIBUTING.md). What jstack takes in, and who decides, is in [SCOPE.md](SCOPE.md).

## License

Johnny's own work is under the [MIT license](LICENSE). Each copied skill keeps the license in its own folder.

## Looking after the repo

`node scripts/check.mjs` finds broken links, missing records, and other slips. Run `git config core.hooksPath .githooks` once, and git runs it before every commit.

These files guide agents, but people read and approve them too.

| File | What it holds |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Short rules for agents that edit this repo |
| [`managing-skills.md`](.agents/managing-skills.md) | How a skill gets in, earns trust, changes, and leaves |
| [`writing-docs.md`](.agents/writing-docs.md) | How to write the guide and skill pages |
| [`git.md`](.agents/git.md) | How to commit, branch, push, and undo |
| [`rejected.md`](.agents/rejected.md) | Skills turned down, and why |
| [`references.md`](.agents/references.md) | Sources that help make jstack better, and what we took from each |
| [`adr/`](.agents/adr/) | Big decisions, and why |
| [`issues.md`](.agents/issues.md) | How open work is tracked in GitHub issues |
