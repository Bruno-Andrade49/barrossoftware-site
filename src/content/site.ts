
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
  name: "BarrosSoftware",
  legalName: "55.342.833 Bruno Emanuel de Barros Andrade",
  cnpj: "55.342.833/0001-22",
  domain: "https://barrossoftware.com.br",
  phone: "+55 83 98212-1351",
  address: {
    street: "",
    district: "",
    city: "Cabaceiras",
    region: "PB",
    postalCode: "58480-000",
    country: "BR",
  },
  mapsUrl: "",
};

export const site = {
  name: business.name,
  tagline: "Empresa de software · Brasil",
  contact: {
    email: "contato@barrossoftware.com.br",
    whatsapp: "5583982121351",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bruno-andrade-386b331b6/" },
    { label: "GitHub", href: "https://github.com/Bruno-Andrade49" },
    { label: "Instagram", href: "https://www.instagram.com/barrossoftware__/" },
  ],
} as const;

export const sameAs = [...site.social.map((s): string => s.href), business.mapsUrl].filter(
  (href) => href && new URL(href).pathname.replace(/\/$/, "") !== "",
);

export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Olá! Vim pelo site e quero conversar sobre um projeto.",
)}`;

export const whatsappLink = (text: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export type Segment = {
  id: string;
  sign: string;
  chat?: { client: string; robot: string };
  tags: readonly [string, string, string];
  panel: { title: string; rows: readonly [string, string, string]; hot: 0 | 1 | 2 };
};

export const segments: readonly Segment[] = [
  { id: "barbearia", sign: "BARBEARIA", chat: { client: "Tem horário amanhã às 15h?", robot: "Tem sim! Prefere com o Lucas ou com o Rafa?" }, tags: ["AGENDA NO WHATSAPP", "LEMBRETE DO HORÁRIO", "CARTÃO FIDELIDADE"], panel: { title: "AGENDA · AMANHÃ", rows: ["{14:00} Corte · Carlos", "{15:00} Corte com Lucas · via WhatsApp", "{16:00} Livre"], hot: 1 } },
  { id: "farmacia", sign: "FARMÁCIA", tags: ["PEDIDO COM RECEITA", "AVISO DE RECOMPRA", "ESTOQUE COM VALIDADE"], panel: { title: "ESTOQUE", rows: ["Dipirona gotas · {11 un} · 1 saiu para entrega", "Amoxicilina · vence em {20 dias}", "Repor: {3} itens abaixo do mínimo"], hot: 0 } },
  { id: "padaria", sign: "PADARIA", chat: { client: "Quero um bolo de ninho para sábado", robot: "Anotado! O sinal pode ser no Pix." }, tags: ["ENCOMENDA COM PIX", "CARDÁPIO DO DIA", "ESTOQUE AUTOMÁTICO"], panel: { title: "ENCOMENDAS · SÁBADO", rows: ["Bolo de ninho · sinal pago no Pix", "Torta de limão · aguardando sinal", "Hoje: {18} pães vendidos até agora"], hot: 0 } },
  { id: "clinica", sign: "CLÍNICA", tags: ["MARCAÇÃO ONLINE", "CONFIRMAÇÃO AUTOMÁTICA", "MENOS FALTAS"], panel: { title: "AGENDA · DERMATOLOGIA", rows: ["Terça {9:00} · marcado e confirmado", "Quinta {14:00} · livre", "Faltas este mês: {2}"], hot: 0 } },
  { id: "petshop", sign: "PET SHOP", tags: ["BANHO E TOSA", "LEMBRETE DE VACINA", "LOJA ONLINE"], panel: { title: "BANHO E TOSA · SÁBADO", rows: ["{9:00} · porte médio · agendado", "{10:30} · porte pequeno · pronto, aviso enviado", "Vacinas da semana: {4} lembretes"], hot: 0 } },
  { id: "restaurante", sign: "RESTAURANTE", chat: { client: "Me vê 2 X tudo e uma coca", robot: "Fechado! Total R$ 42,00. Pix ou dinheiro?" }, tags: ["PEDIDO SEM TAXA", "COMANDA NA COZINHA", "RELATÓRIO DE VENDAS"], panel: { title: "COZINHA · PEDIDO 043", rows: ["{2} X tudo, {1} coca · impresso na cozinha", "Pix recebido · {R$ 42,00}", "Mais vendido hoje: X tudo"], hot: 0 } },
  { id: "loja-roupas", sign: "LOJA DE ROUPAS", tags: ["CATÁLOGO ONLINE", "AVISO DE REPOSIÇÃO", "INSTAGRAM INTEGRADO"], panel: { title: "ESTOQUE · BLUSA PRETA", rows: ["{P} · {3 un}", "{M} · {1 un} · reservada pelo WhatsApp", "{G} · {4 un}"], hot: 1 } },
  { id: "academia", sign: "ACADEMIA", chat: { client: "Quanto é a mensalidade?", robot: "R$ 89,90. Quer marcar uma aula experimental?" }, tags: ["COBRANÇA NO PIX", "AVISO PARA QUEM SUMIU", "TREINO NO CELULAR"], panel: { title: "MENSALIDADES · DEZEMBRO", rows: ["{42} pagas no Pix", "{3} lembretes enviados hoje", "{5} alunos sumidos · mensagem enviada"], hot: 0 } },
];

export const founder = {
  name: "Bruno Andrade",
  role: "Fundador · design e desenvolvimento",
  education: "Bacharel em Sistemas de Informação · Unifacisa, 2024",
  photo: "/images/sobre/bruno.webp",
  quote: "Eu desenho e programo cada projeto. Você fala direto comigo, do primeiro rascunho ao suporte depois do lançamento.",
};

export const clients: { name: string; logo: string }[] = [
];

export const testimonials: { quote: string; name: string; role: string; company: string }[] = [
];

export const nav = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Trabalhos", href: "/#trabalhos" },
  { label: "Exemplos", href: "/exemplos" },
  { label: "Processo", href: "/#processo" },
  { label: "Sobre", href: "/#sobre" },
] as const;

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

export const serviceExamples: Record<string, string> = {
  "02": "/exemplos#sistema",
  "03": "/exemplos#whatsapp",
};

export const serviceTools: Record<string, { label: string; href: string }> = {
  "01": { label: "Diagnóstico grátis", href: "/diagnostico" },
};

export const process = [
  {
    number: "01",
    title: "Descoberta",
    short: "Descoberta",
    text: "Entendemos o problema, quem usa e o que precisa dar certo. Sai daqui um escopo claro, com prazo e preço.",
    log: [
      ["lendo", "o seu problema"],
      ["mapeando", "quem vai usar"],
    ],
    got: ["escopo do projeto", "prazo fechado", "preço fechado"],
  },
  {
    number: "02",
    title: "Design",
    short: "Design",
    text: "Protótipo navegável antes de qualquer linha de código. Você aprova as telas, nós ajustamos.",
    log: [
      ["desenhando", "as telas"],
      ["enviando", "protótipo para você"],
    ],
    got: ["protótipo navegável", "aprovado por você"],
  },
  {
    number: "03",
    title: "Desenvolvimento",
    short: "Código",
    text: "Entregas semanais que você testa de verdade, num link próprio, enquanto o projeto avança.",
    log: [
      ["compilando", "versão da semana"],
      ["publicando", "no seu link de teste"],
    ],
    got: ["link de teste", "versão nova toda semana"],
  },
  {
    number: "04",
    title: "Entrega e suporte",
    short: "Entrega",
    text: "Publicação, treinamento da equipe e acompanhamento depois do lançamento.",
    log: [
      ["publicando", "em produção"],
      ["treinando", "a sua equipe"],
    ],
    got: ["projeto no ar", "equipe treinada", "suporte ativo"],
  },
] as const;

export const processInstaller = {
  windowName: "instalar /",
  windowFile: "seu_projeto",
  version: "v1.0",
  doneKicker: "Instalação concluída",
  doneTitle: ["Seu projeto", "está no ar"],
  doneText: "Quatro etapas, nenhuma surpresa. E o suporte continua depois do lançamento.",
  donePrompt: "C:\\> qual o seu problema?",
  status: "prazo e preço fechados",
} as const;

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
    a: "Sim. Daqui de Cabaceiras, PB, atendemos empresas de todo o Brasil, de forma remota.",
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
    a: "Chame no WhatsApp ou mande um email contando o que você precisa. A resposta chega em até um dia útil, com os próximos passos.",
  },
] as const;
