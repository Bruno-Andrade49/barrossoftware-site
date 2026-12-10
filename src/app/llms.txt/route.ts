import { getProjects } from "@/lib/projects";
import { business, faq, services, site } from "@/content/site";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const cases = await getProjects();
  const body = [
    `# ${business.name}`,
    "",
    "> Software sob medida feito na Roliúde Nordestina (Cabaceiras, PB): sistemas web, apps, sites e automações com IA para empresas de todo o Brasil.",
    "",
    "## Serviços",
    ...services.map((s) => `- **${s.title}**: ${s.text}`),
    "",
    "## Para quem",
    "- Atendemos barbearias, farmácias, padarias, clínicas, pet shops, restaurantes, lojas de roupas, academias e outros negócios.",
    "",
    "## Trabalhos",
    ...cases.map((c) => `- [${c.name}](${absolute(`/trabalhos/${c.slug}`)}): ${c.type}. ${c.description}`),
    "",
    "## Exemplos",
    `- [Exemplos: WhatsApp e caixa e estoque](${absolute("/exemplos")}): robô de WhatsApp e sistema de caixa e estoque funcionando numa loja de exemplo, com uma seção sobre integrações (Pix, maquininha de cartão, Instagram, iFood, Mercado Livre e Shopee, Correios e Melhor Envio, Google Agenda, Google Planilhas, impressora de cupom, leitor de código de barras e relatório por email).`,
    "",
    "## Ferramentas grátis",
    `- [Calculadora: quanto tempo o WhatsApp toma do seu negócio](${absolute("/calculadora")}): estima as horas por mês gastas respondendo WhatsApp à mão e quanto disso um robô pode assumir.`,
    `- [Diagnóstico grátis do seu site](${absolute("/diagnostico")}): confere velocidade no celular, cadeado, versão para celular, preparo para o Google, contato e prévia ao compartilhar.`,
    "",
    "## Perguntas frequentes",
    ...faq.map((f) => `- **${f.q}** ${f.a}`),
    "",
    "## Contato",
    `- Site: ${absolute("/")}`,
    `- Email: ${site.contact.email}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
