import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { business, site } from "@/content/site";

// Texto-base escrito para o que o site faz hoje. REVISAR com um advogado antes de publicar
// e sempre que o site passar a coletar outros dados.

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a BarrosSoftware trata os dados do site e dos sistemas de atendimento que desenvolve, em conformidade com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

const updated = "7 de dezembro de 2026";

const sections: LegalSection[] = [
  {
    title: "Quem somos",
    body: (
      <p>
        Este site pertence à {business.name}
        {business.legalName && ` (${business.legalName})`}
        {business.cnpj && <>, inscrita no CNPJ {business.cnpj}</>}, empresa de software sediada em Cabaceiras-PB, a Roliúde Nordestina. Somos a
        controladora dos dados enviados por aqui. Contato: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    ),
  },
  {
    title: "Que dados coletamos",
    body: (
      <ul>
        <li>
          <b>Formulário de contato:</b> nome, e-mail, empresa, telefone, tipo de projeto, faixa de orçamento e a mensagem
          que você escrever. Só recebemos o que você preencher.
        </li>
        <li>
          <b>WhatsApp e e-mail:</b> se você nos chamar por esses canais, recebemos o que você enviar por eles.
        </li>
        <li>
          <b>Medição de visitas:</b> contamos visitas e o desempenho das páginas de forma agregada e anônima, sem cookies e
          sem identificar você.
        </li>
        <li>
          <b>Diagnóstico de site:</b> o endereço digitado é usado só para a análise e não é guardado. Para evitar abuso,
          guardamos por até 24 horas um código irreversível gerado a partir do IP, sem o IP em si.
        </li>
        <li>
          <b>Preferência de tema:</b> o modo claro ou escuro fica guardado só no seu navegador.
        </li>
      </ul>
    ),
  },
  {
    title: "Para que usamos",
    body: (
      <p>
        Para responder ao seu pedido, preparar uma proposta e conversar sobre o projeto. A base legal é a realização de
        procedimentos preliminares a um contrato, a seu pedido (art. 7º, V, da LGPD). A medição de visitas serve para
        melhorar o site, com base no nosso legítimo interesse (art. 7º, IX). Não vendemos dados e não enviamos marketing
        sem a sua autorização.
      </p>
    ),
  },
  {
    title: "Atendimento por WhatsApp",
    body: (
      <>
        <p>
          Desenvolvemos e operamos sistemas de atendimento que usam a plataforma WhatsApp Business, da Meta, em nome de
          empresas clientes. Nesses casos, a empresa com quem você conversa é a controladora dos seus dados e nós atuamos
          como operadora, seguindo as instruções dela.
        </p>
        <p>
          Tratamos o seu número de telefone, o nome do perfil e o conteúdo das mensagens, incluindo imagens, áudios e
          documentos que você enviar. Usamos esses dados apenas para prestar o atendimento. Não os vendemos nem os usamos
          para publicidade.
        </p>
        <p>
          As mensagens passam pela Meta, que tem a própria política de privacidade, e pelos serviços de hospedagem que
          contratamos. Guardamos o histórico enquanto durar o contrato com a empresa cliente, salvo pedido de exclusão ou
          obrigação legal. <Link href="/exclusao-de-dados">Veja como pedir a exclusão dos seus dados</Link>.
        </p>
      </>
    ),
  },
  {
    title: "Com quem compartilhamos",
    body: (
      <p>
        No site, só com os serviços que o fazem funcionar: a Vercel (hospedagem e medição de visitas) e o Resend (envio
        dos e-mails do formulário). Eles tratam os dados conforme nossas instruções. Esses serviços podem guardar dados fora
        do Brasil, com as garantias previstas na LGPD.
      </p>
    ),
  },
  {
    title: "Por quanto tempo guardamos",
    body: (
      <p>
        No site, pelo tempo necessário para responder ao seu pedido. Se o contato virar um projeto, durante a relação comercial e
        pelo prazo exigido por lei. Depois disso, os dados são apagados.
      </p>
    ),
  },
  {
    title: "Seus direitos",
    body: (
      <p>
        Você pode pedir a qualquer momento para confirmar, acessar, corrigir ou apagar seus dados, além dos outros direitos
        do art. 18 da LGPD. É só escrever para <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        Respondemos em até 15 dias.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      breadcrumb="Política de privacidade"
      heading={["Política de", "privacidade"]}
      updated={`Atualizada em ${updated}`}
      sections={sections}
    />
  );
}
