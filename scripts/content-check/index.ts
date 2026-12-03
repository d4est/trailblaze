import { existsSync, readFileSync } from "node:fs";
import { relative, sep } from "node:path";
import { checkCitations } from "./citations.ts";
import { parseEvalFile, type CheckedEvalFile } from "./evals.ts";
import { parsePatternFrontmatter, splitFrontmatter, type PatternFrontmatter } from "./frontmatter.ts";
import { checkRelativeLinks } from "./links.ts";
import { lineOfGeneratedBlock, MAP_FILE, MISSING_MARKERS_MESSAGE, rebuildMap } from "./map.ts";
import type { Problem } from "./problem.ts";
import { checkReadmeShape } from "./readme-shape.ts";
import { parseSources, type SourceEntry } from "./sources.ts";
import { parseStacks, type Stack } from "./stacks.ts";
import {
  COMBINE_FILE,
  PATTERNS_FOLDER,
  readMarkdownFiles,
  readPatternFolders,
  readSkillFile,
  SOURCES_FILE,
  TEMPLATE_FOLDER,
  unknownPatternMessage,
  writeSkillFile,
  type MarkdownFile,
} from "./skill-folder.ts";

export { NO_PATTERN, type EvalCase } from "./evals.ts";
export { QUESTIONS } from "./frontmatter.ts";
export { findNodes, parseMarkdown, textOf, type MarkdownNode } from "./markdown.ts";
export type { Problem } from "./problem.ts";
export type { TextFragment } from "./pointer.ts";
export type { SourceEntry } from "./sources.ts";

const MISSING_MAP: Problem = { file: MAP_FILE, message: "is missing" };

/**
 * Checks every content rule on a skill folder, and on the eval file of its routing evals when one is
 * given; an empty list means it passes.
 *
 * @param skillFolder - Path of the folder holding the skill's map, its `patterns/` folder and its `stacks/` folder.
 * @param evalFile - Path of the eval file, which lives outside the skill folder so the agent under
 * test cannot read the expected answers. Its problems name it relative to the skill folder.
 */
export function checkSkillFolder(skillFolder: string, evalFile?: string): Problem[] {
  const markdownFiles = readMarkdownFiles(skillFolder);
  const { patterns, patternBySlug, stacks, problems, shapeProblems, citationProblems } = loadContent(skillFolder, markdownFiles);
  const linkProblems = checkRelativeLinks(skillFolder, markdownFiles);
  const mapText = readSkillFile(skillFolder, MAP_FILE).text;
  return [
    ...problems,
    ...shapeProblems,
    ...citationProblems,
    ...linkProblems,
    ...(mapText === undefined ? [MISSING_MAP] : checkMapIsFresh(mapText, patterns, stacks, problems.length === 0)),
    ...(evalFile === undefined ? [] : loadEvalCasesAgainst(skillFolder, evalFile, patternBySlug).problems),
  ];
}

/**
 * Reads the eval file of a skill folder's routing evals and checks it against the folder's patterns,
 * as the content check does.
 *
 * @param skillFolder - Path of the folder holding the skill's `patterns/` folder.
 * @param evalFile - Path of the eval file. Its problems name it relative to the skill folder.
 */
export function loadEvalCases(skillFolder: string, evalFile: string): CheckedEvalFile {
  return loadEvalCasesAgainst(skillFolder, evalFile, loadContent(skillFolder, readMarkdownFiles(skillFolder)).patternBySlug);
}

function loadEvalCasesAgainst(
  skillFolder: string,
  evalFile: string,
  patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>,
): CheckedEvalFile {
  const file = relative(skillFolder, evalFile).split(sep).join("/");
  const text = existsSync(evalFile) ? readFileSync(evalFile, "utf8") : undefined;
  return text === undefined ? { cases: [], problems: [{ file, message: "is missing" }] } : parseEvalFile(file, text, patternBySlug);
}

/**
 * Rewrites the generated block of a skill folder's map from pattern frontmatter and stack files.
 * Writes nothing and returns the problems when the frontmatter, a stack or the map's markers are wrong.
 *
 * @param skillFolder - Path of the folder holding the skill's map, its `patterns/` folder and its `stacks/` folder.
 */
export function buildMap(skillFolder: string): Problem[] {
  const { patterns, stacks, problems } = loadContent(skillFolder, readMarkdownFiles(skillFolder));
  if (problems.length > 0) return problems;
  const mapText = readSkillFile(skillFolder, MAP_FILE).text;
  if (mapText === undefined) return [MISSING_MAP];
  const rebuilt = rebuildMap(mapText, patterns, stacks);
  if (rebuilt === undefined) return [{ file: MAP_FILE, message: MISSING_MARKERS_MESSAGE }];
  writeSkillFile(skillFolder, { path: MAP_FILE, text: rebuilt });
  return [];
}

/**
 * Reads the entries of every `sources.md` of a skill folder: each pattern's but the template's, whose
 * entries are examples, then the skill folder's own.
 *
 * @param skillFolder - Path of the folder holding the skill's `patterns/` folder.
 * @returns Each file that exists, by its path relative to the skill folder, with its entries in order.
 */
export function readSourceEntries(skillFolder: string): { path: string; entries: SourceEntry[] }[] {
  const files = [
    ...readPatternFolders(skillFolder).filter(({ folder }) => folder !== TEMPLATE_FOLDER).map(({ sources }) => sources),
    readSkillFile(skillFolder, SOURCES_FILE),
  ];
  return files
    .map(parseSources)
    .filter(({ isMissing }) => !isMissing)
    .map(({ path, entryByAnchor }) => ({ path, entries: [...entryByAnchor.values()] }));
}

/** The patterns and stacks of a skill folder that pass, and every problem found in them. */
interface LoadedContent {
  patterns: PatternFrontmatter[];
  /** Every pattern folder by slug, with its frontmatter when that passed and `undefined` when it did not. */
  patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>;
  stacks: Stack[];
  /** Problems that stop the map from being built: missing READMEs, wrong frontmatter and wrong stacks, templates included. */
  problems: Problem[];
  /** README shape and FAQ problems, the template's included, which the map does not depend on. */
  shapeProblems: Problem[];
  /** Footnote and source problems of patterns, the template's included, and of `combine.md`, which the map does not depend on. */
  citationProblems: Problem[];
}

function loadContent(skillFolder: string, markdownFiles: readonly MarkdownFile[]): LoadedContent {
  const folders = readPatternFolders(skillFolder);
  // Every pattern folder, valid or not, so a broken pattern is not also reported as missing.
  const patternBySlug = new Map<string, PatternFrontmatter | undefined>(
    folders.map(({ folder }) => folder).filter((folder) => folder !== TEMPLATE_FOLDER).map((folder) => [folder, undefined]),
  );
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
    const isReviewed = parsed.frontmatter?.status === "reviewed";
    citationProblems.push(...checkCitations({ claimFiles: [readmeBody, history, faq], sources, isReviewed }));
    if (!parsed.frontmatter) {
      problems.push(...parsed.problems);
      continue;
    }
    // The template keeps the frontmatter's shape, but it is not a pattern of the map.
    if (isTemplate) continue;

    const { frontmatter, lineOf } = parsed;
    for (const field of ["conflicts_with", "nests_in", "pairs_with"] as const) {
      frontmatter[field].forEach((slug, index) => {
        if (!patternBySlug.has(slug)) {
          problems.push({ file: readme.path, line: lineOf([field, index]), message: `field "${field}": ${unknownPatternMessage(slug)}` });
        }
      });
    }
    patterns.push(frontmatter);
  }
  const combine = readSkillFile(skillFolder, COMBINE_FILE);
  if (combine.text !== undefined) {
    // combine.md has no pattern status, so no source status is refused there.
    citationProblems.push(...checkCitations({ claimFiles: [combine], sources: readSkillFile(skillFolder, SOURCES_FILE), isReviewed: false }));
  }
  for (const pattern of patterns) patternBySlug.set(pattern.id, pattern);
  const { stacks, problems: stackProblems } = parseStacks(markdownFiles, patternBySlug);
  return { patterns, patternBySlug, stacks, problems: [...problems, ...stackProblems], shapeProblems, citationProblems };
}

/**
 * Checks that the map equals a fresh build of its generated block.
 *
 * @param canBuild - Whether the frontmatter and the stacks passed; when it did not, the build would be wrong and is not compared.
 */
function checkMapIsFresh(
  mapText: string,
  patterns: readonly PatternFrontmatter[],
  stacks: readonly Stack[],
  canBuild: boolean,
): Problem[] {
  const line = lineOfGeneratedBlock(mapText);
  if (line === undefined) return [{ file: MAP_FILE, message: MISSING_MARKERS_MESSAGE }];
  if (!canBuild || rebuildMap(mapText, patterns, stacks) === mapText) return [];
  return [{ file: MAP_FILE, line, message: "map out of date: run `npm run build:map` and commit the result" }];
}
