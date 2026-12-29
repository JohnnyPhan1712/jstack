---
name: tdd
description: "Build a feature or fix a bug test-first, one behavior at a time. Use for a requested regression or integration test, or when a bug has a focused, inexpensive test."
---

# Test-driven development

Adapted from [Matt Pocock's TDD](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/tdd/SKILL.md). Follow the project's tests, glossary and relevant design decisions.

## Choose what to observe

Name the behavior, the public interface a real caller uses and the example that proves it. Choose the narrowest practical test there yourself. Say what it misses. Respect any test scope the user fixed. Ask only if the expected behavior is genuinely ambiguous and affects the outcome.

When several interfaces fit, consult **codebase-design** if available or trace a real caller and use its entry point. See [test examples](tests.md) for independent expectations and [mocking](mocking.md) when external dependencies get in the way. Exercise real project code. For changing inputs such as time, fix them in the test.

## Red, then green

1. Write one focused test for the next observable behavior. Use an expected result from the requirements, a worked example or a verified fixture.
2. Run it before changing the implementation. Save the failing assertion. If it passes, or fails on setup or an unrelated error, repair the reproduction first. A behavior already supported needs no production change.
3. Make the smallest implementation change that meets the expectation. Run the same test and nearby regressions. Keep existing assertions intact unless the requirement changed. If red remains, diagnose it before moving on.
4. Repeat from step 1 for the next behavior. Leave structural cleanup for a separate review after green and rerun the same checks.

## When a permanent test is impractical

Use [Lauren Tan's fallback](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/tdd/SKILL.md#if-a-failing-test-is-impractical) if the only route needs a new harness, brittle mocks or unavailable infrastructure. Save the shortest repeatable command, interaction, screenshot comparison or log check. Replay the same inputs before and after the change where possible. If evidence is missing, say which side and why.

Report the test or fallback, the original failure, the result on the changed version, nearby checks and any remaining gap.
