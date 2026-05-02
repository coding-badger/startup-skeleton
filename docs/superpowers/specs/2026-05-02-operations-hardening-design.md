# Operations Hardening Design

## Goal

Add deploy-readiness and runtime-safety defaults that make the skeleton easier to operate in local, preview, and production environments.

## Scope

This pass adds:

- `/api/health`, a no-secret readiness endpoint for deployment checks and monitors.
- Baseline browser security headers through `next.config.ts`.
- Node runtime pinning with `package.json` engines and `.nvmrc`.
- Unit and Playwright coverage so these operations defaults do not drift.

## Architecture

The health route uses the existing environment parsing boundary in `src/lib/env.ts`. It reports status, service name, timestamp, safe public configuration, Polar server mode, and whether a billing product ID is configured. It returns `503` and missing environment keys when required runtime values are absent.

Security headers are defined in `next.config.ts` with Next.js' `headers()` API and apply to all routes. The header set is intentionally conservative and avoids a strict Content Security Policy for now because this starter does not yet know its future asset, analytics, or embed needs.

Runtime pinning standardizes the project on Node 24, matching CI and current LTS status.

## Testing

- `src/app/api/health/route.test.ts` covers healthy and incomplete environment responses.
- `next.config.test.ts` covers the configured security headers.
- `scripts/quality-foundation.test.mjs` covers runtime pinning.
- `e2e/smoke.spec.ts` covers `/api/health` and response headers through the running Next.js server.

## Non-Goals

- No external uptime monitor integration.
- No CSP until the product's script, image, analytics, and embed needs are known.
- No database connectivity probe in `/api/health`; that would require live Supabase credentials and could make public health checks slower or leak operational detail.
