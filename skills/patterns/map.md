# Map

Read this file first. Find the questions a design decision touches, then open only the candidate patterns listed under them.

<!--
Everything outside the generated block is written by hand. Name a pattern there with a link to its
folder, such as [hexagonal](patterns/hexagonal/README.md), so `npm run check` can tell when it does not exist.
-->

## Start here

Each question below is one of the seven the map routes by. A decision touches a question when it asks one of the things listed under it, in any words.

- **deployment**: How many deployable units, and what runs where? Services or one deployable, serverless, scaling one part apart from the rest.
- **communication**: How do the parts talk? Direct calls, events, or a chain of processing steps.
- **split**: How is one codebase divided? By technical layer, by feature or request, by module, or as a core with plugins.
- **edges**: What sits between the core and the outside world (database, UI, other services, tests)? Ports and adapters, and which way the dependencies point.
- **inside**: How is one module built inside? Pure decisions apart from I/O, and design patterns, routed by the `inside` sub-map, which holds no pattern yet.
- **data**: What is the record of truth, and where does data live? Events or current state, separate models for reads and writes, a database per service.
- **presentation**: How does the user interface separate what it shows from its state and logic?

## Symptoms

A problem stated as pain, such as "deploys block each other", leads to the questions and candidates in its row.

| Symptom | Questions | Candidates |
| --- | --- | --- |

<!-- generated:start -->
<!-- Built by `npm run build:map` from pattern frontmatter and stack files: edit those, not this block. -->

## Patterns by question

### deployment

| Pattern | Kind | Enters when | Avoid when | Also touches | Status |
| --- | --- | --- | --- | --- | --- |
| [microservices](patterns/microservices/README.md) | style | several teams must develop, test and deploy their parts independently of one another; the system has grown too big and complex to modify and deploy as one unit; parts of the system differ in resource, availability or security requirements and must run and scale apart | the team cannot provision a server in hours, monitor its services and deploy each one quickly; the system is simple enough to manage as one deployable, such as a small team on a small project; the system is new and the boundaries between its parts are not known yet | data, communication | reviewed |

### communication

No pattern answers this question yet.

### split

No pattern answers this question yet.

### edges

| Pattern | Kind | Enters when | Avoid when | Also touches | Status |
| --- | --- | --- | --- | --- | --- |
| [hexagonal](patterns/hexagonal/README.md) | pattern | a port has a second adapter, such as an in-memory database for tests beside the real one; a technology at the edge, such as the UI or the database, will be replaced while the application logic stays; the application must run and be tested with no UI and no database present | the component has one input source and one output destination, and its inputs and output data store will not change | — | reviewed |

### inside

No pattern answers this question yet.

### data

| Pattern | Kind | Enters when | Avoid when | Also touches | Status |
| --- | --- | --- | --- | --- | --- |
| [cqrs](patterns/cqrs/README.md) | pattern | the domain is complex enough that one model for updates and reads does neither well; many users act on the same data at once, so data shown to one user is often already changed by another; reads and writes carry very different loads and must be scaled apart | the domain fits create, read, update and delete, and its update and read sides overlap enough to share one model; it would be applied to the whole system rather than to one bounded context; the only need is demanding queries or reports over a domain that otherwise fits one model | communication | reviewed |

### presentation

No pattern answers this question yet.

## Conflicts

Patterns that answer one question in incompatible ways: never both in one place.

None declared.

## Nesting

Patterns that sit inside another as a black box behind its interface.

None declared.

## Common stacks

Known-good combinations of patterns, at most one per question. Weigh each against the project's forces, as you would a pattern.

No stack declared yet.
<!-- generated:end -->
