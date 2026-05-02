# Operations Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add health checks, browser security headers, and runtime pinning to improve deployment readiness without adding product-specific behavior.

**Architecture:** Reuse the existing environment parsing boundary for health status. Configure headers through Next.js `headers()` in `next.config.ts`. Pin Node in both `package.json` and `.nvmrc`.

**Tech Stack:** Next.js App Router route handlers, Vitest, Playwright, Node 24.

---

### Task 1: Health Route

**Files:**
- Modify: `src/lib/env.ts`
- Create: `src/app/api/health/route.ts`
- Create: `src/app/api/health/route.test.ts`

- [x] **Step 1: Write failing tests**

Run: `npm test -- --run src/app/api/health/route.test.ts`

Expected: fails because `/api/health` route does not exist.

- [x] **Step 2: Implement health route**

Return `200` with no-secret readiness data when required env exists. Return `503` with missing env keys when required env is incomplete.

- [x] **Step 3: Verify focused tests**

Observed: `src/app/api/health/route.test.ts` passed 1 file and 2 tests.

### Task 2: Security Headers

**Files:**
- Modify: `next.config.ts`
- Create: `next.config.test.ts`

- [x] **Step 1: Write failing config test**

Run: `npm test -- --run next.config.test.ts`

Expected: fails because baseline headers are absent.

- [x] **Step 2: Add baseline headers**

Configure HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.

- [x] **Step 3: Verify focused test**

Observed: `next.config.test.ts` passed 1 file and 1 test.

### Task 3: Runtime Pinning

**Files:**
- Modify: `package.json`
- Create: `.nvmrc`
- Modify: `scripts/quality-foundation.test.mjs`

- [x] **Step 1: Extend guardrail test**

Expect Node 24 npm engine metadata and `.nvmrc`.

- [x] **Step 2: Add runtime pinning**

Set `engines.node` to `>=24 <25`, `engines.npm` to `>=11`, and `.nvmrc` to `24`.

- [x] **Step 3: Verify focused test**

Observed: `scripts/quality-foundation.test.mjs` passed 1 file and 4 tests.

### Task 4: E2E Coverage And Docs

**Files:**
- Modify: `e2e/smoke.spec.ts`
- Modify: `README.md`
- Modify: `project.md`

- [x] **Step 1: Add E2E health/header smoke test**

Cover `/api/health` status and selected security headers.

- [x] **Step 2: Verify Playwright**

Observed: `npm run test:e2e` passed 4 Chromium tests.

- [x] **Step 3: Run final verification**

Run `npm run verify`, `npm run auth:check`, `npm run test:e2e`, and `npm audit --audit-level=moderate`.

Observed on 2026-05-02:

- `npm run verify`: passed lint, 8 Vitest files / 24 tests, and production build.
- `npm run auth:check`: passed with placeholder local auth env values.
- `npm run test:e2e`: passed 4 Chromium smoke tests.
- `npm audit --audit-level=moderate`: still reports the known PostCSS/Next advisory; npm only offers a breaking downgrade.
