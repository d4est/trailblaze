import { isMap, isScalar, LineCounter, parseDocument, type Document } from "yaml";
import { z } from "zod";
import type { Problem } from "./problem.ts";
import { describeSchemaIssues, oneOf } from "./schema.ts";

/** The seven questions the map routes by, in map order (ADR-0001). */
export const QUESTIONS = [
  "deployment",
  "communication",
  "split",
  "edges",
  "inside",
  "data",
  "presentation",
] as const;

const KINDS = ["style", "pattern", "design"] as const;
const PATTERN_STATUSES = ["draft", "reviewed"] as const;

/** A kebab-case slug, the name of a pattern folder or a stack file. */
export const KEBAB_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** A pattern's slug: its id and folder name. */
export const patternSlug = z.string().regex(KEBAB_SLUG, "must be a kebab-case pattern slug");
const question = oneOf(QUESTIONS);

/** A list of forces, each a concrete fact of a project, such as `enters_when`. */
export const forceList = z.array(z.string().min(1)).min(1, "must list at least one force");

const patternFrontmatterSchema = z
  .strictObject({
    id: patternSlug,
    aka: z.array(z.string().min(1)),
    kind: oneOf(KINDS),
    question,
    also_touches: z.array(question),
    scale: z.string().min(1),
    enters_when: forceList,
    avoid_when: forceList,
    conflicts_with: z.array(patternSlug),
    nests_in: z.array(patternSlug),
    pairs_with: z.array(patternSlug),
    status: oneOf(PATTERN_STATUSES),
    last_reviewed: z.iso.date("must be a date written YYYY-MM-DD"),
  })
  .superRefine((frontmatter, context) => {
    frontmatter.also_touches.forEach((touched, index) => {
      if (touched === frontmatter.question) {
        context.addIssue({
          code: "custom",
          path: ["also_touches", index],
          message: `repeats the primary question "${touched}"; list only other questions`,
        });
      }
    });
  });

/** A pattern's frontmatter once it has passed the schema. */
export type PatternFrontmatter = z.infer<typeof patternFrontmatterSchema>;

/** A markdown file cut into its YAML frontmatter and the markdown after it. */
interface SplitMarkdown {
  /** The YAML between the `---` fences. */
  yamlText: string;
  /** The markdown after the closing fence. */
  body: string;
  /** Number of lines before the body starts, to turn body line numbers into file line numbers. */
  bodyLineOffset: number;
}

const FRONTMATTER = /^---\r?\n([\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/;

/** Cuts a markdown file at its frontmatter fences; `undefined` when it does not open with frontmatter. */
export function splitFrontmatter(text: string): SplitMarkdown | undefined {
  const match = FRONTMATTER.exec(text);
  if (!match) return undefined;
  const frontmatter = match[0];
  return {
    yamlText: match[1] ?? "",
    body: text.slice(frontmatter.length),
    bodyLineOffset: frontmatter.split("\n").length - 1,
  };
}

/** Valid frontmatter with a way to locate its values, or every problem found in it. */
type ParsedFrontmatter<Fields> =
  | {
      frontmatter: Fields;
      /** File line of the frontmatter value at a field path, such as `["conflicts_with", 0]`. */
      lineOf: (path: readonly PropertyKey[]) => number;
    }
  | { frontmatter: undefined; problems: Problem[] };

/** What one kind of file's frontmatter must hold, and how to word what is wrong with it. */
interface FrontmatterRules<Fields> {
  schema: z.ZodType<Fields>;
  /** Says that the key at the end of a field path is not one the schema allows. */
  describeUnknownKey: (path: readonly PropertyKey[]) => string;
  /**
   * Finds problems the schema does not, on the fields as parsed, so they show in the same run as the
   * schema's problems.
   */
  findOtherProblems?: (fields: unknown, lineOf: (path: readonly PropertyKey[]) => number) => Problem[];
}

/**
 * Validates a markdown file's frontmatter against the rules of its kind of file. Line numbers count
 * from the top of the file, whose line 1 is the opening fence.
 *
 * @param file - The file's path, named in each problem.
 * @param yamlText - The YAML between the file's frontmatter fences.
 * @param rules - The schema and the wording of its problems.
 */
export function parseFrontmatter<Fields>(file: string, yamlText: string, rules: FrontmatterRules<Fields>): ParsedFrontmatter<Fields> {
  const lineCounter = new LineCounter();
  const document = parseDocument(yamlText, { lineCounter });
  const lineAt = (offset: number) => lineCounter.linePos(offset).line + 1;
  const lineOf = (path: readonly PropertyKey[]) => lineOfPath(document, lineAt, path);

  if (document.errors.length > 0) {
    return {
      frontmatter: undefined,
      problems: document.errors.map((error) => ({
        file,
        line: lineAt(error.pos[0]),
        message: `frontmatter is not valid YAML: ${error.message.split("\n")[0]}`,
      })),
    };
  }

  const fields: unknown = document.toJS();
  const otherProblems = rules.findOtherProblems?.(fields, lineOf) ?? [];
  const result = rules.schema.safeParse(fields);
  if (!result.success || otherProblems.length > 0) {
    const schemaProblems = result.success
      ? []
      : describeSchemaIssues(result.error.issues, {
          file,
          lineOf,
          isPresent: (path) => document.getIn(path) !== undefined || document.hasIn(path),
          describeUnknownKey: rules.describeUnknownKey,
        });
    return { frontmatter: undefined, problems: [...otherProblems, ...schemaProblems] };
  }
  return { frontmatter: result.data, lineOf };
}

/**
 * Validates a pattern README's frontmatter. Line numbers count from the top of the README, whose
 * line 1 is the opening fence.
 *
 * @param file - The README's path, named in each problem.
 * @param yamlText - The YAML between the README's frontmatter fences.
 * @param folder - The pattern's folder name, which its `id` must equal; `undefined` for the template,
 * whose `id` is a placeholder.
 */
export function parsePatternFrontmatter(
  file: string,
  yamlText: string,
  folder: string | undefined,
): ParsedFrontmatter<PatternFrontmatter> {
  return parseFrontmatter(file, yamlText, {
    schema: patternFrontmatterSchema,
    describeUnknownKey: (path) => `field "${String(path.at(-1))}" is not a pattern field`,
    findOtherProblems: (fields, lineOf) => {
      const id = typeof fields === "object" && fields !== null && "id" in fields ? fields.id : undefined;
      return folder !== undefined && typeof id === "string" && id !== folder
        ? [{ file, line: lineOf(["id"]), message: `field "id": "${id}" must equal its folder name "${folder}"` }]
        : [];
    },
  });
}

type LineAt = (offset: number) => number;

/** The file line of the value at a field path, falling back to its key, then to the opening fence. */
function lineOfPath(document: Document, lineAt: LineAt, path: readonly PropertyKey[]): number {
  const node = document.getIn(path, true);
  if (node && typeof node === "object" && "range" in node && Array.isArray(node.range)) {
    return lineAt(node.range[0]);
  }
  const parentPath = path.slice(0, -1);
  const parent = parentPath.length === 0 ? document.contents : document.getIn(parentPath, true);
  if (isMap(parent)) {
    const pair = parent.items.find((item) => isScalar(item.key) && item.key.value === path.at(-1));
    if (pair && isScalar(pair.key) && pair.key.range) return lineAt(pair.key.range[0]);
  }
  return 1;
}
