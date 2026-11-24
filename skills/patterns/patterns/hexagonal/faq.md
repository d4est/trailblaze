# FAQ: Hexagonal

Side questions only. An answer that would change the choice is in the README instead.

## Why is it called hexagonal when "ports and adapters" is the clearer name?

Cockburn chose "Ports and Adapters" to make a clearer name[^clearer-name]. But he published the pattern first without that name; "hexagonal architecture" was catchier, the shape memorable and the name already in use, so it stuck[^catchier]. The number six carries no meaning: the shape leaves room to draw as many ports as needed[^number-six].

## How many ports should an application have?

What exactly a port is and is not is largely a matter of taste[^how-many-ports], and Cockburn sees no particular damage in choosing the "wrong" number of ports: "It doesn't appear that there is any particular damage"[^wrong-number]. On the weather system in his known uses, the team designed the interfaces by purpose rather than by technology[^by-purpose].

## Is Model-View-Controller a form of ports and adapters?

Partly: MVC and its relatives apply ports and adapters to the primary ports, the driving side, and not to the secondary ports[^mvc].

[^clearer-name]: [Cockburn 2020, clearer name](sources.md#cockburn-2020-clearer-name)
[^catchier]: [Cockburn 2020, catchier](sources.md#cockburn-2020-catchier)
[^number-six]: [Cockburn 2005, number six](sources.md#cockburn-2005-number-six)
[^how-many-ports]: [Cockburn 2005, how many ports](sources.md#cockburn-2005-how-many-ports)
[^wrong-number]: [Cockburn 2005, wrong number](sources.md#cockburn-2005-wrong-number)
[^by-purpose]: [Cockburn 2005, by purpose](sources.md#cockburn-2005-by-purpose)
[^mvc]: [Cockburn 2005, MVC](sources.md#cockburn-2005-mvc)
