---
# Copy this file to stacks/<slug>.md and replace every placeholder. The map skips this file; the check holds it to the stack shape.
patterns: # question -> the slug of the pattern that answers it; at least two, each under its own primary question, so no question gets two answers in one place
  deployment: pattern-slug
  edges: other-pattern-slug
fits_when: # forces under which the combination is known to work, each a concrete fact of a project
  - one team ships one deployable
---

# Stack name

Why these patterns fit together, and how they nest: which pattern sits inside which, as a black box behind its interface. Link each pattern to its folder, such as `[hexagonal](../patterns/hexagonal/README.md)`.
