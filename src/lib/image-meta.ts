export interface ImageDimensions {
  width: number;
  height: number;
}

export const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  "/images/about-editorial.jpg": { width: 864, height: 1152 },
  "/images/africa-lion.jpg": { width: 854, height: 1280 },
  "/images/asia-temple.jpg": { width: 1600, height: 1067 },
  "/images/bloggers.jpg": { width: 1245, height: 1280 },
  "/images/dest-japan.jpg": { width: 1344, height: 756 },
  "/images/france.jpg": { width: 1600, height: 1046 },
  "/images/guide-asia.jpg": { width: 864, height: 1152 },
  "/images/guide-europe.jpg": { width: 864, height: 1152 },
  "/images/guide-planner.jpg": { width: 864, height: 1152 },
  "/images/hero-camping.jpg": { width: 1600, height: 1038 },
  "/images/hero-desert.jpg": { width: 1600, height: 1200 },
  "/images/hero-greece.jpg": { width: 1600, height: 1067 },
  "/images/iceland.jpg": { width: 1600, height: 1068 },
  "/images/morocco.jpg": { width: 1024, height: 1280 },
  "/images/northern-lights.jpg": { width: 920, height: 1280 },
  "/images/world-map.jpg": { width: 1600, height: 1067 },
  "/images/og-cover.jpg": { width: 1200, height: 630 },
};

export function getWebpVariants(src: string): { full: string; medium: string } | null {
  if (!src.startsWith("/images/") || !src.endsWith(".jpg") || src.endsWith("og-cover.jpg")) {
    return null;
  }
  const stem = src.slice(0, -4);
  return {
    full: `${stem}.webp`,
    medium: `${stem}-800.webp`,
  };
}
