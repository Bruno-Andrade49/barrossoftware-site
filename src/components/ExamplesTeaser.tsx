import { Button } from "./Button";

const card = "absolute w-[300px] rounded-2xl border border-white/10 bg-surface p-4 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.7)]";

/** Faixa da home que leva a /exemplos. Só HTML e CSS: não adiciona JavaScript à página. */
export function ExamplesTeaser() {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="exemplos-teaser-titulo">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 rounded-[28px] border border-white/10 bg-surface p-6 md:grid-cols-[1.2fr_1fr] md:gap-10 md:p-12">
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

        {/* Colagem estática: a carta do estoque fica na frente, abaixo dos balões da conversa */}
        <div aria-hidden="true" className="relative hidden h-[300px] w-full max-w-[420px] justify-self-end md:block">
          <div className={`${card} top-0 left-0 z-0 -rotate-2 pb-16`}>
            <p className="mono-label text-[10px] text-ash">WHATSAPP · DOCE FORNADA</p>
            <div className="mt-3 ml-auto w-fit max-w-full rounded-2xl rounded-br-md bg-carmim px-3 py-2 text-[13px] text-bone">
              2 bolos de Ninho e 6 brigadeiros ✓✓
            </div>
            <div className="mt-2 w-fit rounded-2xl rounded-bl-md border border-white/10 bg-void/50 px-3 py-2 text-[13px] text-bone">
              Anotado! Entrega ou retirada?
            </div>
          </div>
          <div className="absolute right-0 bottom-0 z-10 w-[300px]">
            <span className="mono-label absolute -top-3 left-3 z-10 rounded-full border border-carmim/40 bg-surface px-2.5 py-1 text-[10px] text-carmim-light">
              pedido nº 042 ↓
            </span>
            <div className="rotate-[1.5deg] rounded-2xl border border-white/10 bg-surface p-4 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.7)]">
              <p className="mono-label text-[10px] text-ash">ESTOQUE</p>
              <div className="mt-3 flex items-center justify-between gap-3 text-[13px] text-bone">
                <span>Bolo de pote Ninho</span>
                <span className="mono-label text-ash">
                  14 → <span className="text-carmim-light">12</span>
                </span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[85%] rounded-full bg-carmim" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
