import type { Route } from "next";
import Link from "next/link";
import { LogIn } from "lucide-react";

type OAuthButtonProps = {
  children?: React.ReactNode;
  href?: Route;
};

export function OAuthButton({
  children = "Continue with Google",
  href = "/auth/google?next=/dashboard" as Route,
}: OAuthButtonProps) {
  return (
    <Link
      href={href}
      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--line)] bg-white px-4 py-3 text-sm font-semibold hover:border-[var(--brand)] hover:bg-slate-50"
    >
      <LogIn aria-hidden="true" size={16} />
      {children}
    </Link>
  );
}
