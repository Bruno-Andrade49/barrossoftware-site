"use client";

import { useRef } from "react";
import { process as etapas } from "@/content/site";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";
import { useIdleEffect } from "@/lib/useIdleEffect";
import { figures } from "./ProcessFigures";
import { SectionLabel } from "./SectionLabel";

export function Process() {
  const root = useRef<HTMLElement>(null);

  useIdleEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const list = el.querySelector<HTMLElement>("[data-steps]");
      const rail = el.querySelector<HTMLElement>("[data-rail]");
      if (list && rail) {
        gsap.fromTo(
          rail,
          { "--p": 0 },
          {
            "--p": 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true, invalidateOnRefresh: true },
          },
        );
      }
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "max",
          onEnter: () => step.classList.add("on"),
          onLeaveBack: () => step.classList.remove("on"),
        });
        const fig = step.querySelector<HTMLElement>("[data-fig]");
        if (!fig) return;
        const parts = Array.from(fig.querySelectorAll<SVGElement>(".draw,.grow,.up,.fade"));
        const clamp = (v: number) => Math.max(0, Math.min(1, v));
        const state = { t: 0 };
        gsap.to(state, {
          t: 1,
          ease: "none",
          onUpdate: () => {
            parts.forEach((p, i) => {
              const d = (i / parts.length) * 0.55;
              p.style.setProperty("--t", clamp((state.t - d) / 0.45).toFixed(3));
            });
          },
          scrollTrigger: { trigger: fig, start: "top 92%", end: "top 37%", scrub: true, invalidateOnRefresh: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="processo" data-form="off" className="process-veil relative px-4 py-28 md:px-12 md:py-40" aria-labelledby="processo-titulo">
      <div className="grid gap-6 min-[900px]:grid-cols-[7fr_5fr] min-[900px]:items-end min-[900px]:gap-16">
        <div>
          <SectionLabel n="05" label="Processo" desc="Quatro etapas, com entregas para você testar no caminho." rule={false} />
          <h2
            id="processo-titulo"
            className="mt-10 text-[31px] md:text-[clamp(40px,5.4vw,92px)] leading-[0.95] font-medium tracking-[-0.045em]"
          >
            Sem surpresa
            <br />
            no caminho<span className="text-carmim">.</span>
          </h2>
        </div>
        <p className="max-w-[440px] text-[17px] leading-[1.6] font-light text-mist">
          Em cada etapa você recebe algo concreto para ver, testar e aprovar antes de seguir.
        </p>
      </div>

      <ol data-steps className="proc-steps">
        <div data-rail className="proc-rail" aria-hidden="true">
          <i />
        </div>
        {etapas.map((s, i) => {
          const Fig = figures[i];
          return (
            <li key={s.number} data-step className="proc-st">
              <span className="proc-dot" aria-hidden="true" />
              <div className="proc-meta mono-label">
                <span className="proc-n">Etapa {s.number}</span>
                <span className="text-ash">{s.meta}</span>
              </div>
              <h3 className="mt-3.5 text-[27px] leading-none font-medium tracking-[-0.04em] [font-family:var(--font-display)] min-[900px]:text-[clamp(20px,1.9vw,30px)]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[460px] text-[16px] leading-[1.55] font-light text-mist">{s.text}</p>
              <div data-fig className="proc-fig" aria-hidden="true">
                <Fig />
                <div className="proc-cap mono-label">
                  <span className="text-ash">Você recebe</span>
                  <b>{s.got}</b>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
