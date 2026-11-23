import { z } from "zod";
import type { Problem } from "./problem.ts";

/** Builds a schema accepting one of the given values, whose error lists them all. */
export function oneOf<const Values extends readonly [string, ...string[]]>(values: Values) {
  return z.enum(values, { error: `must be one of ${values.join(", ")}` });
}

/** How to place and word the problems of one validated set of fields. */
interface IssueWording {
  /** The file the fields came from, named in each problem. */
  file: string;
  /** File line of the field at a path; for a missing field, the line the problem should point to. */
  lineOf: (path: readonly PropertyKey[]) => number;
  /** Whether the fields hold a value, even an empty one, at a path. */
  isPresent: (path: readonly PropertyKey[]) => boolean;
  /** Says that the key at the end of a field path is not one the schema allows. */
  describeUnknownKey: (path: readonly PropertyKey[]) => string;
}

/**
 * Turns a schema's validation issues into problems: `field "a.b" is missing`, `field "a.b": <message>`,
 * or the wording's own message for an unknown key, one problem per key.
 *
 * @param issues - The issues of one failed validation.
 * @param wording - Where each problem points and how an unknown key is worded.
 */
export function describeSchemaIssues(issues: readonly z.core.$ZodIssue[], wording: IssueWording): Problem[] {
  const { file, lineOf } = wording;
  return issues.flatMap((issue) => {
    if (issue.code === "unrecognized_keys") {
      return issue.keys.map((key) => {
        const path = [...issue.path, key];
        return { file, line: lineOf(path), message: wording.describeUnknownKey(path) };
      });
    }
    const field = issue.path.join(".");
    if (issue.path.length > 0 && !wording.isPresent(issue.path)) {
      return [{ file, line: lineOf(issue.path), message: `field "${field}" is missing` }];
    }
    return [{ file, line: lineOf(issue.path), message: `field "${field}": ${issue.message}` }];
  });
}
