import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8">
      <header className="flex items-center justify-between border-b border-[var(--line)] pb-5">
        <span className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">
          Startup Skeleton
        </span>
        <nav className="flex items-center gap-3 text-sm font-medium">
          <Link href="/login" className="rounded-md px-3 py-2 hover:bg-white">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-md bg-[var(--brand)] px-3 py-2 text-white hover:bg-[var(--brand-strong)]"
          >
            Sign up
          </Link>
        </nav>
      </header>

      <section className="grid flex-1 items-center gap-10 py-16 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
            Build the product after the foundation is already right
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight">
            A full-stack starter for whatever the startup becomes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Next.js, Tailwind, Supabase, Vercel, and Polar wired into a reusable
            app shell with auth, account pages, billing routes, migrations, and
            working documentation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-md bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-strong)]"
            >
              Open dashboard
            </Link>
            <a
              href="https://github.com"
              className="rounded-md border border-[var(--line)] bg-white px-4 py-3 text-sm font-semibold hover:border-[var(--brand)]"
            >
              GitHub ready
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
          <dl className="grid gap-4 text-sm">
            {[
              ["Frontend", "Next.js App Router + Tailwind"],
              ["Database", "Supabase Auth, Postgres, migrations, RLS"],
              ["Deployment", "Vercel previews and production envs"],
              ["Money", "Polar checkout, portal, webhooks"],
            ].map(([term, detail]) => (
              <div key={term} className="border-b border-[var(--line)] pb-4 last:border-0 last:pb-0">
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-1 text-[var(--muted)]">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
