import http from "node:http";
import https from "node:https";
import zlib from "node:zlib";
import type { Readable } from "node:stream";
import { assertPublicHost, DiagError, parseTarget, safeLookup } from "./safe-url";

const USER_AGENT = "BarrosSoftware-Diagnostico/1.0";
const TIMEOUT_MS = 8000;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 3;

export type Page = { finalUrl: string; html: string; headers: http.IncomingHttpHeaders };

/**
 * Baixa o HTML (até 2 MB) com timeout geral de 8 s. Segue no máximo 3 redirecionamentos, um a um,
 * revalidando o endereço a cada salto. Usa http(s).request com `lookup` próprio (e não fetch) para que o IP
 * checado seja o mesmo IP da conexão.
 */
export async function fetchPage(start: URL): Promise<Page> {
  const deadline = Date.now() + TIMEOUT_MS;
  let url = start;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertPublicHost(url);
    const left = deadline - Date.now();
    if (left <= 0) throw new DiagError("timeout");

    const res = await request(url, left);
    const status = res.res.statusCode ?? 0;
    const location = res.res.headers.location;

    if (status >= 300 && status < 400 && location) {
      res.res.resume();
      if (hop === MAX_REDIRECTS) throw new DiagError("unreachable");
      try {
        url = parseTarget(new URL(location, url).toString());
      } catch (e) {
        throw e instanceof DiagError ? e : new DiagError("invalid");
      }
      continue;
    }

    const html = await readBody(res.res, deadline - Date.now(), res.abort);
    if (status >= 400) throw new DiagError("unreachable");
    return { finalUrl: url.toString(), html, headers: res.res.headers };
  }
  throw new DiagError("unreachable");
}

function request(url: URL, ms: number): Promise<{ res: http.IncomingMessage; abort: () => void }> {
  return new Promise((resolve, reject) => {
    const lib = url.protocol === "https:" ? https : http;
    // prazo duro para conexão e cabeçalhos (o "timeout" do Node só vale para inatividade)
    const hard = setTimeout(() => req.destroy(new DiagError("timeout")), ms);
    const req = lib.request(
      url,
      {
        method: "GET",
        lookup: safeLookup as never,
        timeout: ms,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
          "Accept-Encoding": "gzip, deflate, br",
        },
      },
      (res) => {
        clearTimeout(hard);
        resolve({ res, abort: () => req.destroy() });
      },
    );
    req.on("timeout", () => req.destroy(new DiagError("timeout")));
    req.on("error", (e) => {
      clearTimeout(hard);
      reject(e instanceof DiagError ? e : new DiagError("unreachable"));
    });
    req.end();
  });
}

function readBody(res: http.IncomingMessage, ms: number, abort: () => void): Promise<string> {
  return new Promise((resolve, reject) => {
    if (ms <= 0) {
      abort();
      return reject(new DiagError("timeout"));
    }
    const enc = String(res.headers["content-encoding"] ?? "").toLowerCase();
    let stream: Readable = res;
    if (enc === "gzip") stream = res.pipe(zlib.createGunzip());
    else if (enc === "deflate") stream = res.pipe(zlib.createInflate());
    else if (enc === "br") stream = res.pipe(zlib.createBrotliDecompress());

    const chunks: Buffer[] = [];
    let size = 0;
    let settled = false;
    const finish = (err?: DiagError) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) {
        abort();
        stream.destroy();
        return reject(err);
      }
      resolve(Buffer.concat(chunks).toString("utf8"));
    };
    const timer = setTimeout(() => finish(new DiagError("timeout")), ms);

    stream.on("data", (c: Buffer) => {
      size += c.length;
      if (size > MAX_BYTES) {
        // o <head> e a maioria dos links ficam no começo: o que passou de 2 MB é descartado
        chunks.push(c.subarray(0, c.length - (size - MAX_BYTES)));
        finish();
        abort();
        stream.destroy();
        return;
      }
      chunks.push(c);
    });
    stream.on("end", () => finish());
    stream.on("error", () => finish(new DiagError("unreachable")));
    res.on("error", () => finish(new DiagError("unreachable")));
  });
}
