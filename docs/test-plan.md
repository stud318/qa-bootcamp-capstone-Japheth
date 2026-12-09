# Test Plan: Toolshop Release 2.4 - Product Search, Filter and Sort

## 1. Scope

In scope:
- Search by name (UI + API)
- Category filter (UI + API)
- Price range filter (UI + API)
- Sort by name and price (UI + API)
- Combining search, category, and price filters

Out of scope:
- Mobile UI testing (brief focuses on desktop)
- Performance/load testing (no SLA specified)
- Checkout flow (not part of this release)
- Cosmetic bugs (typos, labels) — logged separately

## 2. Exclusions

| Excluded | Reason |
| :--- | :--- |
| Search response time | No SLA defined in the brief. Will measure and note but not fail on it. |
| "UNDEFINED" category | UI bug, not part of the search/filter/sort feature. Logged as a separate defect. |
| "Serch" typo | Cosmetic bug. Logged as a separate defect. |
| Inconsistent price range labels | UI bug. Slider still works functionally. Logged separately. |

## 3. Assumptions

| Unclear point | Assumption | Source |
| :--- | :--- | :--- |
| Fuzzy matching intentional? | No. Search should return only products with the exact term. | My assumption (to be confirmed by PO) |
| Case sensitivity? | No. "PLIERS" should return the same as "pliers". | My assumption |
| Filters combine? | Yes. Category + price + search should all narrow results. | Brief ("narrow by category and price range") |
| Correct price range? | 0 to 200. The "1-100" label is a bug. | My assumption |
| Default sort direction? | A-Z for name, Low-High for price. | My assumption |

## 4. Risks (Ranked)

| Rank | Risk | Likelihood | Impact | Test idea |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Search returns unrelated products (fuzzy matching) | High | High | Search "pliers" and verify only products with "pliers" in the name appear. |
| 2 | Category and price filters don't combine correctly | Medium | High | Apply "Hand Tools" + price 0-50 and verify every result matches both. |
| 3 | Search fails silently (returns empty when results exist) | Medium | High | Search for a known product and verify it appears. |
| 4 | Sort order is wrong | Low | Medium | Sort by price and verify first product is cheapest. |
| 5 | Price range filter is broken | Medium | Medium | Slide min to 100 and max to 200 and verify results are in range. |

## 5. Scenarios

| ID | Scenario | Steps | Expected Result | Source | Type | Automate? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S01 | Search for "pliers" returns only pliers | Enter "pliers" in search box and submit | Every product shown has "pliers" in the name | Brief ("search by name") | UI | Yes |
| S02 | Search for "pliers" returns only pliers (API) | GET /products?search=pliers | Every product in response has "pliers" in the name | Brief | API | Yes |
| S03 | Search with no results shows a message | Search for "xyz123" | Empty results page with "no results" message | My assumption | UI | Yes |
| S04 | Category filter shows only that category | Click "Hand Tools" | Every product belongs to Hand Tools | Brief ("narrow by category") | UI | Yes |
| S05 | Category + price filter combined | Click "Hand Tools" + set price 0-50 | Every product belongs to Hand Tools and costs ≤ 50 | Brief | UI | Yes |
| S06 | Sort by price (Low-High) | Click "Price (Low-High)" | First product is cheapest | Brief ("sort by price") | UI | Yes |
| S07 | Sort by price (Low-High) via API | GET /products?sort=price,asc | First product in response is cheapest | Brief | API | Yes |
| S08 | Search is case-insensitive | Search "PLIERS" and "pliers" | Same results | My assumption | API | Yes |

## 6. Test Data and Environment

- **Environment:** Live Toolshop site (`https://practicesoftwaretesting.com`) and API (`https://api.practicesoftwaretesting.com`)
- **Test data:** Product names ("pliers", "hammer"), category names ("Hand Tools"), price ranges (0-50, 100-200)
- **Constraint:** The catalogue changes during the week. Never hard-code a product count or ID. Fetch dynamically.

## 7. Release Criteria

- **Ship:** All high-risk scenarios pass (S01, S02, S04, S05, S06, S07), and no critical search/filter/sort bugs found.
- **Hold:** S01 or S02 fails (search returns unrelated products) or S03 fails (search fails silently), or filters cannot combine at all.
- **Ship with known risks:** Only cosmetic bugs remain (typos, labels), and all functional scenarios pass.