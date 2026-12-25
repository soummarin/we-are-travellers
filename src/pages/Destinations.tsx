import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Search } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import EmptyState from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { continents, getAllArticles } from "@/data/destinations";
import { toAbsoluteUrl } from "@/lib/site";

const Destinations = () => {
  const [filterQuery, setFilterQuery] = useState("");
  const [selectedContinent, setSelectedContinent] = useState<string>("all");

  const totalCountries = continents.reduce((n, c) => n + c.countries.length, 0);
  const totalArticles = useMemo(() => getAllArticles().length, []);

  const filteredContinents = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return continents
      .filter((c) => selectedContinent === "all" || c.slug === selectedContinent)
      .map((c) => {
        if (!q) return c;
        const continentMatch = c.name.toLowerCase().includes(q);
        const matchingCountries = c.countries.filter(
          (country) =>
            continentMatch ||
            country.name.toLowerCase().includes(q) ||
            (country.regions ?? []).some((r) => r.toLowerCase().includes(q)) ||
            (country.categories ?? []).some((cat) => cat.toLowerCase().includes(q))
        );
        return { ...c, countries: matchingCountries };
      })
      .filter((c) => c.countries.length > 0);
  }, [filterQuery, selectedContinent]);

  return (
    <Layout>
      <SEO
        title="Destinations"
        description={`Explore ${continents.length} continents, ${totalCountries} countries, and ${totalArticles} slow-travel dispatches across the We Are Travellers atlas.`}
        path="/destinations"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Destinations Atlas — We Are Travellers",
            url: toAbsoluteUrl("/destinations"),
            description: `Explore ${continents.length} continents and ${totalCountries} countries.`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Destinations", item: toAbsoluteUrl("/destinations") },
            ],
          },
        ]}
      />

      {/* Editorial Header */}
      <section className="border-b border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-18">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Destinations" }]}
            className="mb-6"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold mb-3">
                The World Atlas
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.02]">
                Seven continents, <span className="italic text-primary">told place by place.</span>
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {continents.length} continents, {totalCountries} countries, and {totalArticles} field stories. Choose a continent or filter by country, region, or theme.
              </p>
            </div>

            {/* Filter control */}
            <div className="lg:col-span-5">
              <search>
                <Label htmlFor="atlas-filter" className="mb-2">
                  Filter countries or regions
                </Label>
                <div className="relative">
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <Input
                    id="atlas-filter"
                    type="search"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="e.g. Japan, Patagonia, Alps, Sahara…"
                    className="bg-card pl-10 pr-4"
                  />
                </div>
              </search>
            </div>
          </div>

          {/* Continent pills */}
          <div className="flex flex-wrap gap-2 mt-8" role="group" aria-label="Filter by continent">
            <button
              type="button"
              aria-pressed={selectedContinent === "all"}
              onClick={() => setSelectedContinent("all")}
              className={`min-h-10 px-4 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                selectedContinent === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
              }`}
            >
              All ({continents.length})
            </button>
            {continents.map((c) => {
              const active = selectedContinent === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedContinent(c.slug)}
                  className={`min-h-10 px-4 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Continents grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {filteredContinents.length === 0 ? (
          <EmptyState
            title="No destinations matched"
            description={`No countries or regions matched "${filterQuery}". Reset your filters to browse all ${totalCountries} countries.`}
            action={
              <Button
                onClick={() => {
                  setFilterQuery("");
                  setSelectedContinent("all");
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContinents.map((continent) => {
              const cover = continent.slug === "asia" ? "/images/dest-japan.jpg" : continent.heroImage;
              const storyCount = continent.countries.reduce((n, co) => n + co.articles.length, 0);
              return (
                <article
                  key={continent.slug}
                  className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col hover:border-primary/60 transition-colors"
                >
                  <Link
                    to={`/destinations/${continent.slug}`}
                    className="relative aspect-[16/10] block overflow-hidden bg-ocean-scrim"
                  >
                    <EditorialImage
                      src={cover}
                      alt={`${continent.name} overview`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 photo-scrim-bottom" />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-2">
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-on-scrim leading-tight">
                          {continent.name}
                        </h2>
                        <p className="text-xs text-ocean-on-scrim-muted mt-0.5">
                          {continent.countries.length} countries · {storyCount} stories
                        </p>
                      </div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-ocean-scrim/70 text-ocean-on-scrim-accent border border-white/15 group-hover:bg-ocean-on-scrim-accent group-hover:text-ocean-scrim transition-colors shrink-0">
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                      {continent.introduction}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {continent.countries.map((country) => (
                        <Link
                          key={country.slug}
                          to={`/destinations/${continent.slug}/${country.slug}`}
                          className="inline-flex items-center gap-1.5 bg-muted/70 border border-border rounded-md px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                          <span>{country.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Destinations;
