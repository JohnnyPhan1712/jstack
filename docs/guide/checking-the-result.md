# Checking the result

"Done" is a claim. Ask for something you can check yourself.

## Match the proof to the work

| Work | Weak proof | Good proof |
|---|---|---|
| App | "It builds", "tests pass" | The changed screen or command, really used, with a screenshot or output |
| Bug fix | "I fixed the cause" | The same steps failing before and working after |
| Data | A total that looks right | The total matched to its source, plus a few rows checked by hand |
| Document | "I checked the facts" | A link beside each claim, and the links open |
| Plan | A neat table | Every task has an owner and a date, and the assumptions are listed |

The app and bug rows follow [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#state-the-finish-condition-up-front). The others apply the same idea to other work.

If a check could not run, the right answer is "not proven", with the reason. It is not a pass.

## Give each app a way to be tested

An agent can only prove that an app works if it knows how to open it and use it. Set this up once per app, and you no longer have to click through every change yourself. Based on [Lauren Tan's project verification](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#create-a-project-verification-skill).

**Once per app.** Have the agent write down, inside that project:

- how to start the app from nothing, and how to tell it is ready
- how to use it the way a person does
- what to save as proof, such as screenshots, and where
- how to close what it opened
- the main features, how to reach each one, and what shows that it works

Then have it follow its own instructions once, from start to end. Instructions nobody has run are a draft.

**Every change.** Ask for the proof in the request:

```text
Add a button that archives all selected orders. Test it in the running app, the way a user would.
Show me a screenshot before and after, and check that the orders are archived in the database.
```

**When the app changes.** The instructions go out of date. Have them checked against the real app after each large change. Lauren Tan does it at least once a day; for a small project that is more than you need (our view).

## Warning signs

- **Sure of itself, but no evidence.** A good answer says "I could not check this" when that is true.
- **A number that looks too good.** Ask why it is that high, and what else could explain it. Then ask for it to be measured again. ([Lauren Tan's questions for numbers](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist))
- **More changed than you asked for.** Ask what each extra change is for, or have it removed.

## When fixes keep failing

After two failed fixes, stop trying a third of the same kind. Both probably share a wrong assumption ([Attack the Premise](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-attack-the-premise/SKILL.md)):

```text
Two fixes have failed. What did both of them assume? Test that assumption before changing anything else.
```

## When the same mistake comes back

Correcting it in chat helps once. If it happens twice, change something so it cannot happen again: a check that fails, or a template. A written rule comes last, because nothing stops an agent from skipping it. ([Lauren Tan's order](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/09-make-it-yours.md#fix-the-environment-with-correct))
