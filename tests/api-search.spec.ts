import { test, expect } from "@playwright/test";

const API_URL = "https://api.practicesoftwaretesting.com";

test.describe("S02 - Search via API", () => {
  test.fail(
    'S02 - Search for "pliers" via API returns only matching products',
    async ({ request }) => {
      // Known defect: The Toolshop API returns unrelated products
      // (e.g., "Bolt Cutters") when searching for "pliers".
      // Expected: Only products with "pliers" in the name.
      // Defect reference: docs/defects.md#search-returns-unrelated-products

      const response = await request.get(`${API_URL}/products?search=pliers`);
      expect(response.status()).toBe(200);

      const body = await response.json();
      const products = body.data;

      for (const product of products) {
        expect(product.name.toLowerCase()).toContain("pliers");
      }
    },
  );
});
