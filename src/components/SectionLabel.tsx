import type { ReactNode } from "react";

type Props = {
  n: string;
  label: string;
  desc: string;
  rule?: boolean;
  center?: boolean;
  extra?: ReactNode;
  className?: string;
};

export function SectionLabel({ n, label, desc, rule = true, center = false, extra, className = "" }: Props) {
  return (
    <div className={`mono-label flex flex-col gap-2 ${center ? "items-center text-center" : ""} ${className}`}>
      <span className="flex w-full items-center gap-4 text-carmim-light">
        <span className={center ? "mx-auto" : ""}>
          ({n}) {label}
        </span>
        {rule && !center && <span className="h-px flex-1 bg-white/10" aria-hidden="true" />}
        {extra && <span className="hidden text-ash sm:inline">{extra}</span>}
      </span>
      <span className="max-w-[320px] text-ash">{desc}</span>
    </div>
  );
}
