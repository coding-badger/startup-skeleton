import Link from "next/link";
import { CreditCard, UserRound } from "lucide-react";
import { requireUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      <section className="border-b border-[var(--line)] pb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
          Account
        </p>
        <h1 className="mt-2 text-4xl font-bold">Manage your account</h1>
        <p className="mt-3 text-[var(--muted)]">
          Keep identity and billing access in one predictable place.
        </p>
      </section>

      <section className="grid gap-4 py-8 md:grid-cols-2">
        <article className="rounded-lg border border-[var(--line)] bg-white p-5">
          <UserRound aria-hidden="true" className="text-[var(--brand)]" size={22} />
          <h2 className="mt-4 text-lg font-semibold">Profile</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <div>
              <dt className="font-medium">Email</dt>
              <dd className="mt-1 text-[var(--muted)]">{user.email ?? "No email on file"}</dd>
            </div>
            <div>
              <dt className="font-medium">User ID</dt>
              <dd className="mt-1 break-all text-[var(--muted)]">{user.id}</dd>
            </div>
          </dl>
        </article>

        <article className="rounded-lg border border-[var(--line)] bg-white p-5">
          <CreditCard aria-hidden="true" className="text-[var(--brand)]" size={22} />
          <h2 className="mt-4 text-lg font-semibold">Billing</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Use checkout to create a Polar customer. Use portal after a Polar customer exists.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/checkout"
              className="rounded-md bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-strong)]"
            >
              Start checkout
            </Link>
            <Link
              href="/portal"
              className="rounded-md border border-[var(--line)] px-4 py-3 text-sm font-semibold hover:border-[var(--brand)]"
            >
              Open portal
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
