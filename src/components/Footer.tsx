import Link from "next/link";
import { business, nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const a = business.address;
  const street = [a.street, a.district].filter(Boolean).join(", ");
  const city = a.city ? `${a.city}, ${a.region}${a.postalCode ? `, ${a.postalCode}` : ""} · Roliúde Nordestina` : "Cabaceiras, PB · Roliúde Nordestina";

  return (
    <footer id="rodape" className="relative overflow-hidden border-t border-white/10 px-4 pt-16 pb-10 md:px-8">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-10 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.5fr)] lg:gap-x-6">
        <address className="mono-label col-span-2 flex flex-col gap-2 text-ash not-italic md:col-span-1">
          <span className="text-bone">{business.name}</span>
          <span>Empresa de software</span>
          {street && <span>{street}</span>}
          <span>{city}</span>
          {business.phone && (
            <a href={`tel:${business.phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center transition-colors hover:text-bone">
              {business.phone}
            </a>
          )}
        </address>

        <nav aria-label="Rodapé" className="mono-label flex flex-col">
          <span className="mb-1 text-carmim-light">Navegar</span>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-ash transition-colors hover:text-bone">
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Ferramentas grátis" className="mono-label flex flex-col">
          <span className="mb-1 text-carmim-light">Ferramentas grátis</span>
          <Link href="/calculadora" className="inline-flex min-h-11 items-center text-ash transition-colors hover:text-bone">
            Calculadora do WhatsApp
          </Link>
          <Link href="/diagnostico" className="inline-flex min-h-11 items-center text-ash transition-colors hover:text-bone">
            Diagnóstico do site
          </Link>
        </nav>

        <div className="mono-label flex flex-col">
          <span className="mb-1 text-carmim-light">Redes</span>
          {site.social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-ash transition-colors hover:text-bone"
            >
              {s.label} ↗
            </a>
          ))}
        </div>

        <div className="mono-label col-span-2 flex flex-col md:col-span-2 lg:col-span-1 md:items-start lg:items-end lg:text-right">
          <span className="mb-1 text-carmim-light">Contato</span>
          <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-11 items-center [overflow-wrap:anywhere] text-ash transition-colors hover:text-bone">
            {site.contact.email}
          </a>
          <a href="#conteudo" className="mt-4 inline-flex min-h-11 items-center text-bone transition-colors hover:text-carmim-light">
            Voltar ao topo ↑
          </a>
        </div>
      </div>

      <div className="mono-label mt-16 flex flex-col gap-3 text-ash">
        <span>
          © {year} {business.name}. Todos os direitos reservados.
          {business.legalName && <> · {business.legalName}</>}
          {business.cnpj && <> · CNPJ {business.cnpj}</>}
        </span>
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <span className="flex flex-wrap gap-x-6">
            <Link href="/privacidade" className="inline-flex min-h-11 items-center transition-colors hover:text-bone">
              Política de privacidade
            </Link>
            <Link href="/termos" className="inline-flex min-h-11 items-center transition-colors hover:text-bone">
              Termos de uso
            </Link>
            <Link href="/exclusao-de-dados" className="inline-flex min-h-11 items-center transition-colors hover:text-bone">
              Exclusão de dados
            </Link>
          </span>
          <span>Feito à mão, do zero.</span>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="display pointer-events-none mt-10 text-center font-sans tracking-[-0.055em] text-[19vw] leading-[0.9] select-none"
      >
        <span className="fill-chrome inline-block pr-[0.05em]">BARROS</span>
        <span className="hero-caret logo-caret" />
      </p>
    </footer>
  );
}
