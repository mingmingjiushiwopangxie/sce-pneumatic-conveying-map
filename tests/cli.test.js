import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const bin = resolve(root, "bin", "sce-conveying-map.js");
const fixture = resolve(here, "fixtures", "sample-inquiry.json");

function cli(...args) {
  return spawnSync(process.execPath, [bin, ...args], { cwd: root, encoding: "utf8" });
}

test("CLI version matches package metadata", () => {
  const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
  const result = cli("--version");
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), pkg.version);
});

test("CLI help states both purpose and calculation boundary", () => {
  const result = cli("--help");
  assert.equal(result.status, 0);
  assert.match(result.stdout, /inquiry-brief generator/i);
  assert.match(result.stdout, /does not calculate/i);
});

test("CLI exposes machine-readable phases", () => {
  const result = cli("phases", "--json");
  assert.equal(result.status, 0);
  const phases = JSON.parse(result.stdout);
  assert.deepEqual(phases.map((item) => item.id), ["dilute", "strand", "dense"]);
});

test("CLI exposes the blank inquiry template", () => {
  const result = cli("template");
  assert.equal(result.status, 0);
  const template = JSON.parse(result.stdout);
  assert.equal(Object.keys(template).length, 8);
  assert.ok(Object.values(template).every((value) => value === ""));
});

test("CLI emits a JSON brief for a file", () => {
  const result = cli("brief", fixture, "--json");
  assert.equal(result.status, 0);
  const brief = JSON.parse(result.stdout);
  assert.equal(brief.audit.summary.provided, 8);
  assert.equal(brief.sourceWebsite, "https://www.shconque.com/");
});

test("CLI emits a Markdown brief with source links", () => {
  const result = cli("brief", fixture);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^# SCE pneumatic conveying public-reference brief/);
  assert.match(result.stdout, /https:\/\/www\.shconque\.com\/a\/p-621523441/);
});

test("CLI returns a non-zero status for an unknown command or missing file", () => {
  assert.equal(cli("not-a-command").status, 2);
  const result = cli("brief", "does-not-exist.json");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /^Error:/);
});
