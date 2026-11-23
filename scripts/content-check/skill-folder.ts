import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Folder under the skill folder that holds one folder per pattern. */
export const PATTERNS_FOLDER = "patterns";

/** The folder contributors copy to start a pattern; it is not a pattern itself. */
export const TEMPLATE_FOLDER = "_template";

/** A file of the skill folder, read but not parsed. */
export interface SkillFile {
  /** Path relative to the skill folder. */
  path: string;
  /** The file's text, or `undefined` when it does not exist. */
  text: string | undefined;
}

/** A pattern folder and its README and FAQ, before any parsing. */
interface PatternFolder {
  /** Folder name, which must equal the pattern's `id`. */
  folder: string;
  readme: SkillFile;
  faq: SkillFile;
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
    }));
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
