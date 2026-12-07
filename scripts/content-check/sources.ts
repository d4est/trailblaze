import { z } from "zod";
import { resolveAnchorIn } from "./links.ts";
import { findHeadingAnchors, findNodes, parseMarkdown, startLine, textOf, type MarkdownNode } from "./markdown.ts";
import { containsTextFragment, describeTextFragment, parsePointer, type Pointer } from "./pointer.ts";
import type { Problem } from "./problem.ts";
import { describeSchemaIssues, oneOf } from "./schema.ts";
import type { SkillFile } from "./skill-folder.ts";

/** How a claim's source was checked (ADR-0002). */
const SOURCE_STATUSES = ["verified", "secondary", "from-memory"] as const;

type SourceStatus = (typeof SOURCE_STATUSES)[number];

const ENTRIES_SECTION = "Entries";

const DISAGREEMENTS_SECTION = "Disagreements";

/** Longest quote, counted between its quote marks: quotes rely on fair use (ADR-0003), so they stay short. */
const QUOTE_MAX_CHARACTERS = 300;

const QUOTE_WITH_LOCATION = /^["“]([\s\S]+)["”]\s*\(.+\)$/;

const required = z.string().min(1, "must not be empty");

const sourceFieldsSchema = z.strictObject({
  Author: required,
  Title: required,
  Year: z.string().regex(/^\d{4}$/, "must be a four-digit year"),
  Link: z.url({ protocol: /^https?$/, error: "must be an http or https URL" }),
  Quote: z
    .string()
    .regex(
      QUOTE_WITH_LOCATION,
      'must be a short verbatim quote in double quotes, then its location in parentheses, such as "…" (chapter 2, p. 14)',
    )
    .refine(
      (quote) => (QUOTE_WITH_LOCATION.exec(quote)?.[1] ?? "").length <= QUOTE_MAX_CHARACTERS,
      `must quote at most ${QUOTE_MAX_CHARACTERS} characters; quotes rely on fair use`,
    ),
  Status: oneOf(SOURCE_STATUSES),
  "No pointer": required.optional(),
});

/** One entry of a `sources.md`, as a footnote cites it and the live pointer check reads it. */
export interface SourceEntry {
  /** The entry's heading, such as "Smith 2001". */
  name: string;
  /** The line of its heading. */
  line: number;
  /** `undefined` when the entry's status is missing or not a source status. */
  status: SourceStatus | undefined;
  /** The Link, `undefined` when it is missing or not an http or https URL. */
  link: string | undefined;
  /** Where the Link leads in its page, `undefined` when it has no pointer or a malformed one. */
  pointer: Pointer | undefined;
}

/** The entries of a `sources.md`, and what is wrong with it. */
export interface SourcesFile {
  /** Path of the `sources.md`, relative to the skill folder. */
  path: string;
  /** Whether the file does not exist, in which case it has no entries. */
  isMissing: boolean;
  /** Each entry by the anchor of its heading. */
  entryByAnchor: ReadonlyMap<string, SourceEntry>;
  /** The anchor of every heading of the file, entries and sections alike. */
  headingAnchors: ReadonlySet<string>;
  /** The anchors within this file that its Disagreements section links to, such as `smith-2001` for `[Smith 2001](#smith-2001)`. */
  disagreementAnchors: ReadonlySet<string>;
  problems: Problem[];
}

/** A `**Field**: value` item of an entry's list. */
interface SourceField {
  name: string;
  value: string;
  line: number;
}

/**
 * Reads the entries of a `sources.md`, a pattern's or the skill folder's: each level-3 heading
 * under its "Entries" section, followed by a list of `**Field**: value` items. It checks each
 * entry's fields and collects the anchors within this file that its Disagreements section links to.
 * It also fails two entries with the same name before the first comma that quote different titles.
 *
 * @param sources - The `sources.md` to read.
 */
export function parseSources(sources: SkillFile): SourcesFile {
  const { path } = sources;
  if (sources.text === undefined) {
    return {
      path,
      isMissing: true,
      entryByAnchor: new Map(),
      headingAnchors: new Set(),
      disagreementAnchors: new Set(),
      problems: [{ file: path, message: "is missing; the claims of its folder cite their sources there" }],
    };
  }
  const tree = parseMarkdown(sources.text);
  const headings = findNodes(tree, "heading");
  const anchors = findHeadingAnchors(tree);
  const anchorOf = (heading: MarkdownNode) => anchors[headings.indexOf(heading)] ?? "";
  const children = tree.children ?? [];
  const sectionOf = (title: string) => {
    const start = children.findIndex((node) => isHeading(node, 2) && textOf(node) === title);
    if (start === -1) return undefined;
    const end = children.findIndex((node, index) => index > start && isHeading(node, 1, 2));
    return children.slice(start + 1, end === -1 ? undefined : end);
  };
  const section = sectionOf(ENTRIES_SECTION);
  if (section === undefined) {
    return {
      path,
      isMissing: false,
      entryByAnchor: new Map(),
      headingAnchors: new Set(anchors),
      disagreementAnchors: new Set(),
      problems: [{ file: path, message: `needs an "${ENTRIES_SECTION}" section with one ### heading per source` }],
    };
  }

  const entryByAnchor = new Map<string, SourceEntry>();
  const names = new Set<string>();
  const firstEntryByWorkName = new Map<string, { name: string; title: string }>();
  const problems: Problem[] = [];
  section.forEach((node, index) => {
    if (!isHeading(node, 3)) return;
    const name = textOf(node);
    const line = startLine(node);
    const next = section.findIndex((later, laterIndex) => laterIndex > index && isHeading(later, 3));
    const body = section.slice(index + 1, next === -1 ? undefined : next);
    const fields = body.filter((part) => part.type === "list").flatMap((list) => list.children ?? []);

    // GitHub would number the second anchor, but a reader of the footnote could not tell the two apart.
    if (names.has(name)) {
      problems.push({ file: path, line, message: `entry "${name}" appears twice; give each entry its own heading` });
      return;
    }
    names.add(name);
    const { problems: fieldProblems, title, ...entry } = checkEntryFields(path, name, line, fields);
    entryByAnchor.set(anchorOf(node), { name, line, ...entry });
    problems.push(...fieldProblems);

    // The footnote shows only the heading, so the part a reader sees before the comma names one work.
    if (title === undefined) return;
    const workName = name.split(",")[0]!;
    const first = firstEntryByWorkName.get(workName);
    if (first === undefined) firstEntryByWorkName.set(workName, { name, title });
    else if (first.title !== title) {
      const titleWord = title.split(/\s+/).at(-1)!.replace(/[^\p{L}\p{N}-]/gu, "");
      problems.push({
        file: path,
        line,
        message: `entry "${name}" quotes "${title}", but "${first.name}" with the same name before the first comma quotes "${first.title}"; give each work its own name, with a word of its title after the year, such as "${workName} ${titleWord}"`,
      });
    }
  });
  const disagreementLinks = (sectionOf(DISAGREEMENTS_SECTION) ?? []).flatMap((node) => findNodes(node, "link"));
  const disagreementAnchors = new Set(disagreementLinks.flatMap(({ url }) => resolveAnchorIn(path, url ?? "", path) ?? []));
  return { path, isMissing: false, entryByAnchor, headingAnchors: new Set(anchors), disagreementAnchors, problems };
}

function checkEntryFields(
  path: string,
  name: string,
  headingLine: number,
  items: readonly MarkdownNode[],
): Omit<SourceEntry, "name" | "line"> & { title: string | undefined; problems: Problem[] } {
  const problems: Problem[] = [];
  const fields: SourceField[] = [];
  for (const item of items) {
    const field = readField(item);
    if (field) fields.push(field);
    else problems.push({ file: path, line: startLine(item), message: `entry "${name}": write each field as **Field**: value` });
  }

  const valueByName = Object.fromEntries(fields.map(({ name: field, value }) => [field, value]));
  const result = sourceFieldsSchema.safeParse(valueByName);
  if (!result.success) {
    const schemaProblems = describeSchemaIssues(result.error.issues, {
      file: path,
      lineOf: ([field]) => fields.find(({ name: known }) => known === field)?.line ?? headingLine,
      isPresent: ([field]) => String(field) in valueByName,
      describeUnknownKey: ([field]) => `field "${String(field)}" is not a source field`,
    });
    problems.push(...schemaProblems.map((problem) => ({ ...problem, message: `entry "${name}": ${problem.message}` })));
  }
  const status = SOURCE_STATUSES.find((known) => known === valueByName["Status"]);
  const fieldAt = (field: string) => ({ file: path, line: fields.find(({ name: known }) => known === field)?.line ?? headingLine });
  const { link, pointer, problems: linkProblems } = checkPointer(valueByName, status);
  const pointerProblems = linkProblems.map(({ field, message }) => ({
    ...fieldAt(field),
    message: `entry "${name}": field "${field}": ${message}`,
  }));
  problems.push(...pointerProblems);
  const title = valueByName["Title"] || undefined;
  return { status, link, pointer, title, problems: problems.sort((a, b) => (a.line ?? 0) - (b.line ?? 0)) };
}

/**
 * Checks that an entry's Link points at its quote where its status asks for it: a verified entry
 * needs a text fragment found in its Quote or `#page=`, unless **No pointer** gives the reason it has
 * none; a from-memory entry may not carry one. A secondary entry need not point, but a text fragment it
 * carries must be in its Quote too.
 *
 * @param valueByName - The entry's fields; a field the schema refused is skipped here.
 * @returns The Link and its pointer when they are well formed, and the problems found.
 */
function checkPointer(
  valueByName: Record<string, string>,
  status: SourceStatus | undefined,
): { link: string | undefined; pointer: Pointer | undefined; problems: { field: string; message: string }[] } {
  const link = valueByName["Link"];
  if (link === undefined || !sourceFieldsSchema.shape.Link.safeParse(link).success) return { link: undefined, pointer: undefined, problems: [] };
  const linkPointer = parsePointer(link);
  if ("problem" in linkPointer) return { link, pointer: undefined, problems: [{ field: "Link", message: linkPointer.problem }] };
  const { pointer } = linkPointer;
  const reason = valueByName["No pointer"];
  const problems = checkNoPointer(reason, pointer, status);
  if (pointer === undefined) {
    if (status === "verified" && reason === undefined) {
      problems.push({
        field: "Link",
        message:
          "a verified entry's Link points at its quote: a text fragment (#:~:text=) on an HTML page, #page=N in a PDF; when no page holds the quote, add **No pointer**: <reason>",
      });
    }
    return { link, pointer, problems };
  }
  if (status === "from-memory") {
    problems.push({ field: "Link", message: "a from-memory entry carries no pointer (a text fragment or #page=): its quote is not checked against the text yet" });
  }
  const quote = valueByName["Quote"];
  const quoteText = quote !== undefined && sourceFieldsSchema.shape.Quote.safeParse(quote).success ? QUOTE_WITH_LOCATION.exec(quote)?.[1] : undefined;
  if (pointer.kind === "text" && quoteText !== undefined && !containsTextFragment(quoteText, pointer)) {
    const orderNote = pointer.end === undefined ? "" : ", start before end";
    problems.push({
      field: "Link",
      message: `its text fragment ${describeTextFragment(pointer)} is not in the Quote${orderNote}; a browser would open the top of the page`,
    });
  }
  return { link, pointer, problems };
}

/**
 * Checks where **No pointer** may stand: on a verified entry only, since only its Link must point, and
 * never beside a pointer, since its reason would then be false.
 *
 * @param reason - The field's value, `undefined` when the entry has none; an empty one is the schema's to report.
 */
function checkNoPointer(reason: string | undefined, pointer: Pointer | undefined, status: SourceStatus | undefined): { field: string; message: string }[] {
  if (!reason) return [];
  if (status !== "verified") return [{ field: "No pointer", message: "only a verified entry says it has no pointer" }];
  if (pointer !== undefined) return [{ field: "No pointer", message: "the Link already points at the quote" }];
  return [];
}

/** Reads a `**Field**: value` list item; `undefined` when the item has another shape. */
function readField(item: MarkdownNode): SourceField | undefined {
  const paragraph = item.children?.[0];
  const [label, ...rest] = paragraph?.type === "paragraph" ? (paragraph.children ?? []) : [];
  if (label?.type !== "strong") return undefined;
  const parts = rest.filter((part) => !(part.type === "text" && /^:?\s*$/.test(part.value ?? "")));
  const onlyLink = parts.length === 1 && parts[0]!.type === "link" ? parts[0]!.url : undefined;
  const value = onlyLink ?? rest.map(textOf).join("").replace(/^:\s*/, "").trim();
  return { name: textOf(label), value, line: startLine(item) };
}

function isHeading(node: MarkdownNode, ...depths: number[]): boolean {
  return node.type === "heading" && depths.includes(node.depth ?? 0);
}
