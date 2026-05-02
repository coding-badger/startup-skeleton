# Contributing

Thanks for improving Startup Skeleton. The most important rule is to keep the foundation reusable: product-specific behavior should be added as a clear layer on top of the skeleton.

## Local Workflow

```bash
npm install
cp .env.example .env.local
npm run dev
```

Before opening a pull request:

```bash
npm run verify
npm run test:e2e
```

Run `npm run auth:check` after changing auth URLs, app URLs, or Supabase URLs.

## Database Changes

- Put schema changes in `supabase/migrations`.
- Keep RLS policies explicit.
- Regenerate database types with `npm run db:types` for local Supabase or `npm run db:types:linked` for a linked hosted project.
- Update `README.md` and `project.md` when database setup changes.

## Documentation

Update both documentation files for meaningful changes:

- `README.md` for public setup and usage.
- `project.md` for durable architecture notes, edit history, and future agent context.

## Pull Requests

Use the pull request template. Include verification output, note any audit warnings, and call out any external setup that cannot be completed from code alone.
