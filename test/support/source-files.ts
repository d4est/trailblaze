import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const REPO_ROOT = resolve(import.meta.dirname, "../..");

/** A TypeScript file of the repo: its path from the repo root and its text. */
export interface SourceFile {
  path: string;
  text: string;
}

/**
 * Reads every TypeScript file under the given repo folders.
 *
 * @param folders - Folders relative to the repo root, such as `"scripts"`.
 */
export function readSourceFiles(...folders: string[]): SourceFile[] {
  return folders.flatMap((folder) =>
    readdirSync(join(REPO_ROOT, folder), { recursive: true, encoding: "utf8" })
      .filter((path) => path.endsWith(".ts"))
      .sort()
      .map((path) => {
        const absolutePath = join(REPO_ROOT, folder, path);
        return { path: relative(REPO_ROOT, absolutePath), text: readFileSync(absolutePath, "utf8") };
      }),
  );
}

/** Gets the 1-based line of a character offset in a text. */
export function lineAt(text: string, offset: number): number {
  return text.slice(0, offset).split("\n").length;
}
