import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

describe("nextConfig security headers", () => {
  it("applies baseline browser security headers to every route", async () => {
    const headersConfig = await nextConfig.headers?.();
    const allRoutes = headersConfig?.find((entry) => entry.source === "/:path*");
    const headers = Object.fromEntries(
      allRoutes?.headers.map((header) => [header.key.toLowerCase(), header.value]) ?? [],
    );

    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["strict-transport-security"]).toContain("max-age=63072000");
  });
});
