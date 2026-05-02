# Quality Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add CI, Supabase type-generation scripts, Playwright smoke tests, and repository collaboration defaults to make the skeleton reusable and safe to extend.

**Architecture:** Keep reusable quality checks in standard locations: GitHub Actions under `.github/workflows`, Playwright tests under `e2e`, and helper coverage under `scripts`. Add package scripts and repository guidance files that future humans and agents can run or read locally and in CI.

**Tech Stack:** GitHub Actions, Dependabot, GitHub issue forms, Cursor rules, Node 24, npm, Vitest, Next.js, Supabase CLI, Playwright.

---

### Task 1: Guardrail Test

**Files:**
- Create: `scripts/quality-foundation.test.mjs`

- [x] **Step 1: Write the failing test**

Add assertions for package scripts, `.github/workflows/ci.yml`, `playwright.config.ts`, and `e2e/smoke.spec.ts`.

- [x] **Step 2: Run the focused test**

Run: `npm test -- --run scripts/quality-foundation.test.mjs`

Expected: fails because the quality foundation does not exist yet.

### Task 2: Scripts And Dependencies

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

- [x] **Step 1: Install development tools**

Run: `npm install --save-dev @playwright/test supabase`

- [x] **Step 2: Add scripts**

Add `test:run`, `test:e2e`, `verify`, `db:types`, and `db:types:linked`.

### Task 3: CI Workflow

**Files:**
- Create: `.github/workflows/ci.yml`

- [x] **Step 1: Add GitHub Actions quality job**

Run `npm ci`, `npm run lint`, `npm run test:run`, `npm run build`, install Chromium, and run `npm run test:e2e`.

### Task 4: Playwright Smoke Tests

**Files:**
- Create: `playwright.config.ts`
- Create: `e2e/smoke.spec.ts`

- [x] **Step 1: Configure Playwright**

Use a Next.js dev server at `http://127.0.0.1:3000` and placeholder startup env values.

- [x] **Step 2: Add smoke tests**

Cover `/`, `/login`, `/signup`, and anonymous `/dashboard` redirect behavior.

### Task 5: Documentation And Verification

**Files:**
- Modify: `README.md`
- Modify: `project.md`

- [x] **Step 1: Update docs**

Document CI, Playwright smoke tests, and Supabase type-generation scripts.

- [x] **Step 2: Run verification**

Run `npm run test:run`, `npm run lint`, `npm run build`, and `npm run test:e2e`.

Observed on 2026-05-02:

- `npm run verify`: passed lint, 6 Vitest files / 20 tests, and production build.
- `npm run test:run`: passed 6 test files and 20 tests.
- `npm run lint`: passed.
- `npm run build`: passed with placeholder local env values.
- `npm run test:e2e`: passed 3 Chromium smoke tests.
- `npm audit --audit-level=moderate`: still reports the known PostCSS/Next advisory; npm only offers a breaking downgrade.

### Task 6: Collaboration Defaults

**Files:**
- Create: `.github/dependabot.yml`
- Create: `.github/pull_request_template.md`
- Create: `.github/ISSUE_TEMPLATE/bug_report.yml`
- Create: `.github/ISSUE_TEMPLATE/feature_request.yml`
- Create: `.github/ISSUE_TEMPLATE/config.yml`
- Create: `.cursor/rules/startup-skeleton.mdc`
- Create: `AGENTS.md`
- Create: `CONTRIBUTING.md`
- Create: `SECURITY.md`
- Modify: `scripts/quality-foundation.test.mjs`

- [x] **Step 1: Add failing guardrail coverage**

Run: `npm test -- --run scripts/quality-foundation.test.mjs`

Expected: fails because repository collaboration defaults do not exist.

- [x] **Step 2: Add standard repository defaults**

Create Dependabot config for npm and GitHub Actions, GitHub PR/issue templates, contributor/security docs, agent guidance, and Cursor rules.

- [x] **Step 3: Verify focused guardrail**

Run: `npm test -- --run scripts/quality-foundation.test.mjs`

Observed: passed 1 test file and 4 tests.
