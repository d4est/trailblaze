# Claim-level citations with a draft/reviewed gate

Every non-obvious claim in a pattern's guidance is footnoted to an entry in its `sources.md`, which holds a verbatim quote with its location and a source status (`verified`, `secondary`, `from-memory`). A pattern may be `draft` with from-memory claims, but becomes `reviewed` only when none remain, checked in CI. We chose this so the community can check and correct each claim on its own; a reference list at the end of a page cannot show which sentence rests on which source, and retrofitting citations later costs far more than writing them as we go.

## Considered Options

- **Ban from-memory claims outright**: rejected, it stalls drafting of claims we believe but have not yet traced to the primary text.
- **Reference list per pattern, no claim-level citations**: rejected, readers cannot verify individual claims.
