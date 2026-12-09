
import { validTotpSecret, verifyTotp } from "./totp";

export const SESSION_COOKIE = "bs_painel";
export const SESSION_HOURS = 12;

const enc = new TextEncoder();

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (s: string) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export const authConfigured = () =>
  Boolean(
    process.env.ADMIN_USER &&
      (process.env.ADMIN_PASSWORD ?? "").length >= 12 &&
      (process.env.ADMIN_SESSION_SECRET ?? "").length >= 32 &&
      validTotpSecret(process.env.ADMIN_TOTP_SECRET ?? ""),
  );

async function hmacKey() {
  return crypto.subtle.importKey(
    "raw",
    enc.encode(process.env.ADMIN_SESSION_SECRET ?? ""),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/** Compara dois textos sem vazar, pelo tempo de resposta, quantos caracteres batem (compara os hashes). */
async function sameText(a: string, b: string) {
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

let lastTotpCounter = -1;

export async function checkCredentials(user: string, password: string, code: string) {
  if (!authConfigured()) return false;
  const [u, p, counter] = await Promise.all([
    sameText(user, process.env.ADMIN_USER!),
    sameText(password, process.env.ADMIN_PASSWORD!),
    verifyTotp(process.env.ADMIN_TOTP_SECRET!, code),
  ]);
  if (!u || !p || counter === null || counter <= lastTotpCounter) return false;
  lastTotpCounter = counter;
  return true;
}

export async function createSessionToken(user: string) {
  const payload = b64url(enc.encode(JSON.stringify({ u: user, exp: Date.now() + SESSION_HOURS * 36e5 })));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(), enc.encode(payload)));
  return `${payload}.${b64url(sig)}`;
}

export async function verifySessionToken(token: string | undefined | null) {
  if (!token || !authConfigured()) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(), fromB64url(sig), enc.encode(payload));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload))) as { u?: string; exp?: number };
    if (!data.u || !data.exp || data.exp < Date.now()) return null;
    if (data.u !== process.env.ADMIN_USER) return null;
    return data.u;
  } catch {
    return null;
  }
}
