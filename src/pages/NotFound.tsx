import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Compass, Search } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/hooks/useSearch";

const NotFound = () => {
  const location = useLocation();
  const { openSearch } = useSearch();

  return (
    <Layout>
      <SEO
        title="Page not found"
        description="404 — this route is not on the We Are Travellers atlas."
        path={location.pathname}
      />

      <section className="max-w-2xl mx-auto px-4 md:px-8 py-24 md:py-32 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card border border-border text-primary mb-6">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold mb-3">
          Error 404
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-semibold text-foreground leading-tight mb-4">
          Lost off the <span className="italic text-primary">coast.</span>
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          The page <code className="text-xs bg-muted px-2 py-0.5 rounded">{location.pathname}</code> isn&apos;t on any of our charts. Return to the front page or search the archive.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
          </Button>
          <Button variant="outline" onClick={() => openSearch()}>
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search journal</span>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
