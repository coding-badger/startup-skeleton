import Link from "next/link";
import { signIn } from "@/app/auth/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { OAuthButton } from "@/components/auth/oauth-button";
import { SubmitButton } from "@/components/auth/submit-button";

type LoginPageProps = {
  searchParams?: Promise<{
    message?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <AuthCard
      title="Sign in"
      description="Access your startup workspace."
      message={params?.message}
      footerText="Need an account?"
      footerHref="/signup"
      footerLinkText="Sign up"
    >
      <OAuthButton />
      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        <span className="h-px flex-1 bg-[var(--line)]" />
        Or use email
        <span className="h-px flex-1 bg-[var(--line)]" />
      </div>
      <form action={signIn} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-sm font-semibold text-[var(--brand)]">
            Forgot password?
          </Link>
        </div>
        <SubmitButton pendingText="Signing in">Sign in</SubmitButton>
      </form>
    </AuthCard>
  );
}
