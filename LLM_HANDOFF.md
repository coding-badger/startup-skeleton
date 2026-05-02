# LLM Handoff

You are working with a reusable full-stack startup skeleton. Read these files first, in this order:

1. `README.md`  
   Public setup guide. Explains stack, env vars, Supabase, Google OAuth, Polar, Vercel, scripts, CI, and operations.

2. `project.md`  
   Durable project memory. Explains architecture, important files, conventions, verification history, known notes, and edit log.

3. `AGENTS.md`  
   Short operating guide for coding agents. Follow its verification and documentation rules unless the user overrides them.

4. `.env.example`  
   Shows all required runtime variables.

5. `src/lib/env.ts`  
   Environment parsing boundary.

6. `src/lib/supabase/*`  
   Supabase browser/server/admin clients.

7. `src/app/auth/*` and `src/app/(auth)/*`  
   Auth actions, callback handling, login/signup/reset pages, Google OAuth.

8. `src/lib/billing/*`, `src/app/checkout/route.ts`, `src/app/portal/route.ts`, `src/app/api/webhooks/polar/route.ts`  
   Polar billing integration.

9. `supabase/migrations/*` and `src/types/database.ts`  
   Database foundation and types.

10. `e2e/smoke.spec.ts` and existing `*.test.ts` files  
    Testing expectations and examples.

## Project Purpose

This repo is product-neutral plumbing for a startup: Next.js + Tailwind frontend, Supabase auth/database, Vercel deployment, Polar billing, CI, tests, health endpoint, and docs. It is meant to be adapted into many different startup ideas.

## Important Conventions

- Keep foundation code product-neutral unless intentionally turning this into a specific product.
- Put product-specific behavior in new routes, modules, migrations, and docs.
- Update both `README.md` and `project.md` after meaningful setup, architecture, workflow, auth, billing, database, or deployment changes.
- Do not commit real secrets or `.env.local`.
- Use Supabase SSR helpers from `src/lib/supabase`.
- Keep Supabase user ID mapped to Polar `externalCustomerId` unless deliberately changing billing architecture.
- Run verification before claiming completion.

## Useful Commands

- `npm run dev` starts the app.
- `npm run verify` runs lint, Vitest, and production build.
- `npm run test:e2e` runs Playwright smoke tests.
- `npm run auth:check` validates auth env values and prints Google/Supabase OAuth setup URLs.
- `npm run db:types` regenerates Supabase types from local Supabase.
- `npm run db:types:linked` regenerates Supabase types from linked hosted Supabase.

## Current Known Limitation

`npm audit --audit-level=moderate` reports a PostCSS advisory through Next.js. npm only offers a breaking downgrade to `next@9.3.3`, so it has been documented rather than automatically applied.

## Fast Adaptation Strategy

1. Decide the product idea.
2. Add product-specific DB tables in a new Supabase migration.
3. Regenerate database types.
4. Add product routes/components under `src/app` and reusable logic under `src/lib` or a new feature folder.
5. Wire access/entitlements through existing Supabase user + Polar customer state.
6. Add focused Vitest tests and Playwright smoke coverage.
7. Update `README.md` and `project.md`.
8. Run `npm run verify` and `npm run test:e2e`.
