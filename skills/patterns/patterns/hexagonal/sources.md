# Sources: Hexagonal

One entry per source, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Cockburn 2005, ports` is `[Cockburn 2005, ports](sources.md#cockburn-2005-ports)`. Two quotes from one source are two entries. The 2005 article is quoted from its live copy on Cockburn's site, which carries the 2005 report header (HaT Technical Report 2005.02, v 0.9); the wiki pages are Cockburn's own entries on Ward Cunningham's wiki; the 2020 interview holds his account of the history, with his 2005 RSS items quoted in it. The interview is hosted on Garrido de Paz's site, but its answers are Cockburn's own words, so it ranks as the original author.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*.

## Entries

### Cockburn 2005, intent

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "Allow an application to equally be driven by users, programs, automated test or batch scripts, and to be developed and tested in isolation from its eventual run-time devices and databases." (Intent)
- **Status**: verified

### Cockburn 2005, ignorance

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "The application has a semantically sound interaction with the adapters on all sides of it, without actually knowing the nature of the things on the other side of the adapters." (Intent, second paragraph)
- **Status**: verified

### Cockburn 2005, logic leak

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "One of the great bugaboos of software applications over the years has been infiltration of business logic into the user interface code." (Motivation, first paragraph)
- **Status**: verified

### Cockburn 2005, new layer

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "The attempted solution, repeated in many organizations, is to create a new layer in the architecture, with the promise that this time, really and truly, no business logic will be put into the new layer." (Motivation, second paragraph)
- **Status**: verified

### Cockburn 2005, database tie

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "When the database server goes down or undergoes significant rework or replacement, the programmers can't work because their work is tied to the presence of the database." (Motivation, fourth paragraph)
- **Status**: verified

### Cockburn 2005, rule

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "The rule to obey is that code pertaining to the inside part should not leak into the outside part." (Nature of the Solution, first paragraph)
- **Status**: verified

### Cockburn 2005, ports

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "A port identifies a purposeful conversation." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, adapters

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "There will typically be multiple adapters for any one port, for various technologies that may plug into that port." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, mock database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "Additional adapters for the same port thus include an SQL adapter, a flat file adapter, and most importantly, an adapter to a "mock" database, one that sits in memory and doesn't depend on the presence of the real database at all." (Nature of the Solution, the database-side paragraph)
- **Status**: verified

### Cockburn 2005, layer drawings

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "First and worst, people tend not to take the "lines" in the layered drawing seriously. They let the application logic leak across the layer boundaries, causing the problems mentioned above." (Nature of the Solution, the paragraph on layered drawings)
- **Status**: verified

### Cockburn 2005, number six

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "The hexagon is not a hexagon because the number six is important, but rather to allow the people doing the drawing to have room to insert ports and adapters as they need, not being constrained by a one-dimensional layered drawing." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, asymmetry

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "In the Application Notes, the left-right asymmetry will be brought up again. However, the primary purpose of this pattern is to focus on the inside-outside asymmetry, pretending briefly that all external items are identical from the perspective of the application." (Nature of the Solution, the paragraph before Structure)
- **Status**: verified

### Cockburn 2005, development order

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "This drawing is intended to show how multiple adapters fit in the top and bottom layers, and the sequence in which the various adapters are used during system development." (Structure, the paragraph under Figure 3)
- **Status**: verified

### Cockburn 2005, test harness first

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "With a FIT test harness driving the application and using the mock (in-memory) database substituting for the real database;" (Structure, Figure 3, step 1 of the development order)
- **Status**: verified

### Cockburn 2005, GUI added

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "Adding a GUI to the application, still running off the mock database;" (Structure, Figure 3, step 2 of the development order)
- **Status**: verified

### Cockburn 2005, real database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "In integration testing, with automated test scripts (e.g., from Cruise Control) driving the application against a real database containing test data;" (Structure, Figure 3, step 3 of the development order)
- **Status**: verified

### Cockburn 2005, live database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "In real use, with a person using the application to access a live database." (Structure, Figure 3, step 4 of the development order)
- **Status**: verified

### Cockburn 2005, driving and driven

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "In implementation, ports and adapters show up in two flavors, which I'll call primary and secondary, for soon-to-be-obvious reasons. They could be also called driving adapters and driven adapters." (Application Notes, The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, actors

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "A primary actor is an actor that drives the application (takes it out of quiescent state to perform one of its advertised functions). A secondary actor is one that the application drives, either to get answers from or to merely notify." (Application Notes, The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, isolated mode

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "The ultimate benefit of a ports and adapters implementation is the ability to run the application in a fully isolated mode." (Application Notes, end of The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, how many ports

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "What exactly a port is and isn't is largely a matter of taste." (Application Notes, How Many Ports?)
- **Status**: verified

### Cockburn 2005, wrong number

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "It doesn't appear that there is any particular damage in choosing the "wrong" number of ports, so that remains a matter of intuition." (Application Notes, How Many Ports?, last paragraph)
- **Status**: verified

### Cockburn 2005, by purpose

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "Their shift in design was to architect the system's interfaces by purpose rather than by technology, and to have the technologies be substitutable (on all sides) by adapters." (Known Uses, the weather system)
- **Status**: verified

### Cockburn 2005, MVC

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "Each of these implements the idea of ports-and-adapters on the primary ports, not the secondary ports." (Related Patterns, Model-View-Controller)
- **Status**: verified

### Cockburn 2005, dependency inversion

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture
- **Quote**: "These show how to create swappable secondary actor adapters." (Related Patterns, Dependency Inversion (Dependency Injection) and SPRING)
- **Status**: verified

### Cockburn 2004 wiki, layered reply

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture
- **Quote**: "This is my response to the standard discussions on layered architecture." (Cockburn's opening entry, first paragraph after the update note)
- **Status**: verified

### Cockburn 2004 wiki, special case

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture
- **Quote**: "I view the standard layered model as a special case of a more generic and more applicable model." (Cockburn's opening entry, second paragraph)
- **Status**: verified

### Cockburn 2004 wiki, inner hexagon

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture
- **Quote**: "Inside the inner hexagon are the application objects and domain objects, which some people like to layer and some people like not to layer." (Cockburn's opening entry, the concentric hexagons paragraph)
- **Status**: verified

### Cockburn 2004 wiki, symmetry

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture
- **Quote**: "Mark, How about I choose to disagree with you? - those asymmetries you name are not significant, and the purpose of the hex model is to get people to see a symmetry that is otherwise not obvious." (Cockburn's reply to Mark Collins-Cope)
- **Status**: verified

### Cockburn 2005 wiki, two technologies

- **Author**: Alistair Cockburn
- **Title**: Ports And Adapters Architecture (Ward Cunningham's wiki)
- **Year**: 2005
- **Link**: http://wiki.c2.com/?PortsAndAdaptersArchitecture
- **Quote**: "we wanted to test that there really were multiple external technologies on the other side of each port, such that it was worth having an adapter present to adjust the external technology to the API." (Cockburn's entry, the weather system example)
- **Status**: verified

### Cockburn 2005 wiki, rename

- **Author**: Alistair Cockburn
- **Title**: Ports And Adapters Architecture (Ward Cunningham's wiki)
- **Year**: 2005
- **Link**: http://wiki.c2.com/?PortsAndAdaptersArchitecture
- **Quote**: "I finally had this 'aha!' moment (June 2005) in which I saw that the facets of the hexagon are 'ports' (well, this is the part I sort of knew) and the objects between the two hexagons are 'adapters'" (Cockburn's entry, second paragraph)
- **Status**: verified

### Cockburn 2020, first drawing

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "I first drew this picture with the hexagon in 1994 (found my course notes with it!), next drew it on the board of a friend around 1998." (Question #1, answer b)
- **Status**: verified

### Cockburn 2020, named in 1998

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "Back in 1998 I named the Hexagonal architecture pattern, and some people have used it, but it wasn't until 2005 that I understood what the sides of the hexagon mean." (Question #2, answer f, his RSS item of 2005-09-05)
- **Status**: verified

### Cockburn 2020, clearer name

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "Hence, “Ports and Adapters” to make a clearer name for the architectural pattern." (Question #1, answer b)
- **Status**: verified

### Cockburn 2020, catchier

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "However, “hexagonal architecture” is catchier, the hexagon shape is memorable, and they had already been in use for a while by that time (I published it first without the “ports and adapters” name), so #HexagonalArchitecture stuck" (Question #1, answer c)
- **Status**: verified

### Cockburn 2020, misreading

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "the main error is usually using only one technology per port, or port per technology, when the whole point of a port is to allow technology substitutions" (Question #4, answer)
- **Status**: verified

### Cockburn 2020, DDD

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "Even later, maybel 2012 or so, the Domain Driven Design people picked it up, as I imagine it, to put a wall around the domain model and get the technology out of their way." (Question #4, answer)
- **Status**: verified

### Cockburn 2020, driver and driven differ

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html
- **Quote**: "I was actually shocked, when I went to implement it one time for myself, that the driver and the driven adapters couldn’t be the same." (Question #5, answer a)
- **Status**: verified

### Martin 2012, layers

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
- **Quote**: "Though these architectures all vary somewhat in their details, they are very similar. They all have the same objective, which is the separation of concerns. They all achieve this separation by dividing the software into layers." (introduction, after the list that opens with Hexagonal Architecture)
- **Status**: verified

### Martin 2012, dependency rule

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
- **Quote**: "This rule says that source code dependencies can only point inwards." (The Dependency Rule)
- **Status**: verified

### Martin 2012, output port

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
- **Quote**: "So we have the use case call an interface (Shown here as Use Case Output Port) in the inner circle, and have the presenter in the outer circle implement it." (Crossing boundaries)
- **Status**: verified

### Palermo 2008, named pattern

- **Author**: Jeffrey Palermo
- **Title**: The Onion Architecture : part 1
- **Year**: 2008
- **Link**: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/
- **Quote**: "Honestly, it’s not completely new, but I’m proposing it as a named, architectural pattern." (third paragraph)
- **Status**: verified

### Palermo 2008, shared premise

- **Author**: Jeffrey Palermo
- **Title**: The Onion Architecture : part 1
- **Year**: 2008
- **Link**: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/
- **Quote**: "Hexagonal architecture and Onion Architecture share the following premise: Externalize infrastructure and write adapter code so that the infrastructure does not become tightly coupled." (second to last paragraph)
- **Status**: verified

### AWS 2024, proposed

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html
- **Quote**: "The hexagonal architecture pattern, which is also known as the ports and adapters pattern, was proposed by Dr. Alistair Cockburn in 2005." (Intent)
- **Status**: verified

### AWS 2024, applicability

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html
- **Quote**: "Your UI and database components require periodical technology refreshes that don't affect application logic." (Applicability)
- **Status**: verified

### AWS 2024, adapter justified

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html
- **Quote**: "The additional adapter code that makes the architecture pluggable is justified only if the application component requires several input sources and output destinations to write to, or when the inputs and output data store has to change over time." (Issues and considerations, Maintenance overhead)
- **Status**: verified

### AWS 2024, maintenance overhead

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html
- **Quote**: "Otherwise, the adapter becomes another additional layer to maintain, which introduces maintenance overhead." (Issues and considerations, Maintenance overhead)
- **Status**: verified

### AWS 2024, latency

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html
- **Quote**: "Using ports and adapters adds another layer, which might result in latency." (Issues and considerations, Latency issues)
- **Status**: verified

### ArchUnit 2026, also known as

- **Author**: TNG Technology Consulting
- **Title**: ArchUnit User Guide (version 1.5.1)
- **Year**: 2026
- **Link**: https://www.archunit.org/userguide/html/000_Index.html
- **Quote**: "In an "Onion Architecture" (also known as "Hexagonal Architecture" or "Ports and Adapters"), we can define domain packages and adapter packages as follows." (8.1.2. Onion Architecture)
- **Status**: verified

### ArchUnit 2026, onion check

- **Author**: TNG Technology Consulting
- **Title**: ArchUnit User Guide (version 1.5.1)
- **Year**: 2026
- **Link**: https://www.archunit.org/userguide/html/000_Index.html
- **Quote**: "No adapter may depend on another adapter. Adapters can use both the items of the domain as well as the application packages. Vice versa, neither the domain nor the application packages must contain dependencies on any adapter package." (8.1.2. Onion Architecture)
- **Status**: verified

### dependency-cruiser 2026, forbidden

- **Author**: Sander Verweij
- **Title**: Dependency cruiser rules - reference
- **Year**: 2026
- **Link**: https://github.com/sverweij/dependency-cruiser/blob/main/doc/rules-reference.md
- **Quote**: "A list of rules that describe dependencies that are not allowed." (The structure of a dependency cruiser configuration, forbidden)
- **Status**: verified

### eslint-plugin-boundaries 2026, policies

- **Author**: Javier Brea
- **Title**: eslint-plugin-boundaries README
- **Year**: 2026
- **Link**: https://github.com/javierbrea/eslint-plugin-boundaries
- **Quote**: "Classify your files, write policies for who may depend on whom, and get an ESLint error the moment a boundary is crossed." (introduction, under JS Boundaries)
- **Status**: verified

## Disagreements

- **Is hexagonal a layered architecture?** [Cockburn 2005, number six](#cockburn-2005-number-six) holds the drawing exists to escape "a one-dimensional layered drawing", and [Cockburn 2004 wiki, special case](#cockburn-2004-wiki-special-case) treats the layered model as a special case of "a more generic and more applicable model"; [Martin 2012, layers](#martin-2012-layers) holds that hexagonal, like the others it lists, achieves its separation "by dividing the software into layers", and [AWS 2024, latency](#aws-2024-latency) calls ports and adapters "another layer".
- **Are Onion and Hexagonal one pattern?** [ArchUnit 2026, also known as](#archunit-2026-also-known-as) treats "Hexagonal Architecture" and "Ports and Adapters" as other names for Onion Architecture; the original authors each name their own pattern, Cockburn in [Cockburn 2020, named in 1998](#cockburn-2020-named-in-1998) and Palermo in [Palermo 2008, named pattern](#palermo-2008-named-pattern), adding in [Palermo 2008, shared premise](#palermo-2008-shared-premise) that the two share a premise; [Martin 2012, layers](#martin-2012-layers) lists them separately and holds that "they are very similar".
- **Are driving and driven sides alike?** [Cockburn 2004 wiki, symmetry](#cockburn-2004-wiki-symmetry) holds the asymmetries "are not significant" and [Cockburn 2005, asymmetry](#cockburn-2005-asymmetry) sets the left-right distinction aside; [Cockburn 2020, driver and driven differ](#cockburn-2020-driver-and-driven-differ) reports that driver and driven adapters "couldn't be the same", and [Cockburn 2005, driving and driven](#cockburn-2005-driving-and-driven) already splits them in implementation.
