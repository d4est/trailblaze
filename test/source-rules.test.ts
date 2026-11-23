import assert from "node:assert/strict";
import { test } from "node:test";
import { lineAt, readSourceFiles } from "./support/source-files.ts";

// This file holds the patterns it bans, so it does not scan itself.
const files = readSourceFiles("scripts", "test").filter(({ path }) => path !== "test/source-rules.test.ts");

const DOC_COMMENT_BEFORE_FUNCTION = /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*(?:export\s+)?function\s+\w+\s*(?:<[^>]*>)?\s*\(([^)]*)\)/g;
const PARAMETER_NAME = /(?:^|[,(])\s*(\w+)\??\s*[:=]/g;

// code-comments.md C7: a comment names a parameter through @param or by its role, never in backticks.
test("doc comments never name a parameter in backticks", () => {
  const breaches = files.flatMap(({ path, text }) =>
    [...text.matchAll(DOC_COMMENT_BEFORE_FUNCTION)].flatMap((match) => {
      const parameters = new Set([...`(${match[2]}`.matchAll(PARAMETER_NAME)].map(([, name]) => name));
      return [...match[1]!.matchAll(/`(\w+)`/g)]
        .filter(([, word]) => parameters.has(word))
        .map(([, word]) => `${path}:${lineAt(text, match.index)}: names parameter \`${word}\` in backticks`);
    }),
  );

  assert.deepEqual(breaches, []);
});

// naming.md N3: full words; the glossary lists no abbreviation for "directory".
test("identifiers spell out directory", () => {
  const breaches = files.flatMap(({ path, text }) =>
    [...text.matchAll(/\b\w*Dirs?\b/g)].map((match) => `${path}:${lineAt(text, match.index)}: ${match[0]}`),
  );

  assert.deepEqual(breaches, []);
});

// code-comments.md C10: a TODO points at the issue that tracks the missing work.
test("every TODO names its issue", () => {
  const breaches = files.flatMap(({ path, text }) =>
    [...text.matchAll(/\bTODO\b(?!\(#\d+\))/g)].map((match) => `${path}:${lineAt(text, match.index)}: TODO without (#<issue>)`),
  );

  assert.deepEqual(breaches, []);
});
