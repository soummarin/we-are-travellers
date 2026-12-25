import { Helmet } from "react-helmet-async";
import { SITE_CONFIG, toAbsoluteUrl } from "@/lib/site";

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE = "/images/og-cover.jpg";

const SEO = ({ title, description, path, image, type = "website", jsonLd }: SEOProps) => {
  const fullTitle = title === SITE_CONFIG.name ? `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}` : `${title} · ${SITE_CONFIG.name}`;
  const canonicalUrl = toAbsoluteUrl(path);
  const ogImage = toAbsoluteUrl(image ?? DEFAULT_OG_IMAGE);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_CONFIG.name} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
