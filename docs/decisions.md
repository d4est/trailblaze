# Decisions

Choices a session made that later sessions build on, smaller than an ADR. A session adds its entries here, under its tickets, in a commit of its own. A choice that is hard to reverse goes in `docs/adr/` instead. A choice that changes what a term means updates its entry in `GLOSSARY.md` in the same commit.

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

## Session 3: #7, #8, #10

- **The eval file is `evals/patterns.yaml`**, outside the skill folder, so the agent under test cannot read the answers. `npm run check` and `npm run eval` take it as the argument after the skill folder. For `scripts/check.ts` it is optional, so a fixture skill folder without evals still checks; `npm run check` and CI always pass it. It holds no case until the pilots (#12–#14) add the first ones.
- **An eval case expects each pattern under its own primary question**, as a stack does; the check fails otherwise, since the decision table could never pass it. A slug both expected and avoided fails too.
- **The runner reads the first markdown table with Question and Choice columns.** A choice is the pattern folder it links to, or its text up to any gloss: "Hexagonal (ports and adapters)" is `hexagonal`, "None: no force" is `none`. A leading "None" wins over a link in the same cell (#22): "None: [Hexagonal](patterns/hexagonal/README.md) is overkill here" is `none`, the link naming a rejected candidate. SKILL.md (#9) must return the table in that shape.
- **An expected question with no row fails the case, even when the case expects `none`.** The agent must write a `none` row for a question it weighed and rejected (R5); SKILL.md (#9) must say so.
- **The agent runs from a fresh empty folder with the prompt on stdin**, `claude -p --setting-sources project --plugin-dir <repo> --add-dir <repo>/skills --no-session-persistence` by default: `-p` answers no permission prompt, so without `--add-dir` the agent cannot read the skill's files from its empty folder; `--setting-sources project` keeps out the runner's own user setup (global CLAUDE.md, personal skills and plugins), so it cannot steer the score, and unlike `--bare` it needs no API key. Anything after `--` replaces it. The prompt goes unchanged: no wrapper asks for a table.
- **The score is rounded down** and printed as `Routing evals: 9 of 10 cases passed (90%)`, the line a PR pastes. With no case in the eval file the runner prints "the eval file holds no case yet" and no percentage, so there is no score to paste until the pilots add cases.
- **One version, two manifests**: changesets bumps `package.json`; `npm run version-packages` copies the version into `.claude-plugin/plugin.json`, and `npm run check:version` (CI and the hook) fails when they differ. The changesets config sets `privatePackages.version`, without which v3 never bumps a private package.
- **The maintainer bar is 5 merged sourced-content PRs.**

## Session 4: #9

- **A stack describes one place.** Stacks keep the flat `patterns: {question: slug}` format; ADR-0001's "nested where needed" is met by R4 nesting across questions, written in the stack's text. A place that answers a question differently (one service with event sourcing) is its own stack, and its decision table row names the place after the question: `data (billing service)`. The eval runner reads the question from the cell's first word, so the place does not break scoring. #19 revisits this if the first real stacks need more.
- **`combine.md` cites the skill folder's own `sources.md`**, in the pattern format, and `npm run check` holds it to the same footnote and entry rules. It has no pattern status, so a `from-memory` entry passes there; Parnas 1972 and Ousterhout 2018 are `from-memory` until someone reads the primary text. A combine.md without that `sources.md` fails.
- **R1–R7 follow ADR-0001's seven questions**, not the five of the owner's research notes; the owner's personal rules (ranks, `port.ts`, `index.ts` imports, knip) stay out of `combine.md` (#20 moves them).
- **The decision table links each choice to its pattern's `README.md`**, or writes `none`, and every touched question gets a row. A question the map has no pattern for yet is answered `none`, saying so.
- **An ADR that overrides a pattern's rule (R7) is named in the row's *Force that admits it* cell**, or in *Rejected (why)* when it rules the pattern out; the table gets no extra column.
- **Forces may come from the user's words**, beside the spec and the code, since eval prompts state their forces that way; and step 2 reads a candidate's `sources.md` to cite its entry.
- **The symptom table has the columns Symptom, Questions, Candidates** and no row yet; #19 fills it, each candidate a link to its pattern folder.

## Session 5: #12

- **Heading anchors match GitHub's.** On every markdown file pushed at the time (24), `findHeadingAnchors` gives the anchors GitHub renders, commas, slashes and `TL;DR` included. GitHub's markdown API renders no heading ids; the contents API with `Accept: application/vnd.github.html` does, for pushed files only. A test now pins anchors copied from GitHub's rendering (`tldr`, `enters-when--avoid-when`, `adopt--exit`, `cockburn-2005-ports`).
- **An entry's Year**: a page that carries its own publication date takes that year (`AWS 2024`, dated May 2024 by its guide's document history); a living document without one takes the year it was read, such as tool docs (`ArchUnit 2026`); a wiki page takes the year of the author's own entry (`Cockburn 2004 wiki`). Owner decision 2026-11-25.
- **A pattern with no folder yet is named in plain text**, never as a slug or a link, since the check refuses both. Hexagonal names Clean and Onion (and MVC) that way; #18 adds `conflicts_with: [clean, onion]` to hexagonal, and links them, when their folders arrive.
- **Clean, Onion and hexagonal are three patterns that conflict at the edges.** ArchUnit treats Onion and hexagonal as one; the original authors, Cockburn and Palermo, each name their own pattern, and Martin lists them separately. The original authors rank above vendor docs.
- **Avoid when may rest on vendor docs when the original author is silent.** Cockburn never says when not to use hexagonal; its *Avoid when* cites AWS Prescriptive Guidance, and the README says in a plain sentence that Cockburn names no condition against it.
- **A case where a pattern must not be chosen expects `none` and avoids the pattern**: `expect: {edges: [none]}, avoid: [hexagonal]`.
- **Examples are code blocks in `examples/README.md`**: a code file there would not be type-checked, as `tsconfig.json` covers only `scripts` and `test`.
- **A choice links to its pattern by any path**: the scorer takes the last `patterns/<slug>` in the link, since the skill folder is named `patterns` too. The pilot found this and the missing `--add-dir` (Session 3); both fixes are folded into the #8 commit.
- **The agent under test still loads the owner's own `~/.claude`** (global CLAUDE.md, other plugins). `--bare` would isolate it but needs an API key; a later ticket decides.

## Session 6: #24

- **The agent under test loads no user setup.** The default agent adds `--setting-sources project` (Session 3), which closes Session 5's last entry. A real run from an empty folder (Claude Code 2.1.334), with a marker line added to the runner's global CLAUDE.md for the run: with the flag, the agent listed `trailblaze:patterns` and only Claude Code's built-in skills, and could not repeat the marker; without it, it repeated the marker and listed every personal skill shown to the agent and every plugin. `--safe-mode` drops `--plugin-dir` too, and `--bare` needs an API key, so neither fits.
- **Without the flag, a `~/.claude/skills/patterns` symlink hides the plugin's skill**: that run listed a bare `patterns` and no `trailblaze:patterns`. The symlink was made for #11's install check on 2026-12-02, after Session 5's pilot (2026-11-25), so that pilot did not read the skill through it.

## Session 7: #25

- **Every `verified` entry points at its quote**: a text fragment (`#:~:text=`) on an HTML page, `#page=N` in a PDF, or a seventh field `**No pointer**: <reason>`. A `secondary` entry may carry a pointer; a `from-memory` one may not, since nobody has checked its quote against the text.
- **Two checks, two rules for quote marks.** `npm run check` finds each fragment in the entry's Quote with curly and straight quote marks taken as one, so the Quote may keep its own typography. `npm run check:pointers` finds it in the live page as a browser does, where ’ is not ', so a fragment copies the page's own characters.
- **`npm run check:pointers` is run by hand**, outside CI and `npm run check`: it reads live pages, which change and go away (owner, 2026-12-03). It names itself in its User-Agent: on 2026-12-03 a Chrome-like one got HTTP 403 from Palermo's site, and the plain one found all 61 pointers.
- **c2's wiki is read from its JSON copy** (`https://c2.com/wiki/remodel/pages/<Name>`): the page draws its text with JavaScript, so its HTML holds none. Its entries still carry fragments (owner, 2026-12-03).
- **A fragment's terms end on a word**, never on punctuation: a GitHub autolink drops a trailing `.` from the URL. Long quotes take `start,end`, the start made long enough to be found once on its page.
- **The template shows both kinds**: `Smith 2001` stays `from-memory` with no pointer, and `Jones 2010` is `verified` with a fragment (owner, 2026-12-03).
- **The pointer kind follows the Link's file type as guidance only.** #25's table (a PDF Link takes `#page=N`, an HTML page a text fragment) is what a contributor follows; the offline check does not tie the pointer kind to the Link's file type (owner, 2026-12-03).

## Session 8: #13

- **`sources.md` keeps only the entries something cites**: a footnote in the README, `history.md` or `faq.md`, or a line under *Disagreements*. An entry cited only from *Disagreements* stays. The research run wrote 96 entries for microservices; the 9 that nothing cited were dropped, and review then dropped `Tilkov 2015, main benefit` once his article ranked below the original authors, leaving 86 (owner, 2026-12-04).
- **The monolith is the other answer to *deployment*, and it has no folder yet.** The microservices README names it in plain text (Session 5), and a case where a team should pick the monolith expects `deployment: [none]` and avoids `microservices`, as `new-product-three-developers` does. `conflicts_with` stays empty until the monolith's folder arrives.
- **Microservices' picks**: a new system whose boundaries are not known starts as one deployable, following Fowler, who ranks above Tilkov's guest article; a large enough replacement of an existing system may start with services, given a team with reasonable experience of building a microservices system, since Tilkov names that case and Fowler reports it as the counter argument without refuting it (owner, 2026-12-04); a monolith can be split later, step by step from its edges or through new features built as services, following Fowler and Richardson; the difficulty of splitting is a reason to keep clear module boundaries in the monolith from the start, not a reason to start with services (owner, 2026-12-04); scaling apart is a force only where parts differ in their requirements, never for resource scaling alone (owner, 2026-12-04); microservices are not SOA, following Lewis and Fowler; and a system without the forces stays one deployable, following the later view of Fowler and Richardson.
- **Microservices' source ranks**: Tilkov's guest article on Fowler's site ranks below the original authors, since it states one side of the monolith-first disagreement, and grounds no *Enters when / Avoid when* claim. Richardson ranks as an original author: he wrote the Microservice Architecture pattern on his own site, microservices.io (owner, 2026-12-04).
- **An undated living page takes the year it was read**, as Session 5's rule says: Richardson's microservices.io pages carry no date, so they are `Richardson 2026`.
- **A source that never names the pattern is cited beside one that does.** Fowler's Strangler Fig page (his 2024 rewrite at the 2004 URL) speaks of legacy modernization only, so the README's claim that ties it to microservices also cites Richardson's strangler application entry.
- **A vendor's officer writing on a personal blog ranks as a blog.** Vogels is Amazon's CTO, but his post is on his own blog: it only illustrates the README's exit, which rests on Lewis and Fowler's "merge services", and the README says that no original author read for the pattern describes going all the way back to one deployable.

## Session 9: #14

- **A text its author's site no longer serves is read from a copy, and its entries are `secondary`.** Young's 2010 post "CQRS, Task Based UIs, Event Sourcing agh!" is gone from codebetter.com (HTTP 404), and the Wayback Machine refuses automated reads (HTTP 429); its 7 entries quote a 2019 GitHub gist copy by another person and link to it (owner, 2026-12-04).
- **An author's own reply in the comments of his own page is his own entry**, dated by the reply: Dahan's replies under Clarified CQRS are `Dahan 2010, …` and `Dahan 2011, …`, beside the 2009 post.
- **Young and Dahan rank as original authors**, as Richardson does (Session 8): each wrote about the pattern on his own site or in his own document. Microsoft's Azure Architecture Center and CQRS Journey are vendor docs and ground no claim an original author makes.
- **CQRS' picks**: CQRS costs more than it saves for most systems and enters only on a concrete force, following Fowler and Dahan, who both report from the cases they met, over Young's "lower or no cost" (owner, 2026-12-04); a complex domain, collaboration and reads and writes scaled apart each admit it, and demanding reports alone over a domain that fits one model answer `none`, pointing at Fowler's reporting database (owner, 2026-12-04); the core is the command side apart from the query side, with separate object models and databases as options; a task-based UI pairs with CQRS and is not required, following Young and Fowler; CQRS needs no event sourcing, while event sourcing needs CQRS for its queries; and its scope is at most one bounded context.
- **`cqrs` has empty `nests_in`.** Dahan places CQRS inside a service boundary in his SOA sense, and no source read places it inside a microservice, so the README names microservices in text and the map lists no nesting (owner, 2026-12-04).
- **The reporting database and event sourcing have no folder yet.** The README names them in plain text (Session 5), and a case where reports alone are the need expects `data: [none]` and avoids `cqrs`, as `crud-shop-with-monthly-reports` does.

## Session 10: #15

- **`npm run check` fails on an entry nothing cites**, in a pattern's `sources.md` and in the skill folder's: an entry stays only while a footnote in the README, `history.md`, `faq.md` or `combine.md`, or a link under its file's *Disagreements*, cites it (owner, 2026-12-07). This turns Session 8's rule (only cited entries stay) into a check; the three pilots already met it.
- **Each work of one author and year has its own entry name**: a few words of its title follow the year, such as `Fowler 2015 Premium, fulcrum`, and `npm run check` fails when two entries with the same name before the first comma quote different titles (owner, 2026-12-07). Microservices' `Fowler 2015` and `Richardson 2026` entries and cqrs' `Young 2010` and `Dahan 2011` entries were renamed with their footnotes, 77 in all, so Session 9's `Dahan 2011, …` replies are now `Dahan 2011 Clarified, …`.
- **A force admits a pattern or rules it out.** GLOSSARY's *Force* names both sides, as the template's `avoid_when` did; the template and SKILL.md keep their words (owner, 2026-12-07).
- **One entry per quote stays, at its length** (owner, 2026-12-07). Hexagonal's pilot asked for a shorter shape for many quotes from one source. Each `verified` entry's Link points at its own quote (Session 7), so a shorter shape would still repeat the Link, and `npm run check` and `check:pointers` read six fields per entry. The template says the length is deliberate.
- **`sources.md` has a `## Notes` section before *Entries*** for what the entries rest on: the copy read, the rank given to a source and why, the years taken, the page numbers used. The three pilots' notes moved there from their intros.
- **The template now carries the pilots' other rules**: a pattern with no folder yet (Sessions 5, 8 and 9), an *Avoid when* on a lower rank when the original author is silent (Session 5), a source's Year (Session 5), a copy of a lost text and an author's reply in the comments (Session 9), and the cases the pilots met without a rule: where a pick goes, an unsourced half of *Adopt / exit*, two authors, a footnote marker in a quote, a quote ending before a list, a page that prints its text twice, a style's *Enforcement* and its example.
