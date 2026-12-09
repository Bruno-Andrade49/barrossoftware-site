import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { SplitHeading } from "@/components/SplitHeading";
import { ExemplosCTA } from "@/components/exemplos/ExemplosCTA";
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

export default function ExemplosPage() {
  return (
    <>
      <header className="px-4 pt-32 pb-16 md:px-12 md:pt-44 md:pb-24">
        <SectionLabel n="Exemplos" label="" desc="Loja de exemplo, dados inventados." />
        <SplitHeading as="h1" className="mt-8 text-[clamp(44px,7vw,120px)]">
          Veja funcionando antes de <em>pedir.</em>
        </SplitHeading>
        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.6] font-light text-mist">
          Uma loja de exemplo, a Doce Fornada, com um robô no WhatsApp e um sistema de caixa e estoque. Os dados são
          inventados; o funcionamento é o mesmo que a gente constrói para você.
        </p>
        <nav aria-label="Atalhos da página" className="mono-label mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a href="#whatsapp" className="text-carmim-light transition-colors hover:text-bone">
            Atendimento no WhatsApp ↓
          </a>
          <a href="#sistema" className="text-carmim-light transition-colors hover:text-bone">
            Caixa e estoque ↓
          </a>
        </nav>
      </header>
      <WhatsAppDemo />
      <PosDemo />
      <ExemplosCTA />
    </>
  );
}
