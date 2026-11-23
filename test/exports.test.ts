import assert from "node:assert/strict";
import { test } from "node:test";
import { lineAt, readSourceFiles } from "./support/source-files.ts";

const EXPORT = /^export (?:const|function|type|interface|class) (\w+)/gm;
const NAMED_IMPORT = /^(?:import|export)\s+(?:type\s+)?\{([^}]*)\}\s*from/gm;

// commit-structure.md, orphan rule: every export has a production user, not only a test.
test("every export under scripts/ is imported by another production file", () => {
  const files = readSourceFiles("scripts");
  const importedBy = new Map<string, Set<string>>();
  for (const { path, text } of files) {
    for (const [, names] of text.matchAll(NAMED_IMPORT)) {
      for (const name of names!.split(",").map((part) => part.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0]!)) {
        if (name) importedBy.set(name, (importedBy.get(name) ?? new Set()).add(path));
      }
    }
  }

  const orphans = files.flatMap(({ path, text }) =>
    [...text.matchAll(EXPORT)]
      .filter(([, name]) => [...(importedBy.get(name!) ?? [])].every((importer) => importer === path))
      .map((match) => `${path}:${lineAt(text, match.index)}: ${match[1]} has no production importer`),
  );

  assert.deepEqual(orphans, []);
});
