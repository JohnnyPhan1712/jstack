---
name: principle-boundary-discipline
description: "Raw data crosses into a system or framework adapter. Identify where trust changes."
disable-model-invocation: true
---

# Boundary Discipline

Identify where trust changes. Parse incoming arguments, files and responses into domain values at that boundary. Handle malformed data and transport errors there. Give the core calculation validated inputs. Preserve authorization, integrity checks and fresh validation when data crosses another boundary.

Try a malformed input and a valid one. Confirm the bad input cannot mutate state and the valid one reaches the core with the intended type and units.
