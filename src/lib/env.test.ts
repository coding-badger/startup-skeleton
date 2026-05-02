import { describe, expect, it } from "vitest";
import { readPublicEnv, readServerEnv } from "./env";

describe("readPublicEnv", () => {
  it("returns public Supabase and app URL values", () => {
    const env = readPublicEnv({
      NEXT_PUBLIC_APP_URL: "https://example.com",
      NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_123",
    });

    expect(env).toEqual({
      appUrl: "https://example.com",
      supabaseUrl: "https://project.supabase.co",
      supabasePublishableKey: "sb_publishable_123",
    });
  });

  it("throws a helpful error when a required public value is missing", () => {
    expect(() => readPublicEnv({})).toThrow(
      "Missing environment variables: NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    );
  });
});

describe("readServerEnv", () => {
  it("returns server-only Supabase and Polar values", () => {
    const env = readServerEnv({
      NEXT_PUBLIC_APP_URL: "https://example.com",
      NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_123",
      SUPABASE_SECRET_KEY: "sb_secret_123",
      POLAR_ACCESS_TOKEN: "polar_token",
      POLAR_WEBHOOK_SECRET: "polar_webhook_secret",
      POLAR_SERVER: "production",
    });

    expect(env).toMatchObject({
      appUrl: "https://example.com",
      supabaseSecretKey: "sb_secret_123",
      polarAccessToken: "polar_token",
      polarWebhookSecret: "polar_webhook_secret",
      polarServer: "production",
    });
  });

  it("defaults Polar to sandbox for local development safety", () => {
    const env = readServerEnv({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "local_anon_key",
      SUPABASE_SECRET_KEY: "local_service_role_key",
      POLAR_ACCESS_TOKEN: "polar_token",
      POLAR_WEBHOOK_SECRET: "polar_webhook_secret",
    });

    expect(env.polarServer).toBe("sandbox");
  });
});
