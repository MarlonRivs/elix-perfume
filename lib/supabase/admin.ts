import { createClient } from "@supabase/supabase-js";

/**
 * Server-only client for API routes when SUPABASE_SERVICE_ROLE_KEY is set.
 * Bypasses RLS; keep the key out of client bundles.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return null;
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
