import { test, expect } from "@playwright/test";
// Serve the root on port 54873 or supply the full preview URL including its trailing slash.
const url = process.env.FM_PREVIEW_URL ?? "http://127.0.0.1:54873/fibre-morte/";
for (const width of [320, 390, 820, 1280]) {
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
    const widthCheck = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    await widthCheck();
    await expect(
      page.getByRole("heading", { name: "Founder’s Edition" }),
    ).toBeVisible();
    const back = page.getByRole("button", { name: "Back", exact: true });
    await expect(back).toHaveCount(3);
    for (const b of await back.all()) {
      await b.click();
      await expect(b).toHaveAttribute("aria-pressed", "true");
    }
    await page.getByRole("link", { name: "Explore OFFSET" }).click();
    await expect(page).toHaveURL(/offset.html.*view=2/);
    const photo = page.getByRole("button", { name: "Enlarge Back photograph" });
    await photo.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /offset-back.svg/,
    );
    await page.keyboard.press("ArrowRight");
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /offset-open.webp/,
    );
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Enlarge Open photograph" }),
    ).toBeFocused();
    await widthCheck();
    await expect(
      page
        .getByRole("group", { name: "Illustrated sizes and poses" })
        .getByRole("button"),
    ).toHaveText(["S", "L", "3XL", "5XL"]);
    await page.getByRole("link", { name: "Compare a hoodie you own" }).click();
    await expect(page).toHaveURL(/fit\/\?cut=offset&view=3/);
    await widthCheck();
    const btn = (name: string) =>
      page.getByRole("button", { name, exact: true });
    await btn("Find my size").click();
    await expect(page.getByRole("alert")).toBeVisible();
    await btn("RELAY Carbon Pullover hoodie").click();
    const chest = page.getByRole("textbox", { name: "Chest width in" });
    await chest.fill("23");
    await page.getByRole("checkbox").check();
    await page.reload();
    await expect(chest).toHaveValue("23");
    await expect(page).toHaveURL(/fit\/\?cut=relay$/);
    await btn("Try example measurements").click();
    await btn("Centimetres").click();
    await btn("Find my size").click();
    await expect(page.getByRole("heading", { name: "Try L" })).toBeVisible();
    await expect(page.getByText(/0.64 cm wider/)).toBeVisible();
    await btn("Inches").click();
    await expect(page.getByText(/0.25 in wider/)).toBeVisible();
    await btn("Restore my measurements").click();
    await expect(chest).toHaveValue("23");
    for (const [idx, val] of ["29", "28.75", "26.5", "34"].entries())
      await page.getByRole("textbox").nth(idx).fill(val);
    await btn("Find my size").click();
    await expect(
      page.getByRole("heading", { name: "No close match" }),
    ).toBeVisible();
    await expect(page.getByText(/3.25 in shorter in the front/)).toBeVisible();
    await btn("Recheck front length").click();
    await expect(
      page.getByRole("textbox", { name: "Front length in" }),
    ).toBeFocused();
    await btn("Find my size").click();
    await btn("OFFSET Zip-up hoodie").click();
    await expect(page.getByText("OFFSET comparison")).toBeVisible();
    await btn("Size chart").click();
    await expect(page.getByRole("dialog")).toContainText("5XL");
    await page.keyboard.press("Escape");
    await page.getByRole("link", { name: "Exchange terms" }).click();
    await expect(page.getByText(/within 21 days/)).toBeVisible();
  });
}
