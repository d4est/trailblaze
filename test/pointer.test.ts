import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck, sourceEntry, sourcesFile, validPattern, writeSkillFolder } from "./support/skill-folder.ts";

const SOURCES = "patterns/hexagonal/sources.md";
const PAGE_URL = "https://example.org/example-title";
/** The default entry's quote, "A short verbatim quote that grounds the claim.", as a text fragment. */
const FRAGMENT = "#:~:text=A%20short%20verbatim%20quote";

/**
 * Runs the content check on the hexagonal fixture whose `sources.md` holds the given entries.
 *
 * @param entries - Entries written by the source entry helper.
 */
function checkEntries(...entries: string[]) {
  return runCheck(writeSkillFolder({ ...validPattern("hexagonal"), [SOURCES]: sourcesFile(entries) }));
}

/** The line of the first entry's Link, where its pointer problems are reported. An entry of six fields takes 9 lines. */
const LINK_LINE = 10;
/** The line of the first entry's **No pointer**, written after its six fields. An entry with it takes 10 lines. */
const NO_POINTER_LINE = 13;

test("a Link pointing at its quote with a text fragment, a start,end fragment or #page=N passes", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: `${PAGE_URL}${FRAGMENT}` }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}#:~:text=A%20short,the%20claim` }),
    sourceEntry("Smith 2003", { Link: `${PAGE_URL}.pdf#page=14` }),
    sourceEntry("Smith 2004", { Link: `${PAGE_URL}${FRAGMENT}`, Status: "secondary" }),
    sourceEntry("Smith 2005", { Link: `${PAGE_URL}#section-2:~:text=A%20short` }),
  );

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a text fragment matches the Quote after its quote marks and whitespace are made plain", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", {
      Quote: "“The core’s   ports “drive”\nit.” (Intent)",
      Link: `${PAGE_URL}#:~:text=core's%20ports%20%22drive%22%20it`,
    }),
  );

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a text fragment that is not in the Quote, or whose end is not after its start, fails, since a browser would open the top of the page", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: `${PAGE_URL}#:~:text=A%20long%20verbatim%20quote` }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}#:~:text=the%20claim,A%20short` }),
    sourceEntry("Smith 2003", { Link: `${PAGE_URL}#:~:text=a%20short%20verbatim` }),
    sourceEntry("Smith 2004", { Link: `${PAGE_URL}#:~:text=A%20short,short` }),
  );

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": its text fragment "A long verbatim quote" is not in the Quote; a browser would open the top of the page`,
      `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": its text fragment "the claim" … "A short" is not in the Quote, start before end; a browser would open the top of the page`,
      `${SOURCES}:${LINK_LINE + 18}: entry "Smith 2003": field "Link": its text fragment "a short verbatim" is not in the Quote; a browser would open the top of the page`,
      `${SOURCES}:${LINK_LINE + 27}: entry "Smith 2004": field "Link": its text fragment "A short" … "short" is not in the Quote, start before end; a browser would open the top of the page`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a text fragment with a raw -, a second raw comma, a raw & or broken percent-encoding fails", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Quote: '"A well-known rule." (p. 1)', Link: `${PAGE_URL}#:~:text=A%20well-known%20rule` }),
    sourceEntry("Smith 2002", { Quote: '"One, two, three." (p. 1)', Link: `${PAGE_URL}#:~:text=One,%20two,%20three` }),
    sourceEntry("Smith 2003", { Quote: '"Salt & pepper." (p. 1)', Link: `${PAGE_URL}#:~:text=Salt%20&%20pepper` }),
    sourceEntry("Smith 2004", { Link: `${PAGE_URL}#:~:text=A%2short` }),
  );

  const encoding = 'its text fragment writes "-", "," and "&" inside its text as %2D, %2C and %26';
  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": ${encoding}`,
      `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": ${encoding}`,
      `${SOURCES}:${LINK_LINE + 18}: entry "Smith 2003": field "Link": ${encoding}`,
      `${SOURCES}:${LINK_LINE + 27}: entry "Smith 2004": field "Link": its text fragment is not valid percent-encoding`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a text fragment written with %2D, %2C and %26 passes", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Quote: '"A well-known rule, salt & pepper." (p. 1)', Link: `${PAGE_URL}#:~:text=well%2Dknown%20rule%2C%20salt%20%26` }),
  );

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("an empty or blank text fragment, or one empty part of a start,end fragment, fails", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: `${PAGE_URL}#:~:text=` }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}#:~:text=A%20short,` }),
    sourceEntry("Smith 2003", { Link: `${PAGE_URL}#:~:text=%20` }),
  );

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": its text fragment has an empty part`,
      `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": its text fragment has an empty part`,
      `${SOURCES}:${LINK_LINE + 18}: entry "Smith 2003": field "Link": its text fragment has an empty part`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("#page= without a page number from 1 fails", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: `${PAGE_URL}.pdf#page=0` }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}.pdf#page=twelve` }),
    sourceEntry("Smith 2003", { Link: `${PAGE_URL}.pdf#page=12&zoom=50` }),
  );

  const page = '"#page=" takes a page number from 1, such as #page=12';
  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": ${page}`,
      `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": ${page}`,
      `${SOURCES}:${LINK_LINE + 18}: entry "Smith 2003": field "Link": ${page}`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a pointer on a from-memory entry fails, since its quote is not checked against the text yet", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: `${PAGE_URL}${FRAGMENT}`, Status: "from-memory" }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}.pdf#page=14`, Status: "from-memory" }),
    sourceEntry("Smith 2003", { Link: `${PAGE_URL}#chapter-2`, Status: "from-memory" }),
  );

  const fromMemory = "a from-memory entry carries no pointer (a text fragment or #page=): its quote is not checked against the text yet";
  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": ${fromMemory}`,
      `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": ${fromMemory}`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a verified entry whose Link has no pointer and no **No pointer** fails; a secondary or from-memory one passes", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: PAGE_URL }),
    sourceEntry("Smith 2002", { Link: `${PAGE_URL}#chapter-2` }),
    sourceEntry("Smith 2003", { Link: PAGE_URL, Status: "secondary" }),
    sourceEntry("Smith 2004", { Link: PAGE_URL, Status: "from-memory" }),
  );

  const missing =
    "a verified entry's Link points at its quote: a text fragment (#:~:text=) on an HTML page, #page=N in a PDF; when no page holds the quote, add **No pointer**: <reason>";
  assert.equal(
    result.stdout,
    [`${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": ${missing}`, `${SOURCES}:${LINK_LINE + 9}: entry "Smith 2002": field "Link": ${missing}`, ""].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("**No pointer** with a reason on a verified entry whose Link has no pointer passes", () => {
  const result = checkEntries(sourceEntry("Smith 2001", { Link: PAGE_URL, "No pointer": "paywalled; the quote is on p. 14 of the PDF" }));

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("**No pointer** with an empty reason, on an entry that is not verified, or beside a pointer fails", () => {
  const result = checkEntries(
    sourceEntry("Smith 2001", { Link: PAGE_URL, "No pointer": "" }),
    sourceEntry("Smith 2002", { Link: PAGE_URL, "No pointer": "print book", Status: "secondary" }),
    sourceEntry("Smith 2003", { Link: PAGE_URL, "No pointer": "print book", Status: "from-memory" }),
    sourceEntry("Smith 2004", { "No pointer": "print book", Link: `${PAGE_URL}${FRAGMENT}` }),
  );

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${NO_POINTER_LINE}: entry "Smith 2001": field "No pointer": must not be empty`,
      `${SOURCES}:${NO_POINTER_LINE + 10}: entry "Smith 2002": field "No pointer": only a verified entry says it has no pointer`,
      `${SOURCES}:${NO_POINTER_LINE + 20}: entry "Smith 2003": field "No pointer": only a verified entry says it has no pointer`,
      `${SOURCES}:${NO_POINTER_LINE + 30}: entry "Smith 2004": field "No pointer": the Link already points at the quote`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a text fragment on a secondary entry that is not in its Quote fails, as on a verified one", () => {
  const result = checkEntries(sourceEntry("Smith 2001", { Link: `${PAGE_URL}#:~:text=A%20long%20verbatim%20quote`, Status: "secondary" }));

  assert.equal(
    result.stdout,
    `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": its text fragment "A long verbatim quote" is not in the Quote; a browser would open the top of the page\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("an entry with no Status is checked like a secondary one: its text fragment must still be in its Quote", () => {
  const result = checkEntries(sourceEntry("Smith 2001", { Link: `${PAGE_URL}#:~:text=A%20long%20verbatim%20quote`, Status: undefined }));

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:5: entry "Smith 2001": field "Status" is missing`,
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": its text fragment "A long verbatim quote" is not in the Quote; a browser would open the top of the page`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});

test("a from-memory entry with both a pointer and **No pointer** reports both problems", () => {
  const result = checkEntries(sourceEntry("Smith 2001", { Link: `${PAGE_URL}${FRAGMENT}`, Status: "from-memory", "No pointer": "print book" }));

  assert.equal(
    result.stdout,
    [
      `${SOURCES}:${LINK_LINE}: entry "Smith 2001": field "Link": a from-memory entry carries no pointer (a text fragment or #page=): its quote is not checked against the text yet`,
      `${SOURCES}:${NO_POINTER_LINE}: entry "Smith 2001": field "No pointer": only a verified entry says it has no pointer`,
      "",
    ].join("\n"),
  );
  assert.equal(result.exitCode, 1);
});
