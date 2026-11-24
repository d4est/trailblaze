// Runs the content check on a skill folder, and on its eval file when one is given:
// `node scripts/check.ts <skill-folder> [eval-file]`.
// Prints one line per problem and exits 1 when there is any.
import { checkSkillFolder } from "./content-check/index.ts";
import { runOnSkillFolder } from "./skill-folder-command.ts";

runOnSkillFolder("scripts/check.ts <skill-folder> [eval-file]", ([skillFolder, evalFile]) => checkSkillFolder(skillFolder, evalFile));
