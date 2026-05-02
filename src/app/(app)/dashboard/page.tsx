import Link from "next/link";
import { CreditCard, Database, Rocket, ShieldCheck } from "lucide-react";
import { requireUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();

  const items = [
    {
      title: "Auth",
      detail: "Supabase SSR sessions and protected routes are wired.",
      icon: ShieldCheck,
    },
    {
      title: "Database",
      detail: "Starter migrations create profiles and billing tables with RLS.",
      icon: Database,
    },
    {
      title: "Billing",
      detail: "Polar checkout, portal, and webhooks are ready to configure.",
      icon: CreditCard,
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <section className="flex flex-col gap-3 border-b border-[var(--line)] pb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
          Dashboard
        </p>
        <h1 className="text-4xl font-bold">Welcome{user.email ? `, ${user.email}` : ""}</h1>
        <p className="max-w-2xl text-[var(--muted)]">
          This is the reusable protected workspace. Replace these starter panels with the product
          once the startup idea becomes concrete.
        </p>
      </section>

      <section className="grid gap-4 py-8 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-lg border border-[var(--line)] bg-white p-5">
            <item.icon aria-hidden="true" className="text-[var(--brand)]" size={22} />
            <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-lg border border-[var(--line)] bg-white p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Ready for a product layer</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Add product-specific tables, pages, and entitlements on top of this foundation.
            </p>
          </div>
          <Link
            href="/account"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-strong)]"
          >
            <Rocket aria-hidden="true" size={16} />
            Open account
          </Link>
        </div>
      </section>
    </main>
  );
}
