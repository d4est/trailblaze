# History: CQRS

Command query separation came first. Bertrand Meyer coined the term in his book *Object Oriented Software Construction*[^coined-by-meyer]: a method is either a query, which returns a result and changes no observable state, or a command, which changes state and returns no value[^queries][^commands].

Young traces CQRS to Meyer's principle[^origins-in-cqs]. It was first considered an extension of it, and for a long time discussed simply as CQS at a higher level; after much confusion between the two it was deemed a different pattern[^cqs-at-a-higher-level], one that splits an object into two objects rather than separating its methods[^split-into-two-objects][^methods]. Young wrote it up in his *CQRS Documents* in 2010, together with event sourcing, which he calls its symbiotic partner[^symbiotic]. In a post the same year he insisted that CQRS is a simple pattern, not an architecture[^not-an-architecture], and not eventual consistency, eventing, messaging or event sourcing[^what-cqrs-is-not]. The sources read do not say who first used the name CQRS, or in which year.

Dahan's *Clarified CQRS* (2009) put collaboration and staleness forward as the two main driving forces behind the pattern[^collaboration-and-staleness]. Fowler wrote it up on his bliki in 2011, as a pattern he first heard described by Young[^first-heard-from-young], with a warning that for most systems it adds risky complexity[^risky-complexity]. Dahan followed the same year with *When to avoid CQRS*: most of the time[^most-of-the-time], since most people using it should not have[^shouldnt-have]. In 2012 he reported that he and Young both held CQRS is not meant to be the top-level architecture of a system[^not-the-top-level-architecture].

[^coined-by-meyer]: [Fowler 2005, coined by Meyer](sources.md#fowler-2005-coined-by-meyer)
[^queries]: [Fowler 2005, queries](sources.md#fowler-2005-queries)
[^commands]: [Fowler 2005, commands](sources.md#fowler-2005-commands)
[^origins-in-cqs]: [Young 2010 Documents, origins in CQS](sources.md#young-2010-documents-origins-in-cqs)
[^cqs-at-a-higher-level]: [Young 2010 Documents, CQS at a higher level](sources.md#young-2010-documents-cqs-at-a-higher-level)
[^split-into-two-objects]: [Young 2010 Documents, split into two objects](sources.md#young-2010-documents-split-into-two-objects)
[^methods]: [Fowler 2005, methods](sources.md#fowler-2005-methods)
[^symbiotic]: [Young 2010 Documents, symbiotic](sources.md#young-2010-documents-symbiotic)
[^not-an-architecture]: [Young 2010 Task Based UIs, not an architecture](sources.md#young-2010-task-based-uis-not-an-architecture)
[^what-cqrs-is-not]: [Young 2010 Task Based UIs, what CQRS is not](sources.md#young-2010-task-based-uis-what-cqrs-is-not)
[^collaboration-and-staleness]: [Dahan 2009, collaboration and staleness](sources.md#dahan-2009-collaboration-and-staleness)
[^first-heard-from-young]: [Fowler 2011, first heard from Young](sources.md#fowler-2011-first-heard-from-young)
[^risky-complexity]: [Fowler 2011, risky complexity](sources.md#fowler-2011-risky-complexity)
[^most-of-the-time]: [Dahan 2011 Avoid, most of the time](sources.md#dahan-2011-avoid-most-of-the-time)
[^shouldnt-have]: [Dahan 2011 Avoid, shouldn't have](sources.md#dahan-2011-avoid-shouldnt-have)
[^not-the-top-level-architecture]: [Dahan 2012, not the top-level architecture](sources.md#dahan-2012-not-the-top-level-architecture)
