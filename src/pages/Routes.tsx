import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Info, MapPin, Milestone, TrendingUp } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import SectionHeading from "@/components/SectionHeading";
import RouteCard from "@/components/RouteCard";
import EmptyState from "@/components/EmptyState";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { travelRoutes, type TravelRoute } from "@/data/routes";
import { findCountryLink } from "@/data/destinations";
import { toAbsoluteUrl } from "@/lib/site";

type DifficultyFilter = "All" | TravelRoute["difficulty"];

const DIFFICULTIES: DifficultyFilter[] = ["All", "Easy", "Moderate", "Challenging"];

const Routes = () => {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [hero, ...rest] = travelRoutes;

  const filteredRoutes = useMemo(() => {
    if (difficulty === "All") return rest;
    return travelRoutes.filter((r) => r.difficulty === difficulty);
  }, [difficulty, rest]);

  return (
    <Layout>
      <SEO
        title="Travel Routes"
        description="Multi-country itineraries shaped by slow mornings, regional trains, and thoughtful stops — complete with stop counts and illustrative budgets."
        path="/routes"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Travel Routes", item: toAbsoluteUrl("/routes") },
          ],
        }}
      />

      {/* Editorial Header */}
      <section className="border-b border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-18">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Travel Routes" }]}
            className="mb-6"
          />

          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold mb-3">
              Overland &amp; Coastal Itineraries
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.02]">
              Routes that <span className="italic text-primary">never rush.</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              Multi-country itineraries shaped by slow mornings, coastal roads, and regional rail connections. Every route includes stop counts, stage breakdowns, and illustrative budget estimates.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground bg-card border border-border rounded-lg px-3.5 py-2">
              <Info className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>
                All budgets and itineraries are illustrative editorial guides — no booking or reservation services are offered.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Featured Route Bento */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-12 gap-5 mb-16">
          <Link
            to={`/routes/${hero.id}`}
            className="lg:col-span-7 group relative rounded-2xl overflow-hidden bg-ocean-scrim min-h-[380px] lg:min-h-[460px] border border-border"
          >
            <EditorialImage
              src={hero.image}
              alt={hero.title}
              priority="hero"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="opacity-70 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 photo-scrim-hero" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10">
              <Badge variant="default" className="bg-ocean-on-scrim-accent text-ocean-scrim mb-3">
                Featured Route
              </Badge>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ocean-on-scrim leading-tight mb-2">
                {hero.title}
              </h2>
              <p className="text-sm sm:text-base text-ocean-on-scrim-muted max-w-xl mb-4">
                {hero.description}
              </p>
              <span className="inline-flex items-center gap-2 text-ocean-on-scrim-accent font-semibold text-sm group-hover:gap-3 transition-all">
                <span>Read {hero.itinerary.length}-stop itinerary</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-card border border-border p-5 flex flex-col justify-between">
              <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                  Duration
                </p>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground tabular-nums">
                  {hero.duration}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5 flex flex-col justify-between">
              <Milestone className="w-5 h-5 text-primary" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                  Itinerary Stops
                </p>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground tabular-nums">
                  {hero.itinerary.length} stops
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5 flex flex-col justify-between">
              <TrendingUp className="w-5 h-5 text-primary" aria-hidden="true" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                  Difficulty
                </p>
                <p className="font-display text-2xl font-semibold text-foreground">
                  {hero.difficulty}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5 flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">
                Illustrative Budget
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-foreground tabular-nums">
                  {hero.budget}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Estimated reference only</p>
              </div>
            </div>

            <div className="col-span-2 rounded-2xl bg-card border border-border p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                Countries Covered
              </p>
              <div className="flex flex-wrap gap-2">
                {hero.countries.map((c) => {
                  const link = findCountryLink(c);
                  return link ? (
                    <Link
                      key={c}
                      to={link.path}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-muted hover:border-primary border border-border px-3 py-1.5 rounded-md transition-colors"
                    >
                      <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                      <span>{c}</span>
                    </Link>
                  ) : (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/60 border border-border px-3 py-1.5 rounded-md"
                    >
                      <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                      <span>{c}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* All / Filtered Routes */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            eyebrow="Route Directory"
            title={difficulty === "All" ? "More itineraries" : `${difficulty} routes`}
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter routes by difficulty">
            {DIFFICULTIES.map((level) => {
              const active = difficulty === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDifficulty(level)}
                  className={`min-h-10 px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground/85 border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {filteredRoutes.length === 0 ? (
          <EmptyState
            title={`No ${difficulty.toLowerCase()} routes listed`}
            description="Reset the difficulty filter to browse all multi-country travel routes."
            action={<Button onClick={() => setDifficulty("All")}>Show all routes</Button>}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoutes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <NewsletterSignup />
      </section>
    </Layout>
  );
};

export default Routes;
