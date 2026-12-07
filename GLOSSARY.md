# Trailblaze

A sourced knowledge base of software architecture and design patterns, one folder per pattern, with a map that points an agent to the right pattern for a design decision.

## Language

**Pattern**:
One entry in the knowledge base: a named, reusable answer to one design question at one scale. Every pattern has its own folder.
_Avoid_: Architecture (for an entry), style (as the umbrella term)

**Kind**:
The level a pattern works at: `style` (system level, shapes deployment, e.g. microservices), `pattern` (inside one codebase, e.g. hexagonal) or `design` (inside one module, e.g. strategy).
_Avoid_: Category, type

**Question**:
One of the seven decisions the map routes by: deployment, communication, split, edges, inside, data, presentation. Every pattern has exactly one primary question; design patterns all answer `inside`.
_Avoid_: Concern, dimension, axis

**Sub-map**:
A second-level map reached from one question of the map, routing by finer problems (e.g. the `inside` sub-map for design patterns).
_Avoid_: Child map, nested index

**Stack**:
A set of patterns, at most one per question, that together describe one place: one deployable, one service or one codebase (e.g. microservices + event-driven + hexagonal). A place that answers a question differently is its own stack.
_Avoid_: Combo, blend, hybrid architecture

**Force**:
A concrete fact of the project that admits a pattern or rules it out (e.g. a second adapter, two teams deploying independently; a script that runs once). A question no force admits a pattern for is answered "none".
_Avoid_: Reason, need, requirement

**Decision table**:
The skill's output: one row per question the decision touches, with the choice or "none", the force that admits it, the rejected candidates and the source.
_Avoid_: Recommendation, report

**Eval case**:
One case of the routing evals, which measure whether the map sends an agent to the right patterns: a decision put to the agent, the acceptable answers for each question it tests (pattern slugs, or `none` when no force admits one) and the patterns it must avoid. It passes when the agent's decision table has a row for every question the case tests, each with an acceptable answer as its choice, and no row chooses an avoided pattern.
_Avoid_: Test case, scenario, benchmark

**Map**:
The router file an agent reads first to pick candidate patterns for a design question, then open only those patterns.
_Avoid_: Index, catalog, router (for the file)

**Claim**:
A non-obvious statement in a pattern's guidance or in `combine.md`, each footnoted to a source.
_Avoid_: Fact, assertion

**Source status**:
How a claim's source was checked: `verified` (primary text read), `secondary` (taken from a reputable secondary source), `from-memory` (not checked yet).
_Avoid_: Confidence, reliability

**Pointer**:
The part of a source entry's Link that leads to the quote inside its page: a text fragment (`#:~:text=`) on an HTML page, `#page=N` in a PDF. Every `verified` entry has one, or says why not under **No pointer**.
_Avoid_: Anchor, deep link

**Pattern status**:
`draft` (may hold from-memory claims) or `reviewed` (every claim verified or secondary).
_Avoid_: Maturity, stage

**Principle**:
A test applied to every boundary, never chosen like a pattern (e.g. deep modules, information hiding). Principles have no entry of their own.
_Avoid_: Pattern (for a principle)
