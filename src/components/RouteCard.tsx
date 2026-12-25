import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Milestone } from "lucide-react";
import type { TravelRoute } from "@/data/routes";
import EditorialImage from "@/components/EditorialImage";
import { Badge } from "@/components/ui/badge";

interface RouteCardProps {
  route: TravelRoute;
}

const RouteCard = ({ route }: RouteCardProps) => {
  return (
    <article className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/60 transition-colors flex flex-col h-full">
      <Link
        to={`/routes/${route.id}`}
        className="relative aspect-[16/10] overflow-hidden block bg-ocean-scrim"
      >
        <EditorialImage
          src={route.image}
          alt={route.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 photo-scrim-bottom pointer-events-none" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge variant="default">{route.duration}</Badge>
          <Badge variant="scrim">{route.difficulty}</Badge>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-ocean-on-scrim">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Milestone className="w-3.5 h-3.5 text-ocean-on-scrim-accent" aria-hidden="true" />
            {route.itinerary.length} stops
          </span>
          <span className="text-ocean-on-scrim-muted">{route.bestSeason}</span>
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-semibold text-card-foreground mb-1.5 leading-snug">
          <Link to={`/routes/${route.id}`} className="hover:text-primary transition-colors">
            {route.title}
          </Link>
        </h3>
        <p className="text-xs font-medium text-primary mb-2.5">{route.subtitle}</p>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
          {route.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {route.countries.slice(0, 4).map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-md"
            >
              <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
              {c}
            </span>
          ))}
          {route.countries.length > 4 && (
            <span className="text-xs text-primary font-medium px-2 py-1">
              +{route.countries.length - 4} more
            </span>
          )}
        </div>

        <div className="mt-auto pt-3.5 border-t border-border flex items-center justify-between gap-3 text-xs">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Indicative budget
            </span>
            <span className="font-semibold text-foreground tabular-nums">{route.budget}</span>
          </div>
          <Link
            to={`/routes/${route.id}`}
            className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all shrink-0"
          >
            <span>Itinerary</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default RouteCard;
