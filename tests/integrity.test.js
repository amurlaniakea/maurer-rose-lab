// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("repo and ui integrity", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  assert.match(html, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(html, /data-theme/);
  assert.match(html, /MagoPredator[\s\S]*SPAIN/i);
  assert.match(readme, /amurlaniakea@gmail\.com/);
  for (const lang of ["ES", "EN", "FR"]) {
    assert.match(html, new RegExp(lang, "i"));
    assert.match(readme, new RegExp(lang, "i"));
  }
});
