import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SearchContext } from "@/lib/search-context";

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const openSearch = useCallback((initialQuery?: string) => {
    if (typeof initialQuery === "string") {
      setQuery(initialQuery);
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) setQuery("");
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <SearchContext.Provider value={{ open, query, setQuery, setOpen, openSearch }}>
      {children}
    </SearchContext.Provider>
  );
}
