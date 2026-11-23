import { findNodes, parseMarkdown, type MarkdownNode } from "./markdown.ts";
import type { Problem } from "./problem.ts";
import type { SkillFile } from "./skill-folder.ts";

/** The README sections every pattern has, in the order the spec fixes. */
const README_SECTIONS = [
  "TL;DR",
  "Definition and core rule",
  "Problem and forces",
  "Enters when / Avoid when",
  "Trade-offs",
  "Combines with",
  "Example",
  "Enforcement",
  "Common misreadings",
  "Adopt / exit",
  "FAQ",
] as const;

const FAQ_SECTION = "FAQ";

/** A README body after its frontmatter, and the file it came from. */
interface ReadmeBody {
  file: string;
  body: string;
  /** Lines of frontmatter before the body, added to body line numbers. */
  bodyLineOffset: number;
}

/**
 * Checks that a README's level-2 sections are exactly the spec's, in order, and that its FAQ section
 * lists exactly the level-2 question headings of `faq.md`, in the same order.
 *
 * @param readme - The README body after its frontmatter.
 * @param faq - The pattern's `faq.md`.
 */
export function checkReadmeShape(readme: ReadmeBody, faq: SkillFile): Problem[] {
  const tree = parseMarkdown(readme.body);
  const sections = sectionHeadings(tree).map((heading) => ({
    title: textOf(heading),
    line: startLine(heading) + readme.bodyLineOffset,
    node: heading,
  }));
  const problems: Problem[] = [];

  const known = sections.filter(({ title, line }) => {
    if ((README_SECTIONS as readonly string[]).includes(title)) return true;
    problems.push({ file: readme.file, line, message: `section "${title}" is not a README section` });
    return false;
  });
  for (const section of README_SECTIONS) {
    if (!known.some(({ title }) => title === section)) {
      problems.push({ file: readme.file, message: `missing section "${section}"` });
    }
  }
  const outOfOrder = known.find(
    ({ title }, index) => index > 0 && sectionRank(title) <= sectionRank(known[index - 1]!.title),
  );
  if (outOfOrder) {
    problems.push({
      file: readme.file,
      line: outOfOrder.line,
      message: `sections out of order: expected ${README_SECTIONS.join(", ")}`,
    });
  }

  const faqSection = known.find(({ title }) => title === FAQ_SECTION);
  if (faq.text === undefined) {
    problems.push({ file: faq.path, message: "is missing; every pattern answers its FAQ there" });
  } else if (faqSection) {
    const listed = faqTitlesListed(tree, faqSection.node);
    const asked = sectionHeadings(parseMarkdown(faq.text)).map(textOf);
    if (listed.join("\n") !== asked.join("\n")) {
      problems.push({
        file: readme.file,
        line: faqSection.line,
        message: `FAQ titles must match the faq.md headings: README lists ${quoteAll(listed)}; faq.md asks ${quoteAll(asked)}`,
      });
    }
  }
  return problems;
}

/** Finds the level-2 headings, which are a README's sections and a FAQ's questions. */
function sectionHeadings(tree: MarkdownNode): MarkdownNode[] {
  return findNodes(tree, "heading").filter((heading) => heading.depth === 2);
}

function sectionRank(title: string): number {
  return (README_SECTIONS as readonly string[]).indexOf(title);
}

/** Reads the text of each list item between the FAQ heading and the next level-1 or level-2 heading. */
function faqTitlesListed(tree: MarkdownNode, faqHeading: MarkdownNode): string[] {
  const children = tree.children ?? [];
  const start = children.indexOf(faqHeading) + 1;
  const next = children.findIndex((node, index) => index >= start && node.type === "heading" && (node.depth ?? 0) <= 2);
  return children
    .slice(start, next === -1 ? undefined : next)
    .filter((node) => node.type === "list")
    .flatMap((list) => list.children ?? [])
    .map(textOf);
}

function textOf(node: MarkdownNode): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("").trim();
}

function startLine(node: MarkdownNode): number {
  return node.position?.start.line ?? 1;
}

function quoteAll(titles: readonly string[]): string {
  return titles.length === 0 ? "nothing" : titles.map((title) => `"${title}"`).join(", ");
}
