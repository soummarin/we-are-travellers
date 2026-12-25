export function recommendedCountries<T extends { countries: { name: string; slug: string; bestMonths: number[] }[]; slug: string }>(continents: T[], month: number) {
  if (!Number.isInteger(month) || month < 1 || month > 12) return [];
  return continents.flatMap(continent => continent.countries.filter(country => country.bestMonths.includes(month)).map(country => ({ name: country.name, path: `/destinations/${continent.slug}/${country.slug}` })));
}