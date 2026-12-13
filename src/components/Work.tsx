"use client";

import { useIdleEffect } from "@/lib/useIdleEffect";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { Observer } from "gsap/Observer";
import type { Case } from "@/content/cases";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { isProgrammaticScroll } from "@/lib/lenis";
import { ProjectClip } from "./ProjectClip";
import { SectionLabel } from "./SectionLabel";

gsap.registerPlugin(Observer);

const pad = (n: number) => String(n).padStart(2, "0");

export function Work({ cases }: { cases: Case[] }) {
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useIdleEffect(() => {
    const s = section.current;
    const st = stage.current;
    const wr = wrap.current;
    const t = track.current;
    if (!s || !st || !wr || !t || prefersReducedMotion()) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const ctx = gsap.context(() => {
      const phone = window.matchMedia("(max-width: 767px)").matches;
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const stops = Array.from(t.children) as HTMLElement[];
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const points = () =>
        stops.map((c) =>
          gsap.utils.clamp(0, 1, (c.offsetLeft + c.offsetWidth / 2 - window.innerWidth / 2) / (distance() || 1)),
        );
      const nearest = (v: number) => points().reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
      const current = () => {
        let best = 0;
        let bestD = Infinity;
        panels.forEach((p, k) => {
          const r = p.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - window.innerWidth / 2);
          if (d < bestD) [best, bestD] = [k, d];
        });
        return best + 1;
      };

      const slide = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wr,
          start: "top top",
          end: "bottom bottom",
          scrub: phone ? 0.7 : 1,
          snap: phone && !coarse ? { snapTo: (v: number) => (isProgrammaticScroll() ? v : nearest(v)), duration: { min: 0.3, max: 0.7 }, delay: 0.05, ease: "power3.inOut" } : undefined,
          invalidateOnRefresh: true,
        },
        onUpdate() {
          if (bar.current) bar.current.style.transform = `scaleX(${this.progress()})`;
          if (counter.current) counter.current.textContent = pad(current());
        },
      });

      if (phone) {
        const go = (dir: 1 | -1) => {
          const trigger = slide.scrollTrigger;
          if (!trigger) return;
          const list = points();
          const now = trigger.progress;
          const target =
            dir > 0 ? list.find((p) => p > now + 0.02) ?? 1 : [...list].reverse().find((p) => p < now - 0.02) ?? 0;
          window.scrollTo({ top: trigger.start + target * (trigger.end - trigger.start), behavior: "smooth" });
        };
        Observer.create({
          target: st,
          type: "touch",
          tolerance: 40,
          lockAxis: true,
          onLeft: () => go(1),
          onRight: () => go(-1),
        });
      }

      panels.forEach((panel) => {
        const along = { trigger: panel, containerAnimation: slide, scrub: true };
        gsap.fromTo(
          panel.querySelectorAll("[data-text] > *"),
          { x: phone ? 70 : 140, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: { ...along, start: phone ? "left 95%" : "left 90%", end: phone ? "left 20%" : "left 30%" },
          },
        );
        gsap.fromTo(
          panel.querySelector("[data-screen]"),
          { scale: 0.88, opacity: 0.4 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger: { ...along, start: "left 100%", end: "left 40%" } },
        );
        const device = panel.querySelector("[data-phone]");
        const pass = { ...along, start: "left right", end: "right left" };
        if (phone) {
          gsap
            .timeline({ scrollTrigger: pass, defaults: { ease: "none", duration: 1 } })
            .fromTo(device, { rotate: 7, scale: 0.86, yPercent: 4 }, { rotate: 0, scale: 1, yPercent: 0 })
            .to(device, { rotate: -7, scale: 0.86, yPercent: 4 });
        } else {
          gsap.fromTo(device, { yPercent: 18 }, { yPercent: -10, ease: "none", scrollTrigger: pass });
        }
      });
    }, s);
    return () => ctx.revert();
  }, [cases.length]);

  return (
    <section ref={section} id="trabalhos" data-form="off" className="relative" aria-label="Trabalhos recentes">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[30svh] -z-[1] h-[30svh] bg-gradient-to-b from-transparent to-void"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[30svh] -z-[1] h-[30svh] bg-gradient-to-t from-transparent to-void"
      />
      <div ref={wrap} className="work-wrap" style={{ "--n": cases.length } as CSSProperties}>
        <div ref={stage} data-work-stage className="sticky top-0 h-[var(--vh-eff)] min-h-[620px] overflow-hidden bg-void">
          <div
            ref={track}
            className="flex h-full items-center overflow-x-auto [scrollbar-width:none] motion-safe:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            <div className="hidden shrink-0 flex-col justify-center md:flex md:w-[42vw] md:pr-0 md:pl-12">
              <SectionLabel n="04" label="Trabalhos" desc="Sites e lojas feitos do zero." rule={false} />
              <h2
                className="mt-8 text-[33px] md:text-[clamp(44px,4.6vw,80px)] leading-[0.98] font-medium tracking-[-0.042em]"
              >
                Trabalhos
                <br />
                recentes<span className="text-carmim">.</span>
              </h2>
              <p className="mt-8 max-w-[360px] text-[17px] leading-[1.6] font-light text-mist">
                Projetos recentes, feitos do zero para cada cliente. Role ou arraste para ver cada um.
              </p>
              <span className="mono-label mt-10 flex items-center gap-3 text-ash" aria-hidden="true">
                <span className="relative h-px w-16 overflow-hidden bg-white/15">
                  <span className="scroll-cue absolute inset-y-0 left-0 w-1/3 bg-carmim-light" />
                </span>
                Role
              </span>
            </div>

            {cases.map((c, i) => (
              <article
                key={c.slug}
                data-panel
                aria-label={c.name}
                className="flex h-full w-screen shrink-0 flex-col justify-center px-6 pt-[212px] pb-16 max-md:pb-[calc(100px+env(safe-area-inset-bottom))] md:w-[94vw] md:flex-row md:items-center md:px-12 md:pt-24 md:pb-20"
              >
                <div className="flex w-full flex-col gap-4 md:grid md:grid-cols-12 md:items-center md:gap-12">
                  <div className="relative md:col-span-8">
                    <div data-screen className="hidden origin-left md:block">
                      <ProjectClip item={c} variant="desktop" className="w-full rounded-2xl ring-1 ring-white/10" />
                    </div>
                    <div
                      data-phone
                      className="mx-auto h-[clamp(150px,calc(var(--vh-eff)-470px),320px)] w-fit drop-shadow-[0_30px_50px_rgb(0_0_0/0.7)] md:absolute md:-right-6 md:-bottom-12 md:mx-0 md:h-[80%]"
                    >
                      <ProjectClip item={c} variant="mobile" className="h-full" />
                    </div>
                  </div>

                  <div data-text className="md:col-span-4 md:pl-6">
                    <p className="mono-label flex items-center gap-3 text-carmim-light">
                      ({pad(i + 1)}/{pad(cases.length)})<span className="text-ash">{c.type} · {c.year}</span>
                    </p>
                    <h3 className="mt-3 text-[24px] md:text-[clamp(32px,3.4vw,58px)] leading-[0.95] font-medium tracking-[-0.04em] md:mt-4">
                      {c.name}
                    </h3>
                    <p className="mt-3 line-clamp-2 max-w-[400px] [html[data-vh640]_&]:max-md:hidden text-[15px] leading-[1.55] font-light text-mist md:mt-6 md:line-clamp-none md:text-[16px] md:leading-[1.6]">
                      {c.description}
                    </p>
                    <ul className="mt-6 hidden flex-wrap gap-2 md:flex" aria-label="Tecnologias">
                      {c.stack.map((tech) => (
                        <li key={tech} className="mono-label rounded-full border border-white/15 px-3 py-1.5 text-ash">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/trabalhos/${c.slug}`}
                      data-cursor="Ver case"
                      className="mono-label mt-5 inline-flex min-h-11 items-center gap-2 text-bone underline decoration-white/20 underline-offset-[6px] transition-colors hover:decoration-carmim-light md:mt-8"
                    >
                      Ver case completo <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            <div className="flex w-[88vw] shrink-0 flex-col justify-center px-6 md:w-[40vw] md:px-12">
              <p className="mono-label text-carmim-light">Próximo projeto</p>
              <p className="mt-4 text-[33px] md:text-[clamp(44px,4vw,68px)] leading-[1] font-medium tracking-[-0.05em] [font-family:var(--font-display)]">
                O seu<span className="text-carmim">.</span>
              </p>
              <div className="mt-8">
                <Link href="/#contato" className="btn-glow">
                  Iniciar projeto <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-6 top-[112px] z-10 md:hidden">
            <SectionLabel n="04" label="Trabalhos" desc="Sites e lojas feitos do zero." rule={false} />
            <h2 className="mt-3 text-[24px] leading-[1.05] font-medium tracking-[-0.042em]">
              Trabalhos recentes<span className="text-carmim">.</span>
            </h2>
          </div>

          <div
            className="mono-label pointer-events-none absolute inset-x-6 top-[84px] flex items-center gap-4 text-ash md:inset-x-12 md:top-auto md:bottom-6"
            aria-hidden="true"
          >
            <span className="md:hidden">Trabalhos</span>
            <span className="relative block h-px flex-1 overflow-hidden bg-white/10">
              <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-carmim-light" />
            </span>
            <span className="text-bone tabular-nums">
              <span ref={counter}>01</span> / {pad(cases.length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
