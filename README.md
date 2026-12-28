# jstack

Agent skills for everyday work, collected by Johnny and shared with others. Most are good skills made by other people, read and tested before they are trusted.

## Skills

Type [`/johnny-mode`](skills/johnny-mode/SKILL.md) and your goal. This command is `trusted`. It picks available skills, trusted ones first, does the work, and shows proof. It is based on Lauren Tan's [`poteto-mode`](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md). You can also start any installed skill by its own name. ChatGPT uses another sign: `@johnny-mode` in the app, `$johnny-mode` in Codex.

`trusted` skills have passed our tests. `trial` skills are installed too, but their benefit is not proven yet, so check their results more closely. See [how approval works](.agents/managing-skills.md#testing-for-trusted). "Only you" means the agent will not start the skill by itself in Claude Code or ChatGPT; `/johnny-mode` counts as you asking.

<table>
<thead><tr><th>Skill</th><th>Use it when</th><th>Who starts it</th><th>Status</th><th>Source</th></tr></thead>
<tbody>
<tr><th colspan="5" align="left">Planning</th></tr>
<tr><td><a href="skills/grilling/SKILL.md"><code>grilling</code></a></td><td>A plan or idea still has open questions</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><td><a href="skills/sharpen/SKILL.md"><code>sharpen</code></a></td><td>Your request gets shallow, general answers</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/setup-issues/SKILL.md"><code>setup-issues</code></a></td><td>A project needs one place for open work that every agent can read</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><th colspan="5" align="left">Documents</th></tr>
<tr><td><a href="skills/docx/SKILL.md"><code>docx</code></a></td><td>You need to make, read, or edit a Word file</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/anthropics/skills/tree/main/skills/docx">Anthropic</a>, changed</td></tr>
<tr><td><a href="skills/pptx/SKILL.md"><code>pptx</code></a></td><td>You need to make, read, or edit a PowerPoint file</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/anthropics/skills/tree/main/skills/pptx">Anthropic</a>, changed</td></tr>
<tr><td><a href="skills/xlsx/SKILL.md"><code>xlsx</code></a></td><td>You need to make, read, or fix a spreadsheet</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/anthropics/skills/tree/main/skills/xlsx">Anthropic</a>, changed</td></tr>
<tr><th colspan="5" align="left">Learning</th></tr>
<tr><td><a href="skills/how/SKILL.md"><code>how</code></a></td><td>You want to know how something works</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/why/SKILL.md"><code>why</code></a></td><td>You want to know why it was made that way</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/teach/SKILL.md"><code>teach</code></a></td><td>You want something explained until you understand it</td><td>Only you</td><td>trial</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/teach/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/course/SKILL.md"><code>course</code></a></td><td>You want to learn a topic over several sessions in its own folder</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><td><a href="skills/reframe/SKILL.md"><code>reframe</code></a></td><td>You do not know the expert words for what you are building</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/recall/SKILL.md"><code>recall</code></a></td><td>You forgot where your recent work stands</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/ketchup/SKILL.md"><code>ketchup</code></a></td><td>You were away and want to know what changed in this chat</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><th colspan="5" align="left">Coding</th></tr>
<tr><td><a href="skills/architect/SKILL.md"><code>architect</code></a></td><td>A change touches several parts, or will be hard to change later</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/codebase-design/SKILL.md"><code>codebase-design</code></a></td><td>You design or simplify a module's interface so it is easier to use and test</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md">Matt Pocock</a></td></tr>
<tr><td><a href="skills/domain-modeling/SKILL.md"><code>domain-modeling</code></a></td><td>The team needs shared names for project terms or a record of big decisions</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><td><a href="skills/improve-codebase-architecture/SKILL.md"><code>improve-codebase-architecture</code></a></td><td>A codebase feels tangled and you want to find places worth restructuring</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><td><a href="skills/tdd/SKILL.md"><code>tdd</code></a></td><td>A bug can be caught by a cheap test</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/create-verification-skill/SKILL.md"><code>create-verification-skill</code></a></td><td>A project has no way for agents to test the real app</td><td>Only you</td><td>trial</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/maintain-verification-skill/SKILL.md"><code>maintain-verification-skill</code></a></td><td>The app changed and its testing skill is out of date</td><td>Only you</td><td>trial</td><td><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md">Lauren Tan</a>, changed</td></tr>
<tr><td><a href="skills/ponytail/SKILL.md"><code>ponytail</code></a></td><td>An agent keeps writing more code than the task needs</td><td>You or the agent</td><td>trial</td><td><a href="https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md">Dietrich Gebert</a></td></tr>
<tr><td><a href="skills/retro/SKILL.md"><code>retro</code></a></td><td>An agent kept making avoidable mistakes in a session</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md">Matt Pocock</a>, changed</td></tr>
<tr><th colspan="5" align="left">Design</th></tr>
<tr><td><a href="skills/impeccable/SKILL.md"><code>impeccable</code></a></td><td>You design, review, or polish a screen</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/pbakaus/impeccable">Paul Bakaus</a>, changed</td></tr>
<tr><td><a href="skills/lucian-uxui/SKILL.md"><code>lucian-uxui</code></a></td><td>You want ready-made interactive UI parts or motion from Lucian UX/UI Prompt</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/Seokwoooo/lucian-uxui/tree/main/skills/lucian-uxui">Seokwoooo</a>, changed</td></tr>
<tr><th colspan="5" align="left">Teamwork</th></tr>
<tr><td><a href="skills/to-questionnaire/SKILL.md"><code>to-questionnaire</code></a></td><td>Someone else holds the answers you need</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/productivity/to-questionnaire/SKILL.md">Matt Pocock</a></td></tr>
<tr><td><a href="skills/pr/SKILL.md"><code>pr</code></a></td><td>You are ready to write a GitHub pull request description</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md">Matt Pocock</a></td></tr>
<tr><th colspan="5" align="left">Skill tools</th></tr>
<tr><td><a href="skills/skill-security/SKILL.md"><code>skill-security</code></a></td><td>You want to know if a skill is safe</td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/superagent-ai/skills/tree/main/skills/skill-security">Superagent</a>, changed</td></tr>
<tr><td><a href="skills/writing-for-agents/SKILL.md"><code>writing-for-agents</code></a></td><td>You write or change a skill or an <code>AGENTS.md</code></td><td>You or the agent</td><td>trusted</td><td><a href="https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md">Matt Pocock</a></td></tr>
<tr><td><a href="skills/skill-stocktake/SKILL.md"><code>skill-stocktake</code></a></td><td>You want to find skills that overlap or are out of date</td><td>Only you</td><td>trusted</td><td><a href="https://github.com/affaan-m/ECC/blob/main/skills/skill-stocktake/SKILL.md">ECC</a>, changed</td></tr>
</tbody>
</table>

## Using the skills

Read the Vietnamese [guide](docs/guide/README.md) and [skill pages](docs/skills/README.md).

### Link the skills

Use one installer per skill and app. If you use a skill manager, select skills from `skills/` there and skip the direct linking steps below.

Keep a local copy of this repository in a stable folder. With Git, Node.js and access to this repo, start from a terminal in the parent folder. Skip the first two commands if you are already inside your copy.

```sh
git clone https://github.com/JohnnyPhan1712/jstack.git
cd jstack
node scripts/link-skills.mjs
```

Review the preview for Claude Code, Antigravity and ChatGPT (including Codex). The [linker](scripts/link-skills.mjs) reads `status` from each `skills/<name>/source.json` and includes both `trusted` and `trial`. It skips apps whose settings folders are missing. If an app is skipped, open it once and check the preview again. A line starting with `!` means a name is already taken. Inspect the existing folder before deciding which copy to use.

```sh
node scripts/link-skills.mjs --apply
node scripts/link-skills.mjs --check
```

For each intended app, expect zero additions and removals and a positive “already right” count. Open a new session and check that `johnny-mode` is available. Links point into this copy, so moving or editing it affects the linked skills. After `git pull --ff-only`, repeat the preview, apply and check steps to pick up changes in membership.

For an existing direct install, repeat these steps once to replace links to the old folders. Changing a skill’s status keeps its path stable.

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
