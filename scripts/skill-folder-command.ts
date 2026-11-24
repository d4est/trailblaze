import { join, relative } from "node:path";
import type { Problem } from "./content-check/index.ts";

/**
 * Runs one step on the skill folder named by the first command-line argument, prints each problem
 * it returns as `path:line: message`, with paths relative to the working directory so a terminal can
 * open them, and exits 1 when there is any. Exits 2 without running when no skill folder is given.
 *
 * @param usage - The script's path and its arguments, shown in the usage line, such as `scripts/check.ts <skill-folder>`.
 * @param run - The work to do on the skill folder, given it and the arguments after it, returning what is wrong with it.
 */
export function runOnSkillFolder(usage: string, run: (commandArguments: [string, ...(string | undefined)[]]) => Problem[]): void {
  const [skillFolder, ...otherArguments] = process.argv.slice(2);
  if (!skillFolder) {
    console.error(`usage: node ${usage}`);
    process.exit(2);
  }
  const problems = run([skillFolder, ...otherArguments]);
  for (const { file, line, message } of problems) {
    const path = relative(process.cwd(), join(skillFolder, file));
    console.log(`${path}${line === undefined ? "" : `:${line}`}: ${message}`);
  }
  if (problems.length > 0) {
    console.error(`${problems.length} problem${problems.length === 1 ? "" : "s"} found`);
    process.exit(1);
  }
}
