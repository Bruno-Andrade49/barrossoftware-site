
export type Case = {
  id?: string;
  slug: string;
  name: string;
  client: string;
  type: string;
  year: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  stack: string[];
  results: string[];
  video: { desktop: string; mobile: string };
  poster: { desktop: string; mobile: string };
  aspect: { desktop: string; mobile: string };
  cover: string;
  url?: string;
  gallery: { src: string; caption: string; width?: number; height?: number }[];
};

export const isFilled = (text: string) => !text.trim().startsWith("PREENCHER");

const shots = (slug: string, captions: string[]) =>
  captions.map((caption, i) => ({ src: `/images/projetos/${slug}-${i + 1}.webp`, caption }));

const media = (name: string, aspect = { desktop: "1600 / 912", mobile: "540 / 1150" }) => ({
  video: { desktop: `/videos/${name}-desktop.mp4`, mobile: `/videos/${name}-mobile.mp4` },
  poster: { desktop: `/videos/${name}-desktop.webp`, mobile: `/videos/${name}-mobile.webp` },
  cover: `/videos/${name}-desktop.jpg`,
  aspect,
});

export const cases: Case[] = [
  {
    slug: "geoparque-cariri",
    name: "Geoparque Cariri",
    client: "Geoparque Cariri",
    type: "Portal institucional",
    year: "2026",
    summary: "Portal do Geoparque Cariri: geossítios, roteiros e conteúdo educativo do território.",
    description:
      "Portal do Geoparque Cariri. Reunimos geossítios, roteiros e conteúdo educativo num site rápido, acessível e que a própria equipe atualiza.",
    challenge:
      "Reunir geossítios, roteiros e conteúdo educativo num portal rápido, acessível e fácil de atualizar pela equipe.",
    solution:
      "Site estático com conteúdo organizado por geossítio, páginas otimizadas para busca e foco em acessibilidade.",
    stack: ["Astro", "TypeScript", "Playwright", "Vitest"],
    results: ["Lighthouse acima de 90", "Conteúdo editável pela equipe"],
    ...media("geoparque"),
    url: "https://geoparque-cariri.vercel.app",
    gallery: shots("geoparque-cariri", [
      "Geossítios em cards, com foto e município",
      "Página de geossítio com a paisagem em destaque",
      "Os quatro municípios do território",
      "Acervo de imagens do território",
    ]),
  },
  {
    slug: "conecta",
    name: "Conecta",
    client: "Conecta",
    type: "Site institucional",
    year: "2026",
    summary: "Site da produtora Conecta: vídeo, design, fotografia e cobertura de eventos.",
    description:
      "Site da Conecta, produtora de vídeo, design e fotografia. Apresenta a equipe e os serviços, mostra o trabalho em vídeo e leva o visitante direto ao pedido de orçamento.",
    challenge: "PREENCHER: o problema que o cliente trouxe.",
    solution:
      "Site institucional com a equipe, os serviços, um espaço para o trabalho em vídeo, as comunidades que a produtora acompanha e um formulário de contato.",
    stack: ["Vue", "Vite", "Tailwind"],
    results: ["PREENCHER"],
    ...media("conecta"),
    url: "https://conecta-one-zeta.vercel.app",
    gallery: shots("conecta", [
      "Quem somos, com a equipe",
      "Seção sobre vídeo, com o feed da produtora",
      "Os serviços da Conecta",
      "Comunidades que a produtora acompanha",
    ]),
  },
  {
    slug: "malu-cookies",
    name: "Malu Cookies",
    client: "Malu Cookies",
    type: "Loja online e painel",
    year: "2026",
    summary: "Loja de cookies artesanais com pedido direto pelo WhatsApp.",
    description:
      "Loja de cookies artesanais com pedido direto pelo WhatsApp, sem taxa de marketplace. O carrinho monta o pedido, e a dona atualiza produtos e preços num painel feito para ela.",
    challenge: "Vender online sem taxa de marketplace e sem complicar a rotina de quem produz.",
    solution:
      "Catálogo com carrinho que monta o pedido e envia pelo WhatsApp, mais um painel para a dona atualizar produtos e preços.",
    stack: ["Next.js", "React", "Supabase", "Tailwind", "TypeScript"],
    results: ["Pedidos organizados no WhatsApp", "Painel próprio de produtos"],
    ...media("malu"),
    url: "https://malu-cookies-psi.vercel.app",
    gallery: shots("malu-cookies", [
      "Página inicial com o cardápio logo abaixo",
      "Página do produto, com quantidade e preço",
      "Carrinho lateral que monta o pedido",
      "Como funciona: escolher, receber e finalizar no WhatsApp",
    ]),
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
