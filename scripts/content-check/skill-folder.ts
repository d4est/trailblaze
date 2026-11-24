import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** Folder under the skill folder that holds one folder per pattern. */
export const PATTERNS_FOLDER = "patterns";

/** The folder contributors copy to start a pattern; it is not a pattern itself. */
export const TEMPLATE_FOLDER = "_template";

/** Folder under the skill folder that holds one file per stack. */
export const STACKS_FOLDER = "stacks";

/** The stack file contributors copy to start a stack; it is not a stack itself. */
export const STACK_TEMPLATE_FILE = "_template.md";

/** The rules for combining patterns, whose claims cite the skill folder's own sources file. */
export const COMBINE_FILE = "combine.md";

/** The sources file that the claims of its folder cite: a pattern folder's, or the skill folder's for `combine.md`. */
export const SOURCES_FILE = "sources.md";

/** Says that a slug names no pattern folder, wherever the slug was written. */
export function unknownPatternMessage(slug: string): string {
  return `names pattern "${slug}", which has no folder under ${PATTERNS_FOLDER}/`;
}

/** A file of the skill folder, read but not parsed. */
export interface SkillFile {
  /** Path relative to the skill folder. */
  path: string;
  /** The file's text, or `undefined` when it does not exist. */
  text: string | undefined;
}

/** A markdown file of the skill folder that exists, read but not parsed. */
export interface MarkdownFile {
  /** Path relative to the skill folder, with `/` between folders. */
  path: string;
  text: string;
}

/** A pattern folder and its markdown files, before any parsing. */
interface PatternFolder {
  /** Folder name, which must equal the pattern's `id`. */
  folder: string;
  readme: SkillFile;
  faq: SkillFile;
  history: SkillFile;
  sources: SkillFile;
}

/**
 * Reads every pattern folder of a skill folder, the template's included, in folder-name order.
 *
 * @param skillFolder - Path of the folder holding the skill's map and its `patterns/` folder.
 */
export function readPatternFolders(skillFolder: string): PatternFolder[] {
  const patternsFolder = join(skillFolder, PATTERNS_FOLDER);
  if (!existsSync(patternsFolder)) return [];
  return readdirSync(patternsFolder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
    .map((folder) => ({
      folder,
      readme: readSkillFile(skillFolder, `${PATTERNS_FOLDER}/${folder}/README.md`),
      faq: readSkillFile(skillFolder, `${PATTERNS_FOLDER}/${folder}/faq.md`),
      history: readSkillFile(skillFolder, `${PATTERNS_FOLDER}/${folder}/history.md`),
      sources: readSkillFile(skillFolder, `${PATTERNS_FOLDER}/${folder}/${SOURCES_FILE}`),
    }));
}

/**
 * Reads every markdown file of a skill folder, in any depth of folder, in path order.
 *
 * @param skillFolder - Path of the skill folder.
 */
export function readMarkdownFiles(skillFolder: string): MarkdownFile[] {
  return readdirSync(skillFolder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => relative(skillFolder, join(entry.parentPath, entry.name)).split(sep).join("/"))
    .sort()
    .map((path) => ({ path, text: readFileSync(join(skillFolder, path), "utf8") }));
}

/**
 * Reads one file of a skill folder.
 *
 * @param skillFolder - Path of the skill folder.
 * @param path - The file's path relative to the skill folder.
 */
export function readSkillFile(skillFolder: string, path: string): SkillFile {
  const absolutePath = join(skillFolder, path);
  return { path, text: existsSync(absolutePath) ? readFileSync(absolutePath, "utf8") : undefined };
}

/**
 * Writes one file of a skill folder, replacing what it held.
 *
 * @param skillFolder - Path of the skill folder.
 * @param file - The file's path relative to the skill folder, and its new text.
 */
export function writeSkillFile(skillFolder: string, file: { path: string; text: string }): void {
  writeFileSync(join(skillFolder, file.path), file.text);
}
