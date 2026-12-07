# Sources: Hexagonal

One entry per quote, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Cockburn 2005, ports` is `[Cockburn 2005, ports](sources.md#cockburn-2005-ports)`. Two quotes from one source are two entries.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*.

## Notes

The 2005 article is quoted from its live copy on Cockburn's site, which carries the 2005 report header (HaT Technical Report 2005.02, v 0.9); the wiki pages are Cockburn's own entries on Ward Cunningham's wiki; the 2020 interview holds his account of the history, with his 2005 RSS items quoted in it. The interview is hosted on Garrido de Paz's site, but its answers are Cockburn's own words, so it ranks as the original author.

## Entries

### Cockburn 2005, intent

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=Allow%20an%20application%20to,run%2Dtime%20devices%20and%20databases
- **Quote**: "Allow an application to equally be driven by users, programs, automated test or batch scripts, and to be developed and tested in isolation from its eventual run-time devices and databases." (Intent)
- **Status**: verified

### Cockburn 2005, ignorance

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=The%20application%20has%20a,side%20of%20the%20adapters
- **Quote**: "The application has a semantically sound interaction with the adapters on all sides of it, without actually knowing the nature of the things on the other side of the adapters." (Intent, second paragraph)
- **Status**: verified

### Cockburn 2005, logic leak

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=One%20of%20the%20great,the%20user%20interface%20code
- **Quote**: "One of the great bugaboos of software applications over the years has been infiltration of business logic into the user interface code." (Motivation, first paragraph)
- **Status**: verified

### Cockburn 2005, new layer

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=The%20attempted%20solution%2C%20repeated,into%20the%20new%20layer
- **Quote**: "The attempted solution, repeated in many organizations, is to create a new layer in the architecture, with the promise that this time, really and truly, no business logic will be put into the new layer." (Motivation, second paragraph)
- **Status**: verified

### Cockburn 2005, database tie

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=When%20the%20database%20server,presence%20of%20the%20database
- **Quote**: "When the database server goes down or undergoes significant rework or replacement, the programmers can't work because their work is tied to the presence of the database." (Motivation, fourth paragraph)
- **Status**: verified

### Cockburn 2005, rule

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=The%20rule%20to%20obey,into%20the%20outside%20part
- **Quote**: "The rule to obey is that code pertaining to the inside part should not leak into the outside part." (Nature of the Solution, first paragraph)
- **Status**: verified

### Cockburn 2005, ports

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=A%20port%20identifies%20a%20purposeful%20conversation
- **Quote**: "A port identifies a purposeful conversation." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, adapters

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=There%20will%20typically%20be,plug%20into%20that%20port
- **Quote**: "There will typically be multiple adapters for any one port, for various technologies that may plug into that port." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, mock database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=Additional%20adapters%20for%20the,real%20database%20at%20all
- **Quote**: "Additional adapters for the same port thus include an SQL adapter, a flat file adapter, and most importantly, an adapter to a "mock" database, one that sits in memory and doesn't depend on the presence of the real database at all." (Nature of the Solution, the database-side paragraph)
- **Status**: verified

### Cockburn 2005, layer drawings

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=First%20and%20worst%2C%20people,the%20problems%20mentioned%20above
- **Quote**: "First and worst, people tend not to take the "lines" in the layered drawing seriously. They let the application logic leak across the layer boundaries, causing the problems mentioned above." (Nature of the Solution, the paragraph on layered drawings)
- **Status**: verified

### Cockburn 2005, number six

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=The%20hexagon%20is%20not,a%20one%2Ddimensional%20layered%20drawing
- **Quote**: "The hexagon is not a hexagon because the number six is important, but rather to allow the people doing the drawing to have room to insert ports and adapters as they need, not being constrained by a one-dimensional layered drawing." (Nature of the Solution)
- **Status**: verified

### Cockburn 2005, asymmetry

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=In%20the%20Application%20Notes,perspective%20of%20the%20application
- **Quote**: "In the Application Notes, the left-right asymmetry will be brought up again. However, the primary purpose of this pattern is to focus on the inside-outside asymmetry, pretending briefly that all external items are identical from the perspective of the application." (Nature of the Solution, the paragraph before Structure)
- **Status**: verified

### Cockburn 2005, development order

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=This%20drawing%20is%20intended,used%20during%20system%20development
- **Quote**: "This drawing is intended to show how multiple adapters fit in the top and bottom layers, and the sequence in which the various adapters are used during system development." (Structure, the paragraph under Figure 3)
- **Status**: verified

### Cockburn 2005, test harness first

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=With%20a%20FIT%20test,for%20the%20real%20database
- **Quote**: "With a FIT test harness driving the application and using the mock (in-memory) database substituting for the real database;" (Structure, Figure 3, step 1 of the development order)
- **Status**: verified

### Cockburn 2005, GUI added

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=Adding%20a%20GUI%20to%20the%20application%2C%20still%20running%20off%20the%20mock%20database
- **Quote**: "Adding a GUI to the application, still running off the mock database;" (Structure, Figure 3, step 2 of the development order)
- **Status**: verified

### Cockburn 2005, real database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=In%20integration%20testing%2C%20with,database%20containing%20test%20data
- **Quote**: "In integration testing, with automated test scripts (e.g., from Cruise Control) driving the application against a real database containing test data;" (Structure, Figure 3, step 3 of the development order)
- **Status**: verified

### Cockburn 2005, live database

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=In%20real%20use%2C%20with,access%20a%20live%20database
- **Quote**: "In real use, with a person using the application to access a live database." (Structure, Figure 3, step 4 of the development order)
- **Status**: verified

### Cockburn 2005, driving and driven

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=In%20implementation%2C%20ports%20and,adapters%20and%20driven%20adapters
- **Quote**: "In implementation, ports and adapters show up in two flavors, which I'll call primary and secondary, for soon-to-be-obvious reasons. They could be also called driving adapters and driven adapters." (Application Notes, The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, actors

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=A%20primary%20actor%20is%20an,or%20to%20merely%20notify
- **Quote**: "A primary actor is an actor that drives the application (takes it out of quiescent state to perform one of its advertised functions). A secondary actor is one that the application drives, either to get answers from or to merely notify." (Application Notes, The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, isolated mode

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=The%20ultimate%20benefit%20of,a%20fully%20isolated%20mode
- **Quote**: "The ultimate benefit of a ports and adapters implementation is the ability to run the application in a fully isolated mode." (Application Notes, end of The Left-Right Asymmetry)
- **Status**: verified

### Cockburn 2005, how many ports

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=What%20exactly%20a%20port,a%20matter%20of%20taste
- **Quote**: "What exactly a port is and isn't is largely a matter of taste." (Application Notes, How Many Ports?)
- **Status**: verified

### Cockburn 2005, wrong number

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=It%20doesn%27t%20appear%20that,a%20matter%20of%20intuition
- **Quote**: "It doesn't appear that there is any particular damage in choosing the "wrong" number of ports, so that remains a matter of intuition." (Application Notes, How Many Ports?, last paragraph)
- **Status**: verified

### Cockburn 2005, by purpose

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=Their%20shift%20in%20design,all%20sides%29%20by%20adapters
- **Quote**: "Their shift in design was to architect the system's interfaces by purpose rather than by technology, and to have the technologies be substitutable (on all sides) by adapters." (Known Uses, the weather system)
- **Status**: verified

### Cockburn 2005, MVC

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=Each%20of%20these%20implements,not%20the%20secondary%20ports
- **Quote**: "Each of these implements the idea of ports-and-adapters on the primary ports, not the secondary ports." (Related Patterns, Model-View-Controller)
- **Status**: verified

### Cockburn 2005, dependency inversion

- **Author**: Alistair Cockburn
- **Title**: Hexagonal (Ports & Adapters) Architecture
- **Year**: 2005
- **Link**: https://alistair.cockburn.us/hexagonal-architecture#:~:text=These%20show%20how%20to%20create%20swappable%20secondary%20actor%20adapters
- **Quote**: "These show how to create swappable secondary actor adapters." (Related Patterns, Dependency Inversion (Dependency Injection) and SPRING)
- **Status**: verified

### Cockburn 2004 wiki, layered reply

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture#:~:text=This%20is%20my%20response%20to%20the%20standard%20discussions%20on%20layered%20architecture
- **Quote**: "This is my response to the standard discussions on layered architecture." (Cockburn's opening entry, first paragraph after the update note)
- **Status**: verified

### Cockburn 2004 wiki, special case

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture#:~:text=I%20view%20the%20standard,and%20more%20applicable%20model
- **Quote**: "I view the standard layered model as a special case of a more generic and more applicable model." (Cockburn's opening entry, second paragraph)
- **Status**: verified

### Cockburn 2004 wiki, inner hexagon

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture#:~:text=Inside%20the%20inner%20hexagon,like%20not%20to%20layer
- **Quote**: "Inside the inner hexagon are the application objects and domain objects, which some people like to layer and some people like not to layer." (Cockburn's opening entry, the concentric hexagons paragraph)
- **Status**: verified

### Cockburn 2004 wiki, symmetry

- **Author**: Alistair Cockburn
- **Title**: Hexagonal Architecture (Ward Cunningham's wiki)
- **Year**: 2004
- **Link**: http://wiki.c2.com/?HexagonalArchitecture#:~:text=Mark%2C%20How%20about%20I,is%20otherwise%20not%20obvious
- **Quote**: "Mark, How about I choose to disagree with you? - those asymmetries you name are not significant, and the purpose of the hex model is to get people to see a symmetry that is otherwise not obvious." (Cockburn's reply to Mark Collins-Cope)
- **Status**: verified

### Cockburn 2005 wiki, two technologies

- **Author**: Alistair Cockburn
- **Title**: Ports And Adapters Architecture (Ward Cunningham's wiki)
- **Year**: 2005
- **Link**: http://wiki.c2.com/?PortsAndAdaptersArchitecture#:~:text=we%20wanted%20to%20test,technology%20to%20the%20API
- **Quote**: "we wanted to test that there really were multiple external technologies on the other side of each port, such that it was worth having an adapter present to adjust the external technology to the API." (Cockburn's entry, the weather system example)
- **Status**: verified

### Cockburn 2005 wiki, rename

- **Author**: Alistair Cockburn
- **Title**: Ports And Adapters Architecture (Ward Cunningham's wiki)
- **Year**: 2005
- **Link**: http://wiki.c2.com/?PortsAndAdaptersArchitecture#:~:text=I%20finally%20had%20this,two%20hexagons%20are%20%27adapters
- **Quote**: "I finally had this 'aha!' moment (June 2005) in which I saw that the facets of the hexagon are 'ports' (well, this is the part I sort of knew) and the objects between the two hexagons are 'adapters'" (Cockburn's entry, second paragraph)
- **Status**: verified

### Cockburn 2020, first drawing

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=I%20first%20drew%20this,a%20friend%20around%201998
- **Quote**: "I first drew this picture with the hexagon in 1994 (found my course notes with it!), next drew it on the board of a friend around 1998." (Question #1, answer b)
- **Status**: verified

### Cockburn 2020, named in 1998

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=Back%20in%201998%20I,of%20the%20hexagon%20mean
- **Quote**: "Back in 1998 I named the Hexagonal architecture pattern, and some people have used it, but it wasn't until 2005 that I understood what the sides of the hexagon mean." (Question #2, answer f, his RSS item of 2005-09-05)
- **Status**: verified

### Cockburn 2020, clearer name

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=Hence%2C%20%E2%80%9CPorts%20and%20Adapters,for%20the%20architectural%20pattern
- **Quote**: "Hence, “Ports and Adapters” to make a clearer name for the architectural pattern." (Question #1, answer b)
- **Status**: verified

### Cockburn 2020, catchier

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=However%2C%20%E2%80%9Chexagonal%20architecture%E2%80%9D%20is,name%29%2C%20so%20%23HexagonalArchitecture%20stuck
- **Quote**: "However, “hexagonal architecture” is catchier, the hexagon shape is memorable, and they had already been in use for a while by that time (I published it first without the “ports and adapters” name), so #HexagonalArchitecture stuck" (Question #1, answer c)
- **Status**: verified

### Cockburn 2020, misreading

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=the%20main%20error%20is,to%20allow%20technology%20substitutions
- **Quote**: "the main error is usually using only one technology per port, or port per technology, when the whole point of a port is to allow technology substitutions" (Question #4, answer)
- **Status**: verified

### Cockburn 2020, DDD

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=Even%20later%2C%20maybel%202012,out%20of%20their%20way
- **Quote**: "Even later, maybel 2012 or so, the Domain Driven Design people picked it up, as I imagine it, to put a wall around the domain model and get the technology out of their way." (Question #4, answer)
- **Status**: verified

### Cockburn 2020, driver and driven differ

- **Author**: Alistair Cockburn, interviewed by Juan Manuel Garrido de Paz
- **Title**: Interview with Alistair Cockburn
- **Year**: 2020
- **Link**: https://jmgarridopaz.github.io/content/interviewalistair.html#:~:text=I%20was%20actually%20shocked,couldn%E2%80%99t%20be%20the%20same
- **Quote**: "I was actually shocked, when I went to implement it one time for myself, that the driver and the driven adapters couldn’t be the same." (Question #5, answer a)
- **Status**: verified

### Martin 2012, layers

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html#:~:text=Though%20these%20architectures%20all,the%20software%20into%20layers
- **Quote**: "Though these architectures all vary somewhat in their details, they are very similar. They all have the same objective, which is the separation of concerns. They all achieve this separation by dividing the software into layers." (introduction, after the list that opens with Hexagonal Architecture)
- **Status**: verified

### Martin 2012, dependency rule

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html#:~:text=This%20rule%20says%20that%20source%20code%20dependencies%20can%20only%20point%20inwards
- **Quote**: "This rule says that source code dependencies can only point inwards." (The Dependency Rule)
- **Status**: verified

### Martin 2012, output port

- **Author**: Robert C. Martin
- **Title**: The Clean Architecture
- **Year**: 2012
- **Link**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html#:~:text=So%20we%20have%20the,outer%20circle%20implement%20it
- **Quote**: "So we have the use case call an interface (Shown here as Use Case Output Port) in the inner circle, and have the presenter in the outer circle implement it." (Crossing boundaries)
- **Status**: verified

### Palermo 2008, named pattern

- **Author**: Jeffrey Palermo
- **Title**: The Onion Architecture : part 1
- **Year**: 2008
- **Link**: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/#:~:text=Honestly%2C%20it%E2%80%99s%20not%20completely,a%20named%2C%20architectural%20pattern
- **Quote**: "Honestly, it’s not completely new, but I’m proposing it as a named, architectural pattern." (third paragraph)
- **Status**: verified

### Palermo 2008, shared premise

- **Author**: Jeffrey Palermo
- **Title**: The Onion Architecture : part 1
- **Year**: 2008
- **Link**: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/#:~:text=Hexagonal%20architecture%20and%20Onion,not%20become%20tightly%20coupled
- **Quote**: "Hexagonal architecture and Onion Architecture share the following premise: Externalize infrastructure and write adapter code so that the infrastructure does not become tightly coupled." (second to last paragraph)
- **Status**: verified

### AWS 2024, proposed

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html#:~:text=The%20hexagonal%20architecture%20pattern%2C%20which,Alistair%20Cockburn%20in%202005
- **Quote**: "The hexagonal architecture pattern, which is also known as the ports and adapters pattern, was proposed by Dr. Alistair Cockburn in 2005." (Intent)
- **Status**: verified

### AWS 2024, applicability

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html#:~:text=Your%20UI%20and%20database,don%27t%20affect%20application%20logic
- **Quote**: "Your UI and database components require periodical technology refreshes that don't affect application logic." (Applicability)
- **Status**: verified

### AWS 2024, adapter justified

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html#:~:text=The%20additional%20adapter%20code,to%20change%20over%20time
- **Quote**: "The additional adapter code that makes the architecture pluggable is justified only if the application component requires several input sources and output destinations to write to, or when the inputs and output data store has to change over time." (Issues and considerations, Maintenance overhead)
- **Status**: verified

### AWS 2024, maintenance overhead

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html#:~:text=Otherwise%2C%20the%20adapter%20becomes,which%20introduces%20maintenance%20overhead
- **Quote**: "Otherwise, the adapter becomes another additional layer to maintain, which introduces maintenance overhead." (Issues and considerations, Maintenance overhead)
- **Status**: verified

### AWS 2024, latency

- **Author**: Amazon Web Services
- **Title**: Hexagonal architecture pattern (AWS Prescriptive Guidance, Cloud design patterns)
- **Year**: 2024
- **Link**: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html#:~:text=Using%20ports%20and%20adapters%20adds%20another%20layer%2C%20which%20might%20result%20in%20latency
- **Quote**: "Using ports and adapters adds another layer, which might result in latency." (Issues and considerations, Latency issues)
- **Status**: verified

### ArchUnit 2026, also known as

- **Author**: TNG Technology Consulting
- **Title**: ArchUnit User Guide (version 1.5.1)
- **Year**: 2026
- **Link**: https://www.archunit.org/userguide/html/000_Index.html#:~:text=In%20an%20%22Onion%20Architecture,adapter%20packages%20as%20follows
- **Quote**: "In an "Onion Architecture" (also known as "Hexagonal Architecture" or "Ports and Adapters"), we can define domain packages and adapter packages as follows." (8.1.2. Onion Architecture)
- **Status**: verified

### ArchUnit 2026, onion check

- **Author**: TNG Technology Consulting
- **Title**: ArchUnit User Guide (version 1.5.1)
- **Year**: 2026
- **Link**: https://www.archunit.org/userguide/html/000_Index.html#:~:text=No%20adapter%20may%20depend,on%20any%20adapter%20package
- **Quote**: "No adapter may depend on another adapter. Adapters can use both the items of the domain as well as the application packages. Vice versa, neither the domain nor the application packages must contain dependencies on any adapter package." (8.1.2. Onion Architecture)
- **Status**: verified

### dependency-cruiser 2026, forbidden

- **Author**: Sander Verweij
- **Title**: Dependency cruiser rules - reference
- **Year**: 2026
- **Link**: https://github.com/sverweij/dependency-cruiser/blob/main/doc/rules-reference.md#:~:text=A%20list%20of%20rules%20that%20describe%20dependencies%20that%20are%20not%20allowed
- **Quote**: "A list of rules that describe dependencies that are not allowed." (The structure of a dependency cruiser configuration, forbidden)
- **Status**: verified

### eslint-plugin-boundaries 2026, policies

- **Author**: Javier Brea
- **Title**: eslint-plugin-boundaries README
- **Year**: 2026
- **Link**: https://github.com/javierbrea/eslint-plugin-boundaries#:~:text=Classify%20your%20files%2C%20write,a%20boundary%20is%20crossed
- **Quote**: "Classify your files, write policies for who may depend on whom, and get an ESLint error the moment a boundary is crossed." (introduction, under JS Boundaries)
- **Status**: verified

## Disagreements

- **Is hexagonal a layered architecture?** [Cockburn 2005, number six](#cockburn-2005-number-six) holds the drawing exists to escape "a one-dimensional layered drawing", and [Cockburn 2004 wiki, special case](#cockburn-2004-wiki-special-case) treats the layered model as a special case of "a more generic and more applicable model"; [Martin 2012, layers](#martin-2012-layers) holds that hexagonal, like the others it lists, achieves its separation "by dividing the software into layers", and [AWS 2024, latency](#aws-2024-latency) calls ports and adapters "another layer".
- **Are Onion and Hexagonal one pattern?** [ArchUnit 2026, also known as](#archunit-2026-also-known-as) treats "Hexagonal Architecture" and "Ports and Adapters" as other names for Onion Architecture; the original authors each name their own pattern, Cockburn in [Cockburn 2020, named in 1998](#cockburn-2020-named-in-1998) and Palermo in [Palermo 2008, named pattern](#palermo-2008-named-pattern), adding in [Palermo 2008, shared premise](#palermo-2008-shared-premise) that the two share a premise; [Martin 2012, layers](#martin-2012-layers) lists them separately and holds that "they are very similar".
- **Are driving and driven sides alike?** [Cockburn 2004 wiki, symmetry](#cockburn-2004-wiki-symmetry) holds the asymmetries "are not significant" and [Cockburn 2005, asymmetry](#cockburn-2005-asymmetry) sets the left-right distinction aside; [Cockburn 2020, driver and driven differ](#cockburn-2020-driver-and-driven-differ) reports that driver and driven adapters "couldn't be the same", and [Cockburn 2005, driving and driven](#cockburn-2005-driving-and-driven) already splits them in implementation.
