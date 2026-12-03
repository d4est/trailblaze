/**
 * Where in its page a source entry's Link leads the reader: a text fragment
 * (https://wicg.github.io/scroll-to-text-fragment/), which a browser scrolls to and highlights, or
 * `#page=N` in a PDF viewer.
 */
export type Pointer =
  | ({ kind: "text" } & TextFragment)
  | {
      kind: "page";
      /** The PDF page the viewer opens, counted from 1. */
      page: number;
    };

/** The text a text fragment asks a browser to find, percent-decoded. */
export type TextFragment = {
  /** The whole text, or where a range starts. */
  start: string;
  /** Where a range ends; `undefined` for a fragment of one text. */
  end: string | undefined;
};

/** What a Link's `#` part says: a pointer, none, or why it is not a well-formed pointer. */
type LinkPointer =
  | {
      /** `undefined` when the Link has no `#` part, or one that is neither a text fragment nor `#page=`. */
      pointer: Pointer | undefined;
    }
  | {
      /** Why the `#` part is not a well-formed pointer, as a problem message words it. */
      problem: string;
    };

const TEXT_DIRECTIVE = ":~:text=";

const PAGE_PREFIX = "page=";

/** Characters a text fragment's syntax reserves, so its text must write them percent-encoded. */
const RESERVED_IN_TEXT = /[-,&]/;

/**
 * Parses the pointer of a Link, from its raw text rather than a parsed URL, which would quietly
 * re-encode it.
 *
 * @param link - The Link as the entry writes it.
 * @returns `pointer: undefined` when the Link has no `#` part, or one that is neither a text fragment
 * nor `#page=`; the pointer when it has a well-formed one; `problem` when its text fragment or
 * `#page=` is malformed.
 */
export function parsePointer(link: string): LinkPointer {
  const hashAt = link.indexOf("#");
  if (hashAt === -1) return { pointer: undefined };
  const hash = link.slice(hashAt + 1);
  const directiveAt = hash.indexOf(TEXT_DIRECTIVE);
  if (directiveAt !== -1) return parseTextFragment(hash.slice(directiveAt + TEXT_DIRECTIVE.length));
  if (!hash.startsWith(PAGE_PREFIX)) return { pointer: undefined };
  const page = hash.slice(PAGE_PREFIX.length);
  return /^[1-9]\d*$/.test(page)
    ? { pointer: { kind: "page", page: Number(page) } }
    : { problem: '"#page=" takes a page number from 1, such as #page=12' };
}

/**
 * Parses the value of a `text=` directive: one text, or a start and an end separated by a comma. The
 * prefix and suffix of the full syntax are not accepted, so a raw `-` is an encoding mistake.
 */
function parseTextFragment(value: string): LinkPointer {
  const parts = value.split(",");
  if (parts.length > 2 || parts.some((part) => RESERVED_IN_TEXT.test(part))) {
    return { problem: 'its text fragment writes "-", "," and "&" inside its text as %2D, %2C and %26' };
  }
  let decoded: string[];
  try {
    decoded = parts.map(decodeURIComponent);
  } catch {
    return { problem: "its text fragment is not valid percent-encoding" };
  }
  if (decoded.some((part) => part.trim() === "")) return { problem: "its text fragment has an empty part" };
  const [start = "", end] = decoded;
  return { pointer: { kind: "text", start, end } };
}

/**
 * Makes text comparable across typography: curly, low-9 and reversed-9 quote marks and primes become
 * straight ones, single as ' and double as ", and each run of whitespace one space.
 */
function normalizeQuoteText(text: string): string {
  return text
    .replace(/[‘’‚‛′]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/\s+/g, " ");
}

/**
 * Finds a text fragment in a text: its text, or its start with its end later on. Both sides are
 * normalized first; case counts.
 *
 * @param text - The text to search, such as an entry's quote.
 * @returns Whether the fragment is found.
 */
export function containsTextFragment(text: string, fragment: TextFragment): boolean {
  const haystack = normalizeQuoteText(text);
  const start = normalizeQuoteText(fragment.start);
  const startAt = haystack.indexOf(start);
  if (startAt === -1) return false;
  if (fragment.end === undefined) return true;
  return haystack.indexOf(normalizeQuoteText(fragment.end), startAt + start.length) !== -1;
}

/**
 * Describes a text fragment as a problem message quotes it.
 */
export function describeTextFragment({ start, end }: TextFragment): string {
  return end === undefined ? `"${start}"` : `"${start}" … "${end}"`;
}
