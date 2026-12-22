import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const config = read("release-please-config.json");
const manifest = read(".release-please-manifest.json");

test("Manifest-Versionen entsprechen den package.json-Dateien", () => {
  for (const path of Object.keys(config.packages)) {
    assert.equal(
      manifest[path],
      read(`${path === "." ? "" : `${path}/`}package.json`).version,
      path,
    );
  }
});

test("Root-Release enthält keine Commits aus packages/ui", () => {
  assert.deepEqual(config.packages["."]["exclude-paths"], ["packages/ui"]);
});
