import { createContext } from "react";

export interface SearchContextValue {
  open: boolean;
  query: string;
  setQuery: (value: string) => void;
  setOpen: (next: boolean) => void;
  openSearch: (initialQuery?: string) => void;
}

export const SearchContext = createContext<SearchContextValue | null>(null);
