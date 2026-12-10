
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
    { label: "Instagram", href: "https://www.instagram.com/barros_software/" },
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
  label: string;
  phrase: string;
  chatName: string;
  client: string;
  robot: string;
  items: readonly { title: string; text: string }[];
  cta: string;
  message: string;
};

const segment = (
  id: string,
  label: string,
  phrase: string,
  chatName: string,
  client: string,
  robot: string,
  items: [string, string][],
): Segment => ({
  id,
  label,
  phrase,
  chatName,
  client,
  robot,
  items: items.map(([title, text]) => ({ title, text })),
  cta: `Quero isso para ${phrase}`,
  message: `Oi! Tenho ${phrase} e quero saber como vocês podem ajudar.`,
});

export const segments: readonly Segment[] = [
  segment("barbearia", "Barbearia", "uma barbearia", "Barbearia do Zé", "Tem horário amanhã às 15h?", "Tem sim! Prefere com o Lucas ou com o Rafa?", [
    ["Agenda pelo WhatsApp", "o cliente marca sozinho, sem você parar o corte."],
    ["Lembrete automático", "um dia antes, para ninguém esquecer o horário."],
    ["Cartão fidelidade digital", "no décimo corte, o próximo é por conta da casa."],
  ]),
  segment("farmacia", "Farmácia", "uma farmácia", "Farmácia Bem Estar", "Vocês têm dipirona gotas?", "Temos! Entrega em 30 minutos ou retirada no balcão?", [
    ["Pedido pelo WhatsApp", "com foto da receita e entrega no bairro."],
    ["Aviso de recompra", "lembra o cliente quando o remédio de uso contínuo está acabando."],
    ["Estoque com validade", "alerta antes de vencer e na hora de repor."],
  ]),
  segment("padaria", "Padaria", "uma padaria", "Padaria Pão Quente", "Quero um bolo de ninho para sábado", "Anotado! Qual o tamanho? O sinal pode ser no Pix.", [
    ["Encomendas com sinal no Pix", "o pedido só entra na fila depois de pago."],
    ["Cardápio do dia", "enviado cedo para a sua lista de clientes."],
    ["Caixa e estoque", "cada venda baixa o estoque sozinha."],
  ]),
  segment("clinica", "Clínica", "uma clínica", "Clínica Vida", "Queria marcar com a dermatologista", "Temos terça às 9h ou quinta às 14h. Qual prefere?", [
    ["Marcação pelo WhatsApp", "a agenda mostra só os horários livres."],
    ["Confirmação automática", "menos faltas e menos buraco na agenda."],
    ["Site com especialidades", "o paciente encontra você no Google."],
  ]),
  segment("petshop", "Pet shop", "um pet shop", "Pet Amigo", "O Thor já está pronto?", "Está cheiroso e esperando você! Pode vir buscar.", [
    ["Agenda de banho e tosa", "com aviso quando o pet estiver pronto."],
    ["Lembrete de vacina", "o tutor recebe a data certa no WhatsApp."],
    ["Loja de ração online", "pedido pelo site com entrega."],
  ]),
  segment("restaurante", "Restaurante", "um restaurante", "Sabor da Terra", "Me vê 2 X tudo e uma coca", "Fechado! Total R$ 42,00. Pix ou dinheiro?", [
    ["Pedido direto no WhatsApp", "sem pagar taxa de aplicativo."],
    ["Comanda na cozinha", "o pedido sai impresso na hora."],
    ["Relatório de vendas", "você vê o que mais vende e em qual horário."],
  ]),
  segment("loja-roupas", "Loja de roupas", "uma loja de roupas", "Loja Estilo", "Chegou a blusa preta no M?", "Chegou hoje! Separo uma para você?", [
    ["Catálogo online", "ligado ao estoque da loja."],
    ["Aviso de reposição", "o cliente é avisado quando chega o tamanho dele."],
    ["Vendas num lugar só", "loja física e Instagram no mesmo painel."],
  ]),
  segment("academia", "Academia", "uma academia", "Academia Força", "Quanto é a mensalidade?", "É R$ 89,90. Quer agendar uma aula experimental?", [
    ["Cobrança automática no Pix", "a mensalidade é lembrada e cobrada sozinha."],
    ["Aviso para quem sumiu", "mensagem para quem não aparece há 7 dias."],
    ["Treino no celular", "o aluno vê a ficha dele quando quiser."],
  ]),
  {
    ...segment("outro", "Outro negócio", "o seu negócio", "Seu negócio", "Dá para automatizar o meu atendimento?", "Conta o que mais toma o seu tempo. Se é repetido, dá!", [
      ["Conversa sem compromisso", "você conta a rotina e a gente aponta o que dá para automatizar."],
      ["Proposta clara", "escopo, prazo e preço antes de começar."],
      ["Feito sob medida", "nada de sistema pronto que não serve para você."],
    ]),
    cta: "Quero conversar sobre o meu negócio",
    message: "Oi! Quero saber o que dá para automatizar no meu negócio.",
  },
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
  { number: "01", title: "Descoberta", text: "Entendemos o problema, quem usa e o que precisa dar certo. Sai daqui um escopo claro, com prazo e preço." },
  { number: "02", title: "Design", text: "Protótipo navegável antes de qualquer linha de código. Você aprova as telas, nós ajustamos." },
  { number: "03", title: "Desenvolvimento", text: "Entregas semanais que você testa de verdade, num link próprio, enquanto o projeto avança." },
  { number: "04", title: "Entrega e suporte", text: "Publicação, treinamento da equipe e acompanhamento depois do lançamento." },
] as const;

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
