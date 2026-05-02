import { CustomerPortal } from "@polar-sh/nextjs";
import { type NextRequest } from "next/server";
import { readServerEnv } from "@/lib/env";
import { absoluteUrl } from "@/lib/url";
import { requireUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const user = await requireUser();
  const env = readServerEnv();

  return CustomerPortal({
    accessToken: env.polarAccessToken,
    server: env.polarServer,
    returnUrl: absoluteUrl(env.appUrl, "/account"),
    getExternalCustomerId: async () => user.id,
  })(request);
}
