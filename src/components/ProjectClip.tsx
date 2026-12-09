import type { Case } from "@/content/cases";
import { VideoClip } from "./VideoClip";

type Props = { item: Case; variant: "desktop" | "mobile"; className?: string };

export function ProjectClip({ item, variant, className = "" }: Props) {
  const clip = (cls: string) => (
    <VideoClip
      src={item.video[variant]}
      poster={item.poster[variant]}
      label={`${item.name} ${variant === "desktop" ? "no computador" : "no celular"}`}
      className={cls}
      style={{ aspectRatio: item.aspect[variant] }}
    />
  );

  if (variant === "desktop") return clip(className);

  return (
    <div className={`w-fit rounded-[8.3%/4%] bg-[#0b0b0d] p-[2%] ring-1 ring-white/15 ${className}`}>
      {clip("h-full rounded-[6.4%/3%]")}
    </div>
  );
}
