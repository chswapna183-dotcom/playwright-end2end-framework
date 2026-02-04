<<<<<<< HEAD
# Playwright End-to-End Framework (TypeScript)

This repository contains a complete Playwright automation framework built with **TypeScript**, supporting:
- **UI automation** with **Page Object Model (POM)** and typed fixtures
- **API automation** using Playwright **request** context
- **Reporting** via **Playwright HTML** + **Allure**
- **Environment configuration** (`dev`, `qa`, `prod`)

The sample tests are runnable immediately against public demo systems:
- UI: `https://www.saucedemo.com`
- API: `https://dummyjson.com`

---

## Prerequisites

- Node.js (LTS recommended)
- Git

> Note: On first install, Playwright downloads required browsers during `npm install` (unless browser download is disabled in your environment).

---

## Install

```bash
npm install
```

---

## Run tests

### Run all tests (UI + API)

```bash
npx playwright test
```

### Run UI tests only

```bash
npm run test:ui
```

### Run API tests only

```bash
npm run test:api
```

### Run UI tests in headed mode

```bash
npm run test:headed
```

### Debug UI tests

```bash
npm run test:debug
```

---

## Environment configuration

Environment-specific settings live in:
- `config/dev.config.ts`
- `config/qa.config.ts`
- `config/prod.config.ts`

Select an environment by setting **one** of these variables (highest priority first):
- `TEST_ENV` (recommended)
- `ENV`
- `NODE_ENV`

Examples (PowerShell):

```powershell
$env:TEST_ENV="qa"
npx playwright test
```

You can also create a `.env` file (copy from `.env.example`). The framework loads `.env` automatically.

---

## Reporting

### Playwright HTML report

The Playwright HTML report is generated at:
- `reports/playwright-report`

Open it with:

```bash
npm run report:pw
```

### Allure report

Allure results are written to:
- `reports/allure-results`

Generate the Allure HTML report:

```bash
npm run report:allure:generate
```

Open the Allure report:

```bash
npm run report:allure:open
```

---

## Folder structure

```
.
|-- api/                 # API helper functions (reusable request wrappers)
|-- config/              # dev/qa/prod environment config
|-- fixtures/            # Playwright fixtures for UI and API tests
|-- pages/               # Page Object Model (POM) classes
|-- reports/             # Test artifacts + reports output (gitignored)
|-- test-data/           # Centralized test data
|-- tests/
|   |-- ui/              # UI specs
|   `-- api/             # API specs
`-- utils/               # Logger, env loader, data generators, wait helpers
```

---

## How to add new tests

### UI test
1. Add/extend a page object in `pages/` for new screens.
2. Add a new spec file under `tests/ui/`.
3. Use the shared fixtures from `fixtures/ui.fixtures.ts`:
   - `loginPage`, `homePage`, `productPage`, `cartPage`
   - `env` for environment-specific base URL and credentials

### API test
1. Add reusable API methods in `api/`.
2. Add a new spec under `tests/api/`.
3. Use the shared fixtures from `fixtures/api.fixtures.ts`:
   - `env` for base URL and credentials
   - `authToken` for authenticated calls (DummyJSON)

---

## Best practices

- Keep selectors stable (prefer `data-test` / accessibility roles where possible).
- Keep tests independent (no state sharing across tests).
- Put reusable UI actions into POM methods (`pages/`).
- Put reusable API calls into `api/` helpers.
- Keep environment-specific values in `config/` (not hardcoded in tests).
- Use `screenshot: only-on-failure`, `video: retain-on-failure`, and `trace: on-first-retry` (already configured).
=======
# playwright-end2end-framework
>>>>>>> 3c30c7041af72cb14433f4a7335c5f7d47dc8832
