"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { site } from "@/content/site";
import { SplitHeading } from "../SplitHeading";

const url = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Oi! Vi os exemplos no site e quero saber mais.",
)}`;

export function ExemplosCTA() {
  return (
    <section className="px-4 py-20 text-center md:px-12 md:py-28" aria-labelledby="exemplos-cta-titulo">
      <SplitHeading id="exemplos-cta-titulo" className="text-[34px] md:text-[clamp(40px,6.4vw,112px)]">
        Quer isso no seu <em>negócio?</em>
      </SplitHeading>
      <p className="mx-auto mt-8 max-w-[520px] text-[17px] leading-[1.6] font-light text-mist">
        Cada sistema e cada robô é feito para o jeito que a sua empresa trabalha. Conta pra gente o que você precisa.
      </p>
      <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("exemplos_whatsapp")}
          className="btn-glow justify-center py-[18px] sm:py-[14px]"
        >
          Chamar no WhatsApp <span aria-hidden="true">→</span>
        </a>
        <Link
          href="/#trabalhos"
          className="glass-chip mono-label inline-flex items-center justify-center gap-2 rounded-full px-5 py-[17px] text-ash hover:text-bone sm:py-[15px]"
        >
          Ver trabalhos
        </Link>
      </div>
    </section>
  );
}
