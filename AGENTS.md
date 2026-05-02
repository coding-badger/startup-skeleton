# Agent Guide

This repository is a product-neutral startup skeleton. Preserve that neutrality unless the user explicitly asks for a product-specific layer.

## Required Habits

- Update README.md and project.md after meaningful setup, architecture, workflow, or behavior changes.
- Prefer existing patterns in `src/lib`, `src/app`, `scripts`, and `supabase`.
- Keep secrets out of git. Do not add real `.env.local` values.
- Keep Supabase user IDs mapped to Polar `externalCustomerId` unless there is a deliberate migration plan.
- Use `@supabase/ssr` clients from `src/lib/supabase`; do not reintroduce deprecated auth helper packages.
- Keep Playwright specs under `e2e/**` so Vitest and Playwright stay separate.

## Verification

Run focused checks while editing, then run the broad checks before completion:

```bash
npm run verify
npm run test:e2e
npm run auth:check
```

Use `npm run db:types` after local Supabase schema changes and `npm run db:types:linked` after linked hosted schema changes.

## Core Files

- `README.md`: GitHub-facing setup guide.
- `project.md`: durable project memory for humans and agents.
- `src/lib/env.ts`: environment parsing.
- `src/lib/auth/redirect.ts`: safe auth callback URL helpers.
- `src/lib/supabase/*`: Supabase clients.
- `src/lib/billing/*`: Polar helpers.
- `supabase/migrations/*`: database schema.
- `.github/workflows/ci.yml`: CI quality gate.
