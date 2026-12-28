# Bug fix

1. Make the bug happen yourself. If you cannot, say what you tried and ask for the missing detail.
2. List possible causes. Pick the test that rules out the most, run it, repeat until one is left. Use **why** when it worked before.
3. Confirm the cause by seeing it happen, not by reasoning alone.
4. When a cheap test can catch it, use **tdd**: a failing test first, then the fix.
5. Make the smallest fix at the cause. Undo every change that was only for a cause you ruled out.
6. Repeat step 1. The bug must be gone. Check what else uses the code you changed. For recurring agent errors follow [correct](correct.md). For a wider session review suggest **retro** afterwards.

Two failed fixes from the same idea mean the idea is wrong. Go back to step 2.

**Done when** the same steps that showed the bug now work. Show before and after.
