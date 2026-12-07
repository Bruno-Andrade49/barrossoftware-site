import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { business, site } from "@/content/site";

// Texto-base escrito para o que a empresa faz hoje. REVISAR com um advogado antes de publicar
// e sempre que os serviços mudarem.

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Condições de uso do site e dos serviços de atendimento da BarrosSoftware.",
  alternates: { canonical: "/termos" },
};

const updated = "7 de dezembro de 2026";

const sections: LegalSection[] = [
  {
    title: "Sobre estes termos",
    body: (
      <p>
        Estes termos valem para o site e para os sistemas de atendimento operados pela {business.name}
        {business.legalName && ` (${business.legalName})`}
        {business.cnpj && <>, inscrita no CNPJ {business.cnpj}</>}. Ao usar um deles, você concorda com o que está escrito
        aqui.
      </p>
    ),
  },
  {
    title: "O que oferecemos",
    body: (
      <p>
        Criamos sistemas web, aplicativos, sites e automações sob medida. O conteúdo do site é informativo e não é uma
        proposta. Prazo, preço, escopo e suporte de cada projeto são definidos em proposta ou contrato próprio.
      </p>
    ),
  },
  {
    title: "Uso do site",
    body: (
      <p>
        Use o site e o formulário de contato com informações verdadeiras e para fins lícitos. Não é permitido tentar
        invadir, sobrecarregar ou copiar o funcionamento do site, nem usar o formulário para enviar propaganda não
        solicitada.
      </p>
    ),
  },
  {
    title: "Atendimento por WhatsApp",
    body: (
      <p>
        Quando uma empresa cliente atende você por um sistema nosso, produtos, preços, pedidos e entregas são de
        responsabilidade dessa empresa. Respostas automáticas podem conter erros; confirme as informações importantes com
        um atendente. O uso do WhatsApp também segue os termos da Meta.
      </p>
    ),
  },
  {
    title: "Propriedade intelectual",
    body: (
      <p>
        A marca, os textos, o design e o código deste site pertencem à {business.name} ou são usados com autorização. Os
        trabalhos mostrados pertencem aos respectivos clientes. Os direitos sobre cada projeto contratado são definidos no
        contrato.
      </p>
    ),
  },
  {
    title: "Responsabilidade",
    body: (
      <p>
        Trabalhamos para manter o site e os sistemas disponíveis e corretos, mas eles podem sair do ar para manutenção ou
        por falha de terceiros, como provedores de hospedagem e o próprio WhatsApp. Nada aqui limita direitos garantidos
        pela lei brasileira.
      </p>
    ),
  },
  {
    title: "Privacidade",
    body: (
      <p>
        O tratamento de dados pessoais está descrito na <Link href="/privacidade">Política de privacidade</Link>.
      </p>
    ),
  },
  {
    title: "Mudanças e contato",
    body: (
      <p>
        Podemos atualizar estes termos; a data no topo mostra a versão em vigor. Eles seguem as leis do Brasil. Dúvidas:{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      breadcrumb="Termos de uso"
      heading={["Termos de", "uso"]}
      updated={`Atualizados em ${updated}`}
      sections={sections}
    />
  );
}
