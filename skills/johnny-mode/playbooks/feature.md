# Feature

1. Trace the part of the software it touches. Use **how** if you do not know it.
2. Say what the user will be able to do, and how you will check it.
3. Decide the data and structure first. When the change touches several parts or will be hard to change later, use **architect** first; use **codebase-design** to keep module interfaces deep and testable, and **domain-modeling** to keep project terms consistent.
4. For a screen, follow [Screen design](#screen-design).
5. For substantial work identify prerequisites and disjoint outputs. Use [helpers](../SKILL.md#helpers) selectively. Keep coupled changes with one owner. Build and verify small units with **tdd** when applicable. Compare upstream adaptations against their source. Apply [focused cleanup](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/cursor-team-kit/skills/deslop/SKILL.md) to your own diff. Remove unnecessary casts, boilerplate, nesting and comments only after checking behavior.
6. Try it the way a user would, in the running app. For screens, run [the screen checks](#screen-checks). If the project has a `verify-<app>` skill, use it (and run **maintain-verification-skill** if the app changed and the skill drifted). If it has none and the app will keep growing, suggest **create-verification-skill**.
7. Read your whole change once more. Remove what the goal does not need. For shared code, run a real downstream caller with an edge case and a typical input. Check each written requirement against observed behavior. Report project conventions separately. Check the requested environment and actual artifact. Report substitutions as unverified for the target. For an authorized PR follow [Opening a PR](opening-a-pr.md).

**Done when** the feature works in the running app and the project's own checks pass. Show both.

## Screen design

- Establish what must match and what may change. Preserve the existing system or selected sample. Use supplied code or component IDs for behavior, screenshots for layout, video for motion, DESIGN.md for recurring rules and links for context. Record missing assets and replacements. Use only permitted assets.
- For a new product without a clear style, use [Prototype](prototype.md) for two or three distinct options and wait for selection. Small changes, a clear direction or explicit delegation can proceed directly. For a wider rollout build one representative screen with its main interaction and get early approval before expanding. Reuse choices already made.
- Use optional **inspo** (InspoMCP) or Refero for missing examples, **designtaste** for fonts and palettes, **lucian-uxui** for a specific interaction, **impeccable** for hierarchy and refinement. No plugin required. Prefer local references and check contrast yourself.

## Screen checks

Replay the main task at desktop and phone widths. Inspect screenshots against the chosen design. Check contrast, overflow, page errors, keyboard focus and whether each action brings its result into view. Try invalid input, a second edit and reset where relevant.

Keep failed runs, fix defects and replay both widths. For final approval, show a working preview, screenshots and the checks that passed. Flag repairs to comparison copies. If blocked, say which checks remain open and why. Never present an unchecked screen as ready.


## Visual parity

Keep the original and harness untouched. Fix viewport, scale, fonts, data, state, motion frame and rendering environment. Capture repeated baselines to measure noise before comparing. For each state and width compare pixels, inspect differing regions, separate intentional changes from noise and replay interactions. Without a baseline report a visual review only. For an exact match any unexplained difference blocks a pass. Do not loosen the check to pass.
