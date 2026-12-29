# Investigate

Read only. The result is an answer, not a change.

1. Say what question you are answering, and what the user will do with the answer.
2. Pick the skill:
   - How something works: **how**
   - Why it was made that way: **why**
   - The user wants to understand it properly: **teach**, which uses both
   - The user wants to learn a topic over many sessions in its own folder: suggest **course** and let them start it
   - The user knows what they want but not what it is called: **reframe**
   - A topic outside the project: follow [source lookup](#source-lookup)
3. Follow the evidence. Keep a link or a file and line for each claim.
4. Look for something that would prove your answer wrong.
5. Test the premise. Answer simple questions directly. For complex systems give overview, key concepts, execution path, where to look and pitfalls. For choices show tradeoffs and recommend a course. A question about the cause alone authorizes no fix. Switch only for an actual change request.

## Diagnosis

- **Existing artifact** · Identify format, time base, build and coverage. Work on a redacted copy. Cite exact events, correlate timestamps or IDs and map to source when possible. One trace rarely proves cause. State competing explanations, confidence and missing controls. Never replay the system implicitly.
- **Live signal** · With no useful recording, define a prediction and the least invasive authorized local probe. Bound capture time and overhead, record the workload and baseline, isolate a function and test the prediction against a control. Avoid production intervention, code edits or external uploads. If permission is missing, name the unresolved fact and stop at diagnosis.

**Done when** the question is answered, each claim has a source, and guesses are marked.

## Source lookup

Try the original public source with built-in tools first. If a post, comment, file or video transcript is missing, use the installed **agent-reach** skill for read-only access when available. Cite the original. If access still fails, identify the missing evidence and continue with verified material.
