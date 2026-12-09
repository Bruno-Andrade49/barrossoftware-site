"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/painel" || pathname.startsWith("/painel/")) return null;
  return <>{children}</>;
}
