---
name: principle-make-operations-idempotent
description: "A command may be interrupted, retried or run twice. Read the actual state before applying the missing change."
disable-model-invocation: true
---

# Make Operations Idempotent

Read the actual state before applying the missing change. Choose stable identities for effects. Keep completed, pending and uncertain outcomes distinct. For concurrent writes, enforce uniqueness or conditional updates in the system that owns the state. Check whether an external effect already happened before retrying it.

Test a repeated request and interruptions around each write in an isolated fixture. Check the final state, counts and recovery of partial work. A different request should still take effect.
