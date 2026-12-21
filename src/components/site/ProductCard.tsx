import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { isOnSale, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

import { Price, SaleBadge } from "./Price";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const image = product.images[0];
  return (
    <article className="flex flex-col">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="group relative block overflow-hidden bg-card"
      >
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {isOnSale(product) && <SaleBadge className="absolute left-3 top-3" />}
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-xl leading-snug">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-gold-deep">
            {product.name}
          </Link>
        </h3>
        <Price product={product} className="mt-2" />
        <Button className="mt-4 w-full" onClick={() => add(product.id)}>
          Add to cart
        </Button>
      </div>
    </article>
  );
}
