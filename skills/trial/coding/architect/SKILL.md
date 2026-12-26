---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

For a rule shared by several callers, trace one input through every caller and the final write. Pick a single authoritative implementation. A common interface with different client implementations still lets the rule drift.

For a large or contested design, show the user both shapes, what each costs, and your pick, and let them choose before you write code.
