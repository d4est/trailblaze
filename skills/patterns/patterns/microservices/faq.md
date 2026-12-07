# FAQ: Microservices

Side questions only. An answer that would change the choice is in the README instead.

## Where does the name come from?

A workshop of software architects near Venice discussed the term "microservice" in May 2011[^venice-workshop], and the same group settled on "microservices" as the name in May 2012[^named-in-2012]. The name has led to an unfortunate focus on the size of a service, and to arguments about what counts as "micro"[^size].

## How many characteristics must a system have to count as microservices?

There is no count. Lewis and Fowler list common characteristics and expect most microservice architectures to show most of them, not all[^characteristics]. Independent deployment is part of the definition[^coordinated-deployments].

## Does each service need its own database server?

No. Each service keeps its data private, reached only through its API[^private-data], but that needs no database server per service[^no-server-per-service]: a different database user for each service, with grants, keeps the data apart[^grants].

[^venice-workshop]: [Lewis and Fowler 2014, Venice workshop](sources.md#lewis-and-fowler-2014-venice-workshop)
[^named-in-2012]: [Lewis and Fowler 2014, named in 2012](sources.md#lewis-and-fowler-2014-named-in-2012)
[^size]: [Lewis and Fowler 2014, size](sources.md#lewis-and-fowler-2014-size)
[^characteristics]: [Lewis and Fowler 2014, characteristics](sources.md#lewis-and-fowler-2014-characteristics)
[^coordinated-deployments]: [Fowler 2015 Trade-Offs, coordinated deployments](sources.md#fowler-2015-trade-offs-coordinated-deployments)
[^private-data]: [Richardson 2026 Database per service, private data](sources.md#richardson-2026-database-per-service-private-data)
[^no-server-per-service]: [Richardson 2026 Database per service, no server per service](sources.md#richardson-2026-database-per-service-no-server-per-service)
[^grants]: [Richardson 2026 Database per service, grants](sources.md#richardson-2026-database-per-service-grants)
