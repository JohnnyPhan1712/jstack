# Feature

1. Trace the part of the software it touches. Use **how** if you do not know it.
2. Say what the user will be able to do, and how you will check it.
3. Decide the data and structure first. When the change touches several parts or will be hard to change later, use **architect** first; use **codebase-design** to keep module interfaces deep and testable, and **domain-modeling** to keep project terms consistent.
4. For a screen, use **impeccable** from the start, not only as a last check. If the user picked a sample, first write down what to take from it (colors, type, layout, first view) and get a yes: impeccable offers its own directions unless the look is described whole. With no sample, let impeccable offer the directions; do not add a second round of choosing. When ready-made interactive parts or motion help, use **lucian-uxui** and map its tokens to the project's look.
5. Build in small steps. Check each one before the next.
6. Try it the way a user would, in the running app. For screens, replay the main task at desktop and phone widths. Check that each action brings the right result into view, keeps keyboard focus usable, and causes no page errors or overflow. Try invalid input, a second edit and reset where relevant. Keep screenshots and failed runs. Before asking about taste, show only working previews and mark repaired copies. If the project has a `verify-<app>` skill, use it (and run **maintain-verification-skill** if the app changed and the skill drifted). If it has none and the app will keep growing, suggest **create-verification-skill**.
7. Read your whole change once more. Remove what the goal does not need. When it touches something many places use, run **blast-radius**. When it follows a written spec, check it with **two-axis-review**. When preparing a pull request, write its body with **pr**.

**Done when** the feature works in the running app and the project's own checks pass. Show both.
