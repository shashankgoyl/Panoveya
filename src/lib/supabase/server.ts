import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the SECRET (service role) key.
 * The key is read from environment variables and never sent to the browser.
 * The tables have Row Level Security on with no public policies, so only this
 * server-side client can write to them (see supabase/schema.sql).
 */
let client: SupabaseClient | null | undefined;

export function getSupabaseAdmin(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  client =
    url && key
      ? createClient(url, key, {
          auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        })
      : null;
  return client;
}

export function isSupabaseConfigured() {
  return getSupabaseAdmin() !== null;
}
