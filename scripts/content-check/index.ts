import { checkCitations } from "./citations.ts";
import { parsePatternFrontmatter, splitFrontmatter, type PatternFrontmatter } from "./frontmatter.ts";
import { checkRelativeLinks } from "./links.ts";
import { lineOfGeneratedBlock, MAP_FILE, MISSING_MARKERS_MESSAGE, rebuildMap } from "./map.ts";
import type { Problem } from "./problem.ts";
import { checkReadmeShape } from "./readme-shape.ts";
import {
  PATTERNS_FOLDER,
  readMarkdownFiles,
  readPatternFolders,
  readSkillFile,
  TEMPLATE_FOLDER,
  unknownPatternMessage,
  writeSkillFile,
} from "./skill-folder.ts";

export type { Problem } from "./problem.ts";

const MISSING_MAP: Problem = { file: MAP_FILE, message: "is missing" };

/**
 * Checks every content rule on a skill folder; an empty list means it passes.
 *
 * @param skillFolder - Path of the folder holding the skill's map and its `patterns/` folder.
 */
export function checkSkillFolder(skillFolder: string): Problem[] {
  const { patterns, problems, shapeProblems, citationProblems } = loadPatterns(skillFolder);
  const linkProblems = checkRelativeLinks(skillFolder, readMarkdownFiles(skillFolder));
  const mapText = readSkillFile(skillFolder, MAP_FILE).text;
  return [
    ...problems,
    ...shapeProblems,
    ...citationProblems,
    ...linkProblems,
    ...(mapText === undefined ? [MISSING_MAP] : checkMapIsFresh(mapText, patterns, problems.length === 0)),
  ];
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
  patterns: PatternFrontmatter[];
  /** Problems that stop the map from being built: missing READMEs and wrong frontmatter, the template's included. */
  problems: Problem[];
  /** README shape and FAQ problems, the template's included, which the map does not depend on. */
  shapeProblems: Problem[];
  /** Footnote and source problems, the template's included, which the map does not depend on. */
  citationProblems: Problem[];
}

function loadPatterns(skillFolder: string): LoadedPatterns {
  const folders = readPatternFolders(skillFolder);
  // Every pattern folder, valid or not, so a broken pattern is not also reported as missing.
  const slugs = new Set(folders.map(({ folder }) => folder).filter((folder) => folder !== TEMPLATE_FOLDER));
  const patterns: PatternFrontmatter[] = [];
  const problems: Problem[] = [];
  const shapeProblems: Problem[] = [];
  const citationProblems: Problem[] = [];

  for (const { folder, readme, faq, history, sources } of folders) {
    if (readme.text === undefined) {
      problems.push({ file: `${PATTERNS_FOLDER}/${folder}`, message: "pattern folder has no README.md" });
      continue;
    }
    const split = splitFrontmatter(readme.text);
    if (!split) {
      problems.push({ file: readme.path, line: 1, message: "README.md must open with frontmatter between --- lines" });
      continue;
    }
    const isTemplate = folder === TEMPLATE_FOLDER;
    const parsed = parsePatternFrontmatter(readme.path, split.yamlText, isTemplate ? undefined : folder);
    const readmeBody = { file: readme.path, body: split.body, bodyLineOffset: split.bodyLineOffset };
    shapeProblems.push(...checkReadmeShape(readmeBody, faq));
    citationProblems.push(...checkCitations({ readme: readmeBody, history, faq, sources }, parsed.frontmatter?.status === "reviewed"));
    if (!parsed.frontmatter) {
      problems.push(...parsed.problems);
      continue;
    }
    // The template keeps the frontmatter's shape, but it is not a pattern of the map.
    if (isTemplate) continue;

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
  return { patterns, problems, shapeProblems, citationProblems };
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
