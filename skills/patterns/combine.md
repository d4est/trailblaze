# Combine

The rules a combination of patterns must pass when the [patterns skill](SKILL.md) answers a decision, the principles every boundary must pass, and how to compose a stack.

## Rules

- **R1. Each pattern owns one question at one scale.** The seven questions are deployment, communication, split, edges, inside, data and presentation; a pattern's frontmatter names its primary `question`, and `also_touches` lists the others it affects without answering them. Hexagonal answers the edges: its purpose is the asymmetry between an application's inside and its outside[^asymmetry], so how the inside is built is another question; event sourcing can hold the data of one part of an application and not the rest[^es-parts].
- **R2. One pattern per question per place.** Two patterns that answer one question in one place each bring their own rule for that boundary: pick one. Clean *or* hexagonal at the edges: hexagonal draws the edge as ports, each a purposeful conversation[^ports], and Clean as circles whose source code dependencies point only inwards[^dependency-rule]. Vertical slice *or* modular monolith for the split: one keeps coupling inside each slice[^slices], the other behind each module's contract[^contract]. A `conflicts_with` entry in frontmatter, listed under [Conflicts](map.md#conflicts) in the map, names such a pair.
- **R3. One dependency direction for the whole codebase, with no cycle.** Every pattern in the stack obeys it. Clean's dependency rule (source code depends only inwards[^dependency-rule]) is this rule, and it holds without Clean's four layers, which its author calls schematic[^circles].
- **R4. Patterns nest and never overlap.** An outer pattern sees an inner one as a black box behind its interface: a module of a modular monolith may be hexagonal inside, and the split sees only the module's contract, which contains only what its clients need[^contract]. A `nests_in` entry in frontmatter, listed under [Nesting](map.md#nesting) in the map, names a valid nesting. Two patterns on one boundary sit one inside the other, or the combination breaches R4.
- **R5. A pattern enters only on a concrete force.** A force is a fact of the project: a second adapter, a capability the spec names, a measured need. "We may need it later" is no force. Hexagonal expects multiple adapters for any one port[^adapters], so a second adapter is a port's force; event sourcing is used for the return its user expects from it[^es-return]. A question with no force is answered "none".
- **R6. Each chosen pattern's scope and rule are written down and checked by a tool where one can check them.** The scope goes in the project's coding standards or an ADR; the rule goes in a lint rule, a test or a CI step, as the pattern's *Enforcement* section suggests.
- **R7. Precedence, when rules clash: the project's ADRs, then its spec, then its coding standards, then a pattern's own rule.** A pattern is advice; the ADRs and the spec are the project's commitments. When a pattern's rule contradicts an ADR, keep the ADR and name it in the row's *Force that admits it* cell, or in *Rejected (why)* when it rules the pattern out.

## Principles

A principle is a test every boundary must pass, applied to the patterns chosen rather than chosen like one: it has no folder and no row of its own in the decision table. Apply both principles to every boundary the chosen patterns draw: each port, each module, each service.

- **Deep modules**: a small interface over much behaviour. The best modules give powerful functionality behind a simple interface[^deep]; a boundary whose interface is as large as what it hides fails this test.
- **Information hiding**: each module hides one design decision likely to change, and decomposing a system starts from a list of those decisions[^hiding].

A choice that draws a shallow boundary, or one that hides no decision, fails the principles even when a force admits the pattern: name the problem in the *Rejected (why)* or *Force that admits it* cell.

## Composing a stack

A stack is a set of patterns that together describe one place: one deployable, one service or one codebase. Its file under `stacks/` maps each question to one pattern slug and lists the forces it `fits_when`.

1. **One pattern per question** (R2). Each pattern sits under its own primary question only; its `also_touches` questions keep their own answers.
2. **Nest only where frontmatter allows** (R4). An inner pattern sits inside an outer one when its `nests_in` names the outer one, behind the outer one's interface. The stack's text says which pattern sits inside which.
3. **Each pattern still needs its own force** (R5). A stack's `fits_when` describes the combination, and each of its patterns enters only on a force of its own: drop a pattern that has none, or pick another stack.
4. **A place that answers a question differently is its own stack.** In a system of services where one service keeps its data with event sourcing and the others do not, that service is a second place, with its own row in the decision table. Name the place after the question in the *Question* cell, such as `data (billing service)`.
5. **Weigh a stack as you would a pattern.** Propose a stack from the map's [Common stacks](map.md#common-stacks) when its `fits_when` matches the project's forces; otherwise compose one with these steps.

[^asymmetry]: [Cockburn 2005, asymmetry](sources.md#cockburn-2005-asymmetry)
[^es-parts]: [Fowler 2005, parts of applications](sources.md#fowler-2005-parts-of-applications)
[^ports]: [Cockburn 2005, ports](sources.md#cockburn-2005-ports)
[^dependency-rule]: [Martin 2012, dependency rule](sources.md#martin-2012-dependency-rule)
[^slices]: [Bogard 2018](sources.md#bogard-2018)
[^contract]: [Grzybek 2019](sources.md#grzybek-2019)
[^circles]: [Martin 2012, circles](sources.md#martin-2012-circles)
[^adapters]: [Cockburn 2005, adapters](sources.md#cockburn-2005-adapters)
[^es-return]: [Fowler 2005, return](sources.md#fowler-2005-return)
[^deep]: [Ousterhout 2018](sources.md#ousterhout-2018)
[^hiding]: [Parnas 1972](sources.md#parnas-1972)
