import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { test } from "node:test";
import { runBuildMap, runCheck, SKELETON_MAP, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

const README = "patterns/hexagonal/README.md";

/** Builds the hexagonal fixture with one sentence of its TL;DR replaced, so the line number of the link is fixed. */
function hexagonalSaying(sentence: string, files = validPattern("hexagonal")) {
  return { ...files, [README]: files[README]!.replace("## TL;DR\n\nText.\n", `## TL;DR\n\n${sentence}\n`) };
}

test("relative links to files and headings that exist pass, and links to the web are not followed", () => {
  const skillFolder = writeSkillFolder({
    ...hexagonalSaying(
      "See [the FAQ](faq.md#is-it-worth-it-for-a-small-app), [layered](../layered/README.md), [examples](examples/), [web](https://example.org/x) and [above](#tldr).",
    ),
    ...validPattern("layered", { question: "split", also_touches: [] }),
    "patterns/hexagonal/examples/README.md": "# Examples\n",
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a relative link to a file that does not exist fails with file and line", () => {
  const skillFolder = writeSkillFolder(hexagonalSaying("See [the history](histroy.md)."));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}:24: link "histroy.md" points to no file\n`);
  assert.equal(result.exitCode, 1);
});

test("a relative link to a pattern folder that does not exist names the missing pattern", () => {
  const skillFolder = writeSkillFolder(hexagonalSaying("It stacks with [onion](../onion/README.md)."));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}:24: names pattern "onion", which has no folder under patterns/\n`);
  assert.equal(result.exitCode, 1);
});

test("links in code and reference links are told apart: code is skipped, a broken definition fails", () => {
  const skillFolder = writeSkillFolder(
    hexagonalSaying("Write `[x](missing.md)` like [this][ref].\n\n```md\n[y](missing.md)\n```\n\n[ref]: gone.md"),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}:30: link "gone.md" points to no file\n`);
  assert.equal(result.exitCode, 1);
});

test("links in files outside the pattern folders are checked too", () => {
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), "SKILL.md": "# Patterns\n\nRead [combine](combine.md).\n" });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, 'SKILL.md:3: link "combine.md" points to no file\n');
  assert.equal(result.exitCode, 1);
});

test("a link whose # part names no heading of its target fails, in another file or in the same one", () => {
  const skillFolder = writeSkillFolder(hexagonalSaying("See [the FAQ](faq.md#is-it-worth-it) and [above](#tl-dr)."));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${README}:24: link "faq.md#is-it-worth-it" names no heading of faq.md`,
      `${README}:24: link "#tl-dr" names no heading of this file`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

// Single-skill installers ship only the skill folder (spec #1), so such a link breaks once installed.
test("a relative link that leaves the skill folder fails, even when its target exists", () => {
  // The link climbs out of the skill folder and back into it, so its target exists.
  const skillFolder = writeSkillFolder(validPattern("hexagonal"));
  const url = `../../../${basename(skillFolder)}/map.md`;
  writeFileSync(join(skillFolder, README), hexagonalSaying(`See [the map](${url}).`)[README]!);

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${README}:24: link "${url}" points outside the skill folder, which single-skill installs ship alone\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a link into the pattern template from outside it fails, since the template is not a pattern", () => {
  const skillFolder = writeSkillFolder({
    ...validPattern("hexagonal"),
    ...validPattern("_template", { id: "slug" }),
    "map.md": SKELETON_MAP.replace("# Map\n", "# Map\n\nStart from [the template](patterns/_template/README.md).\n"),
  });
  runBuildMap(skillFolder);

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, 'map.md:3: link "patterns/_template/README.md" points to the template, which is not a pattern\n');
  assert.equal(result.exitCode, 1);
});

// Copied from the anchors GitHub rendered for these headings in the pushed template README and the
// skill's sources.md.
test("a link's # part matches the anchor GitHub renders, punctuation dropped and each space kept as a hyphen", () => {
  const skillFolder = writeSkillFolder({
    ...hexagonalSaying(
      "See [a](examples/README.md#tldr), [b](examples/README.md#enters-when--avoid-when), [c](examples/README.md#adopt--exit) and [d](examples/README.md#cockburn-2005-ports).",
    ),
    "patterns/hexagonal/examples/README.md":
      "# Examples\n\n## TL;DR\n\n## Enters when / Avoid when\n\n## Adopt / exit\n\n### Cockburn 2005, ports\n",
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

// Headings, such as FAQ questions and entry headings, often hold several punctuation marks, a name such
// as C++ holds symbols, an accent may be written as its own mark after the letter, and a heading that
// differs from an earlier one only by punctuation repeats its anchor.
test("a link's # part drops every character of a heading but letters (non-ASCII ones too), accent marks, digits, spaces, hyphens and underscores, and names repeats of an anchor with -1, -2", () => {
  const skillFolder = writeSkillFolder({
    ...hexagonalSaying(
      "See [a](examples/README.md#dependency-cruiser-2026-forbidden), [b](examples/README.md#snake_case-names), [c](examples/README.md#café-notes), [d](examples/README.md#cockburn-2005-ports-draft), [e](examples/README.md#c-notes), [f](examples/README.md#notes), [g](examples/README.md#notes-1), [h](examples/README.md#notes-2) and [i](examples/README.md#cafe\u0301-menu).",
    ),
    "patterns/hexagonal/examples/README.md":
      "# Examples\n\n### dependency-cruiser 2026, forbidden\n\n## snake_case names\n\n## Café notes\n\n## Cockburn 2005, ports (draft)\n\n## C++ notes\n\n## Notes\n\n## Notes!\n\n## Notes\n\n## Cafe\u0301 menu\n",
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

// #23: GitHub (github-slugger) never gives two headings one anchor. "Notes 1" after a repeated "Notes"
// finds notes-1 taken, and a second "Draft", after "Draft 1" and "Draft", finds draft-1 taken.
test("a repeated heading skips a numbered anchor another heading already has, so every heading of a file gets its own anchor", () => {
  const skillFolder = writeSkillFolder({
    ...hexagonalSaying(
      "See [a](examples/README.md#notes), [b](examples/README.md#notes-1), [c](examples/README.md#notes-1-1), [d](examples/README.md#draft-1), [e](examples/README.md#draft) and [f](examples/README.md#draft-2).",
    ),
    "patterns/hexagonal/examples/README.md":
      "# Examples\n\n## Notes\n\n## Notes\n\n## Notes 1\n\n## Draft 1\n\n## Draft\n\n## Draft\n",
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});
