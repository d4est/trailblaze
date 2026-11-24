// Runs the routing evals: `node scripts/eval.ts <skill-folder> <eval-file> [--timeout <seconds>] [-- <agent> <arguments...>]`.
// Puts each case's prompt to a CLI agent and prints the score. Local only, never in CI: it calls a
// real agent and costs money.
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { loadEvalCases } from "./content-check/index.ts";
import { AgentNotStartedError, runRoutingEvals, type AgentCommand } from "./routing-eval/index.ts";
import { exitWithProblems } from "./skill-folder-command.ts";

const USAGE = "usage: node scripts/eval.ts <skill-folder> <eval-file> [--timeout <seconds>] [-- <agent> <arguments...>]";
const DEFAULT_TIMEOUT_SECONDS = 300;
const REPO_ROOT = resolve(import.meta.dirname, "..");
// Loads the plugin from this working copy, so the run scores the map and frontmatter as they are now.
// The agent runs from an empty folder, and `-p` answers no permission prompt: without `--add-dir` it
// cannot read the skill's files and answers from memory. `--setting-sources project` keeps out the
// runner's own user setup (global CLAUDE.md, personal skills and plugins), so it cannot steer the
// score; unlike `--bare`, it keeps the logged-in session.
const DEFAULT_AGENT = ["claude", "-p", "--setting-sources", "project", "--plugin-dir", REPO_ROOT, "--add-dir", join(REPO_ROOT, "skills"), "--no-session-persistence"] as const;

const { values, tokens } = parseArgs({ options: { timeout: { type: "string" } }, allowPositionals: true, tokens: true });
// Everything after `--` is the agent command, so its own flags never reach this parser.
const terminatorIndex = tokens.find((token) => token.kind === "option-terminator")?.index ?? Infinity;
const positionals = tokens.flatMap((token) => (token.kind === "positional" ? [token] : []));
const agentWords = positionals.filter((token) => token.index > terminatorIndex).map((token) => token.value);
const [skillFolder, evalFile, ...extra] = positionals.filter((token) => token.index < terminatorIndex).map((token) => token.value);
const timeoutSeconds = values.timeout === undefined ? DEFAULT_TIMEOUT_SECONDS : Number(values.timeout);
if (!skillFolder || !evalFile || extra.length > 0 || !(timeoutSeconds > 0)) {
  console.error(USAGE);
  process.exit(2);
}

const { cases, problems } = loadEvalCases(skillFolder, evalFile);
if (problems.length > 0) exitWithProblems(skillFolder, problems);

const [command, ...agentArguments] = agentWords.length > 0 ? agentWords : DEFAULT_AGENT;
const agent: AgentCommand = { command: command!, arguments: agentArguments, timeoutSeconds };
try {
  runRoutingEvals(cases, agent, (line) => console.log(line));
} catch (error) {
  if (!(error instanceof AgentNotStartedError)) throw error;
  console.error(error.message);
  process.exit(1);
}
