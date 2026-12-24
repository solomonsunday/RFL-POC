import { expect, test } from "@playwright/test";

test("foundation route loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Letter Assistant/);
});
