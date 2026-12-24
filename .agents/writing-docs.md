# Writing docs

`docs/` is for people who **use** the skills. Rules for looking after the repo stay in `.agents/`.

| Place | Answers | Organized by |
|---|---|---|
| `docs/guide/` | "I have this job. What do I do?" | Job, like [Lauren Tan's guide](https://github.com/cursor/plugins/tree/main/pstack/docs/guide) |
| `docs/skills/<topic>/<skill>.md` | "What is this skill, and when do I use it?" | Topic, one page per skill, like [Matt Pocock's docs](https://github.com/mattpocock/skills/tree/main/docs) |

Topics: `planning`, `coding`, `data`, `writing`, `learning`. Create a topic folder with its first page.

## Limits

These keep the docs small as the number of skills grows.

1. **Only skills in `trusted` get a page.** A skill in `trial` has only its row in the README.
2. **The author already has a good page? Link to it.** Then our page holds only the link and what we changed.
3. **Say each thing once.** The guide says when to use a skill and in what order, then links to the skill page. The skill page never repeats the steps in `SKILL.md`.

## A skill page

Use these sections, from [Matt Pocock's template](https://github.com/mattpocock/skills/blob/main/.agents/writing-docs.md). Leave out the last two when there is nothing real to say.

- **What it does:** its job in one or two sentences, and what makes it different from not using it.
- **When to reach for it:** who starts it, you or the agent. When to use another skill instead.
- **Common questions:** questions people really asked, not invented ones.
- **It's working if:** signs you can see without opening `SKILL.md`.

## Keeping pages right

When a trusted skill is changed, renamed, or removed, fix its page and every guide page that links to it in the same change.
