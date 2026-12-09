# Test Plan: Toolshop Release 2.4 — Product Search, Filter and Sort

**Author:** Japheth Kiplagat
**Date:** 9 December 2026
**Environment:** Live Toolshop site (`https://practicesoftwaretesting.com`) and API (`https://api.practicesoftwaretesting.com`)

---

## 1. Scope

I will test the following behaviours:

- **Search by name:** Searching for a term returns matching products (positive and negative cases).
- **Category filter:** Selecting a category shows only products from that category.
- **Price range filter:** Setting a min and max price shows only products within that range.
- **Combined filters:** Category and price filters work together, and combine with search.
- **Sort by name:** A-Z and Z-A sorting.
- **Sort by price:** Low-High and High-Low sorting.
- **Empty results:** Searching for a term with no matches shows a clear "no results" state.

## 2. Exclusions

| Excluded                                         | Reason                                                                                |
| :----------------------------------------------- | :------------------------------------------------------------------------------------ |
| Search response time                             | No SLA defined in the brief. Will measure and note, but not fail tests on it.         |
| "UNDEFINED" category in navigation               | Cosmetic UI bug, outside the search/filter/sort feature. Logged as a separate defect. |
| "Serch" typo on search box                       | Cosmetic UI bug. Logged separately.                                                   |
| Inconsistent price range labels (0-200 vs 1-100) | UI bug. Slider still works functionally. Logged separately.                           |
| Mobile UI testing                                | The brief focuses on desktop. Not specified as a requirement.                         |
| Load testing / performance testing               | No performance requirements in the brief.                                             |
| Checkout flow                                    | Not part of this release's scope.                                                     |

## 3. Assumptions

| Unclear point                                  | My assumption                                                           | Source                                       |
| :--------------------------------------------- | :---------------------------------------------------------------------- | :------------------------------------------- |
| Is fuzzy matching intentional?                 | No. Search should return only products with the exact term in the name. | My assumption (to confirm with PO)           |
| Is search case-sensitive?                      | No. "PLIERS" should return the same results as "pliers".                | My assumption                                |
| Can category and price filters be combined?    | Yes. Applying both should narrow results to match both criteria.        | Brief ("narrow by category and price range") |
| What is the correct price range?               | 0 to 200. The "1-100" label is a bug.                                   | My assumption                                |
| What is the default sort direction?            | A-Z for name, Low-High for price.                                       | My assumption                                |
| What happens when a search returns no results? | A "no results" message is shown.                                        | My assumption                                |

## 4. Risks (Ranked)

| Rank | Risk                                                        | Likelihood | Impact | Why it matters                                                              |
| :--- | :---------------------------------------------------------- | :--------- | :----- | :-------------------------------------------------------------------------- |
| 1    | Search returns unrelated products (fuzzy matching)          | High       | High   | Breaks the core feature and loses shopper trust.                            |
| 2    | Filters don't combine correctly (category + price + search) | Medium     | High   | Shoppers can't narrow results to what they need.                            |
| 3    | Search fails silently (returns empty when results exist)    | Medium     | High   | Shoppers think no products exist, causing direct revenue loss.              |
| 4    | Sort order is wrong (e.g., High-Low instead of Low-High)    | Low        | Medium | Shoppers see products in the wrong order but can still find what they need. |
| 5    | Price range filter is broken (min/max reversed or ignored)  | Medium     | Medium | Shoppers can't filter by price, but can still browse.                       |
| 6    | Search response is too slow (>3 seconds)                    | Medium     | Low    | Shoppers get frustrated but can still browse.                               |
| 7    | "UNDEFINED" category appears in navigation                  | High       | Low    | Unprofessional but doesn't stop shoppers.                                   |
| 8    | Search box label has a typo ("Serch")                       | High       | Low    | Unprofessional but doesn't stop shoppers.                                   |

## 5. Scenarios

| ID  | Scenario                                                   | Steps                                      | Expected Result                                                     | Source                                       | Type | Automate? |
| :-- | :--------------------------------------------------------- | :----------------------------------------- | :------------------------------------------------------------------ | :------------------------------------------- | :--- | :-------- |
| S01 | Search for "pliers" returns only matching products         | Enter "pliers" in search box, submit       | Every product shown has "pliers" in the name                        | Brief ("search by name")                     | UI   | Yes       |
| S02 | Search for "pliers" via API returns only matching products | GET `/products?search=pliers`              | Every product in the response has "pliers" in the name              | Brief                                        | API  | Yes       |
| S03 | Search with no matches shows a no-results message          | Search for "xyz123"                        | Empty results with a "no results" message                           | My assumption                                | UI   | Yes       |
| S04 | Category filter shows only products from that category     | Click "Hand Tools"                         | Every product belongs to Hand Tools                                 | Brief ("narrow by category")                 | UI   | Yes       |
| S05 | Category + price filter combined                           | Click "Hand Tools" + set price 0-50        | Every product belongs to Hand Tools and costs ≤ 50                  | Brief ("narrow by category and price range") | UI   | Yes       |
| S06 | Sort by price (Low-High) shows cheapest first              | Click "Price (Low-High)"                   | First product is the cheapest                                       | Brief ("sort by price")                      | UI   | Yes       |
| S07 | Sort by price (Low-High) via API                           | GET `/products?sort=price,asc`             | First product in the response is the cheapest                       | Brief                                        | API  | Yes       |
| S08 | Search is case-insensitive                                 | Search "PLIERS" and "pliers"               | Same results                                                        | My assumption                                | API  | Yes       |
| S09 | Sort by price (High-Low) shows most expensive first        | Click "Price (High-Low)"                   | First product is the most expensive                                 | Brief ("sort by price")                      | UI   | No        |
| S10 | Sort by name (A-Z) shows products alphabetically           | Click "Name (A-Z)"                         | Products are sorted A-Z                                             | Brief ("sort by name")                       | UI   | No        |
| S11 | Combined search + category filter                          | Search "pliers" + click "Hand Tools"       | Only hand tool pliers are shown                                     | Brief                                        | UI   | Yes       |
| S12 | Price filter boundary: exactly 0                           | Set min price to 0                         | Free products (if any) are shown, or empty                          | My assumption                                | UI   | No        |
| S13 | Price filter boundary: exactly 200                         | Set max price to 200                       | Products at £200 are included                                       | My assumption                                | UI   | No        |
| S14 | Search for a known product returns a non-empty result      | Search "hammer"                            | At least one hammer is shown                                        | Brief                                        | UI   | Yes       |
| S15 | Search with a single character                             | Search "a"                                 | Returns products containing "a" (or a message about minimum length) | My assumption                                | UI   | No        |
| S16 | Combined filters with no match                             | Search "hammer" + click "Power Tools"      | Empty results with a no-results message                             | Brief ("narrow by category and price range") | UI   | Yes       |
| S17 | Sort after filter                                          | Click "Hand Tools" then "Price (Low-High)" | All results are Hand Tools, sorted cheapest first                   | Brief                                        | UI   | Yes       |

**Automation note:** S01, S02, S04, S05, S06, S07, S08, S11, S14, S16, and S17 are stable, repeatable, and high-value. They will be automated. S03 is also automatable but requires a reliable "no results" page. S09, S10, S12, S13, and S15 are left manual for now due to time constraints.

## 6. Test Data and Environment

| Data         | Value                        | Notes                                |
| :----------- | :--------------------------- | :----------------------------------- |
| Environment  | Live Toolshop site and API   | The brief says to test the live site |
| Search terms | "pliers", "hammer", "xyz123" | Mix of valid, relevant, and no-match |
| Category     | "Hand Tools"                 | The default category filter          |
| Price ranges | 0-50, 100-200                | Covers low and high ranges           |
| Sort option  | "Price (Low - High)"         | The primary sort option              |

**Constraints:**

- The catalogue changes during the week. Never hard-code a product count or a product ID.
- The API `total` field changes as products are added or removed.
- Fetch product IDs dynamically from the API.

## 7. Release Criteria

| Decision                  | Criteria                                                                                                                       |
| :------------------------ | :----------------------------------------------------------------------------------------------------------------------------- |
| **Ship**                  | All functional scenarios (S01–S17) pass. No critical bugs in search, filter, or sort.                                          |
| **Hold**                  | Any scenario that prevents a shopper from finding a product fails, or any data accuracy issue (wrong products shown) is found. |
| **Ship with known risks** | All functional scenarios pass, but cosmetic bugs (typos, labels, "UNDEFINED" category) remain. These are logged and accepted.  |

**Note on the live site:** This plan is based on the live site matching the release candidate. If the live site differs from the release build, the recommendation is conditional and should be re-verified against the actual release.
