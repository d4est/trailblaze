import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** A CLI agent to put prompts to: a command and its arguments, given the prompt on stdin. */
export interface AgentCommand {
  command: string;
  arguments: readonly string[];
  /** How long one prompt may run before the agent is stopped, in seconds. */
  timeoutSeconds: number;
}

/** The agent's reply, or why there is none. */
type AgentResponse = { reply: string } | { reply: undefined; failure: string };

/** Thrown when the agent command cannot be started at all, so no prompt can run. */
export class AgentNotStartedError extends Error {}

// A reply is markdown; an agent that also logs to stdout should still fit.
const MAX_OUTPUT_BYTES = 64 * 1024 * 1024;

/**
 * Puts one prompt to the agent, on stdin, from a fresh empty folder, so it sees no eval file and no
 * codebase but what the prompt describes. Stops the agent when it runs past the timeout.
 *
 * @throws AgentNotStartedError when the command cannot be started.
 */
export function askAgent(agent: AgentCommand, prompt: string): AgentResponse {
  const folder = mkdtempSync(join(tmpdir(), "trailblaze-eval-"));
  try {
    const result = spawnSync(agent.command, agent.arguments, {
      cwd: folder,
      input: prompt,
      encoding: "utf8",
      timeout: agent.timeoutSeconds * 1000,
      killSignal: "SIGKILL",
      maxBuffer: MAX_OUTPUT_BYTES,
    });
    if (result.error && "code" in result.error && result.error.code === "ETIMEDOUT") {
      return { reply: undefined, failure: `the agent gave no reply within ${agent.timeoutSeconds} s` };
    }
    if (result.error) throw new AgentNotStartedError(`could not start the agent "${agent.command}": ${result.error.message}`);
    if (result.status !== 0) {
      const firstLine = result.stderr.trim().split("\n")[0] ?? "";
      const exit = result.status === null ? `was stopped by ${result.signal}` : `exited with code ${result.status}`;
      return { reply: undefined, failure: `the agent ${exit}${firstLine ? `: ${firstLine}` : ""}` };
    }
    return { reply: result.stdout };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
