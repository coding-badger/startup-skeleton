import { Webhooks } from "@polar-sh/nextjs";
import { type NextRequest } from "next/server";
import { persistPolarWebhookPayload } from "@/lib/billing/polar";
import { readServerEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const env = readServerEnv();

  return Webhooks({
    webhookSecret: env.polarWebhookSecret,
    onPayload: persistPolarWebhookPayload,
  })(request);
}
