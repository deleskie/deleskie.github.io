import { test, expect } from "@playwright/test";
// Serve the root on port 54873 or supply the full preview URL including its trailing slash.
const url = process.env.FM_PREVIEW_URL ?? "http://127.0.0.1:54873/fibre-morte/";
for (const width of [390, 1280]) {
  test("Collection and garment comparison at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url);
    await expect(
      page.getByRole("heading", { name: "One price. Every size." }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const back = page.getByRole("button", { name: "Back", exact: true });
    await expect(back).toHaveCount(3);
    for (const b of await back.all()) {
      await b.click();
      await expect(b).toHaveAttribute("aria-pressed", "true");
    }
    await page.getByRole("link", { name: "Find my size" }).click();
    const btn = (name: string) =>
      page.getByRole("button", { name, exact: true });
    await btn("Find my size").click();
    await expect(page.getByRole("alert")).toBeVisible();
    await btn("Try example measurements").click();
    await btn("Centimetres").click();
    await btn("Find my size").click();
    await expect(page.getByRole("heading", { name: "Try 3XL" })).toBeVisible();
    await expect(page.getByText(/0.64 cm wider/)).toBeVisible();
    await btn("Inches").click();
    await expect(page.getByText(/0.25 in wider/)).toBeVisible();
    await btn("OFFSET Zip-up hoodie").click();
    await expect(page.getByText("OFFSET comparison")).toBeVisible();
    await btn("Size chart").click();
    await expect(page.getByRole("dialog")).toContainText("5XL");
    await page.keyboard.press("Escape");
    await page.getByRole("link", { name: "Exchange terms" }).click();
    await expect(page.getByText(/within 21 days/)).toBeVisible();
  });
}
