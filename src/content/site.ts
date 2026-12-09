// Dados do site num lugar só. Troque os PREENCHER antes de publicar.

/**
 * NAP (nome, endereço, telefone) da empresa. Precisa ser IDÊNTICO ao do Perfil da Empresa no Google
 * (Google Meu Negócio): mesma grafia, mesmo formato de telefone. Aparece no rodapé e no JSON-LD.
 * Campos vazios ficam de fora dos dois.
 */
type Business = {
  name: string;
  legalName: string;
  cnpj: string;
  domain: string;
  phone: string;
  address: { street: string; district: string; city: string; region: string; postalCode: string; country: string };
  mapsUrl: string;
};

export const business: Business = {
  name: "BarrosSoftware", // PREENCHER: nome exatamente como no Google
  /** Nome empresarial exatamente como no Cartão CNPJ; aparece no rodapé e nas páginas legais quando preenchido. */
  legalName: "55.342.833 Bruno Emanuel de Barros Andrade",
  cnpj: "55.342.833/0001-22", // aparece no rodapé e na política de privacidade
  /** Domínio oficial, sem barra no fim. Também é o destino do redirecionamento 301 do www. */
  domain: "https://barrossoftware.com.br", // PREENCHER
  phone: "+55 83 98212-1351", // igual ao perfil do Google, quando existir
  address: {
    street: "", // PREENCHER (deixe vazio se o perfil esconde o endereço)
    district: "",
    city: "Cabaceiras",
    region: "PB",
    postalCode: "58480-000",
    country: "BR",
  },
  /** Link do perfil no Google Maps (fica no sameAs do JSON-LD). */
  mapsUrl: "", // PREENCHER
};

export const site = {
  name: business.name,
  tagline: "Empresa de software · Brasil",
  contact: {
    email: "contato@barrossoftware.com.br", // PREENCHER
    whatsapp: "5583982121351", // DDI + DDD + número, só dígitos
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bruno-andrade-386b331b6/" },
    { label: "GitHub", href: "https://github.com/Bruno-Andrade49" },
    { label: "Instagram", href: "https://www.instagram.com/barros_software/" },
  ],
} as const;

/** Perfis oficiais para o sameAs (ignora os links genéricos que ainda não foram preenchidos). */
export const sameAs = [...site.social.map((s): string => s.href), business.mapsUrl].filter(
  (href) => href && new URL(href).pathname.replace(/\/$/, "") !== "",
);

export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Olá! Vim pelo site e quero conversar sobre um projeto.",
)}`;

/**
 * Fundador, na seção A empresa. O bloco só aparece com a foto preenchida
 * (arquivo em /public/images, ex.: "/images/bruno.webp", de preferência quadrado e com pelo menos 400 px).
 */
export const founder = {
  name: "Bruno Andrade",
  role: "Fundador · design e desenvolvimento",
  education: "Bacharel em Sistemas de Informação · Unifacisa, 2024",
  photo: "/images/sobre/bruno.webp",
  quote: "Eu desenho e programo cada projeto. Você fala direto comigo, do primeiro rascunho ao suporte depois do lançamento.",
};

/**
 * Clientes na faixa "Quem já confiou" (logo de cada um em /public/images/clientes, SVG ou WebP,
 * com autorização do cliente). A faixa só aparece com dois ou mais logos.
 */
export const clients: { name: string; logo: string }[] = [
  // { name: "Geoparque Cariri", logo: "/images/clientes/geoparque.svg" },
];

/** Depoimentos dos clientes. A seção só aparece quando houver pelo menos um. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [
  // { quote: "…", name: "Nome", role: "Cargo", company: "Empresa" },
];

export const nav = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Trabalhos", href: "/#trabalhos" },
  { label: "Exemplos", href: "/exemplos" },
  { label: "Processo", href: "/#processo" },
  { label: "Sobre", href: "/#sobre" },
] as const;

/**
 * Serviços na ordem do que o portfólio já mostra. As tags dizem o que o cliente recebe (as tecnologias
 * ficam nos cases); "audience" é para quem aquele serviço é.
 */
export const services = [
  {
    number: "01",
    title: "Sites e landing pages",
    audience: "Para quem quer ser encontrado e chamado.",
    text: "Sites rápidos, bem posicionados no Google e feitos para transformar visita em contato.",
    tags: ["Aparece no Google", "Rápido no celular", "Gera contato"],
  },
  {
    number: "02",
    title: "Sistemas web sob medida",
    audience: "Para quem já não cabe numa planilha.",
    text: "Painéis, plataformas e sistemas internos desenhados em cima do jeito que a sua empresa trabalha. Nada de adaptar o negócio a uma planilha ou a um software de prateleira.",
    tags: ["Painel próprio", "Acesso por usuário", "Relatórios"],
  },
  {
    number: "03",
    title: "Automação e IA",
    audience: "Para quem perde horas com tarefa repetida.",
    text: "Integrações entre sistemas, robôs que tiram tarefas repetitivas da sua equipe e assistentes com IA treinados no seu negócio.",
    tags: ["Menos trabalho manual", "Atendimento no WhatsApp", "Sistemas conversando"],
  },
  {
    number: "04",
    title: "Apps mobile",
    audience: "Para quem quer estar no bolso do cliente.",
    text: "Aplicativos para Android e iOS com uma base de código, publicados nas lojas e conectados ao seu sistema.",
    tags: ["Android e iOS", "Publicado nas lojas", "Ligado ao seu sistema"],
  },
] as const;

/** Cartões de serviço que têm demonstração na página /exemplos (chave = número do serviço). */
export const serviceExamples: Record<string, string> = {
  "02": "/exemplos#sistema",
  "03": "/exemplos#whatsapp",
};

/** Cartões de serviço com uma ferramenta grátis (chave = número do serviço). */
export const serviceTools: Record<string, { label: string; href: string }> = {
  "01": { label: "Diagnóstico grátis", href: "/diagnostico" },
};

export const process = [
  { number: "01", title: "Descoberta", text: "Entendemos o problema, quem usa e o que precisa dar certo. Sai daqui um escopo claro, com prazo e preço." },
  { number: "02", title: "Design", text: "Protótipo navegável antes de qualquer linha de código. Você aprova as telas, nós ajustamos." },
  { number: "03", title: "Desenvolvimento", text: "Entregas semanais que você testa de verdade, num link próprio, enquanto o projeto avança." },
  { number: "04", title: "Entrega e suporte", text: "Publicação, treinamento da equipe e acompanhamento depois do lançamento." },
] as const;

/** Perguntas frequentes: aparecem na home e no JSON-LD FAQPage (o texto precisa ser o mesmo nos dois). */
export const faq = [
  {
    q: "Quanto custa um projeto?",
    a: "Depende do tamanho e do que o software precisa fazer. Depois da primeira conversa, você recebe um escopo com prazo e preço fechados, antes de qualquer linha de código.",
  },
  {
    q: "Quanto tempo leva para ficar pronto?",
    a: "O prazo de cada projeto é definido no escopo. Toda semana você recebe uma entrega para testar num link próprio, então acompanha o andamento do começo ao fim.",
  },
  {
    q: "O código e o sistema ficam comigo?",
    a: "Sim. O software é feito sob medida para o seu negócio e é seu.",
  },
  {
    q: "Vocês atendem fora da Paraíba?",
    a: "Sim. Estamos em Cabaceiras-PB, a Roliúde Nordestina, onde O Auto da Compadecida foi filmado. Daqui atendemos empresas de todo o Brasil, de forma remota.",
  },
  {
    q: "Tem suporte depois do lançamento?",
    a: "Sim. A última etapa inclui a publicação, o treinamento da equipe e o acompanhamento depois do lançamento.",
  },
  {
    q: "Que tipo de software vocês fazem?",
    a: "Sites e landing pages, sistemas web sob medida, automações com integrações e inteligência artificial, e aplicativos para Android e iOS.",
  },
  {
    q: "Como eu começo?",
    a: "Chame no WhatsApp ou mande um e-mail contando o que você precisa. A resposta chega em até um dia útil, com os próximos passos.",
  },
] as const;
