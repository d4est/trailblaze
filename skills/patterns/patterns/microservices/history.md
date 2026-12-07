# History: Microservices

The term "microservice" was discussed at a workshop of software architects near Venice in May 2011, to describe a common architectural style that many of them had been exploring[^venice-workshop]. In May 2012 the same group decided on "microservices" as the most appropriate name[^named-in-2012]. Adrian Cockcroft at Netflix was pioneering the style at web scale, describing it as "fine grained SOA"[^fine-grained-soa].

In 2014, James Lewis and Martin Fowler defined the style: a single application as a suite of small services, each in its own process, built around business capabilities and independently deployable[^definition][^independently-deployable]. They described the style by its common characteristics, which most microservice architectures share but not all have[^characteristics].

## How its meaning changed

- **From default to premium.** In 2014, for many of Lewis and Fowler's colleagues, the style was becoming the default for building enterprise applications[^becoming-the-default]. The same year, Fowler listed the competencies a team needs before it should consider the style[^baseline-competencies]. In 2015 he named the microservice premium, the complexity the style adds on its own account[^premium], and argued for building a new application as a monolith first[^monolith-first]. The same year, Stefan Tilkov held on Fowler's site that starting with a monolith is usually exactly the wrong thing to do[^dont-start-with-a-monolith].
- **The definition today.** Richardson's microservices.io defines the style as two or more services that are independently deployable and loosely coupled[^richardson-definition], and calls the monolith a good choice for small teams and small projects[^monolith-is-not-an-anti-pattern].

[^venice-workshop]: [Lewis and Fowler 2014, Venice workshop](sources.md#lewis-and-fowler-2014-venice-workshop)
[^named-in-2012]: [Lewis and Fowler 2014, named in 2012](sources.md#lewis-and-fowler-2014-named-in-2012)
[^fine-grained-soa]: [Lewis and Fowler 2014, fine grained SOA](sources.md#lewis-and-fowler-2014-fine-grained-soa)
[^definition]: [Lewis and Fowler 2014, definition](sources.md#lewis-and-fowler-2014-definition)
[^independently-deployable]: [Lewis and Fowler 2014, independently deployable](sources.md#lewis-and-fowler-2014-independently-deployable)
[^characteristics]: [Lewis and Fowler 2014, characteristics](sources.md#lewis-and-fowler-2014-characteristics)
[^becoming-the-default]: [Lewis and Fowler 2014, becoming the default](sources.md#lewis-and-fowler-2014-becoming-the-default)
[^baseline-competencies]: [Fowler 2014, baseline competencies](sources.md#fowler-2014-baseline-competencies)
[^premium]: [Fowler 2015 Premium, premium](sources.md#fowler-2015-premium-premium)
[^monolith-first]: [Fowler 2015 Monolith First, monolith first](sources.md#fowler-2015-monolith-first-monolith-first)
[^dont-start-with-a-monolith]: [Tilkov 2015, don't start with a monolith](sources.md#tilkov-2015-dont-start-with-a-monolith)
[^richardson-definition]: [Richardson 2026 Home, definition](sources.md#richardson-2026-home-definition)
[^monolith-is-not-an-anti-pattern]: [Richardson 2026 Home, monolith is not an anti-pattern](sources.md#richardson-2026-home-monolith-is-not-an-anti-pattern)
