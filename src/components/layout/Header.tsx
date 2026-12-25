import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Search, Menu, X, ShoppingCart, ChevronDown, ArrowRight } from "lucide-react";
import { continents } from "@/data/destinations";
import SearchCommand from "@/components/SearchCommand";
import { useSearch } from "@/hooks/useSearch";
import ThemeToggle from "@/components/ThemeToggle";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

const BrandMark = () => (
  <svg
    viewBox="0 0 32 32"
    className="w-7 h-7 shrink-0"
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="7" className="fill-primary/15 stroke-primary/40" strokeWidth="1.2" />
    <circle cx="16" cy="16" r="10.5" className="stroke-primary/60 fill-none" strokeWidth="1.25" />
    <path
      d="M16 7.5L18.4 13.6L24.5 16L18.4 18.4L16 24.5L13.6 18.4L7.5 16L13.6 13.6L16 7.5Z"
      className="fill-primary/25 stroke-primary"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="16" r="1.75" className="fill-foreground" />
  </svg>
);

const Header = () => {
  const { count } = useCart();
  const { openSearch } = useSearch();
  const { pathname } = useLocation();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const megaMenuId = useId();
  const mobileMenuId = useId();

  const isDestinationsActive = pathname.startsWith("/destinations");

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [megaMenuOpen]);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium tracking-wide transition-colors py-1.5 px-2 rounded-md",
      isActive ? "text-primary font-semibold" : "text-foreground/80 hover:text-primary"
    );

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <BrandMark />
          <span className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight whitespace-nowrap">
            We Are Travellers
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-3">
          <div
            ref={megaMenuRef}
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaMenuOpen}
              aria-controls={megaMenuId}
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              className={cn(
                "flex items-center gap-1 text-sm font-medium tracking-wide transition-colors py-1.5 px-2 rounded-md",
                isDestinationsActive || megaMenuOpen
                  ? "text-primary font-semibold"
                  : "text-foreground/80 hover:text-primary"
              )}
            >
              <span>Destinations</span>
              <ChevronDown
                className={cn("w-3.5 h-3.5 transition-transform", megaMenuOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>

            {megaMenuOpen && (
              <div
                id={megaMenuId}
                className="absolute top-full left-1/2 -translate-x-1/2 w-[min(92vw,60rem)] pt-2 z-50"
              >
                <div className="bg-popover text-popover-foreground shadow-2xl rounded-2xl border border-border p-7">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-semibold">
                      7 Continents · 26 Countries
                    </p>
                    <Link
                      to="/destinations"
                      onClick={() => setMegaMenuOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline underline-offset-4"
                    >
                      <span>View full atlas</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5">
                    {continents.map((continent) => (
                      <div key={continent.slug}>
                        <Link
                          to={`/destinations/${continent.slug}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className="font-semibold text-foreground text-sm mb-2.5 block hover:text-primary transition-colors"
                        >
                          {continent.name}
                        </Link>
                        <ul className="space-y-1.5">
                          {continent.countries.map((country) => (
                            <li key={country.slug}>
                              <Link
                                to={`/destinations/${continent.slug}/${country.slug}`}
                                onClick={() => setMegaMenuOpen(false)}
                                className="text-xs text-muted-foreground hover:text-primary transition-colors block py-0.5"
                              >
                                {country.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/routes" className={navLinkClass}>
            Travel Routes
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => openSearch()}
            className="hidden sm:inline-flex items-center gap-2 min-h-10 px-3.5 py-1.5 rounded-lg border border-border bg-card/70 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            aria-label="Open global search"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="hidden md:inline text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded border border-border text-foreground/80">
              ⌘K
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => openSearch()}
            className="sm:hidden inline-flex items-center justify-center min-w-10 min-h-10 rounded-lg text-foreground/80 hover:text-primary hover:bg-muted/70 transition-colors"
            aria-label="Open global search"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <ThemeToggle />

          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center min-w-10 min-h-10 rounded-lg text-foreground/80 hover:text-primary hover:bg-muted/70 transition-colors"
            aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
          >
            <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute top-1 right-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold min-w-4 h-4 px-1 flex items-center justify-center tabular-nums">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center min-w-10 min-h-10 rounded-lg text-foreground/80 hover:text-primary hover:bg-muted/70 transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <SearchCommand />

      {/* Native <dialog> mobile navigation drawer */}
      <dialog
        ref={mobileDialogRef}
        id={mobileMenuId}
        aria-label="Site navigation"
        onCancel={(e) => {
          e.preventDefault();
          setMobileMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === mobileDialogRef.current) {
            setMobileMenuOpen(false);
          }
        }}
        className="m-0 ml-auto h-dvh max-h-none w-80 max-w-[88vw] bg-background text-foreground border-l border-border p-0 shadow-2xl backdrop:bg-ocean-scrim/70 backdrop:backdrop-blur-sm lg:hidden"
      >
        <div className="flex flex-col h-full overflow-y-auto p-6">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <span className="font-display text-lg font-semibold text-foreground">Menu</span>
            <button
              type="button"
              autoFocus
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center min-w-10 min-h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 space-y-6 flex-1">
            <div className="space-y-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/destinations"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                All Destinations
              </Link>
              <Link
                to="/routes"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                Travel Routes
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                Field Guides Shop
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                <span>Cart</span>
                {count > 0 && (
                  <span className="text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-11 px-2 rounded-lg text-base font-semibold text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
              >
                Contact
              </Link>
            </div>

            <div className="pt-4 border-t border-border space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground px-2">
                Continents
              </p>
              {continents.map((c) => (
                <div key={c.slug} className="px-2">
                  <Link
                    to={`/destinations/${c.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2"
                  >
                    {c.name}
                  </Link>
                  <ul className="space-y-1">
                    {c.countries.slice(0, 4).map((country) => (
                      <li key={country.slug}>
                        <Link
                          to={`/destinations/${c.slug}/${country.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {country.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
};

export default Header;
