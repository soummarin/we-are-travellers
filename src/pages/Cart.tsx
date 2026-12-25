import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Info, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import EditorialImage from "@/components/EditorialImage";
import EmptyState from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { products } from "@/data/products";

export default function Cart() {
  const { items, total, update, clear } = useCart();
  const [completed, setCompleted] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);

  const handleSimulatedCheckout = () => {
    setOrderTotal(total);
    setCompleted(true);
    clear();
  };

  return (
    <Layout>
      <SEO
        title="Cart — Portfolio Demo"
        description="Session-only demonstration shopping cart. No payment information is collected and no real orders are processed."
        path="/cart"
      />

      <section className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/shop" },
            { label: "Cart" },
          ]}
          className="mb-6"
        />

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-3">
          Your Field Guide Cart
        </h1>

        <p className="text-sm text-muted-foreground mb-8 flex items-start gap-2.5 bg-card border border-border rounded-xl px-4 py-3">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Session-only portfolio demo:</strong> Items stay in React memory while this tab remains open and will reset on refresh. No payments, card forms, or real fulfillment exist.
          </span>
        </p>

        {completed ? (
          <div role="status" className="rounded-2xl border border-border bg-card p-8 md:p-10 max-w-2xl">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary/15 text-primary mb-4">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-foreground mb-3">
              Demo order simulation complete
            </h2>
            <p className="text-foreground/90 leading-relaxed mb-2">
              Simulated order total: <strong className="tabular-nums">€{orderTotal.toFixed(2)}</strong>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              This was an interactive frontend simulation. No payment was processed, no personal data was stored, and no digital files will be sent.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/shop">Browse field guides</Link>
              </Button>
              <Button variant="outline" onClick={() => setCompleted(false)}>
                Return to empty cart
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="Your demo cart is empty"
            description="Browse the illustrative field guides in our shop to test adding items, adjusting quantities, and simulating checkout."
            action={
              <Button asChild>
                <Link to="/shop">
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Explore field guides</span>
                </Link>
              </Button>
            }
          />
        ) : (
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
            <div className="space-y-4">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const lineTotal = product.price * item.quantity;

                return (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-border bg-card p-4 sm:p-5 flex gap-4 items-start"
                  >
                    <Link
                      to={`/shop/${product.id}`}
                      className="w-20 h-26 sm:w-24 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-ocean-scrim border border-border"
                    >
                      <EditorialImage src={product.image} alt={product.name} sizes="96px" />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/shop/${product.id}`}
                            className="font-display text-lg sm:text-xl font-semibold text-foreground hover:text-primary transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {product.format} · €{product.price.toFixed(2)} each
                          </p>
                        </div>
                        <span className="font-semibold text-foreground tabular-nums">
                          €{lineTotal.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-border">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => update(product.id, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${product.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground hover:border-primary hover:text-primary transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <input
                            aria-label={`Quantity for ${product.name}`}
                            type="number"
                            min={1}
                            max={99}
                            value={item.quantity}
                            onChange={(e) => {
                              const next = Number(e.target.value);
                              if (Number.isInteger(next) && next >= 1 && next <= 99) {
                                update(product.id, next);
                              }
                            }}
                            className="w-14 h-9 text-center rounded-lg bg-background border border-input text-sm font-semibold tabular-nums"
                          />
                          <button
                            type="button"
                            onClick={() => update(product.id, item.quantity + 1)}
                            aria-label={`Increase quantity for ${product.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground hover:border-primary hover:text-primary transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => update(product.id, 0)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-destructive transition-colors py-1.5 px-2 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs font-semibold text-muted-foreground hover:text-destructive underline underline-offset-4"
                >
                  Clear demo cart
                </button>
              </div>
            </div>

            <aside className="rounded-2xl border border-border bg-card p-6 space-y-5 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Order summary
              </h2>

              <dl className="space-y-3 text-sm border-y border-border py-4">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-semibold text-foreground tabular-nums">
                    €{total.toFixed(2)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Digital delivery (demo)</dt>
                  <dd className="text-muted-foreground">€0.00</dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border text-base">
                  <dt className="font-semibold text-foreground">Total</dt>
                  <dd data-testid="cart-total" className="font-display text-2xl font-semibold text-primary tabular-nums">
                    €{total.toFixed(2)}
                  </dd>
                </div>
              </dl>

              <Button onClick={handleSimulatedCheckout} size="lg" className="w-full">
                Complete demo order
              </Button>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Simulated checkout only. No payment details are collected and no order is transmitted.
              </p>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
}
