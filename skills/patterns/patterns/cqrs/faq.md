# FAQ: CQRS

Side questions only. An answer that would change the choice is in the README instead.

## Where does the name come from?

CQRS stands for Command Query Responsibility Segregation[^first-heard-from-young]. Its command and query follow the vocabulary of command query separation[^split-the-conceptual-model], the principle Meyer named[^coined-by-meyer] and from which Young says CQRS originated[^origins-in-cqs].

## Does the read side have to be eventually consistent?

No. Eventual consistency is useful between separated models but no property of CQRS itself[^young-eventual-consistency], and the two models may share one database[^shared-or-separate-databases]. Where the stores are separate, most systems can let the query side be eventually consistent, while the command side keeps consistent data[^consistency].

## Does the command side still need query methods?

Few. Once reads go to the query side, domain objects no longer need to expose internal state, and repositories need few query methods, if any, beyond `GetById`[^getbyid].

[^first-heard-from-young]: [Fowler 2011, first heard from Young](sources.md#fowler-2011-first-heard-from-young)
[^split-the-conceptual-model]: [Fowler 2011, split the conceptual model](sources.md#fowler-2011-split-the-conceptual-model)
[^coined-by-meyer]: [Fowler 2005, coined by Meyer](sources.md#fowler-2005-coined-by-meyer)
[^origins-in-cqs]: [Young 2010 Documents, origins in CQS](sources.md#young-2010-documents-origins-in-cqs)
[^young-eventual-consistency]: [Young 2010 Task Based UIs, eventual consistency](sources.md#young-2010-task-based-uis-eventual-consistency)
[^shared-or-separate-databases]: [Fowler 2011, shared or separate databases](sources.md#fowler-2011-shared-or-separate-databases)
[^consistency]: [Young 2010 Documents, consistency](sources.md#young-2010-documents-consistency)
[^getbyid]: [Young 2010 Documents, GetById](sources.md#young-2010-documents-getbyid)
