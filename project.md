# Startup Skeleton Project Memory

## Purpose

This repository is a reusable startup skeleton. It should help a founder or engineering team start a full-stack product quickly without knowing the product idea yet.

The skeleton should stay product-neutral. Add domain-specific product behavior in new tables, routes, and modules rather than baking assumptions into the foundation.

## Approved Stack

- Cursor: IDE and human editing environment.
- Next.js + Tailwind: frontend and full-stack app framework.
- Supabase: database, Auth, migrations, and RLS.
- Vercel: deployment and environment variables.
- Polar: money handling, checkout, customer portal, webhooks, and customer state.

## Current Architecture

The app uses Next.js App Router with TypeScript and a `src/` directory.

Core route areas:

- `/`: public landing page.
- `/login`, `/signup`, `/forgot-password`, `/reset-password`: Supabase Auth entry points.
- `/auth/google`: starts Supabase Google OAuth and redirects to Google's consent screen.
- `/auth/callback`: Supabase code exchange callback.
- `/dashboard`, `/account`: protected app routes.
- `/checkout`: authenticated Polar checkout.
- `/portal`: authenticated Polar customer portal.
- `/api/webhooks/polar`: Polar webhook receiver.
- `/api/health`: no-secret deployment readiness endpoint.

Core modules:

- `src/lib/env.ts`: strict public/server environment parsing.
- `src/lib/url.ts`: base URL normalization and absolute URL joining.
- `src/lib/auth/redirect.ts`: safe auth callback URL and relative next-path helpers.
- `src/lib/supabase/client.ts`: browser Supabase client.
- `src/lib/supabase/server.ts`: request-scoped server Supabase client.
- `src/lib/supabase/proxy.ts`: SSR session refresh helper.
- `src/lib/supabase/admin.ts`: server-only admin Supabase client.
- `src/lib/auth/session.ts`: current-user and protected-route helpers.
- `src/lib/billing/customer-state.ts`: entitlement helpers for Polar customer state.
- `src/lib/billing/polar.ts`: Polar client, checkout, and webhook persistence helpers.
- `src/app/api/health/route.ts`: runtime readiness route that returns `200` for complete config and `503` with missing env keys for incomplete config.
- `src/types/database.ts`: hand-written starter Supabase database type.
- `src/components/auth/oauth-button.tsx`: shared Google OAuth button for login/signup.
- `scripts/check-auth-setup.mjs`: CLI helper behind `npm run auth:check`; validates auth env values and prints Google/Supabase OAuth setup URLs.
- `scripts/quality-foundation.test.mjs`: Vitest guardrail for reusable quality scripts, CI, and Playwright smoke-test scaffolding.
- `playwright.config.ts`: Playwright smoke-test configuration using the Next.js dev server.
- `e2e/smoke.spec.ts`: browser smoke tests for `/`, `/login`, `/signup`, and anonymous `/dashboard` redirects.
- `.github/workflows/ci.yml`: GitHub Actions workflow for install, lint, unit tests, build, and smoke tests.
- `.github/dependabot.yml`: weekly npm and GitHub Actions version update configuration.
- `.github/pull_request_template.md`: PR summary and verification checklist.
- `.github/ISSUE_TEMPLATE/*`: bug and feature request forms plus contact links.
- `.cursor/rules/startup-skeleton.mdc`: Cursor project rules for this skeleton.
- `AGENTS.md`: future agent operating guide.
- `LLM_HANDOFF.md`: fast orientation prompt for another LLM adapting this skeleton into a product.
- `CONTRIBUTING.md`: human contributor workflow.
- `SECURITY.md`: vulnerability reporting and security notes.
- `.nvmrc`: pins local Node usage to Node 24.
- `next.config.ts`: typed routes, Turbopack root, and baseline security headers.

## Database

Initial migration:

- `supabase/migrations/20260502000000_startup_foundation.sql`

Tables:

- `profiles`: one row per Supabase Auth user.
- `billing_customers`: one row per user/customer external ID.
- `billing_events`: minimal webhook event ledger.

RLS:

- Users can select and update their own profile.
- Users can select their own billing customer row.
- Billing writes are service-role/admin only.

Supabase Auth user IDs are used as Polar `externalCustomerId`. This keeps billing reconciliation generic across future product ideas.

Type generation:

- `npm run db:types` regenerates `src/types/database.ts` from a running local Supabase stack.
- `npm run db:types:linked` regenerates `src/types/database.ts` from a linked hosted Supabase project.
- Keep generated database types in the imported `src/types/database.ts` file so app code does not drift onto stale hand-written types.

## Environment Variables

Defined in `.env.example`:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `POLAR_ACCESS_TOKEN`
- `POLAR_WEBHOOK_SECRET`
- `POLAR_SERVER`
- `POLAR_DEFAULT_PRODUCT_ID`
- `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID`
- `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET`

Keep secrets out of git. Use Vercel project environment variables for Preview and Production app runtime values. The Google OAuth client secret is not needed by the Next.js app or normal Vercel runtime; hosted Supabase should store it in Authentication -> Providers -> Google. Local Supabase CLI development can load it from the shell for `supabase/config.toml`'s `env(...)` references.

## Operations

- Runtime is pinned to Node 24 with `.nvmrc` and `package.json` engines. CI also uses Node 24.
- `/api/health` exposes only non-secret readiness data: status, service, timestamp, app URL, Supabase URL, Polar server mode, and whether a billing product ID is configured.
- `/api/health` returns `503` and missing environment keys when required runtime environment variables are absent.
- Baseline browser security headers are configured in `next.config.ts`: HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- No strict Content Security Policy is configured yet because the eventual product's analytics, images, embeds, and external script needs are unknown.

## Conventions For Future Agents

- Update `README.md` and `project.md` after meaningful setup edits and at completion.
- Keep foundational code product-neutral.
- Use Supabase SSR through `@supabase/ssr`; do not reintroduce deprecated auth helpers.
- Create Supabase clients inside request/client functions, not module-level user-specific singletons.
- Protect server actions and route handlers as public API boundaries.
- Use RLS for user-owned data.
- Keep Polar mapped through Supabase user ID as external customer ID unless there is a deliberate migration plan.
- Do not commit real `.env.local` values.
- Keep tests focused on reusable behavior.
- Run `npm run auth:check` after changing app URL, Supabase URL, or Google OAuth environment values.
- Prefer `npm run test:run` for one-shot Vitest verification and `npm run verify` for lint, unit tests, and build.
- Run `npm run test:e2e` after changing public/auth shell behavior.
- Keep Playwright specs under `e2e/**`; Vitest excludes that directory so the two test runners do not collect each other's files.
- Keep `/api/health` free of secrets and heavyweight external probes.
- Preserve the baseline security headers unless a future product-specific integration requires a documented exception.

## Verification

Last verified on 2026-05-02:

- `npm run verify`: passed lint, 8 Vitest files / 24 tests, and production build.
- `npm run test:run`: passed 8 test files and 24 tests.
- `npm test -- --run src/app/api/health/route.test.ts`: passed 1 test file and 2 tests.
- `npm test -- --run next.config.test.ts`: passed 1 test file and 1 test.
- `npm test -- --run src/lib/auth/redirect.test.ts`: passed 1 test file and 3 tests after adding safe OAuth redirect helpers.
- `npm test -- --run scripts/check-auth-setup.test.mjs`: passed 1 test file and 3 tests after adding auth setup validation.
- `npm test -- --run scripts/quality-foundation.test.mjs`: passed 1 test file and 4 tests after adding quality and collaboration foundation guardrails.
- `npm run test:e2e`: passed 4 Chromium smoke tests.
- `npm run auth:check`: passed with placeholder local auth env values and printed the expected local Google/Supabase setup URLs.
- `npm run lint`: passed.
- `npm run build`: passed with placeholder env values:
  - `NEXT_PUBLIC_APP_URL=http://localhost:3000`
  - `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_test`
  - `SUPABASE_SECRET_KEY=sb_secret_test`
  - `POLAR_ACCESS_TOKEN=polar_test`
  - `POLAR_WEBHOOK_SECRET=whsec_test`
  - `POLAR_SERVER=sandbox`
  - `POLAR_DEFAULT_PRODUCT_ID=product_test`
- Local dev server returned HTTP 200 at `http://127.0.0.1:3000/login`.
- `npm audit --audit-level=moderate`: reports 2 moderate findings from `postcss <8.5.10` through `next@16.2.4`. npm only offers a breaking `--force` fix that would install `next@9.3.3`, so no automatic audit fix was applied.

Latest Google OAuth verification:

- `npm test -- --run`: passed 5 test files and 17 tests.
- `npm test -- --run scripts/check-auth-setup.test.mjs`: passed 1 test file and 3 tests.
- `npm run auth:check`: passed with placeholder local auth env values and printed the expected local setup URLs.
- `npm run lint`: passed.
- `npm run build`: passed with placeholder env values and included `/auth/google`.
- Running dev server returned HTTP 200 for `http://127.0.0.1:3000/login`.

Latest quality foundation verification:

- `npm test -- --run scripts/quality-foundation.test.mjs`: passed 1 test file and 4 tests.
- `npm run verify`: passed lint, 8 Vitest files / 24 tests, and production build.
- `npm run test:run`: passed 8 test files and 24 tests after excluding `e2e/**` from Vitest.
- `npm run lint`: passed.
- `npm run build`: passed with placeholder env values.
- `npm run test:e2e`: passed 4 Chromium smoke tests.
- `npm audit --audit-level=moderate`: still reports the known PostCSS/Next advisory; npm only offers a breaking downgrade.

Latest operations hardening verification:

- `npm test -- --run src/app/api/health/route.test.ts`: passed 1 test file and 2 tests.
- `npm test -- --run next.config.test.ts`: passed 1 test file and 1 test.
- `npm test -- --run scripts/quality-foundation.test.mjs`: passed 1 test file and 4 tests after adding runtime pin checks.
- `npm run verify`: passed lint, 8 Vitest files / 24 tests, and production build.
- `npm run auth:check`: passed with placeholder local auth env values.
- `npm run test:e2e`: passed 4 Chromium smoke tests including `/api/health` and security headers.
- `npm audit --audit-level=moderate`: still reports the known PostCSS/Next advisory; npm only offers a breaking downgrade.

## Known Notes

- This folder is not currently initialized as a git repository.
- Real Supabase and Polar flows require live credentials and a migrated Supabase database.
- Google OAuth requires enabling the Google provider in Supabase and configuring Google Cloud OAuth origins/redirect URIs. The Google client secret belongs in Supabase, not in the Next.js app.
- `supabase/config.toml` configures local Google Auth via `env(SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID)` and `env(SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET)`, so the Supabase CLI process needs those variables in its environment when starting local Supabase.
- For local Supabase, install Docker and use the Supabase CLI workflow from the README.
- For local Polar webhooks, use Polar's local listening/tunneling workflow and forward to `/api/webhooks/polar`.
- `eslint.config.mjs` imports `eslint-config-next` flat config arrays directly. Do not wrap `eslint-config-next@16` with `FlatCompat`.
- HSTS is configured globally. Browsers ignore it over plain HTTP local development, but production should use HTTPS as expected on Vercel.

## Edit Log

### 2026-05-02

- Created approved design spec in `docs/superpowers/specs/2026-05-02-startup-skeleton-design.md`.
- Created implementation plan in `docs/superpowers/plans/2026-05-02-startup-skeleton.md`.
- Created initial Next.js App Router scaffold manually because the workspace already contained docs.
- Installed runtime dependencies: `next`, `react`, `react-dom`, `@supabase/supabase-js`, `@supabase/ssr`, `@polar-sh/nextjs`, `@polar-sh/sdk`, `zod`, and `lucide-react`.
- Installed development dependencies: `typescript`, `eslint`, `eslint-config-next`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, and `jsdom`.
- Added project scripts for Next.js dev/build/start, ESLint, and Vitest.
- Added Next.js, TypeScript, ESLint, Tailwind/PostCSS, and Vitest configuration files.
- Added tests for `src/lib/env.ts`, `src/lib/url.ts`, and `src/lib/billing/customer-state.ts`.
- Verified red TDD state, then implemented helpers and verified green tests.
- Added Supabase browser, server, proxy, and admin clients.
- Added root `proxy.ts` for Supabase SSR session refresh.
- Added initial Supabase migration with profile, billing customer, and billing event tables.
- Added auth server actions and auth pages.
- Added protected app layout, dashboard page, account page, and app navigation.
- Added Polar checkout, portal, webhook route, and billing helper module.
- Fixed ESLint config root cause by using direct Next flat-config imports.
- Fixed typed-route and Supabase generated-type build issues.
- Completed verification with tests, lint, build, and audit.
- Started the local dev server and verified the home page returns HTTP 200.
- Added `src/lib/auth/redirect.test.ts` and `src/lib/auth/redirect.ts` for safe OAuth callback URL construction and relative next-path handling.
- Added `/auth/google` to start Supabase Google OAuth using `signInWithOAuth`.
- Updated `/auth/callback` to sanitize `next` paths before redirecting.
- Updated email sign-up and password reset actions to share the auth callback URL helper.
- Added shared Google OAuth button and placed it on login and signup pages.
- Replaced an unavailable lucide `Chrome` icon with the available `LogIn` icon after build verification caught the missing export.
- Verified Google OAuth code path changes with tests, lint, build, and a local `/login` HTTP 200 check.
- Ran `npx supabase init --yes` to create `supabase/config.toml`.
- Configured local Supabase Auth site URL and redirect URLs for this Next.js app.
- Enabled local Supabase Google provider settings in `supabase/config.toml`, reading Google OAuth client ID and secret from env.
- Added Google OAuth env placeholders to `.env.example`.
- Added `scripts/check-auth-setup.test.mjs` and verified the failing test before adding the auth setup checker.
- Added `scripts/check-auth-setup.mjs` and `npm run auth:check` to validate auth env variables and print the Google Cloud/Supabase URLs for the current environment.
- Fixed the auth checker CLI entry guard to use `pathToFileURL`, after direct command verification showed imported tests passed but the Windows CLI entrypoint printed no output.
- Added quality foundation design and plan docs.
- Added `scripts/quality-foundation.test.mjs`, first verified it failed because scripts, CI, and Playwright files were missing, then implemented the missing pieces.
- Installed `@playwright/test` and `supabase` as development dependencies.
- Added `test:run`, `test:e2e`, `verify`, `db:types`, and `db:types:linked` package scripts.
- Added GitHub Actions CI at `.github/workflows/ci.yml`.
- Added Playwright config and smoke tests for public/auth route behavior.
- Reworked `README.md` into a polished GitHub-facing guide with centered project identity, badges, quick links, feature table, setup flows, deployment notes, scripts, CI, verification, and contribution guidance.
- Excluded `e2e/**` from Vitest after verification showed Vitest was collecting Playwright specs.
- Added Dependabot weekly update config for npm and GitHub Actions.
- Added GitHub pull request template and bug/feature issue forms.
- Added `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, and Cursor rules to guide future humans and coding agents.
- Expanded `scripts/quality-foundation.test.mjs` to cover collaboration and maintenance defaults.
- Added operations hardening design and plan docs.
- Added `/api/health` readiness route with no-secret healthy output and incomplete-env `503` responses.
- Exported environment key helpers from `src/lib/env.ts` for readiness checks.
- Added baseline security headers through `next.config.ts` and covered them with `next.config.test.ts`.
- Added Node 24 runtime pinning with `.nvmrc` and `package.json` engines.
- Expanded Playwright smoke tests to cover `/api/health` and selected response headers.
- Added `LLM_HANDOFF.md` with a concise read order, conventions, useful commands, known limitation, and fast adaptation strategy for another LLM.
- Added Playwright local output folders to `.gitignore` before publishing the skeleton to GitHub.
- Added `.gitattributes` to normalize text files to LF in the GitHub repository.
