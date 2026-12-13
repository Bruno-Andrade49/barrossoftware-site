import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center text-[19px] max-[359px]:text-[17px] leading-none tracking-[-0.03em] [font-family:var(--font-display)]"
      aria-label="BarrosSoftware, página inicial"
    >
      <span className="font-bold">Barros</span>
      <span
        aria-hidden="true"
        className="logo-caret mx-[0.08em] inline-block h-[0.82em] w-[0.08em] translate-y-[0.04em] bg-carmim"
      />
      <span className="font-light">Software</span>
    </Link>
  );
}
