import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

test("a skill folder whose patterns all have valid frontmatter passes", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), ...validPattern("layered") });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a question that is not one of the seven fails, naming the file, line and field", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal", { question: "storage" }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    'patterns/hexagonal/README.md:5: field "question": must be one of deployment, communication, split, edges, inside, data, presentation\n',
  );
  assert.equal(result.exitCode, 1);
});

test("an id that differs from its folder name fails", () => {
  const misplaced = validPattern("ports-and-adapters");
  const skillFolder = writeSkillFolder({
    "patterns/hexagonal/README.md": misplaced["patterns/ports-and-adapters/README.md"]!,
    "patterns/hexagonal/faq.md": misplaced["patterns/ports-and-adapters/faq.md"]!,
    "patterns/hexagonal/sources.md": misplaced["patterns/ports-and-adapters/sources.md"]!,
  });

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    'patterns/hexagonal/README.md:2: field "id": "ports-and-adapters" must equal its folder name "hexagonal"\n',
  );
  assert.equal(result.exitCode, 1);
});

// Reported with the schema's problems, so fixing one round does not reveal another.
test("a wrong id is reported together with the other frontmatter problems", () => {
  const misplaced = validPattern("ports-and-adapters", { kind: "layer" });
  const skillFolder = writeSkillFolder({
    "patterns/hexagonal/README.md": misplaced["patterns/ports-and-adapters/README.md"]!,
    "patterns/hexagonal/faq.md": misplaced["patterns/ports-and-adapters/faq.md"]!,
    "patterns/hexagonal/sources.md": misplaced["patterns/ports-and-adapters/sources.md"]!,
  });

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      'patterns/hexagonal/README.md:2: field "id": "ports-and-adapters" must equal its folder name "hexagonal"',
      'patterns/hexagonal/README.md:4: field "kind": must be one of style, pattern, design',
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("also_touches repeating the primary question fails", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal", { also_touches: ["inside", "edges"] }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    'patterns/hexagonal/README.md:8: field "also_touches.1": repeats the primary question "edges"; list only other questions\n',
  );
  assert.equal(result.exitCode, 1);
});

// A misspelt field would otherwise be ignored, leaving the field it was meant to be silently absent.
test("a misspelt field fails as unknown, and the field it was meant to be as missing", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal", { conflicts_with: undefined, conflict_with: [] }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      'patterns/hexagonal/README.md:1: field "conflicts_with" is missing',
      'patterns/hexagonal/README.md:17: field "conflict_with" is not a pattern field',
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a pattern folder without a README fails", () => {
  const skillFolder = writeSkillFolder({ "patterns/hexagonal/faq.md": "# FAQ\n" });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "patterns/hexagonal: pattern folder has no README.md\n");
  assert.equal(result.exitCode, 1);
});

test("a README that does not open with frontmatter fails", () => {
  const skillFolder = writeSkillFolder({ "patterns/hexagonal/README.md": "# Hexagonal\n" });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "patterns/hexagonal/README.md:1: README.md must open with frontmatter between --- lines\n");
  assert.equal(result.exitCode, 1);
});
