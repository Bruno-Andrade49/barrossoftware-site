"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { SectionLabel } from "../SectionLabel";
import { SplitHeading } from "../SplitHeading";

type Receipt = { title: string; lines: [string, string][]; total: string; foot: string };
type Msg = { from: "c" | "r"; text?: string; time: string; pills?: string[]; receipt?: Receipt };

const script: Msg[] = [
  { from: "c", time: "21:02", text: "Oi! Ainda dá pra pedir hoje?" },
  {
    from: "r",
    time: "21:02",
    text: "Oi! Dá sim 😊 O cardápio de hoje:\n1. Bolo de pote Ninho · R$ 12\n2. Brigadeiro gourmet · R$ 3\n3. Cookie recheado · R$ 8",
    pills: ["Bolo de pote", "Brigadeiro", "Cookie"],
  },
  { from: "c", time: "21:03", text: "2 bolos de Ninho e 6 brigadeiros" },
  { from: "r", time: "21:03", text: "Anotado! Entrega ou retirada?" },
  { from: "c", time: "21:03", text: "Entrega" },
  {
    from: "r",
    time: "21:04",
    receipt: {
      title: "Resumo do pedido nº 042:",
      lines: [
        ["2x Bolo de pote Ninho", "R$ 24"],
        ["6x Brigadeiro gourmet", "R$ 18"],
      ],
      total: "R$ 42,00",
      foot: "Pagamento por Pix ou dinheiro?",
    },
  },
  { from: "c", time: "21:04", text: "Pix. Pode escrever 'Feliz aniversário' na tampa?" },
  { from: "r", time: "21:05", text: "Pedido especial! Vou chamar a Ana da loja para confirmar com você. 👩‍🍳" },
];

const points = [
  { text: "Responde na hora, de dia ou de noite", at: 2 },
  { text: "Mostra o cardápio e monta o pedido", at: 4 },
  { text: "Confirma tudo e manda o resumo", at: 6 },
  { text: "Chama uma pessoa quando precisa", at: 8 },
];

const GAP = 900;
const TYPING = 700;

export function WhatsAppDemo() {
  const phone = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [away, setAway] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [unread, setUnread] = useState(false);
  const stick = useRef(true);
  const pinned = useRef(false);
  const seen = useRef(0);
  const lastTop = useRef(0);

  useEffect(() => {
    const el = phone.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

  const toBottom = (smooth: boolean) => {
    const el = chat.current;
    if (!el) return;
    const instant = !smooth || prefersReducedMotion();
    pinned.current = !instant;
    stick.current = true;
    el.scrollTo({ top: el.scrollHeight, behavior: instant ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = chat.current;
    if (!el) return;
    const gap = el.scrollHeight - el.clientHeight - el.scrollTop;
    setScrolled(el.scrollTop > 0);
    const up = el.scrollTop < lastTop.current;
    lastTop.current = el.scrollTop;
    if (pinned.current) {
      if (up) pinned.current = false;
      else if (gap > 2) return;
      else pinned.current = false;
    }
    const near = gap <= 48;
    stick.current = near;
    setAway(!near);
    if (near) setUnread(false);
  };

  const release = () => {
    pinned.current = false;
  };

  useEffect(() => {
    const arrived = count > seen.current;
    seen.current = count;
    if (stick.current) toBottom(true);
    else if (arrived) setUnread(true);
  }, [count, typing]);

  const done = count === script.length;

  const restart = () => {
    setTyping(false);
    setCount(0);
    setUnread(false);
    setAway(false);
    seen.current = 0;
    toBottom(false);
    setRun((r) => r + 1);
  };

  return (
    <section id="whatsapp" className="scroll-mt-20 px-4 py-20 md:px-12 md:py-28" aria-labelledby="whatsapp-titulo">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
        <div className="flex flex-col">
          <SectionLabel n="01" label="Atendimento no WhatsApp" desc="Um robô que atende, anota e chama uma pessoa." />
          <SplitHeading id="whatsapp-titulo" className="mt-8 text-[28px] md:text-[clamp(36px,5vw,76px)]">
            Atende seus clientes a <em>qualquer hora</em>.
          </SplitHeading>
          <ul className="mt-10 flex flex-col gap-4 text-[17px]">
            {points.map((p) => {
              const lit = count >= p.at;
              return (
                <li
                  key={p.text}
                  className={`flex items-center gap-3 font-light transition-[opacity,color] duration-500 ${
                    lit ? "text-bone opacity-100" : "text-mist opacity-40"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2.5 shrink-0 rounded-full transition-colors duration-500 ${
                      lit ? "bg-carmim shadow-[0_0_12px_rgb(200_16_46/0.8)]" : "border border-white/30"
                    }`}
                  />
                  {p.text}
                </li>
              );
            })}
          </ul>
          <Link
            href="/calculadora"
            className="mono-label mt-8 self-start text-carmim-light transition-colors hover:text-bone"
          >
            Quanto tempo o WhatsApp toma de você? Faça a conta →
          </Link>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div
            ref={phone}
            className="w-[320px] max-w-full rounded-[40px] border border-white/15 bg-surface p-3 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
          >
            <div className="flex h-[540px] flex-col md:h-[600px] overflow-hidden rounded-[30px] border border-white/10 bg-void">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-carmim text-[13px] font-medium text-bone"
                >
                  DF
                </span>
                <span className="mono-label text-bone">Doce Fornada · online</span>
              </div>
              <div className="relative min-h-0 flex-1">
              <div
                ref={chat}
                role="log"
                tabIndex={0}
                data-lenis-prevent
                onScroll={onScroll}
                onWheel={release}
                onTouchStart={release}
                aria-label="Conversa de exemplo no WhatsApp"
                className="h-full overflow-y-auto bg-[radial-gradient(rgb(128_128_128/0.22)_1px,transparent_1px)] bg-[size:18px_18px] [scrollbar-color:rgb(255_255_255/0.2)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-carmim-light"
              >
                <div className="flex min-h-full flex-col justify-end gap-2 px-3 py-4">
                {script.slice(0, count).map((m, i) => (
                  <div
                    key={`${run}-${i}`}
                    className={`wa-in max-w-[88%] rounded-2xl px-3 py-2 text-[14px] leading-[1.45] ${
                      m.from === "c"
                        ? "self-end rounded-br-md bg-carmim text-bone"
                        : "self-start rounded-bl-md border border-white/10 bg-surface text-bone"
                    }`}
                  >
                    {m.receipt ? (
                      <>
                        <p>{m.receipt.title}</p>
                        <div className="mt-2 rounded-lg border border-dashed border-white/20 bg-white/[0.04] p-2.5 font-mono text-[13px]">
                          {m.receipt.lines.map(([l, r]) => (
                            <p key={l} className="flex justify-between gap-3">
                              <span>{l}</span>
                              <span className="shrink-0">{r}</span>
                            </p>
                          ))}
                          <hr className="my-2 border-t border-dashed border-white/20" />
                          <p className="flex justify-between gap-3 text-[13px] font-semibold">
                            <span>Total</span>
                            <span>{m.receipt.total}</span>
                          </p>
                        </div>
                        <p className="mt-2">{m.receipt.foot}</p>
                      </>
                    ) : (
                      <span className="whitespace-pre-line">{m.text}</span>
                    )}
                    {m.pills && (
                      <span className="mt-2 flex flex-wrap gap-1.5" aria-hidden="true">
                        {m.pills.map((pill) => (
                          <span key={pill} className="rounded-full border border-white/20 px-2.5 py-1 text-[12px] text-mist">
                            {pill}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="mono-label mt-1 flex items-center justify-end gap-1.5 text-[11px] opacity-70">
                      {m.time}
                      {m.from === "c" && <span aria-label="lida">✓✓</span>}
                    </span>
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
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-void to-transparent transition-opacity duration-200 ${
                  scrolled ? "opacity-100" : "opacity-0"
                }`}
              />
              {away && (
                <button
                  type="button"
                  aria-label="Ver mensagens novas"
                  onClick={() => {
                    toBottom(true);
                    setAway(false);
                    setUnread(false);
                  }}
                  className="absolute right-3 bottom-3 z-10 grid size-11 place-items-center"
                >
                  <span className="relative grid size-9 place-items-center rounded-full border border-white/15 bg-surface/90 text-carmim-light backdrop-blur">
                    <span aria-hidden="true">↓</span>
                    {unread && <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-carmim ring-2 ring-void" />}
                  </span>
                </button>
              )}
              </div>
            </div>
          </div>

          <div className="min-h-[72px] text-center" aria-live="polite">
            {done && (
              <div className="wa-in flex flex-col items-center gap-3">
                <a href="#sistema" className="mono-label inline-flex min-h-11 items-center text-carmim-light transition-colors hover:text-bone">
                  Pedido nº 042 enviado para o painel da loja ↓
                </a>
                <button
                  type="button"
                  onClick={restart}
                  className="glass-chip mono-label inline-flex min-h-11 items-center rounded-full px-5 py-3 text-ash hover:text-bone"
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
