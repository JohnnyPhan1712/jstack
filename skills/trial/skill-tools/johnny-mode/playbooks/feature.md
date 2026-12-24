# Feature

1. Trace the part of the software it touches. Use **how** if you do not know it.
2. Say what the user will be able to do, and how you will check it.
3. Decide the data and structure first. When the change touches several parts or will be hard to change later, use **architect** first; use **codebase-design** to keep module interfaces deep and testable, and **domain-modeling** to keep project terms consistent.
4. For a screen, use **impeccable**.
5. Build in small steps. Check each one before the next.
6. Try it the way a user would, in the running app. If the project has a `verify-<app>` skill, use it (and run **maintain-verification-skill** if the app changed and the skill drifted). If it has none and the app will keep growing, suggest **create-verification-skill**.
7. Read your whole change once more. Remove what the goal does not need. When it touches something many places use, run **blast-radius**. When it follows a written spec, check it with **two-axis-review**. When preparing a pull request, write its body with **pr**.

**Done when** the feature works in the running app and the project's own checks pass. Show both.
