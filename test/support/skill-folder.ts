import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { stringify } from "yaml";
import { findHeadingAnchors, parseMarkdown } from "../../scripts/content-check/markdown.ts";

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
 * The README sections the spec requires, in its order. Copied from the spec rather than imported, so
 * the tests catch a change to the check's own list.
 */
export const README_SECTIONS = [
  "TL;DR",
  "Definition and core rule",
  "Problem and forces",
  "Enters when / Avoid when",
  "Trade-offs",
  "Combines with",
  "Example",
  "Enforcement",
  "Common misreadings",
  "Adopt / exit",
  "FAQ",
];

/** FAQ questions of a valid fixture pattern, listed in its README and asked in its `faq.md`. */
export const FAQ_TITLES = ["Is it worth it for a small app?", "How does it relate to `clean`?"];

/** The shape of a fixture README body: its sections, in order, and the titles its FAQ section lists. */
export interface ReadmeShape {
  sections?: readonly string[];
  faqTitles?: readonly string[];
}

/**
 * Writes a pattern README.
 *
 * @param frontmatter - Its frontmatter fields; an `undefined` value leaves the field out.
 * @param shape - Its sections and FAQ titles; by default every section in order and the FAQ titles above.
 */
export function patternReadme(frontmatter: Record<string, unknown>, shape: ReadmeShape = {}): string {
  const { sections = README_SECTIONS, faqTitles = FAQ_TITLES } = shape;
  const fields = Object.fromEntries(Object.entries(frontmatter).filter(([, value]) => value !== undefined));
  const body = sections.map((section) =>
    section === "FAQ" ? `## FAQ\n\n${faqTitles.map((title) => `- ${title}`).join("\n")}\n` : `## ${section}\n\nText.\n`,
  );
  return `---\n${stringify(fields)}---\n\n# ${String(frontmatter["id"])}\n\n${body.join("\n")}`;
}

/**
 * Writes a `faq.md`.
 *
 * @param titles - The questions it asks, one level-2 heading each.
 */
export function faqFile(titles: readonly string[] = FAQ_TITLES): string {
  return `# FAQ\n\n${titles.map((title) => `## ${title}\n\nAnswer.\n`).join("\n")}`;
}

/** Fields of a source entry that passes the check, in the order the template writes them. */
export function validSourceFields(): Record<string, string> {
  return {
    Author: "Jane Smith",
    Title: "Example Title",
    Year: "2001",
    Link: "https://example.org/example-title#:~:text=A%20short%20verbatim%20quote",
    Quote: '"A short verbatim quote that grounds the claim." (chapter 2, p. 14)',
    Status: "verified",
  };
}

/**
 * Writes one entry of a `sources.md`: a level-3 heading and a `**Field**: value` list.
 *
 * @param name - The heading, whose anchor footnotes link to, such as `smith-2001` for "Smith 2001".
 * @param changes - Merged into the valid fields; an `undefined` value leaves the field out.
 */
export function sourceEntry(name: string, changes: Record<string, string | undefined> = {}): string {
  const fields = Object.entries({ ...validSourceFields(), ...changes }).filter(([, value]) => value !== undefined);
  return `### ${name}\n\n${fields.map(([field, value]) => `- **${field}**: ${value}`).join("\n")}\n`;
}

/**
 * Writes a `sources.md`.
 *
 * @param entries - Its entries, each written by the source entry helper; by default one valid entry, "Smith 2001".
 * @param disagreements - The text of its Disagreements section; by default one line linking every entry, so
 * that each entry is cited whatever the claim files cite.
 */
export function sourcesFile(entries: readonly string[] = [sourceEntry("Smith 2001")], disagreements?: string): string {
  const entriesText = entries.join("\n");
  const names = [...entriesText.matchAll(/^### (.+)$/gm)].map((match) => match[1]!);
  const anchors = findHeadingAnchors(parseMarkdown(names.map((name) => `### ${name}`).join("\n\n")));
  const citingLine = `- **Which reading holds?** ${names.map((name, index) => `[${name}](#${anchors[index]})`).join(", ")}.`;
  return `# Sources\n\n## Entries\n\n${entriesText}\n## Disagreements\n\n${disagreements ?? citingLine}\n`;
}

/**
 * Writes the README, `faq.md` and `sources.md` of one pattern, valid unless the arguments change that.
 *
 * @param slug - The pattern's folder name and id.
 * @param changes - Merged into its frontmatter; an `undefined` value removes the field.
 * @param shape - The README's sections and FAQ titles.
 */
export function validPattern(slug: string, changes: Record<string, unknown> = {}, shape: ReadmeShape = {}): SkillFiles {
  return {
    [`patterns/${slug}/README.md`]: patternReadme({ ...validFrontmatter(slug), ...changes }, shape),
    [`patterns/${slug}/faq.md`]: faqFile(),
    [`patterns/${slug}/sources.md`]: sourcesFile(),
  };
}

/**
 * Writes a stack file, valid when its frontmatter is.
 *
 * @param slug - The stack's file name, without `.md`.
 * @param frontmatter - Its frontmatter fields; an `undefined` value leaves the field out.
 */
export function stackFile(slug: string, frontmatter: Record<string, unknown>): SkillFiles {
  const fields = Object.fromEntries(Object.entries(frontmatter).filter(([, value]) => value !== undefined));
  return { [`stacks/${slug}.md`]: `---\n${stringify(fields)}---\n\n# ${slug}\n\nWhy these patterns fit together.\n` };
}

/** What one run of a command printed and how it exited. */
export interface CommandResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

/**
 * Runs `npm run check`'s script on a fixture skill folder, from inside it so problems name paths relative to it.
 *
 * @param evalFile - The eval file to check with it, relative to the skill folder; without one, no eval file is checked.
 */
export function runCheck(skillFolder: string, evalFile?: string): CommandResult {
  return runScript("scripts/check.ts", skillFolder, evalFile === undefined ? [] : [evalFile]);
}

/** Runs `npm run build:map`'s script on a fixture skill folder, which rewrites the generated part of its map. */
export function runBuildMap(skillFolder: string): CommandResult {
  return runScript("scripts/build-map.ts", skillFolder);
}

/** The stub that stands in for a CLI agent, so the runner's tests never call a real one. */
const STUB_AGENT = join(REPO_ROOT, "test/support/stub-agent.ts");

/**
 * Runs `npm run eval`'s script on a fixture skill folder and its eval file.
 *
 * @param evalFile - The eval file, relative to the skill folder.
 * @param runnerArguments - Options for the runner, such as `["--timeout", "1"]`, and the agent command after `--`.
 * @param stubRepliesFile - Path of a JSON file mapping each prompt to what the stub agent does for it;
 * the runner then calls the stub. Without it, the runner calls the command its arguments give.
 */
export function runEvals(skillFolder: string, evalFile: string, runnerArguments: readonly string[], stubRepliesFile?: string): CommandResult {
  const agentCommand = stubRepliesFile === undefined ? [] : ["--", process.execPath, STUB_AGENT, stubRepliesFile];
  return runScript("scripts/eval.ts", skillFolder, [evalFile, ...runnerArguments, ...agentCommand]);
}

/** What a run of the eval script with a fake `claude` did. */
export interface FakeClaudeRun extends CommandResult {
  /** The arguments the runner passed to `claude` for the last case, one per element. */
  agentArguments: string[];
}

/**
 * Runs `npm run eval`'s script with `claude` found first on the PATH as a fake that records its
 * arguments and replies with nothing. The fake is a `#!/bin/sh` script, so this runs on POSIX systems
 * only, where PATH entries are separated by ":".
 *
 * @param agentWords - The agent command after `--`, such as `["claude", "exec"]`; its first word must be
 * `claude`, so the fake runs. Empty by default, so the runner calls its default agent.
 * @throws Error when the fake never ran, so it recorded no arguments.
 */
export function runEvalsWithFakeClaude(skillFolder: string, evalFile: string, agentWords: readonly string[] = []): FakeClaudeRun {
  const binFolder = mkdtempSync(join(FIXTURES_FOLDER, "bin-"));
  const argumentsFile = join(binFolder, "arguments.txt");
  const fakeClaude = join(binFolder, "claude");
  writeFileSync(fakeClaude, `#!/bin/sh\nprintf '%s\\n' "$@" > '${argumentsFile}'\n`, { mode: 0o755 });
  const agentCommand = agentWords.length === 0 ? [] : ["--", ...agentWords];
  const result = runScript("scripts/eval.ts", skillFolder, [evalFile, ...agentCommand], { PATH: `${binFolder}:${process.env.PATH ?? ""}` });
  if (!existsSync(argumentsFile)) {
    throw new Error(`the fake claude never ran, so it recorded no arguments; the runner printed:\n${result.stdout}${result.stderr}`);
  }
  return { ...result, agentArguments: readFileSync(argumentsFile, "utf8").split("\n").slice(0, -1) };
}

function runScript(script: string, skillFolder: string, otherArguments: readonly string[] = [], environment: NodeJS.ProcessEnv = {}): CommandResult {
  const result = spawnSync(process.execPath, [join(REPO_ROOT, script), ".", ...otherArguments], {
    cwd: skillFolder,
    encoding: "utf8",
    env: { ...process.env, ...environment },
  });
  return { exitCode: result.status ?? 1, stdout: result.stdout, stderr: result.stderr };
}
