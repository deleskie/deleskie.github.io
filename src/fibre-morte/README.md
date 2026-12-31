# Fibre Morte preview

GitHub Pages serves the checked-in `fibre-morte/` directory from the repository root. The preview is public and unlisted. Use relative paths so it can move to its own domain. Keep internal documents out of this repository.

Run from the repository root after `npm ci`.

```sh
npx tsx src/fibre-morte/build.ts
npx tsx --test tests/fibre-morte.test.ts
python3 -m http.server 54873 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:54873/fibre-morte/). Run `npx playwright test ui-tests/fibre-morte.spec.ts` in a second terminal. Commit both generated scripts alongside any source changes.

The charts are fictional. Validate physical samples for each garment and size before replacing the demo. The tee needs independent measurements. Review exchange terms before opening orders. This preview has no checkout and processes measurements in the browser.
