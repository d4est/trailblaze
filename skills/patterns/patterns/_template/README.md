---
# Copy this folder to patterns/<slug>/ and replace every placeholder. The map skips this folder; the check holds it to the pattern shape.
id: slug # the folder name, kebab-case
aka: [] # other names the pattern goes by
kind: pattern # style (system level) | pattern (inside one codebase) | design (inside one module)
question: edges # the one primary question: deployment | communication | split | edges | inside | data | presentation
also_touches: [] # other questions it affects, never the primary one
scale: one codebase # where it applies, such as one system, one codebase, one module
enters_when: # forces that admit the pattern, each a concrete fact of a project
  - a second adapter exists for the same port
avoid_when: # forces that rule it out
  - only one adapter will ever exist
conflicts_with: [] # slugs of patterns that answer the same question in incompatible ways
nests_in: [] # slugs of patterns this one can sit inside
pairs_with: [] # slugs of patterns often stacked with this one
status: draft # draft (may hold from-memory claims) | reviewed (every claim verified or secondary)
last_reviewed: 2026-11-23 # date of the last review, YYYY-MM-DD
---

# Pattern name

Every non-obvious claim below is a footnote to an entry in `sources.md`[^example].

## TL;DR

At most three sentences: what the pattern is, the force that admits it, and what it costs.

## Definition and core rule

The definition in one paragraph, then one core rule a reader can check against code, such as "the core imports no adapter".

## Problem and forces

The design question the pattern answers, and the forces that push toward and against it.

## Enters when / Avoid when

Each `enters_when` and `avoid_when` force from the frontmatter, explained in a sentence or two. Ground these on reputable sources only, never on a blog. Any answer that would change the choice belongs here, in *Trade-offs* or in *Common misreadings*, never in the FAQ.

## Trade-offs

- **Paid now**: costs paid on adoption.
- **Paid later**: costs paid as the system grows or changes.

Where sources disagree, state the pick and why; both sides go under *Disagreements* in `sources.md`.

## Combines with

Patterns it stacks with, nests in or conflicts with, each linked to its folder, such as `[hexagonal](../hexagonal/README.md)`.

## Example

A short sketch of the shape, pointing to `examples/` for anything longer.

## Enforcement

The lint rule, test or CI check that keeps the code following the core rule.

## Common misreadings

Wrong readings that lead people to adopt the pattern by mistake, each with the correct reading.

## Adopt / exit

How to move a codebase into the pattern in small steps, and how to back out of it.

## FAQ

- Question one, worded exactly as its heading in faq.md?

[^example]: Smith, *Example Title* (2001). See `sources.md`.
