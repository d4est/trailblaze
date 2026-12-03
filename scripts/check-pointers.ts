import { checkPointersOnPages, formatPointerReport, hasFailedPointer, type PageFetcher } from "./pointer-check/index.ts";

// Run by hand, outside CI and `npm run check`: it reads live pages, which change and go away.

/**
 * Names this check to the sites it reads. A Chrome-like User-Agent got HTTP 403 from one of them on
 * 2026-12-03, where this one was served.
 */
const USER_AGENT = "Mozilla/5.0 (compatible; trailblaze-check-pointers)";

/** How long one page may take to arrive before it counts as unreadable. */
const FETCH_TIMEOUT_MS = 30_000;

const fetchPage: PageFetcher = async (url) => {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
};

const [skillFolder] = process.argv.slice(2);
if (!skillFolder) {
  console.error("usage: node scripts/check-pointers.ts <skill-folder>");
  process.exit(2);
}
const results = await checkPointersOnPages(skillFolder, fetchPage);
process.stdout.write(formatPointerReport(results));
if (hasFailedPointer(results)) process.exit(1);
