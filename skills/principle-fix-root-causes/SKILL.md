---
name: principle-fix-root-causes
description: "A visible defect may have started upstream. Reproduce the failure on the affected surface."
disable-model-invocation: true
---

# Fix Root Causes

Reproduce the failure on the affected surface. Trace the first divergence between expected and actual state. If the input is legitimate, fix its handling. Otherwise inspect what created it. Test competing explanations with observations and remove temporary probes you own.

Replay the original failure and a related working case. Look for the same cause in other callers and separate any problem outside the authorized fix.
