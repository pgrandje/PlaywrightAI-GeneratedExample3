# Playwright Tests

TypeScript end-to-end tests powered by Playwright Test. The starter test runs
against an in-memory page, so it does not depend on a separate application or
network access.

## Setup

```sh
npm install
npx playwright install chromium
```

## Run tests

```sh
npm test
npm run test:headed
npm run test:ui
npm run typecheck
```

Add test files under `tests/`. The Playwright configuration is in
`playwright.config.ts`.

## Playwright test agents

The planner, generator, and healer agents are defined under `.github/agents/`.
The VS Code MCP server configuration is in `.vscode/mcp.json`. Use VS Code's
MCP controls to start the `playwright-test` server before running an agent.

Test plans belong in `specs/`; generated tests belong in `tests/`. To refresh
the agent definitions after updating Playwright, run:

```sh
npx playwright init-agents --loop=vscode
```
