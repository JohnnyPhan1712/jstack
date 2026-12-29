---
name: principle-test-behavior-not-implementation
description: "You are writing or reviewing a test. Start with a user-visible contract and derive the expected result from it."
disable-model-invocation: true
---

# Test Behavior, Not Implementation

Start with a user-visible contract and derive the expected result from it. Exercise a public input. Observe returned values, meaningful errors, persisted state or outward effects using an isolated target.

Check that the test detects a wrong value or missing effect and survives an equivalent internal rewrite. Pair a negative case with a positive control. If the test is coupled to a private call sequence, move its assertion to the observable contract.
