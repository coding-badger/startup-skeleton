import { requestPasswordReset } from "@/app/auth/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";

type ForgotPasswordPageProps = {
  searchParams?: Promise<{
    message?: string;
  }>;
};

export default async function ForgotPasswordPage({ searchParams }: ForgotPasswordPageProps) {
  const params = await searchParams;

  return (
    <AuthCard
      title="Reset password"
      description="Send a password reset link to your email."
      message={params?.message}
      footerText="Remembered it?"
      footerHref="/login"
      footerLinkText="Sign in"
    >
      <form action={requestPasswordReset} className="grid gap-4">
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
        <SubmitButton pendingText="Sending link">Send reset link</SubmitButton>
      </form>
    </AuthCard>
  );
}
