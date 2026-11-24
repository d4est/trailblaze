// Keeps the plugin manifest at the package version, which changesets bumps:
// `node scripts/plugin-version.ts check` exits 1 when the two differ, and
// `node scripts/plugin-version.ts sync` copies the package version into the plugin manifest.
// Run from the repo root.
import { readFileSync, writeFileSync } from "node:fs";

const PACKAGE_MANIFEST = "package.json";
const PLUGIN_MANIFEST = ".claude-plugin/plugin.json";
// The top-level field only: no other field of the plugin manifest is named version.
const VERSION_FIELD = /"version"(\s*):(\s*)"[^"]*"/;

const mode = process.argv[2];
if (mode !== "check" && mode !== "sync") {
  console.error("usage: node scripts/plugin-version.ts check|sync");
  process.exit(2);
}

const packageVersion = readVersionOrExit(PACKAGE_MANIFEST, readFileSync(PACKAGE_MANIFEST, "utf8"));
const pluginText = readFileSync(PLUGIN_MANIFEST, "utf8");
const pluginVersion = readVersionOrExit(PLUGIN_MANIFEST, pluginText);

if (mode === "sync") {
  // Replaced in the text, so the rest of the manifest keeps its formatting.
  writeFileSync(PLUGIN_MANIFEST, pluginText.replace(VERSION_FIELD, `"version"$1:$2"${packageVersion}"`));
} else if (pluginVersion !== packageVersion) {
  console.log(
    `${PLUGIN_MANIFEST}: field "version": "${pluginVersion}" must equal the package version "${packageVersion}"; run \`npm run version-packages\`, which copies it`,
  );
  process.exit(1);
}

/** Reads the version field of a manifest's text; prints a problem naming the manifest and exits 1 when it has none. */
function readVersionOrExit(manifest: string, text: string): string {
  const version: unknown = JSON.parse(text).version;
  if (typeof version !== "string") {
    console.log(`${manifest}: field "version" is missing`);
    process.exit(1);
  }
  return version;
}
