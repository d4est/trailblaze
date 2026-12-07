import { resolveAnchorIn } from "./links.ts";
import { findNodes, parseMarkdown, startLine, type MarkdownBody } from "./markdown.ts";
import type { Problem } from "./problem.ts";
import type { SkillFile } from "./skill-folder.ts";
import { parseSources, type SourcesFile } from "./sources.ts";

/** A footnote mark as written, `[^label]`, left as plain text when nothing defines it. */
const FOOTNOTE_MARK = /\[\^([^\]\s]+)\]/g;

/** Files whose claims are footnoted, and the `sources.md` beside them that their footnotes cite. */
interface Citations {
  /** The files holding the claims, as a body or whole; a file that does not exist holds none. */
  claimFiles: readonly (MarkdownBody | SkillFile)[];
  sources: SkillFile;
  /** Whether the files belong to a `reviewed` pattern, which allows only `verified` or `secondary` sources. */
  isReviewed: boolean;
}

/**
 * Checks that every claim traces to its sources (ADR-0002): each footnote in the given files has a
 * definition linking to an entry of the `sources.md` beside them, and each entry holds the fields a
 * reader needs to check the claim. Each entry is cited, by a footnote or by a link under the
 * Disagreements section of its `sources.md`. Footnote marks inside code are not footnotes.
 *
 * @param citations - A pattern's README body, `history.md` and `faq.md` with its `sources.md`, or
 * `combine.md` with the skill folder's `sources.md`.
 */
export function checkCitations({ claimFiles, sources: sourcesFile, isReviewed }: Citations): Problem[] {
  const sources = parseSources(sourcesFile);
  const bodies = claimFiles.flatMap(bodiesOf);
  return [...sources.problems, ...checkEveryEntryCited(bodies, sources), ...bodies.flatMap((body) => checkFootnotes(body, sources, isReviewed))];
}

function checkEveryEntryCited(bodies: readonly MarkdownBody[], sources: SourcesFile): Problem[] {
  const footnoteAnchors = bodies.flatMap((markdown) => {
    const tree = parseMarkdown(markdown.body);
    const markedIdentifiers = new Set(findNodes(tree, "footnoteReference").map(({ identifier }) => identifier));
    return findNodes(tree, "footnoteDefinition")
      .filter(({ identifier }) => markedIdentifiers.has(identifier))
      .flatMap((definition) => findNodes(definition, "link"))
      .flatMap((link) => resolveAnchorIn(markdown.file, link.url ?? "", sources.path) ?? []);
  });
  const citedAnchors = new Set([...footnoteAnchors, ...sources.disagreementAnchors]);
  return [...sources.entryByAnchor]
    .filter(([anchor]) => !citedAnchors.has(anchor))
    .map(([, { name, line }]) => ({
      file: sources.path,
      line,
      message: `entry "${name}" is cited by no footnote and no link under Disagreements; drop it`,
    }));
}

function bodiesOf(file: MarkdownBody | SkillFile): MarkdownBody[] {
  if ("body" in file) return [file];
  return file.text === undefined ? [] : [{ file: file.path, body: file.text, bodyLineOffset: 0 }];
}

function checkFootnotes(markdown: MarkdownBody, sources: SourcesFile, isReviewed: boolean): Problem[] {
  const tree = parseMarkdown(markdown.body);
  const at = (line: number) => ({ file: markdown.file, line: line + markdown.bodyLineOffset });

  // A mark with no definition is not parsed as a footnote, so it is found in the text it was left as.
  const undefinedMarks = findNodes(tree, "text").flatMap((node) =>
    [...(node.value ?? "").matchAll(FOOTNOTE_MARK)].map((match) => ({
      ...at(startLine(node) + (node.value ?? "").slice(0, match.index).split("\n").length - 1),
      message: `footnote [^${match[1]}] has no definition`,
    })),
  );

  const definitionProblems = findNodes(tree, "footnoteDefinition").flatMap((definition) => {
    const label = `[^${definition.label}]`;
    const citations = findNodes(definition, "link").flatMap((link) => {
      const anchor = resolveAnchorIn(markdown.file, link.url ?? "", sources.path);
      return anchor === undefined ? [] : [{ link, anchor }];
    });
    if (citations.length === 0) {
      return [{ ...at(startLine(definition)), message: `footnote ${label} must link to its entry in sources.md, such as [Smith 2001](sources.md#smith-2001)` }];
    }
    // The link check reports a missing sources.md and an anchor that names no heading of it.
    if (sources.isMissing) return [];
    return citations.flatMap(({ link, anchor }) => {
      const entry = sources.entryByAnchor.get(anchor);
      if (!entry && !sources.headingAnchors.has(anchor)) return [];
      if (!entry) {
        return [{ ...at(startLine(link)), message: `footnote ${label} links to "${link.url}", which is no entry of sources.md` }];
      }
      if (isReviewed && entry.status === "from-memory") {
        return [
          {
            ...at(startLine(link)),
            message: `footnote ${label} cites "${entry.name}", whose source status is from-memory; a reviewed pattern cites only verified or secondary sources`,
          },
        ];
      }
      return [];
    });
  });
  return [...undefinedMarks, ...definitionProblems].sort((a, b) => a.line - b.line);
}
