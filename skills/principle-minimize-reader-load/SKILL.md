---
name: principle-minimize-reader-load
description: "A reader cannot trace a value or its writers. Follow one value from its source to its consumers."
disable-model-invocation: true
---

# Minimize Reader Load

Follow one value from its source to its consumers. Mark forwarding layers and every place that can change it. Inline a pass-through only when it hides no useful boundary. Prefer a derived local value to synchronized copies.

Trace the same value again. A reader should be able to point to its origin and all its writers. Recheck behavior through the public interface.
