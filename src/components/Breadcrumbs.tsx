import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "default" | "scrim";
  className?: string;
}

const Breadcrumbs = ({ items, tone = "default", className }: BreadcrumbsProps) => {
  const linkTone =
    tone === "scrim"
      ? "text-ocean-on-scrim-muted hover:text-ocean-on-scrim-accent"
      : "text-muted-foreground hover:text-primary";
  const currentTone = tone === "scrim" ? "text-ocean-on-scrim font-medium" : "text-foreground font-medium";
  const sepTone = tone === "scrim" ? "text-ocean-on-scrim-muted/60" : "text-muted-foreground/60";

  return (
    <nav aria-label="Breadcrumb" className={cn("text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={cn("w-3.5 h-3.5", sepTone)} aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className={cn("transition-colors py-0.5", linkTone)}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={currentTone}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
