# Scope

What jstack takes in, what it turns down, and who decides. Read this before suggesting a skill or a change.

jstack exists to **understand and control** the skills we use, and to **get better results** from agents. It is made for Johnny's own work first, then shared with the community. Preserve proven workflows on each host and follow explicit user priorities.

## What belongs here

- **Good skills that already exist.** Write a new one only when nothing fits. Others have already solved many of these problems well.
- **Single skills**, or a small group that needs each other. Never a whole pack: it hides its flow, and packs clash with each other. See [ADR 0001](.agents/adr/0001-single-skills-not-packs.md).
- **Skills useful across projects.** A project's own skills are installed in that project.
- **Skills that work in the agents Johnny uses:** Claude Code, Antigravity, Codex and ChatGPT. Check each host separately, even when they see the same files.
- **Skills we may republish.** Each keeps its license and source from the day it is copied in.

## What does not

- A skill that does a job already covered here.
- A skill that mostly teaches what the model already does well ([awesome-copilot's rule](https://github.com/github/awesome-copilot/blob/main/CONTRIBUTING.md)).
- A skill that an installed program writes and updates by itself. A copy here would fall behind the program, so install the two together, outside jstack.
- A skill Johnny has read and still cannot explain.
- A skill listed in [rejected.md](.agents/rejected.md), unless the reason no longer holds.
- Things made with a skill, such as lessons or reports. jstack holds the tools, not the results.

## Changing a skill that is already here

Bring a problem that really happened: what you asked, what the skill did, and what you expected. "It would be better if..." is not enough ([Matt Pocock's bar](https://github.com/mattpocock/skills/blob/main/SCOPE.md)). Personalizing a skill while it is being taken in is different, and Johnny decides that.

## Who does what

| Who | Can |
|---|---|
| Anyone | Report a problem, suggest a skill |
| Repository collaborators | Also propose changes by pull request |
| Johnny | Review and decide intake and removal. [Standing approval](.agents/managing-skills.md#final-review) governs promotion |

Based on [Matt Pocock's contributing rules](https://github.com/mattpocock/skills/blob/main/CONTRIBUTING.md).
