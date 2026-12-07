---
id: microservices
aka: [microservice architecture]
kind: style
question: deployment
also_touches: [data, communication]
scale: one system
enters_when:
  - several teams must develop, test and deploy their parts independently of one another
  - the system has grown too big and complex to modify and deploy as one unit
  - parts of the system differ in resource, availability or security requirements and must run and scale apart
avoid_when:
  - the team cannot provision a server in hours, monitor its services and deploy each one quickly
  - the system is simple enough to manage as one deployable, such as a small team on a small project
  - the system is new and the boundaries between its parts are not known yet
conflicts_with: []
nests_in: []
pairs_with: []
status: reviewed
last_reviewed: 2026-12-04
---

# Microservices

Every non-obvious claim below is a footnote linking to its entry in `sources.md`.

## TL;DR

One application built as a suite of small services, each in its own process, built around a business capability and deployed independently[^definition][^independently-deployable]. It enters when the system is too complex to manage as a monolith, above all because it has grown too big to modify and deploy as one unit[^primary-guideline][^sheer-size]. It costs a premium in complexity of its own, paid in distribution, eventual consistency and operations[^premium][^distribution][^eventual-consistency][^operational-complexity].

## Definition and core rule

The style develops a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms, often an HTTP resource API[^definition]. The services are built around business capabilities and independently deployable by fully automated deployment machinery, with a bare minimum of centralized management; they may use different languages and different data storage technologies[^independently-deployable]. Richardson's current definition asks for two or more services that are independently deployable and loosely coupled[^richardson-definition][^solution]. Lewis and Fowler list characteristics rather than a rule: not every microservice architecture has all of them, but most have most[^characteristics].

**Core rule**: each service deploys on its own, and no other service reaches its data except through its API. A suite of services that must coordinate its deployments is not a microservice architecture[^coordinated-deployments]; each service manages its own database, and any other service goes through the service's API to get at it[^data-through-the-api][^private-data][^own-database].

## Problem and forces

The question is how to organize the parts of an application into deployable components[^problem]: one unit, or several services.

- **Teams wait on one another.** A team needs to develop, test and deploy its software independently of other teams[^team-autonomy], and the business needs changes delivered rapidly, frequently and reliably[^context].
- **The monolith's drawbacks grow with it**: they become more severe as the application grows in size and complexity and as the number of teams grows[^drawbacks-grow]. A monolith also scales only as a whole, not in the parts that need more resource[^scaling].
- **The organization shapes the system.** Services are split around business capabilities[^business-capability][^business-capabilities], and a system's structure copies the communication structure of the organization that designs it, as Conway's law states[^conways-law]. Some organizations split themselves into small, loosely coupled groups to push the software into the same shape[^inverse-conway].
- **Against it**: microservices introduce complexity on their own account, a premium on cost and risk that often gets projects into serious trouble[^premium]. Without certain baseline competencies, the style should not be considered[^baseline-competencies].

## Enters when / Avoid when

**Enters when**

- **Several teams must develop, test and deploy their parts independently of one another.** Richardson names team autonomy as a force toward services[^team-autonomy]; Fowler counts large teams among the sources of complexity that drive a system to microservices[^sources-of-complexity], and the modular structure services reinforce is particularly important for larger teams[^strong-module-boundaries].
- **The system has grown too big and complex to modify and deploy as one unit.** Complexity is the fulcrum of the choice[^fulcrum], and its biggest factor is sheer size: a monolith too big to modify and deploy[^sheer-size]. Fowler's guideline is to consider microservices only for a system too complex to manage as a monolith[^primary-guideline].
- **Parts of the system differ in resource, availability or security requirements and must run and scale apart.** Richardson names segregating parts by those characteristics as a force toward services[^segregate-by-characteristics], and Fowler lists scaling among the sources of complexity[^sources-of-complexity]. Sources disagree on scaling alone; see *Trade-offs*.

**Avoid when**

- **The team cannot provision a server in hours, monitor its services and deploy each one quickly.** Fowler names these as prerequisites: rapid provisioning, a server in a matter of hours[^rapid-provisioning]; a monitoring regime that detects serious problems quickly[^basic-monitoring]; and rapid deployment of many services to test and production[^rapid-deployment]. Without such baseline competencies, the style should not be considered[^baseline-competencies]. They imply close collaboration between developers and operations[^devops], and Fowler would not start with microservices unless the team has reasonable experience of building a microservices system[^team-experience].
- **The system is simple enough to manage as one deployable, such as a small team on a small project.** The majority of software systems should be built as a single monolithic application[^primary-guideline], which is a good choice for small teams and small projects[^monolith-is-not-an-anti-pattern].
- **The system is new and the boundaries between its parts are not known yet.** Even experienced architects in familiar domains have great difficulty getting boundaries right at the beginning[^stable-boundaries], and services become a handicap when their boundaries are wrong[^wrong-boundaries]. Almost every system Fowler heard of that was built as microservices from scratch ended up in serious trouble[^from-scratch]. Tilkov disagrees about new systems[^dont-start-with-a-monolith]; the pick is under *Trade-offs*.

## Trade-offs

- **Paid now**: the prerequisites above, before the first service[^baseline-competencies]; usually one source code repository and one deployment pipeline per service, which builds, tests and deploys it[^own-pipeline]; designing the application to tolerate the failure of services[^design-for-failure].
- **Paid later**: remote calls are slow and always at risk of failure[^distribution]; strong consistency is extremely difficult, so everyone manages eventual consistency[^eventual-consistency][^lf-eventual-consistency], and some operations need complex, eventually consistent transaction management[^eventually-consistent-transactions]; lots of services, redeployed regularly, need a mature operations team[^operational-complexity]; complexity is not eliminated but shifted to the interconnections between services[^complexity-shifted]. Moving code across service boundaries is difficult, interface changes need coordinating, and testing is more complicated[^refactoring-across-services], though there are good approaches to testing with microservices[^testing]. Tight design-time coupling between services brings time-consuming lockstep changes[^lockstep-changes], and tight runtime coupling reduces availability[^runtime-coupling].

Where sources disagree, trailblaze picks:

- **Start a new system as a monolith?** Fowler argues for building a new application as a monolith first, even if you think it will likely benefit from microservices later[^monolith-first], since almost all the successful stories started with a monolith that grew too big[^successful-stories]. Tilkov holds that starting with a monolith is usually exactly the wrong thing to do[^dont-start-with-a-monolith], and carves a system up from the start only when it is large enough[^large-enough], ideally when building a second version of an existing system[^second-version]. Fowler reports that case as the counter argument, especially viable for system replacements where there is a better chance of stable-enough boundaries early[^system-replacements], and does not refute it. trailblaze follows Fowler, who ranks above Tilkov's guest article (see `sources.md`): a new system whose boundaries are not known yet starts as one deployable. The replacement case stays open: a large enough system that replaces an existing one may start with services, given a team with reasonable experience of building a microservices system[^team-experience].
- **Split a monolith later?** Yes, step by step, as *Adopt / exit* describes, following Fowler and Richardson, both original authors[^peel-off-at-the-edges][^outgrow][^strangler]. The difficulty of splitting is a reason to keep clear module boundaries in the monolith from the start, not a reason to start with services: a single monolith can have well-defined module boundaries[^well-defined-modules], and the reason Fowler gives for most systems not breaking apart sensibly is too many dependencies between their modules[^cant-be-broken-apart].
- **Scaling parts apart.** Richardson counts scalability among the forces for splitting[^segregate-by-characteristics]; Fowler cannot recall a decent experience report that selective scaling beat copying the full application[^selective-scaling]. trailblaze keeps the force only where parts differ in their requirements, as Richardson words it, and reads Fowler's doubt as a reason not to choose the style for resource scaling alone.

## Combines with

- **The monolith answers the same question, deployment.** A monolithic application is built as a single unit[^monolith]: one deployable component that uses a single database[^monolith-solution]. Pick one per place ([R2](../../combine.md#rules)). The choice is not a simple binary one[^not-a-binary-choice]: a monolith can have well-defined module boundaries[^well-defined-modules], and its new features can be built as services that use the monolith's API[^new-features-as-services]. The monolith's folder arrives with the other `deployment` patterns.
- **Data stays private to each service**, reached only through its API[^private-data]. That needs no database server per service[^no-server-per-service]: a database user per service, with grants, can keep the data apart[^grants]. Answer the `data` question on its own ([R1](../../combine.md#rules)).
- **Communication** favours smart endpoints and dumb pipes[^smart-endpoints]. The Saga and CQRS patterns, used to design distributed operations, use asynchronous messaging[^asynchronous-messaging]. Answer `communication` on its own ([R1](../../combine.md#rules)).

## Example

A shop with two services, orders and catalog, each in its own repository with its own pipeline[^own-pipeline] and its own database user[^grants]. Orders reads a product's price through the catalog's HTTP API, never from the catalog's tables[^data-through-the-api]:

```ts
// orders/src/fetch-price.ts: orders knows the catalog only by its API
export async function fetchPrice(productId: string): Promise<number> {
  const response = await fetch(`${CATALOG_URL}/products/${productId}`).catch(() => undefined);
  if (!response?.ok) throw new CatalogUnavailableError(productId); // the caller must tolerate the failure
  return (await response.json()).price;
}
```

The full sketch, with the grants and the consumer's contract test, is in [examples/](examples/README.md).

## Enforcement

- **Independent deployment**: each service typically has its own source code repository and its own deployment pipeline that builds, tests and deploys it[^own-pipeline]. A release that must deploy two services together breaks the core rule[^coordinated-deployments].
- **Contracts**: consumer-driven contract tests, run in the build, give fast feedback on whether the services still work together[^contracts-in-the-build]; each is a test suite for a service written by the developers of a service that consumes it[^contract-test].
- **Private data**: give each service its own database user and use database grants, so no service can read another's tables[^grants].

## Common misreadings

- **"Micro means a small number of lines."** The name leads to an unfortunate focus on the size of a service and arguments about what counts as "micro"[^size]. The rule is independent deployment around a business capability[^independently-deployable][^business-capability], not a size.
- **"Microservices are SOA under a new name."** Netflix described the approach as "fine grained SOA"[^fine-grained-soa], and Richardson lists Amazon's move to a service-oriented architecture as a known use[^service-oriented]. Lewis and Fowler, who wrote the definition, hold that most systems called SOA are significantly different, usually built on ESBs that integrate monolithic applications[^soa-means-too-many-things], and some advocates reject the label entirely[^reject-the-soa-label]. trailblaze follows the authors of the definition: microservices are their own style, and an ESB integrating monoliths is not it.
- **"Microservices are the default."** In 2014 the style was becoming the default for many of Lewis and Fowler's colleagues[^becoming-the-default]. A year later Fowler held that the majority of systems should be built as one monolithic application[^primary-guideline], and Richardson calls the monolith no anti-pattern[^monolith-is-not-an-anti-pattern]. trailblaze follows the later view: a system without the forces above stays one deployable.
- **"Services we deploy together are microservices."** Services that must coordinate their deployments are not a microservice architecture[^coordinated-deployments]; getting the split wrong risks a distributed monolith, which slows delivery down[^distributed-monolith].
- **"Only services give modular structure."** A single monolith can have well-defined module boundaries[^well-defined-modules]. Services reinforce the boundaries[^strong-module-boundaries]; they are not the only way to draw them.

## Adopt / exit

**Adopt** from a monolith, step by step:

1. Give yourself time with the first services in production: learn from them, and grow more capability before ramping up their number[^a-handful-first].
2. Peel services off the monolith at its edges[^peel-off-at-the-edges], or build new features as services that use the monolith's API[^new-features-as-services]; Richardson calls this growing a new strangler application around the legacy one[^strangler][^outgrow], and Fowler's strangler fig begins with small additions, often new features, built on top of and separate from the legacy code[^gradual-modernization].
3. Or start with a couple of coarse-grained services, larger than those you expect to end up with[^coarse-grained-services].

Splitting is hard: Tilkov finds an existing monolith extremely hard to split[^hard-to-split], Fowler grants that most systems acquire too many dependencies between their modules to be broken apart sensibly[^cant-be-broken-apart], and a good in-process interface is usually not a good service interface[^in-process-interface].

**Exit** service by service: two services that keep changing together should be merged[^merge-services]. No original author read for this pattern describes going all the way back to one deployable. Vogels, on his blog, illustrates the merge: services that always answer together, scale alike, share security vectors and belong to one team are worth trying to combine[^combining-services].

## FAQ

- Where does the name come from?
- How many characteristics must a system have to count as microservices?
- Does each service need its own database server?

[^definition]: [Lewis and Fowler 2014, definition](sources.md#lewis-and-fowler-2014-definition)
[^independently-deployable]: [Lewis and Fowler 2014, independently deployable](sources.md#lewis-and-fowler-2014-independently-deployable)
[^becoming-the-default]: [Lewis and Fowler 2014, becoming the default](sources.md#lewis-and-fowler-2014-becoming-the-default)
[^monolith]: [Lewis and Fowler 2014, monolith](sources.md#lewis-and-fowler-2014-monolith)
[^scaling]: [Lewis and Fowler 2014, scaling](sources.md#lewis-and-fowler-2014-scaling)
[^characteristics]: [Lewis and Fowler 2014, characteristics](sources.md#lewis-and-fowler-2014-characteristics)
[^business-capability]: [Lewis and Fowler 2014, business capability](sources.md#lewis-and-fowler-2014-business-capability)
[^conways-law]: [Lewis and Fowler 2014, Conway's Law](sources.md#lewis-and-fowler-2014-conways-law)
[^size]: [Lewis and Fowler 2014, size](sources.md#lewis-and-fowler-2014-size)
[^smart-endpoints]: [Lewis and Fowler 2014, smart endpoints](sources.md#lewis-and-fowler-2014-smart-endpoints)
[^fine-grained-soa]: [Lewis and Fowler 2014, fine grained SOA](sources.md#lewis-and-fowler-2014-fine-grained-soa)
[^soa-means-too-many-things]: [Lewis and Fowler 2014, SOA means too many things](sources.md#lewis-and-fowler-2014-soa-means-too-many-things)
[^reject-the-soa-label]: [Lewis and Fowler 2014, reject the SOA label](sources.md#lewis-and-fowler-2014-reject-the-soa-label)
[^contracts-in-the-build]: [Lewis and Fowler 2014, contracts in the build](sources.md#lewis-and-fowler-2014-contracts-in-the-build)
[^design-for-failure]: [Lewis and Fowler 2014, design for failure](sources.md#lewis-and-fowler-2014-design-for-failure)
[^merge-services]: [Lewis and Fowler 2014, merge services](sources.md#lewis-and-fowler-2014-merge-services)
[^new-features-as-services]: [Lewis and Fowler 2014, new features as services](sources.md#lewis-and-fowler-2014-new-features-as-services)
[^refactoring-across-services]: [Lewis and Fowler 2014, refactoring across services](sources.md#lewis-and-fowler-2014-refactoring-across-services)
[^in-process-interface]: [Lewis and Fowler 2014, in-process interface](sources.md#lewis-and-fowler-2014-in-process-interface)
[^own-database]: [Lewis and Fowler 2014, own database](sources.md#lewis-and-fowler-2014-own-database)
[^lf-eventual-consistency]: [Lewis and Fowler 2014, eventual consistency](sources.md#lewis-and-fowler-2014-eventual-consistency)
[^baseline-competencies]: [Fowler 2014, baseline competencies](sources.md#fowler-2014-baseline-competencies)
[^rapid-provisioning]: [Fowler 2014, rapid provisioning](sources.md#fowler-2014-rapid-provisioning)
[^basic-monitoring]: [Fowler 2014, basic monitoring](sources.md#fowler-2014-basic-monitoring)
[^rapid-deployment]: [Fowler 2014, rapid deployment](sources.md#fowler-2014-rapid-deployment)
[^devops]: [Fowler 2014, devops](sources.md#fowler-2014-devops)
[^a-handful-first]: [Fowler 2014, a handful first](sources.md#fowler-2014-a-handful-first)
[^premium]: [Fowler 2015 Premium, premium](sources.md#fowler-2015-premium-premium)
[^fulcrum]: [Fowler 2015 Premium, fulcrum](sources.md#fowler-2015-premium-fulcrum)
[^primary-guideline]: [Fowler 2015 Premium, primary guideline](sources.md#fowler-2015-premium-primary-guideline)
[^sources-of-complexity]: [Fowler 2015 Premium, sources of complexity](sources.md#fowler-2015-premium-sources-of-complexity)
[^sheer-size]: [Fowler 2015 Premium, sheer size](sources.md#fowler-2015-premium-sheer-size)
[^inverse-conway]: [Fowler 2015 Premium, inverse Conway](sources.md#fowler-2015-premium-inverse-conway)
[^well-defined-modules]: [Fowler 2015 Premium, well-defined modules](sources.md#fowler-2015-premium-well-defined-modules)
[^successful-stories]: [Fowler 2015 Monolith First, successful stories](sources.md#fowler-2015-monolith-first-successful-stories)
[^from-scratch]: [Fowler 2015 Monolith First, from scratch](sources.md#fowler-2015-monolith-first-from-scratch)
[^monolith-first]: [Fowler 2015 Monolith First, monolith first](sources.md#fowler-2015-monolith-first-monolith-first)
[^stable-boundaries]: [Fowler 2015 Monolith First, stable boundaries](sources.md#fowler-2015-monolith-first-stable-boundaries)
[^peel-off-at-the-edges]: [Fowler 2015 Monolith First, peel off at the edges](sources.md#fowler-2015-monolith-first-peel-off-at-the-edges)
[^cant-be-broken-apart]: [Fowler 2015 Monolith First, can't be broken apart](sources.md#fowler-2015-monolith-first-cant-be-broken-apart)
[^coarse-grained-services]: [Fowler 2015 Monolith First, coarse-grained services](sources.md#fowler-2015-monolith-first-coarse-grained-services)
[^system-replacements]: [Fowler 2015 Monolith First, system replacements](sources.md#fowler-2015-monolith-first-system-replacements)
[^team-experience]: [Fowler 2015 Monolith First, team experience](sources.md#fowler-2015-monolith-first-team-experience)
[^strong-module-boundaries]: [Fowler 2015 Trade-Offs, strong module boundaries](sources.md#fowler-2015-trade-offs-strong-module-boundaries)
[^distribution]: [Fowler 2015 Trade-Offs, distribution](sources.md#fowler-2015-trade-offs-distribution)
[^eventual-consistency]: [Fowler 2015 Trade-Offs, eventual consistency](sources.md#fowler-2015-trade-offs-eventual-consistency)
[^operational-complexity]: [Fowler 2015 Trade-Offs, operational complexity](sources.md#fowler-2015-trade-offs-operational-complexity)
[^data-through-the-api]: [Fowler 2015 Trade-Offs, data through the API](sources.md#fowler-2015-trade-offs-data-through-the-api)
[^wrong-boundaries]: [Fowler 2015 Trade-Offs, wrong boundaries](sources.md#fowler-2015-trade-offs-wrong-boundaries)
[^coordinated-deployments]: [Fowler 2015 Trade-Offs, coordinated deployments](sources.md#fowler-2015-trade-offs-coordinated-deployments)
[^complexity-shifted]: [Fowler 2015 Trade-Offs, complexity shifted](sources.md#fowler-2015-trade-offs-complexity-shifted)
[^testing]: [Fowler 2015 Trade-Offs, testing](sources.md#fowler-2015-trade-offs-testing)
[^selective-scaling]: [Fowler 2015 Trade-Offs, selective scaling](sources.md#fowler-2015-trade-offs-selective-scaling)
[^not-a-binary-choice]: [Fowler 2015 Trade-Offs, not a binary choice](sources.md#fowler-2015-trade-offs-not-a-binary-choice)
[^dont-start-with-a-monolith]: [Tilkov 2015, don't start with a monolith](sources.md#tilkov-2015-dont-start-with-a-monolith)
[^second-version]: [Tilkov 2015, second version](sources.md#tilkov-2015-second-version)
[^hard-to-split]: [Tilkov 2015, hard to split](sources.md#tilkov-2015-hard-to-split)
[^large-enough]: [Tilkov 2015, large enough](sources.md#tilkov-2015-large-enough)
[^gradual-modernization]: [Fowler 2024, gradual modernization](sources.md#fowler-2024-gradual-modernization)
[^richardson-definition]: [Richardson 2026 Home, definition](sources.md#richardson-2026-home-definition)
[^monolith-is-not-an-anti-pattern]: [Richardson 2026 Home, monolith is not an anti-pattern](sources.md#richardson-2026-home-monolith-is-not-an-anti-pattern)
[^outgrow]: [Richardson 2026 Home, outgrow](sources.md#richardson-2026-home-outgrow)
[^distributed-monolith]: [Richardson 2026 Home, distributed monolith](sources.md#richardson-2026-home-distributed-monolith)
[^problem]: [Richardson 2026 Microservice Architecture, problem](sources.md#richardson-2026-microservice-architecture-problem)
[^solution]: [Richardson 2026 Microservice Architecture, solution](sources.md#richardson-2026-microservice-architecture-solution)
[^context]: [Richardson 2026 Microservice Architecture, context](sources.md#richardson-2026-microservice-architecture-context)
[^team-autonomy]: [Richardson 2026 Microservice Architecture, team autonomy](sources.md#richardson-2026-microservice-architecture-team-autonomy)
[^segregate-by-characteristics]: [Richardson 2026 Microservice Architecture, segregate by characteristics](sources.md#richardson-2026-microservice-architecture-segregate-by-characteristics)
[^own-pipeline]: [Richardson 2026 Microservice Architecture, own pipeline](sources.md#richardson-2026-microservice-architecture-own-pipeline)
[^eventually-consistent-transactions]: [Richardson 2026 Microservice Architecture, eventually consistent transactions](sources.md#richardson-2026-microservice-architecture-eventually-consistent-transactions)
[^lockstep-changes]: [Richardson 2026 Microservice Architecture, lockstep changes](sources.md#richardson-2026-microservice-architecture-lockstep-changes)
[^runtime-coupling]: [Richardson 2026 Microservice Architecture, runtime coupling](sources.md#richardson-2026-microservice-architecture-runtime-coupling)
[^asynchronous-messaging]: [Richardson 2026 Microservice Architecture, asynchronous messaging](sources.md#richardson-2026-microservice-architecture-asynchronous-messaging)
[^service-oriented]: [Richardson 2026 Microservice Architecture, service-oriented](sources.md#richardson-2026-microservice-architecture-service-oriented)
[^monolith-solution]: [Richardson 2026 Monolithic Architecture, monolith solution](sources.md#richardson-2026-monolithic-architecture-monolith-solution)
[^drawbacks-grow]: [Richardson 2026 Monolithic Architecture, drawbacks grow](sources.md#richardson-2026-monolithic-architecture-drawbacks-grow)
[^private-data]: [Richardson 2026 Database per service, private data](sources.md#richardson-2026-database-per-service-private-data)
[^grants]: [Richardson 2026 Database per service, grants](sources.md#richardson-2026-database-per-service-grants)
[^no-server-per-service]: [Richardson 2026 Database per service, no server per service](sources.md#richardson-2026-database-per-service-no-server-per-service)
[^business-capabilities]: [Richardson 2026 Decompose, business capabilities](sources.md#richardson-2026-decompose-business-capabilities)
[^strangler]: [Richardson 2026 Strangler application, strangler](sources.md#richardson-2026-strangler-application-strangler)
[^contract-test]: [Richardson 2026 Contract Test, contract test](sources.md#richardson-2026-contract-test-contract-test)
[^combining-services]: [Vogels 2023, combining services](sources.md#vogels-2023-combining-services)
