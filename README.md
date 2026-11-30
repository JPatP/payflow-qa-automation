# PayFlow QA Automation

Playwright and TypeScript tests for practicing UI, API, and network-level QA automation. The current UI tests use the Sauce Demo site (`https://www.saucedemo.com`), and the API client uses JSONPlaceholder as a mock REST API. The examples use synthetic test data; this repository does not currently connect to a real PayFlow service or database.

## Requirements

- Node.js 22 (used by the CI pipelines)
- npm
- Playwright's Chromium browser for local test runs

Install dependencies and the browser once after cloning:

```bash
npm ci
npx playwright install chromium
```

## Run the tests

```bash
npm test                         # Run all configured projects
npm run test:smoke               # Run tests tagged @smoke
npm run test:failed              # Re-run the last failed tests
npx playwright test --project=chromium
npm run report                   # Open the HTML report after a run
```

The configured projects are desktop Chromium and mobile Chrome. Set `BASE_URL` to point the UI tests at another compatible target; it defaults to `https://www.saucedemo.com`. For example, in PowerShell:

```powershell
$env:BASE_URL = 'https://your-test-environment.example'
npm test
```

The API client currently targets `https://jsonplaceholder.typicode.com` by default. Change its default in `utils/APIClient.ts` or pass a different base URL when constructing `ApiClient` if your test environment provides a compatible API.

## Repository layout

| Folder | Contents |
| --- | --- |
| `.github/workflows/` | GitHub Actions workflow for installing dependencies, running Chromium tests, and uploading reports and failure artifacts. |
| `ci-templates/` | Jenkins and Azure Pipelines examples for running the suite in CI. |
| `docs/` | QA workflow notes, including AI-assisted test design, synthetic scenarios, and verification guidance; also contains documentation assets. |
| `fixtures/` | Shared Playwright fixtures for page objects, API access, and pre-authenticated browser sessions. |
| `pages/` | Page objects that centralize UI locators and interactions. |
| `sql/` | Example SQL integrity checks for transaction persistence, duplicate processing, and rejected requests. The scripts are illustrative and are not executed by the Playwright suite. |
| `tests/` | Playwright test cases covering UI, API, and network behavior. |
| `utils/` | Reusable helpers, including the API client used by the tests. |
| `playwright-report/` | Generated HTML report output; do not edit by hand. |
| `test-results/` | Generated test-run data and failure artifacts; do not edit by hand. |
| `.claude/` | Optional Claude-specific project configuration, if present. |

## Where to make updates

- **Add or change a test scenario:** edit `tests/payflow.spec.ts`. Use `@smoke` for fast, essential checks and `@regression` for broader coverage; the smoke script and CI templates filter by these tags.
- **Change UI selectors or login behavior:** edit `pages/LoginPage.ts`. Keep locators and page interactions in the page object rather than duplicating them in tests.
- **Change shared setup or test data/session behavior:** edit `fixtures/testFixtures.ts`.
- **Change API requests or response handling:** edit `utils/APIClient.ts`. Update `tests/payflow.spec.ts` as needed when the API helper's interface changes.
- **Change browser projects, timeouts, retries, reporters, or the default UI URL:** edit `playwright.config.ts`.
- **Change TypeScript compilation scope or compiler options:** edit `tsconfig.json`.
- **Change installed tools or npm commands:** edit `package.json`, then regenerate and commit `package-lock.json` with npm.
- **Change SQL examples or QA workflow documentation:** edit the relevant file in `sql/` or `docs/`.
- **Change CI execution:** edit `.github/workflows/playwright-ci.yml` for GitHub Actions, `ci-templates/Jenkinsfile` for Jenkins, or `ci-templates/azure-pipelines.yml` for Azure Pipelines. Keep the Node version, install steps, browser project, and environment variables aligned with the local setup.
- **Change the test container:** edit `Dockerfile`.

After changing tests or helpers, run the smallest relevant test command, then run `npm test` when practical. Reports are written to `playwright-report/`; failure diagnostics are written to `test-results/`.
