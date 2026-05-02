import { type NextRequest, NextResponse } from "next/server";
import { authCallbackUrl, sanitizeAuthNextPath } from "@/lib/auth/redirect";
import { readPublicEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const env = readPublicEnv();
  const nextPath = sanitizeAuthNextPath(request.nextUrl.searchParams.get("next"));
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: authCallbackUrl(env.appUrl, nextPath),
    },
  });

  if (error || !data.url) {
    const message = encodeURIComponent(error?.message ?? "Google sign-in could not be started.");
    return NextResponse.redirect(new URL(`/login?message=${message}`, request.url));
  }

  return NextResponse.redirect(data.url);
}
