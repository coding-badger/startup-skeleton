# Startup Skeleton Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reusable startup app foundation with Next.js, Tailwind, Supabase Auth/Postgres, Vercel deployment conventions, Polar billing, and durable documentation.

**Architecture:** Use Next.js App Router with route groups for marketing, auth, and protected app routes. Keep Supabase and Polar integration in small helper modules and route handlers so future product code can plug into them without rewriting the shell.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, Supabase SSR, Supabase migrations, Polar Next.js adapter, Vitest, Testing Library, Vercel.

---

### Task 1: Scaffold the App

**Files:**
- Create: Next.js generated files in project root and `src/`
- Modify: `README.md`
- Modify: `project.md`

- [ ] Run `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`.
- [ ] Install integration dependencies: `@supabase/supabase-js`, `@supabase/ssr`, `@polar-sh/nextjs`, `zod`, `lucide-react`.
- [ ] Install test dependencies: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
- [ ] Update `README.md` and `project.md` with scaffold status.

### Task 2: Add Tests First for Custom Helpers

**Files:**
- Create: `src/lib/env.test.ts`
- Create: `src/lib/url.test.ts`
- Create: `src/lib/billing/customer-state.test.ts`

- [ ] Add failing tests for server/public env parsing.
- [ ] Add failing tests for app URL normalization.
- [ ] Add failing tests for Polar customer state helpers.
- [ ] Run `npm test -- --run` and confirm failures are due to missing implementation.

### Task 3: Implement Custom Helpers

**Files:**
- Create: `src/lib/env.ts`
- Create: `src/lib/url.ts`
- Create: `src/lib/billing/customer-state.ts`
- Modify: `package.json`

- [ ] Add `test` script using Vitest.
- [ ] Implement env parsing with clear missing-variable errors.
- [ ] Implement URL helpers.
- [ ] Implement customer state normalization helpers.
- [ ] Run tests and update docs.

### Task 4: Implement Supabase Foundation

**Files:**
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/supabase/proxy.ts`
- Create: `src/lib/supabase/admin.ts`
- Create: `src/lib/auth/session.ts`
- Create: `proxy.ts`
- Create: `supabase/migrations/20260502000000_startup_foundation.sql`
- Modify: `README.md`
- Modify: `project.md`

- [ ] Add request-scoped Supabase browser/server/admin clients.
- [ ] Add proxy session refresh helper.
- [ ] Add reusable auth helpers for current user and protected routes.
- [ ] Add initial Supabase migration with `profiles`, `billing_customers`, `billing_events`, trigger, grants, and RLS policies.
- [ ] Update docs.

### Task 5: Implement Auth and Account Routes

**Files:**
- Create: `src/app/(marketing)/page.tsx`
- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/signup/page.tsx`
- Create: `src/app/(auth)/forgot-password/page.tsx`
- Create: `src/app/(auth)/reset-password/page.tsx`
- Create: `src/app/(app)/dashboard/page.tsx`
- Create: `src/app/(app)/account/page.tsx`
- Create: `src/app/auth/callback/route.ts`
- Create: `src/app/auth/actions.ts`
- Create: `src/components/auth/auth-card.tsx`
- Create: `src/components/auth/submit-button.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `README.md`
- Modify: `project.md`

- [ ] Build reusable auth forms with server actions.
- [ ] Add callback route for Supabase auth code exchange.
- [ ] Add protected dashboard/account pages.
- [ ] Add a polished but generic shell UI.
- [ ] Update docs.

### Task 6: Implement Polar Billing Routes

**Files:**
- Create: `src/app/checkout/route.ts`
- Create: `src/app/portal/route.ts`
- Create: `src/app/api/webhooks/polar/route.ts`
- Create: `src/lib/billing/polar.ts`
- Modify: `README.md`
- Modify: `project.md`

- [ ] Add authenticated checkout route using Polar Next.js helper and Supabase user ID as external customer ID.
- [ ] Add authenticated customer portal route.
- [ ] Add webhook route with signature verification and minimal event persistence hook.
- [ ] Update docs.

### Task 7: Final Verification

**Files:**
- Modify: `README.md`
- Modify: `project.md`

- [ ] Run `npm test -- --run`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Update docs with final verification status and known manual setup steps.
