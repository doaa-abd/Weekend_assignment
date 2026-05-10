# Weekend assignment — Playwright E2E tests

End-to-end tests for **[DemoQA — Automation Practice Form](https://demoqa.com/automation-practice-form)** using Playwright, Page Object Model, fixtures, and shared test data.

## Purpose of this code

This project is an **end-to-end test automation** exercise against a **public DemoQA form**. It is meant to:

- **Verify behavior** of required vs optional fields, HTML5 validation, and the submit success modal.
- **Encode scenarios once** using a **page object**, **shared fixtures**, and **centralized test data** so updates stay maintainable.
- **Run reliably on one machine** with predictable browser settings (Chromium, sequential execution, optional headed mode).

It does **not** ship an application under test in-repo; tests drive the live URL **`https://demoqa.com/automation-practice-form`** over the network.

## What is under test

End-to-end tests target **[DemoQA — Automation Practice Form](https://demoqa.com/automation-practice-form)**. Coverage includes:

- **Required fields:** first name, last name, gender, and mobile must be valid before submit; otherwise validation blocks submission and the success modal does not appear.
- **Mobile:** must be exactly **10 digits** (`minLength` / `maxLength` on the page).
- **Optional fields:** email and current address are not required; one scenario fills them together with required fields.
- **Happy paths:** successful submit and modal summary text aligned with entered data.

## Installation

**Prerequisites**

- **[Node.js](https://nodejs.org/)** (current LTS is recommended).
- **npm** (bundled with Node).

**Steps** (from the repository root):

1. Install JavaScript dependencies:

   ```powershell
   npm install
   ```

2. Install Playwright **browser binaries** (Chromium is enough for this config):

   ```powershell
   npx playwright install chromium
   ```

   To install all browsers Playwright supports (optional here):

   ```powershell
   npx playwright install
   ```

3. Confirm the CLI works:

   ```powershell
   npx playwright --version
   ```

You need network access when running tests so the browser can reach DemoQA.

## Usage

Run commands from the **repository root**.

| Command | What it does |
|---------|----------------|
| `npm test` | Runs every spec under `tests/` with **`playwright.config.ts`**: Chromium only, **one test after another**, **headed** locally (browser visible) with brief slow-motion unless `CI` is set. |
| `npm run test:seed` | Runs **`tests/seed.spec.ts` only** — minimal smoke: navigate to the practice form. |
| `npm run test:ui` | Opens **Playwright’s UI mode** to pick tests, watch traces, and debug. |

**Faster, headless full suite** (no browser window, no slow-motion):

```powershell
$env:CI='true'; npm test
```

On Unix shells:

```bash
CI=true npm test
```

**HTML report** after a run:

```powershell
npx playwright show-report
```

## Testing process

At a high level, each run follows this flow:

1. **Playwright** starts **Chromium** using settings in **`playwright.config.ts`** (workers, headed vs headless, reporters).
2. For **`demoqa-practice-form.spec.ts`**, the custom **`practiceForm`** fixture (**`utils/fixtures.ts`**) builds **`DemoQAPracticeFormPage`**, opens the form URL, and hands that page object to the test.
3. Each test uses **`practiceFormFillParams(defaultPracticeFormDetails, …)`** from **`utils/practiceFormTestData.ts`** to describe what to type (`omit` simulates missing fields; `override` changes one value, e.g. invalid mobile).
4. The **page object** performs actions (`fillPracticeForm`, `submit`); the **spec** asserts visibility of the success message and/or **`validity`** flags on inputs (HTML5 validation).
5. The **list** reporter prints each test title as it finishes; the **HTML** reporter stores artifacts under **`playwright-report/`** for later review.

This keeps **what the user does** (page object + data) separate from **what we assert** (spec file).

## Stack and patterns

| Piece | Role |
|--------|------|
| **Playwright Test** (`@playwright/test`) | Runner, assertions, browser automation |
| **Page Object Model** | `pages/DemoQAPracticeFormPage.ts` — URL, locators, `goto`, `fillPracticeForm`, `submit` |
| **Fixtures** | `utils/fixtures.ts` — extended **`test`** with **`practiceForm`** (pre-navigated page object) |
| **Shared test data** | `utils/practiceFormTestData.ts` — **`defaultPracticeFormDetails`**, **`practiceFormFillParams()`** (`omit` / `override`) |

## Project layout

```
tests/
  demoqa-practice-form.spec.ts   # DemoQA form scenarios
  seed.spec.ts                   # Minimal smoke: open the form URL
pages/
  DemoQAPracticeFormPage.ts      # Page object for the practice form
utils/
  fixtures.ts                    # Custom Playwright test + practiceForm fixture
  practiceFormTestData.ts        # Default form values and fill helpers
specs/
  README.md                      # Notes: test plans; full docs are in root README.md
playwright.config.ts             # Runner settings
```

## Runner configuration (`playwright.config.ts`)

- **Browser:** Chromium **only**.
- **Order:** **`workers: 1`** and **`fullyParallel: false`** — tests run **sequentially**.
- **Local:** **headed** and **`slowMo: 200`** when **`CI`** is unset (easier to watch).
- **CI:** **`CI=true`** → **headless**, no slow-motion.
- **Reporters:** **`list`** + **HTML**.

## Updating form data for all scenarios

Edit **`defaultPracticeFormDetails`** in **`utils/practiceFormTestData.ts`**. Use **`practiceFormFillParams(..., { omit: [...] })`** or **`override: { ... }`** in a spec only when that scenario must deviate (for example, wrong-length mobile or male gender).
