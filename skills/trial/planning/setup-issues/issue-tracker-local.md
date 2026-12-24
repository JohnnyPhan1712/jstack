# Issue tracker: Local Markdown

Issues and specs for this repo live as markdown files in `.scratch/`.

## What goes in an issue

- **One problem per issue**, short enough for one screen.
- **Four parts:** the problem, what is already known, what to do next, and how to tell it is done.
- **Write it for a reader with no context.** Link to files and sources instead of retelling them.
- **No secrets or private details.** Everyone who can open the repo can read it.

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- The spec is `.scratch/<feature-slug>/spec.md`
- Implementation issues are one file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`, never a single combined tickets file
- Triage state is recorded as a `Status:` line near the top of each issue file (see the label table below)
- Comments and conversation history append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a new file under `.scratch/<feature-slug>/` (creating the directory if needed).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.
