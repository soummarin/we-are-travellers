import { Link } from "react-router-dom";
import { ArrowRight, Camera, Coffee, Compass, Globe2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Button } from "@/components/ui/button";
import { continents, getAllArticles } from "@/data/destinations";
import { travelRoutes } from "@/data/routes";
import { toAbsoluteUrl } from "@/lib/site";

const values = [
  {
    icon: Compass,
    title: "Slow travel",
    body: "Fewer stops, longer stays. The character of a place reveals itself in the third week, not the third hour.",
  },
  {
    icon: Camera,
    title: "Honest photography",
    body: "Natural light, steady patience, and scenes presented as they stood — rather than chasing viral viewpoints.",
  },
  {
    icon: Globe2,
    title: "Local context",
    body: "Pocket phrases, neighborhood markets, regional rail lines, and seasonal timing that respect the places we visit.",
  },
  {
    icon: Coffee,
    title: "Field-tested detail",
    body: "The morning ferry schedule, the quiet alley behind the harbor, and the month when coastal trails open.",
  },
];

const About = () => {
  const countriesCount = continents.reduce((n, c) => n + c.countries.length, 0);
  const articlesCount = getAllArticles().length;

  const stats = [
    { label: "Continents", value: String(continents.length) },
    { label: "Countries", value: String(countriesCount) },
    { label: "Dispatches", value: String(articlesCount) },
    { label: "Overland Routes", value: String(travelRoutes.length) },
  ];

  return (
    <Layout>
      <SEO
        title="About"
        description="The editorial philosophy behind We Are Travellers — a fictional independent travel journal exploring slow travel, honest field photography, and thoughtful routes."
        path="/about"
        image="/images/about-editorial.jpg"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About We Are Travellers",
            url: toAbsoluteUrl("/about"),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "About", item: toAbsoluteUrl("/about") },
            ],
          },
        ]}
      />

      {/* Editorial Intro */}
      <section className="border-b border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} className="mb-8" />

          <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="md:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">
                Editorial Concept &amp; Philosophy
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-semibold text-foreground leading-[0.98]">
                We travel <span className="italic text-primary">to notice.</span>
              </h1>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed max-w-xl">
                <strong>We Are Travellers</strong> is a fictional independent travel publication built around slow travel — the quiet mornings before ferries depart, conversations in neighborhood bakeries, and overland routes taken without a stopwatch.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                Created as a portfolio frontend engineering project, every dispatch, cultural phrase, itinerary, and demo field guide is curated to showcase editorial storytelling, accessible interface craft, and responsive web architecture.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link to="/destinations">
                    <span>Explore the atlas</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact">Get in touch</Link>
                </Button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative max-w-md mx-auto">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-ocean-scrim shadow-xl">
                  <EditorialImage
                    src="/images/about-editorial.jpg"
                    alt="Yasmine Larbi holding a 35mm film camera overlooking the Mediterranean at golden hour"
                    priority="hero"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-card border border-border rounded-xl p-4 shadow-lg">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-primary font-semibold">
                    Editor &amp; Photographer
                  </p>
                  <p className="font-display text-xl font-semibold text-foreground">
                    Yasmine Larbi
                  </p>
                  <p className="text-xs text-muted-foreground">
                    With field contributors Marco &amp; Sophie
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-card border border-border p-6 text-center"
            >
              <p className="font-display text-4xl md:text-5xl font-semibold text-primary tabular-nums">
                {s.value}
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mt-2 font-semibold">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16 md:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-primary mb-3 font-semibold">
              Manifesto
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight">
              How we travel and document.
            </h2>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-card border border-border p-6 hover:border-primary/60 transition-colors"
              >
                <v.icon className="w-5 h-5 text-primary mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-card border border-border p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              Have a story pitch or question?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Explore the interactive contact form demo and publication FAQ.
            </p>
          </div>
          <Button asChild>
            <Link to="/contact">
              <span>Visit contact page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <NewsletterSignup variant="hero" backgroundImage="/images/hero-camping.jpg" />
      </section>
    </Layout>
  );
};

export default About;
