# Playwright Practice Lab

![Playwright Tests](https://github.com/samanceras/playwright-practice-lab/actions/workflows/playwright.yml/badge.svg)

QA automation portfolio built with **Playwright** and **TypeScript**. It covers UI tests across
Chromium, Firefox and WebKit, REST API tests, and an AI-assisted workflow with Playwright Test
Agents (planner, generator and healer).

Created by Sergio Mancera, QA Automation Engineer.

## What it shows

- **Page Object Model** with a shared `BasePage` and one class per page.
- **Custom fixtures** that inject page objects and API clients into tests.
- **Data-driven tests** (invalid login scenarios, dropdown options).
- **REST API testing** against Restful Booker: auth token, create, read, update, delete and negative cases.
- **Dynamic test data** so parallel runs do not collide.
- **Environment variables** with `dotenv` (`.env.example` included).
- **Cross-browser and parallel execution**, with retries, traces, screenshots and video on failure.
- **CI with GitHub Actions**: one job per project (API, Chromium, Firefox, WebKit) and HTML reports as artifacts.
- **AI agents**: Playwright Test Agents wired for Claude Code, plus a `CLAUDE.md` with the project rules the agents must follow.

## Project structure

```
api/            API clients (BookingClient)
fixtures/       Custom test fixtures (page objects + API clients)
pages/          Page objects
test-data/      Test data and data builders
tests/ui/       UI specs (+ seed test used by the AI agents)
tests/api/      API specs
specs/          Markdown test plans produced by the planner agent
.claude/agents/ Planner, generator and healer agent definitions
.github/        CI workflow
```

## Getting started

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env   # optional, defaults are already set
```

## Running tests

| Command               | What it runs                        |
| --------------------- | ----------------------------------- |
| `npm test`            | Full suite (UI in 3 browsers + API) |
| `npm run test:ui`     | UI tests only                       |
| `npm run test:api`    | API tests only                      |
| `npm run test:smoke`  | Tests tagged `@smoke`               |
| `npm run test:headed` | UI tests in a visible Chromium      |
| `npm run report`      | Opens the last HTML report          |
| `npm run typecheck`   | TypeScript type check               |

## AI-assisted testing with Playwright Test Agents

The repository includes the three agents that ship with Playwright (generated with
`npx playwright init-agents --loop=claude`):

- **Planner** explores the application and writes a Markdown test plan in `specs/`.
- **Generator** turns an approved plan into Playwright specs that use the existing page objects and fixtures.
- **Healer** runs failing tests, inspects the page and proposes fixes.

Rules followed in this project:

1. A human reviews every plan before code is generated.
2. Generated code must follow the conventions in `CLAUDE.md` (POM, fixtures, no hard waits).
3. The healer may fix locators and timing, but it must never remove or weaken an assertion.
4. Agent definitions are regenerated after every Playwright upgrade.

## Applications under test

- UI: [The Internet](https://the-internet.herokuapp.com) by Dave Haeffner
- API: [Restful Booker](https://restful-booker.herokuapp.com)
