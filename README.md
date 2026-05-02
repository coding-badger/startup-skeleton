<div align="center">

# Startup Skeleton

**Launch the idea, not the plumbing.**

A product-neutral full-stack starter with auth, accounts, billing, database migrations, CI, tests, and deployment conventions already wired together.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20Postgres-3fcf8e?logo=supabase&logoColor=white)](https://supabase.com/)
[![Polar](https://img.shields.io/badge/Polar-Billing-635bff)](https://polar.sh/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](#license)

[Quick Start](#quick-start) &middot;
[Features](#features) &middot;
[Setup](#setup) &middot;
[Scripts](#scripts) &middot;
[Deploy](#deploy) &middot;
[Docs](#documentation)

</div>

---

## What is this?

Startup Skeleton is the boring-but-crucial foundation every new web product needs before the actual product work begins.

It gives you a working Next.js app with Supabase authentication, protected routes, account screens, Polar billing routes, database migrations, webhook plumbing, tests, and CI. The repo intentionally avoids product-specific assumptions so you can add your actual domain in new routes, tables, and modules.

## Features

| Area | Included |
| --- | --- |
| App shell | Public landing page plus protected `/dashboard` and `/account` areas |
| Authentication | Email/password, Google OAuth, password reset, PKCE callback handling |
| Database | Supabase Postgres migration for `profiles`, `billing_customers`, and `billing_events` |
| Security | Supabase SSR session refresh, safe auth redirects, starter RLS policies, baseline security headers |
| Billing | Polar checkout, customer portal, webhook endpoint, entitlement helpers |
| Deployment | Vercel-ready environment model, `/api/health`, Node 24 pinning, and production build |
| Quality | ESLint, Vitest, Playwright smoke tests, GitHub Actions CI |
| Agent docs | Durable project memory and Superpowers design/plan docs |

## Stack

- [Next.js App Router](https://nextjs.org/docs) with TypeScript
- [React](https://react.dev/) for UI
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Supabase](https://supabase.com/) for Auth, Postgres, migrations, and RLS
- [Polar](https://polar.sh/) for checkout, portal, webhooks, and customer state
- [Vercel](https://vercel.com/) for deployment
- [Vitest](https://vitest.dev/) for unit tests
- [Playwright](https://playwright.dev/) for browser smoke tests

## Quick Start

```bash
npm install
cp .env.example .env.local
nvm use
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before testing real auth, billing, or deployed previews, fill in the environment variables described below.

The project is pinned to Node 24 through `.nvmrc` and `package.json` engines. CI uses the same major Node version.

## Project Structure

```text
.
|-- .github/workflows/ci.yml        # CI checks for lint, tests, build, and smoke tests
|-- e2e/smoke.spec.ts               # Playwright route smoke tests
|-- scripts/check-auth-setup.mjs    # OAuth setup validator and URL printer
|-- src/app                         # Next.js App Router routes
|-- src/app/api/health/route.ts     # No-secret readiness endpoint
|-- src/components                  # Shared UI components
|-- src/lib                         # Env, auth, Supabase, billing, and URL helpers
|-- src/types/database.ts           # Supabase database types
|-- supabase/config.toml            # Local Supabase CLI config
`-- supabase/migrations             # Database migrations
```

## Setup

Copy the example environment file:

```bash
cp .env.example .env.local
```

Then fill in real values:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=replace-with-supabase-publishable-key

SUPABASE_SECRET_KEY=replace-with-supabase-secret-or-service-role-key
SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID=replace-with-google-oauth-client-id
SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET=replace-with-google-oauth-client-secret

POLAR_ACCESS_TOKEN=replace-with-polar-access-token
POLAR_WEBHOOK_SECRET=replace-with-polar-webhook-secret
POLAR_SERVER=sandbox
POLAR_DEFAULT_PRODUCT_ID=replace-with-polar-product-id
```

Use `POLAR_SERVER=sandbox` while testing. Switch to `production` only after your production Polar organization, product, access token, and webhook endpoint are configured.

## Supabase

Create a Supabase project, add your project URL and publishable key to `.env.local`, then apply the starter migration:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

The migration creates:

- `profiles`: one row per Supabase Auth user
- `billing_customers`: user-owned billing state mirrored from Polar
- `billing_events`: a minimal webhook event ledger

Regenerate database types from a running local Supabase stack:

```bash
npm run db:types
```

Or regenerate from a linked hosted Supabase project:

```bash
npm run db:types:linked
```

Both commands update `src/types/database.ts`.

## Google OAuth

Google sign-in uses Supabase Auth's Google provider and the existing `/auth/callback` PKCE exchange.

1. Create a Google Cloud OAuth client with application type `Web application`.
2. Add `http://localhost:3000` and your production origin as authorized JavaScript origins.
3. Add the Supabase provider callback URL as an authorized redirect URI:
   - Hosted Supabase: `https://<project-ref>.supabase.co/auth/v1/callback`
   - Local Supabase: `http://127.0.0.1:54321/auth/v1/callback`
4. Enable Google in Supabase Authentication -> Providers.
5. Add app redirect URLs in Supabase Authentication -> URL Configuration:
   - Local: `http://localhost:3000/auth/callback`
   - Production: `https://your-domain.com/auth/callback`
   - Preview, if needed: `https://*-<team-or-account-slug>.vercel.app/**`

After filling `.env.local`, run:

```bash
npm run auth:check
```

The checker prints the exact Google Cloud and Supabase URLs for your current app and Supabase origins.

## Polar

1. Create a Polar sandbox organization.
2. Create at least one product and set `POLAR_DEFAULT_PRODUCT_ID`.
3. Create an organization access token and set `POLAR_ACCESS_TOKEN`.
4. Create a webhook endpoint pointing to:

```text
https://your-domain.com/api/webhooks/polar
```

5. Set the webhook secret as `POLAR_WEBHOOK_SECRET`.
6. Subscribe to `customer.state_changed` and the order or subscription events your product needs.

Checkout maps the Supabase user ID to Polar as `externalCustomerId`. Webhooks use that external ID to sync customer state into `billing_customers`.

## Deploy

Import the repository into Vercel and set environment variables for Preview and Production:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `POLAR_ACCESS_TOKEN`
- `POLAR_WEBHOOK_SECRET`
- `POLAR_SERVER`
- `POLAR_DEFAULT_PRODUCT_ID`

Keep Google OAuth client secrets in Supabase provider settings. The Next.js app does not need the Google client secret at runtime.

Vercel should auto-detect Next.js. The build command is:

```bash
npm run build
```

## Operations

`/api/health` returns a no-secret readiness payload for local checks, deployment checks, and uptime monitors:

```bash
curl http://localhost:3000/api/health
```

The endpoint returns `200` when required runtime environment variables are present. It returns `503` with missing environment keys when runtime configuration is incomplete.

Baseline browser security headers are applied to every route through `next.config.ts`:

- `Strict-Transport-Security`
- `X-Content-Type-Options`
- `X-Frame-Options`
- `Referrer-Policy`
- `Permissions-Policy`

A strict Content Security Policy is intentionally not included yet because future product, analytics, asset, and embed needs are not known.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js dev server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Start Vitest in watch mode |
| `npm run test:run` | Run Vitest once |
| `npm run test:e2e` | Run Playwright smoke tests |
| `npm run verify` | Run lint, unit tests, and build |
| `npm run auth:check` | Validate auth env values and print OAuth setup URLs |
| `npm run db:types` | Regenerate Supabase types from local Supabase |
| `npm run db:types:linked` | Regenerate Supabase types from a linked Supabase project |

## CI

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`.

The workflow installs dependencies with `npm ci` and runs:

```bash
npm run lint
npm run test:run
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Local Playwright artifacts are ignored via `.gitignore` (`test-results/` and `playwright-report/`).

Text files are normalized to LF in git via `.gitattributes`.

## Verification

Last verified on 2026-05-02:

- `npm run verify`: passed lint, 8 Vitest files / 24 tests, and production build.
- `npm run test:run`: passed 8 test files and 24 tests.
- `npm test -- --run src/app/api/health/route.test.ts`: passed 1 test file and 2 tests.
- `npm test -- --run next.config.test.ts`: passed 1 test file and 1 test.
- `npm test -- --run scripts/quality-foundation.test.mjs`: passed 1 test file and 4 tests.
- `npm run test:e2e`: passed 4 Chromium smoke tests.
- `npm run auth:check`: passed with placeholder local auth env values.
- `npm run lint`: passed.
- `npm run build`: passed with placeholder local environment values and included `/api/health`.
- Local dev server returned HTTP 200 at `http://127.0.0.1:3000/login`.
- `npm audit --audit-level=moderate`: reported 2 moderate findings from `postcss <8.5.10` through `next@16.2.4`; npm only offered a breaking force fix, so it was not applied.

## Documentation

- `README.md`: public GitHub-facing guide
- `project.md`: durable project memory for future humans and LLM agents
- `LLM_HANDOFF.md`: fast orientation prompt for another LLM adapting this skeleton
- `docs/superpowers/specs/2026-05-02-startup-skeleton-design.md`: approved startup skeleton design
- `docs/superpowers/plans/2026-05-02-startup-skeleton.md`: startup skeleton implementation plan
- `docs/superpowers/specs/2026-05-02-quality-foundation-design.md`: quality foundation design
- `docs/superpowers/plans/2026-05-02-quality-foundation.md`: quality foundation implementation plan
- `docs/superpowers/specs/2026-05-02-operations-hardening-design.md`: operations hardening design
- `docs/superpowers/plans/2026-05-02-operations-hardening.md`: operations hardening implementation plan

Keep `README.md` and `project.md` updated after meaningful setup changes.

## Contributing

This skeleton should stay product-neutral. Add product-specific behavior in new tables, routes, and modules instead of baking business assumptions into the foundation.

Good contributions usually improve:

- reusable setup clarity
- auth or billing safety
- deployment reliability
- test coverage for shared helpers
- docs that help the next project start faster

## Latest Operations Hardening

- Added `/api/health` readiness endpoint with no-secret output and incomplete-env `503` behavior.
- Added baseline security headers in `next.config.ts`.
- Added Node 24 runtime pinning through `.nvmrc` and `package.json` engines.
- Added unit coverage for the health route and header config.
- Expanded Playwright smoke tests to cover `/api/health` and selected response headers.

## License

MIT
