import { Button } from "./Button";

/** Faixa da home que leva a /exemplos. Só HTML e CSS: não adiciona JavaScript à página. */
export function ExamplesTeaser() {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="exemplos-teaser-titulo">
      <div className="grid items-center gap-12 rounded-[28px] border border-white/10 bg-surface p-6 md:grid-cols-2 md:gap-10 md:p-12">
        <div className="flex flex-col items-start gap-6">
          <span className="mono-label text-carmim-light">(Veja funcionando)</span>
          <h2
            id="exemplos-teaser-titulo"
            className="display text-[clamp(28px,3.6vw,52px)] leading-[1.02] text-bone"
          >
            Um robô no WhatsApp e um caixa que baixa o estoque sozinho.
          </h2>
          <p className="text-[17px] leading-[1.6] font-light text-mist">
            Teste numa loja de exemplo, direto no navegador.
          </p>
          <Button href="/exemplos">Ver os exemplos</Button>
        </div>

        <div aria-hidden="true" className="relative hidden flex-col gap-4 md:flex">
          <div className="self-end rounded-2xl rounded-br-md bg-carmim px-4 py-3 text-[14px] text-bone">
            2 bolos de Ninho e 6 brigadeiros
            <span className="mono-label ml-2 text-[10px] opacity-70">✓✓</span>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 px-4 py-3">
            <span className="text-[14px] text-bone">Bolo de pote Ninho</span>
            <span className="mono-label text-carmim-light">12 ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
