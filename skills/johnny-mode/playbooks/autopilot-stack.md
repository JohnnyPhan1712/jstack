# Autopilot Stack

1. Read the issue graph via [Plan](plan.md). Use unblocked outcomes. Follow [Matt’s integration approach](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/implement-spec/SKILL.md) for related work only. Split independent goals from trunk. Isolate substantial independent work under [helper rules](../SKILL.md#helpers). Request independent checks for important logic. Flag self-checks.
2. Drive each slice via [Autonomous run](autonomous-run.md). For real dependencies base the child on its parent. After a parent update, restack only with [Git authority](git.md). Recheck affected behavior even if patch-id survives. Revisit unblocked work.
3. Use [Opening a PR](opening-a-pr.md) within permissions. Without remote grants keep checked commits and local drafts. For open PRs [monitor](babysit.md) and use [Shipping](shipping.md) to check current evidence. Park blocked chains.
4. Hand off each PR or draft with base, head, dependency, tests and remaining gates. Never merge. Stop pushing on handoff until newly authorized.
