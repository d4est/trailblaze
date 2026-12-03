import { readSourceEntries, type SourceEntry, type TextFragment } from "../content-check/index.ts";

/** What the live check found for one entry's pointer. */
type PointerOutcome = "found" | "not found" | "unreadable" | "not checked";

/** The live check of one entry's pointer. */
interface PointerResult {
  /** Path of the entry's `sources.md`, relative to the skill folder. */
  path: string;
  /** The entry's heading, such as "Cockburn 2005". */
  name: string;
  /** Whether the page holds the pointer's text, or why that is not known. */
  outcome: PointerOutcome;
  /** Why the page could not be read, or why the pointer was not checked; absent for found and not found. */
  detail?: string;
}

/** Fetches a page and returns its body, or throws with the reason it could not. */
export type PageFetcher = (url: string) => Promise<string>;

/**
 * Checks each pointer of a skill folder's sources against its live page, as a browser would look
 * for it: a text fragment must be found in the page's text. Entries with no pointer and from-memory
 * entries are skipped; `#page=N` is listed but not read, since this check reads no PDF.
 *
 * @param skillFolder - Path of the folder holding the skill's `patterns/` folder.
 * @param fetchPage - Reads a page; each page is asked for once, without its `#` part.
 * @returns One result per entry with a pointer that is not from-memory, file by file in the order of
 * the content check; a `#page=N` pointer comes back as "not checked".
 */
export async function checkPointersOnPages(skillFolder: string, fetchPage: PageFetcher): Promise<PointerResult[]> {
  const textByPageUrl = new Map<string, Promise<string>>();
  const readPageOnce = (pageUrl: string) => {
    let text = textByPageUrl.get(pageUrl);
    if (text === undefined) {
      text = readPageText(pageUrl, fetchPage);
      textByPageUrl.set(pageUrl, text);
    }
    return text;
  };
  const results: PointerResult[] = [];
  for (const { path, entries } of readSourceEntries(skillFolder)) {
    for (const entry of entries) {
      const result = await checkEntry(entry, readPageOnce);
      if (result !== undefined) results.push({ path, name: entry.name, ...result });
    }
  }
  return results;
}

async function checkEntry(
  { status, link, pointer }: SourceEntry,
  readPageOnce: (pageUrl: string) => Promise<string>,
): Promise<Pick<PointerResult, "outcome" | "detail"> | undefined> {
  if (link === undefined || pointer === undefined || status === "from-memory") return undefined;
  if (pointer.kind === "page") return { outcome: "not checked", detail: `#page=${pointer.page} in a PDF is not read` };
  let text: string;
  try {
    text = await readPageOnce(link.split("#")[0] ?? link);
  } catch (error) {
    return { outcome: "unreadable", detail: error instanceof Error ? error.message : String(error) };
  }
  return { outcome: pageContainsTextFragment(text, pointer) ? "found" : "not found" };
}

const C2_WIKI_PAGE_URL = /^https?:\/\/wiki\.c2\.com\/\?(\w+)$/;

/**
 * Reads the text a reader sees on a page. c2's wiki is the one exception to reading the HTML: it
 * draws each page with JavaScript from a JSON copy whose `text` holds the page's words, so its HTML
 * holds none.
 */
async function readPageText(pageUrl: string, fetchPage: PageFetcher): Promise<string> {
  const c2Name = C2_WIKI_PAGE_URL.exec(pageUrl)?.[1];
  if (c2Name !== undefined) {
    const { text } = JSON.parse(await fetchPage(`https://c2.com/wiki/remodel/pages/${c2Name}`)) as { text: string };
    return text;
  }
  return htmlToText(await fetchPage(pageUrl));
}

/** Ends a block of the page's text: a text fragment's text is found inside one block, never across two. */
const BLOCK_BREAK = "\u0000";

const BLOCK_TAGS =
  "address|article|aside|blockquote|body|br|dd|div|dl|dt|figcaption|figure|footer|h[1-6]|head|header|hr|html|li|main|nav|ol|p|pre|section|table|td|th|title|tr|ul";

const CHARACTER_BY_ENTITY: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "…",
  laquo: "«",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  mdash: "—",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  raquo: "»",
  rdquo: "”",
  rsquo: "’",
};

/**
 * Turns HTML into the text a reader sees: scripts, styles and comments are dropped, each block tag
 * breaks the text and so does each dropped script or style, other tags are removed, and character
 * references are decoded.
 */
function htmlToText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, BLOCK_BREAK)
    .replace(new RegExp(`</?(?:${BLOCK_TAGS})\\b[^>]*>`, "gi"), BLOCK_BREAK)
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (reference: string, name: string) => decodeReference(name) ?? reference);
}

function decodeReference(name: string): string | undefined {
  if (name.startsWith("#")) {
    const codePoint = name[1] === "x" || name[1] === "X" ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : undefined;
  }
  return CHARACTER_BY_ENTITY[name];
}

/**
 * Tells whether a page's text holds a text fragment, found the way a browser finds it: case aside,
 * each run of whitespace as one space, each text as whole words, and the end after the start.
 * Quote marks count as written, since a browser does not take ’ for '.
 */
function pageContainsTextFragment(pageText: string, fragment: TextFragment): boolean {
  const text = normalizePageText(pageText);
  const start = findWholeWords(text, normalizePageText(fragment.start), 0);
  if (start === -1) return false;
  return fragment.end === undefined || findWholeWords(text, normalizePageText(fragment.end), start) !== -1;
}

/** Folds whitespace to one space, trims the ends and lowers the case; keeps quote marks as written. */
function normalizePageText(text: string): string {
  return text.replace(/\s+/g, " ").toLowerCase().trim();
}

/**
 * Finds words in a text, from a position on, where neither their first character nor their last
 * runs on into a letter or a digit.
 *
 * @returns Where the match ends, or -1.
 */
function findWholeWords(text: string, words: string, from: number): number {
  for (let at = text.indexOf(words, from); at !== -1; at = text.indexOf(words, at + 1)) {
    const end = at + words.length;
    if (!isWordCharacter(text[at - 1]) && !isWordCharacter(text[end])) return end;
  }
  return -1;
}

function isWordCharacter(character: string | undefined): boolean {
  return character !== undefined && /[\p{L}\p{N}]/u.test(character);
}

const LABEL_BY_OUTCOME: Record<PointerOutcome, string> = {
  found: "found",
  "not found": "NOT FOUND",
  unreadable: "UNREADABLE",
  "not checked": "not checked",
};

/** Width of the report's label column: the longest label and two spaces. */
const LABEL_COLUMN_WIDTH = Math.max(...Object.values(LABEL_BY_OUTCOME).map((label) => label.length)) + 2;

/**
 * Formats the live check's results as a report: each entry under its file, with its outcome, then the
 * count of each outcome.
 */
export function formatPointerReport(results: readonly PointerResult[]): string {
  const lines: string[] = [];
  let path: string | undefined;
  for (const result of results) {
    if (result.path !== path) {
      path = result.path;
      lines.push(path);
    }
    const detail = result.detail === undefined ? "" : `: ${result.detail}`;
    lines.push(`  ${LABEL_BY_OUTCOME[result.outcome].padEnd(LABEL_COLUMN_WIDTH)}${result.name}${detail}`);
  }
  const count = (outcome: PointerOutcome) => `${results.filter((result) => result.outcome === outcome).length} ${outcome}`;
  const pointers = `${results.length} pointer${results.length === 1 ? "" : "s"}`;
  lines.push(`${pointers}: ${count("found")}, ${count("not found")}, ${count("unreadable")}, ${count("not checked")}`);
  return `${lines.join("\n")}\n`;
}

/**
 * Tells whether the live check fails: a pointer the page does not hold, or on a page that could not
 * be read. A `#page=N` pointer, not checked, does not fail it.
 */
export function hasFailedPointer(results: readonly PointerResult[]): boolean {
  return results.some(({ outcome }) => outcome === "not found" || outcome === "unreadable");
}
