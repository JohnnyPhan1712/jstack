---
name: principle-migrate-callers-then-delete-legacy-apis
description: "A new internal API still has old callers. Inventory direct, dynamic and downstream callers, including examples and tests."
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

Inventory direct, dynamic and downstream callers, including examples and tests. Where all consumers are controlled, move them together, run their checks and verify the old interface has no users. Retire it only within removal authority.

For external or unknown consumers, keep compatibility and propose a migration window with a way to verify adoption. Exercise an existing consumer and a migrated one before removing the old path.
