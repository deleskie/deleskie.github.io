import { test } from "node:test";
import assert from "node:assert/strict";
import {
  compareFit,
  DEMO,
  readValue,
  validChart,
} from "../src/fibre-morte/engine";
test("garment charts are sample data and cannot pass production validation", () => {
  for (const chart of DEMO) {
    assert(validChart(chart, true));
    assert(!validChart(chart));
    assert(!validChart({ ...chart, sizes: chart.sizes.slice(1) }, true));
    for (const row of chart.sizes) {
      const match = compareFit(chart, row.flat);
      assert.equal(match.best.size, row.size);
      assert.equal(match.state, "match");
    }
  }
});
test("inches, fractions, examples, and impossible matches", () => {
  assert.equal(readValue("28 1/4"), 28.25);
  assert.equal(readValue("28,25"), 28.25);
  assert(Number.isNaN(readValue("1/0")));
  assert.equal(compareFit(DEMO[0], [29, 28.25, 26.5, 30.75]).best.dif[1], 0.25);
  assert.equal(compareFit(DEMO[0], [42, 43, 40, 37]).state, "outside");
  assert.throws(() => compareFit(DEMO[0], [0, 1, 2, 3]));
});

test("the recheck field explains the biggest missed tolerance, across both cuts and nine sizes", () => {
  const min = [-0.75, -0.5, -1, -1.25];
  let cases = 0,
    outside = 0;
  for (const chart of DEMO)
    for (const row of chart.sizes) {
      for (let i = 0; i < 9 ** 4; i++) {
        const values = row.flat.map(
          (n, k) => n + ((Math.floor(i / 9 ** k) % 9) - 4) / 2,
        );
        const { best, state } = compareFit(chart, values);
        cases++;
        const excess = best.dif.map((d, k) => Math.max(0, min[k] - d, d - 2));
        const max = Math.max(...excess);
        assert.equal(state === "outside", max > 0);
        if (state === "outside") {
          outside++;
          assert.equal(best.reason, excess.indexOf(max));
        } else assert.equal(best.reason, null);
      }
    }
  assert.equal(cases, 118098);
  assert.equal(outside, 65034);
});

import { readFileSync, existsSync } from "node:fs";
import { pieces, media, warning } from "../src/fibre-morte/catalog";
test("all ten public designs have linked pages, correct study labels and local images", () => {
  const base = "fibre-morte/";
  const home = readFileSync(base + "index.html", "utf8");
  assert.equal(new Set(pieces.map((p) => p.id)).size, 10);
  assert.equal(pieces.filter((p) => p.study).length, 6);
  for (const p of pieces) {
    const path = p.id + ".html";
    assert(home.includes('href="' + path + '"'));
    const page = readFileSync(base + path, "utf8");
    assert(page.includes(p.price + " USD"));
    assert(page.includes("noindex"));
    assert.equal(page.includes(warning), Boolean(p.study));
    const views = media(p);
    for (const v of views)
      assert(existsSync(base + "images/" + v.file), v.file);
    const art = views.filter((v) => v.illustration);
    if (p.chapter === "Collection 01") {
      assert.equal(new Set(art.map((v) => v.file)).size, 8);
      for (const n of ["S", "L", "3XL", "5XL"])
        for (const pose of ["Standing", "Seated"])
          assert(art.some((v) => v.name === n + " · " + pose));
    } else assert.equal(art.length, 0);
  }
});
