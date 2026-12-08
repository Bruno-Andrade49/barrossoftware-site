/**
 * TOTP (RFC 6238) só com Web Crypto: HMAC-SHA1, 6 dígitos, passo de 30 s.
 * O segredo vem em base32 (RFC 4648, sem padding).
 */

const enc = new TextEncoder();
const STEP_S = 30;
const DIGITS = 6;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

/** Segredo base32 válido, com 32+ caracteres (160 bits). */
export const validTotpSecret = (s: string) => /^[A-Z2-7]{32,}$/.test(s);

function fromBase32(s: string) {
  const clean = s.replace(/\s+/g, "").replace(/=+$/, "").toUpperCase();
  const out: number[] = [];
  let bits = 0;
  let value = 0;
  for (const ch of clean) {
    const i = ALPHABET.indexOf(ch);
    if (i < 0) throw new Error("base32 inválido");
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}

/** Código de 6 dígitos para um contador (time step) já calculado. */
export async function totpAt(secret: Uint8Array, counter: number) {
  const msg = new Uint8Array(8);
  new DataView(msg.buffer).setBigUint64(0, BigInt(counter));
  const key = await crypto.subtle.importKey("raw", secret as BufferSource, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const h = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
  const o = h[h.length - 1] & 0x0f;
  const bin = ((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(bin % 10 ** DIGITS).padStart(DIGITS, "0");
}

/** Compara dois textos sem vazar, pelo tempo, quantos caracteres batem (compara os hashes). */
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

/**
 * Aceita a janela atual e ±1 passo. Devolve o contador que bateu, ou null.
 * Confere sempre os três passos, sem sair cedo.
 */
export async function verifyTotp(secretBase32: string, code: string, now = Date.now()): Promise<number | null> {
  let secret: Uint8Array;
  try {
    secret = fromBase32(secretBase32);
  } catch {
    return null;
  }
  const current = Math.floor(now / 1000 / STEP_S);
  let matched: number | null = null;
  for (const counter of [current - 1, current, current + 1]) {
    if (await sameText(code, await totpAt(secret, counter))) matched = counter;
  }
  return matched;
}
