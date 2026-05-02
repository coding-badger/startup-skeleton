import { Polar } from "@polar-sh/sdk";
import { absoluteUrl } from "@/lib/url";
import { readServerEnv, type ServerEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/types/database";

type BillingUser = {
  id: string;
  email?: string | null;
  user_metadata?: {
    full_name?: unknown;
  };
};

type WebhookPayloadLike = {
  id?: unknown;
  type?: unknown;
  data?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fullNameFor(user: BillingUser) {
  const fullName = user.user_metadata?.full_name;
  return typeof fullName === "string" && fullName.trim() ? fullName.trim() : undefined;
}

export function createPolarClient(env: ServerEnv = readServerEnv()) {
  return new Polar({
    accessToken: env.polarAccessToken,
    server: env.polarServer,
  });
}

export function checkoutProducts(searchParams: URLSearchParams, env: ServerEnv = readServerEnv()) {
  const products = searchParams.getAll("products").filter(Boolean);

  if (products.length > 0) {
    return products;
  }

  return env.polarDefaultProductId ? [env.polarDefaultProductId] : [];
}

export async function createCheckoutForUser(user: BillingUser, products: string[]) {
  const env = readServerEnv();
  const polar = createPolarClient(env);
  const successUrl = new URL(absoluteUrl(env.appUrl, "/dashboard"));
  successUrl.searchParams.set("checkoutId", "{CHECKOUT_ID}");

  return polar.checkouts.create({
    products,
    externalCustomerId: user.id,
    customerEmail: user.email ?? undefined,
    customerName: fullNameFor(user),
    customerMetadata: {
      supabase_user_id: user.id,
    },
    metadata: {
      supabase_user_id: user.id,
    },
    successUrl: decodeURI(successUrl.toString()),
    returnUrl: absoluteUrl(env.appUrl, "/account"),
  });
}

export async function persistPolarWebhookPayload(payload: unknown) {
  const event = payload as WebhookPayloadLike;
  const eventType = typeof event.type === "string" ? event.type : "unknown";
  const eventId = typeof event.id === "string" ? event.id : null;
  const admin = createAdminClient();

  await admin.from("billing_events").insert({
    polar_event_id: eventId,
    event_type: eventType,
    payload: payload as Json,
  });

  if (eventType !== "customer.state_changed" || !isRecord(event.data)) {
    return;
  }

  const externalId = event.data.external_id;
  const customerId = event.data.id;

  if (typeof externalId !== "string") {
    return;
  }

  await admin.from("billing_customers").upsert(
    {
      user_id: externalId,
      polar_customer_id: typeof customerId === "string" ? customerId : null,
      polar_customer_external_id: externalId,
      customer_state: event.data as Json,
    },
    {
      onConflict: "polar_customer_external_id",
    },
  );
}
