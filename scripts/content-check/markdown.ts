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
