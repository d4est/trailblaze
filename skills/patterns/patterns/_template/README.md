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
conflicts_with: [] # slugs of patterns that answer the same question in incompatible ways; here and below, a pattern with no folder yet is left out (see *Combines with*)
nests_in: [] # slugs of patterns this one can sit inside
pairs_with: [] # slugs of patterns often stacked with this one
status: draft # draft (may hold from-memory claims) | reviewed (every claim verified or secondary)
last_reviewed: 2026-11-23 # date of the last review, YYYY-MM-DD
---

# Pattern name

Every non-obvious claim below is a footnote linking to its entry in `sources.md`[^example].

## TL;DR

At most three sentences: what the pattern is, the force that admits it, and what it costs.

## Definition and core rule

The definition in one paragraph, then one core rule a reader can check against code, such as "the core imports no adapter". A distinction within the definition, such as primary and secondary ports, goes here too; a reading of it that would change the choice goes in *Common misreadings*. When the original author states the rule in words no tool can check, the checkable form may cite another source, such as a tool's docs.

## Problem and forces

The design question the pattern answers, and the forces that push toward and against it.

## Enters when / Avoid when

Each `enters_when` and `avoid_when` force from the frontmatter, explained in a sentence or two. Ground these on reputable sources only, never on a blog. When the original author names no condition against the pattern, an *Avoid when* force may rest on a lower rank, never a blog, and the section says in a plain sentence that the author names none. A force whose answer is another pattern with no folder yet names that pattern in plain text, and the decision table answers `none` for that question. A force that a pick decides links to the section that states the pick. Any answer that would change the choice belongs here, in *Trade-offs* or in *Common misreadings*, never in the FAQ.

## Trade-offs

- **Paid now**: costs paid on adoption.
- **Paid later**: costs paid as the system grows or changes.

Where sources disagree, state the pick and why in the section where the disagreement changes the reader's choice: here, under *Enters when / Avoid when* or *Combines with*, or beside the misreading it answers. Both sides go under *Disagreements* in `sources.md`.

## Combines with

Patterns it stacks with, nests in or conflicts with, each linked to its folder, such as `[hexagonal](../hexagonal/README.md)`. A pattern with no folder yet is named in plain text and left out of the frontmatter; add its slug and link when its folder arrives.

## Example

A short sketch of the shape, pointing to `examples/README.md` for anything longer.

## Enforcement

The lint rule, test or CI check that keeps the code following the core rule. For a style, whose rule spans several deployables, it may name the build, deployment or database setting that keeps the rule, such as one pipeline per service or a database grant.

## Common misreadings

Wrong readings that lead people to adopt the pattern by mistake, each with the correct reading. A question with a side answer and an answer that changes the choice is split: the half that changes the choice goes here, the side half in the FAQ, such as why the pattern bears its name in the FAQ and what the name wrongly suggests here.

## Adopt / exit

How to move a codebase into the pattern in small steps, and how to back out of it. A half that no source read describes holds plain rule text, with a sentence saying that no source read covers it.

## FAQ

- Question one, worded exactly as its heading in faq.md?

[^example]: [Smith 2001](sources.md#smith-2001)
