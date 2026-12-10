import { test, expect } from "@playwright/test";

test("smoke: the Toolshop home page loads", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com");

  // Wait for a reliable element that proves the page is actually loaded
  await expect(
    page.getByRole("heading", { name: "Practice Software Testing - Toolshop" }),
  ).toBeVisible();
});
