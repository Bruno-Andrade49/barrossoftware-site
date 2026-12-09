import dns from "node:dns";
import { isIP } from "node:net";

/**
 * Validação de endereço para o diagnóstico: só http/https, só portas 80/443 e só IPs públicos.
 * Sem imports do projeto, para poder ser testado sozinho (scripts/testar-safe-url.mjs).
 */

export type DiagErrorCode = "invalid" | "forbidden" | "unreachable" | "timeout";

export class DiagError extends Error {
  code: DiagErrorCode;
  constructor(code: DiagErrorCode) {
    super(code);
    this.code = code;
  }
}

export const MAX_URL_LENGTH = 200;

/** IPv4 em texto -> 4 números, ou null. */
function v4(ip: string): number[] | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  return parts.every((n) => n <= 255) ? parts : null;
}

function isPrivateV4([a, b, c]: number[]): boolean {
  return (
    a === 0 || // "esta rede"
    a === 10 ||
    (a === 100 && b >= 64 && b <= 127) || // CGNAT
    a === 127 || // loopback
    (a === 169 && b === 254) || // link-local
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 0 && c === 0) || // protocolos IETF
    (a === 192 && b === 0 && c === 2) || // documentação
    (a === 192 && b === 88 && c === 99) || // 6to4 relay
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19)) || // benchmark
    (a === 198 && b === 51 && c === 100) || // documentação
    (a === 203 && b === 0 && c === 113) || // documentação
    a >= 224 // multicast, reservado e broadcast
  );
}

/** IPv6 em texto -> 8 grupos de 16 bits, ou null. */
function expandV6(input: string): number[] | null {
  let ip = input.split("%")[0].toLowerCase();
  const tail = ip.lastIndexOf(":");
  const dotted = v4(ip.slice(tail + 1));
  if (dotted) {
    const hex = (x: number, y: number) => ((x << 8) | y).toString(16);
    ip = `${ip.slice(0, tail + 1)}${hex(dotted[0], dotted[1])}:${hex(dotted[2], dotted[3])}`;
  }
  const halves = ip.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const rest = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const fill = halves.length === 2 ? 8 - head.length - rest.length : 0;
  if (fill < 0 || (halves.length === 1 && head.length !== 8)) return null;
  const groups = [...head, ...Array<string>(fill).fill("0"), ...rest].map((g) => (/^[0-9a-f]{1,4}$/.test(g) ? parseInt(g, 16) : NaN));
  return groups.length === 8 && groups.every((n) => !Number.isNaN(n)) ? groups : null;
}

function isPrivateV6(ip: string): boolean {
  const g = expandV6(ip);
  if (!g) return true; // não entendeu: recusa
  const embedded = (hi: number, lo: number) => [hi >> 8, hi & 255, lo >> 8, lo & 255];
  // ::ffff:a.b.c.d (IPv4 mapeado) e ::a.b.c.d: vale a regra do IPv4
  if (g.slice(0, 5).every((n) => n === 0) && (g[5] === 0xffff || g[5] === 0)) return isPrivateV4(embedded(g[6], g[7]));
  // 64:ff9b::/96 (NAT64): vale a regra do IPv4 embutido
  if (g[0] === 0x64 && g[1] === 0xff9b && g.slice(2, 6).every((n) => n === 0)) return isPrivateV4(embedded(g[6], g[7]));
  // só endereço público global (2000::/3), menos as faixas de documentação, teredo e 6to4
  if ((g[0] & 0xe000) !== 0x2000) return true; // inclui ::1, fc00::/7, fe80::/10, ff00::/8
  if (g[0] === 0x2001 && (g[1] === 0x0db8 || g[1] === 0)) return true;
  if (g[0] === 0x2002) return true;
  return false;
}

/** Verdadeiro para IP privado, loopback, link-local, multicast, reservado (IPv4 e IPv6) ou texto que não é IP. */
export function isPrivateIp(ip: string): boolean {
  const kind = isIP(ip);
  if (kind === 4) return isPrivateV4(v4(ip) ?? [0, 0, 0, 0]);
  if (kind === 6) return isPrivateV6(ip);
  return true;
}

/** Normaliza o texto digitado e recusa o que não é http/https, porta fora de 80/443, nome sem ponto ou IP não público. */
export function parseTarget(input: unknown): URL {
  if (typeof input !== "string") throw new DiagError("invalid");
  const raw = input.trim();
  if (!raw || raw.length > MAX_URL_LENGTH) throw new DiagError("invalid");

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw);
  // "javascript:..." e afins não têm "//": viram https://javascript:... e caem na validação de porta/host
  let url: URL;
  try {
    url = new URL(hasScheme ? raw : `https://${raw}`);
  } catch {
    throw new DiagError("invalid");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new DiagError("forbidden");
  if (url.username || url.password) throw new DiagError("forbidden");
  if (url.port && url.port !== "80" && url.port !== "443") throw new DiagError("forbidden");

  const host = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
  if (!host || host === "localhost" || host.endsWith(".localhost")) throw new DiagError("forbidden");
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new DiagError("forbidden");
  } else if (!host.includes(".")) {
    throw new DiagError("forbidden");
  }
  return url;
}

/** Resolve o nome e recusa se qualquer endereço for não público. */
export async function assertPublicHost(url: URL): Promise<void> {
  const host = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new DiagError("forbidden");
    return;
  }
  let addrs: dns.LookupAddress[];
  try {
    addrs = await dns.promises.lookup(host, { all: true });
  } catch {
    throw new DiagError("unreachable");
  }
  if (!addrs.length) throw new DiagError("unreachable");
  if (addrs.some((a) => isPrivateIp(a.address))) throw new DiagError("forbidden");
}

/**
 * `lookup` para o http(s).request: valida o endereço no mesmo momento em que a conexão é feita,
 * então um DNS que muda entre a checagem e a conexão (rebinding) não passa.
 */
export function safeLookup(
  hostname: string,
  options: dns.LookupOptions,
  cb: (err: NodeJS.ErrnoException | null, address: string | dns.LookupAddress[], family?: number) => void,
) {
  dns.lookup(hostname, { ...options, all: true }, (err, addrs) => {
    if (err) return cb(err, "", 0);
    const list = addrs as dns.LookupAddress[];
    if (!list.length || list.some((a) => isPrivateIp(a.address))) {
      return cb(Object.assign(new Error("forbidden"), { code: "EFORBIDDEN" }) as NodeJS.ErrnoException, "", 0);
    }
    if (options.all) return cb(null, list);
    cb(null, list[0].address, list[0].family);
  });
}
