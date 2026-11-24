import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

const EVALS = "evals.yaml";
const QUESTION_LIST = "deployment, communication, split, edges, inside, data, presentation";

const hexagonalAndLayered = {
  ...validPattern("hexagonal"),
  ...validPattern("layered", { question: "split", also_touches: [] }),
};

/** Checks hexagonal and layered against an eval file holding the given YAML. */
function checkEvals(evalYaml: string) {
  return runCheck(writeSkillFolder({ ...hexagonalAndLayered, [EVALS]: evalYaml }), EVALS);
}

const VALID_CASE = `- id: ports-for-a-second-adapter
  prompt: Our billing code talks to Stripe, and we now add a second payment provider. How should the code meet them?
  expect:
    edges: [hexagonal]
    deployment: [none]
  avoid: [layered]
`;

test("an eval file whose cases name existing patterns, or none, passes", () => {
  const result = checkEvals(`${VALID_CASE}- id: no-force-no-split
  prompt: A 200-line script reads a CSV and prints a total. Should we split it up?
  expect:
    split: [none, layered]
`);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("an unknown question key under expect fails, naming the case and the key", () => {
  const result = checkEvals(`${VALID_CASE}- id: unknown-question
  prompt: Where should the ports go?
  expect:
    ports: [hexagonal]
`);

  assert.equal(result.stdout, `${EVALS}:10: case 2: field "expect": key "ports" must be one of ${QUESTION_LIST}\n`);
  assert.equal(result.exitCode, 1);
});

test("a case id used twice fails on the second case", () => {
  const result = checkEvals(`${VALID_CASE}${VALID_CASE}`);

  assert.equal(result.stdout, `${EVALS}:7: case 2: field "id": "ports-for-a-second-adapter" is already the id of case 1\n`);
  assert.equal(result.exitCode, 1);
});

test("an empty expect fails, since a case must test at least one question", () => {
  const result = checkEvals(`- id: nothing-expected
  prompt: Anything?
  expect: {}
`);

  assert.equal(result.stdout, `${EVALS}:3: case 1: field "expect": must name at least one question\n`);
  assert.equal(result.exitCode, 1);
});

test("a case expecting or avoiding a pattern that does not exist fails", () => {
  const result = checkEvals(`- id: missing-patterns
  prompt: Where should the ports go?
  expect:
    edges: [hexagonal, onion]
  avoid: [microservices]
`);

  assert.equal(
    result.stdout,
    [
      `${EVALS}:4: case 1: field "expect.edges": names pattern "onion", which has no folder under patterns/`,
      `${EVALS}:5: case 1: field "avoid": names pattern "microservices", which has no folder under patterns/`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

// The decision table lists a pattern under its primary question, so a case expecting it elsewhere could never pass.
test("a case expecting a pattern under a question other than its primary one fails", () => {
  const result = checkEvals(`- id: misplaced
  prompt: How should we split the codebase?
  expect:
    split: [hexagonal]
`);

  assert.equal(
    result.stdout,
    `${EVALS}:4: case 1: field "expect.split": pattern "hexagonal" answers "edges", not "split"; expect each pattern under its primary question\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a case both expecting and avoiding one pattern fails", () => {
  const result = checkEvals(`- id: contradiction
  prompt: Where should the ports go?
  expect:
    edges: [hexagonal]
  avoid: [hexagonal]
`);

  assert.equal(result.stdout, `${EVALS}:5: case 1: field "avoid": "hexagonal" is also an expected answer\n`);
  assert.equal(result.exitCode, 1);
});

test("an unknown case field, a missing prompt and an id that is not kebab-case fail together", () => {
  const result = checkEvals(`- id: Ports_Case
  expect:
    edges: [hexagonal]
  notes: why this case exists
`);

  assert.equal(
    result.stdout,
    [
      `${EVALS}:1: case 1: field "id": must be a kebab-case slug`,
      `${EVALS}:1: case 1: field "prompt" is missing`,
      `${EVALS}:4: case 1: field "notes" is not an eval case field`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("an eval file that is not a list of cases fails", () => {
  const result = checkEvals("cases:\n  - id: one\n");

  assert.equal(result.stdout, `${EVALS}:1: the eval file must be a list of cases\n`);
  assert.equal(result.exitCode, 1);
});

test("an empty list of cases passes", () => {
  const result = checkEvals("[]\n");

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a missing eval file fails", () => {
  const result = runCheck(writeSkillFolder(hexagonalAndLayered), EVALS);

  assert.equal(result.stdout, `${EVALS}: is missing\n`);
  assert.equal(result.exitCode, 1);
});
