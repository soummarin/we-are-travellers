import { Link } from "react-router-dom";
import { BookOpen, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import EditorialImage from "@/components/EditorialImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { add } = useCart();

  return (
    <article className="group rounded-2xl bg-card border border-border hover:border-primary/60 overflow-hidden transition-colors flex flex-col h-full">
      <Link
        to={`/shop/${product.id}`}
        className="block overflow-hidden aspect-[3/4] relative bg-ocean-scrim"
      >
        <EditorialImage
          src={product.image}
          alt={`${product.name} editorial cover`}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 photo-scrim-bottom pointer-events-none" />
        <Badge variant="scrim" className="absolute top-3 left-3">
          Illustrative Demo
        </Badge>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs text-ocean-on-scrim font-medium">
          <BookOpen className="w-3.5 h-3.5 text-ocean-on-scrim-accent" aria-hidden="true" />
          {product.pages} pages · {product.format}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1 mb-2" aria-label={`Rated ${product.rating} out of 5`}>
          {Array.from({ length: 5 }).map((_, j) => (
            <Star
              key={j}
              className={`w-3.5 h-3.5 ${
                j < Math.floor(product.rating)
                  ? "text-primary fill-primary"
                  : "text-muted-foreground/30"
              }`}
              aria-hidden="true"
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1 tabular-nums">({product.rating})</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-card-foreground mb-2 leading-snug">
          <Link to={`/shop/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3.5 border-t border-border gap-3">
          <div>
            <span className="font-display text-2xl font-semibold text-foreground tabular-nums">
              €{product.price.toFixed(2)}
            </span>
          </div>
          <Button
            size="sm"
            onClick={() => {
              add(product.id);
              toast.info(`${product.name} added to your session demo cart.`);
            }}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add</span>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
