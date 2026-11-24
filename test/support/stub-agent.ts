// Stands in for a CLI agent in the eval runner's tests, so no test calls a real agent:
// `node stub-agent.ts <replies.json>` reads the prompt on stdin and acts as the replies file says for it.
import { readFileSync } from "node:fs";

/** What the stub does for one prompt: print a reply, hang until killed, or fail. */
export type StubAction = string | { hang: true } | { exitCode: number; stderr: string };

// Keeps the process alive until the runner's timeout kills it; any interval would do.
const KEEP_ALIVE_INTERVAL_MS = 60_000;

const actionByPrompt = JSON.parse(readFileSync(process.argv[2]!, "utf8")) as Record<string, StubAction>;
const prompt = readFileSync(0, "utf8");
const action = actionByPrompt[prompt];

if (action === undefined) {
  console.error(`stub agent: no reply for prompt ${JSON.stringify(prompt)}`);
  process.exit(3);
} else if (typeof action === "string") {
  process.stdout.write(action);
} else if ("hang" in action) {
  setInterval(() => {}, KEEP_ALIVE_INTERVAL_MS);
} else {
  process.stderr.write(action.stderr);
  process.exit(action.exitCode);
}
