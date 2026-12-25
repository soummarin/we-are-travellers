import { expect, it } from "vitest";
import { recommendedCountries } from "@/lib/travel-month";
it("recommends only countries whose best months include the selected month", () => {
  const continents = [{ slug: "europe", countries: [{ name: "France", slug: "france", bestMonths: [5, 6] }, { name: "Norway", slug: "norway", bestMonths: [7] }] }];
  expect(recommendedCountries(continents, 5)).toEqual([{ name: "France", path: "/destinations/europe/france" }]);
  expect(recommendedCountries(continents, 0)).toEqual([]);
});