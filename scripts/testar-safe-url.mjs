// Teste rápido da validação de endereço do diagnóstico (sem rede): node scripts/testar-safe-url.mjs
import assert from "node:assert/strict";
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
  "http://2130706433", // 127.0.0.1 em decimal
  "http://[::ffff:127.0.0.1]",
  "http://[fe80::1]",
  "http://[fc00::1]",
  "http://224.0.0.1",
  "http://intranet", // sem ponto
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
// entidades numéricas inválidas não podem derrubar a análise
const { decode } = await import("../src/lib/diagnostico/analyze.ts");
assert.equal(decode("a&#x110000;b"), "a b");
assert.equal(decode("a&#99999999999;b"), "a b");
assert.equal(decode("a&#xD800;b"), "a b");
assert.equal(decode("a&#0;b"), "a b");
assert.equal(decode("caf&#233;&#x41;"), "café" + "A");

console.log(`ok: ${blocked.length} recusados, ${allowed.length} aceitos`);
