import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { products } from "@/data/products";
import { continents } from "@/data/destinations";
import EditorialImage from "@/components/EditorialImage";

const Footer = () => {
  return (
    <footer className="bg-ocean-mid/50 border-t border-border text-foreground/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <Compass className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="font-display text-xl font-semibold text-foreground">
                We Are Travellers
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              An independent travel journal dedicated to destinations, cultural field notes, and thoughtful slow-travel routes across seven continents.
            </p>
            <p className="text-xs text-primary font-medium mt-4">
              Portfolio project — fictional publication and demo catalog with no real transactions.
            </p>
          </div>

          <div>
            <h2 className="font-sans font-semibold text-foreground mb-4 text-xs uppercase tracking-[0.2em]">
              Publication
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/destinations" className="text-muted-foreground hover:text-primary transition-colors">
                  Destination Atlas
                </Link>
              </li>
              <li>
                <Link to="/routes" className="text-muted-foreground hover:text-primary transition-colors">
                  Travel Routes
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">
                  Field Guides Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About the Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans font-semibold text-foreground mb-4 text-xs uppercase tracking-[0.2em]">
              Continents
            </h2>
            <ul className="space-y-2.5 text-sm">
              {continents.map((continent) => (
                <li key={continent.slug}>
                  <Link
                    to={`/destinations/${continent.slug}`}
                    className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center justify-between gap-2"
                  >
                    <span>{continent.name}</span>
                    <span className="text-xs text-muted-foreground/70">
                      ({continent.countries.length})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans font-semibold text-foreground mb-4 text-xs uppercase tracking-[0.2em]">
              Field Guides (Demo)
            </h2>
            <div className="space-y-2.5">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/shop/${product.id}`}
                  className="flex items-center gap-3 bg-card/80 border border-border rounded-xl p-2 hover:border-primary/60 transition-colors"
                >
                  <div className="w-10 h-12 rounded-md overflow-hidden shrink-0 bg-ocean-scrim">
                    <EditorialImage src={product.image} alt="" sizes="40px" priority="low" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-[11px] text-primary font-semibold tabular-nums">
                      €{product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 We Are Travellers · Independent Editorial Portfolio</p>
          <p>Illustrative stories, itineraries &amp; session-only demo cart</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
