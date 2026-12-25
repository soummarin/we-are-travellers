const FALLBACK_SITE_URL = "https://wearetravellers.com";

export const SITE_CONFIG = {
  name: "We Are Travellers",
  tagline: "An independent travel journal",
  description:
    "An immersive independent travel journal dedicated to destinations, cultural dispatches, and thoughtful slow-travel routes across seven continents.",
  author: "Yasmine Larbi",
  contactEmail: "hello@wearetravellers.com",
  defaultOgImage: "/images/hero-greece.jpg",
} as const;

export function getSiteUrl(): string {
  const envUrl = import.meta.env?.VITE_SITE_URL;
  if (typeof envUrl === "string" && envUrl.trim().length > 0) {
    return envUrl.replace(/\/+$/, "");
  }
  return FALLBACK_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalizedPath}`;
}
