import { IMAGE_DIMENSIONS, getWebpVariants } from "@/lib/image-meta";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: "hero" | "standard" | "low";
}

const EditorialImage = ({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = "standard",
}: EditorialImageProps) => {
  const dims = IMAGE_DIMENSIONS[src];
  const webp = getWebpVariants(src);

  const loading = priority === "hero" ? "eager" : "lazy";
  const priorityAttr: Record<string, string> =
    priority === "hero"
      ? { fetchpriority: "high" }
      : priority === "low"
        ? { fetchpriority: "low" }
        : {};

  return (
    <picture className="block w-full h-full">
      {webp && (
        <source
          type="image/webp"
          srcSet={`${webp.medium} 760w, ${webp.full} 1600w`}
          sizes={sizes}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={dims?.width}
        height={dims?.height}
        loading={loading}
        decoding={priority === "hero" ? "sync" : "async"}
        {...priorityAttr}
        className={cn("block w-full h-full object-cover", className)}
      />
    </picture>
  );
};

export default EditorialImage;
