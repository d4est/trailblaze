import { resolveLink } from "./links.ts";
import { findNodes, parseMarkdown, startLine, type MarkdownBody } from "./markdown.ts";
import type { Problem } from "./problem.ts";
import type { SkillFile } from "./skill-folder.ts";
import { parseSources, type PatternSources } from "./sources.ts";

/** A footnote mark as written, `[^label]`, left as plain text when nothing defines it. */
const FOOTNOTE_MARK = /\[\^([^\]\s]+)\]/g;

/** The files of one pattern whose claims are footnoted, and its `sources.md`. */
interface PatternCitations {
  /** Its README body, after the frontmatter. */
  readme: MarkdownBody;
  history: SkillFile;
  faq: SkillFile;
  sources: SkillFile;
}

/**
 * Checks that every claim of a pattern traces to its sources (ADR-0002): each footnote in its
 * README, `history.md` and `faq.md` has a definition linking to an entry of its `sources.md`, and
 * each entry holds the fields a reader needs to check the claim. Footnote marks inside code are
 * not footnotes.
 *
 * @param pattern - The pattern's files; a missing `history.md` holds no claims.
 * @param isReviewed - Whether the pattern's status is `reviewed`, which allows only `verified` or
 * `secondary` sources.
 */
export function checkCitations(pattern: PatternCitations, isReviewed: boolean): Problem[] {
  const sources = parseSources(pattern.sources);
  const bodies = [pattern.readme, ...[pattern.history, pattern.faq].flatMap(wholeFile)];
  return [...sources.problems, ...bodies.flatMap((body) => checkFootnotes(body, sources, isReviewed))];
}

function wholeFile({ path, text }: SkillFile): MarkdownBody[] {
  return text === undefined ? [] : [{ file: path, body: text, bodyLineOffset: 0 }];
}

function checkFootnotes(markdown: MarkdownBody, sources: PatternSources, isReviewed: boolean): Problem[] {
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
      const target = resolveLink(markdown.file, link.url ?? "");
      return target?.path === sources.path && target.anchor !== undefined ? [{ link, anchor: target.anchor }] : [];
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
