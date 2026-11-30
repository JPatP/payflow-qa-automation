# PayFlow QA Automation

Playwright and TypeScript test automation demonstrating UI, API, and network-level quality engineering. The UI suite targets [Sauce Demo](https://www.saucedemo.com/), and the API client uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST service. Scenarios use synthetic test data; this repository does not connect to a live PayFlow environment or database.

## Requirements

- **Node.js 22**, aligned with the CI pipelines
- **npm**
- **Playwright Chromium** browser for local execution

Install dependencies and the browser once after cloning:

```bash
npm ci
npx playwright install chromium
```

## Run the tests

```bash
npm test                                  # Run desktop Chromium and mobile Chrome
npm run test:smoke                        # Run tests tagged @smoke
npx playwright test --grep "@regression"  # Run tests tagged @regression
npm run test:failed                       # Re-run previously failed tests
npx playwright test --project=chromium    # Run desktop Chromium only (GitHub Actions project)
npm run report                            # Open the most recent HTML report
```

The HTML report is also configured to open automatically after each test run. Reports are written to `playwright-report/`; failure diagnostics are written to `test-results/`.

### Environment overrides

- **UI base URL (`BASE_URL`):** Defaults to `https://www.saucedemo.com`. In PowerShell, set a different compatible test URL with:

  ```powershell
  $env:BASE_URL = 'https://your-test-environment.example'
  npm test
  ```

- **API base URL:** Defaults to `https://jsonplaceholder.typicode.com` in `utils/APIClient.ts`. `ApiClient` also accepts a custom base URL when instantiated.

### Run with Docker

```bash
docker build -t payflow-qa-automation .
docker run --rm payflow-qa-automation
```

The container uses the Playwright Chromium project defined in `Dockerfile`.

## AI-assisted test authoring (Playwright MCP + Copilot)

`.vscode/mcp.json` configures the `@playwright/mcp` server for local browser inspection from VS Code:

- **Local authoring:** Use Playwright MCP to inspect the live application's accessibility tree and DOM, then ground Page Object selectors and test interactions in observed UI behavior.
- **CI execution:** CI runs the reviewed TypeScript specs directly and does not start the local MCP server. Generated `.playwright-mcp/` inspection artifacts are ignored by Git.

MCP inspection supports test authoring; it does not replace the deterministic Playwright test suite.

## Current test coverage

`tests/payflow.spec.ts` includes:

- Invalid-login validation and an authenticated cart-add smoke check.
- A regression flow that adds the backpack, opens the cart, removes the item, and verifies that the cart badge disappears and the cart list is empty.
- A mock API create/read check using JSONPlaceholder.
- A network-interception check that blocks PNG requests while verifying that products remain visible.

The `authenticatedSession` fixture logs in with the Sauce Demo `standard_user` account. UI selectors and actions for login, inventory, and cart flows are encapsulated in the Page Object classes under `pages/`.

## Repository layout

| Folder or file | Contents |
| --- | --- |
| `.github/workflows/` | GitHub Actions workflow for installing dependencies, running Chromium tests, and uploading reports and failure artifacts. |
| `.vscode/mcp.json` | Local VS Code configuration for the `@playwright/mcp` server. |
| `.playwright-mcp/` | Local browser-inspection artifacts; ignored by Git and not used by the test runner. |
| `ci-templates/` | Jenkins (`Jenkinsfile`) and Azure Pipelines (`azure-pipelines.yml`) examples. |
| `docs/` | QA workflow notes, AI-assisted test design, synthetic scenarios, and verification guidance. |
| `fixtures/` | `testFixtures.ts` provides page objects, API client injection, and the authenticated browser session. |
| `pages/` | Page Objects: `LoginPage.ts`, `InventoryPage.ts`, and `CartPage.ts` centralize UI locators and interactions. |
| `sql/` | Illustrative SQL integrity checks for persistence, duplicate processing, and rejected requests; not executed by Playwright. |
| `tests/` | `payflow.spec.ts` contains the UI, API, and network test cases. |
| `utils/` | Reusable helpers, including `APIClient.ts`. |
| `Dockerfile` | Container definition using the Playwright image and running the Chromium project. |
| `playwright.config.ts` | Playwright projects, base URL, timeouts, retries, and reporters. |
| `package.json` / `package-lock.json` | npm scripts, dependencies, and reproducible dependency versions. |
| `playwright-report/` | Generated HTML report output; ignored by Git and not for manual editing. |
| `test-results/` | Generated test-run data and failure artifacts; ignored by Git and not for manual editing. |

## Where to make updates

- **Add or update test scenarios:** edit `tests/payflow.spec.ts`. Tag critical-path checks with `@smoke` and broader coverage with `@regression`.
- **Update UI locators or page actions:** edit `pages/LoginPage.ts`, `pages/InventoryPage.ts`, or `pages/CartPage.ts`. Keep locators in Page Objects rather than duplicating them in test specs.
- **Update shared fixtures or authenticated setup:** edit `fixtures/testFixtures.ts`.
- **Update API requests or response handling:** edit `utils/APIClient.ts` and adjust corresponding assertions in `tests/payflow.spec.ts`.
- **Update browser projects, timeouts, retries, reporters, or the default UI URL:** edit `playwright.config.ts`.
- **Update TypeScript compiler settings:** edit `tsconfig.json`.
- **Update dependencies or npm scripts:** edit `package.json` and regenerate `package-lock.json` with npm.
- **Update SQL examples or QA documentation:** edit files in `sql/` or `docs/`.
- **Update CI pipelines or container setup:** edit `.github/workflows/playwright-ci.yml`, `ci-templates/Jenkinsfile`, `ci-templates/azure-pipelines.yml`, or `Dockerfile`.
- **Update the local Playwright MCP server configuration:** edit `.vscode/mcp.json`.

After making changes, run the smallest relevant targeted test command first, then run `npm test` before committing when practical.
