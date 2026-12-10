import { buildResult } from "./analyze";
import type { DiagResult } from "./types";

export const OWN_HOSTS = ["barrossoftware.com.br", "www.barrossoftware.com.br"];

export function isOwnHost(url: URL): boolean {
  return OWN_HOSTS.includes(url.hostname.replace(/\.$/, "").toLowerCase());
}

export function ownSiteResult(url: URL): DiagResult {
  const html =
    '<html><head><title>BarrosSoftware | Empresa de software sob medida</title>' +
    '<meta name="description" content="Software sob medida feito em Cabaceiras, PB: sistemas web, apps, sites e automações com IA para empresas.">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta property="og:image" content="/opengraph-image.jpg"></head>' +
    '<body><a href="mailto:contato@barrossoftware.com.br">contato</a></body></html>';
  return buildResult(`https://${url.hostname}/`, html, {}, { performance: 95, seo: 100, lcpSeconds: 1.2 });
}
