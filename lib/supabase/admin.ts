import { createClient } from "@supabase/supabase-js";

/**
 * Server-only client for API routes when SUPABASE_SERVICE_ROLE_KEY is set.
 * Bypasses RLS; keep the key out of client bundles.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  console.log('🔑 createAdminClient: URL exists =', !!url, ', KEY exists =', !!key);
  
  if (!url || !key) {
    console.log('❌ Missing URL or KEY for admin client');
    return null;
  }
  
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  
  console.log('✅ Admin client created successfully');
  return client;
}

