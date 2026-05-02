import { resetPassword } from "@/app/auth/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";

type ResetPasswordPageProps = {
  searchParams?: Promise<{
    message?: string;
  }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;

  return (
    <AuthCard
      title="Choose a new password"
      description="Set the password for your account."
      message={params?.message}
      footerText="Back to"
      footerHref="/login"
      footerLinkText="sign in"
    >
      <form action={resetPassword} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          New password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className="rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
        <SubmitButton pendingText="Updating password">Update password</SubmitButton>
      </form>
    </AuthCard>
  );
}
