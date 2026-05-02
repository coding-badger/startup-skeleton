import { describe, expect, it } from "vitest";
import { authSetupSummary, missingAuthEnvKeys, parseEnvText } from "./check-auth-setup.mjs";

describe("parseEnvText", () => {
  it("parses env key-value pairs and skips comments", () => {
    expect(parseEnvText("A=1\n# B=2\nC=\"three\"\n")).toEqual({
      A: "1",
      C: "three",
    });
  });
});

describe("missingAuthEnvKeys", () => {
  it("treats empty and placeholder values as missing", () => {
    expect(
      missingAuthEnvKeys({
        NEXT_PUBLIC_APP_URL: "http://localhost:3000",
        NEXT_PUBLIC_SUPABASE_URL: "replace-with-supabase-url",
      }),
    ).toContain("NEXT_PUBLIC_SUPABASE_URL");
  });
});

describe("authSetupSummary", () => {
  it("returns the expected local Google and Supabase URLs", () => {
    const summary = authSetupSummary({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "publishable",
      SUPABASE_SECRET_KEY: "secret",
      SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID: "client-id",
      SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET: "client-secret",
    });

    expect(summary.googleAuthorizedJavaScriptOrigins).toEqual(["http://localhost:3000"]);
    expect(summary.googleAuthorizedRedirectUris).toEqual([
      "http://127.0.0.1:54321/auth/v1/callback",
    ]);
    expect(summary.supabaseRedirectUrls).toContain("http://localhost:3000/auth/callback");
  });
});
