import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { SplitHeading } from "@/components/SplitHeading";
import { Calculadora } from "@/components/ferramentas/Calculadora";

const title = "Calculadora: quanto tempo o WhatsApp toma do seu negócio";
const description = "Descubra quantas horas por mês você gasta respondendo WhatsApp à mão e quanto disso um robô pode assumir.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/calculadora" },
  openGraph: { type: "website", url: "/calculadora", title, description },
};

export default function CalculadoraPage() {
  return (
    <>
      <header className="px-4 pt-32 md:px-12 md:pt-44">
        <SectionLabel n="Calculadora" label="" desc="Grátis, sem cadastro." />
        <SplitHeading as="h1" className="mt-8 text-[34px] md:text-[clamp(40px,7vw,120px)]">
          Quanto tempo o <em>WhatsApp</em> toma do seu negócio?
        </SplitHeading>
        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.6] font-light text-mist">
          Mexa nos números até ficarem parecidos com o seu dia. A conta aparece na hora.
        </p>
      </header>
      <Calculadora />
    </>
  );
}
