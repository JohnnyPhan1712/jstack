# Refactoring

1. Pin scope, public behavior and callers. Record outputs, errors, side effects and representative and boundary inputs before changes. Confirm tests detect a deliberate mismatch on an isolated copy.
2. Use **codebase-design** or inspect the interface directly. Separate bug fixes and feature work from structural edits. For external APIs plan compatibility, migration and deprecation before removal.
3. Change one unit, replay identical inputs and exercise real callers. For a wide change expand first, migrate consumers in verifiable batches, then contract only once no consumer needs the old path. Preserve the previous interface until then.
4. Stop on unexplained differences. Undo only your failed change. Report equivalence evidence, coverage gaps and migration state.
