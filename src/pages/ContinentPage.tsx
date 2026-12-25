import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import SectionHeading from "@/components/SectionHeading";
import ArticleCard from "@/components/ArticleCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Button } from "@/components/ui/button";
import { getContinentBySlug } from "@/data/destinations";
import { toAbsoluteUrl } from "@/lib/site";
import NotFound from "./NotFound";

const ContinentPage = () => {
  const { continent: continentSlug } = useParams<{ continent: string }>();
  const continent = getContinentBySlug(continentSlug || "");
  const [showAllArticles, setShowAllArticles] = useState(false);

  const articlePairs = useMemo(() => {
    if (!continent) return [];
    return continent.countries.flatMap((country) =>
      country.articles.map((article) => ({ article, countryName: country.name }))
    );
  }, [continent]);

  if (!continent) return <NotFound />;

  const heroCover = continent.slug === "asia" ? "/images/dest-japan.jpg" : continent.heroImage;
  const visibleArticles = showAllArticles ? articlePairs : articlePairs.slice(0, 6);

  return (
    <Layout>
      <SEO
        title={`${continent.name} — Destinations`}
        description={continent.introduction}
        path={`/destinations/${continent.slug}`}
        image={heroCover}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Destinations", item: toAbsoluteUrl("/destinations") },
            {
              "@type": "ListItem",
              position: 3,
              name: continent.name,
              item: toAbsoluteUrl(`/destinations/${continent.slug}`),
            },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative bg-ocean-scrim text-ocean-on-scrim overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <EditorialImage
            src={heroCover}
            alt={`${continent.name} landscape`}
            priority="hero"
            sizes="100vw"
            className="opacity-50"
          />
          <div className="absolute inset-0 photo-scrim-hero" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <Breadcrumbs
            tone="scrim"
            items={[
              { label: "Home", to: "/" },
              { label: "Destinations", to: "/destinations" },
              { label: continent.name },
            ]}
            className="mb-8"
          />

          <p className="text-[11px] uppercase tracking-[0.28em] text-ocean-on-scrim-accent mb-3 font-semibold">
            Continent Guide
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-semibold text-ocean-on-scrim leading-[1.0]">
            {continent.name}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ocean-on-scrim-muted max-w-3xl leading-relaxed">
            {continent.introduction}
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-ocean-on-scrim-muted border-t border-white/15 pt-6">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-ocean-on-scrim-accent">
                Countries
              </span>
              <span className="font-semibold text-ocean-on-scrim text-lg tabular-nums">
                {continent.countries.length}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-ocean-on-scrim-accent">
                Dispatches
              </span>
              <span className="font-semibold text-ocean-on-scrim text-lg tabular-nums">
                {articlePairs.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Countries directory */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
        <SectionHeading
          eyebrow="Explore by Country"
          title={`Places in ${continent.name}`}
          className="mb-8"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {continent.countries.map((country) => (
            <Link
              key={country.slug}
              to={`/destinations/${continent.slug}/${country.slug}`}
              className="group flex items-center gap-4 bg-card border border-border rounded-2xl p-3.5 hover:border-primary/60 transition-colors"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-ocean-scrim">
                <EditorialImage
                  src={country.heroImage}
                  alt={country.name}
                  sizes="80px"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {country.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                  <span>{country.articles.length} stories</span>
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mr-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Articles */}
      {articlePairs.length > 0 && (
        <section className="border-t border-border bg-ocean-mid/30">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
            <SectionHeading
              eyebrow="Latest Dispatches"
              title={
                <>
                  Stories from <span className="italic text-primary">{continent.name}</span>
                </>
              }
              className="mb-10"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleArticles.map(({ article, countryName }) => (
                <ArticleCard key={article.id} article={article} countryName={countryName} />
              ))}
            </div>

            {articlePairs.length > 6 && !showAllArticles && (
              <div className="mt-10 text-center">
                <Button variant="outline" onClick={() => setShowAllArticles(true)}>
                  Show all {articlePairs.length} stories from {continent.name}
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <NewsletterSignup />
      </section>
    </Layout>
  );
};

export default ContinentPage;
