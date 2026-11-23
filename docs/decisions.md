# Decisions

Choices a session made that later sessions build on, smaller than an ADR. A session adds its entries here, under its tickets, in a commit of its own. A choice that is hard to reverse goes in `docs/adr/` instead.

## Session 1: #2, #3, #4

- **Map mentions are links.** The hand-written part of `map.md` names a pattern only as a link to `patterns/<slug>/…`; the check reads links, never bare slugs.
- **The pattern template** (`patterns/_template/`) is held to the README sections, the FAQ match, the frontmatter schema and the footnote rules, with a placeholder id. The map, slug lookups and links from outside it skip or refuse it.
- **The README shape is strict**: exactly the eleven sections in the spec's order; an unknown section fails. The FAQ list matches the `faq.md` level-2 headings in order, and a missing `faq.md` fails.
- **A dependency arrives with its first user**: `@changesets/cli` is deferred to #10.
- **Contributors enable the hook** once with `git config core.hooksPath .githooks`. CONTRIBUTING (#10) repeats this.

## Session 2: #5, #6

- **A footnote links to its source entry by the heading's anchor**: `[^1]: [Smith 2001](sources.md#smith-2001)`. Entries are `###` headings under `## Entries` in the pattern's `sources.md`; two quotes from one source are two entries, and two entries may not share a heading.
- **An entry has exactly six fields**: Author, Title, Year (four digits), Link (http or https), Quote (`"verbatim" (location)`, at most 300 characters between the quote marks) and Status. Every pattern has a `sources.md`.
- **Every relative link in the skill folder is checked**: its file exists, its `#` part names a heading of a markdown target, it stays inside the skill folder, and it does not point into the pattern template from outside it.
- **Heading anchors follow GitHub's rule as the check approximates it** (`findHeadingAnchors` in `scripts/content-check/markdown.ts`). Open for #12: test it against anchors copied from a real GitHub page once real headings exist.
- **Stacks** are `stacks/<kebab-slug>.md`, naming at least two patterns, each under its own primary question, plus `fits_when`. `stacks/_template.md` is held to the schema and skipped by the map.
- **Open for #9 or #19**: ADR-0001 says stacks nest "where needed", but the flat `question: slug` format cannot hold two answers to one question in different places. Decide when `combine.md` or the first real stacks need it.
