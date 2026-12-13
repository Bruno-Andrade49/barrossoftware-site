"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { process as etapas, processInstaller as inst } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

const LAST = etapas.length;
const BLOCKS = 20;
const pad = (n: number) => String(n).padStart(2, "0");

const pill =
  "mono-label inline-flex h-11 min-h-11 items-center justify-center rounded-full border px-3.5 whitespace-nowrap min-[360px]:px-5 font-medium select-none transition-colors disabled:opacity-35";
const pillGhost = `${pill} border-white/15 bg-white/5 text-bone hover:bg-white/10`;
const pillPrimary = `${pill} border-transparent bg-carmim text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12),0_10px_30px_-10px_rgb(200_16_46/0.9)] hover:bg-carmim-light`;

function Progress({ pct }: { pct: number }) {
  return (
    <div className="mono-label mt-4 flex items-center gap-3" aria-hidden="true">
      <div className="grid flex-1 grid-cols-[repeat(20,1fr)] gap-[3px]">
        {Array.from({ length: BLOCKS }, (_, i) => (
          <i
            key={i}
            className={`h-2 rounded-[2px] transition-colors duration-300 ${
              i < pct / 5 ? "bg-carmim-light shadow-[0_0_8px_rgb(200_16_46/0.8)]" : "bg-white/10"
            }`}
          />
        ))}
      </div>
      <span className="text-mist tabular-nums">{pct}%</span>
    </div>
  );
}

export function Process() {
  const [k, setK] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const done = k >= LAST;

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(LAST, i));
    setK(next);
    if (focus) tabs.current[Math.min(next, LAST - 1)]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const at = Math.min(k, LAST - 1);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") go(at + 1 > LAST - 1 ? 0 : at + 1, true);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(at - 1 < 0 ? LAST - 1 : at - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(LAST - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section id="processo" data-form="off" className="relative px-4 py-28 md:px-12 md:py-40" aria-labelledby="processo-titulo">
      <div className="grid gap-10 min-[900px]:grid-cols-[5fr_7fr] min-[900px]:items-start min-[900px]:gap-16">
        <div>
          <SectionLabel n="05" label="Processo" desc="Quatro etapas, com entrega para testar toda semana." rule={false} />
          <h2
            id="processo-titulo"
            className="mt-10 text-[31px] md:text-[clamp(40px,5.4vw,92px)] leading-[0.95] font-medium tracking-[-0.045em]"
          >
            Sem surpresa
            <br />
            no caminho<span className="text-carmim">.</span>
          </h2>
          <p className="mt-7 max-w-[420px] text-[17px] leading-[1.6] font-light text-mist">
            Você sabe o que está sendo feito, quando fica pronto e quanto custa. Toda semana.
          </p>
        </div>

        <div data-installer className="glass installer-win overflow-hidden rounded-[20px]">
          <div className="mono-label flex items-center gap-2 border-b border-white/10 px-4 py-3.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-carmim/80" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="ml-2.5 truncate text-ash">
              {inst.windowName} <span className="text-bone">{inst.windowFile}</span>
            </span>
            <span className="ml-auto text-ash">{inst.version}</span>
          </div>

          <div className="min-[900px]:grid min-[900px]:grid-cols-[200px_1fr]">
            <div
              role="tablist"
              aria-label="Etapas do projeto"
              onKeyDown={onKey}
              className="flex gap-1.5 px-4 pt-3.5 min-[900px]:flex-col min-[900px]:border-r min-[900px]:border-white/10 min-[900px]:p-4"
            >
              {etapas.map((s, i) => {
                const state = i < k ? "done" : i === k ? "now" : "todo";
                return (
                  <button
                    key={s.number}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`proc-tab-${i}`}
                    aria-selected={i === k}
                    aria-label={s.title}
                    aria-controls="proc-panel"
                    tabIndex={i === Math.min(k, LAST - 1) ? 0 : -1}
                    onClick={() => go(i)}
                    className={`mono-label flex min-h-[52px] min-w-0 flex-[1_1_auto] flex-col items-center justify-center gap-[3px] rounded-xl border select-none transition-colors min-[900px]:min-h-11 min-[900px]:flex-none min-[900px]:flex-row min-[900px]:justify-start min-[900px]:gap-2.5 min-[900px]:px-3 ${
                      state === "now"
                        ? "border-white/20 bg-white/10 text-bone shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]"
                        : "border-white/10 text-ash hover:bg-white/5"
                    }`}
                  >
                    <span className={`font-medium ${state === "done" ? "text-carmim-light" : ""}`} aria-hidden="true">
                      {state === "done" ? "✓" : pad(i + 1)}
                    </span>
                    <span className="px-0.5 text-[10px] tracking-[0.04em] max-[359px]:hidden min-[900px]:hidden">{s.short}</span>
                    <span className="hidden min-[900px]:inline">{s.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="proc-panel"
              role="tabpanel"
              aria-live="polite"
              aria-labelledby={`proc-tab-${Math.min(k, LAST - 1)}`}
              className="grid px-4 pt-5 pb-4 min-[900px]:px-[26px] min-[900px]:py-6"
            >
              {etapas.map((s, i) => (
                <div key={s.number} aria-hidden={k !== i} className={`col-start-1 row-start-1 ${k === i ? "" : "invisible"}`}>
                  <p className="mono-label text-carmim-light">
                    Etapa {s.number} de {pad(LAST)}
                  </p>
                  <h3 className="mt-2.5 text-[26px] leading-none font-medium tracking-[-0.04em] [font-family:var(--font-display)] min-[900px]:text-[34px]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.55] font-light text-mist">{s.text}</p>
                  <div
                    key={k === i ? "on" : "off"}
                    className="mt-4 rounded-xl border border-white/10 bg-void/50 px-3.5 py-3 font-mono text-[12.5px] leading-[1.8] text-bone"
                  >
                    {s.log.map(([verb, rest], n) => (
                      <div key={verb} className={k === i ? "proc-line" : ""} style={{ animationDelay: `${n * 60}ms` }}>
                        <span className="text-ash">&gt; {verb}</span> {rest}... <span className="text-carmim-light">ok</span>
                      </div>
                    ))}
                    {s.got.map((g, n) => (
                      <div
                        key={g}
                        className={`flex gap-2 ${k === i ? "proc-line" : ""}`}
                        style={{ animationDelay: `${(s.log.length + n) * 60}ms` }}
                      >
                        <b className="font-medium text-carmim-light">[x]</b>
                        {g}
                      </div>
                    ))}
                  </div>
                  <Progress pct={(i + 1) * 25} />
                </div>
              ))}
              <div aria-hidden={!done} className={`col-start-1 row-start-1 ${done ? "" : "invisible"}`}>
                <p className="mono-label text-carmim-light">{inst.doneKicker}</p>
                <p className="mt-2.5 text-[30px] leading-[0.98] font-medium tracking-[-0.045em] [font-family:var(--font-display)] min-[900px]:text-[40px]">
                  {inst.doneTitle[0]}
                  <br />
                  {inst.doneTitle[1]}
                  <span className="text-carmim">.</span>
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.55] font-light text-mist">{inst.doneText}</p>
                <div className="mt-4 rounded-xl border border-white/10 bg-void/50 px-3.5 py-3 font-mono text-[12.5px] leading-[1.8] text-bone">
                  {inst.donePrompt} <span className="terminal-cursor text-carmim-light">_</span>
                </div>
                <Progress pct={100} />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-white/10 px-4 py-3.5">
            <button type="button" className={pillGhost} disabled={k === 0} onClick={() => go(k - 1)}>
              <span aria-hidden="true" className="hidden min-[360px]:inline">←&nbsp;</span>Voltar
            </button>
            {done ? (
              <Link href="/#contato" className={pillPrimary}>
                Iniciar projeto <span aria-hidden="true" className="hidden min-[360px]:inline">&nbsp;→</span>
              </Link>
            ) : (
              <button type="button" className={pillPrimary} onClick={() => go(k + 1)}>
                {k === LAST - 1 ? "Concluir" : "Próximo"}
                {k !== LAST - 1 && <span aria-hidden="true">&nbsp;→</span>}
              </button>
            )}
          </div>

          <div className="mono-label flex justify-between border-t border-white/10 px-4 py-2.5 text-ash">
            <span>{done ? "Concluído" : `Etapa ${k + 1} de ${LAST}`}</span>
            <span>{inst.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
