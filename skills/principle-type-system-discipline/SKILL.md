---
name: principle-type-system-discipline
description: "Two types can be confused or a state should be impossible. Name the mistake a caller could make."
disable-model-invocation: true
---

# Type System Discipline

Name the mistake a caller could make. Where the language supports it, give distinct meanings separate types and model alternatives as explicit variants. Parse untyped input and derive types from the authoritative schema. Make new variants demand a decision in each consumer.

Show the type checker rejecting the bad example and accepting a valid one. For constraints the type system cannot express, check them at runtime and test the rejection.
