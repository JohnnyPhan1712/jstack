# References

Ideas worth taking that jstack does not use yet. This is a waiting list, not an archive.

- **Add** a source only if there is at least one idea to take. Write the point and the link, never copy the article.
- **Adopted?** Move the idea to the file where it is used, with its link, and delete it here.
- **Does not fit?** Delete it.

All sources below were read on 2026-12-24.

## Lauren Tan: general working rules

Candidates for `docs/guide/`.

- [What goes in a prompt](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt): goal, done check, proof, what you already know, constraints.
- [State the finish condition up front](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#state-the-finish-condition-up-front): it must be able to pass or fail.
- [How much design a task deserves](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md#how-much-design-work-does-a-task-deserve): most changes need none.
- [Common pitfalls](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md#the-pitfalls) and [24 principles](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md): choose the ones that fit.
- Skip: parts tied to Cursor, model choice, and commands jstack does not have.

## Matt Pocock: running a skill collection

- [`ask-matt`](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md): one skill that tells you which skill to use.
- [Invocation rules](https://github.com/mattpocock/skills/blob/main/.agents/invocation.md): separate skills only a person can start from skills the agent may start.
- [`link-skills.sh`](https://github.com/mattpocock/skills/blob/main/scripts/link-skills.sh): link skills into the agents instead of copying them.
- [`release.yml`](https://github.com/mattpocock/skills/blob/main/.github/workflows/release.yml): numbered versions and a changelog. Useful once the group needs to know what changed.
- Skip: automatic sorting and closing of issues. They serve a large number of users.

## Rajiv Pant: skills from several sources

[Managing AI agent skills at scale](https://rajiv.com/blog/2026/03/23/managing-ai-agent-skills-at-scale-three-repo-architecture/)

- Record the exact source version of each skill, so later changes on both sides can be merged.
- Write down which skills each skill needs.
- Keep personal settings in one section, so updates do not overwrite them.
- Skip: three separate repos. The author calls that overkill for fewer than ten skills from one source.

## GitHub awesome-copilot: accepting outside work

[Contributing rules](https://github.com/github/awesome-copilot/blob/main/CONTRIBUTING.md)

- Do not accept a skill that mostly teaches what the model already does well.
- Review one fixed version, not "the latest".
- Skip: the six-month re-review. Johnny asks for checks when needed.
