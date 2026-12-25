import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  FileText,
  Info,
  ShoppingCart,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { getProductById, products } from "@/data/products";
import { toAbsoluteUrl } from "@/lib/site";
import NotFound from "./NotFound";

const ProductDetailPage = () => {
  const { add } = useCart();
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId || "");

  if (!product) return <NotFound />;

  const otherProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <Layout>
      <SEO
        title={product.name}
        description={product.description}
        path={`/shop/${product.id}`}
        image={product.image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: toAbsoluteUrl(product.image),
            offers: {
              "@type": "Offer",
              price: product.price.toFixed(2),
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: toAbsoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Shop", item: toAbsoluteUrl("/shop") },
              {
                "@type": "ListItem",
                position: 3,
                name: product.name,
                item: toAbsoluteUrl(`/shop/${product.id}`),
              },
            ],
          },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/shop" },
            { label: product.name },
          ]}
          className="mb-8"
        />

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-border bg-ocean-scrim aspect-[3/4]">
            <EditorialImage
              src={product.image}
              alt={`${product.name} editorial cover`}
              priority="hero"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          <div className="md:col-span-7">
            <Badge variant="secondary" className="mb-3">
              Illustrative Field Guide · Demo
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-[1.06]">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-1" aria-label={`Rated ${product.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${
                      j < Math.floor(product.rating)
                        ? "text-primary fill-primary"
                        : "text-muted-foreground/30"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-muted-foreground text-sm tabular-nums">
                ({product.rating} / 5)
              </span>
            </div>

            <p className="text-foreground/90 leading-relaxed mb-6 text-base sm:text-lg">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-primary" aria-hidden="true" />
                {product.pages} pages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
                {product.format}
              </span>
            </div>

            <div className="bg-card border border-border p-6 rounded-2xl mb-8 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-4xl font-semibold text-foreground tabular-nums">
                  €{product.price.toFixed(2)}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-primary font-semibold">
                  Illustrative demo item
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    add(product.id);
                    toast.info(`${product.name} added to your session demo cart.`);
                  }}
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>Add to demo cart</span>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/cart">View cart</Link>
                </Button>
              </div>

              <p className="text-xs text-muted-foreground flex items-start gap-2 pt-1">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  No real purchase, payment, or download occurs. Cart state resets if you refresh the page.
                </span>
              </p>
            </div>

            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground mb-4">
              What&apos;s included in this guide
            </h2>
            <ul className="space-y-3">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 border-t border-border">
        <h2 className="font-display text-3xl font-semibold text-foreground mb-6">Chapter outline</h2>
        <div className="space-y-3">
          {product.contents.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-card border border-border p-5 rounded-xl"
            >
              <span className="text-primary font-semibold text-sm tabular-nums shrink-0 mt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-foreground/90 leading-relaxed text-sm sm:text-base">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all guides</span>
          </Link>
        </div>
      </section>

      {otherProducts.length > 0 && (
        <section className="border-t border-border bg-ocean-mid/35">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
            <h2 className="font-display text-3xl font-semibold text-foreground mb-8">
              More field guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetailPage;
