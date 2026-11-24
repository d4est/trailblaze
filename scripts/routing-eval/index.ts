import type { EvalCase } from "../content-check/index.ts";
import { askAgent, type AgentCommand } from "./agent.ts";
import { scoreReply } from "./score-reply.ts";

export { AgentNotStartedError, type AgentCommand } from "./agent.ts";

/**
 * Puts each eval case's prompt to the agent, one at a time, scores its decision table and writes one
 * line per case as it finishes, then the overall score, ready to paste into a PR. The percentage is
 * rounded down, so a score under a bar never reads as reaching it.
 *
 * @param cases - The cases to run, already checked.
 * @param agent - The CLI agent to put them to.
 * @param writeLine - Where each output line goes.
 * @throws AgentNotStartedError when the agent command cannot be started; no score is written then.
 */
export function runRoutingEvals(cases: readonly EvalCase[], agent: AgentCommand, writeLine: (line: string) => void): void {
  if (cases.length === 0) {
    writeLine("Routing evals: the eval file holds no case yet");
    return;
  }
  let passedCount = 0;
  for (const evalCase of cases) {
    const response = askAgent(agent, evalCase.prompt);
    const reasons = response.reply === undefined ? [response.failure] : scoreReply(evalCase, response.reply);
    if (reasons.length === 0) passedCount += 1;
    writeLine(reasons.length === 0 ? `PASS ${evalCase.id}` : `FAIL ${evalCase.id}: ${reasons.join("; ")}`);
  }
  const percent = Math.floor((passedCount / cases.length) * 100);
  writeLine("");
  writeLine(`Routing evals: ${passedCount} of ${cases.length} cases passed (${percent}%)`);
}
