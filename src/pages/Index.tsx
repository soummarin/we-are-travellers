import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Compass, MapPin, Search } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import NewsletterSignup from "@/components/NewsletterSignup";
import EditorialImage from "@/components/EditorialImage";
import SectionHeading from "@/components/SectionHeading";
import RouteCard from "@/components/RouteCard";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/hooks/useSearch";
import { recommendedCountries } from "@/lib/travel-month";
import { searchCatalog } from "@/lib/search";
import { toAbsoluteUrl } from "@/lib/site";
import {
  continents,
  featuredArticles,
  getAllArticlesWithContext,
  monthFullNames,
  months,
} from "@/data/destinations";
import { travelRoutes } from "@/data/routes";
import { products } from "@/data/products";

const DISPATCH_IDS = new Set(["jp3", "pt1", "is1", "pe1", "vn2"]);

const Index = () => {
  const [params, setParams] = useSearchParams();
  const [heroQuery, setHeroQuery] = useState("");
  const { openSearch } = useSearch();

  const rawMonth = Number(params.get("month"));
  const selectedMonth = Number.isInteger(rawMonth) && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : 0;
  const recommendations = recommendedCountries(continents, selectedMonth);

  const [leadFeature, secondFeature, thirdFeature] = featuredArticles;
  const allWithContext = useMemo(() => getAllArticlesWithContext(), []);
  const latestDispatches = useMemo(
    () => allWithContext.filter((item) => DISPATCH_IDS.has(item.article.id)),
    [allWithContext]
  );

  const liveMatches = useMemo(() => {
    const trimmed = heroQuery.trim();
    if (!trimmed) return [];
    return searchCatalog(trimmed).slice(0, 5);
  }, [heroQuery]);

  const countriesCount = continents.reduce((n, c) => n + c.countries.length, 0);
  const articlesCount = allWithContext.length;

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openSearch(heroQuery);
  };

  const selectMonth = (monthNum: number) => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (selectedMonth === monthNum) {
          next.delete("month");
        } else {
          next.set("month", String(monthNum));
        }
        return next;
      },
      { preventScrollReset: true }
    );
  };

  return (
    <Layout>
      <SEO
        title="We Are Travellers"
        description="An independent travel journal — slow-travel dispatches, destination field guides, and overland itineraries across seven continents."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "We Are Travellers",
          url: toAbsoluteUrl("/"),
          description:
            "An independent travel journal dedicated to destinations, cultural discoveries, and slow-travel routes.",
        }}
      />

      {/* ───────── HERO ───────── */}
      <section className="relative bg-ocean-scrim text-ocean-on-scrim overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <EditorialImage
            src="/images/hero-greece.jpg"
            alt="Whitewashed domes overlooking the deep blue Aegean caldera at quiet morning light"
            priority="hero"
            sizes="100vw"
            className="opacity-55"
          />
          <div className="absolute inset-0 photo-scrim-hero" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 sm:py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-ocean-on-scrim-accent">
                <span className="w-8 h-px bg-ocean-on-scrim-accent" aria-hidden="true" />
                <span>Independent Travel Journal · {continents.length} Continents</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-ocean-on-scrim leading-[0.98] tracking-tight">
                We Are Travellers.
                <span className="block italic font-normal text-ocean-on-scrim-accent mt-2 text-3xl sm:text-4xl md:text-5xl">
                  Dispatches from the long way around.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ocean-on-scrim-muted max-w-xl leading-relaxed">
                Cultural field notes, coastal roads, and unhurried overland routes across {countriesCount} countries and {articlesCount} stories — written for curious minds who prefer depth over checklists.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg" className="bg-ocean-on-scrim-accent text-ocean-scrim hover:bg-ocean-on-scrim-accent/90">
                  <Link to="/destinations">
                    <span>Explore the atlas</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-ocean-scrim/50 text-ocean-on-scrim hover:bg-ocean-scrim/80 hover:border-ocean-on-scrim-accent hover:text-ocean-on-scrim-accent"
                >
                  <Link to="/routes">Browse travel routes</Link>
                </Button>
              </div>
            </motion.div>

            {/* Connected Search Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl bg-ocean-scrim/85 backdrop-blur-md border border-white/15 p-5 sm:p-6 shadow-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-on-scrim-accent mb-2">
                  Search the archive
                </p>
                <p className="text-sm text-ocean-on-scrim-muted mb-4">
                  Search across {countriesCount} countries, {articlesCount} journal stories, routes, and field guides.
                </p>

                <search>
                  <form onSubmit={handleHeroSearchSubmit} className="space-y-3">
                    <label htmlFor="hero-search-input" className="visually-hidden">
                      Search destinations, stories, routes, or guides
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Search
                          className="w-4 h-4 text-ocean-on-scrim-accent absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="hero-search-input"
                          type="search"
                          value={heroQuery}
                          onChange={(e) => setHeroQuery(e.target.value)}
                          placeholder="Japan, Patagonia, Kyoto, safari…"
                          className="w-full min-h-11 rounded-lg bg-white/10 border border-white/20 pl-10 pr-3.5 py-2.5 text-sm text-ocean-on-scrim placeholder:text-ocean-on-scrim-muted/70 focus:outline-none focus:border-ocean-on-scrim-accent"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="bg-ocean-on-scrim-accent text-ocean-scrim hover:bg-ocean-on-scrim-accent/90 shrink-0"
                      >
                        Search
                      </Button>
                    </div>
                  </form>
                </search>

                {liveMatches.length > 0 ? (
                  <div className="mt-3 pt-3 border-t border-white/15 space-y-1" aria-live="polite">
                    {liveMatches.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-ocean-on-scrim hover:bg-white/10 transition-colors"
                      >
                        <span className="truncate font-medium">{item.title}</span>
                        <span className="text-[10px] uppercase tracking-wider text-ocean-on-scrim-accent shrink-0">
                          {item.type}
                        </span>
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={() => openSearch(heroQuery)}
                      className="w-full text-left px-2.5 pt-1 text-xs font-semibold text-ocean-on-scrim-accent hover:underline"
                    >
                      Open full search results →
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 pt-3.5 border-t border-white/15 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-ocean-on-scrim-muted mr-1">Popular:</span>
                    {[
                      { label: "Japan", path: "/destinations/asia/japan" },
                      { label: "Iceland", path: "/destinations/europe/iceland" },
                      { label: "Morocco", path: "/destinations/africa/morocco" },
                      { label: "Peru", path: "/destinations/south-america/peru" },
                    ].map((quick) => (
                      <Link
                        key={quick.path}
                        to={quick.path}
                        className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-ocean-on-scrim transition-colors"
                      >
                        {quick.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── FEATURED STORIES & DISPATCHES ───────── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <SectionHeading
          eyebrow="Featured Dispatches"
          title={
            <>
              Letters from <span className="italic text-primary">the road</span>
            </>
          }
          subtitle="Reported from ferries, stone towns, mountain passes, and quiet morning markets."
          actionLabel="Explore all stories"
          actionTo="/destinations"
          className="mb-10"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Lead story */}
          <article className="lg:col-span-7 group relative rounded-2xl overflow-hidden bg-ocean-scrim min-h-[400px] lg:min-h-[540px] border border-border">
            <Link to={`/article/${leadFeature.id}`} className="block h-full">
              <EditorialImage
                src={leadFeature.image}
                alt={leadFeature.title}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="transition-transform duration-700 group-hover:scale-105 opacity-75"
              />
              <div className="absolute inset-0 photo-scrim-hero" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default" className="bg-ocean-on-scrim-accent text-ocean-scrim">
                    Cover Story
                  </Badge>
                  <Badge variant="scrim">{leadFeature.category}</Badge>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-ocean-on-scrim leading-tight max-w-2xl">
                  {leadFeature.title}
                </h3>
                <p className="text-sm sm:text-base text-ocean-on-scrim-muted max-w-xl leading-relaxed">
                  {leadFeature.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-ocean-on-scrim-accent font-semibold text-sm pt-1 group-hover:gap-3 transition-all">
                  <span>Read full dispatch</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>

          {/* Right column: two visual stories + dispatch index */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
              {[secondFeature, thirdFeature].map((story) => (
                <article
                  key={story.id}
                  className="group relative rounded-2xl overflow-hidden bg-ocean-scrim aspect-[4/5] sm:aspect-[3/4] border border-border"
                >
                  <Link to={`/article/${story.id}`} className="block h-full">
                    <EditorialImage
                      src={story.image}
                      alt={story.title}
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="transition-transform duration-700 group-hover:scale-105 opacity-75"
                    />
                    <div className="absolute inset-0 photo-scrim-bottom" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ocean-on-scrim-accent mb-1.5">
                        {story.category}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-ocean-on-scrim leading-snug line-clamp-3">
                        {story.title}
                      </h3>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Editor&apos;s Picks Across the Atlas
                </h3>
                <Compass className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
              <ul className="divide-y divide-border">
                {latestDispatches.map(({ article, country }, idx) => (
                  <li key={article.id}>
                    <Link
                      to={`/article/${article.id}`}
                      className="group flex items-start gap-3.5 py-3 hover:text-primary transition-colors"
                    >
                      <span className="text-xs font-semibold text-primary tabular-nums pt-0.5 w-5 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-0.5">
                          {country?.name} · {article.category}
                        </p>
                        <p className="font-display text-base font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {article.title}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── DESTINATION DISCOVERY (7 CONTINENTS) ───────── */}
      <section className="border-t border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <SectionHeading
            eyebrow="Destination Atlas"
            title={
              <>
                Seven continents, <span className="italic text-primary">twenty-six countries</span>
              </>
            }
            subtitle="Step from continent overviews into regional field notes, pocket phrases, and seasonal windows."
            actionLabel="Browse full atlas"
            actionTo="/destinations"
            className="mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {continents.map((c, idx) => {
              const storyCount = c.countries.reduce((n, co) => n + co.articles.length, 0);
              const cover = c.slug === "asia" ? "/images/dest-japan.jpg" : c.heroImage;
              const isLead = idx === 0;
              return (
                <Link
                  key={c.slug}
                  to={`/destinations/${c.slug}`}
                  className={`group relative overflow-hidden rounded-2xl bg-ocean-scrim border border-border hover:border-primary/70 transition-colors ${
                    isLead ? "sm:col-span-2 aspect-[16/10] sm:aspect-auto sm:min-h-[260px]" : "aspect-[4/3]"
                  }`}
                >
                  <EditorialImage
                    src={cover}
                    alt={`${c.name} landscape`}
                    sizes={isLead ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
                    className="opacity-70 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 photo-scrim-bottom" />
                  <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-on-scrim-accent tabular-nums">
                      {String(idx + 1).padStart(2, "0")} / Continent
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-on-scrim leading-tight">
                        {c.name}
                      </h3>
                      <p className="text-xs text-ocean-on-scrim-muted mt-1.5">
                        {c.countries.length} countries · {storyCount} stories
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── TRAVEL ROUTES ───────── */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <SectionHeading
            eyebrow="Overland & Coastal Routes"
            title={
              <>
                Itineraries shaped <span className="italic text-primary">by pace</span>
              </>
            }
            subtitle="Multi-country journeys with day-by-day stages, realistic stops, and illustrative budget estimates."
            actionLabel={`View all ${travelRoutes.length} routes`}
            actionTo="/routes"
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelRoutes.slice(0, 3).map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SEASONAL CALENDAR ───────── */}
      <section className="border-t border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-primary mb-2.5">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>Seasonal Calendar</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
              When do you want to travel?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Select a month to see destinations at their seasonal sweet spot for weather, light, and quieter trails.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto" role="group" aria-label="Travel month selector">
            {months.map((m, index) => {
              const monthNum = index + 1;
              const isSelected = selectedMonth === monthNum;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectMonth(monthNum)}
                  className={`min-h-11 px-4 sm:px-5 py-2 rounded-lg border text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center" aria-live="polite">
            {selectedMonth >= 1 && selectedMonth <= 12 ? (
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 max-w-4xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-border">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Recommended in {monthFullNames[selectedMonth - 1]}
                  </h3>
                  <button
                    type="button"
                    onClick={() => selectMonth(selectedMonth)}
                    className="text-xs font-semibold text-muted-foreground hover:text-primary underline underline-offset-4 self-center sm:self-auto"
                  >
                    Clear month filter
                  </button>
                </div>

                {recommendations.length > 0 ? (
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {recommendations.map((country) => (
                      <Link
                        key={country.path}
                        to={country.path}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                        <span>{country.name}</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4">
                    No seasonal recommendations listed for this month yet. Try another month.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Tip: Try{" "}
                <button
                  type="button"
                  onClick={() => selectMonth(5)}
                  className="text-primary font-semibold hover:underline underline-offset-4"
                >
                  May shoulder season
                </button>{" "}
                or{" "}
                <button
                  type="button"
                  onClick={() => selectMonth(10)}
                  className="text-primary font-semibold hover:underline underline-offset-4"
                >
                  October autumn routes
                </button>{" "}
                for balanced weather and fewer crowds.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ───────── FEATURED FIELD GUIDES ───────── */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <SectionHeading
            eyebrow="Editorial Editions (Demo Shop)"
            title={
              <>
                Field guides made <span className="italic text-primary">for the long haul</span>
              </>
            }
            subtitle="Illustrative digital handbooks and route planners demonstrating the in-memory shopping cart. No payments are processed."
            actionLabel="Browse all guides"
            actionTo="/shop"
            className="mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── NEWSLETTER PREVIEW ───────── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <NewsletterSignup />
      </section>
    </Layout>
  );
};

export default Index;
