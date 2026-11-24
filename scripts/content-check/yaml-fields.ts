import { isMap, isScalar, LineCounter, parseDocument, type Document } from "yaml";
import type { Problem } from "./problem.ts";

/** Fields read from YAML, with ways to locate their values in the file they came from. */
interface YamlFields {
  /** The parsed value, not yet validated. */
  fields: unknown;
  /** File line of the value at a field path, such as `["conflicts_with", 0]`; for a missing value, the line of what holds it. */
  lineOf: (path: readonly PropertyKey[]) => number;
  /** Whether the YAML holds a value, even an empty one, at a field path. */
  isPresent: (path: readonly PropertyKey[]) => boolean;
}

/** Where a YAML text sits and how its syntax errors name it. */
interface YamlPlace {
  /** The file the YAML came from, named in each problem. */
  file: string;
  /** What the YAML is, as a syntax error names it, such as `frontmatter`. */
  label: string;
  /** Number of file lines before the YAML starts, such as 1 for frontmatter under its opening fence. */
  linesBefore: number;
}

/**
 * Parses a YAML text, or returns one problem per syntax error in it.
 *
 * @param yamlText - The YAML, which may be part of a larger file.
 * @param place - The file it came from, its name in problems, and where in the file it starts.
 */
export function parseYamlFields(yamlText: string, place: YamlPlace): { yaml: YamlFields } | { yaml: undefined; problems: Problem[] } {
  const lineCounter = new LineCounter();
  const document = parseDocument(yamlText, { lineCounter });
  const lineAt = (offset: number) => lineCounter.linePos(offset).line + place.linesBefore;

  if (document.errors.length > 0) {
    return {
      yaml: undefined,
      problems: document.errors.map((error) => ({
        file: place.file,
        line: lineAt(error.pos[0]),
        message: `${place.label} is not valid YAML: ${error.message.split("\n")[0]}`,
      })),
    };
  }
  return {
    yaml: {
      fields: document.toJS(),
      lineOf: (path) => lineOfPath(document, lineAt, path),
      isPresent: (path) => document.getIn(path) !== undefined || document.hasIn(path),
    },
  };
}

type LineAt = (offset: number) => number;

/**
 * Finds the file line of the value at a field path, falling back to its key, then to the value
 * holding it, then to the first line.
 */
function lineOfPath(document: Document, lineAt: LineAt, path: readonly PropertyKey[]): number {
  const node = document.getIn(path, true);
  if (hasRange(node)) return lineAt(node.range[0]);
  const parentPath = path.slice(0, -1);
  const parent = parentPath.length === 0 ? document.contents : document.getIn(parentPath, true);
  if (isMap(parent)) {
    const pair = parent.items.find((item) => isScalar(item.key) && item.key.value === path.at(-1));
    if (pair && isScalar(pair.key) && pair.key.range) return lineAt(pair.key.range[0]);
  }
  // A missing top-level field points to the first line, as frontmatter's opening fence; a missing
  // nested one to what holds it, such as its eval case.
  if (parentPath.length > 0 && hasRange(parent)) return lineAt(parent.range[0]);
  return 1;
}

function hasRange(node: unknown): node is { range: [number, ...number[]] } {
  return typeof node === "object" && node !== null && "range" in node && Array.isArray(node.range);
}
