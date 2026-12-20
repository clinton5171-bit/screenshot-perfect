import { formatNaira, isOnSale, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function Price({
  product,
  className,
  size = "md",
  tone = "light",
}: {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
}) {
  const sale = isOnSale(product);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)}>
      <span
        className={cn(
          "font-medium tabular-nums",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "font-serif text-4xl md:text-5xl",
        )}
      >
        <span className="sr-only">{sale ? "Promotional price " : "Price "}</span>
        {formatNaira(product.price)}
      </span>
      {sale && product.compareAtPrice !== null && (
        <span
          className={cn(
            "tabular-nums line-through",
            tone === "dark" ? "text-ink-muted" : "text-muted-foreground",
            size === "lg" ? "text-lg" : "text-sm",
          )}
        >
          <span className="sr-only">Previous price </span>
          {formatNaira(product.compareAtPrice)}
        </span>
      )}
    </p>
  );
}

export function SaleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center bg-ink px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-ink-foreground",
        className,
      )}
    >
      Sale
    </span>
  );
}
