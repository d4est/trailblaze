import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import type { CommandResult } from "./support/skill-folder.ts";

const REPO_ROOT = resolve(import.meta.dirname, "..");
const PLUGIN_MANIFEST = ".claude-plugin/plugin.json";

const FIXTURES_FOLDER = mkdtempSync(join(tmpdir(), "trailblaze-release-"));
process.on("exit", () => rmSync(FIXTURES_FOLDER, { recursive: true, force: true }));

/**
 * Writes a copy of the repo's release setup into a fresh folder and returns its path: the package
 * manifest, the plugin manifest and the changesets config, the two manifests at the given versions,
 * with the scripts and installed packages linked in.
 *
 * @param files - Other files to write, such as a changeset, keyed by path relative to the folder.
 */
function writeReleaseFolder(versions: { packageVersion: string; pluginVersion: string }, files: Record<string, string> = {}): string {
  const folder = mkdtempSync(join(FIXTURES_FOLDER, "repo-"));
  const packageManifest = JSON.parse(readFileSync(join(REPO_ROOT, "package.json"), "utf8"));
  writeFileSync(join(folder, "package.json"), `${JSON.stringify({ ...packageManifest, version: versions.packageVersion }, null, 2)}\n`);
  mkdirSync(join(folder, ".claude-plugin"));
  // Rewritten as JSON, so the version is set whatever the real manifest's formatting.
  const pluginManifest = JSON.parse(readFileSync(join(REPO_ROOT, PLUGIN_MANIFEST), "utf8"));
  writeFileSync(join(folder, PLUGIN_MANIFEST), `${JSON.stringify({ ...pluginManifest, version: versions.pluginVersion }, null, 2)}\n`);
  cpSync(join(REPO_ROOT, ".changeset/config.json"), join(folder, ".changeset/config.json"), { recursive: true });
  symlinkSync(join(REPO_ROOT, "scripts"), join(folder, "scripts"));
  symlinkSync(join(REPO_ROOT, "node_modules"), join(folder, "node_modules"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), text);
  }
  return folder;
}

/** Runs an npm script of the fixture's package manifest, from inside it. */
function runNpmScript(folder: string, script: string): CommandResult {
  const result = spawnSync("npm", ["run", "-s", script], { cwd: folder, encoding: "utf8" });
  return { exitCode: result.status ?? 1, stdout: result.stdout, stderr: result.stderr };
}

/** Reads the version field of a manifest of the fixture, as written. */
function readManifestVersion(folder: string, manifest: string): unknown {
  return JSON.parse(readFileSync(join(folder, manifest), "utf8")).version;
}

test("plugin and package manifests at one version pass the version check", () => {
  const folder = writeReleaseFolder({ packageVersion: "0.3.1", pluginVersion: "0.3.1" });

  const result = runNpmScript(folder, "check:version");

  assert.equal(result.stdout, "");
  assert.equal(result.exitCode, 0);
});

test("a plugin manifest at another version than the package fails the version check", () => {
  const folder = writeReleaseFolder({ packageVersion: "0.3.1", pluginVersion: "0.3.0" });

  const result = runNpmScript(folder, "check:version");

  assert.equal(
    result.stdout,
    `${PLUGIN_MANIFEST}: field "version": "0.3.0" must equal the package version "0.3.1"; run \`npm run version-packages\`, which copies it\n`,
  );
  assert.equal(result.exitCode, 1);
});

test("a changeset version bump updates the package manifest, the plugin manifest and the CHANGELOG", () => {
  const folder = writeReleaseFolder(
    { packageVersion: "0.1.0", pluginVersion: "0.1.0" },
    { ".changeset/hexagonal-pilot.md": '---\n"trailblaze": minor\n---\n\nAdd the hexagonal pattern, reviewed.\n' },
  );

  const result = runNpmScript(folder, "version-packages");

  assert.equal(result.exitCode, 0, result.stderr);
  assert.equal(readManifestVersion(folder, "package.json"), "0.2.0");
  assert.equal(readManifestVersion(folder, PLUGIN_MANIFEST), "0.2.0");
  assert.match(readFileSync(join(folder, "CHANGELOG.md"), "utf8"), /## 0\.2\.0\n\n### Minor Changes\n\n- Add the hexagonal pattern, reviewed\.\n/);
  assert.equal(existsSync(join(folder, ".changeset/hexagonal-pilot.md")), false);
  assert.equal(runNpmScript(folder, "check:version").exitCode, 0);
});
