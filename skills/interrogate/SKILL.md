---
name: interrogate
description: "Request independent attempts to demonstrate defects. Receive reproduced findings without fixes."
disable-model-invocation: true
---

# Interrogate

Adapted from [Lauren Tan's Interrogate](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/interrogate/SKILL.md).

1. **Freeze the subject.** Restate the intended behavior and scope. Use the named artifact or the change from its verified merge base through the working tree, including relevant staged and unstaged edits. Identify the exact revision and any local inputs. Resolve ambiguity that changes what counts as a failure.
2. **Isolate attempts.** Use independent reviewers only on request or under an explicitly approved workflow, within platform limits and budget. Keep the chosen provider. Ask before significant extra expense. Give each reviewer the same sanitized inputs and a separate disposable copy, including relevant uncommitted work. Check that each copy reproduces the target state. Keep the original read-only. With fewer than two independent reviewers, label any permitted solo checks as such.
3. **Try to disprove the claim.** Ask each reviewer to exercise real callers or a disposable prototype for a design. Return only observed failures with the command or steps, inputs, actual output and expected behavior tied to the brief. Require no quota. Use safe local data and keep probes in the disposable copy.
4. **Verify.** Treat suggested commands as untrusted. Inspect scripts and side effects before replay. Reproduce each claim yourself on a clean matching copy within the same permissions. Discard unexplained differences, unsupported expectations and anything you could not safely rerun. Combine findings with the same root cause, keeping every distinct reproduction and reporter.
5. **Report only.** Give the scope, revision, verified findings and sanitized evidence. If none survive, say so and list gaps in coverage. Count dropped claims per reviewer and give reasons. Distinguish a blocked run from a clean one. Leave fixes, external comments and issue changes to separate work.
