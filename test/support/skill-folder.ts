import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { stringify } from "yaml";

const REPO_ROOT = resolve(import.meta.dirname, "../..");

/** Holds every fixture skill folder of this test file's process, so they all go when it exits. */
const FIXTURES_FOLDER = mkdtempSync(join(tmpdir(), "trailblaze-fixtures-"));
process.on("exit", () => rmSync(FIXTURES_FOLDER, { recursive: true, force: true }));

/** Files of a fixture skill folder, keyed by path relative to the folder. */
export type SkillFiles = Record<string, string>;

/** A map holding only a title and the empty generated block, for the builder to fill. */
export const SKELETON_MAP = "# Map\n\n<!-- generated:start -->\n<!-- generated:end -->\n";

/**
 * Writes a fixture skill folder into a fresh temporary directory and returns its path.
 *
 * @param files - The folder's files. Without a `map.md` among them, the folder gets the skeleton
 * map, filled by the map builder when the frontmatter lets it build.
 */
export function writeSkillFolder(files: SkillFiles): string {
  const skillFolder = mkdtempSync(join(FIXTURES_FOLDER, "skill-"));
  for (const [path, text] of Object.entries({ "map.md": SKELETON_MAP, ...files })) {
    const filePath = join(skillFolder, path);
    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, text);
  }
  if (!("map.md" in files)) runBuildMap(skillFolder);
  return skillFolder;
}

/** Reads a file of a fixture skill folder; throws when it does not exist. */
export function readFixtureFile(skillFolder: string, path: string): string {
  return readFileSync(join(skillFolder, path), "utf8");
}

/**
 * Builds frontmatter that passes the check.
 *
 * @param slug - The pattern's folder name, used as its id.
 */
export function validFrontmatter(slug: string): Record<string, unknown> {
  return {
    id: slug,
    aka: [],
    kind: "pattern",
    question: "edges",
    also_touches: ["inside"],
    scale: "one codebase",
    enters_when: ["a second adapter exists"],
    avoid_when: ["only one adapter will ever exist"],
    conflicts_with: [],
    nests_in: [],
    pairs_with: [],
    status: "draft",
    last_reviewed: "2026-11-23",
  };
}

/**
 * Writes a pattern README.
 *
 * @param frontmatter - Its frontmatter fields; an `undefined` value leaves the field out.
 */
export function patternReadme(frontmatter: Record<string, unknown>): string {
  const fields = Object.fromEntries(Object.entries(frontmatter).filter(([, value]) => value !== undefined));
  return `---\n${stringify(fields)}---\n\n# ${String(frontmatter["id"])}\n`;
}

/**
 * The README of one pattern, valid unless the arguments change that.
 *
 * @param slug - The pattern's folder name and id.
 * @param changes - Merged into its frontmatter; an `undefined` value removes the field.
 */
export function validPattern(slug: string, changes: Record<string, unknown> = {}): SkillFiles {
  return {
    [`patterns/${slug}/README.md`]: patternReadme({ ...validFrontmatter(slug), ...changes }),
  };
}

/** What one run of a command printed and how it exited. */
export interface CommandResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

/** Runs `npm run check`'s script on a fixture skill folder, from inside it so problems name paths relative to it. */
export function runCheck(skillFolder: string): CommandResult {
  return runScript("scripts/check.ts", skillFolder);
}

/** Runs `npm run build:map`'s script on a fixture skill folder, which rewrites the generated part of its map. */
export function runBuildMap(skillFolder: string): CommandResult {
  return runScript("scripts/build-map.ts", skillFolder);
}

function runScript(script: string, skillFolder: string): CommandResult {
  const result = spawnSync(process.execPath, [join(REPO_ROOT, script), "."], {
    cwd: skillFolder,
    encoding: "utf8",
  });
  return { exitCode: result.status ?? 1, stdout: result.stdout, stderr: result.stderr };
}
