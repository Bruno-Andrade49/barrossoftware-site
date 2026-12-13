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
      className={`relative aspect-[9/19.5] w-fit rounded-[16%/7.4%] border border-white/15 bg-[#0d0d0f] shadow-[0_20px_50px_-20px_rgb(200_16_46/0.35)] ${className}`}
    >
      <div className="absolute inset-x-[clamp(3px,4%,6px)] inset-y-[clamp(3px,1.85%,6px)] isolate transform-gpu overflow-hidden rounded-[12.5%/5.8%] [-webkit-mask-image:-webkit-radial-gradient(white,black)]">
        {clip("absolute inset-0 size-full", "object-cover object-top")}
        <span
          aria-hidden="true"
          className="absolute top-[1.8%] left-1/2 z-10 h-[4%] w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
