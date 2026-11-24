---
id: hexagonal
aka: [ports and adapters]
kind: pattern
question: edges
also_touches: []
scale: one codebase
enters_when:
  - a port has a second adapter, such as an in-memory database for tests beside the real one
  - a technology at the edge, such as the UI or the database, will be replaced while the application logic stays
  - the application must run and be tested with no UI and no database present
avoid_when:
  - the component has one input source and one output destination, and its inputs and output data store will not change
conflicts_with: []
nests_in: []
pairs_with: []
status: reviewed
last_reviewed: 2026-12-01
---

# Hexagonal (ports and adapters)

Every non-obvious claim below is a footnote linking to its entry in `sources.md`.

## TL;DR

The application sits inside a boundary of ports, each a purposeful conversation, and adapters plug technologies into each port[^ports][^adapters]. It enters when a port has a second adapter, most importantly an in-memory database that lets the application run without the real one[^mock-database]. It costs adapter code, which is justified only by several inputs and outputs or by inputs and an output data store that change, and is otherwise one more layer to maintain[^adapter-justified][^maintenance-overhead].

## Definition and core rule

The pattern lets an application be driven equally by users, programs, automated tests or batch scripts, and be developed and tested in isolation from its run-time devices and databases[^intent]. The application talks to the adapters on every side of it without knowing the nature of the things on their other side[^ignorance]. Each port is a purposeful conversation[^ports]. On the weather system in Cockburn's known uses, the team designed the system's interfaces by purpose rather than by technology, with the technologies on every side substitutable by adapters[^by-purpose]. Ports and adapters come in two flavors, primary (driving) and secondary (driven)[^driving-and-driven]: a primary actor drives the application, and the application drives a secondary actor to get answers or to notify it[^actors].

**Core rule**: code of the inside does not leak into the outside[^rule]. The check that serves it is the direction of dependencies: no module of the application or the domain depends on an adapter, and no adapter depends on another adapter[^onion-check]; source code dependencies point only inwards[^dependency-rule].

## Problem and forces

The question is what sits between the application and the outside world, and which way the dependencies point.

- **Business logic leaks into the user interface code**[^logic-leak]. The attempted fix, repeated in many organizations, is a new layer with the promise that this time no business logic will go into it[^new-layer].
- **Work is tied to the database**: when the database server goes down or is reworked or replaced, the programmers cannot work[^database-tie].
- **Against it**: where the adapter code is not justified, the adapter is another layer to maintain[^adapter-justified][^maintenance-overhead], and the extra layer might add latency[^latency].

## Enters when / Avoid when

**Enters when**

- **A port has a second adapter, such as an in-memory database for tests beside the real one.** There will typically be several adapters for one port, for the various technologies that may plug into it[^adapters]; on the database side, the most important is a mock database that sits in memory and needs no real database at all[^mock-database]. Of a weather system, Cockburn writes: "we wanted to test that there really were multiple external technologies on the other side of each port, such that it was worth having an adapter present"[^two-technologies].
- **A technology at the edge, such as the UI or the database, will be replaced while the application logic stays.** Vendor docs name UI and database components that need periodic technology refreshes which do not affect the application logic[^applicability]; the database-side pain is work that stops when the database is reworked or replaced[^database-tie].
- **The application must run and be tested with no UI and no database present.** That is the pattern's intent[^intent], and running the application fully isolated is its ultimate benefit[^isolated-mode].

**Avoid when**

- **The component has one input source and one output destination, and its inputs and output data store will not change.** Vendor docs hold the adapter code justified only when the component has several input sources and output destinations, or when its inputs and output data store have to change over time[^adapter-justified]; otherwise the adapter is one more layer to maintain[^maintenance-overhead]. Cockburn names no condition against the pattern, so this one rests on vendor docs.

## Trade-offs

- **Paid now**: deciding the ports, which is largely a matter of taste[^how-many-ports], though "It doesn't appear that there is any particular damage" in choosing the "wrong" number of ports[^wrong-number]; writing the adapters for the technologies on each port[^adapters].
- **Paid later**: where the adapter code is not justified, each adapter is a layer to maintain[^adapter-justified][^maintenance-overhead], and the extra layer might add latency[^latency].

## Combines with

- **Clean Architecture and Onion Architecture answer the same question, the edges.** Pick one per place ([R2](../../combine.md#rules)). Sources disagree on whether Onion and hexagonal are one pattern: ArchUnit treats the names as aliases[^archunit-aka]. Their original authors each name their own pattern: Cockburn named Hexagonal Architecture[^named-in-1998], and Palermo proposes Onion "as a named, architectural pattern"[^palermo-named], while holding that the two share a premise[^palermo]. Martin, the author of Clean Architecture, lists hexagonal and the others separately, and holds: "Though these architectures all vary somewhat in their details, they are very similar."[^martin-layers] trailblaze follows the original authors over the vendor docs, with Martin as support: each is its own pattern, and they conflict at the edges. Their folders arrive with the other `edges` patterns.
- **The inside of the hexagon is another question.** Inside the inner hexagon are the application and domain objects, which some people layer and some do not[^inner-hexagon]; answer `inside` on its own ([R1](../../combine.md#rules)). The Domain-Driven Design people picked the pattern up, maybe 2012 or so, to put a wall around the domain model, as Cockburn imagines it[^ddd].
- **Dependency injection** builds the swappable secondary adapters[^dependency-inversion]. Clean Architecture crosses a boundary through an interface too: the use case calls an interface in the inner circle, and the outer circle implements it[^output-port].
- **Model-View-Controller** applies ports and adapters to the primary ports only, not the secondary ones[^mvc].

## Example

A notes application with one secondary port, `NoteStore`. The application imports only the port; the PostgreSQL adapter and the in-memory adapter both implement it, and the in-memory one lets tests run with no database:

```ts
// application/note-store.ts: the port, a purposeful conversation
export interface NoteStore {
  save(note: Note): Promise<void>;
  findByTitle(title: string): Promise<Note | undefined>;
}

// application/notes.ts: the application knows the port, never an adapter
export async function addNote(store: NoteStore, note: Note) { /* rules, then store.save(note) */ }

// adapters/in-memory-note-store.ts and adapters/postgres-note-store.ts each implement NoteStore
```

The full sketch, with both adapters, a driving adapter and the wiring, is in [examples/](examples/README.md).

## Enforcement

Check the core rule with a dependency rule in CI: the application and domain depend on no adapter, and no adapter depends on another[^onion-check].

- **Java**: ArchUnit's Onion Architecture check, which it also names Hexagonal Architecture and Ports and Adapters, and which takes domain packages and adapter packages[^archunit-aka].
- **JavaScript and TypeScript**: dependency-cruiser's `forbidden` rules, a list of dependencies that are not allowed[^forbidden], or eslint-plugin-boundaries, which classifies files and fails the lint when a file depends on one it may not[^boundaries].

## Common misreadings

- **"The six sides mean something."** The hexagon is not a hexagon because six is important: the shape leaves room to draw as many ports as needed, unconstrained by a one-dimensional layered drawing[^number-six].
- **"Hexagonal is a layered architecture, or one more layer."** In layered drawings people let application logic leak across the layer lines[^layer-drawings], and a new layer, promised to hold no business logic this time, is the attempted fix repeated in many organizations[^new-layer]. Martin describes hexagonal as dividing the software into layers[^martin-layers], and vendor docs call the adapters another layer[^latency]. trailblaze follows Cockburn, the original author: the boundary that matters is inside versus outside[^asymmetry], and the layered model is a special case of a more general model[^special-case]. trailblaze reads the vendor's "layer" as a cost, the adapter code, not the shape.
- **"One technology per port, or one port per technology."** This is the main error Cockburn sees: the whole point of a port is to allow technology substitutions[^misreading].
- **"The pattern says how to build the inside."** It does not: some people layer the application and domain objects inside, and some do not[^inner-hexagon].
- **"Driving and driven sides are symmetric."** Cockburn's own words disagree with one another. On the wiki he called the asymmetries between the sides not significant, the hexagon there to show a symmetry otherwise not obvious[^symmetry]. The 2005 article splits ports and adapters into primary (driving) and secondary (driven) in implementation[^driving-and-driven]. In 2020 he recalled that, implementing it himself, he found that driver and driven adapters could not be the same[^driver-and-driven-differ]. trailblaze follows the view that came from implementing the pattern: design driving and driven adapters apart.

## Adopt / exit

**Adopt** in the order Cockburn's development sequence uses the adapters[^development-order]:

1. Drive the application from a test harness, with an in-memory database standing in for the real one[^test-harness-first].
2. Add a GUI, still running against the in-memory database[^gui-added].
3. In integration testing, drive the application from automated test scripts against a real database that holds test data[^real-database].
4. In real use, a person uses the application against the live database[^live-database].

**Exit** when the component is down to one input source and one output destination and its inputs and output data store will not change, the condition under which the adapter code no longer pays for itself[^adapter-justified]: inline the adapters into the application, port by port, and drop the dependency rule for each. No source read for this pattern describes backing out of it.

## FAQ

- Why is it called hexagonal when "ports and adapters" is the clearer name?
- How many ports should an application have?
- Is Model-View-Controller a form of ports and adapters?

[^intent]: [Cockburn 2005, intent](sources.md#cockburn-2005-intent)
[^ignorance]: [Cockburn 2005, ignorance](sources.md#cockburn-2005-ignorance)
[^logic-leak]: [Cockburn 2005, logic leak](sources.md#cockburn-2005-logic-leak)
[^new-layer]: [Cockburn 2005, new layer](sources.md#cockburn-2005-new-layer)
[^database-tie]: [Cockburn 2005, database tie](sources.md#cockburn-2005-database-tie)
[^rule]: [Cockburn 2005, rule](sources.md#cockburn-2005-rule)
[^ports]: [Cockburn 2005, ports](sources.md#cockburn-2005-ports)
[^adapters]: [Cockburn 2005, adapters](sources.md#cockburn-2005-adapters)
[^mock-database]: [Cockburn 2005, mock database](sources.md#cockburn-2005-mock-database)
[^layer-drawings]: [Cockburn 2005, layer drawings](sources.md#cockburn-2005-layer-drawings)
[^number-six]: [Cockburn 2005, number six](sources.md#cockburn-2005-number-six)
[^asymmetry]: [Cockburn 2005, asymmetry](sources.md#cockburn-2005-asymmetry)
[^development-order]: [Cockburn 2005, development order](sources.md#cockburn-2005-development-order)
[^test-harness-first]: [Cockburn 2005, test harness first](sources.md#cockburn-2005-test-harness-first)
[^gui-added]: [Cockburn 2005, GUI added](sources.md#cockburn-2005-gui-added)
[^real-database]: [Cockburn 2005, real database](sources.md#cockburn-2005-real-database)
[^live-database]: [Cockburn 2005, live database](sources.md#cockburn-2005-live-database)
[^driving-and-driven]: [Cockburn 2005, driving and driven](sources.md#cockburn-2005-driving-and-driven)
[^actors]: [Cockburn 2005, actors](sources.md#cockburn-2005-actors)
[^isolated-mode]: [Cockburn 2005, isolated mode](sources.md#cockburn-2005-isolated-mode)
[^how-many-ports]: [Cockburn 2005, how many ports](sources.md#cockburn-2005-how-many-ports)
[^wrong-number]: [Cockburn 2005, wrong number](sources.md#cockburn-2005-wrong-number)
[^by-purpose]: [Cockburn 2005, by purpose](sources.md#cockburn-2005-by-purpose)
[^mvc]: [Cockburn 2005, MVC](sources.md#cockburn-2005-mvc)
[^dependency-inversion]: [Cockburn 2005, dependency inversion](sources.md#cockburn-2005-dependency-inversion)
[^special-case]: [Cockburn 2004 wiki, special case](sources.md#cockburn-2004-wiki-special-case)
[^inner-hexagon]: [Cockburn 2004 wiki, inner hexagon](sources.md#cockburn-2004-wiki-inner-hexagon)
[^symmetry]: [Cockburn 2004 wiki, symmetry](sources.md#cockburn-2004-wiki-symmetry)
[^two-technologies]: [Cockburn 2005 wiki, two technologies](sources.md#cockburn-2005-wiki-two-technologies)
[^named-in-1998]: [Cockburn 2020, named in 1998](sources.md#cockburn-2020-named-in-1998)
[^misreading]: [Cockburn 2020, misreading](sources.md#cockburn-2020-misreading)
[^ddd]: [Cockburn 2020, DDD](sources.md#cockburn-2020-ddd)
[^driver-and-driven-differ]: [Cockburn 2020, driver and driven differ](sources.md#cockburn-2020-driver-and-driven-differ)
[^martin-layers]: [Martin 2012, layers](sources.md#martin-2012-layers)
[^dependency-rule]: [Martin 2012, dependency rule](sources.md#martin-2012-dependency-rule)
[^output-port]: [Martin 2012, output port](sources.md#martin-2012-output-port)
[^palermo-named]: [Palermo 2008, named pattern](sources.md#palermo-2008-named-pattern)
[^palermo]: [Palermo 2008, shared premise](sources.md#palermo-2008-shared-premise)
[^applicability]: [AWS 2024, applicability](sources.md#aws-2024-applicability)
[^adapter-justified]: [AWS 2024, adapter justified](sources.md#aws-2024-adapter-justified)
[^maintenance-overhead]: [AWS 2024, maintenance overhead](sources.md#aws-2024-maintenance-overhead)
[^latency]: [AWS 2024, latency](sources.md#aws-2024-latency)
[^archunit-aka]: [ArchUnit 2026, also known as](sources.md#archunit-2026-also-known-as)
[^onion-check]: [ArchUnit 2026, onion check](sources.md#archunit-2026-onion-check)
[^forbidden]: [dependency-cruiser 2026, forbidden](sources.md#dependency-cruiser-2026-forbidden)
[^boundaries]: [eslint-plugin-boundaries 2026, policies](sources.md#eslint-plugin-boundaries-2026-policies)
