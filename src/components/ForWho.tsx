"use client";

import Link from "next/link";
import { useId, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import { segments, whatsappLink, type Segment } from "@/content/site";
import { gsap } from "@/lib/motion";
import { useIdleEffect } from "@/lib/useIdleEffect";
import { SectionLabel } from "./SectionLabel";

const pad = (n: number) => String(n).padStart(2, "0");
const LOT = segments.length;
const MESSAGE = "Oi! Vi a rua do site e quero colocar o meu negócio nela.";

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const reducedNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SIGN_OBJECT = new Set(["farmacia", "restaurante", "academia"]);

function Prop({ id, uid }: { id: string; uid: string }): ReactNode {
  switch (id) {
    case "barbearia":
      return (
        <g>
          <rect x="238" y="168" width="12" height="100" rx="6" className="shop-obj" />
          <circle cx="244" cy="162" r="6" className="shop-obj" />
          <circle cx="244" cy="274" r="6" className="shop-obj" />
          <clipPath id={`${uid}-pole`}>
            <rect x="238" y="168" width="12" height="100" rx="6" />
          </clipPath>
          <g clipPath={`url(#${uid}-pole)`}>
            <g className="pole-run">
              {Array.from({ length: 10 }, (_, k) => (
                <path key={k} d={`M236 ${140 + k * 16}L252 ${156 + k * 16}`} className="shop-obj" />
              ))}
            </g>
          </g>
        </g>
      );
    case "farmacia":
      return <path d="M62 90V108M53 99H71" className="shop-obj" strokeWidth="2.5" />;
    case "padaria":
      return (
        <g>
          <path d="M128 244c0-14 12-22 36-22s36 8 36 22c0 4-2 6-6 6h-60c-4 0-6-2-6-6Z" className="shop-obj" />
          <path d="M146 230l6 8M160 228l6 8M174 230l6 8" className="shop-obj" />
        </g>
      );
    case "clinica":
      return (
        <g>
          <path className="shop-obj heart-beat" d="M164 238c-20-14-30-24-30-34a14 14 0 0 1 30-6a14 14 0 0 1 30 6c0 10-10 20-30 34Z" />
          <path className="shop-obj pulse-line" d="M120 252H146l6-12 8 22 8-16 6 6H208" />
        </g>
      );
    case "petshop":
      return (
        <g>
          <ellipse cx="69" cy="246" rx="10" ry="8" className="shop-obj" />
          <circle cx="56" cy="232" r="3.5" className="shop-obj" />
          <circle cx="64" cy="224" r="3.5" className="shop-obj" />
          <circle cx="74" cy="224" r="3.5" className="shop-obj" />
          <circle cx="82" cy="232" r="3.5" className="shop-obj" />
        </g>
      );
    case "restaurante":
      return (
        <g>
          <circle cx="67" cy="99" r="9" className="shop-obj" />
          <circle cx="67" cy="99" r="5" className="shop-obj" />
          <path d="M50 89V109M47 89v6M53 89v6" className="shop-obj" />
          <path d="M85 89c4 4 4 10 0 14V109" className="shop-obj" />
        </g>
      );
    case "loja-roupas":
      return (
        <g>
          <path d="M164 188c0-3 6-3 6-7a5 5 0 1 0-10 0" className="shop-obj" />
          <path d="M164 188L140 204H188Z" className="shop-obj" />
          <path d="M146 210l-12 10 6 8 8-5v30h40v-30l8 5 6-8-12-10-8 4a12 8 0 0 1-28 0Z" className="shop-obj" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M50 99H78" className="shop-obj" />
          <path d="M54 90V108M74 90V108" className="shop-obj" strokeWidth="3" />
          <path d="M49 95V103M79 95V103" className="shop-obj" />
        </g>
      );
  }
}

function ShopSvg({ seg }: { seg: Segment }) {
  const uid = useId().replace(/:/g, "");
  const shifted = SIGN_OBJECT.has(seg.id);
  return (
    <svg viewBox="0 0 260 300" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
      <rect x="18" y="64" width="224" height="8" className="shop-line" />
      <path d="M30 72V300M230 72V300" className="shop-line" />
      <rect x="44" y="82" width="172" height="34" rx="3" className="shop-sign" />
      <text
        x={shifted ? 150 : 130}
        y="103"
        textAnchor="middle"
        className="shop-name text-[11px] md:text-[9.75px] [font-family:var(--font-mono)]"
      >
        {seg.sign}
      </text>
      <path d="M36 124H224L232 152H28Z" className="shop-line" />
      <path d="M73.6 124L68.8 152M111.2 124L109.6 152M148.8 124L150.4 152M186.4 124L191.2 152" className="shop-line" />
      <rect x="44" y="170" width="50" height="129" className="shop-line" />
      <circle cx="84" cy="236" r="2.5" className="shop-line" />
      <rect x="112" y="168" width="104" height="98" rx="2" className="shop-glow shop-glow-a" />
      <rect x="112" y="168" width="104" height="98" rx="2" className="shop-glow shop-glow-b" />
      <rect x="112" y="168" width="104" height="98" rx="2" className="shop-line" />
      <path d="M108 270H220" className="shop-line" />
      <Prop id={seg.id} uid={uid} />
    </svg>
  );
}

function Chat({ seg }: { seg: Segment }) {
  return (
    <div className="chat-card absolute bottom-[calc(100%-var(--co))] left-1/2 z-10 w-[var(--cw)] -translate-x-1/2 rounded-2xl border border-white/10 bg-void/70 p-3 backdrop-blur-md">
      <p className="mono-label border-b border-white/10 pb-2 text-ash">WhatsApp · 23:47</p>
      <div className="flex flex-col gap-2 pt-3">
        <p
          className="chat-in ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-carmim px-3 py-2 text-[length:var(--ct)] leading-[1.4] text-white"
          style={{ "--d": "0.1s" } as CSSProperties}
        >
          {seg.client}
        </p>
        <div className="grid">
          <p className="chat-typing glass-chip col-start-1 row-start-1 mr-auto flex h-9 items-center gap-1 rounded-2xl rounded-bl-sm px-4 [&>i]:size-1.5 [&>i]:rounded-full [&>i]:bg-bone">
            <i />
            <i />
            <i />
          </p>
          <p
            className="chat-in glass-chip col-start-1 row-start-1 mr-auto max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2 text-[length:var(--ct)] leading-[1.4] text-bone"
            style={{ "--d": "1.1s" } as CSSProperties}
          >
            {seg.robot}
          </p>
        </div>
      </div>
    </div>
  );
}

function Lamp() {
  return (
    <div aria-hidden="true" className="relative flex w-[18vw] shrink-0 items-end justify-center md:w-[8vw]">
      <div className="absolute bottom-[100px] size-[170px] rounded-full bg-[radial-gradient(circle,rgb(200_16_46/0.15),transparent_70%)] md:size-[220px]" />
      <svg viewBox="0 0 30 190" className="relative h-[190px] w-[30px] overflow-visible">
        <path d="M15 190V28" className="shop-line" />
        <path d="M15 28H24" className="shop-line" />
        <rect x="20" y="24" width="10" height="6" rx="2" className="shop-line" />
      </svg>
    </div>
  );
}

function Lot({ lit }: { lit: boolean }) {
  return (
    <div
      data-stop
      data-lit={lit ? "true" : "false"}
      className="shop relative flex w-[320px] shrink-0 snap-center flex-col items-center gap-3 md:w-[420px]"
    >
      <h3 className="text-heading-sm text-bone">
        Falta o seu<span className="text-carmim">.</span>
      </h3>
      <a
        href={whatsappLink(MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("para_quem", { segmento: "lote" })}
        className="btn-glow min-h-11 w-full justify-center py-[17px] text-center md:w-auto md:py-[14px]"
      >
        Colocar meu negócio na rua <span aria-hidden="true">→</span>
      </a>
      <Link href="/exemplos" className="mono-label inline-flex min-h-11 items-center text-ash underline-offset-4 transition-colors hover:text-bone hover:underline">
        Ver exemplos funcionando
      </Link>
      <svg viewBox="0 0 300 150" className="h-[150px] w-[300px] overflow-visible md:h-[193px] md:w-[386px]" aria-hidden="true">
        <path d="M10 80V150M29 80V150M48 80V150M67 80V150M86 80V150" className="shop-line" />
        <path d="M6 100H90M6 128H90" className="shop-line" />
        <rect x="100" y="30" width="190" height="52" rx="3" className="shop-sign" />
        <text x="195" y="60" textAnchor="middle" className="shop-name text-[11px] md:text-[9.75px] [font-family:var(--font-mono)]">
          SEU NEGÓCIO AQUI
        </text>
        <path d="M130 82V150M260 82V150" className="shop-line" />
      </svg>
    </div>
  );
}

function StreetHeader() {
  return (
    <>
      <SectionLabel n="03" label="Para quem" desc="Negócios que a gente atende." />
      <h2 className="display text-heading-lg mt-8">
        <span className="block">Uma rua inteira</span>
        <span className="block text-carmim">atendendo sozinha.</span>
      </h2>
      <p className="mt-8 max-w-[460px] text-body font-light text-mist">
        Barbearia, farmácia, padaria, academia. A porta fecha, o WhatsApp continua respondendo, a agenda enche e o estoque se ajeita sozinho.
      </p>
      <p className="mono-label mt-6 flex items-center gap-2 text-ash">
        <span aria-hidden="true">→</span>
        <span className="md:hidden">Role para andar pela rua</span>
        <span className="hidden md:inline">Role para descer a rua</span>
      </p>
    </>
  );
}

export function ForWho() {
  const reduced = useSyncExternalStore(subscribeMotion, reducedNow, () => false);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const lit = reduced ? "true" : "false";

  useIdleEffect(() => {
    const st = stage.current;
    const t = track.current;
    if (!st || !t || reduced) return;
    const stops = Array.from(t.querySelectorAll<HTMLElement>("[data-stop]"));
    let centers: number[] = [];
    let current = -1;
    const measure = () => {
      centers = stops.map((s) => s.offsetLeft + s.offsetWidth / 2);
    };
    const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
    const setLit = (i: number) => {
      if (i === current) return;
      stops.forEach((s, k) => s.setAttribute("data-lit", k === i ? "true" : "false"));
      current = i;
      if (progress.current) progress.current.style.opacity = i < LOT ? "1" : "0";
      if (i < LOT) {
        if (counter.current) counter.current.textContent = pad(i + 1);
        if (label.current) label.current.textContent = segments[i].sign;
      }
    };
    const ctx = gsap.context(() => {
      measure();
      setLit(0);
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: st,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          snap: {
            snapTo: (v: number) => {
              const d = distance() || 1;
              return centers.map((c) => Math.min(1, Math.max(0, (c - window.innerWidth / 2) / d))).reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
            },
            duration: { min: 0.3, max: 0.7 },
            delay: 0.05,
            ease: "power3.inOut",
          },
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: measure,
          onUpdate: (self) => {
            const center = self.progress * distance() + window.innerWidth / 2;
            let best = 0;
            let bestD = Infinity;
            centers.forEach((c, k) => {
              const d = Math.abs(c - center);
              if (d < bestD) [best, bestD] = [k, d];
            });
            setLit(best);
          },
        },
      });
    }, st);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="para-quem" data-form="off" aria-label="Uma rua inteira atendendo sozinha" className="py-24 md:py-36">
      <div className="px-4 md:px-12 lg:hidden">
        <StreetHeader />
      </div>

      <div ref={stage} data-street-stage
        className="street relative mt-10 h-[var(--h)] overflow-hidden [--g:0.25] md:[--g:0.22]"
        style={{ "--h": "max(100svh, 560px)" } as CSSProperties}>
        {!reduced && (
          <div
            ref={progress}
            className="mono-label pointer-events-none absolute inset-x-4 top-[88px] z-10 flex items-center gap-4 text-ash transition-opacity duration-200 md:inset-x-12 md:top-24 lg:top-auto lg:bottom-6"
            aria-hidden="true"
          >
            <span className="text-bone tabular-nums">
              <span ref={counter}>01</span> / {pad(LOT)}
            </span>
            <span ref={label} className="truncate text-carmim-light">
              {segments[0].sign}
            </span>
          </div>
        )}
        <div
          className={`h-full ${reduced ? "snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""}`}
        >
          <div
            ref={track}
            className="relative flex h-full w-max items-end pr-[calc(50vw-160px)] pb-[calc(var(--h)*var(--g))] pl-[calc(50vw-var(--sw)/2)] md:pr-[calc(50vw-210px)] md:pl-[calc(35vw-var(--sw)/2)] lg:pl-12"
          >
            <div aria-hidden="true" className="absolute inset-x-0 bottom-[calc(var(--h)*var(--g))] h-px bg-bone/15" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-[calc(var(--h)*var(--g)-10px)] border-t border-dashed border-bone/10" />
            <div className="mr-[4vw] hidden w-[26vw] max-w-[440px] shrink-0 flex-col self-center lg:flex">
              <StreetHeader />
            </div>
            {segments.map((seg, i) => (
              <div key={seg.id} className="contents">
                <div
                  data-stop
                  data-lit={i === 0 && !reduced ? "true" : lit}
                  className="shop relative h-[var(--sh)] w-[var(--sw)] shrink-0 snap-center"
                >
                  <ShopSvg seg={seg} />
                  <Chat seg={seg} />
                  <ul className="shop-tags absolute top-full left-1/2 mt-7 flex w-[340px] -translate-x-1/2 flex-wrap justify-center gap-2">
                    {seg.tags.map((tag) => (
                      <li key={tag} className="mono-label glass-chip rounded-full px-3 py-1.5 text-bone/70">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <Lamp />
              </div>
            ))}
            <Lot lit={reduced} />
          </div>
        </div>
      </div>

      <ul className="sr-only">
        {segments.map((seg) => (
          <li key={seg.id}>
            {seg.sign}. {seg.tags.join(", ")}. Cliente: {seg.client} Robô: {seg.robot}
          </li>
        ))}
      </ul>

      <p className="mono-label mt-8 px-4 text-ash md:px-12">Exemplos ilustrativos.</p>
    </section>
  );
}
