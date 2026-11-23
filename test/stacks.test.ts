import assert from "node:assert/strict";
import { cpSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { readFixtureFile, runCheck, stackFile, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

const STACK = "stacks/layered-hexagonal.md";
const REPO_STACK_TEMPLATE = resolve(import.meta.dirname, "../skills/patterns/stacks/_template.md");

const hexagonalAndLayered = {
  ...validPattern("hexagonal"),
  ...validPattern("layered", { question: "split", also_touches: [] }),
};

/** Builds hexagonal and layered, with one stack file whose frontmatter is the given fields. */
function withStack(frontmatter: Record<string, unknown>) {
  return { ...hexagonalAndLayered, ...stackFile("layered-hexagonal", frontmatter) };
}

const VALID_STACK = {
  patterns: { edges: "hexagonal", split: "layered" },
  fits_when: ["one team ships one deployable", "the core outlives its adapters"],
};

test("a valid stack appears in the map's Common stacks table, its patterns in question order", () => {
  const skillFolder = writeSkillFolder(withStack(VALID_STACK));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
  assert.ok(
    readFixtureFile(skillFolder, "map.md").includes(
      [
        "## Common stacks",
        "",
        "Known-good combinations of patterns, at most one per question. Weigh each against the project's forces, as you would a pattern.",
        "",
        "| Stack | Patterns | Fits when |",
        "| --- | --- | --- |",
        "| [layered-hexagonal](stacks/layered-hexagonal.md) | split: [layered](patterns/layered/README.md); edges: [hexagonal](patterns/hexagonal/README.md) | one team ships one deployable; the core outlives its adapters |",
        "<!-- generated:end -->",
      ].join("\n"),
    ),
  );
});

test("a stack naming a pattern that does not exist fails", () => {
  const skillFolder = writeSkillFolder(withStack({ ...VALID_STACK, patterns: { split: "layered", edges: "onion" } }));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${STACK}:4: field "patterns.edges": names pattern "onion", which has no folder under patterns/\n`);
  assert.equal(result.exitCode, 1);
});

// ADR-0001: one answer per question per place. A pattern sits only under its own question, so two patterns
// of one question can never share a stack.
test("a stack listing a pattern under a question other than its primary one fails", () => {
  const skillFolder = writeSkillFolder(withStack({ ...VALID_STACK, patterns: { split: "hexagonal", edges: "hexagonal" } }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${STACK}:3: field "patterns.split": pattern "hexagonal" answers "edges", not "split"; list each pattern under its primary question\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a stack naming one question twice fails as invalid YAML", () => {
  const skillFolder = writeSkillFolder({
    ...hexagonalAndLayered,
    [STACK]: "---\npatterns:\n  edges: hexagonal\n  edges: layered\nfits_when: [one team]\n---\n",
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${STACK}:4: frontmatter is not valid YAML: Map keys must be unique at line 3, column 3:\n`);
  assert.equal(result.exitCode, 1);
});

test("a stack missing fits_when, or with an unknown question key, fails", () => {
  const skillFolder = writeSkillFolder(
    withStack({ patterns: { split: "layered", edges: "hexagonal", storage: "layered" }, fits_when: undefined }),
  );

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${STACK}:5: field "patterns": key "storage" must be one of deployment, communication, split, edges, inside, data, presentation`,
      `${STACK}:1: field "fits_when" is missing`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a stack of a single pattern fails, since a stack combines patterns", () => {
  const skillFolder = writeSkillFolder(withStack({ ...VALID_STACK, patterns: { edges: "hexagonal" } }));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${STACK}:3: field "patterns": must name at least two patterns\n`);
  assert.equal(result.exitCode, 1);
});

test("a stack file whose name is not a kebab-case slug fails", () => {
  const skillFolder = writeSkillFolder({ ...hexagonalAndLayered, ...stackFile("Layered_Hexagonal", VALID_STACK) });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "stacks/Layered_Hexagonal.md: the file name must be a kebab-case slug, such as layered-hexagonal.md\n");
  assert.equal(result.exitCode, 1);
});

test("the stack template is checked for its frontmatter but is not a stack of the map", () => {
  const skillFolder = writeSkillFolder(hexagonalAndLayered);
  mkdirSync(join(skillFolder, "stacks"));
  cpSync(REPO_STACK_TEMPLATE, join(skillFolder, "stacks/_template.md"));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
  assert.match(readFixtureFile(skillFolder, "map.md"), /No stack declared yet\./);
});

// Reported together, so fixing one round does not reveal another.
test("a misplaced pattern is reported in the same run as a schema problem of its stack", () => {
  const skillFolder = writeSkillFolder(withStack({ patterns: { split: "hexagonal" }, fits_when: undefined }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${STACK}:3: field "patterns.split": pattern "hexagonal" answers "edges", not "split"; list each pattern under its primary question`,
      `${STACK}:3: field "patterns": must name at least two patterns`,
      `${STACK}:1: field "fits_when" is missing`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});
