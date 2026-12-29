# Principles

For every multi-step task, read this index before planning. Also use it for direct steering on a small task. Match intent, including ordinary Vietnamese phrasing and the English names. Recheck triggers when new evidence changes the task.

Read each applicable SKILL.md in full before using it. The links assume a complete checkout. If a link is unavailable, look up that exact skill name in the host's installed skills and verify the intended version. A person starts the command. Johnny Mode and other skills can read the file as a reference. If it is missing, report the gap and use the task's own acceptance checks. Never grant permissions, install a helper or invent a reading from its name.

In the reply, name each principle read this session that shaped a decision and the specific choice it changed. Omit other names. One example is “Prove It Works led me to reopen the exported file and check the saved totals.”

## Choosing a solution

- A small change is growing extra layers → [**principle-laziness-protocol**](../principle-laziness-protocol/SKILL.md)
- You need to choose a data structure before writing logic → [**principle-foundational-thinking**](../principle-foundational-thinking/SKILL.md)
- A new requirement changes an old assumption → [**principle-redesign-from-first-principles**](../principle-redesign-from-first-principles/SKILL.md)
- Two attempts based on the same assumption failed → [**principle-attack-the-premise**](../principle-attack-the-premise/SKILL.md)
- You are about to extend something with obsolete parts → [**principle-subtract-before-you-add**](../principle-subtract-before-you-add/SKILL.md)
- A reader cannot trace a value or its writers → [**principle-minimize-reader-load**](../principle-minimize-reader-load/SKILL.md)
- A planned migration has explicit checkpoints → [**principle-outcome-oriented-execution**](../principle-outcome-oriented-execution/SKILL.md)
- Implementation convenience competes with the user's task → [**principle-experience-first**](../principle-experience-first/SKILL.md)
- An unfamiliar design has no clear precedent or chosen sample → [**principle-exhaust-the-design-space**](../principle-exhaust-the-design-space/SKILL.md)
- A substantial edit or check should be reproducible → [**principle-build-the-lever**](../principle-build-the-lever/SKILL.md)

## Architecture

- The same state rule is scattered across branches → [**principle-model-the-domain**](../principle-model-the-domain/SKILL.md)
- Raw data crosses into a system or framework adapter → [**principle-boundary-discipline**](../principle-boundary-discipline/SKILL.md)
- Two types can be confused or a state should be impossible → [**principle-type-system-discipline**](../principle-type-system-discipline/SKILL.md)
- A command may be interrupted, retried or run twice → [**principle-make-operations-idempotent**](../principle-make-operations-idempotent/SKILL.md)
- A new internal API still has old callers → [**principle-migrate-callers-then-delete-legacy-apis**](../principle-migrate-callers-then-delete-legacy-apis/SKILL.md)
- Concurrent writers could touch the same resource → [**principle-separate-before-serializing-shared-state**](../principle-separate-before-serializing-shared-state/SKILL.md)

## Verification

- You are about to claim the result works → [**principle-prove-it-works**](../principle-prove-it-works/SKILL.md)
- A visible defect may have started upstream → [**principle-fix-root-causes**](../principle-fix-root-causes/SKILL.md)
- Several changes need to be checked and delivered in order → [**principle-sequence-verifiable-units**](../principle-sequence-verifiable-units/SKILL.md)
- You are writing or reviewing a test → [**principle-test-behavior-not-implementation**](../principle-test-behavior-not-implementation/SKILL.md)
- A measured value may influence a decision → [**principle-explain-the-number**](../principle-explain-the-number/SKILL.md)

## Coordination

- Large logs or long tasks are crowding out decisions → [**principle-guard-the-context-window**](../principle-guard-the-context-window/SKILL.md)
- One missing decision or permission could stall other work → [**principle-never-block-on-the-human**](../principle-never-block-on-the-human/SKILL.md)

## Recurring corrections

- The same mistake or correction has happened twice → [**principle-encode-lessons-in-structure**](../principle-encode-lessons-in-structure/SKILL.md)

## Johnny's preferences

- A recommendation combines borrowed facts and local judgment → [**principle-source-transparency**](../principle-source-transparency/SKILL.md)
- A prior decision is needed to understand the current step → [**principle-restore-context**](../principle-restore-context/SKILL.md)
- A capability appears missing or two tools overlap → [**principle-reuse-existing-tools**](../principle-reuse-existing-tools/SKILL.md)
- A shorter or cheaper option could change required behavior → [**principle-quality-first**](../principle-quality-first/SKILL.md)
