# Prevent a recurring mistake

Based on [Lauren Tan’s correct](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md).

1. Find two occurrences with the same cause in reports, diffs or check output. Capture a failing example and a legitimate neighbor. For a single bug, use [bug-fix](bug-fix.md).
2. Prefer one source of truth or a single operation that makes the mistake impossible. Otherwise try a type constraint, then a lint naming the repair, then a regression test. Keep a short instruction only for judgment that remains. Preserve permission and privacy boundaries.
3. In a disposable copy, reproduce the old failure, show the new guard rejecting it or preventing it by construction, and verify the valid case still works. Run the normal local checks and connect the guard to existing CI where applicable.
4. Report each cause, enforcement location, before/after proof and any untested environment. Replace redundant reminders with the repair path only after verification. For uncertain text use [no-prose](no-prose.md).
