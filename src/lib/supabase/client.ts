import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  // Keep prerender/build from crashing when Vercel environment variables
  // have not been configured yet. Real authentication still requires both
  // values to be set in Vercel Project Settings.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing-supabase-anon-key";

  return createBrowserClient(url, anonKey);
}
