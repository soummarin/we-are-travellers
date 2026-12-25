import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { estimateReadMinutes, type Article } from "@/data/destinations";
import EditorialImage from "@/components/EditorialImage";
import { Badge } from "@/components/ui/badge";

interface ArticleCardProps {
  article: Article;
  countryName?: string;
}

const ArticleCard = ({ article, countryName }: ArticleCardProps) => {
  const readMinutes = estimateReadMinutes(article);

  return (
    <article className="group rounded-2xl bg-card border border-border hover:border-primary/60 overflow-hidden transition-colors flex flex-col h-full">
      <Link
        to={`/article/${article.id}`}
        className="block overflow-hidden aspect-[4/3] relative bg-ocean-scrim"
      >
        <EditorialImage
          src={article.image}
          alt={article.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 photo-scrim-bottom pointer-events-none" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <Badge variant="scrim">{article.category}</Badge>
        </div>
        {countryName && (
          <span className="absolute bottom-3 left-3 text-xs font-medium text-ocean-on-scrim">
            {countryName}
          </span>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2.5">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            {readMinutes} min read
          </span>
          {article.date && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </>
          )}
        </div>

        <h3 className="font-display text-xl font-semibold text-card-foreground mb-2 line-clamp-2 leading-snug">
          <Link
            to={`/article/${article.id}`}
            className="hover:text-primary transition-colors"
          >
            {article.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>

        <Link
          to={`/article/${article.id}`}
          className="mt-auto inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all"
        >
          <span>Read story</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
