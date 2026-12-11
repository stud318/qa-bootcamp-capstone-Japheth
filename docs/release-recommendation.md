# Release Recommendation: Toolshop Release 2.4 — Search, Filter and Sort

## Recommendation: Ship with known risks

## Evidence

I tested the search, filter, and sort features on the live Toolshop site and API. My automated suite covers 11 scenarios (7 passing, 2 marked as known defects, 2 additional manual checks). All automated tests pass in CI.

**What I tested:**

- Search by name (UI + API)
- Category filter (UI)
- Price range filter (UI)
- Combined filters (UI)
- Sort by price (UI + API)
- Case-insensitive search (API)
- Manual checks for combined search + category, no-results, and sort after filter

**What I found:**

1. **High severity:** Search returns unrelated products. Searching for "pliers" returns "Bolt Cutters". Confirmed in both UI and API. Marked with `test.fail()` and logged in `docs/defects.md#defect-1`.
2. **Medium severity:** Missing search icon and unresponsive filter button on mobile viewport. Outside the desktop scope but logged.
3. **Low severity:** "UNDEFINED" category in navigation and "Serch" typo on the search box. Cosmetic issues.

**What I did not test:**

- Mobile UI functionality (the brief focuses on desktop).
- Search response time (no SLA defined beyond the 2-second target; monitored but not automated).
- Load testing and cross-browser testing.
- Accessibility.

**Biggest risk that remains:**
The search defect (returning unrelated products) is still present. If the release ships as-is, shoppers will see inaccurate results, which may reduce trust and conversions.

**What would change my mind:**
If the search defect is fixed and re-tested before release, I would change the recommendation to **Ship**. If additional critical defects are found in filter or sort behaviour during regression, I would change to **Hold**.
