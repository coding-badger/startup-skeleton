"use client";

import { createBrowserClient } from "@supabase/ssr";
import { readPublicEnv } from "@/lib/env";
import type { Database } from "@/types/database";

export function createClient() {
  const env = readPublicEnv();

  return createBrowserClient<Database>(env.supabaseUrl, env.supabasePublishableKey);
}
