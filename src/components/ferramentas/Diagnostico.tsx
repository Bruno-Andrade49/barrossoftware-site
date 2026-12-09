"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { site } from "@/content/site";
import type { DiagItem, DiagResult, Status } from "@/lib/diagnostico/types";

const STEPS = ["Abrindo o site…", "Medindo a velocidade no celular…", "Conferindo o resto…"];
const STEP_AT = [0, 3000, 12000];

const STATUS: Record<Status, { icon: string; label: string; color: string }> = {
  ok: { icon: "✓", label: "Tudo certo", color: "text-emerald-500" },
  atencao: { icon: "!", label: "Atenção", color: "text-amber-500" },
  problema: { icon: "✕", label: "Problema", color: "text-carmim-light" },
  neutro: { icon: "–", label: "Não deu para medir agora", color: "text-ash" },
};

const field =
  "w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-[16px] font-light text-bone outline-none transition-colors placeholder:text-ash/70 focus:border-carmim-light/70 focus:bg-white/[0.05]";

function Card({ item }: { item: DiagItem }) {
  const st = STATUS[item.status];
  return (
    <li className="flex gap-4 break-words rounded-[24px] border border-white/10 bg-surface p-5 md:p-6">
      <span
        aria-hidden="true"
        className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-current text-[16px] font-medium ${st.color}`}
      >
        {st.icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[17px] font-medium text-bone">{item.name}</h3>
          <span className={`mono-label ${st.color}`}>{st.label}</span>
        </div>
        <p className="mt-2 text-[15px] leading-[1.5] font-light text-mist">{item.explain}</p>
        {item.detail && item.status !== "neutro" && <p className="mt-2 text-[15px] leading-[1.5] font-light text-bone">{item.detail}</p>}
        {item.tip && (
          <p className="mt-2 text-[15px] leading-[1.5] font-light text-mist">
            <span className="mono-label text-carmim-light">Dica </span>
            {item.tip}
          </p>
        )}
      </div>
    </li>
  );
}

export function Diagnostico() {
  const [url, setUrl] = useState("");
  const [honey, setHoney] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DiagResult | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state !== "loading") return;
    const timers = STEP_AT.slice(1).map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, [state]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setError("");
    setStep(0);
    setState("loading");
    try {
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, apelido: honey }),
        signal: AbortSignal.timeout(65_000),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Não conseguimos abrir esse endereço. Confira se está certo.");
      setResult(data as DiagResult);
      setState("done");
    } catch (err) {
      const timeout = err instanceof DOMException && err.name === "TimeoutError";
      setError(timeout ? "O site demorou demais para responder." : err instanceof Error ? err.message : "Algo deu errado. Tente de novo.");
      setState("idle");
    }
  }

  function again() {
    setResult(null);
    setState("idle");
    setError("");
    setTimeout(() => input.current?.focus(), 0);
  }

  const whatsapp = result
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
        `Oi! Fiz o diagnóstico do meu site (${result.url}) no site de vocês e quero ajuda para melhorar.`,
      )}`
    : "";

  return (
    <section className="px-4 py-16 md:px-12 md:py-24" aria-label="Diagnóstico">
      <div className="mx-auto flex max-w-[860px] flex-col gap-10">
        {state !== "done" && (
          <form onSubmit={submit} className="rounded-[24px] border border-white/10 bg-surface p-6 md:p-8" noValidate>
            <label htmlFor="diag-url" className="mono-label text-ash">
              Endereço do site
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                ref={input}
                id="diag-url"
                name="url"
                type="text"
                inputMode="url"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                maxLength={200}
                placeholder="seudominio.com.br"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={state === "loading"}
                className={`${field} min-w-0 flex-1`}
              />
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Apelido
                  <input name="apelido" type="text" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
                </label>
              </div>
              <button type="submit" disabled={state === "loading" || !url.trim()} className="btn-glow min-h-11 justify-center disabled:opacity-60">
                Analisar meu site <span aria-hidden="true">→</span>
              </button>
            </div>
            <p className="mt-4 text-[14px] font-light text-ash">Usamos o endereço só para a análise. Ele não é guardado.</p>
            <p role="status" aria-live="polite" className="mt-4 text-[14px] text-carmim-light empty:hidden">
              {state === "loading" ? STEPS[step] : ""}
            </p>
            <p role="alert" className="mt-4 text-[14px] text-carmim-light empty:hidden">
              {error}
            </p>
          </form>
        )}

        {state === "done" && result && (
          <div className="flex flex-col gap-8">
            <div className="rounded-[24px] border border-white/10 bg-surface p-6 md:p-8">
              <p className="mono-label text-ash break-all">{result.url}</p>
              <p className="display mt-3 text-[24px] md:text-[clamp(32px,5vw,56px)] leading-[1.05] text-bone">{result.okCount} de 6 pontos ok</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="h-full rounded-full bg-carmim transition-[width] duration-700" style={{ width: `${(result.okCount / 6) * 100}%` }} />
              </div>
            </div>

            <ul className="flex flex-col gap-4">
              {result.items.map((item) => (
                <Card key={item.id} item={item} />
              ))}
            </ul>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("diagnostico_whatsapp")}
                className="btn-glow min-h-11 justify-center py-[18px] sm:py-[14px]"
              >
                Quero ajuda para melhorar <span aria-hidden="true">→</span>
              </a>
              <button type="button" onClick={again} className="inline-flex min-h-11 items-center justify-center text-[14px] text-ash underline underline-offset-4 transition-colors hover:text-bone">
                Analisar outro site
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
