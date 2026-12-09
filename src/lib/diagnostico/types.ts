export type Status = "ok" | "atencao" | "problema" | "neutro";

export type DiagItem = {
  id: string;
  name: string;
  status: Status;
  /** o que é esse ponto, em uma frase */
  explain: string;
  /** o que apareceu na medição (nota, LCP, o que faltou...) */
  detail?: string;
  /** o que fazer; só quando não está ok */
  tip?: string;
};

export type DiagResult = {
  /** endereço final analisado (depois dos redirecionamentos) */
  url: string;
  okCount: number;
  items: DiagItem[];
};
