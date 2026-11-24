import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { runEvals, runEvalsWithFakeClaude, validPattern, writeSkillFolder } from "./support/skill-folder.ts";
import type { StubAction } from "./support/stub-agent.ts";

const EVALS = "evals.yaml";

const SECOND_ADAPTER = "Billing talks to Stripe, and we now add a second payment provider. How should the code meet them?";
const TINY_SCRIPT = "A 200-line script reads a CSV and prints a total. Should we split it into services?";

const EVAL_CASES = `- id: second-adapter
  prompt: ${SECOND_ADAPTER}
  expect:
    edges: [hexagonal]
  avoid: [layered]
- id: tiny-script
  prompt: ${TINY_SCRIPT}
  expect:
    deployment: [none]
`;

/** Writes a decision table as the skill returns it, one row per question and choice. */
function decisionTable(rows: readonly (readonly [question: string, choice: string])[]): string {
  return [
    "Here is the decision.",
    "",
    "| Question | Choice | Force that admits it | Rejected (why) | Source |",
    "| --- | --- | --- | --- | --- |",
    ...rows.map(([question, choice]) => `| ${question} | ${choice} | a force | other (why) | Someone 2001 |`),
    "",
  ].join("\n");
}

/**
 * Runs the eval runner on hexagonal, layered, microservices and event-sourcing, the stub agent acting as given
 * for each prompt.
 *
 * @param evalCases - The eval file's YAML; by default the second-adapter and tiny-script cases.
 */
function runWithReplies(actionByPrompt: Record<string, StubAction>, runnerArguments: readonly string[] = [], evalCases = EVAL_CASES) {
  const skillFolder = writeSkillFolder({
    ...validPattern("hexagonal"),
    ...validPattern("layered", { question: "split", also_touches: [] }),
    ...validPattern("microservices", { question: "deployment", also_touches: [] }),
    ...validPattern("event-sourcing", { question: "data", also_touches: [] }),
    [EVALS]: evalCases,
  });
  const repliesFile = join(skillFolder, "replies.json");
  writeFileSync(repliesFile, JSON.stringify(actionByPrompt));
  return runEvals(skillFolder, EVALS, runnerArguments, repliesFile);
}

const RIGHT_REPLIES = {
  [SECOND_ADAPTER]: decisionTable([["edges", "hexagonal"], ["deployment", "none"]]),
  [TINY_SCRIPT]: decisionTable([["deployment", "none"]]),
};

test("a reply whose decision table matches every case scores 100%", () => {
  const result = runWithReplies(RIGHT_REPLIES);

  assert.equal(result.stdout, ["PASS second-adapter", "PASS tiny-script", "", "Routing evals: 2 of 2 cases passed (100%)", ""].join("\n"));
  assert.equal(result.exitCode, 0);
});

test("a wrong choice fails its case, naming the question, the choice and the acceptable answers", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: decisionTable([["deployment", "microservices"]]) });

  assert.equal(
    result.stdout,
    [
      "PASS second-adapter",
      'FAIL tiny-script: deployment: chose "microservices", expected one of none',
      "",
      "Routing evals: 1 of 2 cases passed (50%)",
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 0);
});

test("choosing an avoided pattern fails the case, even when every expected choice is right", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["edges", "hexagonal"], ["split", "layered"]]),
  });

  assert.match(result.stdout, /^FAIL second-adapter: split: chose "layered", which the case avoids$/m);
});

test("an avoided pattern fails the case even in a row whose question is not one of the seven", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["edges", "hexagonal"], ["layering", "layered"]]),
  });

  assert.match(result.stdout, /^FAIL second-adapter: chose "layered", which the case avoids$/m);
});

test("choices written as links to a pattern folder, or with a gloss, are read as their slug", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["**Edges**", "[Ports and adapters](patterns/hexagonal#core-rule)"]]),
    [TINY_SCRIPT]: decisionTable([["Deployment", "None: no force admits a split"]]),
  });

  assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
  const glossed = runWithReplies({ ...RIGHT_REPLIES, [SECOND_ADAPTER]: decisionTable([["edges", "Hexagonal (ports and adapters)"]]) });
  assert.match(glossed.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
});

test("a link to a pattern folder by any path, absolute, relative or file://, is read as its slug", () => {
  for (const url of [
    "/home/someone/trailblaze/skills/patterns/patterns/hexagonal/README.md",
    "skills/patterns/patterns/hexagonal/README.md#core-rule",
    "file:///home/someone/trailblaze/skills/patterns/patterns/hexagonal/README.md",
    "../patterns/hexagonal",
    "patterns/hexagonal?plain=1",
  ]) {
    const result = runWithReplies({ ...RIGHT_REPLIES, [SECOND_ADAPTER]: decisionTable([["edges", `[Ports and adapters](${url})`]]) });
    assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m, url);
  }
});

// A path can hold `patterns/` and still name no pattern folder: a file in the skill folder, which is
// also named `patterns` (such as combine.md), or a folder whose name ends in `patterns`.
test("a link to a file or folder that is not a pattern folder is read by its text", () => {
  for (const url of ["skills/patterns/combine.md", "../antipatterns/x/README.md"]) {
    const result = runWithReplies({ ...RIGHT_REPLIES, [SECOND_ADAPTER]: decisionTable([["edges", `[Ports and adapters](${url})`]]) });
    assert.match(result.stdout, /^FAIL second-adapter: edges: chose "ports-and-adapters", expected one of hexagonal$/m, url);
  }
});

test("a cell with two links to pattern folders is read as the first", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["edges", "[Hexagonal](patterns/hexagonal/README.md), not [Layered](patterns/layered/README.md)"]]),
  });

  assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
});

// The agent may name a rejected candidate after "None" (#22).
test("a cell that starts with none is read as none, even when it then links to a rejected candidate's pattern folder", () => {
  const oneOffScript = "A one-off script reads one CSV and prints a total. Should it get ports and adapters?";
  const evalCases = `- id: one-off-script\n  prompt: ${oneOffScript}\n  expect:\n    edges: [none]\n  avoid: [hexagonal]\n`;
  for (const cell of [
    "None: [Hexagonal](patterns/hexagonal/README.md) is overkill here",
    "none, [Hexagonal](patterns/hexagonal/README.md) has no second adapter",
    "**None.** [Hexagonal](patterns/hexagonal/README.md) would wait for a second adapter",
  ]) {
    const result = runWithReplies({ [oneOffScript]: decisionTable([["edges", cell]]) }, [], evalCases);
    assert.match(result.stdout, /^Routing evals: 1 of 1 cases passed \(100%\)$/m, cell);
  }
});

test("a cell whose first word only begins with none is read by its link", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["edges", "Nonetheless [Hexagonal](patterns/hexagonal/README.md)"]]),
  });

  assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
});

// Only a cell that starts with none is none (#22); the word later in the cell leaves the link to decide.
test("a cell that names none after its first word is read by its link", () => {
  const result = runWithReplies({
    ...RIGHT_REPLIES,
    [SECOND_ADAPTER]: decisionTable([["edges", "[Hexagonal](patterns/hexagonal/README.md), none of the others"]]),
  });

  assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
});

test("a choice is read from the cell's link to a pattern folder, a hyphenated slug whole, even after a link to a source", () => {
  const orderHistory = "Where does the order history live?";
  const evalCases = `- id: order-history\n  prompt: ${orderHistory}\n  expect:\n    data: [event-sourcing]\n`;
  for (const cell of [
    "[Event store](patterns/event-sourcing/README.md)",
    "[Fowler 2005](https://martinfowler.com/eaaDev/EventSourcing.html), then [Event store](patterns/event-sourcing/README.md)",
  ]) {
    const result = runWithReplies({ [orderHistory]: decisionTable([["data", cell]]) }, [], evalCases);
    assert.match(result.stdout, /^Routing evals: 1 of 1 cases passed \(100%\)$/m, cell);
  }
});

test("the default agent is claude with project settings only, and this working copy's plugin and its skills folder added", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [EVALS]: "- id: one\n  prompt: Where?\n  expect:\n    edges: [hexagonal]\n" });

  const { agentArguments } = runEvalsWithFakeClaude(skillFolder, EVALS);

  const repoRoot = resolve(import.meta.dirname, "..");
  assert.deepEqual(agentArguments, ["-p", "--setting-sources", "project", "--plugin-dir", repoRoot, "--add-dir", resolve(repoRoot, "skills"), "--no-session-persistence"]);
});

test("CONTRIBUTING.md names every flag of the default agent, so its account of a run keeps up with the command", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [EVALS]: "- id: one\n  prompt: Where?\n  expect:\n    edges: [hexagonal]\n" });

  const { agentArguments } = runEvalsWithFakeClaude(skillFolder, EVALS);

  const contributing = readFileSync(resolve(import.meta.dirname, "..", "CONTRIBUTING.md"), "utf8");
  const flags = agentArguments.filter((word) => word.startsWith("-"));
  assert.ok(flags.length > 0);
  for (const flag of flags) assert.match(contributing, new RegExp(`(?<![\\w-])${flag}(?![\\w-])`), flag);
});

test("an agent command after -- replaces the default unchanged, none of the default's flags added", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [EVALS]: "- id: one\n  prompt: Where?\n  expect:\n    edges: [hexagonal]\n" });

  const { agentArguments } = runEvalsWithFakeClaude(skillFolder, EVALS, ["claude", "exec", "--model", "x"]);

  assert.deepEqual(agentArguments, ["exec", "--model", "x"]);
});

test("question and choice cells with numbering or punctuation are read as the question and the choice", () => {
  const result = runWithReplies({
    [SECOND_ADAPTER]: decisionTable([["4. Edges:", "hexagonal"]]),
    [TINY_SCRIPT]: decisionTable([["Deployment", "None."]]),
  });
  const dashed = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: decisionTable([["deployment", "none-no force"]]) });

  assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
  assert.match(dashed.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m);
});

// "None." never reaches the strip, since a cell that starts with none is none before its text is read.
test("a choice written as text is read without a trailing full stop or exclamation mark", () => {
  for (const choice of ["Hexagonal.", "Hexagonal!"]) {
    const result = runWithReplies({ ...RIGHT_REPLIES, [SECOND_ADAPTER]: decisionTable([["edges", choice]]) });
    assert.match(result.stdout, /^Routing evals: 2 of 2 cases passed \(100%\)$/m, choice);
  }
});

test("a row with an empty choice fails the case, saying it names no choice", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: decisionTable([["deployment", " "]]) });

  assert.match(result.stdout, /^FAIL tiny-script: deployment: the row names no choice$/m);
});

// A row shorter than the header has no Choice cell at all, unlike a blank one.
test("a row with no Choice cell fails the case, saying it names no choice", () => {
  const reply = "| Question | Choice |\n| --- | --- |\n| deployment |\n";
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: reply });

  assert.match(result.stdout, /^FAIL tiny-script: deployment: the row names no choice$/m);
});

test("an expected question with no row fails the case", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [SECOND_ADAPTER]: decisionTable([["deployment", "none"]]) });

  assert.match(result.stdout, /^FAIL second-adapter: edges: the decision table has no row for this question$/m);
});

test("a reply with no decision table fails the case with the reason", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: "Keep it as one script." });

  assert.match(
    result.stdout,
    /^FAIL tiny-script: the reply holds no decision table \(a markdown table with Question and Choice columns\)$/m,
  );
});

test("an agent that runs past the timeout is stopped and fails its case", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: { hang: true } }, ["--timeout", "1"]);

  assert.equal(
    result.stdout,
    [
      "PASS second-adapter",
      "FAIL tiny-script: the agent gave no reply within 1 s",
      "",
      "Routing evals: 1 of 2 cases passed (50%)",
      "",
    ].join("\n"),
  );
});

test("an agent that exits with an error fails its case with the error", () => {
  const result = runWithReplies({ ...RIGHT_REPLIES, [TINY_SCRIPT]: { exitCode: 4, stderr: "rate limited\nretry later\n" } });

  assert.match(result.stdout, /^FAIL tiny-script: the agent exited with code 4: rate limited$/m);
});

// Floored, so a score just under the 90% bar never reads as 90%.
test("the overall percentage is rounded down", () => {
  const threeCases = [1, 2, 3].map((n) => `- id: case-${n}\n  prompt: Prompt ${n}\n  expect:\n    edges: [hexagonal]\n`).join("");
  const right = decisionTable([["edges", "hexagonal"]]);

  const result = runWithReplies({ "Prompt 1": right, "Prompt 2": right, "Prompt 3": "no table" }, [], threeCases);

  assert.match(result.stdout, /^Routing evals: 2 of 3 cases passed \(66%\)$/m);
});

test("an eval file with problems is reported and no agent is called", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [EVALS]: "- id: one\n  prompt: Where?\n  expect:\n    edges: [onion]\n" });

  const result = runEvals(skillFolder, EVALS, [], join(skillFolder, "no-such-file.json"));

  assert.equal(result.stdout, `${EVALS}:4: case 1: field "expect.edges": names pattern "onion", which has no folder under patterns/\n`);
  assert.equal(result.exitCode, 1);
});

test("an agent command that cannot start stops the run", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [EVALS]: "- id: one\n  prompt: Where?\n  expect:\n    edges: [hexagonal]\n" });

  const result = runEvals(skillFolder, EVALS, ["--", "trailblaze-no-such-agent", "-p"]);

  assert.equal(result.stdout, "");
  assert.equal(result.stderr, 'could not start the agent "trailblaze-no-such-agent": spawnSync trailblaze-no-such-agent ENOENT\n');
  assert.equal(result.exitCode, 1);
});
