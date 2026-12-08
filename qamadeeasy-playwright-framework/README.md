# QAMadeEasy Playwright Framework

A Playwright + TypeScript test framework for the QAMadeEasy Shop, built step by step in
Part 5 of the _Playwright with TypeScript – Complete Learning Guide_.

## Before you start

1. Node.js 22 or 24 (LTS) installed: `node -v`
2. The shop unzipped **next to** this folder, for example:

   ```
   C:\qa\qamadeeasy-shop
   C:\qa\qamadeeasy-playwright-framework   ← this folder
   ```

   You don't need to start the shop: Playwright starts it for you (`webServer` in the config).

## Set up (once)

```bash
npm install
npx playwright install
```

## Run

| Command               | Runs                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------- |
| `npm test`            | Everything: UI tests in Chromium, Firefox and WebKit, API, data, visual and accessibility tests |
| `npm run test:ui`     | UI tests in the three browsers                                                                  |
| `npm run test:api`    | API tests                                                                                       |
| `npm run test:smoke`  | Only tests tagged `@smoke`                                                                      |
| `npm run test:visual` | Visual (screenshot) tests                                                                       |
| `npm run report`      | Open the HTML report of the last run                                                            |
| `npm run allure`      | Build and open the Allure report                                                                |
| `npm run check`       | Type check and lint                                                                             |
| `npm run data:excel`  | Re-create `data/checkout-data.xlsx`                                                             |

### Visual tests on a new computer

Screenshots differ slightly between Windows, Mac and Linux. The first time you run the visual
tests on your computer, create your own baselines:

```bash
npx playwright test --project=visual --update-snapshots
```

## BDD scenarios (Part 7)

Feature files in `features/`, step definitions in `steps/`, their own config in `playwright.bdd.config.ts`:

```bash
npm run test:bdd      # generate the tests from the feature files, then run them
npm run bdd:steps     # list every step definition
```

The Cucumber HTML report is written to `cucumber-report/index.html`.

## Folders

| Folder                  | What's in it                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pages/`, `components/` | Page objects: one class per page, plus the shared header                                                       |
| `fixtures/`             | Page-object fixtures, one logged-in customer per worker, and the custom `expect`                               |
| `api/`                  | The API client and response types                                                                              |
| `config/`, `env/`       | Settings per environment (`TEST_ENV=local` by default)                                                         |
| `data/`                 | Test data: JSON, CSV and Excel                                                                                 |
| `utils/`                | Helpers: Excel and CSV reading/writing, logger, data factory, step decorator                                   |
| `tests/`                | `setup`, `ui`, `api`, `data`, `visual`, `a11y`                                                                 |
| `features/`, `steps/`   | BDD scenarios and their step definitions (Part 7)                                                              |
| `repo-files/`           | Files for the top of your own repository: GitHub Actions workflows, Jenkins and Azure DevOps examples (Part 6) |
| `results/`              | Files the tests write: CSV and Excel results, JUnit XML (not committed)                                        |

## Environments

Settings live in `env/<name>.env`. Choose one with `TEST_ENV`:

```bash
# Any computer (uses cross-env)
npm run test:qa
# Windows Command Prompt, by hand
set TEST_ENV=qa
npx playwright test
```

Passwords for shared environments come from CI secrets, never from committed files: `env/qa.env`
has no passwords, so set `ADMIN_PASSWORD` and `CUSTOMER_PASSWORD` as environment variables (or in `.env`) first.
To override settings on your own machine, copy `.env.example` to `.env`.

## Docker

```bash
docker compose up --build --exit-code-from tests
```

Runs the shop and the tests in containers. The Playwright image version in `Dockerfile` must
match `@playwright/test` in `package.json`.
