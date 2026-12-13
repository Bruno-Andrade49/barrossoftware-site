"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const SECTIONS: [string, string | null][] = [
  ["inicio", null],
  ["servicos", "02 · Serviços"],
  ["para-quem", "03 · Para quem"],
  ["trabalhos", "04 · Trabalhos"],
  ["processo", "05 · Processo"],
  ["sobre", "06 · A empresa"],
  ["perguntas", "07 · Perguntas"],
  ["contato", null],
  ["rodape", null],
];

const SHORT: Record<string, string> = { "Para quem": "Rua", "A empresa": "Sobre" };

function variant(label: string, level: number) {
  const [num, name] = label.split(" · ");
  if (level === 0) return label;
  if (level === 1) return `${num} ${SHORT[name] ?? name}`;
  return num;
}

export function MobileDock() {
  const [label, setLabel] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const labelEl = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const found = SECTIONS.find(([id]) => id === e.target.id);
          if (found) {
            setLabel(found[1]);
            setLevel(0);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = labelEl.current;
    if (el && level < 2 && el.scrollWidth > el.clientWidth + 1) setLevel(level + 1);
  }, [label, level]);

  const text = label === null ? "" : variant(label, level);
  const shown = label !== null;

  return (
    <div
      className={`fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] in-data-[menu=open]:pointer-events-none in-data-[menu=open]:translate-y-[160%] md:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[160%] opacity-0"
      }`}
    >
      <div className="glass glass-refract flex items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-5">
        <span className="mono-label flex min-w-0 items-center gap-2.5 text-bone max-[359px]:gap-2">
          <span className="relative flex size-1.5 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-carmim-light opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-carmim-light" />
          </span>
          <span key={label ?? ""} ref={labelEl} className="dock-label truncate">
            {text}
          </span>
        </span>
        <Link href="/#contato" className="btn-glow shrink-0 px-4 py-3 max-[359px]:px-3 max-[359px]:text-[11px] max-[359px]:tracking-[0.04em]">
          Iniciar projeto <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
