"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { site } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

type Inputs = { msgs: number; min: number; dias: number; valorHora: number; repetidas: number };

const DEFAULTS: Inputs = { msgs: 60, min: 2, dias: 6, valorHora: 25, repetidas: 60 };

const nf = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const int = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function calc(i: Inputs) {
  const horasMes = (i.msgs * i.min * i.dias * 4.33) / 60;
  const horasRobo = horasMes * (i.repetidas / 100);
  return { horasMes, horasRobo, valorMes: horasRobo * i.valorHora, diasTrabalho: horasRobo / 8 };
}

function useDebounced<T>(value: T, ms: number) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

/** Número que sobe até o valor novo em ~0,6 s; sem animação se o visitante pediu menos movimento. */
function useCountUp(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const duration = prefersReducedMotion() ? 0 : 600;
    const start = performance.now();
    const origin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      const value = origin + (target - origin) * (1 - Math.pow(1 - t, 3));
      from.current = value;
      setShown(value);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

type FieldProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (n: number) => void;
};

function Field({ id, label, value, min, max, step, unit = "", onChange }: FieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] leading-[1.4] font-light text-bone">
          {label}
        </label>
        <span className="mono-label shrink-0 text-carmim-light" aria-hidden="true">
          {nf.format(value)}
          {unit}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 min-w-0 flex-1 cursor-pointer accent-carmim"
        />
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${label} (digitar)`}
          value={draft ?? nf.format(value)}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = Number(e.target.value.replace(",", "."));
            if (e.target.value.trim() && Number.isFinite(n)) onChange(clamp(n));
          }}
          onBlur={() => setDraft(null)}
          className="w-[72px] shrink-0 rounded-xl border border-white/12 bg-white/[0.03] px-3 py-2.5 text-center text-[16px] font-light text-bone outline-none transition-colors focus:border-carmim-light/70 focus:bg-white/[0.05]"
        />
      </div>
    </div>
  );
}

export function Calculadora() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const set = (k: keyof Inputs) => (n: number) => setInputs((p) => ({ ...p, [k]: n }));

  const settled = useDebounced(inputs, 250);
  const r = calc(settled);
  const horasMes = useCountUp(Math.round(r.horasMes));
  const horasRobo = useCountUp(Math.round(r.horasRobo));
  const valorMes = useCountUp(Math.round(r.valorMes));
  const diasTrabalho = useCountUp(r.diasTrabalho);

  const horasFinal = int.format(Math.round(r.horasMes));
  const whatsapp = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    `Oi! Fiz a conta no site: passo cerca de ${horasFinal} horas por mês respondendo WhatsApp. Quero saber como automatizar.`,
  )}`;

  return (
    <section className="px-4 py-16 md:px-12 md:py-24" aria-label="Calculadora">
      <div className="mx-auto grid max-w-[1100px] items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex min-w-0 flex-col gap-9 rounded-[24px] border border-white/10 bg-surface p-6 md:p-8">
          <Field id="msgs" label="Mensagens que você recebe por dia" min={10} max={400} step={5} value={inputs.msgs} onChange={set("msgs")} />
          <Field id="min" label="Minutos para responder cada uma" min={0.5} max={10} step={0.5} value={inputs.min} onChange={set("min")} />
          <Field id="dias" label="Dias por semana atendendo" min={1} max={7} step={1} value={inputs.dias} onChange={set("dias")} />
          <Field
            id="valorHora"
            label="Quanto vale uma hora do seu trabalho (R$)"
            min={10}
            max={200}
            step={5}
            value={inputs.valorHora}
            onChange={set("valorHora")}
          />
          <Field
            id="repetidas"
            label="Quantas são perguntas repetidas (preço, horário, cardápio...)"
            min={20}
            max={90}
            step={5}
            unit="%"
            value={inputs.repetidas}
            onChange={set("repetidas")}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-6 rounded-[24px] border border-white/10 bg-surface p-6 md:p-8 lg:sticky lg:top-28">
          {/* Leitores de tela ouvem só o resultado final (os números da tela animam) */}
          <p className="sr-only" role="status" aria-live="polite">
            Você passa cerca de {horasFinal} horas por mês respondendo WhatsApp. Um robô pode assumir umas{" "}
            {int.format(Math.round(r.horasRobo))} horas disso: as perguntas repetidas. Isso equivale a{" "}
            {brl.format(Math.round(r.valorMes))} por mês do seu tempo, ou {nf.format(r.diasTrabalho)} dias inteiros de trabalho.
          </p>

          <div aria-hidden="true" className="flex flex-col gap-6">
            <p className="text-[17px] leading-[1.5] font-light text-mist">
              Você passa cerca de <b className="font-medium text-bone">{int.format(Math.round(horasMes))} horas por mês</b>{" "}
              respondendo WhatsApp.
            </p>
            <p className="text-[17px] leading-[1.5] font-light text-mist">
              Um robô pode assumir umas <b className="font-medium text-bone">{int.format(Math.round(horasRobo))} horas</b> disso:
              as perguntas repetidas.
            </p>
            <div className="border-t border-white/10 pt-6">
              <p className="mono-label text-ash">Isso equivale a</p>
              <p className="display mt-2 text-[clamp(44px,7vw,84px)] leading-[1] text-carmim-light tabular-nums">
                {brl.format(Math.round(valorMes))}
              </p>
              <p className="mt-2 text-[17px] font-light text-mist">por mês do seu tempo</p>
              <p className="mt-3 text-[17px] font-light text-mist">ou {nf.format(Math.round(diasTrabalho * 10) / 10)} dias inteiros de trabalho.</p>
            </div>
          </div>

          <p className="mono-label text-ash">É uma estimativa simples, feita com os números que você colocou.</p>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("calculadora_whatsapp")}
              className="btn-glow justify-center py-[18px] sm:py-[14px]"
            >
              Quero automatizar meu WhatsApp <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/exemplos#whatsapp"
              className="glass-chip mono-label inline-flex items-center justify-center gap-2 rounded-full px-5 py-[17px] text-ash hover:text-bone sm:py-[15px]"
            >
              Ver um exemplo funcionando
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
