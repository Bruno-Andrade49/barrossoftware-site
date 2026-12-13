"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import { segments, whatsappLink, type Segment } from "@/content/site";
import { Observer } from "gsap/Observer";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { getLenis, isProgrammaticScroll } from "@/lib/lenis";
import { refreshWhenQuiet, useIdleEffect } from "@/lib/useIdleEffect";
import { SectionLabel } from "./SectionLabel";

gsap.registerPlugin(Observer);

const pad = (n: number) => String(n).padStart(2, "0");
const LOT = segments.length;
const MESSAGE = "Oi! Vi a rua do site e quero informatizar o meu negócio.";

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

const MONO = /(\{[^}]+\})/;

function Cells({ text }: { text: string }) {
  return (
    <>
      {text.split(MONO).map((part, i) =>
        part.startsWith("{") ? (
          <span key={i} className="tabular-nums [font-family:var(--font-mono)]">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

const titleCase = (v: string) => v.charAt(0) + v.slice(1).toLowerCase();

function Tabs({ id }: { id: string }) {
  const base =
    "relative z-10 flex h-8 items-center justify-center gap-1.5 text-[11px] tracking-[0.12em] uppercase before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-['']";
  return (
    <div
      role="tablist"
      aria-label="Ver a conversa ou o sistema"
      className="card-tabs relative col-start-1 row-start-1 mb-2 grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:hidden"
    >
      <span aria-hidden="true" className="tab-ind absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white/10 transition-transform duration-300 ease-out" />
      <button type="button" role="tab" id={`tab-chat-${id}`} data-tab="chat" aria-selected="true" aria-controls={`chat-${id}`} className={`mono-label ${base}`}>
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />
        </svg>
        WhatsApp
        <span aria-hidden="true" className="tab-bar pointer-events-none absolute bottom-[2px] left-[22%] h-0.5 w-[56%] origin-left rounded-full bg-carmim" />
      </button>
      <button type="button" role="tab" id={`tab-panel-${id}`} data-tab="panel" aria-selected="false" aria-controls={`panel-${id}`} className={`mono-label ${base}`}>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-carmim" />
        Sistema
        <span aria-hidden="true" className="tab-bar pointer-events-none absolute bottom-[2px] left-[22%] h-0.5 w-[56%] origin-left rounded-full bg-carmim" />
      </button>
    </div>
  );
}

function Cards({ seg }: { seg: Segment }) {
  const chat = seg.chat;
  const box =
    "rounded-[20px] border border-white/10 bg-void/90 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_24px_60px_-24px_rgb(200_16_46/0.45)] max-md:bg-void pointer-fine:backdrop-blur-md col-start-1 row-start-2 max-md:self-start";
  return (
    <div className={`cards absolute bottom-[calc(100%-var(--co))] left-1/2 z-10 grid max-md:static max-md:order-1 max-md:mb-[calc(var(--co)*-1)] max-md:mt-auto max-md:min-h-0 max-md:shrink-0 max-md:translate-x-0 max-md:content-end w-[var(--cw)] grid-cols-[minmax(0,1fr)] -translate-x-1/2 ${chat ? "md:-translate-x-[calc(50%+146px)] lg:-translate-x-1/2" : "md:-translate-x-1/2"}`}>
      {chat && <Tabs id={seg.id} />}
      {chat && (
      <div id={`chat-${seg.id}`} role="tabpanel" aria-labelledby={`tab-chat-${seg.id}`} className={`chat-card ${box}`}>
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-carmim/15 text-[13px] leading-none font-medium text-carmim-light [font-family:var(--font-display)]">
            {seg.sign.charAt(0)}
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-[13px] leading-none text-bone">{titleCase(seg.sign)}</span>
            <span className="flex items-center gap-1.5 text-[11px] leading-none text-ash">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-carmim" />
              online
            </span>
          </span>
          <span className="mono-label ml-auto text-[11px] text-ash">23:47</span>
        </div>
        <div className="flex flex-col gap-2 pt-3">
          <p
            className="chat-in ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-carmim px-3 py-2 text-[length:var(--ct)] leading-[1.4] text-white"
            style={{ "--d": "0.1s" } as CSSProperties}
          >
            {chat.client}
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
              {chat.robot}
            </p>
          </div>
          <p className="chat-in mono-label -mt-1 text-right text-[11px] leading-none text-ash" style={{ "--d": "1.1s" } as CSSProperties}>
            23:47 <span aria-hidden="true" className="text-carmim-light">✓✓</span>
          </p>
        </div>
      </div>
      )}
      {chat && <span aria-hidden="true" className="panel-link absolute top-[58px] left-full hidden w-8 border-t border-dashed border-carmim/40 md:block" />}
      <div
        id={`panel-${seg.id}`}
        role="tabpanel"
        aria-labelledby={chat ? `tab-panel-${seg.id}` : undefined}
        data-solo={chat ? undefined : "true"}
        className={`panel-card ${box} ${chat ? "md:absolute md:bottom-0 md:left-[calc(100%+32px)] md:w-[260px]" : ""}`}
      >
        <p className="mono-label flex items-start gap-2 max-[399px]:tracking-[0.06em] border-b border-white/10 pb-2 text-ash">
          <span className="sys-dot mt-[3px] size-1.5 shrink-0 rounded-full bg-carmim" />
          <span className="text-balance">Sistema · {seg.panel.title}</span>
          <span className="ml-auto shrink-0 text-[11px] text-carmim-light">AO VIVO</span>
        </p>
        <ul className="flex flex-col gap-1 pt-2 text-[length:var(--rt)] text-bone/80">
          {seg.panel.rows.map((row, i) => (
            <li
              key={row}
              className={`block min-h-7 rounded-sm py-[5px] pr-1 pl-2 leading-[18px] ${i === seg.panel.hot ? "row-hot" : ""}`}
            >
              <Cells text={row} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Lamp() {
  return (
    <div aria-hidden="true" className="relative flex w-[18vw] shrink-0 items-end justify-center max-md:mb-[calc(var(--bot)+var(--tr)+12px)] md:w-[8vw]">
      <div className="absolute bottom-[100px] size-[170px] rounded-full bg-[radial-gradient(circle,rgb(200_16_46/0.15),transparent_70%)] max-md:hidden md:size-[220px]" />
      <svg viewBox="0 0 30 190" className="relative h-[190px] w-[30px] overflow-visible max-md:hidden">
        <path d="M15 190V28" className="shop-line" />
        <path d="M15 28H24" className="shop-line" />
        <rect x="20" y="24" width="10" height="6" rx="2" className="shop-line" />
      </svg>
    </div>
  );
}

function BlueprintShop() {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative h-[var(--sh)] w-[var(--sw)] shrink-0">
      <svg viewBox="0 0 260 300" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <ellipse cx="130" cy="99" rx="104" ry="30" className="bp-glow" fill={`url(#${uid}-glow)`} />
        <defs>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0" stopColor="rgb(200 16 46)" stopOpacity="0.45" />
            <stop offset="1" stopColor="rgb(200 16 46)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="18" y="64" width="224" height="8" className="bp" />
        <path d="M30 72V300M230 72V300" className="bp" />
        <rect x="44" y="82" width="172" height="34" rx="3" className="bp" />
        <rect x="128" y="90" width="3.5" height="18" rx="1" className="bp-caret" />
        <path d="M36 124H224L232 152H28Z" className="bp" />
        <path d="M73.6 124L68.8 152M111.2 124L109.6 152M148.8 124L150.4 152M186.4 124L191.2 152" className="bp" />
        <rect x="44" y="170" width="50" height="129" className="bp" />
        <circle cx="84" cy="236" r="2.5" className="bp" />
        <rect x="112" y="168" width="104" height="98" rx="2" className="bp" />
        <path d="M108 270H220" className="bp" />
      </svg>
    </div>
  );
}

function Lot({ lit }: { lit: boolean }) {
  return (
    <div
      data-stop
      data-lit={lit ? "true" : "false"}
      className="shop relative flex w-[320px] shrink-0 snap-center flex-col items-center gap-3 max-md:mb-[calc(var(--bot)+var(--tr)+12px)] md:w-[420px]"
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
        Informatizar meu negócio <span aria-hidden="true">→</span>
      </a>
      <Link href="/exemplos" className="mono-label inline-flex min-h-11 items-center text-ash underline-offset-4 transition-colors hover:text-bone hover:underline">
        Ver exemplos funcionando
      </Link>
      <BlueprintShop />
    </div>
  );
}

function StreetHeader() {
  return (
    <>
      <SectionLabel n="03" label="Para quem" desc="Negócios que a gente atende." />
      <h2 className="display text-heading-lg mt-8 lg:text-[clamp(44px,5vw,78px)]">
        <span className="block">Uma rua inteira</span>
        <span className="block text-carmim">atendendo sozinha.</span>
      </h2>
      <p className="mt-8 max-w-[460px] text-body font-light text-mist">
        Barbearia, farmácia, padaria, academia. A porta fecha, o WhatsApp responde e o sistema organiza sozinho: agenda, estoque, pedidos e cobrança.
      </p>
      <p className="mono-label mt-6 flex items-center gap-2 text-ash">
        <span aria-hidden="true">→</span>
        <span className="md:hidden">Role ou arraste para andar pela rua</span>
        <span className="hidden md:inline">Role para descer a rua</span>
      </p>
    </>
  );
}

export function ForWho() {
  const reduced = useSyncExternalStore(subscribeMotion, reducedNow, () => false);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const lit = reduced ? "true" : "false";

  useLayoutEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t || reduced) return;
    let lastW = -1;
    let lastH = 0;
    let lastIW = -1;
    const apply = (width: number, height: number) => {
      if (width === lastW && window.innerWidth === lastIW && Math.abs(height - lastH) < 150) return;
      lastW = width;
      lastH = height;
      lastIW = window.innerWidth;
      w.style.setProperty("--dist", `${Math.max(0, t.scrollWidth - window.innerWidth)}px`);
    };
    apply(t.offsetWidth, t.offsetHeight);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      const before = lastW;
      apply(t.offsetWidth, t.offsetHeight);
      if (lastW !== before) refreshWhenQuiet();
    });
    ro.observe(t);
    const onResize = () => {
      if (window.innerWidth === lastIW) return;
      apply(t.offsetWidth, t.offsetHeight);
      refreshWhenQuiet();
    };
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  useLayoutEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const lists = Array.from(root.querySelectorAll<HTMLElement>(".shop-tags"));
    const phone = window.matchMedia("(max-width: 767px)");
    const check = () => {
      lists.forEach((l) => {
        l.dataset.overflow = String(phone.matches && l.scrollWidth > l.clientWidth + 1);
      });
    };
    check();
    const ro = new ResizeObserver(check);
    lists.forEach((l) => {
      ro.observe(l);
      Array.from(l.children).forEach((c) => ro.observe(c));
    });
    document.fonts?.ready.then(check);
    window.addEventListener("resize", check, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  useIdleEffect(() => {
    const st = wrap.current;
    const t = track.current;
    if (!st || !t || reduced) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const stops = Array.from(t.querySelectorAll<HTMLElement>("[data-stop]"));
    let centers: number[] = [];
    let current = -1;
    const measure = () => {
      centers = stops.map((s) => s.offsetLeft + s.offsetWidth / 2);
      pts = computePoints();
    };
    const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
    let pts: number[] = [];
    const computePoints = () => {
      const d = distance() || 1;
      const out = centers.map((c) => Math.min(1, Math.max(0, (c - window.innerWidth / 2) / d)));
      const n = out.length;
      let a = 1;
      while (a < n && out[a] <= 0.0001) a++;
      if (a > 1 && a < n) {
        const hi = out[a];
        for (let i = 1; i < a; i++) out[i] = (hi * i) / a;
      }
      let b = n - 2;
      while (b >= 0 && out[b] >= 0.9999) b--;
      if (b >= 0 && b < n - 2) {
        const lo = out[b];
        const m = n - 1 - b;
        for (let j = 1; j <= m; j++) out[b + j] = lo + ((1 - lo) * j) / m;
      }
      return out;
    };
    const stopPoints = () => pts;
    const nearest = (v: number) => {
      const points = stopPoints();
      let n = 0;
      points.forEach((pt, k) => {
        if (Math.abs(pt - v) < Math.abs(points[n] - v)) n = k;
      });
      return n;
    };
    let timer = 0;
    let anchor = 0;
    let startV = 0;
    let pin: ScrollTrigger | undefined;
    const onStart = () => {
      anchor = Math.max(0, current);
      startV = pin?.progress ?? 0;
    };
    ScrollTrigger.addEventListener("scrollStart", onStart);
    const sync = (s: HTMLElement | undefined, view: string, hold: number) => {
      if (!s) return;
      s.setAttribute("data-view", view);
      s.setAttribute("data-tick", s.getAttribute("data-tick") === "1" ? "0" : "1");
      s.style.setProperty("--hold", `${hold}ms`);
      s.querySelectorAll<HTMLElement>("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === view)));
    };
    const setView = (i: number, view: string, hold: number) => {
      window.clearTimeout(timer);
      sync(stops[i], view, hold);
      timer = window.setTimeout(() => setView(i, view === "chat" ? "panel" : "chat", 2500), hold);
    };
    const onDot = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-tab]");
      if (!b || current < 0 || current >= LOT) return;
      const v = b.dataset.tab === "panel" ? "panel" : "chat";
      setView(current, v, 4000);
    };
    t.addEventListener("click", onDot);
    const setLit = (i: number) => {
      if (i === current && stops[i]?.getAttribute("data-lit") === "true") return;
      stops.forEach((s, k) => {
        s.setAttribute("data-lit", k === i ? "true" : "false");
        sync(s, "chat", 2000);
      });
      current = i;
      window.clearTimeout(timer);
      if (i < LOT && segments[i].chat) timer = window.setTimeout(() => setView(i, "panel", 2500), 2000);
      if (progress.current) progress.current.style.opacity = i < LOT ? "1" : "0";
      if (i < LOT) {
        if (counter.current) counter.current.textContent = pad(i + 1);
        if (label.current) label.current.textContent = segments[i].sign;
      }
    };
    let swipe: Observer | undefined;
    let stopSettle = () => {};
    const ctx = gsap.context(() => {
      measure();
      setLit(0);
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: st,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          snap: coarse ? undefined : {
            snapTo: (v: number) => {
              const points = stopPoints();
              let n = nearest(v);
              const dir = Math.abs(v - startV) > 0.003 ? Math.sign(v - startV) : 0;
              if (dir > 0 && points[n] < v - 0.0001) n = Math.min(points.length - 1, n + 1);
              if (dir < 0 && points[n] > v + 0.0001) n = Math.max(0, n - 1);
              if (isProgrammaticScroll() || v <= 0.01 || v >= 0.99) return v;
              const here = points[anchor];
              const up = points.findIndex((pt, k) => k > anchor && pt > here + 0.0001);
              const down = points.findLastIndex((pt, k) => k < anchor && pt < here - 0.0001);
              const hi = up < 0 ? anchor : up;
              const lo = down < 0 ? anchor : down;
              return points[Math.min(hi, Math.max(lo, n))];
            },
            inertia: false,
            duration: { min: 0.3, max: 0.7 },
            delay: 0.05,
            ease: "power3.inOut",
          },
          invalidateOnRefresh: true,
          onRefresh: measure,
          onLeaveBack: () => setLit(0),
          onUpdate: (self) => setLit(nearest(self.progress)),
        },
      });
      pin = tween.scrollTrigger;
      let stepped = false;
      const go = (dir: 1 | -1) => {
        if (stepped) return;
        stepped = true;
        const trigger = tween.scrollTrigger;
        const target = Math.min(LOT, Math.max(0, current + dir));
        if (!trigger || target === current) return;
        window.scrollTo({ top: trigger.start + stopPoints()[target] * (trigger.end - trigger.start), behavior: "smooth" });
      };
      swipe = Observer.create({
        target: stage.current,
        type: "touch",
        ignore: ".shop-tags",
        tolerance: 30,
        lockAxis: true,
        onPress: () => {
          stepped = false;
        },
        onLeft: () => go(1),
        onRight: () => go(-1),
      });
      if (coarse) {
        const trigger = tween.scrollTrigger;
        let debounce = 0;
        let settling = false;
        let down = false;
        let touched = false;
        const settle = () => {
          if (!trigger || down || settling || isProgrammaticScroll() || !touched) return;
          touched = false;
          const span = trigger.end - trigger.start;
          const p = (window.scrollY - trigger.start) / span;
          if (p <= 0.001 || p >= 0.999) return;
          const points = stopPoints();
          const n = nearest(p);
          const target = trigger.start + points[n] * span;
          if (Math.abs(target - window.scrollY) < 2) return;
          settling = true;
          const done = () => {
            settling = false;
          };
          window.setTimeout(done, 520);
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(target, { duration: 0.45, easing: (x) => 1 - Math.pow(1 - x, 3), lock: false });
          else window.scrollTo({ top: target, behavior: "smooth" });
        };
        const queue = () => {
          window.clearTimeout(debounce);
          if (!settling) debounce = window.setTimeout(settle, 150);
        };
        const onDown = () => {
          down = true;
          window.clearTimeout(debounce);
          if (settling) {
            settling = false;
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(window.scrollY, { immediate: true });
            else window.scrollTo({ top: window.scrollY, behavior: "instant" });
          }
        };
        const onUp = () => {
          down = false;
          touched = true;
          queue();
        };
        const supportsEnd = "onscrollend" in window;
        if (supportsEnd) window.addEventListener("scrollend", queue);
        else window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("touchstart", onDown, { passive: true });
        window.addEventListener("touchend", onUp, { passive: true });
        window.addEventListener("touchcancel", onUp, { passive: true });
        stopSettle = () => {
          window.clearTimeout(debounce);
          window.removeEventListener("scrollend", queue);
          window.removeEventListener("scroll", queue);
          window.removeEventListener("touchstart", onDown);
          window.removeEventListener("touchend", onUp);
          window.removeEventListener("touchcancel", onUp);
        };
      }
    }, st);
    return () => {
      stopSettle();
      window.clearTimeout(timer);
      swipe?.kill();
      ScrollTrigger.removeEventListener("scrollStart", onStart);
      t.removeEventListener("click", onDot);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section id="para-quem" data-form="off" aria-label="Uma rua inteira atendendo sozinha" className="py-24 md:py-36">
      <div className="px-4 md:px-12 lg:hidden">
        <StreetHeader />
      </div>

      <div ref={wrap} className="street street-wrap mt-10" style={{ "--n": LOT } as CSSProperties}>
        <div ref={stage} data-street-stage
          className={`sticky top-0 h-[var(--h)] overflow-hidden max-md:flex max-md:flex-col max-md:pt-[var(--pt)] ${reduced ? "" : "touch-pan-y"}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--bot)+var(--tr)+12px)] z-[5] h-[var(--sh)] bg-[linear-gradient(to_right,var(--color-void),transparent_14%,transparent_86%,var(--color-void))] md:hidden"
          />
          {!reduced && (
            <div
              ref={progress}
              className="mono-label pointer-events-none absolute inset-x-4 top-[var(--pt)] z-10 flex items-center gap-4 text-ash transition-opacity duration-200 max-md:static max-md:mx-4 max-md:mb-4 max-md:shrink-0 md:inset-x-12 md:top-24 lg:top-auto lg:bottom-6"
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
            className={`h-full max-md:min-h-0 max-md:flex-1 ${reduced ? "snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""}`}
          >
            <div
              ref={track}
              className="relative flex h-full w-max items-end pr-[calc(50vw-160px)] pb-[calc(var(--h)*var(--g))] pl-[calc(50vw-var(--sw)/2)] max-md:pb-0 md:pr-[calc(50vw-210px)] md:pl-[calc(max(35vw,302px)-var(--sw)/2)] lg:pl-12"
            >
              <div aria-hidden="true" className="absolute inset-x-0 bottom-[calc(var(--h)*var(--g))] max-md:bottom-[calc(var(--bot)+var(--tr)+12px)] h-px bg-bone/15" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-[calc(var(--h)*var(--g)-10px)] max-md:bottom-[calc(var(--bot)+var(--tr)+2px)] border-t border-dashed border-bone/10" />
              <div className="mr-[4vw] hidden w-[26vw] max-w-[440px] shrink-0 flex-col self-center pt-24 lg:flex">
                <StreetHeader />
              </div>
              {segments.map((seg, i) => (
                <div key={seg.id} className="contents">
                  <div
                    data-stop
                    data-lit={i === 0 && !reduced ? "true" : lit}
                    className="shop relative w-[var(--sw)] shrink-0 snap-center max-md:flex max-md:h-full max-md:flex-col max-md:items-center max-md:pb-[var(--bot)] md:h-[var(--sh)]"
                  >
                    <div className="relative max-md:order-2 max-md:min-h-[var(--shmin)] max-md:w-full max-md:flex-[0_1_var(--sh)] md:contents">
                      <ShopSvg seg={seg} />
                    </div>
                    <Cards seg={seg} />
                    <ul className="shop-tags absolute top-full left-1/2 mt-7 flex w-[340px] -translate-x-1/2 flex-wrap justify-center gap-2 max-md:gap-1.5 max-md:static max-md:w-[min(340px,calc(100vw-32px))] max-md:order-3 max-md:mt-3 max-md:h-[var(--tr)] max-md:shrink-0 max-md:translate-x-0 max-md:flex-nowrap max-md:justify-start max-md:content-start max-md:items-start max-md:overflow-x-auto max-md:snap-x max-md:snap-proximity max-md:touch-pan-x max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
                      {seg.tags.map((tag) => (
                        <li key={tag} className="mono-label glass-chip max-md:shrink-0 max-md:snap-center max-md:first:ml-auto max-md:last:mr-auto max-md:whitespace-nowrap rounded-full px-3 py-1.5 text-bone/70 max-[359px]:px-2 max-[359px]:py-1 max-[359px]:tracking-[0.02em]">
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
      </div>

      <ul className="sr-only">
        {segments.map((seg) => (
          <li key={seg.id}>
            {seg.sign}. {seg.tags.join(", ")}. {seg.chat ? `Cliente: ${seg.chat.client} Robô: ${seg.chat.robot} ` : ""}Sistema, {seg.panel.title}: {seg.panel.rows.join("; ").replace(/[{}]/g, "")}
          </li>
        ))}
      </ul>

      <p className="mono-label mt-8 px-4 text-ash md:px-12">Exemplos ilustrativos.</p>
    </section>
  );
}
