---
id: cqrs
aka: [command query responsibility segregation]
kind: pattern
question: data
also_touches: [communication]
scale: one bounded context
enters_when:
  - the domain is complex enough that one model for updates and reads does neither well
  - many users act on the same data at once, so data shown to one user is often already changed by another
  - reads and writes carry very different loads and must be scaled apart
avoid_when:
  - the domain fits create, read, update and delete, and its update and read sides overlap enough to share one model
  - it would be applied to the whole system rather than to one bounded context
  - the only need is demanding queries or reports over a domain that otherwise fits one model
conflicts_with: []
nests_in: []
pairs_with: []
status: reviewed
last_reviewed: 2026-12-04
---

# CQRS

Every non-obvious claim below is a footnote linking to its entry in `sources.md`.

## TL;DR

Command Query Responsibility Segregation uses one model to update information and another to read it[^different-model]. It enters when one model for both does neither well, as in complex or collaborative domains, or when reads and writes must scale apart[^complicated-domains][^collaboration-and-staleness][^high-performance]. For most systems it adds risky complexity, and it belongs in one part of a system, never the whole[^risky-complexity][^specific-portions].

## Definition and core rule

CQRS splits the conceptual model into separate models for update and display, called Command and Query after the vocabulary of command query separation[^split-the-conceptual-model]. It grew out of Meyer's command query separation principle and was long discussed as CQS at a higher level[^origins-in-cqs][^cqs-at-a-higher-level]: where CQS separates methods[^methods], CQRS splits an object into two objects, one holding the commands and one the queries[^split-into-two-objects]. The two models may be separate object models, or the same objects with different interfaces for each side, though usually they are clearly separate[^same-objects]. They may share one database or use separate ones[^shared-or-separate-databases].

**Core rule**: the command side and the query side are apart. CQRS keeps Meyer's definitions of command and query and holds them pure[^same-definition]: a command changes state and returns no value; a query returns a result and changes no observable state[^commands][^queries]. Young sums up the principle CQRS grew from: if you have a return value you cannot mutate state, and if you mutate state your return type must be void[^return-value]. The return type is the give-away[^return-type].

## Problem and forces

The question is whether the record a system updates and the data it shows must be one model.

- **One model for both does neither well.** In more complicated domains, using the same conceptual model for commands and queries leads to a more complex model that does neither well[^complicated-domains]; no single model is optimal for searching, reporting and processing transactions together[^single-model].
- **Collaboration and staleness.** Dahan names these the two main driving forces: several actors using or changing the same data[^collaboration], so that data already shown to a user may have been changed by another[^staleness].
- **Reads and writes differ in load.** CQRS lets the load of reads and of writes be separated and scaled apart[^high-performance].
- **Against it**: for most systems CQRS adds risky complexity[^risky-complexity], and it is a significant mental leap, not to be tackled unless the benefit is worth the jump[^fit-a-crud-mental-model].

## Enters when / Avoid when

**Enters when**

- **The domain is complex enough that one model for updates and reads does neither well.** Fowler gives this as the rationale of the pattern[^complicated-domains]: CQRS suits complex domains, the kind that also benefit from Domain-Driven Design[^suited-to-complex-domains]. Dahan, who centres the pattern on collaboration, grants that highly complex domains that are not collaborative may need it as well[^might-not-need-this-approach].
- **Many users act on the same data at once, so data shown to one user is often already changed by another.** Dahan holds that collaboration is the primary property that makes a system a good fit[^primary-property][^collaboration][^staleness]. A question of "first-one-wins, or last-one-wins" often marks such a place[^first-one-wins].
- **Reads and writes carry very different loads and must be scaled apart.** Fowler names handling high performance applications as the other main benefit: reads and writes can be scaled independently[^high-performance]. Dahan holds that performance and scalability contribute but do not decide[^primary-property]; the pick is under *Trade-offs*.

**Avoid when**

- **The domain fits create, read, update and delete, and its update and read sides overlap enough to share one model.** Many systems fit a CRUD mental model and should be built in that style[^fit-a-crud-mental-model]. Usually the command and query sides overlap enough that sharing a model is easier, and CQRS on a domain that does not match it adds complexity and risk[^enough-overlap]. Dahan rules out a domain where no user works on another's data, such as a shopping cart[^shopping-cart].
- **It would be applied to the whole system rather than to one bounded context.** CQRS should only be used on specific portions of a system, a bounded context, not the system as a whole[^specific-portions]; it should not be the top-level architectural pattern[^top-level-architectural-pattern][^not-the-top-level-architecture].
- **The only need is demanding queries or reports over a domain that otherwise fits one model.** A domain not suited to CQRS can still use a reporting database for its demanding queries[^reporting-database].

## Trade-offs

- **Paid now**: a significant mental leap for all concerned[^fit-a-crud-mental-model]; two models, and the code that keeps the query model up to date, such as an event published once a command is accepted[^publishes-an-event].
- **Paid later**: separate models raise the question of how to keep them consistent, and so the likelihood of eventual consistency[^eventual-consistency]; with separate read and write stores, the read side may not show the latest changes, so users see stale data[^stale-data]. The command side keeps consistent data, since that is far easier for transactions, while most systems can let the query side be eventually consistent[^consistency]. It is difficult to use well, and a mishandled split can chop off important bits[^difficult-to-use-well].

Where sources disagree, trailblaze picks:

- **Does CQRS add cost?** Fowler warns that for most systems it adds risky complexity[^risky-complexity] and that most cases he met went badly[^majority-not-so-good]; Dahan holds that most people using it should not have[^shouldnt-have], and that CQRS should be avoided most of the time[^most-of-the-time]. Young holds that splitting the command side came at a lower or no cost[^lower-or-no-cost], and that CQRS with event sourcing is less expensive in most cases[^less-expensive]. trailblaze follows Fowler and Dahan, who both report from the cases they met: CQRS enters only on one of the forces above.
- **Which force calls for CQRS?** Dahan names collaboration and staleness[^collaboration-and-staleness] and holds that performance and scalability are not the deciding factors[^primary-property]; Fowler names complex domains and high performance[^complicated-domains][^high-performance], and Young the asymmetry of reads and writes, hosted on different numbers of servers[^asymmetrical]. trailblaze admits each of the three, since each rests on an original author and Dahan grants the complex domain[^might-not-need-this-approach]. Demanding queries or reports alone, over a domain that otherwise fits one model, point at a reporting database instead, which Fowler offers for demanding queries in a domain not suited to CQRS[^reporting-database].
- **Separate models, or one object split in two?** Fowler usually hears of clearly separate models, but grants that the same objects may only have different interfaces for each side[^same-objects]; Young calls CQRS simply two objects where there was one[^two-objects]. trailblaze takes the smaller reading as the core rule: the command side and the query side are apart. Separate object models and separate databases are options[^shared-or-separate-databases].
- **Is a task-based UI part of CQRS?** Dahan calls rethinking the user interface to capture intent a core element[^capture-intent]; Young holds that CQRS does not require a task-based UI[^task-based-ui-not-required], and Fowler lists it among the patterns CQRS fits with[^task-based-ui]. trailblaze follows Young and Fowler: it pairs with CQRS and is not required.
- **Does CQRS need event sourcing?** No. Young holds that CQRS is not event sourcing[^what-cqrs-is-not], and Dahan counts event sourcing as one possible implementation among several[^event-sourcing-an-implementation]. The converse holds: event sourcing cannot answer a query such as all users named Greg[^query-an-event-store], and CQRS lets it be the domain's storage[^symbiotic].
- **How small is the part?** All three put it below the whole system. Fowler says a bounded context[^specific-portions]; Dahan narrows it to a business component inside one[^within-a-business-component][^divided-into-business-components], and to the collaborative parts of a system[^collaborative-parts]. trailblaze keeps the bounded context as the largest scope and chooses CQRS for a smaller part only where that part carries a force above.

## Combines with

- **Event sourcing** fits CQRS: Fowler finds CQRS fits event-based models and services communicating by Event Collaboration, which can then take up event sourcing[^event-based], and Young calls the two symbiotic: CQRS allows event sourcing to be the data storage mechanism for the domain[^symbiotic]. Event sourcing has no folder in the map yet.
- **Domain-Driven Design**: CQRS suits the complex domains that also benefit from it[^suited-to-complex-domains], and is chosen per bounded context[^specific-portions].
- **A task-based UI** fits CQRS once the single CRUD representation goes[^task-based-ui], without being required[^task-based-ui-not-required].
- **A reporting database** is the separate query-side database of CQRS[^shared-or-separate-databases], and on its own the lighter answer for demanding queries[^reporting-database].
- **Communication**: the query store is kept in sync by an event the command side publishes[^publishes-an-event], but messaging is not required[^no-need-for-messaging]. Answer `communication` on its own ([R1](../../combine.md#rules)).
- **System-level styles, such as [microservices](../microservices/README.md)**: CQRS is not an architecture for a whole system[^not-an-architecture], and Dahan uses it inside the boundary of one service, in his SOA sense, only[^top-level-architectural-pattern]. No source read places it inside a microservice, so the map lists no nesting; in any system, choose it per bounded context, never for the whole[^specific-portions].

## Example

A booking system where many agents change the same flights. The command side takes a command, checks it against the flight's rules and returns nothing; the query side reads a table shaped for the screen and changes nothing[^commands][^queries]:

```ts
// command side: changes state, returns nothing
export async function bookSeat(command: BookSeat): Promise<void> {
  const flight = await flights.getById(command.flightId);
  flight.book(command.seat, command.passenger); // throws if the seat is taken
  await flights.save(flight); // publishes SeatBooked, which updates the read table
}

// query side: returns a result, changes nothing
export function listFreeSeats(flightId: string): Promise<FreeSeatRow[]> {
  return readDb.query("select seat, price from free_seats where flight_id = $1", [flightId]);
}
```

The command side's repository needs few query methods beyond `GetById`[^getbyid]. The full sketch, with the projection that keeps the read table up to date, is in [examples/](examples/README.md).

## Enforcement

- **Return types**: the return type is the give-away[^return-type]. A lint rule or a type test can require every command handler to return `void` (or `Promise<void>`) and forbid a query handler from calling a repository's save or any command.
- **Dependencies**: Dahan keeps each command handler in its own project, so developers are not drawn into dependencies in the name of reuse[^command-handler-in-its-own-project]. A dependency check (an import rule or separate packages) keeps the query side from importing the domain model, and the command side from importing the read tables.
- **Scope**: write the bounded context that uses CQRS into the project's coding standards or an ADR ([R6](../../combine.md#rules)), since it belongs to specific portions of a system only[^specific-portions].

## Common misreadings

- **"CQRS is an architecture for the whole system."** Young holds that CQRS is not an architecture but a simple pattern that enables architectures[^not-an-architecture], and Young and Dahan agree it is not meant as the top-level architecture[^not-the-top-level-architecture]; it is not at the top of the food chain, but used within a bounded context[^not-top-of-the-food-chain].
- **"CQRS means messaging, events and eventual consistency."** Young holds that CQRS is not eventual consistency, eventing, messaging, separated models or event sourcing[^what-cqrs-is-not]; eventual consistency is useful between separated models but no property of CQRS itself[^young-eventual-consistency]. Dahan finds people mistake the technical elements of CQRS, such as messaging, for CQRS[^technical-elements].
- **"CQRS needs two databases."** The models may share one database, which then acts as the communication between them[^shared-or-separate-databases].
- **"CQRS is the same as CQS."** It was long discussed as CQS at a higher level and then deemed a different pattern[^cqs-at-a-higher-level]: CQS separates methods[^methods], while CQRS splits objects in two[^split-into-two-objects].

## Adopt / exit

**Adopt** one part at a time:

1. Pick the bounded context, or the collaborative part of one, that carries a force above[^specific-portions][^collaborative-parts], using a set of heuristics to judge whether that context benefits from the pattern[^heuristics-per-bounded-context].
2. Split its objects into a command side and a query side over the same database[^split-into-two-objects][^shared-or-separate-databases]; the command side's repositories lose their query methods aside from `GetById`[^getbyid].
3. Only if load or reporting needs it, move the query side to its own database, kept up to date by events the command side publishes[^publishes-an-event], and accept that the read side may be stale[^stale-data].

**Exit**: no source read for this pattern describes backing out of CQRS. Since the models may share one database[^shared-or-separate-databases], undoing step 3 brings the query side back to it; where the sides overlap enough, sharing one model is easier[^enough-overlap].

## FAQ

- Where does the name come from?
- Does the read side have to be eventually consistent?
- Does the command side still need query methods?

[^different-model]: [Fowler 2011, different model](sources.md#fowler-2011-different-model)
[^risky-complexity]: [Fowler 2011, risky complexity](sources.md#fowler-2011-risky-complexity)
[^split-the-conceptual-model]: [Fowler 2011, split the conceptual model](sources.md#fowler-2011-split-the-conceptual-model)
[^complicated-domains]: [Fowler 2011, complicated domains](sources.md#fowler-2011-complicated-domains)
[^shared-or-separate-databases]: [Fowler 2011, shared or separate databases](sources.md#fowler-2011-shared-or-separate-databases)
[^same-objects]: [Fowler 2011, same objects](sources.md#fowler-2011-same-objects)
[^task-based-ui]: [Fowler 2011, task-based UI](sources.md#fowler-2011-task-based-ui)
[^event-based]: [Fowler 2011, event-based](sources.md#fowler-2011-event-based)
[^eventual-consistency]: [Fowler 2011, eventual consistency](sources.md#fowler-2011-eventual-consistency)
[^suited-to-complex-domains]: [Fowler 2011, suited to complex domains](sources.md#fowler-2011-suited-to-complex-domains)
[^fit-a-crud-mental-model]: [Fowler 2011, fit a CRUD mental model](sources.md#fowler-2011-fit-a-crud-mental-model)
[^majority-not-so-good]: [Fowler 2011, majority not so good](sources.md#fowler-2011-majority-not-so-good)
[^specific-portions]: [Fowler 2011, specific portions](sources.md#fowler-2011-specific-portions)
[^enough-overlap]: [Fowler 2011, enough overlap](sources.md#fowler-2011-enough-overlap)
[^high-performance]: [Fowler 2011, high performance](sources.md#fowler-2011-high-performance)
[^reporting-database]: [Fowler 2011, reporting database](sources.md#fowler-2011-reporting-database)
[^difficult-to-use-well]: [Fowler 2011, difficult to use well](sources.md#fowler-2011-difficult-to-use-well)
[^queries]: [Fowler 2005, queries](sources.md#fowler-2005-queries)
[^commands]: [Fowler 2005, commands](sources.md#fowler-2005-commands)
[^return-type]: [Fowler 2005, return type](sources.md#fowler-2005-return-type)
[^methods]: [Fowler 2005, methods](sources.md#fowler-2005-methods)
[^origins-in-cqs]: [Young 2010 Documents, origins in CQS](sources.md#young-2010-documents-origins-in-cqs)
[^return-value]: [Young 2010 Documents, return value](sources.md#young-2010-documents-return-value)
[^same-definition]: [Young 2010 Documents, same definition](sources.md#young-2010-documents-same-definition)
[^cqs-at-a-higher-level]: [Young 2010 Documents, CQS at a higher level](sources.md#young-2010-documents-cqs-at-a-higher-level)
[^split-into-two-objects]: [Young 2010 Documents, split into two objects](sources.md#young-2010-documents-split-into-two-objects)
[^consistency]: [Young 2010 Documents, consistency](sources.md#young-2010-documents-consistency)
[^single-model]: [Young 2010 Documents, single model](sources.md#young-2010-documents-single-model)
[^getbyid]: [Young 2010 Documents, GetById](sources.md#young-2010-documents-getbyid)
[^lower-or-no-cost]: [Young 2010 Documents, lower or no cost](sources.md#young-2010-documents-lower-or-no-cost)
[^symbiotic]: [Young 2010 Documents, symbiotic](sources.md#young-2010-documents-symbiotic)
[^query-an-event-store]: [Young 2010 Documents, query an event store](sources.md#young-2010-documents-query-an-event-store)
[^less-expensive]: [Young 2010 Documents, less expensive](sources.md#young-2010-documents-less-expensive)
[^not-an-architecture]: [Young 2010 Task Based UIs, not an architecture](sources.md#young-2010-task-based-uis-not-an-architecture)
[^what-cqrs-is-not]: [Young 2010 Task Based UIs, what CQRS is not](sources.md#young-2010-task-based-uis-what-cqrs-is-not)
[^two-objects]: [Young 2010 Task Based UIs, two objects](sources.md#young-2010-task-based-uis-two-objects)
[^asymmetrical]: [Young 2010 Task Based UIs, asymmetrical](sources.md#young-2010-task-based-uis-asymmetrical)
[^task-based-ui-not-required]: [Young 2010 Task Based UIs, task based UI not required](sources.md#young-2010-task-based-uis-task-based-ui-not-required)
[^no-need-for-messaging]: [Young 2010 Task Based UIs, no need for messaging](sources.md#young-2010-task-based-uis-no-need-for-messaging)
[^young-eventual-consistency]: [Young 2010 Task Based UIs, eventual consistency](sources.md#young-2010-task-based-uis-eventual-consistency)
[^collaboration-and-staleness]: [Dahan 2009, collaboration and staleness](sources.md#dahan-2009-collaboration-and-staleness)
[^collaboration]: [Dahan 2009, collaboration](sources.md#dahan-2009-collaboration)
[^staleness]: [Dahan 2009, staleness](sources.md#dahan-2009-staleness)
[^capture-intent]: [Dahan 2009, capture intent](sources.md#dahan-2009-capture-intent)
[^event-sourcing-an-implementation]: [Dahan 2009, event sourcing an implementation](sources.md#dahan-2009-event-sourcing-an-implementation)
[^command-handler-in-its-own-project]: [Dahan 2009, command handler in its own project](sources.md#dahan-2009-command-handler-in-its-own-project)
[^publishes-an-event]: [Dahan 2009, publishes an event](sources.md#dahan-2009-publishes-an-event)
[^not-top-of-the-food-chain]: [Dahan 2009, not top of the food chain](sources.md#dahan-2009-not-top-of-the-food-chain)
[^might-not-need-this-approach]: [Dahan 2010, might not need this approach](sources.md#dahan-2010-might-not-need-this-approach)
[^primary-property]: [Dahan 2011 Clarified, primary property](sources.md#dahan-2011-clarified-primary-property)
[^collaborative-parts]: [Dahan 2011 Clarified, collaborative parts](sources.md#dahan-2011-clarified-collaborative-parts)
[^shouldnt-have]: [Dahan 2011 Avoid, shouldn't have](sources.md#dahan-2011-avoid-shouldnt-have)
[^shopping-cart]: [Dahan 2011 Avoid, shopping cart](sources.md#dahan-2011-avoid-shopping-cart)
[^first-one-wins]: [Dahan 2011 Avoid, first-one-wins](sources.md#dahan-2011-avoid-first-one-wins)
[^top-level-architectural-pattern]: [Dahan 2011 Avoid, top-level architectural pattern](sources.md#dahan-2011-avoid-top-level-architectural-pattern)
[^most-of-the-time]: [Dahan 2011 Avoid, most of the time](sources.md#dahan-2011-avoid-most-of-the-time)
[^technical-elements]: [Dahan 2011 Avoid, technical elements](sources.md#dahan-2011-avoid-technical-elements)
[^not-the-top-level-architecture]: [Dahan 2012, not the top-level architecture](sources.md#dahan-2012-not-the-top-level-architecture)
[^within-a-business-component]: [Dahan 2012, within a business component](sources.md#dahan-2012-within-a-business-component)
[^divided-into-business-components]: [Dahan 2012, divided into business components](sources.md#dahan-2012-divided-into-business-components)
[^stale-data]: [Microsoft 2025, stale data](sources.md#microsoft-2025-stale-data)
[^heuristics-per-bounded-context]: [Microsoft 2014, heuristics per bounded context](sources.md#microsoft-2014-heuristics-per-bounded-context)
