# Project conventions for AI agents

This repository is a Playwright + TypeScript QA automation portfolio. Any code an agent
writes here must follow these rules:

- Use the Page Object Model: locators and actions live in `pages/`, assertions live in tests.
- Import `test` and `expect` from `fixtures/test.ts`, never directly from `@playwright/test`.
- Use relative paths with `page.goto()`; the base URL comes from `playwright.config.ts` / `.env`.
- Prefer role-based locators (`getByRole`, `getByLabel`) and fall back to stable ids.
- Never use `waitForTimeout` or hard-coded sleeps; rely on web-first assertions.
- Test data goes in `test-data/`; API calls go through the clients in `api/`.
- Code, test names and comments are written in English.
- The healer agent may update locators and waits but must not delete or weaken assertions.
- Run `npm run typecheck` and the affected tests before considering a change done.
