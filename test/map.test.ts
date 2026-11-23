import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  readFixtureFile,
  runBuildMap,
  runCheck,
  SKELETON_MAP,
  validPattern,
  writeSkillFolder,
} from "./support/skill-folder.ts";

const GENERATED_FOR_HEXAGONAL_AND_LAYERED = `<!-- generated:start -->
<!-- Built by \`npm run build:map\` from pattern frontmatter and stack files: edit those, not this block. -->

## Patterns by question

### deployment

No pattern answers this question yet.

### communication

No pattern answers this question yet.

### split

| Pattern | Kind | Enters when | Avoid when | Also touches | Status |
| --- | --- | --- | --- | --- | --- |
| [layered](patterns/layered/README.md) | pattern | a team splits work by technical concern | requests cut across every layer | — | reviewed |

### edges

| Pattern | Kind | Enters when | Avoid when | Also touches | Status |
| --- | --- | --- | --- | --- | --- |
| [hexagonal](patterns/hexagonal/README.md) | pattern | a second adapter exists; tests need the core without I/O | only one adapter will ever exist | inside | draft |

### inside

No pattern answers this question yet.

### data

No pattern answers this question yet.

### presentation

No pattern answers this question yet.

## Conflicts

Patterns that answer one question in incompatible ways: never both in one place.

| Pattern | Conflicts with |
| --- | --- |
| [layered](patterns/layered/README.md) | [hexagonal](patterns/hexagonal/README.md) |

## Nesting

Patterns that sit inside another as a black box behind its interface.

| Pattern | Nests in |
| --- | --- |
| [hexagonal](patterns/hexagonal/README.md) | [layered](patterns/layered/README.md) |

## Common stacks

Known-good combinations of patterns, at most one per question. Weigh each against the project's forces, as you would a pattern.

No stack declared yet.
<!-- generated:end -->`;

const hexagonalAndLayered = {
  ...validPattern("hexagonal", {
    enters_when: ["a second adapter exists", "tests need the core without I/O"],
    nests_in: ["layered"],
  }),
  ...validPattern("layered", {
    question: "split",
    also_touches: [],
    enters_when: ["a team splits work by technical concern"],
    avoid_when: ["requests cut across every layer"],
    conflicts_with: ["hexagonal"],
    status: "reviewed",
  }),
};

test("the map builder writes tables by question, conflicts and nesting from frontmatter", () => {
  const skillFolder = writeSkillFolder({ ...hexagonalAndLayered, "map.md": SKELETON_MAP });

  const build = runBuildMap(skillFolder);

  assert.equal(build.exitCode, 0, build.stdout + build.stderr);
  assert.equal(readFixtureFile(skillFolder, "map.md"), `# Map\n\n${GENERATED_FOR_HEXAGONAL_AND_LAYERED}\n`);
});

test("the map builder keeps the hand-written text outside the markers byte for byte", () => {
  const before = "# Map  \r\n\r\nStart here:\t[hexagonal](patterns/hexagonal/README.md)\n\n\n";
  const after = "\n\n## Symptoms\n\n| Symptom | Candidates |\n|-|-|\n| pain | x |\n\nno final newline";
  const skillFolder = writeSkillFolder({
    ...hexagonalAndLayered,
    "map.md": `${before}<!-- generated:start -->\nstale\n<!-- generated:end -->${after}`,
  });

  runBuildMap(skillFolder);

  assert.equal(readFixtureFile(skillFolder, "map.md"), `${before}${GENERATED_FOR_HEXAGONAL_AND_LAYERED}${after}`);
});

test("a stale map fails as out of date, and passes once rebuilt", () => {
  const skillFolder = writeSkillFolder(hexagonalAndLayered);
  writeFileSync(join(skillFolder, "patterns/hexagonal/README.md"), validPattern("hexagonal")["patterns/hexagonal/README.md"]!);

  const stale = runCheck(skillFolder);
  runBuildMap(skillFolder);
  const rebuilt = runCheck(skillFolder);

  assert.equal(stale.stdout, "map.md:3: map out of date: run `npm run build:map` and commit the result\n");
  assert.equal(stale.exitCode, 1);
  assert.equal(rebuilt.stdout, "");
  assert.equal(rebuilt.exitCode, 0);
});

test("a hand-written link to a pattern that does not exist fails with file and line", () => {
  const skillFolder = writeSkillFolder({
    ...validPattern("hexagonal"),
    "map.md": SKELETON_MAP.replace("# Map\n", "# Map\n\nSee [onion](patterns/onion/README.md) or [hexagonal](patterns/hexagonal/README.md).\n"),
  });
  runBuildMap(skillFolder);

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, 'map.md:3: names pattern "onion", which has no folder under patterns/\n');
  assert.equal(result.exitCode, 1);
});

test("a map without the generated markers fails, and the builder refuses to write it", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), "map.md": "# Map\n" });

  const build = runBuildMap(skillFolder);
  const result = runCheck(skillFolder);

  const message = "map.md: needs a <!-- generated:start --> line followed by a <!-- generated:end --> line\n";
  assert.equal(build.stdout, message);
  assert.equal(build.exitCode, 1);
  assert.equal(readFixtureFile(skillFolder, "map.md"), "# Map\n");
  assert.equal(result.stdout, message);
  assert.equal(result.exitCode, 1);
});

test("frontmatter naming a pattern that does not exist fails", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal", { conflicts_with: ["onion"] }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    'patterns/hexagonal/README.md:14: field "conflicts_with": names pattern "onion", which has no folder under patterns/\n',
  );
  assert.equal(result.exitCode, 1);
});
