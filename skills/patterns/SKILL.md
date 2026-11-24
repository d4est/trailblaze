---
name: patterns
description: Choose an architecture or design pattern for a design decision (services or a monolith, ports and adapters, CQRS, layering, events), weighed against the project's forces. Sourced guidance, chosen by forces, open to correction.
---

# Patterns

Sourced guidance, chosen by forces, open to correction.

Answer the design decision with a **decision table**: one row per question the decision touches, each choice admitted by a **force** of the project and backed by a source. A force is a concrete fact you can point to in the spec, the code or the user's words, such as a second adapter or two teams that deploy apart (R5 in [combine.md](combine.md)).

## Procedure

1. **Find the touched questions.** Read [map.md](map.md). Match the decision against [Start here](map.md#start-here) and the [Symptoms](map.md#symptoms) table, and name every question of the seven it touches. Done when each touched question is named.
2. **Pick at most 3 candidates per question.** Take them from the map's table for that question, under [Patterns by question](map.md#patterns-by-question), keeping those whose *enters when* fits the project. Read each candidate's `README.md`, and its `sources.md` when you cite an entry. Done when each touched question has 0 to 3 candidates, each read through its README.
3. **Weigh each candidate against the forces.** A candidate is admitted when a force matches its *Enters when* and none matches its *Avoid when*. Choose the one admitted candidate whose *Trade-offs* the project can best pay; when none is admitted, the answer is "none". When the map lists no pattern for the question, the answer is "none" too, and the row says trailblaze has no pattern for it yet. Done when each candidate is chosen or rejected with its reason.
4. **Check the combination** against [combine.md](combine.md): one choice per question per place (R2), every nesting valid (R4), no pair the map lists under [Conflicts](map.md#conflicts), and the principles on every boundary the choices draw. A stack from the map's [Common stacks](map.md#common-stacks) whose `fits_when` matches the forces is a known-good combination. On a breach, change a choice and weigh again from step 3. Done when the combination passes every rule of combine.md.
5. **Return the decision table**, then offer an ADR when a choice is hard to reverse (below). Done when the table holds every row the *Done when* list asks for.

## The decision table

```markdown
| Question | Choice | Force that admits it | Rejected (why) | Source |
| --- | --- | --- | --- | --- |
| edges | [hexagonal](patterns/hexagonal/README.md) | Payments has a second adapter: the test fake | clean: its layers hide no decision here | [Cockburn 2005](patterns/hexagonal/sources.md#cockburn-2005-adapters) |
| data | none | No force: state lives in one table, nothing replays it | event-sourcing: no rebuild or temporal query | [Fowler 2005](patterns/event-sourcing/sources.md#fowler-2005) |
```

- The *Question* cell starts with the question's name; when the decision spans places that answer a question differently, add the place after it, as [Composing a stack](combine.md#composing-a-stack) shows.
- *Choice* is a link to the chosen pattern's `README.md`, or the word `none`.
- *Force that admits it* states the fact and where it comes from; for "none", the missing force.
- *Rejected (why)* names each other candidate and the force or trade-off that ruled it out.
- *Source* links to the `sources.md` entry behind the choice's *Enters when*, or behind the rejection when the choice is "none".

## Done when

- Every touched question has a row, with a choice or "none"; a question weighed and answered "none" keeps its row.
- Every choice names a force from the project and links to a source.
- Every rejected candidate has its reason.
- No two choices answer one question in one place (R2), and every nesting is valid (R4).

## After the table: offer an ADR

When a choice is hard to reverse, such as a deployment split, the record of truth or a dependency rule the whole codebase must follow, offer to record it as an ADR in the user's repo: the decision, the forces and the rejected candidates. Write the ADR once the user accepts the offer, and only then.
