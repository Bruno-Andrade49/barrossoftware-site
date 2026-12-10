import assert from "node:assert/strict";
import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s, c, next) { try { return await next(s, c); } catch (e) { if (s.startsWith(".") && !/\.\w+$/.test(s)) return next(s + ".ts", c); throw e; } }`,
    ),
);
import { isPrivateIp, parseTarget } from "../src/lib/diagnostico/safe-url.ts";

const blocked = [
  "http://127.0.0.1",
  "http://localhost",
  "http://10.0.0.1",
  "http://[::1]",
  "http://192.168.1.1",
  "http://172.16.0.1",
  "http://169.254.169.254/latest/meta-data",
  "http://0.0.0.0",
  "http://2130706433",
  "http://[::ffff:127.0.0.1]",
  "http://[fe80::1]",
  "http://[fc00::1]",
  "http://224.0.0.1",
  "http://intranet",
  "http://exemplo.com:8080",
  "ftp://exemplo.com",
  "http://user:senha@exemplo.com",
  "javascript:alert(1)",
];
for (const u of blocked) assert.throws(() => parseTarget(u), `deveria recusar ${u}`);

const allowed = ["exemplo.com.br", "http://exemplo.com", "https://exemplo.com:443/x", "https://8.8.8.8", "https://[2606:4700:4700::1111]"];
for (const u of allowed) assert.doesNotThrow(() => parseTarget(u), `deveria aceitar ${u}`);

assert.equal(parseTarget("exemplo.com.br").protocol, "https:");
assert.throws(() => parseTarget("a".repeat(201)));
assert.equal(isPrivateIp("::1"), true);
assert.equal(isPrivateIp("2606:4700:4700::1111"), false);
const { decode } = await import("../src/lib/diagnostico/analyze.ts");
assert.equal(decode("a&#x110000;b"), "a b");
assert.equal(decode("a&#99999999999;b"), "a b");
assert.equal(decode("a&#xD800;b"), "a b");
assert.equal(decode("a&#0;b"), "a b");
assert.equal(decode("caf&#233;&#x41;"), "café" + "A");

const { isOwnHost, ownSiteResult } = await import("../src/lib/diagnostico/own-hosts.ts");
for (const u of ["barrossoftware.com.br", "https://www.barrossoftware.com.br/x?y=1", "HTTP://BarrosSoftware.com.br", "barrossoftware.com.br."]) {
  assert.equal(isOwnHost(parseTarget(u)), true, `deveria ser do proprio site: ${u}`);
}
for (const u of ["barrossoftware.com.br.evil.com", "fakebarrossoftware.com.br", "evil.com/barrossoftware.com.br", "sub.barrossoftware.com.br", "barrossoftware.com"]) {
  assert.equal(isOwnHost(parseTarget(u)), false, `nao deveria ser do proprio site: ${u}`);
}
const own = ownSiteResult(parseTarget("http://barrossoftware.com.br"));
assert.equal(own.okCount, 6);
assert.ok(own.items.every((i) => i.status === "ok"));
assert.ok(own.url.startsWith("https://"));

console.log(`ok: ${blocked.length} recusados, ${allowed.length} aceitos`);
