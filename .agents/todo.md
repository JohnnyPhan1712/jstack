# To do

## Still open

- Numbered versions and a changelog. Waits until the group installs jstack.
- How the group installs jstack. Decide when the first skill reaches `trusted`.

## Skills to consider

None of these has been taken in. Tests ran on 2026-12-24 and 25, on small tasks we made up. Most sides scored near the top, so a tie here is weak evidence.

**Suggested to take, Johnny decides**

- Matt Pocock's [`code-review`](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md): found all 15 planted mistakes in four runs of four. Without it, Claude Code's built-in review found 13 twice, and Antigravity found 15 twice. It needs changes first: it has the same name as the built-in one, starts two helper agents, and points to Matt's setup skill.

**Johnny chooses**

- Matt Pocock's [`wait-what`](https://github.com/mattpocock/skills/blob/main/skills/productivity/wait-what/SKILL.md): explains the last message again. In unmarked pairs, Johnny picked it once and saw no real difference once.

**Suggested to skip**

- Matt Pocock's [`to-spec`](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md) with [`to-tickets`](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md): tied with the plan playbook in `johnny-mode`, 14 of 14 in all four runs on each side.
- Matt Pocock's [`diagnosing-bugs`](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) and [`tdd`](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md): tied with what we have, on two bugs with one run each, and one feature with two runs each.
- Lauren Tan's [`arena`](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) and [`figure-it-out`](https://github.com/cursor/plugins/blob/main/pstack/skills/figure-it-out/SKILL.md): tied with `johnny-mode` on one large change, 15 of 15 in every run, and start several agents.
- Lauren Tan's [`interrogate`](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md): found 15, 14, and 14 of the 15 planted mistakes, and starts several agents.

**Not tested yet**

- Matt Pocock's [`wayfinder`](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md), [`loop-me`](https://github.com/mattpocock/skills/blob/main/skills/in-progress/loop-me/SKILL.md), [`prototype`](https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md), and [`research`](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md). The runs stopped before they gave a result. Make the tasks harder before trying again.
- Lauren Tan's [`swarm`](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md). It starts several agents, so Johnny must accept the cost first.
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
- [ ] No private details left in any file
