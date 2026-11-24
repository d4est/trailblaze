import { join, relative } from "node:path";
import type { Problem } from "./content-check/index.ts";

/**
 * Runs one step on the skill folder named by the first command-line argument and, when it finds
 * problems, prints them as `path:line: message` and exits 1. Exits 2 without running when no skill
 * folder is given.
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
  if (problems.length > 0) exitWithProblems(skillFolder, problems);
}

/**
 * Prints each problem found in a skill folder as `path:line: message`, with paths relative to the
 * working directory so a terminal can open them, then their count, and exits 1.
 *
 * @param skillFolder - The folder the problems' paths are relative to.
 */
export function exitWithProblems(skillFolder: string, problems: readonly Problem[]): never {
  for (const { file, line, message } of problems) {
    const path = relative(process.cwd(), join(skillFolder, file));
    console.log(`${path}${line === undefined ? "" : `:${line}`}: ${message}`);
  }
  console.error(`${problems.length} problem${problems.length === 1 ? "" : "s"} found`);
  process.exit(1);
}
