# Sources: CQRS

One entry per quote, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Fowler 2011, specific portions` is `[Fowler 2011, specific portions](sources.md#fowler-2011-specific-portions)`. Two quotes from one source are two entries.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*.

## Notes

Two of Young's 2010 texts and two of Dahan's 2011 pages each carry a few words of their title in the entry name: `Young 2010 Documents` and `Young 2010 Task Based UIs`, `Dahan 2011 Clarified` (his replies in the comments of Clarified CQRS) and `Dahan 2011 Avoid`. Every page was read live on 2026-12-04.

Young, Fowler and Dahan rank as original authors: Young is the first person Fowler heard describe the pattern, and Young and Dahan publish on their own sites, Fowler on his bliki. Young's CQRS Documents is his own PDF, quoted with its printed page numbers, which match the PDF's. His 2010 post was on codebetter.com, which no longer serves it (HTTP 404), and the Wayback Machine refused automated reads (HTTP 429); its entries quote a copy in a GitHub gist by another person, made in 2019 from the codebetter URL, so they are `secondary`. Fowler links that post as the summary from Young he likes best. Dahan's entries dated 2010 and 2011 on the Clarified CQRS page are his own replies in its comments, each dated on the page. Meyer coined command query separation in a paywalled book; it is cited here through Fowler's Command Query Separation page only. Microsoft's Azure Architecture Center page and its patterns & practices CQRS Journey are vendor docs and rank below the original authors; the Azure page is dated 2025, and the Journey pages carry 2014, their last update.

## Entries

### Fowler 2011, first heard from Young

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=It%27s%20a%20pattern%20that%20I%20first%20heard%20described%20by%20Greg%20Young
- **Quote**: "CQRS stands for Command Query Responsibility Segregation. It's a pattern that I first heard described by Greg Young." (opening paragraph)
- **Status**: verified

### Fowler 2011, different model

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=At%20its%20heart%20is%20the%20notion,the%20model%20you%20use%20to%20read%20information
- **Quote**: "At its heart is the notion that you can use a different model to update information than the model you use to read information." (opening paragraph)
- **Status**: verified

### Fowler 2011, risky complexity

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=For%20some%20situations%2C%20this%20separation%20can%20be%20valuable,for%20most%20systems%20CQRS%20adds%20risky%20complexity
- **Quote**: "For some situations, this separation can be valuable, but beware that for most systems CQRS adds risky complexity." (opening paragraph)
- **Status**: verified

### Fowler 2011, split the conceptual model

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=The%20change%20that%20CQRS%20introduces%20is%20to%20split%20that%20conceptual%20model,following%20the%20vocabulary%20of%20CommandQuerySeparation
- **Quote**: "The change that CQRS introduces is to split that conceptual model into separate models for update and display, which it refers to as Command and Query respectively following the vocabulary of CommandQuerySeparation." (introduction)
- **Status**: verified

### Fowler 2011, complicated domains

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=The%20rationale%20is%20that%20for%20many%20problems,a%20more%20complex%20model%20that%20does%20neither%20well
- **Quote**: "The rationale is that for many problems, particularly in more complicated domains, having the same conceptual model for commands and queries leads to a more complex model that does neither well." (introduction)
- **Status**: verified

### Fowler 2011, shared or separate databases

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=The%20in%2Dmemory%20models%20may%20share%20the%20same%20database,into%20a%20real%2Dtime%20ReportingDatabase
- **Quote**: "The in-memory models may share the same database, in which case the database acts as the communication between the two models. However they may also use separate databases, effectively making the query-side's database into a real-time ReportingDatabase." (introduction)
- **Status**: verified

### Fowler 2011, same objects

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=The%20two%20models%20might%20not%20be%20separate%20object%20models,they%20are%20clearly%20separate%20models
- **Quote**: "The two models might not be separate object models, it could be that the same objects have different interfaces for their command side and their query side, rather like views in relational databases. But usually when I hear of CQRS, they are clearly separate models." (introduction)
- **Status**: verified

### Fowler 2011, task-based UI

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=As%20we%20move%20away%20from%20a%20single%20representation,we%20can%20easily%20move%20to%20a%20task%2Dbased%20UI
- **Quote**: "As we move away from a single representation that we interact with via CRUD, we can easily move to a task-based UI." (introduction, "CQRS naturally fits with some other architectural patterns")
- **Status**: verified

### Fowler 2011, event-based

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=CQRS%20fits%20well%20with%20event%2Dbased%20programming%20models,easily%20take%20advantage%20of%20Event%20Sourcing
- **Quote**: "CQRS fits well with event-based programming models. It's common to see CQRS system split into separate services communicating with Event Collaboration. This allows these services to easily take advantage of Event Sourcing." (introduction, "CQRS naturally fits with some other architectural patterns")
- **Status**: verified

### Fowler 2011, eventual consistency

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=Having%20separate%20models%20raises%20questions,the%20likelihood%20of%20using%20eventual%20consistency
- **Quote**: "Having separate models raises questions about how hard to keep those models consistent, which raises the likelihood of using eventual consistency." (introduction, "CQRS naturally fits with some other architectural patterns")
- **Status**: verified

### Fowler 2011, suited to complex domains

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=CQRS%20is%20suited%20to%20complex%20domains,also%20benefit%20from%20Domain%2DDriven%20Design
- **Quote**: "CQRS is suited to complex domains, the kind that also benefit from Domain-Driven Design." (introduction, "CQRS naturally fits with some other architectural patterns")
- **Status**: verified

### Fowler 2011, fit a CRUD mental model

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=Many%20systems%20do%20fit%20a%20CRUD%20mental%20model,unless%20the%20benefit%20is%20worth%20the%20jump
- **Quote**: "Many systems do fit a CRUD mental model, and so should be done in that style. CQRS is a significant mental leap for all concerned, so shouldn't be tackled unless the benefit is worth the jump." (When to use it)
- **Status**: verified

### Fowler 2011, majority not so good

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=While%20I%20have%20come%20across%20successful%20uses%20of%20CQRS,getting%20a%20software%20system%20into%20serious%20difficulties
- **Quote**: "While I have come across successful uses of CQRS, so far the majority of cases I've run into have not been so good, with CQRS seen as a significant force for getting a software system into serious difficulties." (When to use it)
- **Status**: verified

### Fowler 2011, specific portions

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=In%20particular%20CQRS%20should%20only%20be%20used%20on%20specific%20portions%20of%20a%20system,and%20not%20the%20system%20as%20a%20whole
- **Quote**: "In particular CQRS should only be used on specific portions of a system (a BoundedContext in DDD lingo) and not the system as a whole." (When to use it)
- **Status**: verified

### Fowler 2011, enough overlap

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=Usually%20there%27s%20enough%20overlap%20between%20the%20command%20and%20query%20sides,thus%20reducing%20productivity%20and%20increasing%20risk
- **Quote**: "Usually there's enough overlap between the command and query sides that sharing a model is easier. Using CQRS on a domain that doesn't match it will add complexity, thus reducing productivity and increasing risk." (When to use it)
- **Status**: verified

### Fowler 2011, high performance

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=The%20other%20main%20benefit%20is%20in%20handling%20high%20performance%20applications,allowing%20you%20to%20scale%20each%20independently
- **Quote**: "The other main benefit is in handling high performance applications. CQRS allows you to separate the load from reads and writes allowing you to scale each independently." (When to use it)
- **Status**: verified

### Fowler 2011, reporting database

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=If%20your%20domain%20isn%27t%20suited%20to%20CQRS,you%20can%20still%20use%20a%20ReportingDatabase
- **Quote**: "If your domain isn't suited to CQRS, but you have demanding queries that add complexity or performance problems, remember that you can still use a ReportingDatabase." (When to use it)
- **Status**: verified

### Fowler 2011, difficult to use well

- **Author**: Martin Fowler
- **Title**: CQRS
- **Year**: 2011
- **Link**: https://martinfowler.com/bliki/CQRS.html#:~:text=So%20while%20CQRS%20is%20a%20pattern%20that%27s%20good%20to%20have%20in%20the%20toolbox,chop%20off%20important%20bits%20if%20you%20mishandle%20it
- **Quote**: "So while CQRS is a pattern that's good to have in the toolbox, beware that it is difficult to use well and you can easily chop off important bits if you mishandle it." (When to use it)
- **Status**: verified

### Fowler 2005, coined by Meyer

- **Author**: Martin Fowler
- **Title**: Command Query Separation
- **Year**: 2005
- **Link**: https://martinfowler.com/bliki/CommandQuerySeparation.html#:~:text=was%20coined%20by%20Bertrand%20Meyer%20in%20his%20book
- **Quote**: "The term 'command query separation' was coined by Bertrand Meyer in his book “Object Oriented Software Construction“" (opening paragraph)
- **Status**: verified

### Fowler 2005, queries

- **Author**: Martin Fowler
- **Title**: Command Query Separation
- **Year**: 2005
- **Link**: https://martinfowler.com/bliki/CommandQuerySeparation.html#:~:text=Return%20a%20result%20and%20do%20not%20change%20the%20observable%20state%20of%20the%20system
- **Quote**: "Queries: Return a result and do not change the observable state of the system (are free of side effects)." (list of the two categories)
- **Status**: verified

### Fowler 2005, commands

- **Author**: Martin Fowler
- **Title**: Command Query Separation
- **Year**: 2005
- **Link**: https://martinfowler.com/bliki/CommandQuerySeparation.html#:~:text=Change%20the%20state%20of%20a%20system%20but%20do%20not%20return%20a%20value
- **Quote**: "Commands: Change the state of a system but do not return a value." (list of the two categories)
- **Status**: verified

### Fowler 2005, return type

- **Author**: Martin Fowler
- **Title**: Command Query Separation
- **Year**: 2005
- **Link**: https://martinfowler.com/bliki/CommandQuerySeparation.html#:~:text=The%20notion%20in%20the%20principle%20is%20that%20the%20return%20type%20is%20the%20give,away%20for%20the%20difference
- **Quote**: "The notion in the principle is that the return type is the give-away for the difference." (after the list)
- **Status**: verified

### Fowler 2005, methods

- **Author**: Martin Fowler
- **Title**: Command Query Separation
- **Year**: 2005
- **Link**: https://martinfowler.com/bliki/CommandQuerySeparation.html#:~:text=The%20fundamental%20idea%20is%20that%20we%20should%20divide%20an%20object%27s%20methods%20into%20two%20sharply%20separated%20categories
- **Quote**: "The fundamental idea is that we should divide an object's methods into two sharply separated categories" (before the list of the two categories)
- **Status**: verified

### Young 2010 Documents, origins in CQS

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=17
- **Quote**: "Command and Query Responsibility Segregation (CQRS) originated with Bertrand Meyer’s Command and Query Separation Principle." (Command and Query Responsibility Segregation, Origins, p. 17)
- **Status**: verified

### Young 2010 Documents, return value

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=17
- **Quote**: "Basically it boils down to. If you have a return value you cannot mutate state. If you mutate state your return type must be void." (Command and Query Responsibility Segregation, Origins, p. 17)
- **Status**: verified

### Young 2010 Documents, same definition

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=17
- **Quote**: "Command and Query Responsibility Segregation uses the same definition of Commands and Queries that Meyer used and maintains the viewpoint that they should be pure." (Command and Query Responsibility Segregation, Origins, p. 17)
- **Status**: verified

### Young 2010 Documents, CQS at a higher level

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=17
- **Quote**: "Command and Query Responsibility Segregation was originally considered just to be an extension of this concept. For a long time it was discussed simply as CQS at a higher level. Eventually after much confusion between the two concepts it was correctly deemed to be a different pattern." (Command and Query Responsibility Segregation, Origins, p. 17)
- **Status**: verified

### Young 2010 Documents, split into two objects

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=17
- **Quote**: "The fundamental difference is that in CQRS objects are split into two objects, one containing the Commands one containing the Queries." (Command and Query Responsibility Segregation, Origins, p. 17)
- **Status**: verified

### Young 2010 Documents, consistency

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=19
- **Quote**: "Command: It is far easier to process transactions with consistent data than to handle all of the edge cases that eventual consistency can bring into play. Query: Most systems can be eventually consistent on the Query side." (Command and Query Responsibility Segregation, Consistency, p. 19)
- **Status**: verified

### Young 2010 Documents, single model

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=20
- **Quote**: "It is not possible to create an optimal solution for searching, reporting, and processing transactions utilizing a single model." (Command and Query Responsibility Segregation, p. 20)
- **Status**: verified

### Young 2010 Documents, GetById

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=23
- **Quote**: "Domain objects suddenly no longer have a need to expose internal state, repositories have very few if any query methods aside from GetById, and a more behavioral focus can be had on Aggregate boundaries." (The Command Side, p. 23)
- **Status**: verified

### Young 2010 Documents, lower or no cost

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=23
- **Quote**: "This change has been done at a lower or no cost in comparison to the original architecture." (The Command Side, p. 23)
- **Status**: verified

### Young 2010 Documents, symbiotic

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=50
- **Quote**: "CQRS and Event Sourcing have a symbiotic relationship. CQRS allows Event Sourcing to be used as the data storage mechanism for the domain." (CQRS and Event Sourcing, p. 50)
- **Status**: verified

### Young 2010 Documents, query an event store

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=50
- **Quote**: "One of the largest issues when using Event Sourcing is that you cannot ask the system a query such as “Give me all users whose first names are ‘Greg’”." (CQRS and Event Sourcing, p. 50)
- **Status**: verified

### Young 2010 Documents, less expensive

- **Author**: Greg Young
- **Title**: CQRS Documents
- **Year**: 2010
- **Link**: https://cqrs.wordpress.com/wp-content/uploads/2010/11/cqrs_documents.pdf#page=52
- **Quote**: "That said the CQRS and Event Sourcing model is actually less expensive in most cases!" (CQRS and Event Sourcing, Cost Analysis, p. 52)
- **Status**: verified

### Young 2010 Task Based UIs, not an architecture

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=They%20look%20at%20CQRS%20as%20being%20an%20architecture,enables%20many%20opportunities%20for%20architecture%20that%20may%20otherwise%20not%20exist
- **Quote**: "Many people have been getting confused over what CQRS is. They look at CQRS as being an architecture; it is not. CQRS is a very simple pattern that enables many opportunities for architecture that may otherwise not exist." (opening paragraph)
- **Status**: secondary

### Young 2010 Task Based UIs, what CQRS is not

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=CQRS%20is%20not%20eventual%20consistency,nor%20is%20it%20using%20event%20sourcing
- **Quote**: "CQRS is not eventual consistency, it is not eventing, it is not messaging, it is not having separated models for reading and writing, nor is it using event sourcing." (opening paragraph)
- **Status**: secondary

### Young 2010 Task Based UIs, two objects

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=CQRS%20is%20simply%20the%20creation%20of%20two%20objects%20where%20there%20was%20previously%20only%20one
- **Quote**: "Starting with CQRS, CQRS is simply the creation of two objects where there was previously only one." (CQRS Command and Query Responsibility Segregation)
- **Status**: secondary

### Young 2010 Task Based UIs, asymmetrical

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=it%20allows%20us%20to%20host%20the%20two%20services%20differently,commands%20and%20queries%20is%20fundamentally%20asymmetrical
- **Quote**: "it allows us to host the two services differently eg: we can host the read service on 25 servers and the write service on two. The processing of commands and queries is fundamentally asymmetrical" (CQRS Command and Query Responsibility Segregation)
- **Status**: secondary

### Young 2010 Task Based UIs, task based UI not required

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=I%20would%20like%20to%20state%20once%20and%20for%20all%20that%20CQRS%20does%20not%20require%20a%20task%20based%20UI
- **Quote**: "I would like to state once and for all that CQRS does not require a task based UI." (Task Based UI)
- **Status**: secondary

### Young 2010 Task Based UIs, no need for messaging

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=There%20is%20no%20need%20to%20use%20messaging%20patterns%20with%20CQRS
- **Quote**: "There is no need to use messaging patterns with CQRS." (Messaging Patterns)
- **Status**: secondary

### Young 2010 Task Based UIs, eventual consistency

- **Author**: Greg Young
- **Title**: CQRS, Task Based UIs, Event Sourcing agh!
- **Year**: 2010
- **Link**: https://gist.github.com/meigwilym/025f08208b5640ad26bc410c8a83b10f#:~:text=Eventual%20consistency%20is%20extremely%20useful%20in%20between%20the%20models,is%20in%20no%20way%20a%20property%20of%20CQRS%20itself
- **Quote**: "Eventual consistency is extremely useful in between the models if you have them in a separated fashion but is in no way a property of CQRS itself." (Eventual Consistency)
- **Status**: secondary

### Dahan 2009, collaboration and staleness

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=we%20need%20to%20understand%20the%20two%20main%20driving%20forces%20behind%20it
- **Quote**: "Before describing the details of CQRS we need to understand the two main driving forces behind it: collaboration and staleness." (Why CQRS)
- **Status**: verified

### Dahan 2009, collaboration

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=Collaboration%20refers%20to%20circumstances%20under%20which%20multiple%20actors,actually%20to%20collaborate%20with%20each%20other
- **Quote**: "Collaboration refers to circumstances under which multiple actors will be using/modifying the same set of data – whether or not the intention of the actors is actually to collaborate with each other." (Why CQRS)
- **Status**: verified

### Dahan 2009, staleness

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=Staleness%20refers%20to%20the%20fact%20that%20in%20a%20collaborative%20environment,may%20have%20been%20changed%20by%20another%20actor
- **Quote**: "Staleness refers to the fact that in a collaborative environment, once data has been shown to a user, that same data may have been changed by another actor – it is stale." (Why CQRS)
- **Status**: verified

### Dahan 2009, capture intent

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=A%20core%20element%20of%20CQRS%20is%20rethinking%20the%20design%20of%20the%20user%20interface,that%20they%E2%80%99ve%20gotten%20married
- **Quote**: "A core element of CQRS is rethinking the design of the user interface to enable us to capture our users’ intent such that making a customer preferred is a different unit of work for the user than indicating that the customer has moved or that they’ve gotten married." (Commands)
- **Status**: verified

### Dahan 2009, event sourcing an implementation

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=Arguably%2C%20you%20could%20have%20some%20commands%20be%20processed%20by%20transaction%20script,Event%2Dsourcing%20is%20another%20possible%20implementation
- **Quote**: "Arguably, you could have some commands be processed by transaction script, others using table module (AKA active record), as well as those using the domain model. Event-sourcing is another possible implementation." (Whither the domain model?)
- **Status**: verified

### Dahan 2009, command handler in its own project

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=keep%20each%20command%20handler%20in%20its%20own%20VS%20project,introducing%20dependencies%20in%20the%20name%20of%20reuse
- **Quote**: "Therefore, keep each command handler in its own VS project, or possibly even in its own solution, thus guiding developers away from introducing dependencies in the name of reuse" (Service Layers)
- **Status**: verified

### Dahan 2009, publishes an event

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=has%20decided%20to%20accept%20a%20command,it%20publishes%20an%20event%20notifying%20the%20world%20about%20it
- **Quote**: "After the command-processing autonomous component has decided to accept a command, modifying its persistent store as needed, it publishes an event notifying the world about it." (Keeping the query store in sync)
- **Status**: verified

### Dahan 2009, not top of the food chain

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2009
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=While%20CQRS%20touches%20on%20many%20pieces%20of%20software%20architecture,employed%20within%20a%20bounded%20context
- **Quote**: "While CQRS touches on many pieces of software architecture, it is still not at the top of the food chain. CQRS if used is employed within a bounded context (DDD) or a business component (SOA) – a cohesive piece of the problem domain." (Bounded Contexts)
- **Status**: verified

### Dahan 2010, might not need this approach

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2010
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=if%20the%20data%20does%20not%20need%20to%20be%20operated%20on%20by%20multiple%20actors%20collaboratively,Highly%20complex%20non
- **Quote**: "I’d say that if the data does not need to be operated on by multiple actors collaboratively, then you might not need this approach. Highly complex non-collaborative domains may need it as well." (Dahan's reply in the comments, September 21st, 2010)
- **Status**: verified

### Dahan 2011 Clarified, primary property

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=are%20the%20deciding%20factors%20towards%20choosing%20CQRS,whether%20it%20is%20collaborative
- **Quote**: "I wouldn’t say that performance/scalability are the deciding factors towards choosing CQRS – but they do contribute. The primary property of a system that would make it a good fit for CQRS is whether it is collaborative" (Dahan's reply in the comments, March 29th, 2011)
- **Status**: verified

### Dahan 2011 Clarified, collaborative parts

- **Author**: Udi Dahan
- **Title**: Clarified CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2009/12/09/clarified-cqrs/#:~:text=It%20is%20likely%20that%20there%20are%20parts%20of%20a%20system%20that%20are%20collaborative,CQRS%20should%20only%20be%20used%20for%20the%20collaborative%20parts
- **Quote**: "It is likely that there are parts of a system that are collaborative, and parts that aren’t. As such, CQRS should only be used for the collaborative parts." (Dahan's reply in the comments, March 29th, 2011)
- **Status**: verified

### Dahan 2011 Avoid, shouldn't have

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=Event%20Sourcing%20too%29%20shouldn%E2%80%99t%20have%20done%20so
- **Quote**: "Most people using CQRS (and Event Sourcing too) shouldn’t have done so." (opening)
- **Status**: verified

### Dahan 2011 Avoid, shopping cart

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=There%20aren%E2%80%99t%20any%20use%20cases%20where%20users%20operate%20on%20each%20others%E2%80%99%20carts,therefore%20not%20a%20good%20candidate%20for%20CQRS
- **Quote**: "There aren’t any use cases where users operate on each others’ carts – ergo, not collaborative, therefore not a good candidate for CQRS." (Should we really go back to N-Tier?)
- **Status**: verified

### Dahan 2011 Avoid, first-one-wins

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=often%20a%20good%20candidate%20for%20a%20place%20where%20CQRS%20could%20make%20sense
- **Quote**: "If you’ve uncovered a scenario where you’re wondering “first-one-wins, or last-one-wins”, that’s often a good candidate for a place where CQRS could make sense." (Umm, so where should we use it)
- **Status**: verified

### Dahan 2011 Avoid, top-level architectural pattern

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=CQRS%20should%20not%20be%20your%20top,would%20be%20used%20inside%20a%20service%20boundary%20only
- **Quote**: "Also, CQRS should not be your top-level architectural pattern – that would be SOA. CQRS, if used at all, would be used inside a service boundary only." (Umm, so where should we use it)
- **Status**: verified

### Dahan 2011 Avoid, most of the time

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=So%2C%20when%20should%20you%20avoid%20CQRS,The%20answer%20is%20most%20of%20the%20time
- **Quote**: "So, when should you avoid CQRS? The answer is most of the time." (In Summary)
- **Status**: verified

### Dahan 2011 Avoid, technical elements

- **Author**: Udi Dahan
- **Title**: When to avoid CQRS
- **Year**: 2011
- **Link**: https://udidahan.com/2011/04/22/when-to-avoid-cqrs/#:~:text=Sometimes%20people%20mistaken%20the%20use%20of%20the%20technical%20elements%20of%20CQRS,without%20the%20division%20of%20bounded%20contexts
- **Quote**: "Sometimes people mistaken the use of the technical elements of CQRS (messaging etc) for CQRS. Also, many try to apply it without the division of bounded contexts (a.k.a SOA services)." (Dahan's reply in the comments, April 23rd, 2011)
- **Status**: verified

### Dahan 2012, not the top-level architecture

- **Author**: Udi Dahan
- **Title**: Udi & Greg Reach CQRS Agreement
- **Year**: 2012
- **Link**: https://udidahan.com/2012/02/10/udi-greg-reach-cqrs-agreement/#:~:text=both%20of%20us%20clearly%20stated%20that%20CQRS%20is%20not%20meant%20to%20be%20the%20top,level%20architecture%20of%20a%20system
- **Quote**: "First of all, both of us clearly stated that CQRS is not meant to be the top-level architecture of a system." (post body)
- **Status**: verified

### Dahan 2012, within a business component

- **Author**: Udi Dahan
- **Title**: Udi & Greg Reach CQRS Agreement
- **Year**: 2012
- **Link**: https://udidahan.com/2012/02/10/udi-greg-reach-cqrs-agreement/#:~:text=if%20it%20is%20to%20be%20used%20at%20all%2C%20should%20be%20used%20within%20a%20Business%20Component
- **Quote**: "CQRS, if it is to be used at all, should be used within a Business Component." (post body)
- **Status**: verified

### Dahan 2012, divided into business components

- **Author**: Udi Dahan
- **Title**: Udi & Greg Reach CQRS Agreement
- **Year**: 2012
- **Link**: https://udidahan.com/2012/02/10/udi-greg-reach-cqrs-agreement/#:~:text=A%20given%20Bounded%20Context%20should%20be%20divided%20into%20Business%20Components
- **Quote**: "A given Bounded Context should be divided into Business Components" (post body)
- **Status**: verified

### Microsoft 2025, stale data

- **Author**: Microsoft
- **Title**: CQRS pattern (Azure Architecture Center)
- **Year**: 2025
- **Link**: https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs#:~:text=When%20the%20read%20databases%20and%20write%20databases%20are%20separated,This%20delay%20results%20in%20stale%20data
- **Quote**: "When the read databases and write databases are separated, the read data might not show the most recent changes immediately. This delay results in stale data." (Problems and considerations, Eventual consistency)
- **Status**: verified

### Microsoft 2014, heuristics per bounded context

- **Author**: Microsoft patterns & practices
- **Title**: Journey 8: Epilogue: Lessons Learned (CQRS Journey)
- **Year**: 2014
- **Link**: https://learn.microsoft.com/en-us/previous-versions/msp-n-p/jj591568(v=pandp.10)#:~:text=We%20would%20like%20to%20start%20with%20a%20clearer%20set%20of%20heuristics,will%20benefit%20from%20the%20CQRS%20pattern
- **Quote**: "We would like to start with a clearer set of heuristics, such as those outlined earlier in this chapter, to determine whether or not a particular bounded context will benefit from the CQRS pattern." (Evaluate how appropriate the domain and the bounded contexts are for the CQRS pattern)
- **Status**: verified

## Disagreements

- **Is CQRS separate models, or one object split in two?** [Fowler 2011, split the conceptual model](#fowler-2011-split-the-conceptual-model) describes splitting the conceptual model "into separate models for update and display", and [Fowler 2011, same objects](#fowler-2011-same-objects) grants that the same objects may only have different interfaces, though "usually" the models are "clearly separate"; [Young 2010 Task Based UIs, two objects](#young-2010-task-based-uis-two-objects) calls CQRS "simply the creation of two objects where there was previously only one", and [Young 2010 Task Based UIs, what CQRS is not](#young-2010-task-based-uis-what-cqrs-is-not) holds it "is not having separated models for reading and writing".
- **Does CQRS add cost?** [Fowler 2011, risky complexity](#fowler-2011-risky-complexity) warns that "for most systems CQRS adds risky complexity", [Fowler 2011, majority not so good](#fowler-2011-majority-not-so-good) reports most cases he met went badly, and [Fowler 2011, difficult to use well](#fowler-2011-difficult-to-use-well) calls it "difficult to use well"; [Dahan 2011 Avoid, shouldn't have](#dahan-2011-avoid-shouldnt-have) holds that most people using it "shouldn’t have done so"; [Young 2010 Documents, lower or no cost](#young-2010-documents-lower-or-no-cost) holds that the split comes "at a lower or no cost", and [Young 2010 Documents, less expensive](#young-2010-documents-less-expensive) that CQRS with event sourcing "is actually less expensive in most cases".
- **Which force calls for CQRS?** [Dahan 2009, collaboration and staleness](#dahan-2009-collaboration-and-staleness) names collaboration and staleness as its "two main driving forces", [Dahan 2011 Clarified, primary property](#dahan-2011-clarified-primary-property) holds that performance and scalability are not "the deciding factors", and [Dahan 2011 Avoid, shopping cart](#dahan-2011-avoid-shopping-cart) rules out a domain that is not collaborative, though [Dahan 2010, might not need this approach](#dahan-2010-might-not-need-this-approach) grants that "Highly complex non-collaborative domains may need it as well"; [Fowler 2011, complicated domains](#fowler-2011-complicated-domains) and [Fowler 2011, high performance](#fowler-2011-high-performance) name complex domains and high performance, never collaboration, and [Young 2010 Task Based UIs, asymmetrical](#young-2010-task-based-uis-asymmetrical) names reads and writes being "fundamentally asymmetrical".
- **Is a task-based UI part of CQRS?** [Dahan 2009, capture intent](#dahan-2009-capture-intent) calls rethinking the user interface to capture intent "A core element of CQRS"; [Young 2010 Task Based UIs, task based UI not required](#young-2010-task-based-uis-task-based-ui-not-required) holds that "CQRS does not require a task based UI", and [Fowler 2011, task-based UI](#fowler-2011-task-based-ui) presents it as a pattern CQRS fits with.
- **Does CQRS go with event sourcing?** [Young 2010 Documents, symbiotic](#young-2010-documents-symbiotic) calls the two "symbiotic", [Young 2010 Documents, query an event store](#young-2010-documents-query-an-event-store) says event sourcing alone cannot answer queries, and [Fowler 2011, event-based](#fowler-2011-event-based) says CQRS "fits well" with event-based models; [Young 2010 Task Based UIs, what CQRS is not](#young-2010-task-based-uis-what-cqrs-is-not) holds that CQRS is not "using event sourcing", [Dahan 2009, event sourcing an implementation](#dahan-2009-event-sourcing-an-implementation) makes it one implementation among several, and [Dahan 2011 Avoid, shouldn't have](#dahan-2011-avoid-shouldnt-have) extends his warning to "Event Sourcing too".
- **How small is the part of a system that uses CQRS?** [Fowler 2011, specific portions](#fowler-2011-specific-portions) puts it in "a BoundedContext", and [Dahan 2009, not top of the food chain](#dahan-2009-not-top-of-the-food-chain) in "a bounded context (DDD) or a business component (SOA)"; [Dahan 2012, within a business component](#dahan-2012-within-a-business-component) narrows it to "a Business Component", and [Dahan 2011 Clarified, collaborative parts](#dahan-2011-clarified-collaborative-parts) to "the collaborative parts" of a system; [Dahan 2012, divided into business components](#dahan-2012-divided-into-business-components) holds that "A given Bounded Context should be divided into Business Components".
