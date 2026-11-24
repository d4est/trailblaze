# History: Hexagonal

Alistair Cockburn first drew the hexagon in 1994, and drew it again on a friend's board around 1998[^first-drawing]. He named the pattern Hexagonal Architecture in 1998, though by his own account he did not understand what the sides of the hexagon mean until 2005[^named-in-1998].

He wrote it up on Ward Cunningham's wiki as his response to the standard discussions of layered architecture[^layered-reply], treating the layered model as a special case of a more general one[^special-case]. In June 2005 he saw that the facets of the hexagon are ports and the objects between the two hexagons are adapters[^rename]. AWS dates the proposal to 2005[^proposed]. He chose "Ports and Adapters" to make a clearer name[^clearer-name], but "hexagonal architecture" was catchier, already in use and published first, so it stuck[^catchier].

## How its meaning changed

- **The sides.** On the wiki, Cockburn held that the asymmetries between the sides are not significant, and that the hexagon shows a symmetry otherwise not obvious[^symmetry]. The 2005 article already splits ports and adapters into primary (driving) and secondary (driven) in implementation[^driving-and-driven]. In 2020 he recalled that, implementing the pattern himself, he found that driver and driven adapters could not be the same[^driver-and-driven-differ].
- **The domain.** Maybe 2012 or so, the Domain-Driven Design people picked the pattern up, as Cockburn imagines it, to put a wall around the domain model and keep technology out of its way[^ddd]. In 2012, Martin's Clean Architecture listed hexagonal among the architectures it calls very similar[^martin-layers].

[^first-drawing]: [Cockburn 2020, first drawing](sources.md#cockburn-2020-first-drawing)
[^named-in-1998]: [Cockburn 2020, named in 1998](sources.md#cockburn-2020-named-in-1998)
[^layered-reply]: [Cockburn 2004 wiki, layered reply](sources.md#cockburn-2004-wiki-layered-reply)
[^special-case]: [Cockburn 2004 wiki, special case](sources.md#cockburn-2004-wiki-special-case)
[^rename]: [Cockburn 2005 wiki, rename](sources.md#cockburn-2005-wiki-rename)
[^proposed]: [AWS 2024, proposed](sources.md#aws-2024-proposed)
[^clearer-name]: [Cockburn 2020, clearer name](sources.md#cockburn-2020-clearer-name)
[^catchier]: [Cockburn 2020, catchier](sources.md#cockburn-2020-catchier)
[^symmetry]: [Cockburn 2004 wiki, symmetry](sources.md#cockburn-2004-wiki-symmetry)
[^driving-and-driven]: [Cockburn 2005, driving and driven](sources.md#cockburn-2005-driving-and-driven)
[^driver-and-driven-differ]: [Cockburn 2020, driver and driven differ](sources.md#cockburn-2020-driver-and-driven-differ)
[^ddd]: [Cockburn 2020, DDD](sources.md#cockburn-2020-ddd)
[^martin-layers]: [Martin 2012, layers](sources.md#martin-2012-layers)
