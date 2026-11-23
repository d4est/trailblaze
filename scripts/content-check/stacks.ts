import { posix } from "node:path";
import { z } from "zod";
import {
  forceList,
  KEBAB_SLUG,
  parseFrontmatter,
  patternSlug,
  QUESTIONS,
  splitFrontmatter,
  type PatternFrontmatter,
} from "./frontmatter.ts";
import type { Problem } from "./problem.ts";
import { oneOf } from "./schema.ts";
import { STACK_TEMPLATE_FILE, STACKS_FOLDER, unknownPatternMessage, type MarkdownFile } from "./skill-folder.ts";

const stackFrontmatterSchema = z.strictObject({
  patterns: z
    .partialRecord(oneOf(QUESTIONS), patternSlug)
    .refine((patterns) => Object.keys(patterns).length >= 2, "must name at least two patterns"),
  fits_when: forceList,
});

/** A stack's frontmatter once it has passed the schema. */
type StackFrontmatter = z.infer<typeof stackFrontmatterSchema>;

/** A stack file that passed every check, as the map lists it. */
export interface Stack {
  /** The file name without `.md`, such as `layered-hexagonal`. */
  slug: string;
  frontmatter: StackFrontmatter;
}

/**
 * Picks the stack files, `stacks/<slug>.md`, out of the markdown files of a skill folder, checks
 * each and returns the stacks that pass. A stack names one pattern per question, each under the
 * pattern's own primary question, so it never holds two answers to one question. The template is
 * held to the schema only: its slugs are placeholders and it is not a stack of the map.
 *
 * @param files - Every markdown file of the skill folder.
 * @param patternBySlug - Every pattern folder by slug, with its frontmatter when that passed the
 * check and `undefined` when it did not, so a broken pattern is not also reported as missing.
 */
export function parseStacks(
  files: readonly MarkdownFile[],
  patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>,
): { stacks: Stack[]; problems: Problem[] } {
  const stacks: Stack[] = [];
  const problems: Problem[] = [];
  for (const file of files.filter(({ path }) => posix.dirname(path) === STACKS_FOLDER)) {
    const isTemplate = posix.basename(file.path) === STACK_TEMPLATE_FILE;
    const slug = posix.basename(file.path, ".md");
    if (!isTemplate && !KEBAB_SLUG.test(slug)) {
      problems.push({ file: file.path, message: "the file name must be a kebab-case slug, such as layered-hexagonal.md" });
      continue;
    }
    const split = splitFrontmatter(file.text);
    if (!split) {
      problems.push({ file: file.path, line: 1, message: "a stack file must open with frontmatter between --- lines" });
      continue;
    }
    const parsed = parseFrontmatter(file.path, split.yamlText, {
      schema: stackFrontmatterSchema,
      describeUnknownKey: (path) =>
        path.length > 1
          ? `field "${path.slice(0, -1).join(".")}": key "${String(path.at(-1))}" must be one of ${QUESTIONS.join(", ")}`
          : `field "${String(path.at(-1))}" is not a stack field`,
      // Checked on the fields as written, so a misplaced pattern shows in the same run as a schema problem.
      findOtherProblems: isTemplate ? undefined : (fields, lineOf) => findPlacementProblems(file.path, fields, lineOf, patternBySlug),
    });
    if (!parsed.frontmatter) {
      problems.push(...parsed.problems);
      continue;
    }
    if (!isTemplate) stacks.push({ slug, frontmatter: parsed.frontmatter });
  }
  return { stacks, problems };
}

/** Finds each pattern a stack names that has no folder, or that sits under a question other than its primary one. */
function findPlacementProblems(
  file: string,
  fields: unknown,
  lineOf: (path: readonly PropertyKey[]) => number,
  patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>,
): Problem[] {
  const patterns = typeof fields === "object" && fields !== null && "patterns" in fields ? fields.patterns : undefined;
  if (typeof patterns !== "object" || patterns === null) return [];
  return Object.entries(patterns).flatMap(([question, listed]) => {
    if (typeof listed !== "string") return [];
    const at = { file, line: lineOf(["patterns", question]) };
    if (!patternBySlug.has(listed)) {
      return [{ ...at, message: `field "patterns.${question}": ${unknownPatternMessage(listed)}` }];
    }
    const pattern = patternBySlug.get(listed);
    if (pattern && (QUESTIONS as readonly string[]).includes(question) && pattern.question !== question) {
      return [
        {
          ...at,
          message: `field "patterns.${question}": pattern "${listed}" answers "${pattern.question}", not "${question}"; list each pattern under its primary question`,
        },
      ];
    }
    return [];
  });
}
