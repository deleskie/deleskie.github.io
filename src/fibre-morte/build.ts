import { render } from "./render";
import { build } from "esbuild";
const options = {
  bundle: true,
  minify: true,
  legalComments: "none" as const,
  target: "es2022",
};
async function generate() {
  await render();
  await build({
    ...options,
    entryPoints: ["src/fibre-morte/collection.ts"],
    outfile: "fibre-morte/collection.js",
  });
  await build({
    ...options,
    entryPoints: ["src/fibre-morte/finder.ts"],
    outfile: "fibre-morte/fit/finder.js",
    loader: { ".html": "text", ".css": "text", ".svg": "text" },
  });
}
generate().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
