import type { Case } from "@/content/cases";
import { VideoClip } from "./VideoClip";

type Props = { item: Case; variant: "desktop" | "mobile"; className?: string };

export function ProjectClip({ item, variant, className = "" }: Props) {
  const clip = (cls: string, fit?: string) => (
    <VideoClip
      src={item.video[variant]}
      poster={item.poster[variant]}
      label={`${item.name} ${variant === "desktop" ? "no computador" : "no celular"}`}
      className={cls}
      style={variant === "desktop" ? { aspectRatio: item.aspect.desktop } : undefined}
      fit={fit}
    />
  );

  if (variant === "desktop") return clip(className);

  return (
    <div
      className={`aspect-[9/19.5] w-fit rounded-[32px] border border-white/15 bg-[#0d0d0f] p-[6px] shadow-[0_20px_50px_-20px_rgb(200_16_46/0.35)] ${className}`}
    >
      <div className="relative isolate size-full transform-gpu overflow-hidden rounded-[26px] [-webkit-mask-image:-webkit-radial-gradient(white,black)]">
        {clip("absolute inset-0 size-full", "object-cover object-top")}
        <span
          aria-hidden="true"
          className="absolute top-[6px] left-1/2 z-10 h-[14px] w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
