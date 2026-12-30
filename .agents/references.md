# References

Sources that help make jstack better. Look here first when improving how it works.

Before studying a collection, check the [review milestones](issues.md#review-milestones) for the active source and earlier decisions.

Skills do not go here. A skill's origin is in its own `source.json`, and skills to consider are [issues](issues.md).

**Adding a source:** only if it has at least one idea worth taking. Write the point, never copy the article. **Keep the entry after an idea is used**, and move that idea from "Not used yet" to "Used" with the file it went to. Work to be done goes in an [issue](issues.md).

Sources were read on 2026-12-24 unless dated otherwise. "Not read" says what is left.

## Independent judgment (2026-12-28)

- [NASA, stakeholder expectations](https://www.nasa.gov/reference/4-1-stakeholder-expectations-definition/) — separate needs, constraints and possible designs in [Johnny mode](../skills/johnny-mode/SKILL.md#start).
- [OpenAI Model Spec](https://model-spec.openai.com/2025-12-18.html) — weigh the cost of a wrong assumption against interrupting the user and respect informed choices in [Johnny mode](../skills/johnny-mode/SKILL.md#when-to-ask).
- [Anthropic, sycophancy](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models) — test [revisions](managing-skills.md#changing-a-skill) with both unsupported disagreement and corrected evidence.

## Skill evaluation (2026-12-26)

Used in [entry comparisons](managing-skills.md#entry-comparison):

- [Agent Skills](https://agentskills.io/skill-creation/evaluating-skills) — start with a few realistic tasks and compare individual results and costs.
- [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) — [compare new skills](managing-skills.md#entry-comparison) against no guidance and [revisions](managing-skills.md#changing-a-skill) against a saved original. Review traces before changing instructions.
- [OpenAI Skill Creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md) — [create only necessary resources](managing-skills.md#creating-a-skill), run scripts and check metadata.
- [Writing for Agents](../skills/writing-for-agents/SKILL.md) — give steps observable completion criteria and move branch-specific details behind pointers when [writing skills](managing-skills.md#creating-a-skill).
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
  - One command that picks a playbook and does the work → [johnny-mode](../skills/johnny-mode/SKILL.md)
  - Compare with and without a skill, one odd session is not a rule → [managing-skills.md](managing-skills.md)
- **Skipped:** the whole pack ([ADR 0001](adr/0001-single-skills-not-packs.md)), parts tied to Cursor, model choice
- [24 principles](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/08-principles.md) → [trigger index](../skills/johnny-mode/principles.md) alongside four personal rules.

### Reviewing the adaptation (2026-12-29)

The [decision index](https://github.com/JohnnyPhan1712/jstack/issues/65) tracks the original choices. The [delegated decisions](https://github.com/JohnnyPhan1712/jstack/issues/68) record the agent's choices and when to revisit them. Neither grants permission to publish.

Trace a [user example](../docs/guide/recipes.md) to its chapter, the [router](../skills/johnny-mode/SKILL.md#playbooks), its playbook and the helper's source.json. Check the observable result and the point at which work must stop. For example, [saving 50.000](../docs/guide/build-and-clean.md) requires [reproducing the error](../skills/johnny-mode/playbooks/bug-fix.md), using [TDD](../skills/tdd/source.json) where practical and reading the persisted amount. A passing display check alone misses the [known failure](rejected.md).

The [repository checker](../scripts/check.mjs) compares indexes and invocation flags. Use [workflow and artifact evidence](managing-skills.md#entry-comparison) for actual behavior. A valid index does not prove a host loaded the expected copy.

### Setup, continuous work and PR handoffs

- [Lauren’s autonomous-run](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/autonomous-run.md) → [autonomous-run](../skills/johnny-mode/playbooks/autonomous-run.md)
- [Lauren’s pause-safely](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/pause-safely.md) → [pause-safely](../skills/johnny-mode/playbooks/pause-safely.md)
- [Lauren’s session-pickup](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/session-pickup.md) → [pick-up](../skills/johnny-mode/playbooks/pick-up.md)
- [Lauren’s autopilot-stack](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/autopilot-stack.md) → [autopilot-stack](../skills/johnny-mode/playbooks/autopilot-stack.md)
- [Lauren’s autopilot-full](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/autopilot-full.md) → [autopilot-full](../skills/johnny-mode/playbooks/autopilot-full.md)
- [Lauren’s opening-a-pr](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/opening-a-pr.md) → [opening-a-pr](../skills/johnny-mode/playbooks/opening-a-pr.md)
- [Lauren’s babysit](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/babysit.md) → [babysit](../skills/johnny-mode/playbooks/babysit.md)
- [Lauren’s shipping](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/shipping.md) → [shipping](../skills/johnny-mode/playbooks/shipping.md)
- [Lauren’s worktree-cleanup](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/worktree-cleanup.md) → [git](../skills/johnny-mode/playbooks/git.md)


### Implementation and verification

- [Lauren’s multi-phase-plan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md) → [plan](../skills/johnny-mode/playbooks/plan.md)
- [Lauren’s investigation](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/investigation.md) → [investigate](../skills/johnny-mode/playbooks/investigate.md)
- [Lauren’s runtime-forensics](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/runtime-forensics.md) → [investigate](../skills/johnny-mode/playbooks/investigate.md)
- [Lauren’s trace-forensics](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/trace-forensics.md) → [investigate](../skills/johnny-mode/playbooks/investigate.md)
- [Lauren’s feature](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/feature.md) → [feature](../skills/johnny-mode/playbooks/feature.md)
- [Lauren’s prototype](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/prototype.md) → [prototype](../skills/johnny-mode/playbooks/prototype.md)
- [Lauren’s visual-parity](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/visual-parity.md) → on hold in [#67](https://github.com/JohnnyPhan1712/jstack/issues/67)
- [Lauren’s bug-fix](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/bug-fix.md) → [bug-fix](../skills/johnny-mode/playbooks/bug-fix.md)
- [Lauren’s perf-issue](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/perf-issue.md) → [bug-fix](../skills/johnny-mode/playbooks/bug-fix.md)
- [Lauren’s refactoring](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/refactoring.md) → [refactoring](../skills/johnny-mode/playbooks/refactoring.md)
- [Lauren’s hillclimb](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/hillclimb.md) → [data](../skills/johnny-mode/playbooks/data.md)
- [Lauren’s authoring-a-skill](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/authoring-a-skill.md) → [skills](../skills/johnny-mode/playbooks/skills.md)
- [Lauren’s eval](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/poteto-mode/playbooks/eval.md) → [skills](../skills/johnny-mode/playbooks/skills.md)

## Matt Pocock: skills

- **Link:** [repo](https://github.com/mattpocock/skills)
- **Good for:** running a skill collection that others use
- **Used:**
  - A log of rejected skills, who can start a skill, writing for agents → [managing-skills.md](managing-skills.md)
  - A change needs a real problem → [SCOPE.md](../SCOPE.md)
  - One page per finished skill, and its sections → [writing-docs.md](writing-docs.md)
  - Repo rules kept apart from user docs, and when to write an ADR → [AGENTS.md](../AGENTS.md)
  - An automatic check of every change → [check.yml](../.github/workflows/check.yml)
  - Short commit titles that start with the area → [git.md](git.md)
  - Issue forms, with blank issues turned off → [CONTRIBUTING.md](../CONTRIBUTING.md)
  - Open work as issues, five state labels, and automatic triage with manual closure → [issues.md](issues.md)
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
- **Used:** list and install selected skills → [installation](../README.md#skills-cli)
- **Skipped:** its [lock file](https://github.com/vercel-labs/skills#lock-file-content-hash) as our source record. It holds the source and exact version, but not the license, what the skill needs, or what we changed, and it sits apart from the skill
