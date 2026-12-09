import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { SplitHeading } from "@/components/SplitHeading";
import { ExemplosCTA } from "@/components/exemplos/ExemplosCTA";
import { Integrations } from "@/components/exemplos/Integrations";
import { PosDemo } from "@/components/exemplos/PosDemo";
import { WhatsAppDemo } from "@/components/exemplos/WhatsAppDemo";

const description = "Veja um robô de WhatsApp e um sistema de caixa e estoque funcionando numa loja de exemplo.";
const title = "Exemplos: WhatsApp e caixa e estoque";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/exemplos" },
  openGraph: { type: "website", url: "/exemplos", title, description },
};

const cards = [
  { n: "01", title: "Atendimento no WhatsApp", text: "O robô conversa, monta o pedido e chama uma pessoa.", href: "#whatsapp" },
  { n: "02", title: "Caixa e estoque", text: "Faça uma venda e veja o estoque baixar.", href: "#sistema" },
  { n: "03", title: "Integrações", text: "O que dá para conectar ao seu sistema.", href: "#integracoes" },
];

export default function ExemplosPage() {
  return (
    <>
      <header className="px-4 pt-32 md:px-12 md:pt-44">
        <SectionLabel n="Exemplos" label="" desc="Loja de exemplo, dados fictícios." />
        <SplitHeading as="h1" className="mt-8 text-[37px] md:text-[clamp(44px,7vw,120px)]">
          Veja funcionando antes de <em>pedir.</em>
        </SplitHeading>
        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.6] font-light text-mist">
          Uma loja de exemplo, a Doce Fornada, com um robô no WhatsApp e um sistema de caixa e estoque. Os dados são
          fictícios; o funcionamento é o mesmo que a gente constrói para você.
        </p>
        <nav aria-label="Atalhos da página" className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.n}
              href={c.href}
              className="group flex flex-col gap-3 rounded-[24px] border border-white/10 bg-surface p-6 transition-colors hover:border-carmim-light"
            >
              <span className="mono-label flex justify-between text-carmim-light">
                <span>
                  {c.n} · {c.title}
                </span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-y-1">
                  ↓
                </span>
              </span>
              <span className="text-[15px] leading-[1.5] font-light text-mist">{c.text}</span>
            </a>
          ))}
        </nav>
      </header>
      <WhatsAppDemo />
      <PosDemo />
      <Integrations />
      <ExemplosCTA />
    </>
  );
}
