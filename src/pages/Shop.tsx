import { Info } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { products } from "@/data/products";
import { toAbsoluteUrl } from "@/lib/site";

const Shop = () => {
  return (
    <Layout>
      <SEO
        title="Shop"
        description="Illustrative editorial field guides and route planners demonstrating the in-memory portfolio shopping experience. No real purchases are processed."
        path="/shop"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Shop", item: toAbsoluteUrl("/shop") },
          ],
        }}
      />

      <section className="border-b border-border bg-ocean-mid/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-18">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Shop" }]} className="mb-6" />

          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold mb-3">
              Editorial Shop · Demo
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.02]">
              Guides crafted <span className="italic text-primary">for slow miles.</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              Field handbooks, coastal maps, and printable route planners designed around unhurried travel.
            </p>
            <div className="mt-5 inline-flex items-start gap-2.5 text-xs text-muted-foreground bg-card border border-border rounded-lg px-4 py-3">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Illustrative portfolio demo:</strong> These guides are fictional products. No payments are taken, no files are delivered, and cart items live only in React memory during this browser session.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <NewsletterSignup />
      </section>
    </Layout>
  );
};

export default Shop;
