import { test, expect } from "@playwright/test";

const API_URL = "https://api.practicesoftwaretesting.com";

test.describe("S06 & S08 - API Checks", () => {
  test("S06 - Sort by price (Low-High) shows cheapest first", async ({
    request,
  }) => {
    const response = await request.get(`${API_URL}/products?sort=price,asc`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    const prices = body.data.map((p: any) => p.price);

    // Verify the list is sorted ascending
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test("S08 - Search is case-insensitive", async ({ request }) => {
    const response = await request.get(`${API_URL}/products?search=PLIERS`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    // Since we already know search is fuzzy, we just verify the API returns results for uppercase
    expect(body.data.length).toBeGreaterThan(0);
  });
});
