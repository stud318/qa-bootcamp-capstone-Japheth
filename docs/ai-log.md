# AI Log

## Exercise 1: Extending the suite with AI

**Prompt used:**

> "I have a Playwright test suite with a Page Object called `ProductsPage`. It has methods `goto()` and `openProductAt(index)`. I need to write a new test to verify the cart flow. Write a Playwright test that opens the first product, clicks the add to cart button, and asserts the cart badge updates to '1'. Do not invent new page objects or helpers. Use only what I've described."

**Why I asked that way:**

> I deliberately told the AI exactly what methods already exist in the `ProductsPage` so it wouldn't try to invent new ones. I also explicitly said "Do not invent new page objects" to force it to stay within the suite's architecture.

**What the AI raised that I hadn't thought of:**

> The AI pointed out that the cart badge selector (`.shopping_cart_badge`) might be specific to a different site (like Sauce Demo) and explicitly advised me to check if my actual application uses a different selector. This was a good reminder to verify the DOM rather than trusting the AI's guessed locator.

**What the AI got wrong or missed:**

> The AI imported the Page Object incorrectly (`import { ProductsPage } from './ProductsPage';` instead of `'../pages/ProductsPage'`). It also used a hardcoded CSS class (`.shopping_cart_badge`) that doesn't exist on the Toolshop site, and it didn't include any cleanup.

## Exercise 2: AI reviews my test plan

**Prompt used:**

> "Review this test plan for gaps. What scenarios or risks am I missing? What would you add or change? Don't rewrite it, just identify gaps."

**Why I asked that way:**

> I asked the AI to identify gaps only, not to rewrite the plan. This kept the plan in my own words and made the AI's role advisory rather than generative.

**What the AI raised that I hadn't thought of:**

> The AI suggested adding S16 (combined filters with no match) and S17 (sort after filter). I agreed because these test real shopper behaviour that my original plan missed.

**What the AI got wrong or missed:**

> The AI suggested load testing, cross-browser testing, and accessibility testing. I rejected these because they are outside the scope of the brief.

## Exercise 3: AI review of the inherited test class

**Prompt used:**

> "Review this Java REST Assured test class for any issues with test isolation, assertions, and best practices."

**Why I asked that way:**

> I asked the AI to look for specific categories of problems (isolation, assertions, best practices) so it wouldn't give generic advice.

**What the AI raised that I hadn't thought of:**

> The AI pointed out that `test1()` only checks the status code and doesn't verify the response body, meaning it could pass even if the API returns an empty list.

**What the AI got wrong or missed:**

> The AI suggested rewriting the entire class to use a shared `@BeforeAll` setup and a `BASE_URL` constant. I agreed with the principle, but since the task said "don't rewrite the whole file," I left the base URL repetition as-is and focused on the two most serious issues.

## What I accepted and what I rejected

| Suggestion                               | Accepted? | Why                                                         |
| :--------------------------------------- | :-------- | :---------------------------------------------------------- |
| Add S16 (combined filters with no match) | Accepted  | Tests real shopper behaviour that was missing from my plan. |
| Add S17 (sort after filter)              | Accepted  | Confirms sort applies to filtered results.                  |
| Load testing for 1000 users              | Rejected  | No performance requirements in the brief.                   |
| Cross-browser testing                    | Rejected  | Only Chromium is used in the trainer's setup.               |
| Accessibility testing                    | Rejected  | Outside the scope of the brief.                             |
