import { business } from "@/content/site";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : business.domain)
).replace(/\/$/, "");

export const absolute = (path = "/") => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path === "/" ? "" : path}`);

export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;
}
