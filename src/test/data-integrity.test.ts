import { describe, expect, it } from "vitest";
import { existsSync } from "fs";
import path from "path";
import {
  continents,
  findCountryLink,
  getAllArticles,
  getArticleById,
  getContinentBySlug,
  getCountryBySlug,
  getRelatedArticles,
} from "@/data/destinations";
import { getRoutesForCountry, travelRoutes } from "@/data/routes";
import { products } from "@/data/products";

const publicDir = path.resolve(__dirname, "../../public");

describe("catalog and media integrity", () => {
  it("resolves every continent, country, and article uniquely", () => {
    expect(continents.length).toBe(7);
    const articleIds = new Set<string>();
    for (const continent of continents) {
      expect(getContinentBySlug(continent.slug)?.name).toBe(continent.name);
      for (const country of continent.countries) {
        expect(getCountryBySlug(continent.slug, country.slug)?.name).toBe(country.name);
        expect(country.articles.length).toBeGreaterThan(0);
        expect(country.bestMonths.length).toBeGreaterThan(0);
        for (const article of country.articles) {
          expect(articleIds.has(article.id)).toBe(false);
          articleIds.add(article.id);
          const resolved = getArticleById(article.id);
          expect(resolved?.country?.slug).toBe(country.slug);
          expect(resolved?.continent?.slug).toBe(continent.slug);
        }
      }
    }
    expect(getAllArticles().length).toBeGreaterThan(70);
  });

  it("provides deterministic related articles and country route cross-links", () => {
    const related = getRelatedArticles("jp1", 3);
    expect(related).toHaveLength(3);
    expect(related.every((r) => r.article.id !== "jp1")).toBe(true);

    expect(findCountryLink("Italy")?.path).toBe("/destinations/europe/italy");
    expect(getRoutesForCountry("Japan")).toHaveLength(0);
    expect(getRoutesForCountry("Vietnam").some((r) => r.id === "southeast-asia")).toBe(true);
  });

  it("verifies all referenced image files exist on disk in public/", () => {
    const imagePaths = new Set<string>();
    for (const continent of continents) {
      imagePaths.add(continent.heroImage);
      for (const country of continent.countries) {
        imagePaths.add(country.heroImage);
        for (const article of country.articles) {
          imagePaths.add(article.image);
        }
      }
    }
    for (const article of getAllArticles()) {
      imagePaths.add(article.image);
    }
    for (const route of travelRoutes) {
      imagePaths.add(route.image);
    }
    for (const product of products) {
      imagePaths.add(product.image);
    }

    for (const rel of imagePaths) {
      const fullPath = path.join(publicDir, rel.replace(/^\/+/, ""));
      expect(existsSync(fullPath), `Missing image asset: ${rel}`).toBe(true);
    }
  });
});
