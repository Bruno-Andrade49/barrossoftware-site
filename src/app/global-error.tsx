"use client";

import "./globals.css";

export default function GlobalError() {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh">
        <section className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-24 text-center md:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[45%] left-1/2 -z-10 h-[80vh] w-[110vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(200_16_46/0.5),transparent)] blur-2xl"
          />
          <p className="mono-label text-carmim-light">Erro</p>
          <h1 className="mt-4 text-[clamp(40px,4.8vw,80px)] leading-[0.98] font-medium tracking-[-0.042em]">Algo deu errado.</h1>
          <p className="mt-6 max-w-[520px] text-balance text-[18px] leading-[1.55] font-light text-mist">
            Tente de novo em instantes. Se continuar, fala com a gente.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => window.location.reload()} className="btn-glow">
              Tentar de novo
            </button>
            {/* a layout raiz caiu: link comum em vez de next/link */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="group mono-label inline-flex items-center gap-2 text-ash transition-colors duration-300 hover:text-bone"
            >
              Voltar ao início <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </body>
    </html>
  );
}
