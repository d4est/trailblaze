# Contributing to trailblaze

trailblaze is sourced guidance, chosen by forces, open to correction. Every claim points to a source, so anyone can check it and fix it. This file says how.

Terms such as *pattern*, *question*, *force*, *claim* and *stack* mean what [`GLOSSARY.md`](GLOSSARY.md) says. The decisions behind the project are in [`docs/adr/`](docs/adr/).

## Ways to contribute

- **Correct one claim**: open a *Correction* issue with the claim and a source that contradicts it. No PR needed.
- **Record a debate**: open a *Disagreement* issue when two reputable sources disagree on a point.
- **Propose a pattern**: open a *New pattern* issue with its question, the force that admits it and at least one primary source.
- **Change content or code**: open a pull request. Its template holds the checklist review will ask about.

## Setting up

Node 24 and npm. After cloning:

```
npm ci
git config core.hooksPath .githooks
```

The second line turns on the pre-commit hook, which runs what CI runs: the type check, the tests, `npm run check` and `npm run check:version`. A commit that changes only a pattern's own folder, `docs/` or a changeset skips the type check and the tests, since no test reads those files; CI still runs them.

## Where content goes

Everything the skill reads lives in [`skills/patterns/`](skills/patterns/):

- `map.md`: the file the agent reads first. Its tables between the `generated:start` and `generated:end` markers are built from frontmatter; never edit them by hand. Outside the markers, name a pattern only as a link to its folder, such as `[hexagonal](patterns/hexagonal/README.md)`.
- `patterns/<slug>/`: one folder per pattern, holding `README.md`, `sources.md`, `history.md`, `faq.md` and `examples/`. Start from a copy of `patterns/_template/` and replace every placeholder; the comments in its frontmatter say what each field holds.
- `stacks/<slug>.md`: one file per stack, naming at least two patterns, each under its own primary question, and the forces under which they fit together. Start from a copy of `stacks/_template.md`.
- `combine.md`: the rules R1–R7 a combination of patterns must pass, the principles every boundary must pass, and how to compose a stack. Its claims cite the skill folder's own `sources.md`, in the same format as a pattern's.

Name a section of another file as a link to its heading's anchor, such as `[Composing a stack](combine.md#composing-a-stack)`, so `npm run check` fails when the heading is renamed or removed.

The README sections are fixed, in this order: TL;DR, Definition and core rule, Problem and forces, Enters when / Avoid when, Trade-offs, Combines with, Example, Enforcement, Common misreadings, Adopt / exit, FAQ. The FAQ section lists the `faq.md` headings, in the same order. An answer that would change the choice goes in *Enters when / Avoid when*, *Trade-offs* or *Common misreadings*, never in the FAQ, where an agent may not read it. Where sources disagree, the README states its pick in the section where the disagreement changes the choice. A pattern with no folder yet is named in plain text and left out of the frontmatter until its folder arrives.

After changing frontmatter or a stack, rebuild the map and commit the result:

```
npm run build:map
```

## Sources

### Rank

When sources disagree, the higher rank wins:

1. the original author;
2. an edited book or paper;
3. major vendor documentation;
4. blogs.

Blogs illustrate only. They never ground *Enters when / Avoid when*, the part that decides whether a pattern is chosen.

An author's own words rank as the original author wherever they are hosted, such as an interview on another person's site or the author's reply in the comments of their own page. A text its author's site no longer serves is read from a copy, and its entries link to the copy and are `secondary`.

### The footnote rule

Every non-obvious claim in a README, `history.md` or `faq.md` is a footnote that links to its entry in the same pattern's `sources.md`, by the entry heading's anchor; a claim in `combine.md` links the same way to `skills/patterns/sources.md`:

```
Ports keep the core free of adapters.[^1]

[^1]: [Cockburn 2005](sources.md#cockburn-2005)
```

A claim says no more than its quotes. Narrow the claim to what the quote says, or cite a second entry for the rest; a sentence no quote backs is either plain rule text, such as "pick one", or cut.

Each entry is a level-3 heading under `## Entries` with six fields: **Author**, **Title**, **Year** (four digits), **Link** (http or https), **Quote** and **Status**. The quote is verbatim, in double quotes, followed by its location in parentheses, such as `"…" (chapter 2, p. 14)`. Two quotes from one source are two entries. Two works of one author and one year each put a few words of their title after the year, such as `Fowler 2015 Premium` and `Fowler 2015 Monolith First`; `npm run check` fails on two works with the same name before the first comma. Keep only the entries something cites, a footnote or a link under `## Disagreements`: `npm run check` fails on an entry nothing cites. What the entries rest on, such as the copy read or the rank given to a source and why, goes under `## Notes`, before `## Entries`. The template's `sources.md` shows the format and the rules for each field.

A `verified` entry's Link points at its quote, so a reader who opens it lands on the quote:

- on an HTML page, a text fragment: `#:~:text=` and words of the quote, or `start,end` for a long one, such as `https://example.org/page#:~:text=Allow%20an%20application,its%20eventual%20devices`. Inside its text, write `-`, `,` and `&` as `%2D`, `%2C` and `%26`. Each term ends on a word, not on punctuation: a GitHub autolink drops a trailing `.` from the URL. Copy the quote marks from the page: a browser does not take ’ for ', and a fragment it cannot find opens the top of the page without a word;
- in a PDF, `#page=N`;
- when no page holds the quote, such as a print book, a seventh field `**No pointer**: <reason>`.

A `secondary` entry may point at its quote; a `from-memory` entry carries no pointer, since nobody has checked its quote against the text yet. `npm run check` checks offline that each text fragment is in the entry's Quote. After adding or changing a pointer, run `npm run check:pointers`: it fetches each page and reports any fragment the page does not hold. It reads live pages, which change, so it stays out of CI.

Each entry's status says how it was checked:

- `verified`: the primary text was read;
- `secondary`: taken from a reputable secondary source;
- `from-memory`: not checked yet.

A paywalled book stays `secondary` or `from-memory` until someone reads the primary text. Material without a license is cited and linked, never copied. arc42 pattern text (CC BY-SA 4.0) may be reused with attribution.

### Disagreements

When reputable sources disagree, record the question and both sides under `## Disagreements` in `sources.md`, each side linked to its entry. The README then states which side it picks and why.

## Draft and reviewed

A pattern's `status` is `draft` or `reviewed`:

- **draft**: may hold `from-memory` claims, so you can publish what you believe before you trace every quote;
- **reviewed**: every claim is `verified` or `secondary`.

The check refuses `reviewed` on a pattern whose footnotes still cite a `from-memory` entry. Set `last_reviewed` to the date of the review.

## Running the check

```
npm run check
```

It runs every content check on `skills/patterns/` and on the eval file, and prints one line per problem, as `file:line: message`, then exits 1. It checks that:

- pattern frontmatter has the right field names, values and types, its `id` equals its folder name, and `also_touches` does not repeat the primary question;
- every slug names a pattern folder: in frontmatter, in stacks, in the map's hand-written links and in the eval file;
- a stack names at least two patterns, each under its own primary question;
- the committed map equals a fresh `npm run build:map`;
- README sections are present and in order, and the FAQ list matches the `faq.md` headings;
- every footnote of a pattern or of `combine.md` resolves to an entry of the `sources.md` beside it, every entry has its six fields, every `verified` entry points at its quote or says why not, each text fragment is in its entry's Quote, a `reviewed` pattern cites no `from-memory` entry, and every entry is cited by a footnote or a link under *Disagreements*;
- two entries with the same name before the first comma quote the same title;
- every relative link in the skill folder points to a file that exists, and its `#` part to a heading there;
- the eval file matches its format.

`npm test` runs the tests of the check itself, and `npm run typecheck` type-checks the scripts. `npm run check:version` fails when the plugin manifest's version differs from the package's.

## Routing evals

The routing evals measure whether the map sends an agent to the right patterns. They live in [`evals/patterns.yaml`](evals/patterns.yaml), outside the skill folder, so the agent under test cannot read the answers.

### The eval file

A YAML list of cases:

```yaml
- id: second-payment-provider        # a unique kebab-case slug
  prompt: >-                         # the decision put to the agent, with the project's forces
    Billing talks to Stripe, and we now add a second payment provider.
    How should the code meet them?
  expect:                            # question -> its acceptable answers, at least one question
    edges: [hexagonal]
    deployment: [none]               # none: no force admits a pattern for this question
  avoid: [layered]                   # optional: slugs the agent must not choose
```

Each answer is a pattern slug or `none`, and an expected pattern sits under its own primary question. Unknown keys fail. `npm run check` holds the file to this format.

### Running them

```
npm run eval
```

The runner puts each case's prompt to a CLI agent, `claude -p` with this working copy's plugin loaded (`--plugin-dir`), its `skills/` folder readable (`--add-dir`), project settings only (`--setting-sources project`) and no saved session (`--no-session-persistence`), from an empty folder, so your own `~/.claude` setup (global CLAUDE.md, personal skills and plugins) does not steer the score. It reads the decision table from the reply and prints one line per case, then the overall score:

```
PASS second-payment-provider
FAIL tiny-script: deployment: chose "microservices", expected one of none

Routing evals: 1 of 2 cases passed (50%)
```

A case passes when the decision table has a row for every expected question, each choice is one of its acceptable answers, and no row chooses an avoided pattern. A reply with no decision table, an agent that exits with an error and a timeout each fail the case, with the reason. An agent command that cannot start stops the run with no score.

Options go after `npm run eval --`:

- `--timeout <seconds>`: how long one case may run before the agent is stopped; 300 by default.
- `-- <agent> <arguments…>`: another CLI agent, given each prompt on stdin, such as `npm run eval -- --timeout 600 -- codex exec`.

The evals call a real agent and cost money, so they run locally, never in CI. When your PR changes the map or any frontmatter, run them and paste the last line in the PR. The bar is 90%.

## Versions and the CHANGELOG

Versions follow semver, through [changesets](https://github.com/changesets/changesets). A PR that changes what users get (content, the skill, the map) adds a changeset:

```
npx changeset
```

At release, the maintainer runs `npm run version-packages`, which bumps the package version, writes `CHANGELOG.md` and copies the version into the plugin manifest.

## Licenses

By contributing, you agree to license your contribution under the repo's licenses:

- content (everything under `skills/`: patterns, the map, stacks) and the evals: [CC BY-SA 4.0](LICENSE-CONTENT);
- code (scripts, tests, CI): [MIT](LICENSE).

Quotes in `sources.md` rely on fair use, so they stay short: at most 300 characters each, which the check enforces.

## Becoming a maintainer

The owner maintains trailblaze at first. After 5 merged pull requests that add or correct sourced content, you can ask to become a maintainer.
