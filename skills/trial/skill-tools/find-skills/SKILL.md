---
name: find-skills
description: Helps users discover and install agent skills when they ask questions like "how do I do X", "find a skill for X", "is there a skill that can...", or express interest in extending capabilities. This skill should be used when the user is looking for functionality that might exist as an installable skill.
---

# Find Skills

This skill helps you discover and install skills from the open agent skills ecosystem.

## When to Use This Skill

Use this skill when the user:

- Asks "how do I do X" where X might be a common task with an existing skill
- Says "find a skill for X" or "is there a skill for X"
- Asks "can you do X" where X is a specialized capability
- Expresses interest in extending agent capabilities
- Wants to search for tools, templates, or workflows
- Mentions they wish they had help with a specific domain (design, testing, deployment, etc.)

## What is the Skills CLI?

The Skills CLI (`npx skills`) is the package manager for the open agent skills ecosystem. Skills are modular packages that extend agent capabilities with specialized knowledge, workflows, and tools.

**Key commands:**

- `npx skills find [query] [--owner <owner>]` - Search for skills interactively or by keyword, optionally scoped to a GitHub owner

**Browse skills at:** https://skills.sh/

## How to Help Users Find Skills

### Step 1: Understand What They Need

When a user asks for help with something, identify:

1. The domain (e.g., React, testing, design, deployment)
2. The specific task (e.g., writing tests, creating animations, reviewing PRs)
3. Whether this is a common enough task that a skill likely exists

### Step 2: Check the Leaderboard First

Before running a CLI search, check the [skills.sh leaderboard](https://skills.sh/) to see if a well-known skill already exists for the domain. The leaderboard ranks skills by total installs, surfacing the most popular and battle-tested options.

For example, top skills for web development include:
- `vercel-labs/agent-skills` — React, Next.js, web design (100K+ installs each)
- `anthropics/skills` — Frontend design, document processing (100K+ installs)

### Step 3: Search for Skills

If the leaderboard doesn't cover the user's need, search `skills.sh` first:

```bash
npx skills find [query] [--owner <owner>]
```

For example:

- User asks "how do I make my React app faster?" → `npx skills find react performance`
- User asks "can you help me with PR reviews?" → `npx skills find pr review`
- User asks "I need to create a changelog" → `npx skills find changelog`

If `skills.sh` returns few strong matches, also search GitHub (e.g. `gh search` or web search for `SKILL.md` repos) and, when running in Antigravity, check the Agent Marketplace (`search_marketplace`).

### Step 4: Read and Vet Top Candidates Before Proposing

**Never recommend or reject a skill from search metadata alone.** For the top 1–3 candidates:

1. **Check surface signals** — install count (prefer 1K+; cautious under 100), source reputation (`vercel-labs`, `anthropics`, `microsoft`, known authors), and GitHub stars (<100 warrants extra care).
2. **Read the actual `SKILL.md`** (and any files it points to) from its source repo.
3. **Cross-check against jstack** before speaking:
   - `SCOPE.md` (cross-project, single skill or small coupled set, works in the agents it names, republishable license).
   - `.agents/rejected.md` (already turned down, and whether the reason still holds).
   - Existing skills in `skills/` (does it overlap something we already have?).
   - `needs` (other skills, tools, MCP servers, accounts, API keys) and license.

### Step 5: Propose in One Pass

Present the vetted top 1–3 candidates once, in the user's language, with:

1. Skill name, source link, install count/stars, and what it actually does (from reading `SKILL.md`).
2. `needs`, license, and compatibility with the agents named in `SCOPE.md`.
3. Overlap check against skills already in jstack.
4. One clear verdict per candidate (matching `.agents/managing-skills.md`):
   - **needed** — fits scope, fills a clear gap, ready for Johnny to approve into `trial`.
   - **not needed** — only on concrete grounds (wrong harness/environment, missing license, outside `SCOPE.md`, or a one-time setup job).
   - **needs testing** — overlaps an existing skill or might not beat working without it; do not guess from reading alone.

### Step 6: Never Install Directly

Never install a found skill straight into an agent. Wait for Johnny's decision, then follow `.agents/managing-skills.md` for jstack skills. If only one project needs it, show the user the project-local install command and let them run it.

## Common Skill Categories

When searching, consider these common categories:

| Category        | Example Queries                          |
| --------------- | ---------------------------------------- |
| Web Development | react, nextjs, typescript, css, tailwind |
| Testing         | testing, jest, playwright, e2e           |
| DevOps          | deploy, docker, kubernetes, ci-cd        |
| Documentation   | docs, readme, changelog, api-docs        |
| Code Quality    | review, lint, refactor, best-practices   |
| Design          | ui, ux, design-system, accessibility     |
| Productivity    | workflow, automation, git                |

## Tips for Effective Searches

1. **Use specific keywords**: "react testing" is better than just "testing"
2. **Try alternative terms**: If "deploy" doesn't work, try "deployment" or "ci-cd"
3. **Check popular sources**: Many skills come from `vercel-labs/agent-skills` or `ComposioHQ/awesome-claude-skills`

## When No Skills Are Found

If no relevant skills exist:

1. Acknowledge that no existing skill was found
2. Offer to help with the task directly using your general capabilities
3. Suggest the user could create their own skill with `npx skills init`

Example:

```
I searched for skills related to "xyz" but didn't find any matches.
I can still help you with this task directly! Would you like me to proceed?

If this is something you do often, you could create your own skill:
npx skills init my-xyz-skill
```
