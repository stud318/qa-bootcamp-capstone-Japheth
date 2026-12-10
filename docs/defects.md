# Defect Reports

## Defect: Search returns unrelated products

- **Where:** Search results on the Toolshop home page (`https://practicesoftwaretesting.com`) and the API (`GET /products?search=pliers`)
- **Environment:** Chromium, 10 December 2026, live Toolshop site
- **Steps to repeat:**
  1. Go to the Toolshop home page.
  2. Type "pliers" in the search box.
  3. Press Enter.
  4. Review the list of products shown.
- **Expected:** Every product shown has "pliers" in the name. Source: Product owner's answers ("Does search match part of a name? Yes, anywhere in the name").
- **Actual:** The search results include "Bolt Cutters", which does not have "pliers" in the name.
- **Evidence:** `s01-failure-evidence.png` (UI test run), `s02-api-known-defect.png` (API test run)
- **Severity:** High. The core search feature returns inaccurate results, which breaks shopper trust and makes it harder to find products.
