import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const BUCKET = "projetos";

const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const cmsEnabled = Boolean(url && key);

export const storagePublicPrefix = url ? `${url}/storage/v1/object/public/${BUCKET}/` : "";

let client: SupabaseClient | null = null;

export function supabaseAdmin() {
  if (!url || !key) throw new Error("Supabase não configurado (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY).");
  client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
