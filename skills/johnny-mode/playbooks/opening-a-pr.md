# Opening a PR

1. Read [Git workflow](git.md), local templates, review policy and tracker. Verify remote, actual destination (parent branch for a genuine stack), commit range, diff and tests. Remove incidental changes you own. Split by review goal and order commits. Use [Feature](feature.md) checks for cleanup.
2. Draft locally. Follow the project title convention or `type(scope): subject`. Use **pr** when available. Aim for 40 lines with Why, Summary (a small diagram or diff), Evidence (actual before and after, limits), optional Tradeoffs and Merge Danger (reversibility and affected callers). Follow required templates. Use neutral issue references. Inspect existing links, commits and text for automatic closure. Hold unintended effects.
3. A local draft runs no remote creation command, including dry run. Check push, draft creation and ready publication grants separately. Prefer a draft for useful early feedback. Verify the resulting base, head, review state, linked issues and URL after any authorized write.
4. Return the draft or verified URL and missing permissions. Only [monitor](babysit.md) on request or in Autopilot. Opening grants no merge.
