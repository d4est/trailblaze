import { parsePatternFrontmatter, splitFrontmatter, type PatternFrontmatter } from "./frontmatter.ts";
import {
  findHandWrittenMentions,
  lineOfGeneratedBlock,
  MAP_FILE,
  MISSING_MARKERS_MESSAGE,
  rebuildMap,
} from "./map.ts";
import type { Problem } from "./problem.ts";
import { PATTERNS_FOLDER, readPatternFolders, readSkillFile, writeSkillFile } from "./skill-folder.ts";

export type { Problem } from "./problem.ts";

const MISSING_MAP: Problem = { file: MAP_FILE, message: "is missing" };

/**
 * Checks every content rule on a skill folder; an empty list means it passes.
 *
 * @param skillFolder - Path of the folder holding the skill's map and its `patterns/` folder.
 */
export function checkSkillFolder(skillFolder: string): Problem[] {
  const { slugs, patterns, problems } = loadPatterns(skillFolder);
  const mapText = readSkillFile(skillFolder, MAP_FILE).text;
  if (mapText === undefined) return [...problems, MISSING_MAP];

  const mentionProblems = findHandWrittenMentions(mapText)
    .filter(({ slug }) => !slugs.has(slug))
    .map(({ slug, line }) => ({ file: MAP_FILE, line, message: unknownPatternMessage(slug) }));

  return [...problems, ...mentionProblems, ...checkMapIsFresh(mapText, patterns, problems.length === 0)];
}

/**
 * Rewrites the generated block of a skill folder's map from pattern frontmatter.
 * Writes nothing and returns the problems when the frontmatter or the map's markers are wrong.
 *
 * @param skillFolder - Path of the folder holding the skill's map and its `patterns/` folder.
 */
export function buildMap(skillFolder: string): Problem[] {
  const { patterns, problems } = loadPatterns(skillFolder);
  if (problems.length > 0) return problems;
  const mapText = readSkillFile(skillFolder, MAP_FILE).text;
  if (mapText === undefined) return [MISSING_MAP];
  const rebuilt = rebuildMap(mapText, patterns);
  if (rebuilt === undefined) return [{ file: MAP_FILE, message: MISSING_MARKERS_MESSAGE }];
  writeSkillFile(skillFolder, { path: MAP_FILE, text: rebuilt });
  return [];
}

/** Every pattern folder of a skill folder, the frontmatter of those that pass, and every problem found. */
interface LoadedPatterns {
  /** Slug of every pattern folder, valid or not, so a broken pattern is not also reported as missing. */
  slugs: ReadonlySet<string>;
  patterns: PatternFrontmatter[];
  /** Problems that stop the map from being built: missing READMEs and wrong frontmatter. */
  problems: Problem[];
}

function loadPatterns(skillFolder: string): LoadedPatterns {
  const folders = readPatternFolders(skillFolder);
  const slugs = new Set(folders.map(({ folder }) => folder));
  const patterns: PatternFrontmatter[] = [];
  const problems: Problem[] = [];

  for (const { folder, readme } of folders) {
    if (readme.text === undefined) {
      problems.push({ file: `${PATTERNS_FOLDER}/${folder}`, message: "pattern folder has no README.md" });
      continue;
    }
    const split = splitFrontmatter(readme.text);
    if (!split) {
      problems.push({ file: readme.path, line: 1, message: "README.md must open with frontmatter between --- lines" });
      continue;
    }
    const parsed = parsePatternFrontmatter(readme.path, split.yamlText, folder);
    if (!parsed.frontmatter) {
      problems.push(...parsed.problems);
      continue;
    }

    const { frontmatter, lineOf } = parsed;
    for (const field of ["conflicts_with", "nests_in", "pairs_with"] as const) {
      frontmatter[field].forEach((slug, index) => {
        if (!slugs.has(slug)) {
          problems.push({ file: readme.path, line: lineOf([field, index]), message: `field "${field}": ${unknownPatternMessage(slug)}` });
        }
      });
    }
    patterns.push(frontmatter);
  }
  return { slugs, patterns, problems };
}

/**
 * Checks that the map equals a fresh build of its generated block.
 *
 * @param canBuild - Whether the frontmatter passed; when it did not, the build would be wrong and is not compared.
 */
function checkMapIsFresh(mapText: string, patterns: readonly PatternFrontmatter[], canBuild: boolean): Problem[] {
  const line = lineOfGeneratedBlock(mapText);
  if (line === undefined) return [{ file: MAP_FILE, message: MISSING_MARKERS_MESSAGE }];
  if (!canBuild || rebuildMap(mapText, patterns) === mapText) return [];
  return [{ file: MAP_FILE, line, message: "map out of date: run `npm run build:map` and commit the result" }];
}

function unknownPatternMessage(slug: string): string {
  return `names pattern "${slug}", which has no folder under ${PATTERNS_FOLDER}/`;
}
