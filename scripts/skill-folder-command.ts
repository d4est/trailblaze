import { join, relative } from "node:path";
import type { Problem } from "./content-check/index.ts";

/**
 * Runs one step on the skill folder named by the first command-line argument, prints each problem
 * it returns as `path:line: message`, with paths relative to the working directory so a terminal can
 * open them, and exits 1 when there is any. Exits 2 without running when the argument is missing.
 *
 * @param script - The script's path, shown in the usage line.
 * @param run - The work to do on the skill folder, returning what is wrong with it.
 */
export function runOnSkillFolder(script: string, run: (skillFolder: string) => Problem[]): void {
  const skillFolder = process.argv[2];
  if (!skillFolder) {
    console.error(`usage: node ${script} <skill-folder>`);
    process.exit(2);
  }
  const problems = run(skillFolder);
  for (const { file, line, message } of problems) {
    const path = relative(process.cwd(), join(skillFolder, file));
    console.log(`${path}${line === undefined ? "" : `:${line}`}: ${message}`);
  }
  if (problems.length > 0) {
    console.error(`${problems.length} problem${problems.length === 1 ? "" : "s"} found`);
    process.exit(1);
  }
}
