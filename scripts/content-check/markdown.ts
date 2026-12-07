import { remark } from "remark";
import remarkGfm from "remark-gfm";

/** The parts of a markdown syntax tree node the checks read. */
export interface MarkdownNode {
  type: string;
  children?: MarkdownNode[];
  /** Text of `text`, `inlineCode`, `code` and `html` nodes. */
  value?: string;
  /** Target of `link` and `definition` nodes. */
  url?: string;
  /** Level of `heading` nodes, 1 to 6. */
  depth?: number;
  /** Label of `footnoteReference` and `footnoteDefinition` nodes, as written between `[^` and `]`. */
  label?: string;
  /** Label of `footnoteReference` and `footnoteDefinition` nodes in lower case, the same for a mark and the definition GitHub pairs it with, such as `core` for `[^Core]`. */
  identifier?: string;
  position?: { start: { line: number; offset?: number }; end: { line: number; offset?: number } };
}

const parser = remark().use(remarkGfm);

/** Parses GitHub-flavoured markdown into its syntax tree, so code blocks are never read as markup. */
export function parseMarkdown(text: string): MarkdownNode {
  return parser.parse(text) as MarkdownNode;
}

/** Finds every node of a syntax tree with the given type, such as `"link"`, in document order. */
export function findNodes(tree: MarkdownNode, type: string): MarkdownNode[] {
  const found: MarkdownNode[] = [];
  const visit = (node: MarkdownNode) => {
    if (node.type === type) found.push(node);
    node.children?.forEach(visit);
  };
  visit(tree);
  return found;
}

/** A markdown file's text after any frontmatter, and the file it came from. */
export interface MarkdownBody {
  /** Path of the file, relative to the skill folder. */
  file: string;
  body: string;
  /** Lines of frontmatter before the body, added to body line numbers. */
  bodyLineOffset: number;
}

/** Gets the plain text of a node and everything inside it, markup dropped, trimmed at the outer level. */
export function textOf(node: MarkdownNode): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("").trim();
}

/** Gets the 1-based line where a node starts in the text it was parsed from. */
export function startLine(node: MarkdownNode): number {
  return node.position?.start.line ?? 1;
}

/**
 * Lists the anchor GitHub gives each heading of a syntax tree, which a link's `#` part names: lowercased,
 * with every character but letters, accent marks, digits, spaces, hyphens and underscores dropped and each
 * space turned into a hyphen, so "Smith 2001" becomes `smith-2001`. A heading whose anchor an earlier heading
 * already has gets the first of `-1`, `-2` and so on that no earlier heading has, so every anchor of a file is
 * distinct: "Notes", "Notes", "Notes 1" give `notes`, `notes-1`, `notes-1-1`.
 */
export function findHeadingAnchors(tree: MarkdownNode): string[] {
  const takenAnchors = new Set<string>();
  return findNodes(tree, "heading").map((heading) => {
    const base = textOf(heading)
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N} _-]/gu, "")
      .replace(/ /g, "-");
    let anchor = base;
    for (let suffix = 1; takenAnchors.has(anchor); suffix += 1) anchor = `${base}-${suffix}`;
    takenAnchors.add(anchor);
    return anchor;
  });
}
