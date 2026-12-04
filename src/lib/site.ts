export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.alihaider.site"
).replace(/\/+$/, "");

export const SITE_NAME = "Ali Haider — Software Engineer & Product Studio";
export const SITE_SHORT_NAME = "Ali Haider";

export function absoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
