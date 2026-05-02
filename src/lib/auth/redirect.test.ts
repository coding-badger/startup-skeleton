import { describe, expect, it } from "vitest";
import { authCallbackUrl, sanitizeAuthNextPath } from "./redirect";

describe("sanitizeAuthNextPath", () => {
  it("keeps relative app paths", () => {
    expect(sanitizeAuthNextPath("/dashboard")).toBe("/dashboard");
    expect(sanitizeAuthNextPath("/account?tab=billing")).toBe("/account?tab=billing");
  });

  it("falls back when the next path is missing or external", () => {
    expect(sanitizeAuthNextPath(null)).toBe("/dashboard");
    expect(sanitizeAuthNextPath("https://example.com")).toBe("/dashboard");
    expect(sanitizeAuthNextPath("//example.com")).toBe("/dashboard");
  });
});

describe("authCallbackUrl", () => {
  it("builds a Supabase OAuth callback URL with an encoded next path", () => {
    expect(authCallbackUrl("https://app.example.com", "/account?tab=billing")).toBe(
      "https://app.example.com/auth/callback?next=%2Faccount%3Ftab%3Dbilling",
    );
  });
});
