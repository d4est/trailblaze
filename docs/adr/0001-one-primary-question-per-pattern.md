# One primary question per pattern

Patterns are routed by seven questions (deployment, communication, split, edges, inside, data, presentation), and each pattern has exactly one primary `question`; any other question it affects goes in `also_touches`. Combining patterns is expressed as a stack (one answer per question per place, nested where needed), never as a pattern with several equal questions, so the map lists each pattern once and two patterns never silently compete for the same question in the same place.

## Considered Options

- **Several equal questions per pattern**: rejected, it duplicates map entries and hides which pattern owns a question when two are combined.
- **Keep the five in-codebase questions plus one `system` bucket**: rejected, the bucket would mix unrelated system-level decisions.
