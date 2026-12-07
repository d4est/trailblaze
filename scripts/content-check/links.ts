import { existsSync } from "node:fs";
import { join, posix } from "node:path";
import { splitFrontmatter } from "./frontmatter.ts";
import { findHeadingAnchors, findNodes, parseMarkdown, startLine } from "./markdown.ts";
import type { Problem } from "./problem.ts";
import { PATTERNS_FOLDER, TEMPLATE_FOLDER, unknownPatternMessage, type MarkdownFile } from "./skill-folder.ts";

/** A URL with a scheme (`https:`, `mailto:`) or protocol-relative: not a file of the skill. */
const NOT_A_FILE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

const TEMPLATE_PATH = `${PATTERNS_FOLDER}/${TEMPLATE_FOLDER}`;

/** Where a relative link points, as a path from the skill folder and the heading anchor after `#`. */
interface LinkTarget {
  path: string;
  /** The part after `#`, or `undefined` when the link has none. */
  anchor: string | undefined;
}

/**
 * Checks that every relative link, reference definition and image of the given markdown files points
 * to a file or folder inside the skill folder, which single-skill installs ship alone, and that a
 * `#` part names a heading of the markdown file it points to. A link may not point into the pattern
 * template from outside it, since the template is not a pattern. Text inside code is never read as a link.
 *
 * @param skillFolder - Path of the skill folder the files belong to.
 * @param files - Every markdown file of the skill folder, frontmatter included.
 */
export function checkRelativeLinks(skillFolder: string, files: readonly MarkdownFile[]): Problem[] {
  const anchorsByPath = new Map(files.map((file) => [file.path, () => findHeadingAnchors(parseMarkdown(bodyOf(file).body))]));
  return files.flatMap((file) => {
    const { body, bodyLineOffset } = bodyOf(file);
    const tree = parseMarkdown(body);
    return ["link", "definition", "image"].flatMap((type) =>
      findNodes(tree, type).flatMap((node) => {
        const url = node.url ?? "";
        const target = resolveLink(file.path, url);
        if (target === undefined) return [];
        const message = describeBrokenLink(skillFolder, file.path, url, target, anchorsByPath.get(target.path));
        return message === undefined ? [] : [{ file: file.path, line: startLine(node) + bodyLineOffset, message }];
      }),
    );
  });
}

/**
 * Resolves where a link written in one file of the skill folder points; `undefined` when it points
 * to the web rather than to a file of the skill.
 *
 * @param fromFile - Path of the file holding the link, relative to the skill folder.
 * @param url - The link's target as written.
 */
function resolveLink(fromFile: string, url: string): LinkTarget | undefined {
  if (url === "" || NOT_A_FILE.test(url) || url.startsWith("/")) return undefined;
  const [pathAndQuery = "", anchor] = url.split("#", 2);
  const path = safeDecode(pathAndQuery.replace(/\?.*$/, ""));
  return { path: path === "" ? fromFile : posix.normalize(posix.join(posix.dirname(fromFile), path)), anchor };
}

/**
 * Resolves the heading anchor a link names in one given file of the skill folder, such as `smith-2001`
 * for `sources.md#smith-2001`; `undefined` when the link points elsewhere or names no anchor.
 *
 * @param fromFile - Path of the file holding the link, relative to the skill folder.
 * @param url - The link's target as written.
 * @param targetFile - Path of the file whose anchor is wanted, relative to the skill folder.
 */
export function resolveAnchorIn(fromFile: string, url: string, targetFile: string): string | undefined {
  const target = resolveLink(fromFile, url);
  return target?.path === targetFile ? target.anchor : undefined;
}

function describeBrokenLink(
  skillFolder: string,
  fromFile: string,
  url: string,
  target: LinkTarget,
  anchorsOfTarget: (() => string[]) | undefined,
): string | undefined {
  if (target.path === ".." || target.path.startsWith("../")) {
    return `link "${url}" points outside the skill folder, which single-skill installs ship alone`;
  }
  const isInTemplate = (path: string) => path === TEMPLATE_PATH || path.startsWith(`${TEMPLATE_PATH}/`);
  if (isInTemplate(target.path) && !isInTemplate(fromFile)) {
    return `link "${url}" points to the template, which is not a pattern`;
  }
  if (!existsSync(join(skillFolder, target.path))) {
    const missingPattern = new RegExp(`^${PATTERNS_FOLDER}/([^/]+)`).exec(target.path)?.[1];
    return missingPattern !== undefined && !existsSync(join(skillFolder, PATTERNS_FOLDER, missingPattern))
      ? unknownPatternMessage(missingPattern)
      : `link "${url}" points to no file`;
  }
  if (target.anchor !== undefined && anchorsOfTarget && !anchorsOfTarget().includes(target.anchor)) {
    const where = target.path === fromFile ? "this file" : posix.basename(target.path);
    return `link "${url}" names no heading of ${where}`;
  }
  return undefined;
}

function bodyOf(file: MarkdownFile): { body: string; bodyLineOffset: number } {
  const split = splitFrontmatter(file.text);
  return { body: split?.body ?? file.text, bodyLineOffset: split?.bodyLineOffset ?? 0 };
}

/** Percent-decodes a link path, keeping it as written when it is not valid percent-encoding. */
function safeDecode(path: string): string {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}
