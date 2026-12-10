"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { track } from "@vercel/analytics";
import { segments, whatsappLink } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

const CYCLE = segments.length - 1;

export function ForWho() {
  const [index, setIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cycled = useRef(false);

  const seg = segments[index];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (interacted || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      cycled.current = true;
      setIndex((i) => (i + 1) % CYCLE);
    }, 4000);
    return () => clearInterval(t);
  }, [interacted, visible]);

  useEffect(() => {
    const r = row.current;
    const chip = tabs.current[index];
    if (!r || !chip || !cycled.current) return;
    r.scrollTo({ left: chip.offsetLeft - (r.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  const pick = useCallback((i: number) => {
    cycled.current = false;
    setInteracted(true);
    setIndex(i);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = segments.length - 1;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % segments.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + segments.length) % segments.length : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <section ref={section} id="para-quem" data-form="off" className="px-4 py-24 md:px-12 md:py-36" aria-labelledby="para-quem-titulo">
      <SectionLabel n="03" label="Para quem" desc="Negócios que a gente atende." />

      <h2 id="para-quem-titulo" className="display text-heading-lg mt-8">
        <span className="block">Para quem tem</span>
        <span className="block min-h-[1.05em] text-carmim">
          <span key={seg.id} className="word-in inline-block">
            {seg.phrase}.
          </span>
        </span>
      </h2>

      <p className="mt-8 max-w-[440px] text-body font-light text-mist">
        Escolha o seu tipo de negócio e veja o que dá para automatizar. Cada projeto é feito sob medida.
      </p>

      <div
        ref={row}
        role="tablist"
        aria-label="Tipo de negócio"
        className="-mx-4 mt-10 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,#000_16px,#000_calc(100%-24px),transparent)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
      >
        {segments.map((s, i) => {
          const on = i === index;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={on}
              aria-controls="para-quem-painel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`mono-label inline-flex min-h-11 shrink-0 snap-start items-center whitespace-nowrap rounded-full px-5 transition-colors ${
                on ? "bg-carmim text-white" : "glass-chip border border-white/15 text-ash hover:text-bone"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div
        id="para-quem-painel"
        role="tabpanel"
        aria-labelledby={`tab-${seg.id}`}
        className="glass mt-6 grid gap-8 rounded-2xl p-5 md:grid-cols-2 md:items-center md:gap-12 md:p-10"
      >
        <div className="md:order-2">
          <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-white/10 bg-void/60 p-4">
            <p className="mono-label border-b border-white/10 pb-3 text-ash">WhatsApp · {seg.chatName}</p>
            <div key={seg.id} className="flex flex-col gap-3 pt-4">
              <p className="wa-in ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-carmim px-4 py-2.5 text-[15px] leading-[1.45] text-white">
                {seg.client}
              </p>
              <p
                className="wa-in glass-chip mr-auto max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-[15px] leading-[1.45] text-bone"
                style={{ animationDelay: "0.4s" }}
              >
                {seg.robot}
              </p>
            </div>
          </div>
        </div>

        <div className="md:order-1">
          <ul className="flex flex-col gap-5">
            {seg.items.map((it) => (
              <li key={it.title} className="flex gap-3">
                <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-carmim-light" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="8.25" />
                  <path d="m6.5 10.2 2.4 2.4 4.6-5" />
                </svg>
                <p className="text-[15px] leading-[1.5] font-light text-mist">
                  <b className="font-medium text-bone">{it.title}</b>
                  <span className="block">{it.text}</span>
                </p>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(seg.message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("para_quem", { segmento: seg.id })}
            className="btn-glow mt-8 min-h-11 justify-center py-[17px] md:inline-flex md:py-[14px]"
          >
            {seg.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <p className="mono-label mt-6 text-ash">Exemplos ilustrativos. Os nomes dos negócios são fictícios.</p>
    </section>
  );
}
