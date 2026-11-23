import { isMap, isScalar, LineCounter, parseDocument, type Document } from "yaml";
import { z } from "zod";
import type { Problem } from "./problem.ts";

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

/** A schema accepting one of the given values, whose error lists them all. */
function oneOf<const Values extends readonly [string, ...string[]]>(values: Values) {
  return z.enum(values, { error: `must be one of ${values.join(", ")}` });
}

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be a kebab-case pattern slug");
const question = oneOf(QUESTIONS);
const forces = z.array(z.string().min(1)).min(1, "must list at least one force");

const patternFrontmatterSchema = z
  .strictObject({
    id: slug,
    aka: z.array(z.string().min(1)),
    kind: oneOf(KINDS),
    question,
    also_touches: z.array(question),
    scale: z.string().min(1),
    enters_when: forces,
    avoid_when: forces,
    conflicts_with: z.array(slug),
    nests_in: z.array(slug),
    pairs_with: z.array(slug),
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
type ParsedFrontmatter =
  | {
      frontmatter: PatternFrontmatter;
      /** README line of the frontmatter value at a field path, such as `["conflicts_with", 0]`. */
      lineOf: (path: readonly PropertyKey[]) => number;
    }
  | { frontmatter: undefined; problems: Problem[] };

/**
 * Validates a pattern README's frontmatter. Line numbers count from the top of the README, whose
 * line 1 is the opening fence.
 *
 * @param file - The README's path, named in each problem.
 * @param yamlText - The YAML between the README's frontmatter fences.
 * @param folder - The pattern's folder name, which its `id` must equal; `undefined` for the template,
 * whose `id` is a placeholder.
 */
export function parsePatternFrontmatter(file: string, yamlText: string, folder: string | undefined): ParsedFrontmatter {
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
  const id = typeof fields === "object" && fields !== null && "id" in fields ? fields.id : undefined;
  // Checked apart from the schema, so a wrong id shows in the same run as every other problem.
  const idProblems =
    folder !== undefined && typeof id === "string" && id !== folder
      ? [{ file, line: lineOf(["id"]), message: `field "id": "${id}" must equal its folder name "${folder}"` }]
      : [];
  const result = patternFrontmatterSchema.safeParse(fields);
  if (!result.success || idProblems.length > 0) {
    const schemaProblems = result.success
      ? []
      : result.error.issues.flatMap((issue) => describeIssue(file, document, lineAt, issue));
    return { frontmatter: undefined, problems: [...idProblems, ...schemaProblems] };
  }
  return { frontmatter: result.data, lineOf };
}

type LineAt = (offset: number) => number;

function describeIssue(file: string, document: Document, lineAt: LineAt, issue: z.core.$ZodIssue): Problem[] {
  if (issue.code === "unrecognized_keys") {
    return issue.keys.map((key) => ({
      file,
      line: lineOfPath(document, lineAt, [...issue.path, key]),
      message: `field "${key}" is not a pattern field`,
    }));
  }
  const field = issue.path.join(".");
  if (issue.path.length > 0 && document.getIn(issue.path) === undefined && !document.hasIn(issue.path)) {
    return [{ file, line: 1, message: `field "${field}" is missing` }];
  }
  return [{ file, line: lineOfPath(document, lineAt, issue.path), message: `field "${field}": ${issue.message}` }];
}

/** The README line of the value at a field path, falling back to its key, then to the opening fence. */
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
