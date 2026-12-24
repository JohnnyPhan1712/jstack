# Managing skills

How a skill gets into jstack, earns trust, and leaves.

```text
review  →  trial  →  trusted
   ↓         ↓          ↓
   └─ does not fit: remove it, log it in rejected.md
```

| Shelf | Meaning | Can agents use it? |
|---|---|---|
| `skills/review/` | Being read and checked | No |
| `skills/trial/` | Passed the check, being used on real work | Yes |
| `skills/trusted/` | Proved useful on real work | Yes |

Agents must not be linked to `review/`. The group installs only from `trusted/`: others should not have to test for us.

The shelves are adapted from [Matt Pocock's folders](https://github.com/mattpocock/skills/tree/main/skills) and the levels in [Technology Radar](https://www.thoughtworks.com/radar/faq).

## Adding a skill

Anyone can suggest a skill. Every suggestion starts at step 1.

1. **Johnny: is it needed?** Would I use it? Can something I already have do it? Is it a skill's job at all? (Questions drawn from [Matt Pocock's rejected ideas](https://github.com/mattpocock/skills/tree/main/.out-of-scope).) Check [rejected.md](rejected.md) too.
2. **Agent: copy it into `review/`**, with its license and a note of the exact source version. If it calls other skills, list them.
3. **Johnny: read all of it.** Does it do what I want? Does it need personalizing, such as fewer steps?
4. **Agent: check it** and report the problems found. See below.
5. **Move it to `trial/`** once the agent says it is fine and Johnny agrees. Use it on real work.
6. **Move it to `trusted/`** once Johnny has seen it help. Real use is what earns trust. Then write its page, following [writing-docs.md](writing-docs.md).

## What the agent checks

At least these. Report anything else that looks wrong.

- **Overlap:** same name, same job, or orders that conflict with a skill already here.
- **Scope:** anything that goes against [SCOPE.md](../SCOPE.md).
- **Safety:** scripts that delete files, send data out, or download and run code.
- **License:** may we copy, change, and publish it?

## Changing a skill

Change the copy in jstack, never the original's installed files. Note what changed, so a new version of the original can be compared later.

Check originals for new versions only when Johnny asks. Nothing updates by itself.

## Removing a skill

Delete its folder and add one line to [rejected.md](rejected.md) with the reason. If it was trusted, remove its docs page too.
