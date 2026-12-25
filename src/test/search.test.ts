import { describe, expect, it } from "vitest";
import { buildSearchIndex, searchCatalog } from "@/lib/search";

describe("global search catalog", () => {
  const index = buildSearchIndex();

  it("indexes continents, countries, articles, routes, shop guides, and static pages", () => {
    const types = new Set(index.map((item) => item.type));
    expect(types).toEqual(new Set(["continent", "country", "article", "route", "product", "page"]));
  });

  it("matches countries, articles, routes, and guides case-insensitively", () => {
    const japanResults = searchCatalog("kyoto", index);
    expect(japanResults.some((r) => r.type === "country" && r.title === "Japan")).toBe(true);
    expect(japanResults.some((r) => r.type === "article" && r.path === "/article/jp3")).toBe(true);

    const routeResults = searchCatalog("southern europe", index);
    expect(routeResults.some((r) => r.type === "route" && r.path === "/routes/southern-europe")).toBe(true);

    const shopResults = searchCatalog("handbook", index);
    expect(shopResults.some((r) => r.type === "product" && r.path === "/shop/p2")).toBe(true);

    const pageResults = searchCatalog("about", index);
    expect(pageResults.some((r) => r.type === "page" && r.path === "/about")).toBe(true);
  });

  it("returns empty array when query matches nothing", () => {
    expect(searchCatalog("zzzznonexistentplace123", index)).toEqual([]);
  });
});
