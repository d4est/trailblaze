import { z } from "zod";
import { KEBAB_SLUG, patternSlug, QUESTIONS, type PatternFrontmatter } from "./frontmatter.ts";
import type { Problem } from "./problem.ts";
import { describeSchemaIssues, oneOf } from "./schema.ts";
import { unknownPatternMessage } from "./skill-folder.ts";
import { parseYamlFields } from "./yaml-fields.ts";

/** The answer an eval case expects when no force admits a pattern for a question (R5). */
export const NO_PATTERN = "none";

const answer = z.union([z.literal(NO_PATTERN), patternSlug], { error: `must be a pattern slug or "${NO_PATTERN}"` });

const evalCaseSchema = z.strictObject({
  id: z.string().regex(KEBAB_SLUG, "must be a kebab-case slug"),
  prompt: z.string().min(1, "must state the decision put to the agent"),
  // An empty map is reported with the slug problems: a refine here would also fire on a map holding
  // only unknown question keys, already reported as unknown.
  expect: z.partialRecord(oneOf(QUESTIONS), z.array(answer).min(1, "must list at least one acceptable answer")),
  avoid: z.array(patternSlug.refine((slug) => slug !== NO_PATTERN, `must name a pattern; "${NO_PATTERN}" is an answer to expect`)).optional(),
});

/** An eval case once it has passed the check: one decision put to the agent, and the answers that pass it. */
export type EvalCase = z.infer<typeof evalCaseSchema>;

/** The cases of an eval file that pass the check, and the problems of the file and of the other cases. */
export interface CheckedEvalFile {
  cases: EvalCase[];
  problems: Problem[];
}

/**
 * Checks an eval file: a YAML list of cases, each with a unique `id`, a `prompt`, an `expect` map from
 * question to its acceptable answers and an optional `avoid` list, every slug naming an existing
 * pattern under its primary question. Returns the cases that pass and the problems of the others.
 *
 * @param file - The eval file's path, named in each problem.
 * @param text - The eval file's text.
 * @param patternBySlug - Every pattern folder by slug, with its frontmatter when that passed the check
 * and `undefined` when it did not, so a broken pattern is not also reported as missing.
 */
export function parseEvalFile(
  file: string,
  text: string,
  patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>,
): CheckedEvalFile {
  const parsed = parseYamlFields(text, { file, label: "the eval file", linesBefore: 0 });
  if (!parsed.yaml) return { cases: [], problems: parsed.problems };
  const { fields, lineOf, isPresent } = parsed.yaml;
  if (!Array.isArray(fields)) return { cases: [], problems: [{ file, line: 1, message: "the eval file must be a list of cases" }] };

  const cases: EvalCase[] = [];
  const problems: Problem[] = [];
  const caseNumberById = new Map<string, number>();
  fields.forEach((fieldsOfCase: unknown, index) => {
    const caseName = `case ${index + 1}`;
    const lineInCase = (path: readonly PropertyKey[]) => lineOf([index, ...path]);
    const at = (path: readonly PropertyKey[], message: string): Problem => ({ file, line: lineInCase(path), message: `${caseName}: ${message}` });
    const caseProblems = findAnswerProblems(fieldsOfCase, patternBySlug).map(({ path, message }) => at(path, message));

    const id = getField(fieldsOfCase, "id");
    if (typeof id === "string") {
      const firstNumber = caseNumberById.get(id);
      if (firstNumber === undefined) caseNumberById.set(id, index + 1);
      else caseProblems.unshift(at(["id"], `field "id": "${id}" is already the id of case ${firstNumber}`));
    }

    const result = evalCaseSchema.safeParse(fieldsOfCase);
    if (!result.success) {
      const schemaProblems = describeSchemaIssues(result.error.issues, {
        file,
        lineOf: lineInCase,
        isPresent: (path) => isPresent([index, ...path]),
        describeUnknownKey: (path) =>
          path.length > 1
            ? `field "${path.slice(0, -1).join(".")}": key "${String(path.at(-1))}" must be one of ${QUESTIONS.join(", ")}`
            : `field "${String(path.at(-1))}" is not an eval case field`,
      });
      caseProblems.push(...schemaProblems.map((problem) => ({ ...problem, message: `${caseName}: ${problem.message}` })));
    }
    if (result.success && caseProblems.length === 0) cases.push(result.data);
    problems.push(...caseProblems);
  });
  return { cases, problems };
}

/** A problem inside one eval case, at a field path of the case. */
interface CaseProblem {
  path: PropertyKey[];
  message: string;
}

/**
 * Finds what is wrong with a case's answers beyond its schema: an empty `expect`, and each slug that
 * names no pattern, is expected under a question other than its pattern's primary one, or is both
 * expected and avoided.
 *
 * @remarks Reads the fields as written, so these problems show in the same run as the schema's.
 */
function findAnswerProblems(fieldsOfCase: unknown, patternBySlug: ReadonlyMap<string, PatternFrontmatter | undefined>): CaseProblem[] {
  const problems: CaseProblem[] = [];
  const expected = new Set<string>();
  const expect = getField(fieldsOfCase, "expect");
  const answersByQuestion = isFieldMap(expect) ? Object.entries(expect) : [];
  if (isFieldMap(expect) && answersByQuestion.length === 0) {
    problems.push({ path: ["expect"], message: `field "expect": must name at least one question` });
  }
  for (const [question, answers] of answersByQuestion) {
    pickPatternSlugs(answers).forEach(({ slug, index }) => {
      expected.add(slug);
      const path = ["expect", question, index];
      const field = `field "expect.${question}"`;
      if (!patternBySlug.has(slug)) {
        problems.push({ path, message: `${field}: ${unknownPatternMessage(slug)}` });
        return;
      }
      const pattern = patternBySlug.get(slug);
      if (pattern && (QUESTIONS as readonly string[]).includes(question) && pattern.question !== question) {
        problems.push({
          path,
          message: `${field}: pattern "${slug}" answers "${pattern.question}", not "${question}"; expect each pattern under its primary question`,
        });
      }
    });
  }
  pickPatternSlugs(getField(fieldsOfCase, "avoid")).forEach(({ slug, index }) => {
    const path = ["avoid", index];
    if (!patternBySlug.has(slug)) problems.push({ path, message: `field "avoid": ${unknownPatternMessage(slug)}` });
    else if (expected.has(slug)) problems.push({ path, message: `field "avoid": "${slug}" is also an expected answer` });
  });
  return problems;
}

/** Reads one field of a value parsed from YAML; `undefined` when the value is not a map holding that field. */
function getField(fields: unknown, name: string): unknown {
  return isFieldMap(fields) ? fields[name] : undefined;
}

/** Tells whether a value parsed from YAML is a map of fields, not a list or a scalar. */
function isFieldMap(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Picks the pattern slugs out of a list of answers as written, each with its index, skipping `none` and anything not a string. */
function pickPatternSlugs(answers: unknown): { slug: string; index: number }[] {
  if (!Array.isArray(answers)) return [];
  return answers.flatMap((slug: unknown, index) => (typeof slug === "string" && slug !== NO_PATTERN ? [{ slug, index }] : []));
}
