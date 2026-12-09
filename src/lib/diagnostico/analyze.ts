import type { IncomingHttpHeaders } from "node:http";
import type { DiagItem, DiagResult, Status } from "./types";

export type Psi = { performance: number; seo: number | null; lcpSeconds: number | null };

const PSI_TIMEOUT_MS = 45_000;

/** Google PageSpeed Insights v5 (celular). Devolve null se falhar, estourar a quota ou demorar. */
export async function runPsi(url: string): Promise<Psi | null> {
  try {
    const q = new URLSearchParams({ url, strategy: "mobile" });
    q.append("category", "performance");
    q.append("category", "seo");
    const key = process.env.PAGESPEED_API_KEY;
    if (key) q.set("key", key);
    const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, {
      signal: AbortSignal.timeout(PSI_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    const lh = data?.lighthouseResult;
    const perf = lh?.categories?.performance?.score;
    if (typeof perf !== "number") return null;
    const seo = lh?.categories?.seo?.score;
    const lcp = lh?.audits?.["largest-contentful-paint"]?.numericValue;
    return {
      performance: Math.round(perf * 100),
      seo: typeof seo === "number" ? Math.round(seo * 100) : null,
      lcpSeconds: typeof lcp === "number" ? lcp / 1000 : null,
    };
  } catch {
    return null;
  }
}

// ---------- leitura simples do HTML ----------

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function fromCode(n: number): string {
  if (!Number.isFinite(n) || n <= 0 || n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff)) return " ";
  try {
    return String.fromCodePoint(n);
  } catch {
    return " ";
  }
}

export const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => fromCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => fromCode(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(tag))) out[m[1].toLowerCase()] ??= m[2] ?? m[3] ?? m[4] ?? "";
  return out;
}

type Parsed = {
  title: string;
  description: string;
  noindex: boolean;
  viewport: boolean;
  ogImage: boolean;
  contact: boolean;
};

export function parseHtml(html: string, headers: IncomingHttpHeaders = {}): Parsed {
  const title = decode(/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "");
  let description = "";
  let noindex = /noindex/i.test(String(headers["x-robots-tag"] ?? ""));
  let viewport = false;
  let ogImage = false;

  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const a = attrs(tag);
    const key = (a.name ?? a.property ?? "").toLowerCase();
    const content = a.content ?? "";
    if (key === "description" && !description) description = decode(content);
    else if ((key === "robots" || key === "googlebot") && /noindex/i.test(content)) noindex = true;
    else if (key === "viewport") viewport = true;
    else if (key === "og:image" && content.trim()) ogImage = true;
  }

  const contact =
    /<form\b/i.test(html) || /href\s*=\s*["']?\s*(?:https?:)?(?:\/\/)?(?:wa\.me|api\.whatsapp\.com|tel:|mailto:)/i.test(html) ||
    /href\s*=\s*["']?\s*(?:tel|mailto):/i.test(html);

  return { title, description, noindex, viewport, ogImage, contact };
}

// ---------- os seis itens ----------

const s = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

export function buildResult(finalUrl: string, html: string, headers: IncomingHttpHeaders, psi: Psi | null): DiagResult {
  const p = parseHtml(html, headers);
  const items: DiagItem[] = [];

  // 1. velocidade
  if (!psi) {
    items.push({
      id: "velocidade",
      name: "Velocidade no celular",
      status: "neutro",
      explain: "Site lento faz a pessoa desistir antes de ver o que você vende.",
      detail: "Não deu para medir agora",
    });
  } else {
    const status: Status = psi.performance >= 90 ? "ok" : psi.performance >= 50 ? "atencao" : "problema";
    items.push({
      id: "velocidade",
      name: "Velocidade no celular",
      status,
      explain: "Site lento faz a pessoa desistir antes de ver o que você vende.",
      detail: `Nota ${psi.performance} de 100${psi.lcpSeconds != null ? ` · conteúdo principal em ${s(psi.lcpSeconds)} s` : ""}`,
      tip: status === "ok" ? undefined : "Imagens mais leves e menos código pesado costumam resolver.",
    });
  }

  // 2. https
  const https = new URL(finalUrl).protocol === "https:";
  items.push({
    id: "seguro",
    name: "Site seguro (cadeado)",
    status: https ? "ok" : "problema",
    explain: "Sem o cadeado, o navegador avisa que o site não é seguro.",
    tip: https ? undefined : "Ativar o certificado SSL na hospedagem.",
  });

  // 3. celular
  items.push({
    id: "celular",
    name: "Pronto para celular",
    status: p.viewport ? "ok" : "problema",
    explain: "A maioria das visitas vem do celular.",
    tip: p.viewport ? undefined : "O site precisa se ajustar à tela pequena.",
  });

  // 4. Google
  const falhas: string[] = [];
  if (p.title.length < 10 || p.title.length > 65) {
    falhas.push(p.title ? `título com ${p.title.length} caracteres (o ideal é de 10 a 65)` : "sem título");
  }
  if (p.description.length < 50 || p.description.length > 160) {
    falhas.push(p.description ? `descrição com ${p.description.length} caracteres (o ideal é de 50 a 160)` : "sem descrição");
  }
  if (p.noindex) falhas.push("a página pede para não aparecer no Google");
  if (psi?.seo != null && psi.seo < 90) falhas.push(`nota de SEO do Google ${psi.seo} de 100`);
  items.push({
    id: "google",
    name: "Pronto para o Google",
    status: falhas.length === 0 ? "ok" : falhas.length === 1 ? "atencao" : "problema",
    explain: "É o que faz o site aparecer bem na busca.",
    detail: falhas.length ? `O que faltou: ${falhas.join("; ")}.` : undefined,
    tip: falhas.length ? "Título e descrição claros em cada página." : undefined,
  });

  // 5. contato
  items.push({
    id: "contato",
    name: "Fácil de entrar em contato",
    status: p.contact ? "ok" : "problema",
    explain: "Quem gostou precisa achar como falar com você.",
    tip: p.contact ? undefined : "Um botão de WhatsApp visível.",
  });

  // 6. prévia
  items.push({
    id: "previa",
    name: "Prévia ao compartilhar",
    status: p.ogImage ? "ok" : "atencao",
    explain: "É a imagem que aparece quando mandam o link no WhatsApp.",
    tip: p.ogImage ? undefined : "Uma imagem de prévia com a sua marca.",
  });

  return { url: finalUrl, okCount: items.filter((i) => i.status === "ok").length, items };
}
