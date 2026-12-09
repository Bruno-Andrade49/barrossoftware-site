"use client";

import { track } from "@vercel/analytics";
import { site } from "@/content/site";
import { SplitHeading } from "../SplitHeading";

const url = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Oi! Vi os exemplos no site e quero saber mais.",
)}`;

export function ExemplosCTA() {
  return (
    <section className="px-4 py-24 text-center md:px-12 md:py-40" aria-labelledby="exemplos-cta-titulo">
      <SplitHeading id="exemplos-cta-titulo" className="text-[clamp(40px,6.4vw,112px)]">
        Quer isso no seu <em>negócio?</em>
      </SplitHeading>
      <p className="mx-auto mt-8 max-w-[520px] text-[17px] leading-[1.6] font-light text-mist">
        Cada sistema e cada robô é feito para o jeito que a sua empresa trabalha. Conta pra gente o que você precisa.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("exemplos_whatsapp")}
        className="btn-glow mt-10 justify-center py-[18px] sm:py-[14px]"
      >
        Chamar no WhatsApp <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
