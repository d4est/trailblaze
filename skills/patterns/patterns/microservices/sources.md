# Sources: Microservices

One entry per quote, each a level-3 heading under *Entries*. A claim's footnote links to its entry by the heading's anchor: the entry `### Lewis and Fowler 2014, definition` is `[Lewis and Fowler 2014, definition](sources.md#lewis-and-fowler-2014-definition)`. Two quotes from one source are two entries.

Rank: original author > edited book or paper > major vendor docs > blogs. Blogs illustrate only and never ground *Enters when / Avoid when*.

## Notes

Fowler's three 2015 articles and Richardson's microservices.io pages each carry a few words of their title in the entry name, such as `Fowler 2015 Premium` for Microservice Premium. Every page was read live on 2026-12-04. Lewis and Fowler's article is quoted from its copy on martinfowler.com, dated 25 March 2014; its footnotes appear twice on the page, inline and at the end, and a fragment lands on the inline copy. Tilkov's "Don't start with a monolith" is a guest article on Fowler's site: Tilkov did not originate the style, and the article states one side of the monolith-first disagreement, so it ranks below the original authors and grounds no *Enters when / Avoid when* claim. Richardson ranks as an original author, since microservices.io is his own site, where he wrote the Microservice Architecture pattern. Richardson's microservices.io pages carry no publication date, so they take the year they were read (2026), as living documents do. Fowler's Strangler Fig page is the 2024 rewrite at the URL of his 2004 post; it speaks of legacy modernization and never names microservices, so a claim tying it to microservices also cites Richardson's strangler application entry. Vogels writes on his own blog, though he is Amazon's CTO: his entries rank as a blog and only illustrate.

## Entries

### Lewis and Fowler 2014, definition

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=an%20approach%20to%20developing%20a,often%20an%20HTTP%20resource%20API
- **Quote**: "an approach to developing a single application as a suite of small services, each running in its own process and communicating with lightweight mechanisms, often an HTTP resource API." (introduction, "In short, the microservice architectural style is …")
- **Status**: verified

### Lewis and Fowler 2014, independently deployable

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=These%20services%20are%20built%20around,use%20different%20data%20storage%20technologies
- **Quote**: "These services are built around business capabilities and independently deployable by fully automated deployment machinery. There is a bare minimum of centralized management of these services, which may be written in different programming languages and use different data storage technologies." (introduction)
- **Status**: verified

### Lewis and Fowler 2014, Venice workshop

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=The%20term%20%E2%80%9Cmicroservice%E2%80%9D%20was%20discussed%20at%20a%20workshop,them%20had%20been%20recently%20exploring
- **Quote**: "The term “microservice” was discussed at a workshop of software architects near Venice in May, 2011 to describe what the participants saw as a common architectural style that many of them had been recently exploring." (footnote 1)
- **Status**: verified

### Lewis and Fowler 2014, named in 2012

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=In%20May%202012%2C%20the%20same%20group%20decided%20on,as%20the%20most%20appropriate%20name
- **Quote**: "In May 2012, the same group decided on “microservices” as the most appropriate name." (footnote 1)
- **Status**: verified

### Lewis and Fowler 2014, fine grained SOA

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Adrian%20Cockcroft%20at%20Netflix%2C%20describing%20this%20approach%20as,the%20style%20at%20web%20scale
- **Quote**: "Adrian Cockcroft at Netflix, describing this approach as “fine grained SOA” was pioneering the style at web scale" (footnote 1)
- **Status**: verified

### Lewis and Fowler 2014, becoming the default

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=results%20so%20far%20have%20been,style%20for%20building%20enterprise%20applications
- **Quote**: "results so far have been positive, so much so that for many of our colleagues this is becoming the default style for building enterprise applications." (introduction)
- **Status**: verified

### Lewis and Fowler 2014, monolith

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=To%20start%20explaining%20the%20microservice,built%20as%20a%20single%20unit
- **Quote**: "To start explaining the microservice style it's useful to compare it to the monolithic style: a monolithic application built as a single unit." (introduction)
- **Status**: verified

### Lewis and Fowler 2014, scaling

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Scaling%20requires%20scaling%20of%20the,it%20that%20require%20greater%20resource
- **Quote**: "Scaling requires scaling of the entire application rather than parts of it that require greater resource." (introduction, frustrations with monoliths)
- **Status**: verified

### Lewis and Fowler 2014, characteristics

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=As%20with%20any%20definition%20that,microservice%20architectures%20exhibit%20most%20characteristics
- **Quote**: "As with any definition that outlines common characteristics, not all microservice architectures have all the characteristics, but we do expect that most microservice architectures exhibit most characteristics." (Characteristics of a Microservice Architecture)
- **Status**: verified

### Lewis and Fowler 2014, business capability

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=The%20microservice%20approach%20to%20division,services%20organized%20around%20business%20capability
- **Quote**: "The microservice approach to division is different, splitting up into services organized around business capability." (Organized around Business Capabilities)
- **Status**: verified

### Lewis and Fowler 2014, Conway's Law

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Any%20organization%20that%20designs%20a,of%20the%20organization%27s%20communication%20structure
- **Quote**: "Any organization that designs a system (defined broadly) will produce a design whose structure is a copy of the organization's communication structure." (Organized around Business Capabilities, quoting Melvin Conway, 1968)
- **Status**: verified

### Lewis and Fowler 2014, size

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=its%20name%20does%20lead%20to,arguments%20about%20what%20constitutes%20%E2%80%9Cmicro
- **Quote**: "its name does lead to an unfortunate focus on the size of service, and arguments about what constitutes “micro”." (sidebar How big is a microservice?)
- **Status**: verified

### Lewis and Fowler 2014, smart endpoints

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=The%20microservice%20community%20favours%20an,smart%20endpoints%20and%20dumb%20pipes
- **Quote**: "The microservice community favours an alternative approach: smart endpoints and dumb pipes." (Smart endpoints and dumb pipes)
- **Status**: verified

### Lewis and Fowler 2014, SOA means too many things

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=The%20problem%2C%20however%2C%20is%20that,used%20to%20integrate%20monolithic%20applications
- **Quote**: "The problem, however, is that SOA means too many different things, and that most of the time that we come across something called “SOA” it's significantly different to the style we're describing here, usually due to a focus on ESBs used to integrate monolithic applications." (sidebar Microservices and SOA)
- **Status**: verified

### Lewis and Fowler 2014, reject the SOA label

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=This%20common%20manifestation%20of%20SOA,reject%20the%20SOA%20label%20entirely
- **Quote**: "This common manifestation of SOA has led some microservice advocates to reject the SOA label entirely" (sidebar Microservices and SOA)
- **Status**: verified

### Lewis and Fowler 2014, contracts in the build

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Executing%20consumer%20driven%20contracts%20as,whether%20your%20services%20are%20functioning
- **Quote**: "Executing consumer driven contracts as part of your build increases confidence and provides fast feedback on whether your services are functioning." (Decentralized Governance)
- **Status**: verified

### Lewis and Fowler 2014, own database

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Microservices%20prefer%20letting%20each%20service,or%20entirely%20different%20database%20systems
- **Quote**: "Microservices prefer letting each service manage its own database, either different instances of the same database technology, or entirely different database systems" (Decentralized Data Management)
- **Status**: verified

### Lewis and Fowler 2014, eventual consistency

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Distributed%20transactions%20are%20notoriously%20difficult,dealt%20with%20by%20compensating%20operations
- **Quote**: "Distributed transactions are notoriously difficult to implement and as a consequence microservice architectures emphasize transactionless coordination between services, with explicit recognition that consistency may only be eventual consistency and problems are dealt with by compensating operations." (Decentralized Data Management)
- **Status**: verified

### Lewis and Fowler 2014, design for failure

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=A%20consequence%20of%20using%20services,tolerate%20the%20failure%20of%20services
- **Quote**: "A consequence of using services as components, is that applications need to be designed so that they can tolerate the failure of services." (Design for failure)
- **Status**: verified

### Lewis and Fowler 2014, merge services

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=If%20you%20find%20yourself%20repeatedly,that%20they%20should%20be%20merged
- **Quote**: "If you find yourself repeatedly changing two services together, that's a sign that they should be merged." (Evolutionary Design)
- **Status**: verified

### Lewis and Fowler 2014, new features as services

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=The%20monolith%20still%20is%20the,that%20use%20the%20monolith%27s%20API
- **Quote**: "The monolith still is the core of the website, but they prefer to add new features by building microservices that use the monolith's API." (Evolutionary Design, on The Guardian)
- **Status**: verified

### Lewis and Fowler 2014, refactoring across services

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=Moving%20code%20is%20difficult%20across,testing%20is%20made%20more%20complicated
- **Quote**: "Moving code is difficult across service boundaries, any interface changes need to be coordinated between participants, layers of backwards compatibility need to be added, and testing is made more complicated." (Are Microservices the Future?)
- **Status**: verified

### Lewis and Fowler 2014, in-process interface

- **Author**: James Lewis, Martin Fowler
- **Title**: Microservices: a definition of this new architectural term
- **Year**: 2014
- **Link**: https://martinfowler.com/articles/microservices.html#:~:text=since%20a%20good%20in%2Dprocess%20interface,not%20a%20good%20service%20interface
- **Quote**: "since a good in-process interface is usually not a good service interface." (Are Microservices the Future?, on beginning with a monolith)
- **Status**: verified

### Fowler 2014, baseline competencies

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=Consequently%20if%20you%20don%27t%20have,consider%20using%20the%20microservice%20style
- **Quote**: "Consequently if you don't have certain baseline competencies, you shouldn't consider using the microservice style." (first paragraph)
- **Status**: verified

### Fowler 2014, rapid provisioning

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=Rapid%20provisioning%3A%20you%20should%20be,in%20a%20matter%20of%20hours
- **Quote**: "Rapid provisioning: you should be able to fire up a new server in a matter of hours." (list of prerequisites)
- **Status**: verified

### Fowler 2014, basic monitoring

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=As%20a%20result%20it%27s%20essential,to%20detect%20serious%20problems%20quickly
- **Quote**: "As a result it's essential that a monitoring regime is in place to detect serious problems quickly." (list of prerequisites, Basic Monitoring)
- **Status**: verified

### Fowler 2014, rapid deployment

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=Rapid%20application%20deployment%3A%20with%20many,test%20environments%20and%20to%20production
- **Quote**: "Rapid application deployment: with many services to manage, you need to be able to quickly deploy them, both to test environments and to production." (list of prerequisites)
- **Status**: verified

### Fowler 2014, devops

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=These%20capabilities%20imply%20an%20important,developers%20and%20operations%3A%20the%20DevOpsCulture
- **Quote**: "These capabilities imply an important organizational shift - close collaboration between developers and operations: the DevOpsCulture." (after the list)
- **Status**: verified

### Fowler 2014, a handful first

- **Author**: Martin Fowler
- **Title**: Microservice Prerequisites
- **Year**: 2014
- **Link**: https://martinfowler.com/bliki/MicroservicePrerequisites.html#:~:text=Give%20yourself%20time%20to%20do,up%20your%20number%20of%20services
- **Quote**: "Give yourself time to do this, learn from it, and grow more capability before you ramp up your number of services." (after the list, following "Deploy this system and use it in production", on a first system using a handful of microservices)
- **Status**: verified

### Fowler 2015 Premium, premium

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=not%20realizing%20that%20microservices%20introduce,gets%20projects%20into%20serious%20trouble
- **Quote**: "not realizing that microservices introduce complexity on their own account. This adds a premium to a project's cost and risk - one that often gets projects into serious trouble." (first paragraph)
- **Status**: verified

### Fowler 2015 Premium, fulcrum

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=The%20fulcrum%20of%20whether%20or,of%20the%20system%20you%27re%20contemplating
- **Quote**: "The fulcrum of whether or not to use microservices is the complexity of the system you're contemplating." (third paragraph)
- **Status**: verified

### Fowler 2015 Premium, primary guideline

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=So%20my%20primary%20guideline%20would,as%20a%20single%20monolithic%20application
- **Quote**: "So my primary guideline would be don't even consider microservices unless you have a system that's too complex to manage as a monolith. The majority of software systems should be built as a single monolithic application." (fourth paragraph)
- **Status**: verified

### Fowler 2015 Premium, sources of complexity

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=The%20complexity%20that%20drives%20us,to%20evolve%20independently%2C%20and%20scaling
- **Quote**: "The complexity that drives us to microservices can come from many sources including dealing with large teams 2, multi-tenancy, supporting many user interaction models, allowing different business functions to evolve independently, and scaling." (fifth paragraph; the "2" is the page's footnote marker)
- **Status**: verified

### Fowler 2015 Premium, sheer size

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=But%20the%20biggest%20factor%20is,big%20to%20modify%20and%20deploy
- **Quote**: "But the biggest factor is that of sheer size - people finding they have a monolith that's too big to modify and deploy." (fifth paragraph)
- **Status**: verified

### Fowler 2015 Premium, inverse Conway

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=Some%20examples%20of%20microservice%20usage%20had%20organizations%20deliberately,called%20the%20Inverse%20Conway%20Maneuver
- **Quote**: "Some examples of microservice usage had organizations deliberately split themselves into small, loosely coupled groups in order to push the software into a similar modular structure - a notion that's called the Inverse Conway Maneuver." (footnote 2)
- **Status**: verified

### Fowler 2015 Premium, well-defined modules

- **Author**: Martin Fowler
- **Title**: Microservice Premium
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MicroservicePremium.html#:~:text=Yet%20there%27s%20no%20reason%20why,with%20well%20defined%20module%20boundaries
- **Quote**: "Yet there's no reason why you can't make a single monolith with well defined module boundaries." (on arguments for microservices)
- **Status**: verified

### Fowler 2015 Monolith First, successful stories

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=Almost%20all%20the%20successful%20microservice,big%20and%20was%20broken%20up
- **Quote**: "Almost all the successful microservice stories have started with a monolith that got too big and was broken up" (opening)
- **Status**: verified

### Fowler 2015 Monolith First, from scratch

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=Almost%20all%20the%20cases%20where,ended%20up%20in%20serious%20trouble
- **Quote**: "Almost all the cases where I've heard of a system that was built as a microservice system from scratch, it has ended up in serious trouble." (opening)
- **Status**: verified

### Fowler 2015 Monolith First, monolith first

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=This%20leads%20to%20a%20powerful,a%20microservices%20architecture%20later%20on
- **Quote**: "This leads to a powerful argument for a monolith-first strategy, where you should build a new application as a monolith initially, even if you think it's likely that it will benefit from a microservices architecture later on." (second paragraph)
- **Status**: verified

### Fowler 2015 Monolith First, stable boundaries

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=But%20even%20experienced%20architects%20working,boundaries%20right%20at%20the%20beginning
- **Quote**: "But even experienced architects working in familiar domains have great difficulty getting boundaries right at the beginning." (on the second issue with starting with microservices)
- **Status**: verified

### Fowler 2015 Monolith First, peel off at the edges

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=A%20more%20common%20approach%20is,off%20microservices%20at%20the%20edges
- **Quote**: "A more common approach is to start with a monolith and gradually peel off microservices at the edges." (ways to execute a monolith-first strategy)
- **Status**: verified

### Fowler 2015 Monolith First, can't be broken apart

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=Most%20systems%20acquire%20too%20many%20dependencies%20between%20their,can%27t%20be%20sensibly%20broken%20apart
- **Quote**: "Most systems acquire too many dependencies between their modules, and thus can't be sensibly broken apart." (footnote 1)
- **Status**: verified

### Fowler 2015 Monolith First, coarse-grained services

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=Another%20route%20I%27ve%20run%20into,expect%20to%20end%20up%20with
- **Quote**: "Another route I've run into is to start with just a couple of coarse-grained services, larger than those you expect to end up with." (ways to execute a monolith-first strategy)
- **Status**: verified

### Fowler 2015 Monolith First, system replacements

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=This%20is%20especially%20viable%20for,up%20with%20stable%2Denough%20boundaries%20early
- **Quote**: "This is especially viable for system replacements where you have a better chance of coming up with stable-enough boundaries early." (the counter argument)
- **Status**: verified

### Fowler 2015 Monolith First, team experience

- **Author**: Martin Fowler
- **Title**: Monolith First
- **Year**: 2015
- **Link**: https://martinfowler.com/bliki/MonolithFirst.html#:~:text=Although%20the%20evidence%20is%20sparse,microservices%20system%20in%20the%20team
- **Quote**: "Although the evidence is sparse, I feel that you shouldn't start with microservices unless you have reasonable experience of building a microservices system in the team." (the counter argument)
- **Status**: verified

### Fowler 2015 Trade-Offs, strong module boundaries

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=Microservices%20reinforce%20modular%20structure%2C%20which,particularly%20important%20for%20larger%20teams
- **Quote**: "Microservices reinforce modular structure, which is particularly important for larger teams." (summary, Strong Module Boundaries)
- **Status**: verified

### Fowler 2015 Trade-Offs, distribution

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=Distributed%20systems%20are%20harder%20to,always%20at%20risk%20of%20failure
- **Quote**: "Distributed systems are harder to program, since remote calls are slow and are always at risk of failure." (summary, Distribution)
- **Status**: verified

### Fowler 2015 Trade-Offs, eventual consistency

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=Maintaining%20strong%20consistency%20is%20extremely,has%20to%20manage%20eventual%20consistency
- **Quote**: "Maintaining strong consistency is extremely difficult for a distributed system, which means everyone has to manage eventual consistency." (summary, Eventual Consistency)
- **Status**: verified

### Fowler 2015 Trade-Offs, operational complexity

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=You%20need%20a%20mature%20operations,which%20are%20being%20redeployed%20regularly
- **Quote**: "You need a mature operations team to manage lots of services, which are being redeployed regularly." (summary, Operational Complexity)
- **Status**: verified

### Fowler 2015 Trade-Offs, data through the API

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=One%20of%20the%20key%20characteristics,API%20to%20get%20at%20it
- **Quote**: "One of the key characteristics of microservices is Decentralized Data Management, which says that each service manages its own database and any other service must go through the service's API to get at it." (Strong Module Boundaries)
- **Status**: verified

### Fowler 2015 Trade-Offs, wrong boundaries

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=This%20advantage%20becomes%20a%20handicap,don%27t%20get%20your%20boundaries%20right
- **Quote**: "This advantage becomes a handicap if you don't get your boundaries right." (Strong Module Boundaries)
- **Status**: verified

### Fowler 2015 Trade-Offs, coordinated deployments

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=The%20ability%20to%20deploy%20services%20independently%20is%20part,is%20not%20a%20microservice%20architecture
- **Quote**: "The ability to deploy services independently is part of the definition of microservices. So it's reasonable to say that a suite of services that must have its deployments coordinated is not a microservice architecture." (footnote 2)
- **Status**: verified

### Fowler 2015 Trade-Offs, complexity shifted

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=But%20the%20danger%20is%20that,to%20the%20interconnections%20between%20services
- **Quote**: "But the danger is that complexity isn't eliminated, it's merely shifted around to the interconnections between services." (Operational Complexity)
- **Status**: verified

### Fowler 2015 Trade-Offs, selective scaling

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=However%20I%27m%20struggling%20to%20recall,by%20copying%20the%20full%20application
- **Quote**: "However I'm struggling to recall a decent experience report that convinced me that it was actually more efficient to do this selective scaling compared to doing cookie-cutter scaling by copying the full application." (Secondary Factors)
- **Status**: verified

### Fowler 2015 Trade-Offs, testing

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=While%20this%20is%20a%20true,approaches%20to%20testing%20with%20microservices
- **Quote**: "While this is a true difficulty - part of the greater complexity of a distributed application - there are good approaches to testing with microservices." (Secondary Factors)
- **Status**: verified

### Fowler 2015 Trade-Offs, not a binary choice

- **Author**: Martin Fowler
- **Title**: Microservice Trade-Offs
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/microservice-trade-offs.html#:~:text=Monoliths%20and%20microservices%20are%20not%20a%20simple%20binary%20choice
- **Quote**: "Monoliths and microservices are not a simple binary choice." (Summing Up)
- **Status**: verified

### Tilkov 2015, don't start with a monolith

- **Author**: Stefan Tilkov
- **Title**: Don’t start with a monolith
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/dont-start-monolith.html#:~:text=I%E2%80%99m%20firmly%20convinced%20that%20starting,the%20wrong%20thing%20to%20do
- **Quote**: "I’m firmly convinced that starting with a monolith is usually exactly the wrong thing to do." (opening)
- **Status**: verified

### Tilkov 2015, carve up early

- **Author**: Stefan Tilkov
- **Title**: Don’t start with a monolith
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/dont-start-monolith.html#:~:text=Starting%20to%20build%20a%20new,carving%20it%20up%20into%20pieces
- **Quote**: "Starting to build a new system is exactly the time when you should be thinking about carving it up into pieces." (opening)
- **Status**: verified

### Tilkov 2015, second version

- **Author**: Stefan Tilkov
- **Title**: Don’t start with a monolith
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/dont-start-monolith.html#:~:text=In%20my%20view%2C%20the%20ideal,version%20of%20an%20existing%20system
- **Quote**: "In my view, the ideal scenario is one where you’re building a second version of an existing system." (after the Newman quote)
- **Status**: verified

### Tilkov 2015, hard to split

- **Author**: Stefan Tilkov
- **Title**: Don’t start with a monolith
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/dont-start-monolith.html#:~:text=It%E2%80%99s%20extremely%20hard%20to%20split,existing%20monolith%20into%20separate%20pieces
- **Quote**: "It’s extremely hard to split up an existing monolith into separate pieces." (on starting with a monolith)
- **Status**: verified

### Tilkov 2015, large enough

- **Author**: Stefan Tilkov
- **Title**: Don’t start with a monolith
- **Year**: 2015
- **Link**: https://martinfowler.com/articles/dont-start-monolith.html#:~:text=Of%20course%20you%20should%20only,large%20enough%20to%20warrant%20this
- **Quote**: "Of course you should only do this if you believe your system is large enough to warrant this." (on carving up from the start)
- **Status**: verified

### Fowler 2024, gradual modernization

- **Author**: Martin Fowler
- **Title**: Strangler Fig
- **Year**: 2024
- **Link**: https://martinfowler.com/bliki/StranglerFigApplication.html#:~:text=Like%20the%20fig%2C%20it%20begins,to%20the%20legacy%20code%20base
- **Quote**: "Like the fig, it begins with small additions, often new features, that are built on top of, yet separate to the legacy code base." (fourth paragraph)
- **Status**: verified

### Richardson 2026 Home, definition

- **Author**: Chris Richardson
- **Title**: What are microservices? (microservices.io home page)
- **Year**: 2026
- **Link**: https://microservices.io/index.html#:~:text=Microservices%20%2D%20also%20known%20as,or%20more%20services%20that%20are
- **Quote**: "Microservices - also known as the microservice architecture - is an architectural style that structures an application as a collection of two or more services that are:" (What are microservices?; the list that follows reads "Independently deployable", "Loosely coupled")
- **Status**: verified

### Richardson 2026 Home, monolith is not an anti-pattern

- **Author**: Chris Richardson
- **Title**: What are microservices? (microservices.io home page)
- **Year**: 2026
- **Link**: https://microservices.io/index.html#:~:text=The%20monolithic%20architecture%20is%20not,small%20teams%20and%20small%20projects
- **Quote**: "The monolithic architecture is not an anti-pattern. It’s a good choice for small teams and small projects." (Incrementally refactor a monolith to microservices)
- **Status**: verified

### Richardson 2026 Home, outgrow

- **Author**: Chris Richardson
- **Title**: What are microservices? (microservices.io home page)
- **Year**: 2026
- **Link**: https://microservices.io/index.html#:~:text=But%20if%20you%20outgrow%20your,using%20the%20Strangler%20Fig%20pattern
- **Quote**: "But if you outgrow your monolithic architecture, you need to refactor it to services using the Strangler Fig pattern." (Incrementally refactor a monolith to microservices)
- **Status**: verified

### Richardson 2026 Home, distributed monolith

- **Author**: Chris Richardson
- **Title**: What are microservices? (microservices.io home page)
- **Year**: 2026
- **Link**: https://microservices.io/index.html#:~:text=If%20you%20get%20it%20wrong,will%20slow%20down%20software%20delivery
- **Quote**: "If you get it wrong you risk creating a distributed monolith, which will slow down software delivery." (Design microservices using Assemblage)
- **Status**: verified

### Richardson 2026 Microservice Architecture, problem

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=How%20to%20organize%20the%20subdomains,one%20or%20more%20deployable%2Fexecutable%20components
- **Quote**: "How to organize the subdomains into one or more deployable/executable components?" (Problem)
- **Status**: verified

### Richardson 2026 Microservice Architecture, solution

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Design%20an%20architecture%20that%20structures,loosely%20coupled%2C%20components%2C%20a.k.a.%20services
- **Quote**: "Design an architecture that structures the application as a set of two or more independently deployable, loosely coupled, components, a.k.a. services." (Solution)
- **Status**: verified

### Richardson 2026 Microservice Architecture, context

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=You%20need%20to%20deliver%20changes,for%20your%20business%20to%20thrive
- **Quote**: "You need to deliver changes rapidly, frequently and reliably - as measured by the DORA metrics - in order for your business to thrive" (Context)
- **Status**: verified

### Richardson 2026 Microservice Architecture, team autonomy

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Team%20autonomy%20%2D%20a%20team%20needs,software%20independently%20of%20other%20teams
- **Quote**: "Team autonomy - a team needs to be able to develop, test and deploy their software independently of other teams" (Forces, dark energy)
- **Status**: verified

### Richardson 2026 Microservice Architecture, segregate by characteristics

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Segregate%20by%20characteristics%20%2D%20e.g,requirements%20to%20improve%20security%2C%20etc
- **Quote**: "Segregate by characteristics - e.g. resource requirements to improve scalability, their availability requirements to improve availability, their security requirements to improve security, etc." (Forces, dark energy)
- **Status**: verified

### Richardson 2026 Microservice Architecture, own pipeline

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=In%20order%20to%20be%20independently,tests%20and%20deploys%20the%20service
- **Quote**: "In order to be independently deployable each service typically has its own source code repository and its own deployment pipeline, which builds, tests and deploys the service." (Solution)
- **Status**: verified

### Richardson 2026 Microservice Architecture, eventually consistent transactions

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Some%20operations%20might%20need%20to,to%20have%20its%20own%20database
- **Quote**: "Some operations might need to be implemented using complex, eventually consistent (non-ACID) transaction management since loose coupling requires each service to have its own database." (Resulting context, Drawbacks)
- **Status**: verified

### Richardson 2026 Microservice Architecture, lockstep changes

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Risk%20of%20tight%20design%2Dtime%20coupling,requires%20time%20consuming%20lockstep%20changes
- **Quote**: "Risk of tight design-time coupling between services, which requires time consuming lockstep changes" (Resulting context, Drawbacks)
- **Status**: verified

### Richardson 2026 Microservice Architecture, runtime coupling

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=Some%20distributed%20operations%20might%20involve,services%2C%20which%20reduces%20their%20availability
- **Quote**: "Some distributed operations might involve tight runtime coupling between services, which reduces their availability." (Resulting context, Drawbacks)
- **Status**: verified

### Richardson 2026 Microservice Architecture, asynchronous messaging

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=The%20Saga%2C%20Command%2Dside%20replica%20and,CQRS%20patterns%20use%20asynchronous%20messaging
- **Quote**: "The Saga, Command-side replica and CQRS patterns use asynchronous messaging." (Issues, Designing distributed operations)
- **Status**: verified

### Richardson 2026 Microservice Architecture, service-oriented

- **Author**: Chris Richardson
- **Title**: Pattern: Microservice Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/microservices.html#:~:text=In%20order%20to%20scale%20they,of%20hundreds%20of%20backend%20services
- **Quote**: "In order to scale they migrated to a service-oriented architecture consisting of hundreds of backend services." (Known uses, on Amazon.com)
- **Status**: verified

### Richardson 2026 Monolithic Architecture, monolith solution

- **Author**: Chris Richardson
- **Title**: Pattern: Monolithic Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/monolithic.html#:~:text=Design%20an%20architecture%20that%20structures,that%20uses%20a%20single%20database
- **Quote**: "Design an architecture that structures the application as a single deployable/executable component that uses a single database." (Solution)
- **Status**: verified

### Richardson 2026 Monolithic Architecture, drawbacks grow

- **Author**: Chris Richardson
- **Title**: Pattern: Monolithic Architecture
- **Year**: 2026
- **Link**: https://microservices.io/patterns/monolithic.html#:~:text=These%20drawbacks%20become%20more%20severe,of%20teams%20developing%20it%20increases
- **Quote**: "These drawbacks become more severe as the application grows in size and complexity and the number of teams developing it increases." (Resulting context, Drawbacks)
- **Status**: verified

### Richardson 2026 Database per service, private data

- **Author**: Chris Richardson
- **Title**: Pattern: Database per service
- **Year**: 2026
- **Link**: https://microservices.io/patterns/data/database-per-service.html#:~:text=Keep%20each%20microservice%E2%80%99s%20persistent%20data,accessible%20only%20via%20its%20API
- **Quote**: "Keep each microservice’s persistent data private to that service and accessible only via its API." (Solution)
- **Status**: verified

### Richardson 2026 Database per service, grants

- **Author**: Chris Richardson
- **Title**: Pattern: Database per service
- **Year**: 2026
- **Link**: https://microservices.io/patterns/data/database-per-service.html#:~:text=You%20could%2C%20for%20example%2C%20assign,control%20mechanism%20such%20as%20grants
- **Quote**: "You could, for example, assign a different database user id to each service and use a database access control mechanism such as grants." (Solution)
- **Status**: verified

### Richardson 2026 Database per service, no server per service

- **Author**: Chris Richardson
- **Title**: Pattern: Database per service
- **Year**: 2026
- **Link**: https://microservices.io/patterns/data/database-per-service.html#:~:text=You%20do%20not%20need%20to,database%20server%20for%20each%20service
- **Quote**: "You do not need to provision a database server for each service." (Solution)
- **Status**: verified

### Richardson 2026 Decompose, business capabilities

- **Author**: Chris Richardson
- **Title**: Pattern: Decompose by business capability
- **Year**: 2026
- **Link**: https://microservices.io/patterns/decomposition/decompose-by-business-capability.html#:~:text=Define%20services%20corresponding%20to%20business%20capabilities
- **Quote**: "Define services corresponding to business capabilities." (Solution)
- **Status**: verified

### Richardson 2026 Strangler application, strangler

- **Author**: Chris Richardson
- **Title**: Pattern: Strangler application
- **Year**: 2026
- **Link**: https://microservices.io/patterns/refactoring/strangler-application.html#:~:text=Modernize%20an%20application%20by%20incrementally,application%20around%20the%20legacy%20application
- **Quote**: "Modernize an application by incrementally developing a new (strangler) application around the legacy application." (Solution)
- **Status**: verified

### Richardson 2026 Contract Test, contract test

- **Author**: Chris Richardson
- **Title**: Pattern: Service Integration Contract Test
- **Year**: 2026
- **Link**: https://microservices.io/patterns/testing/service-integration-contract-test.html#:~:text=A%20test%20suite%20for%20a,another%20service%20that%20consumes%20it
- **Quote**: "A test suite for a service that is written by the developers of another service that consumes it." (Solution)
- **Status**: verified

### Vogels 2023, combining services

- **Author**: Werner Vogels
- **Title**: Monoliths are not dinosaurs
- **Year**: 2023
- **Link**: https://www.allthingsdistributed.com/2023/05/monoliths-are-not-dinosaurs.html#:~:text=However%2C%20if%20there%20are%20a,combining%20them%20simplifies%20your%20architecture
- **Quote**: "However, if there are a set of services that always contribute to the response, have the exact same scaling and performance requirements, same security vectors, and most importantly, are managed by a single team, it is a worthwhile effort to see if combining them simplifies your architecture." (fourth paragraph)
- **Status**: verified

## Disagreements

- **Should a new system start as a monolith?** [Fowler 2015 Monolith First, monolith first](#fowler-2015-monolith-first-monolith-first) argues for building "a new application as a monolith initially", resting on [Fowler 2015 Monolith First, successful stories](#fowler-2015-monolith-first-successful-stories), [Fowler 2015 Monolith First, from scratch](#fowler-2015-monolith-first-from-scratch) and [Fowler 2015 Monolith First, stable boundaries](#fowler-2015-monolith-first-stable-boundaries), and [Fowler 2015 Premium, primary guideline](#fowler-2015-premium-primary-guideline) holds that most systems should stay monolithic; [Tilkov 2015, don't start with a monolith](#tilkov-2015-dont-start-with-a-monolith) holds that starting with one "is usually exactly the wrong thing to do", and [Tilkov 2015, carve up early](#tilkov-2015-carve-up-early) that the start is "exactly the time" to carve the system up. [Tilkov 2015, large enough](#tilkov-2015-large-enough) limits this to a system large enough, and [Tilkov 2015, second version](#tilkov-2015-second-version) names rebuilding an existing system as the ideal; [Fowler 2015 Monolith First, system replacements](#fowler-2015-monolith-first-system-replacements) reports that case as the counter argument, calling starting with services "especially viable for system replacements".
- **Can a monolith be split into services later?** [Fowler 2015 Monolith First, peel off at the edges](#fowler-2015-monolith-first-peel-off-at-the-edges) and [Richardson 2026 Home, outgrow](#richardson-2026-home-outgrow) describe moving from a monolith to services step by step; [Tilkov 2015, hard to split](#tilkov-2015-hard-to-split) holds it is "extremely hard", and Fowler himself grants in [Fowler 2015 Monolith First, can't be broken apart](#fowler-2015-monolith-first-cant-be-broken-apart) that most systems "can't be sensibly broken apart", while [Lewis and Fowler 2014, in-process interface](#lewis-and-fowler-2014-in-process-interface) warns that a good in-process interface "is usually not a good service interface".
- **Are microservices a form of SOA?** [Lewis and Fowler 2014, SOA means too many things](#lewis-and-fowler-2014-soa-means-too-many-things) holds that what is usually called SOA is "significantly different" from the style, and [Lewis and Fowler 2014, reject the SOA label](#lewis-and-fowler-2014-reject-the-soa-label) reports that some advocates reject the label; [Lewis and Fowler 2014, fine grained SOA](#lewis-and-fowler-2014-fine-grained-soa) records Netflix calling it "fine grained SOA", and [Richardson 2026 Microservice Architecture, service-oriented](#richardson-2026-microservice-architecture-service-oriented) lists Amazon's move to "a service-oriented architecture" as a known use of microservices.
- **Is scaling parts apart a reason to choose microservices?** [Richardson 2026 Microservice Architecture, segregate by characteristics](#richardson-2026-microservice-architecture-segregate-by-characteristics) counts scalability among the forces for splitting, and [Lewis and Fowler 2014, scaling](#lewis-and-fowler-2014-scaling) names scaling the whole monolith as a frustration; [Fowler 2015 Trade-Offs, selective scaling](#fowler-2015-trade-offs-selective-scaling) cannot recall "a decent experience report" that selective scaling beats copying the whole application.
- **Is microservices the default?** [Lewis and Fowler 2014, becoming the default](#lewis-and-fowler-2014-becoming-the-default) reports that for many of their colleagues it was "becoming the default style" in 2014; a year later [Fowler 2015 Premium, primary guideline](#fowler-2015-premium-primary-guideline) holds that "The majority" of systems "should be built as a single monolithic application", and [Richardson 2026 Home, monolith is not an anti-pattern](#richardson-2026-home-monolith-is-not-an-anti-pattern) calls the monolith "a good choice for small teams and small projects".
