# To do

## Still open

- Numbered versions and a changelog. Waits until the group installs jstack.
- How the group installs jstack. Decide when the first skill reaches `trusted`.

## Skills to consider

None of these has been taken in.

- Matt Pocock's [`diagnosing-bugs`](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) and [`tdd`](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md). On 2026-12-24 they tied with what we have: two bugs with one run each, and one feature with two runs each. Suggested to skip.
- Lauren Tan's [`interrogate`](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md), [`arena`](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md), [`swarm`](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md), and [`figure-it-out`](https://github.com/cursor/plugins/blob/main/pstack/skills/figure-it-out/SKILL.md): they start several agents, which costs several times more, and name Cursor's models. Johnny must accept the cost first.
- Skills for following pull requests.

## On trial

Choices agreed as a starting point. Look at them again after a few skills have gone through.

- The three shelves, and topics inside them, in [managing-skills.md](managing-skills.md).
- Who can suggest, change, and decide, in [SCOPE.md](../SCOPE.md).
- The group installs only `trusted` skills.
- The four conditions for `trusted`, in [managing-skills.md](managing-skills.md#testing-for-trusted).
- One `source.json` per skill, in [managing-skills.md](managing-skills.md).
- Guide pages by job plus one page per skill in use, all in Vietnamese, in [writing-docs.md](writing-docs.md).
- The log in [rejected.md](rejected.md).
- `/johnny-mode` doing the work at once, in the style of `poteto-mode`.

## Before going public

- [ ] At least one skill in `trusted`, with install steps in the README
- [ ] The automatic check running on GitHub. It is written, and starts with the first push
- [x] `LICENSE` for our own work, and the original license beside every copied skill
- [x] `CONTRIBUTING.md` and two issue forms: report a problem, suggest a skill
- [ ] No private details left in any file
