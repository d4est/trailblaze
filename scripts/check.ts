// Runs the content check on a skill folder: `node scripts/check.ts <skill-folder>`.
// Prints one line per problem and exits 1 when there is any.
import { checkSkillFolder } from "./content-check/index.ts";
import { runOnSkillFolder } from "./skill-folder-command.ts";

runOnSkillFolder("scripts/check.ts", checkSkillFolder);
