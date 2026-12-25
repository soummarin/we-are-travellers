import { useContext } from "react";
import { SearchContext } from "@/lib/search-context";

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("SearchProvider is required");
  return ctx;
}
