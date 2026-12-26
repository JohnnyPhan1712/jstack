# Feature

1. Trace the part of the software it touches. Use **how** if you do not know it.
2. Say what the user will be able to do, and how you will check it.
3. Decide the data and structure first. When the change touches several parts or will be hard to change later, use **architect** first; use **codebase-design** to keep module interfaces deep and testable, and **domain-modeling** to keep project terms consistent.
4. For a screen, follow [Screen design](#screen-design).
5. Build in small steps. Check each one before the next.
6. Try it the way a user would, in the running app. For screens, run [the screen checks](#screen-checks). If the project has a `verify-<app>` skill, use it (and run **maintain-verification-skill** if the app changed and the skill drifted). If it has none and the app will keep growing, suggest **create-verification-skill**.
7. Read your whole change once more. Remove what the goal does not need. For shared code, run a real downstream caller with an edge case and a typical input. Check each written requirement against observed behavior. Report project conventions separately. When preparing a pull request, write its body with **pr**.

**Done when** the feature works in the running app and the project's own checks pass. Show both.

## Screen design

- Reuse the chosen sample or existing design system. Carry over type, colors, layout and the main action visible on entry. Skip reconfirmation.
- If a reference is missing, use available tools for that gap only. Use **inspo** (InspoMCP) for real screen layouts and components, **designtaste** (DesignTaste MCP) for licensed fonts and contrast-checked palettes. Without them, use local examples and check contrast yourself.
- With a clear brief and no established look, design directly. If the direction is unclear, sketch two or three distinct options locally. Compare them against the main task, pick the strongest and build it. Pause for a choice only if requested or if the goal itself needs clarification.
- Use design skills only on request or for a specific gap. For example, use **impeccable** to resolve unclear hierarchy or **lucian-uxui** for a particular interaction. Preserve the chosen look.

## Screen checks

Replay the main task at desktop and phone widths. Inspect screenshots against the chosen design. Check contrast, overflow, page errors, keyboard focus and whether each action brings its result into view. Try invalid input, a second edit and reset where relevant.

Keep failed runs, fix defects and replay both widths. For final approval, show a working preview, screenshots and the checks that passed. Flag repairs to comparison copies. If blocked, say which checks remain open and why. Never present an unchecked screen as ready.
