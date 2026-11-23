import { QUESTIONS, type PatternFrontmatter } from "./frontmatter.ts";
import { PATTERNS_FOLDER, STACKS_FOLDER } from "./skill-folder.ts";
import type { Stack } from "./stacks.ts";

/** The map's path in the skill folder. */
export const MAP_FILE = "map.md";

const START_MARKER = "<!-- generated:start -->";
const END_MARKER = "<!-- generated:end -->";

/** Says where the generated block must go, for a map that lacks its markers. */
export const MISSING_MARKERS_MESSAGE = `needs a ${START_MARKER} line followed by a ${END_MARKER} line`;

/** Where the generated block sits in a map's text, as character offsets. */
interface GeneratedBlock {
  /** Offset of the start marker's first character. */
  start: number;
  /** Offset just past the end marker. */
  end: number;
}

function findGeneratedBlock(mapText: string): GeneratedBlock | undefined {
  const start = mapText.indexOf(START_MARKER);
  const endMarker = mapText.indexOf(END_MARKER, start);
  if (start === -1 || endMarker === -1) return undefined;
  return { start, end: endMarker + END_MARKER.length };
}

/** Finds the 1-based line of the start marker; `undefined` when the map lacks its markers. */
export function lineOfGeneratedBlock(mapText: string): number | undefined {
  const block = findGeneratedBlock(mapText);
  return block && mapText.slice(0, block.start).split("\n").length;
}

/**
 * Replaces a map's generated block, markers included, with a fresh one, leaving every other
 * character as it was. `undefined` when the map lacks its markers.
 *
 * @param mapText - The map as committed.
 * @param patterns - Frontmatter of every pattern, which the block is built from.
 * @param stacks - Every stack, listed in the block's "Common stacks" section.
 */
export function rebuildMap(
  mapText: string,
  patterns: readonly PatternFrontmatter[],
  stacks: readonly Stack[],
): string | undefined {
  const block = findGeneratedBlock(mapText);
  if (!block) return undefined;
  return mapText.slice(0, block.start) + renderGeneratedBlock(patterns, stacks) + mapText.slice(block.end);
}

function renderGeneratedBlock(patterns: readonly PatternFrontmatter[], stacks: readonly Stack[]): string {
  const sections = [
    START_MARKER,
    "<!-- Built by `npm run build:map` from pattern frontmatter and stack files: edit those, not this block. -->",
    "",
    "## Patterns by question",
    ...QUESTIONS.flatMap((question) => ["", `### ${question}`, "", ...questionTable(patterns.filter((p) => p.question === question))]),
    "",
    "## Conflicts",
    "",
    "Patterns that answer one question in incompatible ways: never both in one place.",
    "",
    ...relationTable(patterns, "Conflicts with", (p) => p.conflicts_with),
    "",
    "## Nesting",
    "",
    "Patterns that sit inside another as a black box behind its interface.",
    "",
    ...relationTable(patterns, "Nests in", (p) => p.nests_in),
    "",
    "## Common stacks",
    "",
    "Known-good combinations of patterns, at most one per question. Weigh each against the project's forces, as you would a pattern.",
    "",
    ...stackTable(stacks),
    END_MARKER,
  ];
  return sections.join("\n");
}

function questionTable(patterns: readonly PatternFrontmatter[]): string[] {
  if (patterns.length === 0) return ["No pattern answers this question yet."];
  return [
    "| Pattern | Kind | Enters when | Avoid when | Also touches | Status |",
    "| --- | --- | --- | --- | --- | --- |",
    ...patterns.map((p) =>
      row([patternLink(p.id), p.kind, p.enters_when.join("; "), p.avoid_when.join("; "), p.also_touches.join(", ") || "—", p.status]),
    ),
  ];
}

function relationTable(
  patterns: readonly PatternFrontmatter[],
  heading: string,
  related: (pattern: PatternFrontmatter) => readonly string[],
): string[] {
  const rows = patterns.filter((p) => related(p).length > 0);
  if (rows.length === 0) return ["None declared."];
  return [
    `| Pattern | ${heading} |`,
    "| --- | --- |",
    ...rows.map((p) => row([patternLink(p.id), related(p).map(patternLink).join(", ")])),
  ];
}

function stackTable(stacks: readonly Stack[]): string[] {
  if (stacks.length === 0) return ["No stack declared yet."];
  return [
    "| Stack | Patterns | Fits when |",
    "| --- | --- | --- |",
    ...stacks.map(({ slug, frontmatter }) => {
      const patterns = QUESTIONS.flatMap((question) => {
        const listed = frontmatter.patterns[question];
        return listed === undefined ? [] : [`${question}: ${patternLink(listed)}`];
      });
      return row([`[${slug}](${STACKS_FOLDER}/${slug}.md)`, patterns.join("; "), frontmatter.fits_when.join("; ")]);
    }),
  ];
}

function patternLink(slug: string): string {
  return `[${slug}](${PATTERNS_FOLDER}/${slug}/README.md)`;
}

function row(cells: readonly string[]): string {
  return `| ${cells.map((cell) => cell.replace(/\s+/g, " ").replace(/\|/g, "\\|")).join(" | ")} |`;
}
