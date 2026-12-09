export type Status = "ok" | "atencao" | "problema" | "neutro";

export type DiagItem = {
  id: string;
  name: string;
  status: Status;
  explain: string;
  detail?: string;
  tip?: string;
};

export type DiagResult = {
  url: string;
  okCount: number;
  items: DiagItem[];
};
