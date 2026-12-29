---
name: principle-outcome-oriented-execution
description: "A planned migration has explicit checkpoints. Describe the desired final state and the checks at each phase."
disable-model-invocation: true
---

# Outcome-Oriented Execution

Describe the desired final state and the checks at each phase. Identify any approved temporary breakage, its isolated location, rollback and repair deadline. Keep shared and published states usable. Without an agreed exception, keep each step passing.

Limit temporary compatibility code to real callers. At the end, check behavior on the target, static checks and consumers. Report any remaining transition and its owner.
