import { signUp } from "@/app/auth/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { OAuthButton } from "@/components/auth/oauth-button";
import { SubmitButton } from "@/components/auth/submit-button";

type SignupPageProps = {
  searchParams?: Promise<{
    message?: string;
  }>;
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;

  return (
    <AuthCard
      title="Create account"
      description="Start with a reusable account, database, and billing foundation."
      message={params?.message}
      footerText="Already have an account?"
      footerHref="/login"
      footerLinkText="Sign in"
    >
      <OAuthButton />
      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
        <span className="h-px flex-1 bg-[var(--line)]" />
        Or use email
        <span className="h-px flex-1 bg-[var(--line)]" />
      </div>
      <form action={signUp} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Full name
          <input
            name="full_name"
            type="text"
            autoComplete="name"
            className="rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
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
            autoComplete="new-password"
            required
            minLength={8}
            className="rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
        <SubmitButton pendingText="Creating account">Create account</SubmitButton>
      </form>
    </AuthCard>
  );
}
