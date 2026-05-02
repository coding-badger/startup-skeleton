import Link from "next/link";
import { CreditCard, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { signOut } from "@/app/auth/actions";

type AppNavProps = {
  email?: string | null;
};

export function AppNav({ email }: AppNavProps) {
  return (
    <header className="border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/dashboard" className="font-semibold text-[var(--brand)]">
          Startup Skeleton
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 hover:bg-slate-50"
          >
            <LayoutDashboard aria-hidden="true" size={16} />
            Dashboard
          </Link>
          <Link
            href="/account"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 hover:bg-slate-50"
          >
            <UserRound aria-hidden="true" size={16} />
            Account
          </Link>
          <Link
            href="/checkout"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 hover:bg-slate-50"
          >
            <CreditCard aria-hidden="true" size={16} />
            Checkout
          </Link>
        </nav>
        <form action={signOut} className="flex items-center gap-3">
          <span className="hidden max-w-48 truncate text-sm text-[var(--muted)] md:inline">
            {email}
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-2 text-sm font-semibold hover:border-[var(--brand)]"
          >
            <LogOut aria-hidden="true" size={16} />
            Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
