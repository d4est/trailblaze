import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck, sourceEntry, sourcesFile, writeSkillFolder } from "./support/skill-folder.ts";

test("a footnote in combine.md with no definition fails with file and footnote label", () => {
  const skillFolder = writeSkillFolder({ "combine.md": "# Combine\n\nOne pattern per question per place.[^r2]\n", "sources.md": sourcesFile() });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "combine.md:3: footnote [^r2] has no definition\n");
  assert.equal(result.exitCode, 1);
});

test("claims in combine.md footnoted to entries of the skill folder's sources.md pass, from-memory ones too", () => {
  const skillFolder = writeSkillFolder({
    "combine.md": "# Combine\n\nOne pattern per question per place.[^r2]\n\n[^r2]: [Smith 2001](sources.md#smith-2001)\n",
    "sources.md": sourcesFile([sourceEntry("Smith 2001", { Link: "https://example.org/example-title", Status: "from-memory" })]),
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("an entry of the skill folder's sources.md that combine.md never cites fails", () => {
  const skillFolder = writeSkillFolder({
    "combine.md": "# Combine\n\nOne pattern per question per place.[^r2]\n\n[^r2]: [Smith 2001](sources.md#smith-2001)\n",
    "sources.md": sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Jones 2010")], "None yet."),
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, 'sources.md:14: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it\n');
  assert.equal(result.exitCode, 1);
});

test("a combine.md without the skill folder's sources.md fails", () => {
  const skillFolder = writeSkillFolder({ "combine.md": "# Combine\n\nNo claim yet.\n" });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "sources.md: is missing; the claims of its folder cite their sources there\n");
  assert.equal(result.exitCode, 1);
});
