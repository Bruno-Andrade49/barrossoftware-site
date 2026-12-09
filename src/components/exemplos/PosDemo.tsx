"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";
import { SplitHeading } from "../SplitHeading";

type Pay = "pix" | "dinheiro";
type Product = { id: string; name: string; initials: string; tile: string; price: number; stock: number; start: number };
type Order = { n: string; origin: string; done: boolean; items: string[]; total: number; extra?: string };
type State = {
  products: Product[];
  cart: Record<string, number>;
  pay: Pay;
  cash: { total: number; sales: number; pix: number; money: number };
  orders: Order[];
  nextOrder: number;
  /** vendas finalizadas nesta sessão (soma na barra das 20h) */
  extraSales: number;
  /** produto -> número da venda que baixou o estoque (dispara o brilho da linha) */
  flash: Record<string, number>;
  notice: number;
};
type Action =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "pay"; pay: Pay }
  | { type: "finish" }
  | { type: "conclude" }
  | { type: "reset" };

const product = (id: string, name: string, initials: string, tile: string, price: number, stock: number): Product => ({
  id,
  name,
  initials,
  tile,
  price,
  stock,
  start: stock,
});

const initial: State = {
  products: [
    product("ninho", "Bolo de pote Ninho", "BN", "bg-carmim text-bone", 12, 14),
    product("brigadeiro", "Brigadeiro gourmet", "BG", "bg-ember text-[#0d0d0f]", 3, 38),
    product("cookie", "Cookie recheado", "CR", "bg-mist text-void", 8, 4),
    product("torta", "Torta de limão (fatia)", "TL", "bg-bone text-void", 10, 6),
  ],
  cart: {},
  pay: "pix",
  cash: { total: 486, sales: 23, pix: 342, money: 144 },
  orders: [
    {
      n: "042",
      origin: "WhatsApp",
      done: false,
      items: ["2x Bolo de pote Ninho", "6x Brigadeiro gourmet"],
      total: 42,
      extra: "Entrega · Pix",
    },
    { n: "041", origin: "Balcão", done: true, items: ["1x Torta de limão (fatia)"], total: 10 },
  ],
  nextOrder: 43,
  extraSales: 0,
  flash: {},
  notice: 0,
};

const hours = [
  { h: "14h", v: 2 },
  { h: "15h", v: 3 },
  { h: "16h", v: 2 },
  { h: "17h", v: 4 },
  { h: "18h", v: 3 },
  { h: "19h", v: 5 },
  { h: "20h", v: 4 },
];

const cartTotal = (s: State) => s.products.reduce((sum, p) => sum + p.price * (s.cart[p.id] ?? 0), 0);

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "add": {
      const p = s.products.find((x) => x.id === a.id);
      const qty = s.cart[a.id] ?? 0;
      if (!p || qty >= p.stock) return s;
      return { ...s, cart: { ...s.cart, [a.id]: qty + 1 } };
    }
    case "remove": {
      const qty = s.cart[a.id] ?? 0;
      if (qty <= 0) return s;
      return { ...s, cart: { ...s.cart, [a.id]: qty - 1 } };
    }
    case "pay":
      return { ...s, pay: a.pay };
    case "finish": {
      const total = cartTotal(s);
      if (total <= 0) return s;
      const sale = s.notice + 1;
      const flash = { ...s.flash };
      const items: string[] = [];
      for (const p of s.products) {
        const q = s.cart[p.id] ?? 0;
        if (q > 0) {
          flash[p.id] = sale;
          items.push(`${q}x ${p.name}`);
        }
      }
      return {
        ...s,
        products: s.products.map((p) => ({ ...p, stock: p.stock - (s.cart[p.id] ?? 0) })),
        cart: {},
        cash: {
          total: s.cash.total + total,
          sales: s.cash.sales + 1,
          pix: s.cash.pix + (s.pay === "pix" ? total : 0),
          money: s.cash.money + (s.pay === "dinheiro" ? total : 0),
        },
        orders: [
          { n: String(s.nextOrder).padStart(3, "0"), origin: "Balcão", done: true, items, total },
          ...s.orders,
        ],
        nextOrder: s.nextOrder + 1,
        extraSales: s.extraSales + 1,
        flash,
        notice: sale,
      };
    }
    case "conclude":
      return { ...s, orders: s.orders.map((o) => (o.n === "042" ? { ...o, done: true } : o)) };
    case "reset":
      return initial;
  }
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const money = (n: number) => brl.format(n).replace(/ /g, " ");

/** Número que sobe (ou desce) até o novo valor em ~600ms; sem animação com reduced-motion. */
function useCountUp(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    let id = 0;
    if (prefersReducedMotion()) {
      from.current = value;
      id = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(id);
    }
    const a = from.current;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 600);
      const v = a + (value - a) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      setShown(v);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [value]);
  return Math.round(shown);
}

type Tab = "venda" | "estoque" | "pedidos";
const tabs: { id: Tab; label: string }[] = [
  { id: "venda", label: "Venda" },
  { id: "estoque", label: "Estoque" },
  { id: "pedidos", label: "Pedidos" },
];

const panel = "rounded-[24px] border border-white/10 bg-surface p-5 md:p-6";
const chip = "mono-label rounded-full border px-3 py-1.5 text-[11px]";

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className={`${chip} border-carmim text-carmim-light`}>Esgotado</span>;
  if (stock <= 3) return <span className={`${chip} border-ember/60 text-ember`}>Acabando</span>;
  return null;
}

function HoursChart({ extra }: { extra: number }) {
  const values = hours.map((x, i) => (i === hours.length - 1 ? x.v + extra : x.v));
  const max = Math.max(12, ...values);
  const H = 64;
  return (
    <figure className="min-w-0">
      <figcaption className="mono-label text-ash">Vendas por hora</figcaption>
      <svg
        viewBox="0 0 280 90"
        role="img"
        aria-label={`Vendas por hora, das 14h às 20h. Às 20h: ${values[values.length - 1]} vendas.`}
        className="mt-2 h-auto w-full max-w-[320px] text-ash"
      >
        {values.map((v, i) => {
          const h = Math.max(2, (v / max) * H);
          const last = i === values.length - 1;
          return (
            <g key={hours[i].h}>
              <rect
                x={i * 40 + 6}
                width={28}
                rx={4}
                style={{ y: H - h, height: h, transition: "y 0.6s ease, height 0.6s ease" }}
                className={last ? "fill-carmim" : "fill-current opacity-40"}
              />
              <text x={i * 40 + 20} y={82} textAnchor="middle" fontSize={9} fill="currentColor" className="font-mono">
                {hours[i].h}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function PosDemo() {
  const [s, dispatch] = useReducer(reducer, initial);
  const [tab, setTab] = useState<Tab>("venda");
  const [showNotice, setShowNotice] = useState(false);
  const total = cartTotal(s);
  const shownTotal = useCountUp(s.cash.total);
  const lines = s.products.filter((p) => (s.cart[p.id] ?? 0) > 0);

  // A confirmação some sozinha depois de alguns segundos
  useEffect(() => {
    if (!s.notice) return;
    const t = window.setTimeout(() => setShowNotice(false), 2500);
    return () => clearTimeout(t);
  }, [s.notice]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  const finish = () => {
    dispatch({ type: "finish" });
    setShowNotice(true);
  };

  return (
    <section id="sistema" className="scroll-mt-20 px-4 py-20 md:px-12 md:py-28" aria-labelledby="sistema-titulo">
      <Reveal className="flex flex-col">
        <SectionLabel n="02" label="Caixa e estoque" desc="O painel da Doce Fornada, com dados inventados." />
        <SplitHeading id="sistema-titulo" className="mt-8 text-[clamp(36px,5vw,80px)]">
          Cada venda baixa o estoque <em>sozinha.</em>
        </SplitHeading>
        <p className="mt-8 max-w-[560px] text-[17px] leading-[1.6] font-light text-mist">
          Toque nos produtos para fazer uma venda de teste. Nada é salvo: é só um exemplo.
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-6">
        {/* Caixa do dia */}
        <section
          className={`${panel} relative overflow-hidden bg-[radial-gradient(60%_120%_at_0%_0%,rgb(200_16_46/0.14),transparent_70%)]`}
          aria-label="Caixa do dia"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="mono-label text-carmim-light">Caixa do dia</h3>
                <p className="display mt-2 text-[clamp(40px,6vw,64px)] text-bone" aria-label={money(s.cash.total)}>
                  {money(shownTotal)}
                </p>
              </div>
              <dl className="mono-label grid grid-cols-3 gap-x-6 gap-y-2 text-ash">
                <div>
                  <dt>Vendas</dt>
                  <dd className="mt-1 text-bone">{s.cash.sales}</dd>
                </div>
                <div>
                  <dt>Pix</dt>
                  <dd className="mt-1 text-bone">{money(s.cash.pix)}</dd>
                </div>
                <div>
                  <dt>Dinheiro</dt>
                  <dd className="mt-1 text-bone">{money(s.cash.money)}</dd>
                </div>
              </dl>
            </div>
            <HoursChart extra={s.extraSales} />
          </div>
        </section>

        {/* Abas (celular) */}
        <div role="tablist" aria-label="Seções do painel" className="grid grid-cols-3 gap-2 md:hidden">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`painel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onKeyDown={(e) => onTabKey(e, i)}
              onClick={() => setTab(t.id)}
              className={`mono-label rounded-full border px-3 py-3 transition-colors ${
                tab === t.id ? "border-carmim bg-carmim text-bone" : "border-white/15 text-ash"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:items-start xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1fr)]">
          {/* Venda + Cupom (no xl cada um vira uma coluna) */}
          <div
            id="painel-venda"
            role="tabpanel"
            aria-labelledby="tab-venda"
            className={`${tab === "venda" ? "flex" : "hidden"} min-w-0 flex-col gap-6 md:flex xl:contents`}
          >
            <section className={`${panel} min-w-0`} aria-label="Nova venda">
              <h3 className="mono-label text-carmim-light">Nova venda</h3>
              <ul className="mt-5 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
                {s.products.map((p) => {
                  const qty = s.cart[p.id] ?? 0;
                  const out = p.stock === 0;
                  return (
                    <li
                      key={p.id}
                      className={`flex min-w-0 flex-col gap-3 rounded-2xl border bg-void/40 p-3 transition-colors ${
                        qty ? "border-carmim" : "border-white/10"
                      } ${out ? "opacity-60" : ""}`}
                    >
                      <button
                        type="button"
                        onClick={() => dispatch({ type: "add", id: p.id })}
                        disabled={out || qty >= p.stock}
                        aria-label={`Adicionar ${p.name}, ${money(p.price)}`}
                        className="flex min-w-0 items-center gap-3 text-left disabled:cursor-not-allowed"
                      >
                        <span
                          aria-hidden="true"
                          className={`grid size-14 shrink-0 place-items-center rounded-xl text-[18px] font-semibold [font-family:var(--font-display)] ${p.tile}`}
                        >
                          {p.initials}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14px] leading-[1.25] text-bone">{p.name}</span>
                          <span className="mono-label mt-1 block text-ash">{money(p.price)}</span>
                        </span>
                      </button>
                      <div className="flex items-center justify-between gap-2">
                        <StockBadge stock={p.stock} />
                        <div className="ml-auto flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "remove", id: p.id })}
                            disabled={qty === 0}
                            aria-label={`Remover ${p.name}`}
                            className="mono-label grid size-9 place-items-center rounded-full border border-white/15 text-ash transition-colors hover:text-bone disabled:opacity-30"
                          >
                            −
                          </button>
                          <span className="mono-label w-6 text-center text-bone" aria-label={`Quantidade: ${qty}`}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "add", id: p.id })}
                            disabled={out || qty >= p.stock}
                            aria-label={`Mais um ${p.name}`}
                            className="mono-label grid size-9 place-items-center rounded-full border border-white/15 text-ash transition-colors hover:text-bone disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Cupom */}
            <section className={`${panel} min-w-0`} aria-label="Cupom da venda">
              <h3 className="mono-label text-carmim-light">Cupom</h3>
              <div className="mt-5 rounded-2xl border border-dashed border-white/20 p-4 font-mono text-[13px] text-bone">
                {lines.length === 0 ? (
                  <p className="py-4 text-center text-ash">Toque nos produtos para começar.</p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {lines.map((p) => (
                      <li key={p.id} className="flex items-baseline gap-2">
                        <span className="min-w-0">
                          {s.cart[p.id]}x {p.name}
                        </span>
                        <span aria-hidden="true" className="mb-1 min-w-4 flex-1 border-b border-dotted border-white/30" />
                        <span className="shrink-0">{money(p.price * s.cart[p.id])}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <hr className="my-4 border-t border-dashed border-white/20" />
                <p className="flex justify-between text-[15px] font-semibold">
                  <span>TOTAL</span>
                  <span>{money(total)}</span>
                </p>
              </div>

              <fieldset className="mt-5">
                <legend className="mono-label text-ash">Pagamento</legend>
                <div className="mt-3 flex gap-2">
                  {(["pix", "dinheiro"] as const).map((p) => (
                    <label
                      key={p}
                      className={`${chip} flex-1 cursor-pointer text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-carmim-light ${
                        s.pay === p ? "border-carmim bg-carmim text-bone" : "border-white/15 text-ash"
                      }`}
                    >
                      <input
                        type="radio"
                        name="pagamento"
                        value={p}
                        checked={s.pay === p}
                        onChange={() => dispatch({ type: "pay", pay: p })}
                        className="sr-only"
                      />
                      {p === "pix" ? "Pix" : "Dinheiro"}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="button"
                onClick={finish}
                disabled={total === 0}
                className="btn-glow mt-6 w-full justify-center py-[16px] disabled:cursor-not-allowed disabled:opacity-40 max-md:hidden"
              >
                Finalizar venda
              </button>
              <p className="mono-label mt-3 min-h-[1.5em] text-carmim-light" aria-live="polite">
                {showNotice ? "Venda registrada ✓" : ""}
              </p>
            </section>

            {/* Barra fixa no celular */}
            {total > 0 && (
              <div className="sticky bottom-3 z-20 flex items-center justify-between gap-3 rounded-full border border-white/15 bg-surface py-2 pr-2 pl-5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.8)] md:hidden">
                <span className="mono-label text-bone">Total {money(total)}</span>
                <button type="button" onClick={finish} className="btn-glow justify-center py-[12px]">
                  Finalizar venda
                </button>
              </div>
            )}
          </div>

          <div className="contents min-w-0 md:flex md:flex-col md:gap-6">
            {/* Estoque */}
            <section
              id="painel-estoque"
              role="tabpanel"
              aria-labelledby="tab-estoque"
              className={`${panel} ${tab === "estoque" ? "block" : "hidden md:block"}`}
            >
              <h3 className="mono-label text-carmim-light">Estoque</h3>
              <ul className="mt-5 flex flex-col divide-y divide-white/10">
                {s.products.map((p) => (
                  <li
                    key={`${p.id}:${s.flash[p.id] ?? 0}`}
                    className={`-mx-2 rounded-lg px-2 py-3 ${s.flash[p.id] ? "stock-flash" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="min-w-0 text-[15px] text-bone">{p.name}</span>
                      <span className="flex shrink-0 items-center gap-3">
                        <StockBadge stock={p.stock} />
                        <span className="mono-label w-8 text-right text-bone">{p.stock}</span>
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <div
                        className={`h-full rounded-full transition-[width] duration-500 ${p.stock <= 3 ? "bg-ember" : "bg-carmim"}`}
                        style={{ width: `${(p.stock / p.start) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Pedidos */}
            <section
              id="painel-pedidos"
              role="tabpanel"
              aria-labelledby="tab-pedidos"
              className={`${panel} ${tab === "pedidos" ? "block" : "hidden md:block"}`}
            >
              <h3 className="mono-label text-carmim-light">Pedidos</h3>
              <ul className="mt-5 flex flex-col gap-4">
                {s.orders.map((o) => (
                  <li key={o.n} className="rounded-2xl border border-white/10 p-4">
                    <div className="mono-label flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-bone">nº {o.n}</span>
                      <span className="text-ash">{o.origin}</span>
                      <span className={o.done ? "text-ash" : "text-carmim-light"}>{o.done ? "Concluído" : "Novo"}</span>
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.5] font-light text-mist">{o.items.join(", ")}</p>
                    <p className="mono-label mt-2 text-ash">
                      {money(o.total)}
                      {o.extra && ` · ${o.extra}`}
                    </p>
                    {o.n === "042" && !o.done && (
                      <button
                        type="button"
                        onClick={() => dispatch({ type: "conclude" })}
                        className="glass-chip mono-label mt-4 rounded-full px-4 py-2 text-ash hover:text-bone"
                      >
                        Concluir
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => {
              dispatch({ type: "reset" });
              setShowNotice(false);
            }}
            className="mono-label text-ash transition-colors hover:text-bone"
          >
            Recomeçar exemplo ↺
          </button>
        </div>
      </div>
    </section>
  );
}
