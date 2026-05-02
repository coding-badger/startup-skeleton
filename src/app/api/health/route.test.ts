import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";

const originalEnv = process.env;

function setHealthEnv(overrides: NodeJS.ProcessEnv = {}) {
  process.env = {
    ...originalEnv,
    NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
    SUPABASE_SECRET_KEY: "sb_secret_test",
    POLAR_ACCESS_TOKEN: "polar_test",
    POLAR_WEBHOOK_SECRET: "whsec_test",
    POLAR_SERVER: "sandbox",
    POLAR_DEFAULT_PRODUCT_ID: "",
    ...overrides,
  };
}

describe("GET /api/health", () => {
  afterEach(() => {
    process.env = originalEnv;
    vi.useRealTimers();
  });

  it("returns a non-secret readiness payload when required env values exist", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-05-02T17:00:00.000Z"));
    setHealthEnv();

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({
      status: "ok",
      service: "startup-skeleton",
      checkedAt: "2026-05-02T17:00:00.000Z",
      environment: {
        appUrl: "http://localhost:3000",
        supabaseUrl: "http://127.0.0.1:54321",
        polarServer: "sandbox",
        billingProductConfigured: false,
      },
    });
    expect(JSON.stringify(body)).not.toContain("sb_secret_test");
    expect(JSON.stringify(body)).not.toContain("polar_test");
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("returns 503 with missing keys when deployment env is incomplete", async () => {
    setHealthEnv({
      SUPABASE_SECRET_KEY: "",
      POLAR_WEBHOOK_SECRET: "",
    });

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("error");
    expect(body.missingEnvironment).toEqual(["SUPABASE_SECRET_KEY", "POLAR_WEBHOOK_SECRET"]);
  });
});
