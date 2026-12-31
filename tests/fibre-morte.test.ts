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
