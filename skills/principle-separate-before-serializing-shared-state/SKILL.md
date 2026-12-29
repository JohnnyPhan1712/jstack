---
name: principle-separate-before-serializing-shared-state
description: "Concurrent writers could touch the same resource. Map every writer to its files, keys and branches."
disable-model-invocation: true
---

# Separate Before Serializing Shared State

Map every writer to its files, keys and branches. Give each independent result a separate location. Assign one writer per file, including generated indexes. Let a coordinator integrate and check the outputs. Different fields in a single file still share a write target.

If one target is necessary, serialize or use an atomic conditional update. Test overlapping writes with safe data and verify both results survive. This principle grants no delegation or publishing rights.
