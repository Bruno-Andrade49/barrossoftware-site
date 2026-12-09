import "server-only";
import { cmsEnabled, supabaseAdmin } from "../supabase-admin";

/**
 * Limite do diagnóstico: 5 análises por IP a cada hora.
 * Guarda só o hash do IP (HMAC, mesmo esquema do login-guard) e a hora, na tabela diagnostico_uso.
 * Se o Supabase ou a tabela falharem, vale o contador na memória do servidor.
 */

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;
const memory = new Map<string, number[]>();

async function hashIp(ip: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`diagnostico:${process.env.ADMIN_SESSION_SECRET ?? ""}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip)));
  return Array.from(sig.slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Registra a análise e diz se o IP passou do limite. */
export async function consumeAnalysis(ip: string): Promise<{ blocked: boolean }> {
  const ipHash = await hashIp(ip);
  const now = Date.now();

  const mine = (memory.get(ipHash) ?? []).filter((t) => now - t < WINDOW_MS);
  const blockedByMemory = mine.length >= MAX_PER_IP;
  if (!blockedByMemory) mine.push(now);
  memory.set(ipHash, mine);
  if (memory.size > 5000) for (const [k, v] of memory) if (!v.some((t) => now - t < WINDOW_MS)) memory.delete(k);
  if (blockedByMemory) return { blocked: true };
  if (!cmsEnabled) return { blocked: false };

  try {
    const db = supabaseAdmin();
    const since = new Date(now - WINDOW_MS).toISOString();
    const { count, error } = await db
      .from("diagnostico_uso")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if (error) throw error;
    if ((count ?? 0) >= MAX_PER_IP) return { blocked: true };

    const ins = await db.from("diagnostico_uso").insert({ ip_hash: ipHash });
    if (ins.error) throw ins.error;

    // limpeza oportunista: 1% das chamadas apaga o que tem mais de 24 h
    if (Math.random() < 0.01) {
      await db.from("diagnostico_uso").delete().lt("created_at", new Date(now - 24 * WINDOW_MS).toISOString());
    }
  } catch (e) {
    console.error("[diagnostico] contador no banco indisponível, usando o da memória:", (e as Error)?.message);
  }
  return { blocked: false };
}
