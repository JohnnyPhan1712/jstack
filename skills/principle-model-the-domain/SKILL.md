---
name: principle-model-the-domain
description: "The same state rule is scattered across branches. List the legal states and events using the project's vocabulary."
disable-model-invocation: true
---

# Model the Domain

List the legal states and events using the project's vocabulary. Identify combinations that make no sense. When multiple callers duplicate these decisions, put transitions and invariants in one structure, such as a transition table or a tagged union. Keep a simple local rule local.

Run a valid transition and a forbidden one through the public interface. Check that consumers derive the same result from the shared model.
