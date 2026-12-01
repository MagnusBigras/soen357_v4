# Meal Planning Assistant - Version 4

[Live demo](https://magnusbigras.github.io/soen357_v4/). Meal cards list missing ingredients by name and display a dish icon.

## V3 baseline

SOEN 357 Phase 3 · The Vth Division · **Version 3 (V3)**: V2 revised using Round 2 feedback and additional design review. 

**Live website:** [V3 – Fabio](https://fabiokoshy.github.io/SOEN357-Meal-Planning-Assistant/#/pantry) · [V2 – Magnus](https://magnusbigras.github.io/soen357-v2/#/pantry) · [V1 – Yazid](https://whoisyazzy.github.io/soen357-v1/#/pantry)

## What changed in V3

| Review area | Change in V3 | Checked by |
|---|---|---|
| Recommendation reasons could be clearer | More visible **Why this meal?** explanations identify Use-soon ingredients, pantry matches and missing ingredients. Summary reasons also appear on meal suggestions. | `V3-02`, `V3-03`, `V3-07` |
| Serving controls needed better visibility | More prominent, labelled serving controls on the recipe detail screen. Ingredient quantities update as servings change. | `V3-04`, `T2-02` |
| Grocery quantities could be easier to edit | Clearly labelled **Edit quantity** control and explicit **Save** action. | `V3-05`, `V3-06`, `T3-02` |
| Overall presentation and guidance | Pantry dashboard, shopping progress, more organized Profile and **How It Works** guide. No forced onboarding or login. | `V3-08` to `V3-12`, `P-01` |

V3 keeps the three essential task flows and core calculation rules from V1/V2. 

## What it does

The website helps people plan meals using ingredients already in their pantry. It supports the three essential tasks:

| Task | What the user does |
|---|---|
| **T1 Manage pantry** | Add ingredients with quantity, unit, storage location and date; edit or remove items. Ingredients approaching their dates are marked *Use soon*. |
| **T2 Select a suitable meal** | See pantry-aware suggestions (Use soon prioritized), apply cooking-time and allergy filters, search recipes, review *Why this meal?*, adjust servings and select a recipe. |
| **T3 Prepare grocery list** | Add missing ingredients from a selected meal after confirmation, edit quantities, add or remove items, mark items bought and view shopping progress. |

The Profile manages allergies and preferences. A **How It Works** page explains the main workflow.

## Run it

**On the web:** open the V3 live website above.

**On your computer:**

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or start a local server from the repository's root:

```bash
python3 -m http.server 8000
# Then open http://localhost:8000/#/pantry
```

**Publish on GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` → `/(root)` → Save. Check the published website after deployment.

## For test sessions (moderators)

Open this address before each participant:

```
https://fabiokoshy.github.io/SOEN357-Meal-Planning-Assistant/?reset&today=2026-11-05#/pantry
```

- `?reset` restores the pantry and preferences to their initial values. Previously saved V3 data in that browser is cleared.
- `?today=2026-11-05` fixes "today" to the Output C reference date, so every participant sees the same dates and expected calculation results. Unlike V2, the page displays "Today" without a test-date label.

Both options are removed from the address bar after loading. Reset controls are not displayed in the participant-facing interface.

### Inputs for the essential tasks (with the test date)

- **T1:** Pantry → Add ingredient → Name *Zucchini*, Quantity *2*, Unit *units*, Storage *Fridge*, Date type *Personal reminder*, Date *7 Nov 2026* → Save. It should appear as *Use soon*.
- **T2:** Meals → *Zucchini and tomato rice skillet* → change Servings from *2* to *3*. Rice increases from **150 g to 225 g**. Review *Why this meal?* and select the recipe.
- **T3:** Meals → *Vegetable pasta* → Select this meal → confirm **Add to grocery list** → Grocery → edit Pasta from **300 g to 350 g**, assuming Servings remains 3.

Without the reference date, choose a reminder date two days from today for T1.

## Simulated behaviour and limitations

- Four recipes; ranking follows predefined rules (Use soon ingredients first, then fewer missing ingredients and shorter cooking time), **not a live AI service**.
- Ingredients are matched by name, not the quantity available in the pantry.
- Recipe quantities scale with servings; grocery quantities already saved do not automatically change if servings are modified afterward.
- Data is stored locally in the browser. There are no accounts, cloud synchronization or server database.
- Dietary/allergy filtering depends on  recipe data; always verify real food labels. Reminder and best-before dates are not food-safety guarantees.

## Project structure

```text
index.html                      Participant-facing website
css/styles.css                  Responsive styling and UI components
js/data.js                      Sample pantry ingredients and recipes
js/logic.js                     Calculation, validation and recommendation rules
js/store.js                     Browser storage, sample data and moderator reset
js/ui.js                        Shared interface helpers and feedback messages
js/router.js                    Page navigation and routing
js/screens-pantry.js            T1: Pantry management
js/screens-meals.js             T2: Meal recommendations, details and selection
js/screens-grocery.js           T3: Grocery list management
js/screens-profile.js           Profile preferences and Help page
js/app.js                       Application startup

tests/logic.test.js             40 logic and interface checks
tests/browser_walkthrough.py    Original browser walkthrough
tests/e2e-verify.py             119 expanded browser verification checks
tests/export_verification.py    Generates verification JSON and Markdown
tests/requirements.txt          Python testing dependencies

docs/V3/ai-use/                 AI revision documentation
docs/V3/screenshots/            V3 website screenshots
docs/V3/screenshots/regression/ Automated browser verification screenshots
docs/V3/TEST_COVERAGE.md        Automated test coverage and limitations
docs/V3/browser-results.json    Browser verification results
docs/V3/verification-results.json  Combined verification results
docs/V3/VERIFICATION_RESULTS.md Verification table (Expected vs Actual)

.github/workflows/tests.yml     GitHub Actions automated testing
package.json                    Local server and verification commands
.gitignore                      Ignored local and generated files
.nojekyll                       GitHub Pages configuration
README.md                       Project overview and instructions
```


## Versions

| Version | Built from | Developer | Repository |
|---|---|---|---|
| V1 | Output C (Phase 2) | Yazid | [soen357-v1](https://github.com/whoisyazzy/soen357-v1) |
| V2 | V1 + iteration 1 findings | Magnus | [soen357-v2](https://github.com/MagnusBigras/soen357-v2) |
| V3 | V2 + iteration 2 review | Fabio | [V3 repository](https://github.com/FabioKoshy/SOEN357-Meal-Planning-Assistant) |
| V4 | V3 + iteration 3 findings (final) | Aryan | [soen357_v4](https://github.com/magnusbigras/soen357_v4) |

Keep each version unchanged once used for testing so results remain comparable. 