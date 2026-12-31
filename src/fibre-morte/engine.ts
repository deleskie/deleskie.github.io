export interface Chart {
  cut: "relay" | "offset";
  unit: string;
  revision: string;
  drop: number;
  demo: boolean;
  approved: boolean;
  sizes: { size: string; flat: number[] }[];
}
/* Shared fit rules. Measurements are flat garment inches in chest, belly,
   hem, front-length order. Never rank by availability or a customer's body. */
export const LABELS = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
export const FIELDS = [
  "Chest width",
  "Belly width",
  "Hem width",
  "Front length",
];
export const CUTS = {
  relay: ["RELAY Carbon", "Pullover hoodie"],
  offset: ["OFFSET", "Zip-up hoodie"],
};
const limits = [
  [12, 56],
  [10, 56],
  [9, 56],
  [14, 54],
];
export const validValue = (v: number, i: number) =>
  Number.isFinite(v) && v >= limits[i][0] && v <= limits[i][1];
export function validChart(chart: Chart, preview = false) {
  if (
    !chart ||
    !Object.hasOwn(CUTS, chart.cut) ||
    chart.unit !== "in" ||
    typeof chart.revision !== "string" ||
    !chart.revision.trim() ||
    (!preview && (chart.approved !== true || chart.demo !== false)) ||
    (preview && chart.demo !== true) ||
    !Number.isFinite(chart.drop) ||
    chart.drop < 2 ||
    chart.drop > 16 ||
    !Array.isArray(chart.sizes) ||
    chart.sizes.length !== LABELS.length
  )
    return false;
  return chart.sizes.every((s, n) => {
    if (
      !s ||
      s.size !== LABELS[n] ||
      !Array.isArray(s.flat) ||
      s.flat.length !== 4 ||
      !s.flat.every(validValue) ||
      s.flat[3] <= chart.drop + 5
    )
      return false;
    if (!n) return true;
    const prev = chart.sizes[n - 1].flat;
    return s.flat.every((v, i) => (i < 2 ? v > prev[i] : v >= prev[i]));
  });
}
export function readValue(raw: string) {
  const v = raw.trim().replace(",", ".");
  if (/^(?:\d{1,3}(?:\.\d{0,4})?|\.\d{1,4})$/.test(v)) return Number(v);
  const m = v.match(/^(\d{1,3})[ -](\d{1,2})\/(2|4|8|16)$/);
  if (m && +m[2] < +m[3]) return +m[1] + Number(m[2]) / Number(m[3]);
  return NaN;
}
/* The tolerance and ranking weights are trial parameters, not accuracy claims. */
export function compareFit(chart: Chart, values: number[]) {
  if (
    !Array.isArray(values) ||
    values.length !== 4 ||
    !values.every(validValue)
  )
    throw Error("Check all four measurements.");
  const weights = [1.2, 1.55, 0.7, 0.95],
    lower = [0.75, 0.5, 1, 1.25],
    upper = [2, 2, 2, 2];
  const ranked = chart.sizes
    .map((item, i) => {
      const dif = item.flat.map(
        (n, k) => Math.round((n - values[k]) * 10000) / 10000,
      );
      const excess = dif.map((v, k) =>
        Math.max(-lower[k] - v, v - upper[k], 0),
      );
      const close = excess.every((v) => v === 0);
      const reason = close ? null : excess.indexOf(Math.max(...excess));
      // Penalize lost space more strongly, particularly at the midsection.
      const score = dif.reduce(
        (sum, d, k) =>
          sum + weights[k] * d * d * (d < 0 ? [1.65, 2, 1.15, 1.3][k] : 1),
        0,
      );
      return { ...item, dif, close, reason, score, i };
    })
    .sort((a, b) => a.score - b.score || b.i - a.i);
  const possible = ranked.filter((x) => x.close);
  const best = possible[0] || ranked[0];
  const alternate =
    possible[1] || ranked.find((x) => Math.abs(x.i - best.i) === 1)!;
  const tied =
    possible.length > 1 && Math.abs(possible[1].score - best.score) <= 0.6;
  return {
    best,
    alternate,
    state: !possible.length ? "outside" : tied ? "between" : "match",
  };
}

/* Fictional fit samples, excluded from the production Shopify bundle. */

export const DEMO: Chart[] = (["relay", "offset"] as const).map((cut, j) => ({
  cut,
  unit: "in",
  revision: "Illustration only",
  drop: 8,
  demo: true,
  approved: false,
  sizes: LABELS.map((size, i) => ({
    size,
    flat: [
      20 + i * 1.5 - j * 0.5,
      19.5 + i * 1.5 - j * 0.75,
      17.5 + i * 1.5 - j * 0.5,
      25.5 + i * 0.875 + j * 0.5,
    ],
  })),
}));
