import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

const missingConfigMessage =
  "Missing NEXT_PUBLIC_SUPABASE_URL or Supabase public key (NEXT_PUBLIC_SUPABASE_ANON_KEY / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY). Set them in .env.local and restart the dev server.";

if (!isSupabaseConfigured) {
  console.warn(missingConfigMessage);
}

const unconfiguredOptions = {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
  global: {
    fetch: async () =>
      new Response(JSON.stringify({ message: missingConfigMessage }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      }),
  },
};

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : "https://placeholder.supabase.co",
  isSupabaseConfigured ? supabaseKey : "placeholder-anon-key",
  isSupabaseConfigured ? undefined : unconfiguredOptions
);
