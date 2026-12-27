# References

Sources that help make jstack better. Look here first when improving how it works.

Skills do not go here. A skill's origin is in its own `source.json`, and skills to consider are [issues](issues.md).

**Adding a source:** only if it has at least one idea worth taking. Write the point, never copy the article. **Keep the entry after an idea is used**, and move that idea from "Not used yet" to "Used" with the file it went to. Work to be done goes in an [issue](issues.md).

Sources were read on 2026-12-24 unless dated otherwise. "Not read" says what is left.

## Independent judgment (2026-12-28)

- [NASA, stakeholder expectations](https://www.nasa.gov/reference/4-1-stakeholder-expectations-definition/) — separate needs, constraints and possible designs in [Johnny mode](../skills/trusted/johnny-mode/SKILL.md#start).
- [OpenAI Model Spec](https://model-spec.openai.com/2025-12-18.html) — weigh the cost of a wrong assumption against interrupting the user and respect informed choices in [Johnny mode](../skills/trusted/johnny-mode/SKILL.md#when-to-ask).
- [Anthropic, sycophancy](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models) — test [revisions](managing-skills.md#changing-a-skill) with both unsupported disagreement and corrected evidence.

## Skill evaluation (2026-12-26)

Used in [entry comparisons](managing-skills.md#entry-comparison):

- [Agent Skills](https://agentskills.io/skill-creation/evaluating-skills) — start with a few realistic tasks and compare individual results and costs.
- [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) — [compare new skills](managing-skills.md#entry-comparison) against no guidance and [revisions](managing-skills.md#changing-a-skill) against a saved original. Review traces before changing instructions.
- [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) — [create only necessary resources](managing-skills.md#creating-a-skill), run scripts and check metadata.
- [Writing for Agents](../skills/trusted/writing-for-agents/SKILL.md) — give steps observable completion criteria and move branch-specific details behind pointers when [writing skills](managing-skills.md#creating-a-skill).
- [Google Chrome](https://github.com/GoogleChrome/modern-web-guidance#evals-to-prove-this-works-well) — check the grader against working and failing examples, then inspect both code and behavior.

## Lauren Tan: pstack

- **Link:** [guide](https://github.com/cursor/plugins/tree/main/pstack/docs/guide)
- **Good for:** working with agents, from one task to many at once
- **Used:**
  - Guide split by job → [writing-docs.md](writing-docs.md)
  - Goal, done check, proof, what you know, limits; restate and investigate first; compare options; how much planning → [asking-an-agent.md](../docs/guide/asking-an-agent.md)
  - Proof that fits the work, a way to test each app, questions for numbers, two failed fixes → [checking-the-result.md](../docs/guide/checking-the-result.md)
  - Earn trust first, hand over clearly, ask only when hard to undo, a separate checker → [letting-agents-run.md](../docs/guide/letting-agents-run.md)
  - [Correct](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md) and [no-prose](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md), read 2026-12-26 → [guide](../docs/guide/improving-agent-work.md) and [instruction audits](managing-skills.md#auditing-instructions)
  - One command that picks a playbook and does the work → [johnny-mode](../skills/trusted/johnny-mode/SKILL.md)
  - Compare with and without a skill, one odd session is not a rule → [managing-skills.md](managing-skills.md)
- **Skipped:** the whole pack ([ADR 0001](adr/0001-single-skills-not-packs.md)), parts tied to Cursor, model choice
- **Not read:** most skills, and most of the [24 principles](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md) beyond their summaries

## Matt Pocock: skills

- **Link:** [repo](https://github.com/mattpocock/skills)
- **Good for:** running a skill collection that others use
- **Used:**
  - Folders by trust, a log of rejected skills, who can start a skill, writing for agents → [managing-skills.md](managing-skills.md)
  - A change needs a real problem → [SCOPE.md](../SCOPE.md)
  - One page per finished skill, and its sections → [writing-docs.md](writing-docs.md)
  - Repo rules kept apart from user docs, and when to write an ADR → [AGENTS.md](../AGENTS.md)
  - A script that links skills → [link-skills.mjs](../scripts/link-skills.mjs)
  - An automatic check of every change → [check.yml](../.github/workflows/check.yml)
  - Short commit titles that start with the area → [git.md](git.md)
  - Issue forms, with blank issues turned off → [CONTRIBUTING.md](../CONTRIBUTING.md)
  - Open work as issues, five state labels, and sorting and closing them automatically → [issues.md](issues.md)
  - Let the agent interview you → [asking-an-agent.md](../docs/guide/asking-an-agent.md)
- **Not used yet:** [`ask-matt`](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md), one skill that points to the others; [`release.yml`](https://github.com/mattpocock/skills/blob/main/.github/workflows/release.yml)
- **Skipped:** Discussions, a second place to watch while few people write here; a shared [glossary](https://github.com/mattpocock/skills/blob/main/GLOSSARY.md), because jstack has few terms of its own
- **Not read:** most skills

## Rajiv Pant: skills from several sources

- **Link:** [Managing AI agent skills at scale](https://rajiv.com/blog/2026/03/23/managing-ai-agent-skills-at-scale-three-repo-architecture/)
- **Good for:** tracking and updating skills copied from other people
- **Used:** a source record per skill, what each skill needs, personal settings in one section → [managing-skills.md](managing-skills.md)
- **Not used yet:** letting the agent merge our changes with a new version of the original
- **Skipped:** three separate repos. The author calls that overkill for fewer than ten skills from one source

## Thoughtworks: Technology Radar

- **Link:** [FAQ](https://www.thoughtworks.com/radar/faq)
- **Good for:** deciding how far to trust something new
- **Used:** trust levels → [managing-skills.md](managing-skills.md)
- **Not read:** the radar itself

## GitHub: awesome-copilot

- **Link:** [contributing rules](https://github.com/github/awesome-copilot/blob/main/CONTRIBUTING.md)
- **Good for:** accepting work from people you do not know
- **Used:** no skill for what the model already does well → [SCOPE.md](../SCOPE.md); review one fixed version, and look again every six months → [managing-skills.md](managing-skills.md)
- **Not used yet:** the nightly job that finds what is due
- **Not read:** parts of the submission process

## Vercel: npx skills

- **Link:** [repo](https://github.com/vercel-labs/skills)
- **Good for:** installing skills into many agents
- **Not used yet:** a way for the group to install jstack
- **Skipped:** its [lock file](https://github.com/vercel-labs/skills#lock-file-content-hash) as our source record. It holds the source and exact version, but not the license, what the skill needs, or what we changed, and it sits apart from the skill
