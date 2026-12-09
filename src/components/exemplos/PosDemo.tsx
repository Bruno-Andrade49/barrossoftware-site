"use client";

import { useEffect, useReducer, useState } from "react";
import { Reveal } from "../Reveal";
import { SectionLabel } from "../SectionLabel";
import { SplitHeading } from "../SplitHeading";

type Pay = "pix" | "dinheiro";
type Product = { id: string; name: string; price: number; stock: number };
type Order = {
  n: string;
  origin: string;
  done: boolean;
  items: string[];
  total: number;
  extra?: string;
};
type State = {
  products: Product[];
  cart: Record<string, number>;
  pay: Pay;
  cash: { total: number; sales: number; pix: number; money: number };
  orders: Order[];
  notice: number;
};
type Action =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "pay"; pay: Pay }
  | { type: "finish" }
  | { type: "conclude" }
  | { type: "reset" };

const initial: State = {
  products: [
    { id: "ninho", name: "Bolo de pote Ninho", price: 12, stock: 14 },
    { id: "brigadeiro", name: "Brigadeiro gourmet", price: 3, stock: 38 },
    { id: "cookie", name: "Cookie recheado", price: 8, stock: 4 },
    { id: "torta", name: "Torta de limão (fatia)", price: 10, stock: 6 },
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
  notice: 0,
};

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
        notice: s.notice + 1,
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

type Tab = "venda" | "estoque" | "pedidos";
const tabs: { id: Tab; label: string }[] = [
  { id: "venda", label: "Venda" },
  { id: "estoque", label: "Estoque" },
  { id: "pedidos", label: "Pedidos" },
];

const panel = "rounded-[24px] border border-white/10 bg-surface p-5 md:p-6";
const chip = "mono-label rounded-full border px-3 py-1.5 text-[11px]";

export function PosDemo() {
  const [s, dispatch] = useReducer(reducer, initial);
  const [tab, setTab] = useState<Tab>("venda");
  const [showNotice, setShowNotice] = useState(false);
  const total = cartTotal(s);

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
    <section id="sistema" className="scroll-mt-20 px-4 py-20 md:px-12 md:py-32" aria-labelledby="sistema-titulo">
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
        <section className={panel} aria-label="Caixa do dia">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h3 className="mono-label text-carmim-light">Caixa do dia</h3>
              <p className="display mt-2 text-[clamp(36px,6vw,56px)] text-bone">{money(s.cash.total)}</p>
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

        <div className="grid items-start gap-6 md:grid-cols-2">
          {/* Nova venda */}
          <section
            id="painel-venda"
            role="tabpanel"
            aria-labelledby="tab-venda"
            className={`${panel} ${tab === "venda" ? "block" : "hidden md:block"}`}
          >
            <h3 className="mono-label text-carmim-light">Nova venda</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {s.products.map((p) => {
                const qty = s.cart[p.id] ?? 0;
                const out = p.stock === 0;
                return (
                  <li key={p.id} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() => dispatch({ type: "add", id: p.id })}
                      disabled={out || qty >= p.stock}
                      aria-label={`Adicionar ${p.name}, ${money(p.price)}`}
                      className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-2xl border border-white/10 px-4 py-3 text-left transition-colors hover:border-carmim-light disabled:opacity-40 disabled:hover:border-white/10"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] text-bone">{p.name}</span>
                        <span className="mono-label text-ash">{out ? "Esgotado" : money(p.price)}</span>
                      </span>
                      <span
                        className={`mono-label grid size-8 shrink-0 place-items-center rounded-full ${
                          qty ? "bg-carmim text-bone" : "border border-white/15 text-ash"
                        }`}
                      >
                        {qty || "+"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: "remove", id: p.id })}
                      disabled={qty === 0}
                      aria-label={`Remover ${p.name}`}
                      className="mono-label w-11 shrink-0 rounded-2xl border border-white/10 text-ash transition-colors hover:text-bone disabled:opacity-30"
                    >
                      −
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="mono-label text-ash">Total</span>
              <span className="display text-[28px] text-bone">{money(total)}</span>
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
              className="btn-glow mt-6 w-full justify-center py-[16px] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Finalizar venda
            </button>
            <p className="mono-label mt-3 min-h-[1.5em] text-carmim-light" aria-live="polite">
              {showNotice ? "Venda registrada ✓" : ""}
            </p>
          </section>

          <div className="flex flex-col gap-6">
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
                  <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                    <span className="min-w-0 text-[15px] text-bone">{p.name}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      {p.stock === 0 ? (
                        <span className={`${chip} border-carmim text-carmim-light`}>Esgotado</span>
                      ) : (
                        p.stock <= 3 && <span className={`${chip} border-ember/60 text-ember`}>Acabando</span>
                      )}
                      <span className="mono-label w-8 text-right text-bone">{p.stock}</span>
                    </span>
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
