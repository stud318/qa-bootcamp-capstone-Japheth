# Defect Reports

## Defect 1: Search returns unrelated products

- **Where:** Search results on the Toolshop home page (`https://practicesoftwaretesting.com`) and the API (`GET /products?search=pliers`)
- **Environment:** Chromium, 10 December 2026, live Toolshop site
- **Steps to repeat:**
  1. Go to the Toolshop home page.
  2. Type "pliers" in the search box.
  3. Press Enter.
  4. Review the list of products shown.
- **Expected:** Every product shown has "pliers" in the name. (Source: Product owner's answers — "Does search match part of a name? Yes, anywhere in the name").
- **Actual:** The search results include "Bolt Cutters", which does not have "pliers" in the name.
- **Evidence:** `s01-failure-evidence.png` (UI test run), `s02-api-known-defect.png` (API test run)
- **Severity:** High. The core search feature returns inaccurate results, which breaks shopper trust and makes it harder to find products.

## Defect 2: Missing search icon on mobile viewport

- **Where:** Toolshop home page, mobile view (`https://practicesoftwaretesting.com`)
- **Environment:** Chromium (mobile viewport), 10 December 2026
- **Steps to repeat:**
  1. Open the Toolshop home page in a mobile-sized viewport.
  2. Look for the search icon.
- **Expected:** The search icon is visible. (Source: My assumption — a mobile shopper must be able to search).
- **Actual:** The search icon is missing entirely.
- **Evidence:** `mobile.png`
- **Severity:** Medium. Mobile shoppers cannot search, but they can still browse categories.

## Defect 3: Unresponsive filter button on mobile

- **Where:** Toolshop home page, mobile view
- **Environment:** Chromium (mobile viewport), 10 December 2026
- **Steps to repeat:**
  1. Open the Toolshop home page in a mobile-sized viewport.
  2. Tap the "Filters" button.
- **Expected:** The filter menu opens. (Source: My assumption).
- **Actual:** Tapping the button does nothing. No UI change or network request is triggered.
- **Evidence:** `mobile.png`
- **Severity:** Medium. Mobile shoppers cannot filter results.

## Defect 4: "UNDEFINED" category appears in navigation

- **Where:** Main navigation menu on the Toolshop home page
- **Environment:** Chromium, 10 December 2026
- **Steps to repeat:**
  1. Go to the Toolshop home page.
  2. Look at the category navigation.
- **Expected:** All categories have valid names. (Source: My assumption — "UNDEFINED" is clearly a bug).
- **Actual:** A category named "UNDEFINED" appears.
- **Evidence:** `mobile.png`
- **Severity:** Low. Cosmetic issue, but looks unprofessional.

## Defect 5: "Serch" typo on search box

- **Where:** Search box label on the Toolshop home page
- **Environment:** Chromium, 10 December 2026
- **Steps to repeat:**
  1. Go to the Toolshop home page.
  2. Look at the text next to the search box.
- **Expected:** The label says "Search". (Source: My assumption).
- **Actual:** The label says "Serch".
- **Evidence:** `mobile.png`
- **Severity:** Low. Cosmetic issue.
