import Link from "next/link";
import type { Route } from "next";

type AuthCardProps = {
  title: string;
  description: string;
  message?: string;
  footerText: string;
  footerHref: Route;
  footerLinkText: string;
  children: React.ReactNode;
};

export function AuthCard({
  title,
  description,
  message,
  footerText,
  footerHref,
  footerLinkText,
  children,
}: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-lg border border-[var(--line)] bg-white p-6 shadow-sm">
        <div>
          <Link href="/" className="text-sm font-semibold text-[var(--brand)]">
            Startup Skeleton
          </Link>
          <h1 className="mt-6 text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
        </div>

        {message ? (
          <p className="mt-5 rounded-md border border-[var(--line)] bg-slate-50 px-3 py-2 text-sm text-[var(--foreground)]">
            {message}
          </p>
        ) : null}

        <div className="mt-6">{children}</div>

        <p className="mt-6 text-sm text-[var(--muted)]">
          {footerText}{" "}
          <Link href={footerHref} className="font-semibold text-[var(--brand)]">
            {footerLinkText}
          </Link>
        </p>
      </section>
    </main>
  );
}
