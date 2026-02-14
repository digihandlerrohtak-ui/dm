import { test, expect } from "@playwright/test";

test("apply filter updates query and results", async ({ page }) => {
  await page.goto("/directory");
  await page.getByRole("button", { name: "SF" }).click();
  await expect(page).toHaveURL(/location=SF/);
  await expect(page.getByText(/results/)).toBeVisible();
});
