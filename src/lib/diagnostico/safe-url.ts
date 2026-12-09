import dns from "node:dns";
import { isIP } from "node:net";


export type DiagErrorCode = "invalid" | "forbidden" | "unreachable" | "timeout";

export class DiagError extends Error {
  code: DiagErrorCode;
  constructor(code: DiagErrorCode) {
    super(code);
    this.code = code;
  }
}

export const MAX_URL_LENGTH = 200;

function v4(ip: string): number[] | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  return parts.every((n) => n <= 255) ? parts : null;
}

function isPrivateV4([a, b, c]: number[]): boolean {
  return (
    a === 0 ||
    a === 10 ||
    (a === 100 && b >= 64 && b <= 127) ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 0 && c === 0) ||
    (a === 192 && b === 0 && c === 2) ||
    (a === 192 && b === 88 && c === 99) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113) ||
    a >= 224
  );
}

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
  if (!g) return true;
  const embedded = (hi: number, lo: number) => [hi >> 8, hi & 255, lo >> 8, lo & 255];
  // IPv4 mapeado em IPv6 (::ffff:127.0.0.1) vale pela regra do IPv4, senão contornaria a lista.
  if (g.slice(0, 5).every((n) => n === 0) && (g[5] === 0xffff || g[5] === 0)) return isPrivateV4(embedded(g[6], g[7]));
  if (g[0] === 0x64 && g[1] === 0xff9b && g.slice(2, 6).every((n) => n === 0)) return isPrivateV4(embedded(g[6], g[7]));
  if ((g[0] & 0xe000) !== 0x2000) return true;
  if (g[0] === 0x2001 && (g[1] === 0x0db8 || g[1] === 0)) return true;
  if (g[0] === 0x2002) return true;
  return false;
}

export function isPrivateIp(ip: string): boolean {
  const kind = isIP(ip);
  if (kind === 4) return isPrivateV4(v4(ip) ?? [0, 0, 0, 0]);
  if (kind === 6) return isPrivateV6(ip);
  return true;
}

export function parseTarget(input: unknown): URL {
  if (typeof input !== "string") throw new DiagError("invalid");
  const raw = input.trim();
  if (!raw || raw.length > MAX_URL_LENGTH) throw new DiagError("invalid");

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw);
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

// Valida o IP no momento da conexão, para um DNS que muda depois da checagem (rebinding) não passar.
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
