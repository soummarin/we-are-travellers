import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Check, Clock, MapPin, Share2, User } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import ArticleCard from "@/components/ArticleCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  estimateReadMinutes,
  getArticleById,
  getRelatedArticles,
} from "@/data/destinations";
import { getRoutesForCountry } from "@/data/routes";
import { toAbsoluteUrl } from "@/lib/site";
import NotFound from "./NotFound";

const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const result = getArticleById(articleId || "");
  const [copied, setCopied] = useState(false);

  const related = useMemo(
    () => (result ? getRelatedArticles(result.article.id, 3) : []),
    [result]
  );

  const relatedRoutes = useMemo(
    () => (result?.country ? getRoutesForCountry(result.country.name) : []),
    [result]
  );

  if (!result) return <NotFound />;

  const { article, country, continent } = result;
  const readMinutes = estimateReadMinutes(article);
  const paragraphs = article.content && article.content.length > 0 ? article.content : [article.excerpt];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.info("Article link copied to clipboard.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy the link automatically. Please copy it from your browser address bar.");
    }
  };

  return (
    <Layout>
      <SEO
        title={article.title}
        description={article.excerpt}
        path={`/article/${article.id}`}
        image={article.image}
        type="article"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            author: {
              "@type": "Person",
              name: article.author ?? "We Are Travellers Editorial",
            },
            image: toAbsoluteUrl(article.image),
            mainEntityOfPage: toAbsoluteUrl(`/article/${article.id}`),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Destinations", item: toAbsoluteUrl("/destinations") },
              ...(continent && country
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
                      item: toAbsoluteUrl(`/destinations/${continent.slug}/${country.slug}`),
                    },
                  ]
                : []),
            ],
          },
        ]}
      />

      {/* Cover Hero */}
      <section className="relative h-[54vh] min-h-[400px] max-h-[600px] overflow-hidden bg-ocean-scrim text-ocean-on-scrim border-b border-border">
        <EditorialImage
          src={article.image}
          alt={article.title}
          priority="hero"
          sizes="100vw"
          className="opacity-70"
        />
        <div className="absolute inset-0 photo-scrim-hero" />

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <div className="max-w-4xl mx-auto">
            <Breadcrumbs
              tone="scrim"
              items={[
                { label: "Home", to: "/" },
                ...(continent
                  ? [{ label: continent.name, to: `/destinations/${continent.slug}` }]
                  : [{ label: "Destinations", to: "/destinations" }]),
                ...(continent && country
                  ? [{ label: country.name, to: `/destinations/${continent.slug}/${country.slug}` }]
                  : []),
                { label: article.category },
              ]}
              className="mb-4"
            />
            <Badge variant="scrim" className="mb-3">
              {article.category}
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-ocean-on-scrim leading-[1.06] max-w-4xl">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Meta & Share Bar */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            {article.author && (
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <User className="w-4 h-4 text-primary" aria-hidden="true" />
                {article.author}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
              {readMinutes} min read
            </span>
            {continent && country && (
              <Link
                to={`/destinations/${continent.slug}/${country.slug}`}
                className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline underline-offset-4"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{country.name}</span>
              </Link>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            aria-label="Copy article link"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Editorial Body */}
      <article className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <p className="font-display italic text-xl sm:text-2xl text-foreground leading-relaxed mb-8 pb-8 border-b border-border">
          {article.excerpt}
        </p>

        <div className="space-y-6">
          {paragraphs.map((paragraph, i) => (
            <div key={i} className="space-y-6">
              <p
                className={`text-foreground/90 leading-[1.78] text-base sm:text-lg max-w-[65ch] ${
                  i === 0 ? "editorial-dropcap" : ""
                }`}
              >
                {paragraph}
              </p>

              {i === 1 && country && country.heroImage !== article.image && (
                <figure className="my-8 rounded-2xl overflow-hidden border border-border bg-card">
                  <div className="aspect-[16/10] bg-ocean-scrim">
                    <EditorialImage
                      src={country.heroImage}
                      alt={`Scenes from ${country.name}`}
                      sizes="(max-width: 768px) 100vw, 760px"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                    Field note frame · {country.name}, {continent?.name}
                  </figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>

        {/* Related Destination & Route Callout */}
        {continent && country && (
          <aside className="mt-12 rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-primary font-semibold mb-1">
                  Destination Context
                </p>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Continue exploring {country.name}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Discover {country.articles.length} stories, seasonal travel windows, and local pocket phrases.
                </p>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link to={`/destinations/${continent.slug}/${country.slug}`}>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to {country.name}</span>
                </Link>
              </Button>
            </div>

            {relatedRoutes.length > 0 && (
              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2 text-xs">
                <span className="text-muted-foreground font-medium">Featured in route:</span>
                {relatedRoutes.map((r) => (
                  <Link
                    key={r.id}
                    to={`/routes/${r.id}`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 font-semibold text-primary hover:underline"
                  >
                    {r.title} ({r.duration})
                  </Link>
                ))}
              </div>
            )}
          </aside>
        )}

        {!country && (
          <div className="mt-12 pt-8 border-t border-border">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to destinations</span>
            </Link>
          </div>
        )}
      </article>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="border-y border-border bg-ocean-mid/35">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.26em] text-primary mb-2 font-semibold">
                Keep Reading
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                Related travel stories
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(({ article: rel, country: relCountry }) => (
                <ArticleCard key={rel.id} article={rel} countryName={relCountry?.name} />
              ))}
            </div>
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

export default ArticlePage;
