import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  MapPin,
  Route as RouteIcon,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import ArticleCard from "@/components/ArticleCard";
import RouteCard from "@/components/RouteCard";
import EmptyState from "@/components/EmptyState";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  getContinentBySlug,
  getCountryBySlug,
  getLanguageBcp47,
  months,
} from "@/data/destinations";
import { getRoutesForCountry } from "@/data/routes";
import { toAbsoluteUrl } from "@/lib/site";
import NotFound from "./NotFound";

const ARTICLES_PER_PAGE = 6;

const CountryPage = () => {
  const { continent: continentSlug, country: countrySlug } = useParams<{
    continent: string;
    country: string;
  }>();
  const continent = getContinentBySlug(continentSlug || "");
  const country = getCountryBySlug(continentSlug || "", countrySlug || "");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [articlePage, setArticlePage] = useState(0);

  const matchingRoutes = useMemo(
    () => (country ? getRoutesForCountry(country.name) : []),
    [country]
  );

  if (!country) return <NotFound />;

  const availableCategories = Array.from(
    new Set(country.articles.map((a) => a.category))
  );

  const filteredArticles = activeCategory
    ? country.articles.filter((a) => a.category === activeCategory)
    : country.articles;

  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const paginatedArticles = filteredArticles.slice(
    articlePage * ARTICLES_PER_PAGE,
    (articlePage + 1) * ARTICLES_PER_PAGE
  );

  const siblingCountries = continent?.countries.filter((c) => c.slug !== country.slug) || [];
  const countryPath = `/destinations/${continent?.slug ?? ""}/${country.slug}`;

  return (
    <Layout>
      <SEO
        title={`${country.name} — Travel Guide`}
        description={country.about}
        path={countryPath}
        image={country.heroImage}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Destinations", item: toAbsoluteUrl("/destinations") },
            ...(continent
              ? [
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: continent.name,
                    item: toAbsoluteUrl(`/destinations/${continent.slug}`),
                  },
                  {
                    "@type": "ListItem",
                    position: 4,
                    name: country.name,
                    item: toAbsoluteUrl(countryPath),
                  },
                ]
              : []),
          ],
        }}
      />

      {/* Hero */}
      <section className="relative h-[58vh] min-h-[420px] max-h-[620px] overflow-hidden bg-ocean-scrim text-ocean-on-scrim border-b border-border">
        <EditorialImage
          src={country.heroImage}
          alt={`${country.name} landscape`}
          priority="hero"
          sizes="100vw"
          className="opacity-75"
        />
        <div className="absolute inset-0 photo-scrim-hero" />

        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
            <Breadcrumbs
              tone="scrim"
              items={[
                { label: "Home", to: "/" },
                { label: "Destinations", to: "/destinations" },
                ...(continent
                  ? [{ label: continent.name, to: `/destinations/${continent.slug}` }]
                  : []),
                { label: country.name },
              ]}
            />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.28em] text-ocean-on-scrim-accent font-semibold mb-3">
              {continent?.name} · Destination Guide
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-semibold text-ocean-on-scrim leading-[0.96]">
              {country.name}
            </h1>
          </div>
        </div>
      </section>

      {/* About & Quick Regions */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8">
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed font-normal">
              {country.about}
            </p>
          </div>
          <aside className="md:col-span-4 rounded-2xl bg-card border border-border p-5 space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                Stories in archive
              </p>
              <p className="font-display text-2xl font-semibold text-foreground tabular-nums">
                {country.articles.length} {country.articles.length === 1 ? "article" : "articles"}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                Best months
              </p>
              <p className="text-sm font-medium text-primary mt-0.5">
                {country.bestMonths.map((m) => months[m - 1]).join(" · ")}
              </p>
            </div>
            {country.regions && country.regions.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-2">
                  Key regions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {country.regions.map((region) => (
                    <Badge key={region} variant="secondary">
                      {region}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {country.categories && country.categories.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold mb-2">
                  Themes covered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {country.categories.map((cat) => (
                    <Badge key={cat} variant="outline">
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Articles & Category Filters */}
      <section className="border-t border-border bg-ocean-mid/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-primary mb-2 font-semibold">
                Travel Journal
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                Stories from <span className="italic text-primary">{country.name}</span>
              </h2>
            </div>

            {availableCategories.length > 0 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories by category">
                <button
                  type="button"
                  aria-pressed={activeCategory === null}
                  onClick={() => {
                    setActiveCategory(null);
                    setArticlePage(0);
                  }}
                  className={`min-h-10 rounded-lg px-3.5 py-1.5 border text-xs font-semibold transition-colors ${
                    activeCategory === null
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  All ({country.articles.length})
                </button>
                {availableCategories.map((cat) => {
                  const count = country.articles.filter((a) => a.category === cat).length;
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveCategory(isActive ? null : cat);
                        setArticlePage(0);
                      }}
                      className={`inline-flex items-center gap-1.5 min-h-10 rounded-lg px-3.5 py-1.5 border text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cat}</span>
                      <span className="opacity-70 tabular-nums">({count})</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {paginatedArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} countryName={country.name} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Page ${i + 1}`}
                      aria-current={i === articlePage ? "page" : undefined}
                      onClick={() => setArticlePage(i)}
                      className={`w-10 h-10 rounded-lg text-xs font-semibold border transition-colors ${
                        i === articlePage
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:border-primary"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title={`No ${activeCategory} stories yet`}
              description={`We haven't published a dedicated ${activeCategory?.toLowerCase()} dispatch for ${country.name} yet.`}
              action={
                <Button onClick={() => setActiveCategory(null)}>
                  Show all {country.articles.length} stories
                </Button>
              }
            />
          )}
        </div>
      </section>

      {/* Pocket Phrases */}
      {country.phrases && country.phrases.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 md:px-8 py-14 md:py-16">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-primary mb-2 font-semibold">
              Pocket Phrases
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              How to say it in <span className="italic text-primary">{country.phrases[0].language}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {country.phrases.map((phrase, i) => (
              <div
                key={i}
                className="rounded-2xl bg-card border border-border px-6 py-7 text-center"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary mb-2.5 font-semibold">
                  {phrase.translation}
                </p>
                <p
                  lang={getLanguageBcp47(phrase.language)}
                  className="text-2xl font-semibold text-foreground font-display"
                >
                  {phrase.original}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Best Time to Visit */}
      {country.bestMonths.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 md:px-8 pb-14 md:pb-16">
          <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 md:p-10">
            <div className="flex items-center gap-2.5 mb-3">
              <CalendarDays className="w-5 h-5 text-primary" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.26em] text-primary font-semibold">
                Seasonal Window
              </p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Best time to visit {country.name}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 max-w-2xl leading-relaxed">
              Highlighted months indicate balanced weather and lighter crowds. Click any recommended month to inspect other destinations peaking at the same time.
            </p>
            <div className="flex flex-wrap gap-2">
              {months.map((month, i) => {
                const isBest = country.bestMonths.includes(i + 1);
                return isBest ? (
                  <Link
                    key={month}
                    to={`/?month=${i + 1}`}
                    className="inline-flex items-center justify-center min-h-10 px-4 py-2 rounded-lg text-xs font-semibold border bg-primary text-primary-foreground border-primary hover:opacity-90 transition-opacity"
                  >
                    {month}
                  </Link>
                ) : (
                  <span
                    key={month}
                    className="inline-flex items-center justify-center min-h-10 px-4 py-2 rounded-lg text-xs font-medium border bg-muted/60 text-muted-foreground border-border"
                  >
                    {month}
                  </span>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Travel Routes */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 pb-14 md:pb-16">
        {matchingRoutes.length > 0 ? (
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-primary font-semibold mb-2">
              <RouteIcon className="w-4 h-4" aria-hidden="true" />
              <span>Multi-Country Itineraries</span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-foreground mb-6">
              Routes passing through {country.name}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {matchingRoutes.map((route) => (
                <RouteCard key={route.id} route={route} />
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-1">
                Overland Planning
              </p>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Looking for multi-country itineraries?
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Explore our full collection of slow-travel routes with day-by-day stages.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link to="/routes">
                <span>Browse routes</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 pb-16">
        <NewsletterSignup variant="split" backgroundImage={country.heroImage} />
      </section>

      {/* Siblings */}
      {siblingCountries.length > 0 && continent && (
        <section className="border-t border-border bg-ocean-mid/30">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-primary mb-4 font-semibold">
              Also in {continent.name}
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {siblingCountries.map((c) => (
                <Link
                  key={c.slug}
                  to={`/destinations/${continent.slug}/${c.slug}`}
                  className="inline-flex items-center gap-1.5 bg-card border border-border rounded-lg px-4 py-2 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{c.name}</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default CountryPage;
