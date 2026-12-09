"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SectionLabel } from "../SectionLabel";
import { SplitHeading } from "../SplitHeading";

const icon = (children: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-6"
  >
    {children}
  </svg>
);

const nodes = [
  {
    name: "WhatsApp",
    text: "Pedidos chegam no painel sozinhos, com o resumo pronto.",
    event: "21:04 · Pedido nº 042 recebido pelo WhatsApp",
    icon: icon(
      <>
        <path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z" />
        <path d="M9 11h.01M12 11h.01M15 11h.01" />
      </>,
    ),
  },
  {
    name: "Pix",
    text: "Pagamento confirmado marca o pedido como pago, sem conferir extrato.",
    event: "21:06 · Pix de R$ 42,00 confirmado",
    icon: icon(
      <>
        <path d="M12 3l9 9-9 9-9-9z" />
        <path d="M9 12l3-3 3 3-3 3z" />
      </>,
    ),
  },
  {
    name: "Instagram",
    text: "O mesmo robô responde as mensagens do Direct.",
    event: "18:20 · Nova conversa no Direct respondida",
    icon: icon(
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17 7h.01" />
      </>,
    ),
  },
  {
    name: "iFood",
    text: "Pedidos do iFood entram na mesma lista e baixam o mesmo estoque.",
    event: "12:31 · Pedido iFood #8812 adicionado",
    icon: icon(
      <>
        <path d="M5 8h14l-1 12H6z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </>,
    ),
  },
  {
    name: "Google Planilhas",
    text: "As vendas do dia vão para uma planilha, pronta para o contador.",
    event: "22:00 · 24 vendas exportadas",
    icon: icon(
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M4 15h16M10 4v16" />
      </>,
    ),
  },
  {
    name: "Impressora de cupom",
    text: "Cada venda sai impressa no balcão.",
    event: "15:12 · Cupom da venda impresso",
    icon: icon(
      <>
        <path d="M7 9V3h10v6" />
        <rect x="4" y="9" width="16" height="8" rx="2" />
        <path d="M7 14h10v7H7z" />
      </>,
    ),
  },
  {
    name: "Leitor de código de barras",
    text: "Bipou, entrou na venda.",
    event: "15:11 · Brigadeiro gourmet adicionado",
    icon: icon(<path d="M4 5v14M7 5v14M11 5v14M14 5v14M17 5v14M20 5v14" />),
  },
  {
    name: "Relatório por e-mail",
    text: "Resumo do dia no seu e-mail, toda noite.",
    event: "22:05 · Resumo do dia enviado",
    icon: icon(
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 7 9-7" />
      </>,
    ),
  },
];

// Posição de cada nó no diagrama (% da largura e da altura), em volta do centro (50, 50)
const pos = nodes.map((_, i) => {
  const a = ((-90 + 45 * i) * Math.PI) / 180;
  return { x: 50 + 40 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
});

export function Integrations() {
  const box = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState<number | null>(0);

  // As linhas só se mexem quando a seção está na tela
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cur = nodes[sel];

  return (
    <section
      ref={box}
      id="integracoes"
      className="scroll-mt-20 px-4 py-20 md:px-12 md:py-28"
      aria-labelledby="integracoes-titulo"
    >
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel n="03" label="Integrações" desc="O que dá para ligar ao seu sistema." />
        <SplitHeading id="integracoes-titulo" className="mt-8 text-[clamp(36px,5vw,80px)]">
          Conecta com o que você <em>já usa</em>.
        </SplitHeading>
        <p className="mt-8 max-w-[560px] text-[17px] leading-[1.6] font-light text-mist">
          Exemplos do que dá para ligar ao seu sistema. Cada integração é feita sob medida e depende do serviço escolhido.
        </p>

        {/* Computador: diagrama em estrela */}
        <div className="mt-14 hidden items-center gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className={`relative mx-auto aspect-[4/3] w-full max-w-[720px] ${inView ? "hub-flow" : ""}`}>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 size-full"
            >
              {pos.map((p, i) => (
                <line
                  key={nodes[i].name}
                  x1={50}
                  y1={50}
                  x2={p.x}
                  y2={p.y}
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="4 8"
                  strokeWidth={sel === i ? 2 : 1}
                  className={`hub-line transition-colors duration-300 ${sel === i ? "stroke-carmim" : "stroke-white/25"}`}
                />
              ))}
            </svg>
            <div className="absolute top-1/2 left-1/2 z-10 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-carmim bg-surface p-3 text-center shadow-[0_0_48px_-8px_rgb(200_16_46/0.6)]">
              <span className="mono-label text-[10px] leading-[1.3] text-bone">Sistema da sua loja</span>
            </div>
            {nodes.map((n, i) => (
              <button
                key={n.name}
                type="button"
                aria-pressed={sel === i}
                onClick={() => setSel(i)}
                onFocus={() => setSel(i)}
                style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
                className="group absolute z-10 flex w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center"
              >
                <span
                  className={`grid size-14 place-items-center rounded-full border bg-surface transition-colors duration-300 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-carmim-light ${
                    sel === i ? "border-carmim text-carmim-light" : "border-white/15 text-ash group-hover:text-bone"
                  }`}
                >
                  {n.icon}
                </span>
                <span className={`mono-label text-[10px] leading-[1.3] ${sel === i ? "text-bone" : "text-ash"}`}>{n.name}</span>
              </button>
            ))}
          </div>

          <div aria-live="polite" className="rounded-[24px] border border-white/10 bg-surface p-6">
            <span className="grid size-12 place-items-center rounded-full border border-carmim text-carmim-light">
              {cur.icon}
            </span>
            <h3 className="display mt-5 text-[26px] text-bone">{cur.name}</h3>
            <p className="mt-3 text-[16px] leading-[1.55] font-light text-mist">{cur.text}</p>
            <p className="mono-label mt-6 border-t border-white/10 pt-4 text-ash">
              <span className="text-carmim-light">Exemplo</span>
              <br />
              {cur.event}
            </p>
          </div>
        </div>

        {/* Celular e tablet: grade de botões com acordeão */}
        <div className="mt-12 grid grid-cols-2 items-start gap-3 lg:hidden">
          {nodes.map((n, i) => {
            const isOpen = open === i;
            return (
              <div
                key={n.name}
                className={`min-w-0 rounded-2xl border bg-surface transition-colors ${isOpen ? "border-carmim" : "border-white/10"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`integ-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 p-4 text-left"
                >
                  <span className={`shrink-0 ${isOpen ? "text-carmim-light" : "text-ash"}`}>{n.icon}</span>
                  <span className="mono-label min-w-0 text-[11px] leading-[1.3] text-bone">{n.name}</span>
                </button>
                <div id={`integ-${i}`} role="region" aria-label={n.name} aria-live="polite" hidden={!isOpen}>
                  <div className="px-4 pb-4">
                    <p className="text-[14px] leading-[1.5] font-light text-mist">{n.text}</p>
                    <p className="mono-label mt-3 border-t border-white/10 pt-3 text-[10px] leading-[1.5] text-ash">
                      {n.event}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
