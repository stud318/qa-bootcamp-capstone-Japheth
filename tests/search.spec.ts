import { test, expect } from "@playwright/test";
import { SearchPage } from "../pages/SearchPage";

test.describe("S01 - Search by name", () => {
  test.fail(
    'S01 - Search for "pliers" returns only matching products',
    async ({ page }) => {
      // Known defect: The Toolshop search returns unrelated products
      // (e.g., "Bolt Cutters") when searching for "pliers".
      // Expected: Only products with "pliers" in the name.
      // Defect reference: docs/defects.md#search-returns-unrelated-products

      const searchPage = new SearchPage(page);
      await searchPage.goto();
      await searchPage.searchFor("pliers");

      const titles = searchPage.productTitles;
      const count = await titles.count();

      for (let i = 0; i < count; i++) {
        const title = await titles.nth(i).innerText();
        expect(title.toLowerCase()).toContain("pliers");
      }
    },
  );
});
