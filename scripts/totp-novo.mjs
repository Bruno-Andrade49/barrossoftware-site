// Gera um segredo TOTP novo para o login do painel. Não grava nada em arquivo.
import { randomBytes } from "node:crypto";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32(bytes) {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const b of bytes) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out; // 20 bytes = 32 caracteres, sem padding
}

const secret = base32(randomBytes(20));
const uri = `otpauth://totp/BarrosSoftware:painel?secret=${secret}&issuer=BarrosSoftware&algorithm=SHA1&digits=6&period=30`;

console.log(`
Segredo (ADMIN_TOTP_SECRET):
${secret}

URI otpauth:
${uri}

Como usar:
1. No app autenticador, adicione uma conta e escolha "Inserir chave de configuração"
   (nome: BarrosSoftware, chave: o segredo acima, tipo: baseado em tempo).
2. Cole o segredo em ADMIN_TOTP_SECRET na Vercel (Production) e no .env.local.
3. Só depois faça o merge/deploy. Não salve o segredo em arquivos do repositório.
`);
