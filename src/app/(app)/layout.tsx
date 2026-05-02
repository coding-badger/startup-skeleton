import { AppNav } from "@/components/shell/app-nav";
import { requireUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <AppNav email={user.email} />
      {children}
    </div>
  );
}
