import Link from "next/link";

export type LegalSection = { title: string; body: React.ReactNode };

type Props = {
  breadcrumb: string;
  /** Título em duas linhas; o ponto carmim entra no fim da segunda. */
  heading: [string, string];
  /** Linha completa, ex.: "Atualizada em 1 de janeiro de 2026". */
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({ breadcrumb, heading, updated, sections }: Props) {
  return (
    <article className="px-4 pt-32 pb-28 md:px-12 md:pt-40">
      <div className="mx-auto w-full max-w-[1520px]">
        <nav aria-label="Trilha de navegação" className="mono-label text-ash">
          <Link href="/" className="hover:text-bone">
            Início
          </Link>{" "}
          / <span className="text-bone">{breadcrumb}</span>
        </nav>
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <h1 className="mt-10 text-[clamp(40px,6vw,96px)] leading-[0.95] font-medium tracking-[-0.045em] lg:col-span-8">
            {heading[0]}
            <br />
            {heading[1]}
            <span className="text-carmim">.</span>
          </h1>
          <p className="mono-label mt-8 text-ash lg:col-span-4 lg:col-start-9 lg:mt-0 lg:text-right">{updated}</p>
        </div>

        <div className="mt-16 grid gap-12">
          {sections.map((s, i) => (
            <section key={s.title} className="grid gap-4 border-t border-white/10 pt-8 md:grid-cols-[200px_1fr] md:gap-10 lg:grid-cols-12">
              <h2 className="text-[22px] leading-tight font-medium tracking-[-0.02em] lg:col-span-4">
                <span className="mono-label mr-3 text-carmim-light">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="text-[16px] leading-[1.7] font-light text-mist [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_b]:font-medium [&_b]:text-bone [&_li]:mt-3 [&_p+p]:mt-3 [&_ul]:list-none lg:col-span-7 lg:col-start-6 lg:max-w-[68ch]">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
