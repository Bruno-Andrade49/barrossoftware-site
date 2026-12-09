"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";
import { SplitHeading } from "../SplitHeading";

type Msg = { from: "c" | "r"; text: string; time: string };

const script: Msg[] = [
  { from: "c", time: "21:02", text: "Oi! Ainda dá pra pedir hoje?" },
  {
    from: "r",
    time: "21:02",
    text: "Oi! Dá sim 😊 O cardápio de hoje:\n1. Bolo de pote Ninho · R$ 12\n2. Brigadeiro gourmet · R$ 3\n3. Cookie recheado · R$ 8",
  },
  { from: "c", time: "21:03", text: "2 bolos de Ninho e 6 brigadeiros" },
  { from: "r", time: "21:03", text: "Anotado! Entrega ou retirada?" },
  { from: "c", time: "21:03", text: "Entrega" },
  {
    from: "r",
    time: "21:04",
    text: "Resumo do pedido nº 042:\n2x Bolo de pote Ninho · R$ 24\n6x Brigadeiro gourmet · R$ 18\nTotal: R$ 42,00\nPagamento por Pix ou dinheiro?",
  },
  { from: "c", time: "21:04", text: "Pix. Pode escrever 'Feliz aniversário' na tampa?" },
  {
    from: "r",
    time: "21:05",
    text: "Pedido especial! Vou chamar a Ana da loja para confirmar com você. 👩‍🍳",
  },
];

const points = [
  "Responde na hora, inclusive às 21h",
  "Mostra o cardápio e monta o pedido",
  "Confirma tudo e manda o resumo",
  "Chama uma pessoa quando precisa",
];

const GAP = 900;
const TYPING = 700;

export function WhatsAppDemo() {
  const section = useRef<HTMLElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  // Começa quando a seção entra na tela
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Roteiro: mensagens entram uma a uma; antes de cada resposta do robô aparece "digitando…"
  useEffect(() => {
    if (!started) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    if (prefersReducedMotion()) {
      later(() => setCount(script.length), 0);
      return () => timers.forEach(clearTimeout);
    }

    const show = (i: number) => {
      if (i >= script.length) return;
      const next = () => {
        setTyping(false);
        setCount(i + 1);
        later(() => show(i + 1), GAP);
      };
      if (script[i].from === "r") {
        setTyping(true);
        later(next, TYPING);
      } else next();
    };
    later(() => show(0), 300);
    return () => timers.forEach(clearTimeout);
  }, [started, run]);

  // Mantém a última mensagem à vista dentro do celular (sem rolar a página)
  useEffect(() => {
    const el = chat.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [count, typing]);

  const done = count === script.length;

  const restart = () => {
    setTyping(false);
    setCount(0);
    setRun((r) => r + 1);
  };

  return (
    <section
      ref={section}
      id="whatsapp"
      className="scroll-mt-20 px-4 py-20 md:px-12 md:py-32"
      aria-labelledby="whatsapp-titulo"
    >
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col">
          <SectionLabel n="01" label="Atendimento no WhatsApp" desc="Um robô que atende, anota e chama uma pessoa." />
          <SplitHeading id="whatsapp-titulo" className="mt-8 text-[clamp(36px,5vw,80px)]">
            Responde na hora, até às <em>21h.</em>
          </SplitHeading>
          <ul className="mt-10 flex flex-col gap-4 text-[17px] font-light text-mist">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="text-carmim-light">
                  ↳
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="flex flex-col items-center gap-6">
          {/* Moldura de celular */}
          <div className="w-full max-w-[340px] rounded-[40px] border border-white/15 bg-surface p-3 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
            <div className="flex h-[520px] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-void">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-carmim text-[13px] font-medium text-bone"
                >
                  DF
                </span>
                <span className="mono-label text-bone">Doce Fornada · online</span>
              </div>
              <div
                ref={chat}
                role="log"
                aria-label="Conversa de exemplo no WhatsApp"
                className="flex flex-1 flex-col gap-2 overflow-hidden px-3 py-4"
              >
                {script.slice(0, count).map((m, i) => (
                  <div
                    key={`${run}-${i}`}
                    className={`wa-in max-w-[85%] rounded-2xl px-3 py-2 text-[14px] leading-[1.45] whitespace-pre-line ${
                      m.from === "c"
                        ? "self-end rounded-br-md bg-carmim text-bone"
                        : "self-start rounded-bl-md border border-white/10 bg-surface text-bone"
                    }`}
                  >
                    {m.text}
                    <span className="mono-label mt-1 block text-right text-[10px] opacity-60">{m.time}</span>
                  </div>
                ))}
                {typing && (
                  <div
                    className="wa-in mono-label self-start rounded-2xl rounded-bl-md border border-white/10 bg-surface px-3 py-2 text-ash"
                    aria-label="Digitando"
                  >
                    digitando…
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="min-h-[72px] text-center" aria-live="polite">
            {done && (
              <div className="wa-in flex flex-col items-center gap-3">
                <a href="#sistema" className="mono-label text-carmim-light transition-colors hover:text-bone">
                  Pedido nº 042 enviado para o painel da loja ↓
                </a>
                <button
                  type="button"
                  onClick={restart}
                  className="glass-chip mono-label rounded-full px-5 py-3 text-ash hover:text-bone"
                >
                  Ver de novo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
