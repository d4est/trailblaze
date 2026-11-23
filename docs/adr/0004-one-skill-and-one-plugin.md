# One skill for architecture and design patterns, one plugin for every topic

Architecture patterns and design patterns live in one skill. Design patterns answer the `inside` question, so the map routes them through an `inside` sub-map instead of a second skill. An agent then picks one skill for any design decision without first guessing whether the question is "architecture" or "design", a line that blurs in practice (a plugin system can be microkernel or strategy plus a registry), and both kinds share one template, one source policy and one CI.

The repository is one marketplace holding one plugin; each topic is one skill in that plugin, named by its topic: `patterns` now, `naming` and `comments` later, so the agent sees `trailblaze:patterns`. The plugin installs the whole set with managed updates; a single skill installs through skills.sh (`--skill=<name>`), the route mattpocock/skills runs on Claude Code, Codex and Copilot. The two routes are exclusive.

## Considered Options

- **Separate repositories or skills for design patterns**: rejected, the agent would have to choose between two overlapping skills, and the template, source rules and tooling would be duplicated.
- **One plugin per topic**: rejected for now, skills.sh already gives single-skill installs, and one plugin keeps one manifest and one version.
- **Plugin and skill with the same name**: rejected, the agent would see `name:name`.
- **Names already taken (`architecture-compass`, `compass`, `cairn`, `sextant`, `waymark`)**: rejected, published skills or plugins already use them and would collide on install or in search. The set is named `trailblaze`: trail blazes are marks earlier walkers leave on trees so later walkers can follow, as contributors leave sourced guidance here.
