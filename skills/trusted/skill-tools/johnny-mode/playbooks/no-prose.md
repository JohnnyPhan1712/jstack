# Audit agent instructions

Adapted from [Lauren Tan’s no-prose](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md).

1. Inventory the requested files and their byte sizes. Separate duplicated facts, enforceable rules and judgment calls. Consolidate duplicates, use [correct](correct.md) for enforceable behavior and retain safety, privacy, permissions and owner decisions. Stop if only essential boundaries remain or the request is audit only.
2. Before seeing outputs, save one or two real tasks, observable probes, a scoring rubric, a removal threshold and a no-regression condition. Record versions and expected cost (nine runs per task). Keep evidence private. Check a good and a broken example.
3. Compare full guidance, project knowledge alone, and minimal root instructions without skills or extra docs. Run each three times in fresh isolated copies of the same revision. Hold task, tools, model and effort fixed. Prefer a capable low-cost model. Separate built-in context from actual file reads. Audit transcripts for inherited instructions, history or sibling access. Quarantine contaminated runs.
4. Strip identifying details from artifacts. Run probes and have an independent model from another provider grade blinded results with order reversed across comparisons. Without isolation, transcripts or an independent judge, report an exploratory result only. Never use it to authorize cuts.
5. Show each condition’s median, range, per-probe counts, files opened or never reached, leaks, bytes and measured cost if available. Apply the declared rule only to tested claims within scope. Preserve unrelated rules. Record recurring failures for [correct](correct.md). Verify the resulting revision against normal project checks.
