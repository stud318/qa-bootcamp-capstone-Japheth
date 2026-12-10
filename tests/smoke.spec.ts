import { test, expect } from "@playwright/test";

test("smoke: the Toolshop home page loads", async ({ page }) => {
  const response = await page.goto("https://practicesoftwaretesting.com");
  expect(response?.ok()).toBeTruthy();
});
