import { Fragment, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Compass, FileText, Globe2, MapPin, Route, ShoppingBag } from "lucide-react";
import { buildSearchIndex, searchCatalog, type SearchEntry, type SearchItemType } from "@/lib/search";
import { useSearch } from "@/hooks/useSearch";

const GROUP_META: { type: SearchItemType; heading: string }[] = [
  { type: "continent", heading: "Continents" },
  { type: "country", heading: "Countries" },
  { type: "article", heading: "Travel Journal" },
  { type: "route", heading: "Travel Routes" },
  { type: "product", heading: "Field Guides Shop" },
  { type: "page", heading: "Pages" },
];

const ENTRY_ICONS: Record<SearchItemType, typeof Globe2> = {
  continent: Globe2,
  country: MapPin,
  article: FileText,
  route: Route,
  product: ShoppingBag,
  page: Compass,
};

const SearchCommand = () => {
  const navigate = useNavigate();
  const { open, setOpen, query, setQuery } = useSearch();
  const entries = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => searchCatalog(query, entries), [query, entries]);

  const grouped = useMemo(() => {
    const map: Record<SearchItemType, SearchEntry[]> = {
      continent: [],
      country: [],
      article: [],
      route: [],
      product: [],
      page: [],
    };
    for (const entry of filtered) {
      map[entry.type].push(entry);
    }
    return GROUP_META.map((g) => ({
      ...g,
      items: map[g.type],
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  const go = (path: string) => {
    setOpen(false);
    setQuery("");
    navigate(path);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery("");
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={handleOpenChange} shouldFilter={false}>
      <CommandInput
        autoFocus
        placeholder="Search continents, countries, 78 articles, routes, guides…"
        value={query}
        onValueChange={setQuery}
      />
      <CommandList className="max-h-[440px]">
        {grouped.length === 0 ? (
          <CommandEmpty className="py-8 px-4 text-center">
            <p className="text-sm font-medium text-foreground mb-1">
              No matches for &ldquo;{query}&rdquo;
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Try searching a country (Japan, Morocco), region (Patagonia), or guide.
            </p>
            <button
              type="button"
              onClick={() => go("/destinations")}
              className="text-xs font-semibold text-primary hover:underline underline-offset-4"
            >
              Browse all destinations
            </button>
          </CommandEmpty>
        ) : (
          grouped.map((group, idx) => {
            const Icon = ENTRY_ICONS[group.type];
            return (
              <Fragment key={group.type}>
                {idx > 0 && <CommandSeparator />}
                <CommandGroup heading={group.heading}>
                  {group.items.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={`${item.title} ${item.subtitle ?? ""} ${item.id}`}
                      onSelect={() => go(item.path)}
                    >
                      <Icon
                        className={`w-4 h-4 mr-2.5 shrink-0 ${
                          item.type === "article"
                            ? "text-ocean-teal"
                            : item.type === "page"
                              ? "text-muted-foreground"
                              : "text-primary"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate font-medium">{item.title}</span>
                      {item.subtitle && (
                        <span
                          className={`ml-auto text-xs shrink-0 pl-2 ${
                            item.type === "product"
                              ? "text-primary font-semibold"
                              : "text-muted-foreground"
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            );
          })
        )}
      </CommandList>
    </CommandDialog>
  );
};

export default SearchCommand;
