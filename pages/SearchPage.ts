import { Page, Locator, expect } from "@playwright/test";

export class SearchPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly productTitles: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.productTitles = page.locator(".card-title");
    this.noResultsMessage = page.locator(".no-results");
  }

  async goto() {
    await this.page.goto("https://practicesoftwaretesting.com/");
  }

  async searchFor(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press("Enter");
    // Wait for results to appear dynamically, no fixed waits
    await expect(this.productTitles.first()).toBeVisible();
  }
}
