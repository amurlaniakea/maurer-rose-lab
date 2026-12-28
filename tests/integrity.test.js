import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repo integrity", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  assert.match(html, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(readme, /amurlaniakea@gmail\.com/);
  assert.match(readme, /ES \/ EN \/ FR/);
});
