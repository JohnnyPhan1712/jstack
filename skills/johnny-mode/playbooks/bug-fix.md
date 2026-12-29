# Bug fix

1. Reproduce on the actual reported surface with sanitized inputs. Minimize the trigger without losing it. For intermittent failures record frequency and control conditions. If unreachable, try a safe local reproduction and disclose the gap.
2. For difficult cases use [Matt’s diagnosis loop](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/diagnosing-bugs/SKILL.md). Trace callers and use **why** for regressions. Rank hypotheses with distinct predictions. Test the most discriminating split, varying one input. Use a debugger or targeted temporary tagged probes. Use [helpers](../SKILL.md#helpers) for independent complex investigations only when authorized. Remove disproven changes you own. Two failed fixes on the same premise call for retesting the premise.
3. Observe the mechanism. Use **architect** for a fix across functions. With **tdd**, first fail on the real caller boundary. Commit the failing regression separately when practical and allowed by checks. Otherwise keep the failure evidence or a reproducible manual check.
4. Fix the cause minimally. Remove temporary instrumentation. Rerun the original full scenario, regression and downstream callers. For recurring agent mistakes use [correct](correct.md), for a wider retrospective suggest **retro**.
5. Report the root cause, fix, sanitized before/after results, counts and any unmatched environment. A unit test alone cannot prove the reported surface recovered.

## Slow paths

Before changing code, define the metric and comparable workload, measure repeated runs after warm-up and profile the hot path. Repeat on the same hardware, inputs, build settings and work volume. Compare medians and spread. Verify outputs and edge cases. Claim no speedup inside noise, with less work, or after environment drift.
