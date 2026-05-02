import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { readServerEnv } from "@/lib/env";
import type { Database } from "@/types/database";

export function createAdminClient() {
  const env = readServerEnv();

  return createSupabaseClient<Database>(env.supabaseUrl, env.supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
