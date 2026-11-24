// Rewrites the generated block of a skill folder's map: `node scripts/build-map.ts <skill-folder>`.
// Prints one line per problem and writes nothing when the frontmatter or the map's markers are wrong.
import { buildMap } from "./content-check/index.ts";
import { runOnSkillFolder } from "./skill-folder-command.ts";

runOnSkillFolder("scripts/build-map.ts <skill-folder>", ([skillFolder]) => buildMap(skillFolder));
