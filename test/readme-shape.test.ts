import assert from "node:assert/strict";
import { cpSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import {
  faqFile,
  FAQ_TITLES,
  patternReadme,
  README_SECTIONS,
  readFixtureFile,
  runBuildMap,
  runCheck,
  sourcesFile,
  validFrontmatter,
  validPattern,
  writeSkillFolder,
} from "./support/skill-folder.ts";

const README = "patterns/hexagonal/README.md";
const REPO_TEMPLATE = resolve(import.meta.dirname, "../skills/patterns/patterns/_template");

test("a README with two sections swapped fails, naming the expected order", () => {
  const swapped = [...README_SECTIONS];
  [swapped[2], swapped[3]] = [swapped[3]!, swapped[2]!];
  const skillFolder = writeSkillFolder(validPattern("hexagonal", {}, { sections: swapped }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${README}:34: sections out of order: expected ${README_SECTIONS.join(", ")}\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a README missing a section fails", () => {
  const skillFolder = writeSkillFolder(
    validPattern("hexagonal", {}, { sections: README_SECTIONS.filter((s) => s !== "Enforcement") }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}: missing section "Enforcement"\n`);
  assert.equal(result.exitCode, 1);
});

test("a README section that is not in the template fails", () => {
  const skillFolder = writeSkillFolder(
    validPattern("hexagonal", {}, { sections: [...README_SECTIONS.slice(0, 5), "Variants", ...README_SECTIONS.slice(5)] }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}:42: section "Variants" is not a README section\n`);
  assert.equal(result.exitCode, 1);
});

test("FAQ titles that differ from the faq.md headings fail", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal", {}, { faqTitles: [FAQ_TITLES[0]!, "Is it the same as onion?"] }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${README}:62: FAQ titles must match the faq.md headings: README lists "Is it worth it for a small app?", "Is it the same as onion?"; faq.md asks "Is it worth it for a small app?", "How does it relate to clean?"\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a pattern without faq.md fails", () => {
  const { "patterns/hexagonal/faq.md": _, ...withoutFaq } = validPattern("hexagonal");
  const skillFolder = writeSkillFolder(withoutFaq);

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "patterns/hexagonal/faq.md: is missing; every pattern answers its FAQ there\n");
  assert.equal(result.exitCode, 1);
});

test("headings inside code blocks are not taken for sections or FAQ questions", () => {
  const readme = patternReadme(validFrontmatter("hexagonal")).replace(
    "## Example\n\nText.\n",
    "## Example\n\n```md\n## Trade-offs\n```\n",
  );
  const faq = `${faqFile()}\n\`\`\`md\n## Not a question?\n\`\`\`\n`;
  const skillFolder = writeSkillFolder({ ...validPattern("hexagonal"), [README]: readme, "patterns/hexagonal/faq.md": faq });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("the template is checked for shape but is not a pattern of the map", () => {
  const skillFolder = writeSkillFolder(validPattern("hexagonal"));
  cpSync(REPO_TEMPLATE, join(skillFolder, "patterns/_template"), { recursive: true });
  runBuildMap(skillFolder);

  const result = runCheck(skillFolder);

  assert.deepEqual(readdirSync(REPO_TEMPLATE).sort(), ["README.md", "examples", "faq.md", "history.md", "sources.md"]);
  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
  assert.doesNotMatch(readFixtureFile(skillFolder, "map.md"), /_template/);
});

test("a template whose README drifts from the section order fails", () => {
  const skillFolder = writeSkillFolder({
    "patterns/_template/README.md": patternReadme(validFrontmatter("slug"), { sections: README_SECTIONS.slice(1) }),
    "patterns/_template/faq.md": faqFile(),
    "patterns/_template/sources.md": sourcesFile(),
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, 'patterns/_template/README.md: missing section "TL;DR"\n');
  assert.equal(result.exitCode, 1);
});

// Every copy of the template inherits its frontmatter, so a misspelt field there spreads.
test("a template whose frontmatter loses or misspells a field fails", () => {
  const skillFolder = writeSkillFolder({
    "patterns/_template/README.md": patternReadme({ ...validFrontmatter("slug"), scale: undefined, scal: "one codebase" }),
    "patterns/_template/faq.md": faqFile(),
    "patterns/_template/sources.md": sourcesFile(),
  });

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      'patterns/_template/README.md:1: field "scale" is missing',
      'patterns/_template/README.md:17: field "scal" is not a pattern field',
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});
