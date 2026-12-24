# Asking an agent

Say what you want and how you will know it is done. Leave the "how" to the agent.

## What a good request has

Up to five things, one sentence each ([Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt)):

| Part | Ask yourself |
|---|---|
| Goal | What is wrong, or what do I want? |
| Done check | What must be true at the end? It has to pass or fail. |
| Proof | What do I want to see? |
| What I know | Which file, link, number, or symptom saves a search? |
| Limits | What must not change? When must it stop and ask me? |

"Make it better" is not a done check. Nobody can say whether it passed.

**An app**

```text
The CSV export drops its last row since yesterday. Reproduce it first, then fix it.
Done means the sample file exports every row. Show me the row counts before and after.
```

**Data**

```text
Find out why March revenue in this report differs from the accounting file.
Done means every difference is explained by named rows. Show me those rows. Do not edit either file.
```

**A document**

```text
Turn these notes into a two-page report for my manager, who has not seen the project.
Done means it opens with the decision we need, and every number links to its source.
```

**A plan**

```text
Plan the next two weeks for a team of four. Here are the tasks and who is free when.
Done means every task has one owner and a date, and nobody is overbooked. List what you had to assume.
```

## Leave out

- **The steps**, unless one really matters. The agent may know a better way.
- **Your guess at the cause**, at first. The agent will look only where you point. Let it describe the problem, then share your guess.

## When you are not sure yourself

| Situation | Say |
|---|---|
| You cannot describe it well | "Interview me before you propose anything. Ask one round of questions at a time." |
| The agent may have misread you | "Tell me what you think I want, in plain words. Do not start yet." |
| You do not know the cause | "Only investigate. Tell me what you know, what you looked at, and your best guesses. Change nothing." |
| There are several ways to do it | "Show me two or three different options, small enough to compare." |

Misunderstanding is the most common way this goes wrong, and an interview is [Matt Pocock's fix for it](https://github.com/mattpocock/skills/blob/main/README.md). The other three come from Lauren Tan: [restating](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt), [investigating first](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/03-understand.md#start-with-a-read-only-investigation), and [comparing options](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md#prototype-instead-of-debating).

## How much planning does it need?

Most work needs none. Based on [Lauren Tan's ladder](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md#how-much-design-work-does-a-task-deserve), simplified:

- **Small and easy to undo:** just ask for it.
- **A question you can settle by trying:** ask for a quick trial, not a discussion.
- **Hard to undo, or touches many parts:** ask for a plan and approve it before work starts.

## Changing the subject

Start a new session, or say "new task". Otherwise the agent may treat it as the next step of the old one.
