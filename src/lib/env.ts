import { normalizeBaseUrl } from "./url";

type EnvInput = Record<string, string | undefined>;

export type PublicEnv = {
  appUrl: string;
  supabaseUrl: string;
  supabasePublishableKey: string;
};

export type ServerEnv = PublicEnv & {
  supabaseSecretKey: string;
  polarAccessToken: string;
  polarWebhookSecret: string;
  polarServer: "sandbox" | "production";
  polarDefaultProductId?: string;
};

export const publicEnvKeys = [
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
] as const;

export const serverEnvKeys = [
  "SUPABASE_SECRET_KEY",
  "POLAR_ACCESS_TOKEN",
  "POLAR_WEBHOOK_SECRET",
] as const;

export const requiredServerEnvKeys = [...publicEnvKeys, ...serverEnvKeys] as const;

export function missingEnvKeys(env: EnvInput, keys: readonly string[] = requiredServerEnvKeys) {
  return keys.filter((key) => !env[key]?.trim());
}

function getRequired(env: EnvInput, keys: readonly string[]) {
  const missing = missingEnvKeys(env, keys);

  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }
}

export function readPublicEnv(env: EnvInput = process.env): PublicEnv {
  getRequired(env, publicEnvKeys);

  return {
    appUrl: normalizeBaseUrl(env.NEXT_PUBLIC_APP_URL!),
    supabaseUrl: normalizeBaseUrl(env.NEXT_PUBLIC_SUPABASE_URL!),
    supabasePublishableKey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  };
}

export function readServerEnv(env: EnvInput = process.env): ServerEnv {
  getRequired(env, requiredServerEnvKeys);

  const polarServer = env.POLAR_SERVER === "production" ? "production" : "sandbox";

  return {
    ...readPublicEnv(env),
    supabaseSecretKey: env.SUPABASE_SECRET_KEY!,
    polarAccessToken: env.POLAR_ACCESS_TOKEN!,
    polarWebhookSecret: env.POLAR_WEBHOOK_SECRET!,
    polarServer,
    polarDefaultProductId: env.POLAR_DEFAULT_PRODUCT_ID?.trim() || undefined,
  };
}
