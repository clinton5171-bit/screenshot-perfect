import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

import { formatNaira } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

import { QuantityStepper } from "./QuantityStepper";

/** The list of bag items with quantity controls, shared by the drawer and the bag page. */
export function CartLines({ onNavigate, roomy = false }: { onNavigate?: () => void; roomy?: boolean }) {
  const { priced, setQuantity, remove } = useCart();

  return (
    <ul className="divide-y divide-border">
      {priced.lines.map(({ product, quantity, lineTotal }) => {
        const image = product.images[0];
        return (
          <li key={product.id} className={cn("flex gap-4", roomy ? "py-6" : "py-5")}>
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              {...(onNavigate ? { onClick: onNavigate } : {})}
              className={cn("shrink-0 overflow-hidden bg-card", roomy ? "w-24 sm:w-32" : "w-20")}
            >
              {image && (
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square h-full w-full object-cover"
                />
              )}
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                <div className="min-w-0">
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    {...(onNavigate ? { onClick: onNavigate } : {})}
                    className={cn(
                      "font-serif leading-snug hover:text-gold-deep",
                      roomy ? "text-xl" : "text-lg",
                    )}
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                    {formatNaira(product.price)} each
                  </p>
                  {product.perfumeIncluded && (
                    <p className="mt-1 text-xs text-gold-deep">+ Complimentary perfume</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  aria-label={`Remove ${product.name} from bag`}
                  className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                <QuantityStepper
                  size="sm"
                  value={quantity}
                  onChange={(next) => setQuantity(product.id, next)}
                  label={`Quantity of ${product.name}`}
                />
                <p className="text-sm font-medium tabular-nums">{formatNaira(lineTotal)}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function CartTotals({ className }: { className?: string }) {
  const { priced } = useCart();
  return (
    <dl className={cn("space-y-2.5 text-sm", className)}>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Subtotal</dt>
        <dd className="tabular-nums">{formatNaira(priced.subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Delivery</dt>
        <dd className="tabular-nums">
          {priced.deliveryFee === 0 ? "Free" : formatNaira(priced.deliveryFee)}
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
        <dt className="eyebrow">Total</dt>
        <dd className="font-serif text-2xl tabular-nums">{formatNaira(priced.total)}</dd>
      </div>
    </dl>
  );
}
