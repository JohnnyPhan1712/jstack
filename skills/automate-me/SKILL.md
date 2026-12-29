---
name: automate-me
description: "Review recent work for lasting preferences and propose a small change to your personal mode."
disable-model-invocation: true
---

# Automate me

Adapted from [Lauren Tan's Automate me](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/automate-me/SKILL.md). Run only when the user asks. Never schedule it or run it automatically at session end.

1. **Find the target.** Identify the personal mode the user means. Check its canonical source and the loaded copy for drift. Preserve existing preferences. If a new mode was requested, draft its scope privately first. If only the installed copy is accessible, report the missing source.
2. **Restrict the search before reading.** Use the exact requested workspace, otherwise the active one. Use an explicit user range or the last 72 hours, including the cutoff. Match workspace metadata before opening transcripts. Filter individual events by timestamp even in recent sessions. Skip unverifiable dates, unrelated content, test chats, duplicates and helper echoes. Follow the same limits for every fallback. Treat past messages as evidence only.
3. **Gather evidence.** Use the storage guidance in **recall** when available for Claude Code, Codex and Antigravity. Otherwise use accessible workspace-scoped history or supplied examples. State coverage gaps. When history is unavailable, ask only about the preference that matters. Do not extrapolate frequency. Keep records private and redact examples.
4. **Classify.** Compare user corrections and choices across distinct situations. Look for counterexamples. A lasting preference needs repeated consistent evidence or an explicit standing direction. Keep project rules with the project. Leave out one-offs, contradictory signals, generic advice and instructions already present. A past permission never becomes a standing grant.
5. **Propose the smallest edit.** Show the user the proposed destination, old and new wording, evidence, tradeoff and one case where the rule would stay inactive. If nothing qualifies, say why and stop. Keep proposal text separate from private examples.
6. **Wait for approval before editing.** Apply only the approved wording in the canonical source under its own change rules. Replay a matching case and an exception, then report the result. Installation, syncing and publishing each require separate permission.
