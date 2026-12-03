import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPointersOnPages, formatPointerReport, hasFailedPointer } from "../scripts/pointer-check/index.ts";
import { sourceEntry, sourcesFile, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

const SOURCES = "patterns/hexagonal/sources.md";
const PAGE_URL = "https://example.org/hexagonal";
const QUOTE = '"Allow an application to equally be driven by users & programs." (Intent)';

/**
 * Writes the hexagonal fixture whose `sources.md` holds the given entries, plus the skill folder's
 * own `sources.md` when given.
 */
function skillFolderWith(entries: string[], skillSources?: string[]): string {
  return writeSkillFolder({
    ...validPattern("hexagonal"),
    [SOURCES]: sourcesFile(entries),
    ...(skillSources === undefined ? {} : { "sources.md": sourcesFile(skillSources) }),
  });
}

/**
 * Stands in for the web: serves each page from the given bodies, fails for any other URL, and keeps
 * every URL it was asked for.
 */
function fakeWeb(bodyByUrl: Record<string, string>) {
  const requested: string[] = [];
  const fetchPage = async (url: string) => {
    requested.push(url);
    const body = bodyByUrl[url];
    if (body === undefined) throw new Error("HTTP 404");
    return body;
  };
  return { fetchPage, requested };
}

/**
 * The hexagonal page as the fake web serves it. Its odd parts each serve a case: a character
 * reference past the last code point, left as written; a script, a style and a comment holding a
 * `>`, whose text a reader never sees; `&#32;`, `&amp;` and `&#x2019;` references; a word in an
 * inline tag and another split across one; a line break inside a paragraph; capitals; and "port"
 * twice in one paragraph, the first time inside "ports".
 */
const HEXAGONAL_PAGE = `<html><head><title>Hexagonal &#99999999;</title><script>var hidden = "Ports and adapters";</script>
<style>p { color: red }</style></head><body><!-- a > hidden note -->
<h1>Intent</h1><p>ALLOW&#32;an <em>application</em> to equally be driven by users &amp;
  programs.</p>
<p>The application talks to its ports, port by port.</p><p>It doesn&#x2019;t know the <b>adapt</b>ers.</p>
</body></html>`;

test("a text fragment found in the page's text passes, across inline tags, character references, line breaks, case and spaces at a term's ends, as a whole word anywhere in the page", async () => {
  const skillFolder = skillFolderWith([
    sourceEntry("Cockburn 2005", { Link: `${PAGE_URL}#:~:text=Allow%20an%20application`, Quote: QUOTE }),
    sourceEntry("Cockburn 2005, range", { Link: `${PAGE_URL}#:~:text=Allow%20an,users%20%26%20programs`, Quote: QUOTE }),
    sourceEntry("Cockburn 2005, quote mark", {
      Link: `${PAGE_URL}#:~:text=doesn’t%20know%20the%20adapters`,
      Quote: '"It doesn\'t know the adapters." (Intent)',
    }),
    sourceEntry("Cockburn 2005, second time", { Link: `${PAGE_URL}#:~:text=port`, Quote: '"port by port" (Intent)' }),
    sourceEntry("Cockburn 2005, trailing space", { Link: `${PAGE_URL}#:~:text=Allow%20an%20application%20`, Quote: QUOTE }),
    sourceEntry("Cockburn 2005, leading space", { Link: `${PAGE_URL}#:~:text=%20an%20application`, Quote: QUOTE }),
  ]);
  const { fetchPage, requested } = fakeWeb({ [PAGE_URL]: HEXAGONAL_PAGE });

  const results = await checkPointersOnPages(skillFolder, fetchPage);

  assert.deepEqual(
    results.map(({ name, outcome }) => [name, outcome]),
    [
      ["Cockburn 2005", "found"],
      ["Cockburn 2005, range", "found"],
      ["Cockburn 2005, quote mark", "found"],
      ["Cockburn 2005, second time", "found"],
      ["Cockburn 2005, trailing space", "found"],
      ["Cockburn 2005, leading space", "found"],
    ],
  );
  assert.deepEqual(requested, [PAGE_URL]);
});

test("a text fragment the page does not hold as a whole word, in its order, inside one block, outside its scripts, styles and comments, or with its quote marks as written, is not found", async () => {
  const skillFolder = skillFolderWith([
    sourceEntry("Missing", { Link: `${PAGE_URL}#:~:text=Allow%20a%20program`, Quote: '"Allow a program." (Intent)' }),
    sourceEntry("Reversed", { Link: `${PAGE_URL}#:~:text=its%20ports,Allow%20an`, Quote: '"its ports, Allow an" (Intent)' }),
    sourceEntry("End of a word", { Link: `${PAGE_URL}#:~:text=its%20port`, Quote: '"its port" (Intent)' }),
    sourceEntry("Start of a word", { Link: `${PAGE_URL}#:~:text=pplication`, Quote: '"pplication" (Intent)' }),
    sourceEntry("Across paragraphs", { Link: `${PAGE_URL}#:~:text=port.It`, Quote: '"port.It" (Intent)' }),
    sourceEntry("Across paragraphs, spaced", { Link: `${PAGE_URL}#:~:text=port.%20It`, Quote: '"port. It" (Intent)' }),
    sourceEntry("In a script", { Link: `${PAGE_URL}#:~:text=Ports%20and%20adapters`, Quote: '"Ports and adapters" (Intent)' }),
    sourceEntry("In a style", { Link: `${PAGE_URL}#:~:text=color%3A%20red`, Quote: '"color: red" (Intent)' }),
    sourceEntry("In a comment", { Link: `${PAGE_URL}#:~:text=hidden%20note`, Quote: '"hidden note" (Intent)' }),
    sourceEntry("Straight quote mark", { Link: `${PAGE_URL}#:~:text=doesn%27t%20know`, Quote: '"It doesn\'t know the adapters." (Intent)' }),
  ]);
  const { fetchPage } = fakeWeb({ [PAGE_URL]: HEXAGONAL_PAGE });

  const results = await checkPointersOnPages(skillFolder, fetchPage);

  assert.deepEqual(
    results.map(({ name, outcome }) => [name, outcome]),
    [
      ["Missing", "not found"],
      ["Reversed", "not found"],
      ["End of a word", "not found"],
      ["Start of a word", "not found"],
      ["Across paragraphs", "not found"],
      ["Across paragraphs, spaced", "not found"],
      ["In a script", "not found"],
      ["In a style", "not found"],
      ["In a comment", "not found"],
      ["Straight quote mark", "not found"],
    ],
  );
});

test("a page that cannot be fetched is unreadable, and #page=N is listed as not checked", async () => {
  const skillFolder = skillFolderWith([
    sourceEntry("Gone", { Link: "https://example.org/gone#:~:text=A%20short%20verbatim%20quote" }),
    sourceEntry("Paper", { Link: "https://example.org/paper.pdf#page=14" }),
  ]);
  const { fetchPage, requested } = fakeWeb({});

  const results = await checkPointersOnPages(skillFolder, fetchPage);

  assert.deepEqual(results, [
    { path: SOURCES, name: "Gone", outcome: "unreadable", detail: "HTTP 404" },
    { path: SOURCES, name: "Paper", outcome: "not checked", detail: "#page=14 in a PDF is not read" },
  ]);
  assert.deepEqual(requested, ["https://example.org/gone"]);
});

test("entries with no pointer, the template's and from-memory ones are skipped; a secondary entry's pointer and the skill folder's own sources.md are checked", async () => {
  const skillFolder = writeSkillFolder({
    ...validPattern("hexagonal"),
    [SOURCES]: sourcesFile([
      sourceEntry("No pointer", { Link: PAGE_URL, "No pointer": "print book" }),
      sourceEntry("Secondary", { Link: PAGE_URL, Status: "secondary" }),
      sourceEntry("Secondary, pointing", { Link: `${PAGE_URL}#:~:text=Allow%20an%20application`, Quote: QUOTE, Status: "secondary" }),
      sourceEntry("Memory", { Link: `${PAGE_URL}#:~:text=Allow`, Status: "from-memory" }),
    ]),
    "patterns/_template/sources.md": sourcesFile([sourceEntry("Jones 2010", { Link: "https://example.org/template-example#:~:text=A%20short" })]),
    "sources.md": sourcesFile([sourceEntry("Fowler 2005", { Link: `${PAGE_URL}#:~:text=Allow%20an%20application`, Quote: QUOTE })]),
  });
  const { fetchPage } = fakeWeb({ [PAGE_URL]: HEXAGONAL_PAGE });

  const results = await checkPointersOnPages(skillFolder, fetchPage);

  assert.deepEqual(results, [
    { path: SOURCES, name: "Secondary, pointing", outcome: "found" },
    { path: "sources.md", name: "Fowler 2005", outcome: "found" },
  ]);
});

// c2's wiki draws each page with JavaScript from a JSON copy, so its HTML holds no text.
test("a c2 wiki page is read from the JSON its script draws the page from", async () => {
  const skillFolder = skillFolderWith([
    sourceEntry("Cockburn 2004 wiki", {
      Link: "http://wiki.c2.com/?HexagonalArchitecture#:~:text=inner%20hexagon",
      Quote: '"The inner hexagon holds the logic." (reply)',
    }),
  ]);
  const jsonUrl = "https://c2.com/wiki/remodel/pages/HexagonalArchitecture";
  const { fetchPage, requested } = fakeWeb({ [jsonUrl]: JSON.stringify({ text: "The ''inner hexagon'' holds the logic... The inner hexagon holds the logic." }) });

  const results = await checkPointersOnPages(skillFolder, fetchPage);

  assert.deepEqual(results, [{ path: SOURCES, name: "Cockburn 2004 wiki", outcome: "found" }]);
  assert.deepEqual(requested, [jsonUrl]);
});

test("the report lists each entry under its file and counts the outcomes", () => {
  const report = formatPointerReport([
    { path: SOURCES, name: "Cockburn 2005", outcome: "found" },
    { path: SOURCES, name: "Martin 2012", outcome: "not found" },
    { path: "sources.md", name: "Gone", outcome: "unreadable", detail: "HTTP 404" },
    { path: "sources.md", name: "Paper", outcome: "not checked", detail: "#page=14 in a PDF is not read" },
  ]);

  assert.equal(
    report,
    [
      SOURCES,
      "  found        Cockburn 2005",
      "  NOT FOUND    Martin 2012",
      "sources.md",
      "  UNREADABLE   Gone: HTTP 404",
      "  not checked  Paper: #page=14 in a PDF is not read",
      "4 pointers: 1 found, 1 not found, 1 unreadable, 1 not checked",
      "",
    ].join("\n"),
  );
  assert.equal(
    formatPointerReport([{ path: SOURCES, name: "Cockburn 2005", outcome: "found" }]),
    `${SOURCES}\n  found        Cockburn 2005\n1 pointer: 1 found, 0 not found, 0 unreadable, 0 not checked\n`,
  );
});

test("a pointer not found or on an unreadable page fails the check; found and not checked ones do not", () => {
  const result = (outcome: "found" | "not found" | "unreadable" | "not checked") => ({ path: SOURCES, name: "Cockburn 2005", outcome });

  assert.equal(hasFailedPointer([result("found"), result("not checked")]), false);
  assert.equal(hasFailedPointer([result("found"), result("not found")]), true);
  assert.equal(hasFailedPointer([result("unreadable"), result("not checked")]), true);
});
