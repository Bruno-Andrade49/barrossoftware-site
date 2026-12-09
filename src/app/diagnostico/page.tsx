import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { SplitHeading } from "@/components/SplitHeading";
import { Diagnostico } from "@/components/ferramentas/Diagnostico";

const title = "Diagnóstico grátis do seu site";
const description =
  "Cole o endereço do seu site e veja, em menos de um minuto, se ele está rápido no celular, seguro, pronto para o Google e fácil de entrar em contato.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/diagnostico" },
  openGraph: { type: "website", url: "/diagnostico", title, description },
};

export default function DiagnosticoPage() {
  return (
    <>
      <header className="px-4 pt-32 md:px-12 md:pt-44">
        <SectionLabel n="Diagnóstico grátis" label="" desc="Seis pontos, menos de um minuto." />
        <SplitHeading as="h1" className="mt-8 text-[34px] md:text-[clamp(40px,7vw,120px)]">
          Seu site está <em>perdendo clientes?</em>
        </SplitHeading>
        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.6] font-light text-mist">
          Cole o endereço e a gente confere seis pontos que fazem diferença para quem visita. Grátis e sem cadastro.
        </p>
      </header>
      <Diagnostico />
    </>
  );
}
