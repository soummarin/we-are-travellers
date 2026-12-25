// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import { writeFileSync } from "fs";
import { resolve } from "path";
import { continents, getAllArticles } from "../src/data/destinations";
import { travelRoutes } from "../src/data/routes";
import { products } from "../src/data/products";

const BASE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || "https://wearetravellers.com").replace(/\/+$/, "");

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
}

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/destinations", changefreq: "weekly", priority: "0.9" },
  { path: "/routes", changefreq: "monthly", priority: "0.8" },
  { path: "/shop", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "yearly", priority: "0.5" },
];

const continentEntries: SitemapEntry[] = continents.map((c) => ({
  path: `/destinations/${c.slug}`,
  changefreq: "monthly",
  priority: "0.7",
}));

const countryEntries: SitemapEntry[] = continents.flatMap((c) =>
  c.countries.map((country) => ({
    path: `/destinations/${c.slug}/${country.slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  }))
);

const articleEntries: SitemapEntry[] = getAllArticles().map((a) => ({
  path: `/article/${a.id}`,
  changefreq: "yearly",
  priority: "0.6",
}));

const routeEntries: SitemapEntry[] = travelRoutes.map((r) => ({
  path: `/routes/${r.id}`,
  changefreq: "monthly",
  priority: "0.7",
}));

const productEntries: SitemapEntry[] = products.map((p) => ({
  path: `/shop/${p.id}`,
  changefreq: "monthly",
  priority: "0.6",
}));

const entries = [
  ...staticEntries,
  ...continentEntries,
  ...countryEntries,
  ...articleEntries,
  ...routeEntries,
  ...productEntries,
];

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n")
  ),
  `</urlset>`,
].join("\n");

writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${entries.length} entries for ${BASE_URL})`);
