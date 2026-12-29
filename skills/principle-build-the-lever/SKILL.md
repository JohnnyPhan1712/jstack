---
name: principle-build-the-lever
description: "A substantial edit or check should be reproducible. Find an existing command or check that can repeat the work."
disable-model-invocation: true
---

# Build the Lever

Find an existing command or check that can repeat the work. If none fits, work one representative example by hand and turn the deterministic part into a small script or fixture. Keep judgment calls visible. Constrain writes to authorized targets.

Run it against the example, a known failure and a second run. Check that reruns leave no duplicate changes. Keep a reusable check with the project when permitted. Report the command, result and limits.
