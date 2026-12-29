---
name: recall
description: "Reconstruct your recent working context from your own chat history, live state, and the shared record (user reports, prior fixes, incidents), then hand back a tight current-state brief. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work."
disable-model-invocation: true
---

# Recall

Resolve named helpers through the active host's skill list and project instructions first. Check the selected SKILL.md, including linked directories and project overrides. Possible roots include `~/.claude/skills`, `~/.codex/skills`, `~/.agents/skills` and `~/.gemini/config/skills`. Do not infer what another app can load. Prefer the requested revision when multiple copies exist. State which copy you used and any gaps.

**Before you start or resume work, you rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next.**

Keep it tight and on-topic. Read only what the in-scope threads need, then stop.

Your context lives in two records. Your own chat history holds what you did and decided. The shared record holds everything that happened around the same code under other names: the symptoms users keep reporting, the fixes that shipped and got reverted, the errors still firing in prod. That second record lives in source control, the issue tracker, chat and issue channels, long-form docs, and error tracking. A feature with a long bug tail keeps most of its story there, so don't reconstruct it from your transcripts alone.

In Claude Code, transcripts live at `~/.claude/projects/<slug>/<session>.jsonl`, where `<slug>` is the workspace path with each separator, colon, and dot turned into "-" (so `D:\Work\my.app` becomes `D--Work-my-app`; match `<slug>` case-insensitively on Windows because drive-letter case can vary). Every line is one record, and project memory notes live beside them in `~/.claude/projects/<slug>/memory/`.

For Antigravity, open `~/.gemini/antigravity/conversation_summaries.db` read-only (SQLite, `mode=ro`). In `conversation_summaries`, keep `parent_conversation_id = ''` and search newest `last_modified_time` first. Parse `workspace_uris` per row. Skip malformed JSON, non-arrays and non-string entries without aborting the search. In SQLite, feed `json_each` a guarded value: `CASE WHEN json_valid(workspace_uris) THEN CASE WHEN json_type(workspace_uris) = 'array' THEN workspace_uris END END`, then keep text entries. Decode file URIs (both `:` and `%3A` occur), normalize paths and match the exact workspace, ignoring case on Windows.

For each matched `conversation_id`, check `~/.gemini/antigravity-cli/brain/` (CLI) and `~/.gemini/antigravity/brain/` (desktop) for `<conversation_id>/.system_generated/logs/transcript.jsonl`. Use the matching steps in `transcript_full.jsonl` for tool arguments, results or truncated fields. Count the same session once. If neither exists, report the gap and continue.

In ChatGPT and Codex, local chats are listed in `~/.codex/state_5.sqlite` (the number can change; open it read-only): table `threads` has `id`, `title`, `cwd` (on Windows it can start with `\\?\`), `updated_at`, `thread_source` (keep `user`), and `rollout_path`, the transcript. An older transcript is compressed and has `.zst` added to that path. In another agent, find where it keeps chat history. If you cannot find it, say so and use the shared record and live state alone.

1. Classify, then route. For a single chat, use the pick-up playbook of **johnny-mode** if present. Otherwise reconcile its last goal with the current files, changes and tracker before resuming within permission. A human-readable summary of your work is a different task. Recall loads working context across recent chats before you act. If the user already gave you a full state capsule (paths, branch, the change), use it and skip the mining.
2. Lock the scope before searching. Pin the window ("recent" is a real range, default the last 3 days, a rolling 72 hours including the cutoff. Only an explicit user range overrides it. Filter individual events by timestamp even in recently updated sessions. Pass that same window to every helper and fallback. Skip undated events when the window cannot be verified), the topic if named, and the workspace (default the active one. Never read another project's transcripts without being asked). Describe only the included work. For a public brief, first extract a list of publishable facts. Write every section, including sources, from that list alone. Treat exclusions and privacy instructions as filters, never as facts to report. Check the final text for excluded names and IDs and remove any sentence that repeats them. Never quietly turn "all" into "recent N".
3. Search directly by default. Only for explicitly authorized, supported and budgeted parallel work, assign the minimum helpers disjoint slices with the same scope and time limits. Tell every subagent to order candidates by real modification time (`ls -t`) and never by UUID name, grep the topic first and then read only the matching chats and only their relevant regions, and skip the current chat plus obvious noise (subagent, eval, and test chats). Each returns the same schema, one block per chat: topic, the user's goal, decisions, open threads, struggles and corrections, and artifacts (PRs, tickets, branches), each citing the chat UUID. For one or two chats, skip the fan-out and search directly. The raw transcripts stay in the subagents. The main thread gets only their findings. If you cannot start subagents, search one chat at a time yourself.
4. Sweep the shared record whenever the topic names a feature, file, subsystem, area, or bug. This is the default, not a judgment call, and "my work on X" does not exempt it. Use available read-only connections, splitting independent sources only under the same delegation conditions, and ask each "what's the current state, what's been tried and didn't hold, and what are users still reporting". Never expand access or contact anyone. Null results are findings. Skip an unavailable MCP and say so. Fold what comes back into the brief. Skip this step only for pure activity recall with no named target ("what did I do this week"), where your own history and live state are the entire answer.
5. Verify against live state. Take the PRs, branches, and tickets that the mining and the sweep surfaced and check them with `git` and `gh`. When the answer hinges on what an agent actually did (the tools it ran, files it read, errors it hit), read the full transcript, not just a trimmed local copy.
6. Write the brief to the contract below. Group by thread. Stay on the named topic.

## Output contract

Lead with the capsule, then the thread status, then the problems, then the next move. Deeper detail goes below or gets cut.

- **Capsule.** At most 5 bullets. What this work is and where it stands overall.
- **Threads.** One line each, prefixed with exactly one status tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[closed unmerged #N]`, `[reverted #N]`, `[unknown]`, or `[planned, not started]`. Use reverted only when a change was actually undone. A closed PR that never merged is closed unmerged. Keep test coverage and results separate. Report unrun cases as unrun and leave unstated outcomes unknown.
- **Problems.** At most 5, the recurring ones. Include the symptoms users keep reporting and any fix that shipped and was reverted, so the next attempt starts where the last one failed.
- **Next move.** The single most useful next action, concrete.

Before sending, drop excluded items entirely, even from scope notes. Include adjacent work only if it blocks the task. A merge or revert establishes repository state. Report production state only with deployment evidence, otherwise say it is unknown. When the capsule and thread lines outgrow a screen, cut detail before you cut threads. Use plain language, cite chat findings by UUID and shared-record findings by their source (PR #, ticket ID, chat permalink, error-tracker issue), and sanitize private context before any public output.

**Reply:** the brief, to the contract above.
