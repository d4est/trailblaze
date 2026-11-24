import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { scoreReply } from "../scripts/routing-eval/score-reply.ts";

const EXAMPLE_TABLE = /^```markdown\n([\s\S]*?)^```$/m;

// SKILL.md teaches the decision table that the eval runner scores: the two must keep one format.
test("the eval scorer reads SKILL.md's example decision table as edges: hexagonal and data: none", () => {
  const example = EXAMPLE_TABLE.exec(readFileSync("skills/patterns/SKILL.md", "utf8"))?.[1];
  assert.ok(example, "SKILL.md holds no ```markdown example table");

  const reasons = scoreReply({ id: "skill-example", prompt: "", expect: { edges: ["hexagonal"], data: ["none"] } }, example);

  assert.deepEqual(reasons, []);
});
