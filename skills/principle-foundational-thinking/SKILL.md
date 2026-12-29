---
name: principle-foundational-thinking
description: "You need to choose a data structure before writing logic. Sketch a real record and follow it through creation, reads, updates and recovery."
disable-model-invocation: true
---

# Foundational Thinking

Sketch a real record and follow it through creation, reads, updates and recovery. Identify the dominant lookup, what must stay true, and what two writers could change at once. Choose a representation and an owner for each mutable fact. Isolate competing writers.

Prove one complete path through the structure before spreading the logic to other callers. Build shared checks early if later work depends on them.
