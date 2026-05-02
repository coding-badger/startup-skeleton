import type { Route } from "next";
import { absoluteUrl } from "@/lib/url";

const defaultNextPath = "/dashboard" satisfies Route;

export function sanitizeAuthNextPath(nextPath: string | null, fallback: Route = defaultNextPath) {
  if (!nextPath || !nextPath.startsWith("/") || nextPath.startsWith("//")) {
    return fallback;
  }

  return nextPath as Route;
}

export function authCallbackUrl(appUrl: string, nextPath: string | null = defaultNextPath) {
  const safeNextPath = sanitizeAuthNextPath(nextPath);
  return absoluteUrl(appUrl, `/auth/callback?next=${encodeURIComponent(safeNextPath)}`);
}
