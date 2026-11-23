import { parsePatternFrontmatter, splitFrontmatter } from "./frontmatter.ts";
import type { Problem } from "./problem.ts";
import { PATTERNS_FOLDER, readPatternFolders } from "./skill-folder.ts";

export type { Problem } from "./problem.ts";

/**
 * Checks every content rule on a skill folder; an empty list means it passes.
 *
 * @param skillFolder - Path of the folder holding the skill's `patterns/` folder.
 */
export function checkSkillFolder(skillFolder: string): Problem[] {
  return readPatternFolders(skillFolder).flatMap(({ folder, readme }) => {
    if (readme.text === undefined) {
      return [{ file: `${PATTERNS_FOLDER}/${folder}`, message: "pattern folder has no README.md" }];
    }
    const split = splitFrontmatter(readme.text);
    if (!split) {
      return [{ file: readme.path, line: 1, message: "README.md must open with frontmatter between --- lines" }];
    }
    const parsed = parsePatternFrontmatter(readme.path, split.yamlText, folder);
    return parsed.frontmatter ? [] : parsed.problems;
  });
}
