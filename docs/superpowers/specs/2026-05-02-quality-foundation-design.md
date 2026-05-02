# Quality Foundation Design

## Goal

Add reusable quality infrastructure to the startup skeleton without introducing product-specific assumptions.

## Scope

This pass adds three generic safeguards:

- GitHub Actions CI for install, lint, unit tests, build, and smoke tests.
- Supabase type-generation scripts so the checked-in database types can be regenerated from local or linked Supabase projects.
- Playwright smoke tests for the public landing page, auth pages, Google OAuth link surface, and anonymous dashboard redirect.
- Repository collaboration defaults: Dependabot, PR template, issue forms, contributor guide, security policy, agent guide, and Cursor rules.

## Architecture

CI runs in a single GitHub Actions job with placeholder environment variables that match the documented local setup. Unit tests stay in Vitest. Browser-level smoke tests live in `e2e/` and use Playwright's web server support to run the existing Next.js dev server.

Supabase type generation updates `src/types/database.ts`, the file already imported by app code. This avoids a parallel generated file that future code might forget to use.

Repository guidance files live in standard discovery locations so GitHub, Cursor, humans, and future coding agents can pick them up without custom onboarding.

## Testing

The infrastructure is guarded by `scripts/quality-foundation.test.mjs`, which asserts that the expected scripts, CI workflow, Playwright config, and smoke test file exist. Runtime verification uses:

- `npm run test:run`
- `npm run lint`
- `npm run build`
- `npm run test:e2e`

Repository-default coverage is handled by `scripts/quality-foundation.test.mjs`, which checks the required `.github`, `.cursor`, and root guidance files exist and include key conventions.

## Non-Goals

- No domain tables beyond the existing startup foundation migration.
- No authenticated E2E flow until real Supabase credentials or a local seeded auth flow are configured.
- No automatic deployment from CI; Vercel remains responsible for deployment.
