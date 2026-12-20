import { getProductById, type Product } from "./catalog";
import { siteConfig } from "./site-config";

export type CartLine = { productId: string; quantity: number };

export type PricedLine = { product: Product; quantity: number; lineTotal: number };

export type PricedCart = {
  lines: PricedLine[];
  /** Product ids in the cart that are no longer in the catalogue. */
  unavailable: string[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
};

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(siteConfig.order.maxQuantityPerItem, Math.max(1, Math.floor(quantity)));
}

/**
 * Prices a cart from the catalogue. Prices never come from the browser: the checkout
 * server function calls this with product ids and quantities only.
 */
export function priceCart(cart: CartLine[]): PricedCart {
  const merged = new Map<string, number>();
  for (const line of cart) {
    merged.set(line.productId, (merged.get(line.productId) ?? 0) + line.quantity);
  }

  const lines: PricedLine[] = [];
  const unavailable: string[] = [];
  for (const [productId, rawQuantity] of merged) {
    const product = getProductById(productId);
    if (!product) {
      unavailable.push(productId);
      continue;
    }
    const quantity = clampQuantity(rawQuantity);
    lines.push({ product, quantity, lineTotal: product.price * quantity });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const deliveryFee = lines.length > 0 ? siteConfig.delivery.fee : 0;
  return {
    lines,
    unavailable,
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}
