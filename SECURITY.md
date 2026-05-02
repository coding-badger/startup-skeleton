# Security Policy

## Reporting Vulnerabilities

Do not open a public issue for a suspected vulnerability. Report privately to the repository owner or maintainer.

Include:

- Affected route, command, dependency, or configuration.
- Reproduction steps.
- Expected impact.
- Suggested mitigation if known.

## Security Notes For This Skeleton

- Do not commit `.env.local` or real secrets.
- Store Google OAuth client secrets in Supabase Auth provider settings.
- Store Polar tokens and webhook secrets in local/Vercel environment variables.
- Keep Supabase RLS enabled for user-owned tables.
- Treat route handlers and server actions as public boundaries.
- Review `npm audit --audit-level=moderate` output before releases. The current known PostCSS advisory comes through Next.js, and npm's automatic fix path is a breaking downgrade.
