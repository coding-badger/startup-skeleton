# Startup Skeleton Design

## Goal

Create a reusable full-stack startup starter that can become many different products without replacing the foundation. The skeleton should include a working app shell, authentication, account management, billing entry points, database migrations, deployment conventions, and documentation for future humans and LLMs.

## Stack

- Cursor for day-to-day editing.
- Next.js App Router with TypeScript for the full-stack web app.
- Tailwind CSS for styling.
- Supabase for Auth, Postgres, migrations, and Row Level Security.
- Vercel for deployments and environment management.
- Polar for checkout, customer portal, webhook handling, and customer state reconciliation.

## Architecture

The project will use a `src/` Next.js App Router layout with route groups for public/authenticated areas. Supabase clients will be split by execution context: browser client, server client, and request proxy/session refresh helper. Server-side auth checks will live in reusable helper functions so future pages, route handlers, and server actions can guard access consistently.

Billing will map the Supabase user ID to Polar through `customerExternalId`. This keeps the billing layer product-neutral: a future app can sell subscriptions, one-time products, credits, license keys, or gated benefits without changing the identity bridge.

Database changes will live in `supabase/migrations`. The initial schema will create `profiles`, `billing_customers`, and `billing_events` with RLS enabled. The schema avoids product-specific domain tables.

## Reusable User Flows

- Visitor can view the home page and navigate to sign in or sign up.
- User can sign up with email/password through Supabase Auth.
- User can sign in and land in `/dashboard`.
- User can sign out.
- User can request password reset and set a new password.
- Authenticated user can view `/account`.
- Authenticated user can start checkout through Polar.
- Authenticated user can open a Polar customer portal route when a Polar customer ID is available.
- Polar can send webhooks to `/api/webhooks/polar`.

## Error Handling

- Missing environment variables should fail clearly in server code and show setup guidance in documentation.
- Auth forms should return field-level or form-level messages without leaking sensitive details.
- Protected pages should redirect unauthenticated users to `/login`.
- Billing routes should require authentication before redirecting to Polar.
- Webhook route should verify signatures through Polar's official helper and store a minimal event record through a server-only Supabase client when configured.

## Testing

Custom reusable helpers should have tests. The first test layer will cover environment parsing, URL construction, auth redirects, and billing customer-state helpers. Full integration with Supabase and Polar requires real credentials, so docs will include manual verification steps for those flows.

## Documentation Contract

`README.md` is the GitHub-facing overview and setup guide. `project.md` is the future-collaborator memory file with architecture, conventions, setup status, decisions, and an edit log. These files should be refreshed after setup edits and at completion.

## Source Notes

- Next.js App Router auth guidance: https://nextjs.org/docs/app/guides/authentication
- Next.js environment variables: https://nextjs.org/docs/app/guides/environment-variables
- Supabase SSR Auth: https://supabase.com/docs/guides/auth/server-side/nextjs
- Supabase RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase user data triggers: https://supabase.com/docs/guides/auth/managing-user-data
- Polar Next.js adapter: https://polar.sh/docs/integrate/sdk/adapters/nextjs
- Polar Customer State: https://polar.sh/docs/integrate/customer-state
- Vercel environments: https://vercel.com/docs/deployments/environments
