import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import {
  faqFile,
  runCheck,
  sourceEntry,
  sourcesFile,
  validPattern,
  writeSkillFolder,
  type SkillFiles,
} from "./support/skill-folder.ts";

const README = "patterns/hexagonal/README.md";
const REPO_TEMPLATE = resolve(import.meta.dirname, "../skills/patterns/patterns/_template");
const SOURCES = "patterns/hexagonal/sources.md";

/**
 * Builds the hexagonal fixture with its TL;DR text replaced, so a claim sits on README line 24.
 *
 * @param tldr - Markdown put in place of the TL;DR text, footnotes included.
 * @param changes - Merged into its frontmatter.
 * @param files - Files added or replaced, such as its `sources.md`.
 */
function hexagonalClaiming(tldr: string, changes: Record<string, unknown> = {}, files: SkillFiles = {}): SkillFiles {
  const pattern = validPattern("hexagonal", changes);
  return { ...pattern, [README]: pattern[README]!.replace("## TL;DR\n\nText.\n", `## TL;DR\n\n${tldr}\n`), ...files };
}

const CITED_CLAIM = "The core imports no adapter.[^core]\n\n[^core]: [Smith 2001](sources.md#smith-2001), p. 14.";

test("claims in README, history and FAQ footnoted to entries of sources.md pass, even when reviewed", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming(CITED_CLAIM, { status: "reviewed" }, {
      "patterns/hexagonal/history.md": "# History\n\nNamed in 2005.[^1]\n\n[^1]: [Cockburn 2005](./sources.md#cockburn-2005)\n",
      "patterns/hexagonal/faq.md": faqFile().replace("Answer.", "Yes.[^a] Twice.[^a]\n\n[^a]: [Smith 2001](sources.md#smith-2001)"),
      [SOURCES]: sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Cockburn 2005", { Status: "secondary" })]),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a footnote with no definition fails with file and footnote label", () => {
  const skillFolder = writeSkillFolder(hexagonalClaiming("The core imports no adapter.[^core]"));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${README}:24: footnote [^core] has no definition\n`);
  assert.equal(result.exitCode, 1);
});

test("a footnote that does not link to sources.md fails", () => {
  const skillFolder = writeSkillFolder(hexagonalClaiming("A claim.[^1]\n\n[^1]: Smith, *Example Title* (2001)."));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${README}:26: footnote [^1] must link to its entry in sources.md, such as [Smith 2001](sources.md#smith-2001)\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a footnote linking to another pattern's entry of the same name, or to sources.md without an anchor, fails", () => {
  const skillFolder = writeSkillFolder({
    ...validPattern("cqrs"),
    ...hexagonalClaiming("A claim.[^core] Another.[^1]\n\n[^core]: [Smith 2001](../cqrs/sources.md#smith-2001)\n\n[^1]: [Smith 2001](sources.md)"),
  });

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${README}:26: footnote [^core] must link to its entry in sources.md, such as [Smith 2001](sources.md#smith-2001)`,
      `${README}:28: footnote [^1] must link to its entry in sources.md, such as [Smith 2001](sources.md#smith-2001)`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a footnote linking to a heading of sources.md that is no entry fails, and so does one to no heading", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming("A claim.[^1] Another.[^2]\n\n[^1]: [Disagreements](sources.md#disagreements)\n\n[^2]: [Smyth 2001](sources.md#smyth-2001)"),
  );

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${README}:26: footnote [^1] links to "sources.md#disagreements", which is no entry of sources.md`,
      `${README}:28: link "sources.md#smyth-2001" names no heading of sources.md`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("footnote marks inside code are not footnotes", () => {
  const skillFolder = writeSkillFolder(hexagonalClaiming("Write a claim as `text[^1]`.\n\n```md\nA claim.[^2]\n```"));

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a reviewed pattern citing a from-memory source fails; the same pattern as draft passes", () => {
  const fromMemory = { [SOURCES]: sourcesFile([sourceEntry("Smith 2001", { Link: "https://example.org/example-title", Status: "from-memory" })]) };
  const reviewed = writeSkillFolder(hexagonalClaiming(CITED_CLAIM, { status: "reviewed" }, fromMemory));
  const draft = writeSkillFolder(hexagonalClaiming(CITED_CLAIM, { status: "draft" }, fromMemory));

  const reviewedResult = runCheck(reviewed);
  const draftResult = runCheck(draft);

  assert.equal(
    reviewedResult.stdout,
    `${README}:26: footnote [^core] cites "Smith 2001", whose source status is from-memory; a reviewed pattern cites only verified or secondary sources\n`,
  );
  assert.equal(reviewedResult.exitCode, 1);
  assert.equal(draftResult.stdout, "");
  assert.equal(draftResult.exitCode, 0);
});

test("a source entry missing a field, with an unknown field, or with an unknown status fails", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming("Text.", {}, {
      [SOURCES]: sourcesFile([
        sourceEntry("Smith 2001", { Quote: undefined, Publisher: "Acme" }),
        sourceEntry("Jones 2010", { Status: "checked" }),
      ]),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:5: entry "Smith 2001": field "Quote" is missing`,
      `${SOURCES}:12: entry "Smith 2001": field "Publisher" is not a source field`,
      `${SOURCES}:21: entry "Jones 2010": field "Status": must be one of verified, secondary, from-memory`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a quote longer than fair use allows fails", () => {
  const long = `"${"word ".repeat(61).trim()}" (chapter 2)`;
  const skillFolder = writeSkillFolder(hexagonalClaiming("Text.", {}, { [SOURCES]: sourcesFile([sourceEntry("Smith 2001", { Quote: long })]) }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${SOURCES}:11: entry "Smith 2001": field "Quote": must quote at most 300 characters; quotes rely on fair use\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a source entry with a malformed year, link or quote fails", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming("Text.", {}, {
      [SOURCES]: sourcesFile([sourceEntry("Smith 2001", { Year: "circa 2001", Link: "example.org", Quote: "A quote without its location." })]),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:9: entry "Smith 2001": field "Year": must be a four-digit year`,
      `${SOURCES}:10: entry "Smith 2001": field "Link": must be an http or https URL`,
      `${SOURCES}:11: entry "Smith 2001": field "Quote": must be a short verbatim quote in double quotes, then its location in parentheses, such as "…" (chapter 2, p. 14)`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("two entries with one heading fail, since a footnote could not tell them apart", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming("Text.", {}, { [SOURCES]: sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Smith 2001")]) }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${SOURCES}:14: entry "Smith 2001" appears twice; give each entry its own heading\n`);
  assert.equal(result.exitCode, 1);
});

test("an entry cited by no footnote and no link under Disagreements fails at its heading", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming(CITED_CLAIM, {}, {
      [SOURCES]: sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Jones 2010")], "None yet."),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${SOURCES}:14: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it\n`);
  assert.equal(result.exitCode, 1);
});

test("an entry cited only from history.md, faq.md or a link under Disagreements passes", () => {
  const entries = [sourceEntry("Smith 2001"), sourceEntry("Cockburn 2005"), sourceEntry("Palermo 2008"), sourceEntry("Jones 2010")];
  const skillFolder = writeSkillFolder(
    hexagonalClaiming(CITED_CLAIM, {}, {
      "patterns/hexagonal/history.md": "# History\n\nNamed in 2005.[^1]\n\n[^1]: [Cockburn 2005](sources.md#cockburn-2005)\n",
      "patterns/hexagonal/faq.md": faqFile().replace("Answer.", "Yes.[^a]\n\n[^a]: [Palermo 2008](sources.md#palermo-2008)"),
      [SOURCES]: sourcesFile(entries, "- **One layer or two?** [Jones 2010](#jones-2010) splits it in two."),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a plain link to an entry, outside any footnote, does not cite it", () => {
  const skillFolder = writeSkillFolder(
    hexagonalClaiming(`${CITED_CLAIM}\n\nSee [Jones 2010](sources.md#jones-2010).`, {}, {
      [SOURCES]: sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Jones 2010")], "None yet."),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${SOURCES}:14: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it\n`);
  assert.equal(result.exitCode, 1);
});

test("a footnote definition that no mark of its file uses does not cite its entry, and a mark uses a definition whatever its case", () => {
  const claims = "The core imports no adapter.[^Core]\n\n[^core]: [Smith 2001](sources.md#smith-2001)\n\n[^unused]: [Jones 2010](sources.md#jones-2010)";
  const skillFolder = writeSkillFolder(
    hexagonalClaiming(claims, {}, {
      [SOURCES]: sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Jones 2010")], "None yet."),
    }),
  );

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${SOURCES}:14: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it\n`);
  assert.equal(result.exitCode, 1);
});

test("a link to an entry from Notes or from a section after Disagreements does not cite it", () => {
  const sources = sourcesFile([sourceEntry("Smith 2001"), sourceEntry("Jones 2010"), sourceEntry("Palermo 2008")], "None yet.")
    .replace("## Entries", "## Notes\n\n[Jones 2010](#jones-2010) was read from a copy.\n\n## Entries")
    .concat("\n## Further reading\n\n[Palermo 2008](#palermo-2008) has a second part.\n");
  const skillFolder = writeSkillFolder(hexagonalClaiming(CITED_CLAIM, {}, { [SOURCES]: sources }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:18: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it`,
      `${SOURCES}:27: entry "Palermo 2008" is cited by no footnote and no link under Disagreements; drop it`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a link to another pattern's entry of the same name does not cite this pattern's entry", () => {
  const cqrs = validPattern("cqrs");
  const skillFolder = writeSkillFolder({
    ...cqrs,
    "patterns/cqrs/sources.md": sourcesFile([sourceEntry("Jones 2010")]),
    ...hexagonalClaiming("The core imports no adapter.[^core]\n\n[^core]: [Smith 2001](sources.md#smith-2001); compare [Jones 2010](../cqrs/sources.md#jones-2010).", {}, {
      [SOURCES]: sourcesFile(
        [sourceEntry("Smith 2001"), sourceEntry("Jones 2010")],
        "- **One layer or two?** See [Jones 2010](../cqrs/sources.md#jones-2010).",
      ),
    }),
  });

  const result = runCheck(skillFolder);

  assert.equal(result.stdout, `${SOURCES}:14: entry "Jones 2010" is cited by no footnote and no link under Disagreements; drop it\n`);
  assert.equal(result.exitCode, 1);
});

test("two works of one author and year under one name before the first comma fail at the later entry", () => {
  const premium = sourceEntry("Fowler 2015", { Title: "Microservice Premium" });
  const firstFollower = sourceEntry("Fowler 2015, monolith, first", { Title: "Monolith First" });
  const sameWork = sourceEntry("Fowler 2015, fulcrum", { Title: "Microservice Premium" });
  const skillFolder = writeSkillFolder(hexagonalClaiming("Text.", {}, { [SOURCES]: sourcesFile([premium, firstFollower, sameWork]) }));

  const result = runCheck(skillFolder);

  assert.equal(
    result.stdout,
    `${SOURCES}:14: entry "Fowler 2015, monolith, first" quotes "Monolith First", but "Fowler 2015" with the same name before the first comma quotes "Microservice Premium"; give each work its own name, with a word of its title after the year, such as "Fowler 2015 First"\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("the title word a colliding name suggests drops the punctuation of the title's last word", () => {
  const agh = sourceEntry("Young 2010", { Title: "CQRS, Task Based UIs, Event Sourcing agh!" });
  const documents = sourceEntry("Young 2010, documents", { Title: "CQRS Documents" });
  const skillFolder = writeSkillFolder(hexagonalClaiming("Text.", {}, { [SOURCES]: sourcesFile([documents, agh]) }));

  const result = runCheck(skillFolder);

  assert.match(result.stdout, /such as "Young 2010 agh"\n$/);
});

test("works of one author and year named apart by a title word pass, and an entry without a title reports only its missing Title", () => {
  const entries = [
    sourceEntry("Fowler 2015 Premium, fulcrum", { Title: "Microservice Premium" }),
    sourceEntry("Fowler 2015 First, monolith", { Title: "Monolith First" }),
  ];
  const named = writeSkillFolder(hexagonalClaiming("Text.", {}, { [SOURCES]: sourcesFile(entries) }));
  const untitled = writeSkillFolder(
    hexagonalClaiming("Text.", {}, {
      [SOURCES]: sourcesFile([sourceEntry("Fowler 2015, fulcrum", { Title: "Microservice Premium" }), sourceEntry("Fowler 2015, first", { Title: undefined })]),
    }),
  );

  const namedResult = runCheck(named);
  const untitledResult = runCheck(untitled);

  assert.equal(namedResult.stdout, "");
  assert.equal(namedResult.exitCode, 0);
  assert.equal(untitledResult.stdout, `${SOURCES}:14: entry "Fowler 2015, first": field "Title" is missing\n`);
});

test("a sources.md without an Entries section, or a pattern without sources.md, fails", () => {
  const noEntries = writeSkillFolder(hexagonalClaiming("Text.", {}, { [SOURCES]: "# Sources\n\n### Smith 2001\n" }));
  const { [SOURCES]: _, ...withoutSources } = hexagonalClaiming("Text.");
  const missing = writeSkillFolder(withoutSources);

  const noEntriesResult = runCheck(noEntries);
  const missingResult = runCheck(missing);

  assert.equal(noEntriesResult.stdout, `${SOURCES}: needs an "Entries" section with one ### heading per source\n`);
  assert.equal(noEntriesResult.exitCode, 1);
  assert.equal(missingResult.stdout, `${SOURCES}: is missing; the claims of its folder cite their sources there\n`);
  assert.equal(missingResult.exitCode, 1);
});

test("the template's sources.md shows a valid entry, cited from its README, and a Disagreements section", () => {
  const template = (file: string) => readFileSync(resolve(REPO_TEMPLATE, file), "utf8");
  const skillFolder = writeSkillFolder(
    hexagonalClaiming("Text.", {}, {
      [README]: template("README.md").replace("id: slug", "id: hexagonal"),
      [SOURCES]: template("sources.md"),
      "patterns/hexagonal/faq.md": template("faq.md"),
    }),
  );

  const result = runCheck(skillFolder);

  assert.match(template("README.md"), /\[\^example\]: \[Smith 2001\]\(sources\.md#smith-2001\)/);
  assert.match(template("sources.md"), /^## Disagreements$/m);
  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});
