# Feature

1. Trace the part of the software it touches. Use **how** if you do not know it.
2. Say what the user will be able to do, and how you will check it.
3. Decide the data and structure first. When the change touches several parts or will be hard to change later, use **architect** first.
4. For a screen, use **impeccable**.
5. Build in small steps. Check each one before the next.
6. Try it the way a user would, in the running app. If the project has a `verify-<app>` skill, use it. If it has none and the app will keep growing, suggest **create-verification-skill**.
7. Read your whole change once more. Remove what the goal does not need.

**Done when** the feature works in the running app and the project's own checks pass. Show both.
