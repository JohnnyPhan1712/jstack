---
name: principle-laziness-protocol
description: "A small change is growing extra layers. Find the smallest edit that covers the requirement."
disable-model-invocation: true
---

# Laziness Protocol

Find the smallest edit that covers the requirement. Start with a concrete failing example. Locate the existing owner of the decision and try changing it in place. If another layer is necessary, name the case it handles.

Compare the observed result with the requirement, including edge cases. Keep additional code when removing it would cost correctness, safety or clarity.
