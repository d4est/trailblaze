# trailblaze

> **Moved:** trailblaze now lives in [d4est/rig](https://github.com/d4est/rig/tree/main/plugins/trailblaze), with its history and issues. Install it with `/plugin marketplace add d4est/rig` and `/plugin install trailblaze@d4est`. This repo is archived.

Sourced guidance, chosen by forces, open to correction.

trailblaze is a knowledge base for coding decisions, published as one Claude Code plugin. Its first topic is architecture and design patterns, shipped as the `patterns` skill: the agent reads a map, opens only the few patterns a decision touches, weighs them against the project's forces, and answers with a decision table whose every claim points to a source.

## Install

As a Claude Code plugin, with every topic and managed updates:

```
/plugin marketplace add d4est/trailblaze
/plugin install trailblaze@trailblaze
```

The skill then shows up as `trailblaze:patterns`.

## Working on trailblaze

Node 24 and npm. After cloning, run `npm ci` and `git config core.hooksPath .githooks`, so every commit first runs what CI runs: the type check, the tests, `npm run check` and `npm run check:version` (a content-only commit skips the first two; see CONTRIBUTING). [CONTRIBUTING](CONTRIBUTING.md) says where content goes, how sources are cited, and how to run the check and the routing evals.

## Licenses

- Content (everything under `skills/`: patterns, the map, stacks) and evals: [CC BY-SA 4.0](LICENSE-CONTENT).
- Code (scripts, tests, CI): [MIT](LICENSE).

Decisions behind the project are recorded in [`docs/adr/`](docs/adr/), and its terms in [`GLOSSARY.md`](GLOSSARY.md).
