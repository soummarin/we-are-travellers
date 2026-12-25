import { continents, getAllArticlesWithContext } from "@/data/destinations";
import { travelRoutes } from "@/data/routes";
import { products } from "@/data/products";

export type SearchItemType = "continent" | "country" | "article" | "route" | "product" | "page";

export interface SearchEntry {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle?: string;
  path: string;
  keywords: string;
}

export const STATIC_SEARCH_PAGES: SearchEntry[] = [
  {
    id: "page-home",
    type: "page",
    title: "Home",
    subtitle: "Journal front page & seasonal calendar",
    path: "/",
    keywords: "home journal front page seasonal calendar",
  },
  {
    id: "page-destinations",
    type: "page",
    title: "All Destinations",
    subtitle: "7 continents · 26 countries",
    path: "/destinations",
    keywords: "destinations atlas countries continents world",
  },
  {
    id: "page-routes",
    type: "page",
    title: "Travel Routes",
    subtitle: "Multi-country slow itineraries",
    path: "/routes",
    keywords: "routes itineraries road trip backpacking",
  },
  {
    id: "page-shop",
    type: "page",
    title: "Field Guides Shop",
    subtitle: "Illustrative travel guides & planner",
    path: "/shop",
    keywords: "shop field guides ebooks planner demo",
  },
  {
    id: "page-cart",
    type: "page",
    title: "Cart",
    subtitle: "Session-only demo shopping cart",
    path: "/cart",
    keywords: "cart checkout basket demo",
  },
  {
    id: "page-about",
    type: "page",
    title: "About",
    subtitle: "Editorial philosophy & team",
    path: "/about",
    keywords: "about story manifesto slow travel yasmine larbi",
  },
  {
    id: "page-contact",
    type: "page",
    title: "Contact",
    subtitle: "Story pitches, inquiries & FAQ",
    path: "/contact",
    keywords: "contact email faq pitches",
  },
];

export function buildSearchIndex(): SearchEntry[] {
  const continentItems: SearchEntry[] = continents.map((c) => ({
    id: `continent-${c.slug}`,
    type: "continent",
    title: c.name,
    subtitle: `${c.countries.length} countries`,
    path: `/destinations/${c.slug}`,
    keywords: `continent ${c.name} ${c.countries.map((co) => co.name).join(" ")}`,
  }));

  const countryItems: SearchEntry[] = continents.flatMap((c) =>
    c.countries.map((country) => ({
      id: `country-${c.slug}-${country.slug}`,
      type: "country" as const,
      title: country.name,
      subtitle: c.name,
      path: `/destinations/${c.slug}/${country.slug}`,
      keywords: `country ${country.name} ${c.name} ${(country.regions ?? []).join(" ")} ${(country.categories ?? []).join(" ")}`,
    }))
  );

  const articleItems: SearchEntry[] = getAllArticlesWithContext().map(({ article, country, continent }) => ({
    id: `article-${article.id}`,
    type: "article",
    title: article.title,
    subtitle: country ? `${country.name} · ${article.category}` : article.category,
    path: `/article/${article.id}`,
    keywords: `article ${article.title} ${article.category} ${article.excerpt} ${country?.name ?? ""} ${continent?.name ?? ""}`,
  }));

  const routeItems: SearchEntry[] = travelRoutes.map((r) => ({
    id: `route-${r.id}`,
    type: "route",
    title: r.title,
    subtitle: `${r.duration} · ${r.itinerary.length} stops`,
    path: `/routes/${r.id}`,
    keywords: `route ${r.title} ${r.subtitle} ${r.countries.join(" ")} ${r.difficulty}`,
  }));

  const productItems: SearchEntry[] = products.map((p) => ({
    id: `product-${p.id}`,
    type: "product",
    title: p.name,
    subtitle: `€${p.price.toFixed(2)} · Demo`,
    path: `/shop/${p.id}`,
    keywords: `product guide shop ${p.name} ${p.format} ${p.description}`,
  }));

  return [
    ...continentItems,
    ...countryItems,
    ...articleItems,
    ...routeItems,
    ...productItems,
    ...STATIC_SEARCH_PAGES,
  ];
}

export function searchCatalog(query: string, index = buildSearchIndex()): SearchEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return index;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return index.filter((entry) => {
    const haystack = `${entry.title} ${entry.subtitle ?? ""} ${entry.keywords}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}
