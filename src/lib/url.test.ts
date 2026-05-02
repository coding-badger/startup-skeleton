import { describe, expect, it } from "vitest";
import { absoluteUrl, normalizeBaseUrl } from "./url";

describe("normalizeBaseUrl", () => {
  it("removes trailing slashes", () => {
    expect(normalizeBaseUrl("https://example.com///")).toBe("https://example.com");
  });

  it("adds https to Vercel hostnames without a protocol", () => {
    expect(normalizeBaseUrl("preview-app.vercel.app")).toBe("https://preview-app.vercel.app");
  });
});

describe("absoluteUrl", () => {
  it("joins a base URL and path exactly once", () => {
    expect(absoluteUrl("https://example.com/", "/dashboard")).toBe("https://example.com/dashboard");
  });

  it("supports paths without a leading slash", () => {
    expect(absoluteUrl("https://example.com", "account")).toBe("https://example.com/account");
  });
});
