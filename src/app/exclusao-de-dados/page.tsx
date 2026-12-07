import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/content/site";

// Texto-base escrito para o que a empresa faz hoje. REVISAR com um advogado antes de publicar
// e sempre que os sistemas passarem a guardar outros dados.

export const metadata: Metadata = {
  title: "Exclusão de dados",
  description: "Como pedir a exclusão dos seus dados pessoais tratados pela BarrosSoftware.",
  alternates: { canonical: "/exclusao-de-dados" },
};

const updated = "7 de dezembro de 2026";

const sections: LegalSection[] = [
  {
    title: "Como pedir",
    body: (
      <p>
        Envie um e-mail para{" "}
        <a href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Exclusão de dados")}`}>{site.contact.email}</a>{" "}
        com o assunto “Exclusão de dados”. Você também pode pedir por mensagem à empresa que atendeu você.
      </p>
    ),
  },
  {
    title: "O que informar",
    body: (
      <ul>
        <li>Seu nome.</li>
        <li>O número de telefone com DDD usado na conversa ou o e-mail usado no formulário.</li>
        <li>A empresa com quem você conversou, se for o caso.</li>
      </ul>
    ),
  },
  {
    title: "O que acontece depois",
    body: (
      <p>
        Confirmamos que o pedido é seu e apagamos os dados em até 15 dias, avisando quando terminar. Se a empresa com quem
        você conversou for a controladora dos dados, encaminhamos o pedido a ela e acompanhamos a exclusão.
      </p>
    ),
  },
  {
    title: "O que é apagado",
    body: (
      <p>
        Cadastro, número de telefone, mensagens, imagens, áudios e documentos guardados nos nossos sistemas. Podemos manter
        apenas o que a lei obriga, pelo prazo exigido. A cópia da conversa no seu aparelho e os dados tratados pela Meta
        não são apagados por nós.
      </p>
    ),
  },
];

export default function DataDeletionPage() {
  return (
    <LegalPage
      breadcrumb="Exclusão de dados"
      heading={["Exclusão de", "dados"]}
      updated={`Atualizada em ${updated}`}
      sections={sections}
    />
  );
}
