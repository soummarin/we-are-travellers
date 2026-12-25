import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  Clock,
  DollarSign,
  Info,
  Lightbulb,
  MapPin,
  Milestone,
  Sun,
  TrendingUp,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import RouteCard from "@/components/RouteCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Badge } from "@/components/ui/badge";
import { getRouteById, travelRoutes } from "@/data/routes";
import { findCountryLink } from "@/data/destinations";
import { toAbsoluteUrl } from "@/lib/site";
import NotFound from "./NotFound";

const RouteDetailPage = () => {
  const { routeId } = useParams<{ routeId: string }>();
  const route = getRouteById(routeId || "");

  if (!route) return <NotFound />;

  const otherRoutes = travelRoutes.filter((r) => r.id !== route.id).slice(0, 2);
  const destinationLinks = route.countries.map((name) => ({
    name,
    destination: findCountryLink(name),
  }));

  return (
    <Layout>
      <SEO
        title={route.title}
        description={route.description}
        path={`/routes/${route.id}`}
        image={route.image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: route.title,
            description: route.description,
            itinerary: route.itinerary.map((stop, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: `${stop.day}: ${stop.title}`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Travel Routes", item: toAbsoluteUrl("/routes") },
              {
                "@type": "ListItem",
                position: 3,
                name: route.title,
                item: toAbsoluteUrl(`/routes/${route.id}`),
              },
            ],
          },
        ]}
      />

      {/* Hero */}
      <section className="relative h-[54vh] min-h-[400px] max-h-[580px] overflow-hidden bg-ocean-scrim text-ocean-on-scrim border-b border-border">
        <EditorialImage
          src={route.image}
          alt={route.title}
          priority="hero"
          sizes="100vw"
          className="opacity-70"
        />
        <div className="absolute inset-0 photo-scrim-hero" />

        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="max-w-5xl mx-auto px-4 md:px-8 pt-6">
            <Breadcrumbs
              tone="scrim"
              items={[
                { label: "Home", to: "/" },
                { label: "Travel Routes", to: "/routes" },
                { label: route.title },
              ]}
            />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="default" className="bg-ocean-on-scrim-accent text-ocean-scrim">
                {route.duration}
              </Badge>
              <Badge variant="scrim">{route.itinerary.length} stops</Badge>
              <Badge variant="scrim">{route.difficulty}</Badge>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-ocean-on-scrim leading-[1.03] mb-2">
              {route.title}
            </h1>
            <p className="text-ocean-on-scrim-muted text-base sm:text-lg max-w-2xl">
              {route.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Structured Metrics Bar */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 grid grid-cols-2 md:grid-cols-5 gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" /> Duration
            </p>
            <p className="font-semibold text-sm text-foreground tabular-nums">{route.duration}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 mb-1">
              <Milestone className="w-3.5 h-3.5 text-primary" aria-hidden="true" /> Stops
            </p>
            <p className="font-semibold text-sm text-foreground tabular-nums">
              {route.itinerary.length} stages
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-primary" aria-hidden="true" /> Difficulty
            </p>
            <p className="font-semibold text-sm text-foreground">{route.difficulty}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 mb-1">
              <Sun className="w-3.5 h-3.5 text-primary" aria-hidden="true" /> Best Season
            </p>
            <p className="font-semibold text-sm text-foreground">{route.bestSeason}</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-primary" aria-hidden="true" /> Illustrative Budget
            </p>
            <p className="font-semibold text-sm text-foreground tabular-nums">{route.budget}</p>
          </div>
        </div>
      </div>

      {/* Overview & Related Destinations */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <p className="text-foreground/90 leading-relaxed text-lg mb-6">{route.description}</p>

        <div className="rounded-xl border border-border bg-muted/50 px-4 py-3 text-xs text-muted-foreground flex items-start gap-2.5 mb-8">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Illustrative route estimate:</strong> Indicative budget ({route.budget}) is editorial reference content only. We Are Travellers is an independent journal demo and does not book transport or lodging.
          </span>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Countries &amp; Related Destinations Covered
          </h2>
          <div className="flex flex-wrap gap-2">
            {destinationLinks.map(({ name, destination }) =>
              destination ? (
                <Link
                  key={name}
                  to={destination.path}
                  className="inline-flex items-center gap-1.5 bg-card border border-border hover:border-primary text-foreground hover:text-primary px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </Link>
              ) : (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 bg-muted/60 border border-border text-muted-foreground px-3.5 py-2 rounded-lg text-sm"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{name}</span>
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-6">
        <h2 className="font-display text-3xl font-semibold text-foreground mb-6">Route highlights</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {route.highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-card border border-border p-4 rounded-xl"
            >
              <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <span className="text-sm sm:text-base text-foreground/90">{h}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Day-by-day Itinerary */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-14">
        <div className="flex items-baseline justify-between mb-10 gap-4">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
            Itinerary stages
          </h2>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary tabular-nums">
            {route.itinerary.length} stops
          </span>
        </div>

        <ol className="space-y-0">
          {route.itinerary.map((item, i) => (
            <li
              key={i}
              className="relative pl-8 pb-10 border-l-2 border-border last:border-l-transparent last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background"
              />
              <span className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold">
                Stage {i + 1} · {item.day}
              </span>
              <h3 className="font-display text-2xl font-semibold text-foreground mt-1 mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Practical Tips */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 pb-12">
        <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 md:p-10">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-6 flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-primary" aria-hidden="true" />
            <span>Field notes &amp; practical tips</span>
          </h2>
          <ul className="space-y-3.5">
            {route.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-semibold text-sm tabular-nums mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-foreground/90 text-sm sm:text-base">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other routes */}
      {otherRoutes.length > 0 && (
        <section className="border-t border-border bg-ocean-mid/35">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-8">
              More travel routes
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {otherRoutes.map((r) => (
                <RouteCard key={r.id} route={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <Link
          to="/routes"
          className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to all travel routes</span>
        </Link>
      </div>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <NewsletterSignup />
      </section>
    </Layout>
  );
};

export default RouteDetailPage;
