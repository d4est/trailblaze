// Runs the content check on a skill folder: `node scripts/check.ts <skill-folder>`.
// Prints one line per problem and exits 1 when there is any.
import { join, relative } from "node:path";
import { checkSkillFolder } from "./content-check/index.ts";

const skillFolder = process.argv[2];
if (!skillFolder) {
  console.error("usage: node scripts/check.ts <skill-folder>");
  process.exit(2);
}

const problems = checkSkillFolder(skillFolder);
for (const { file, line, message } of problems) {
  const path = relative(process.cwd(), join(skillFolder, file));
  console.log(`${path}${line === undefined ? "" : `:${line}`}: ${message}`);
}
if (problems.length > 0) {
  console.error(`${problems.length} problem${problems.length === 1 ? "" : "s"} found`);
  process.exit(1);
}
