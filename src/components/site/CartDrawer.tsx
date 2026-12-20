import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";

import { CartLines, CartTotals } from "./CartLines";

export function CartDrawer() {
  const { isOpen, openCart, closeCart, priced } = useCart();
  const empty = priced.lines.length === 0;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <SheetContent
        side="right"
        className="flex h-dvh w-full max-w-md flex-col gap-0 p-0 sm:max-w-md"
      >
        <div className="border-b border-border px-5 py-5 sm:px-6">
          <SheetTitle className="font-serif text-2xl font-medium">
            Your Bag{" "}
            {!empty && (
              <span className="font-sans text-sm text-muted-foreground">({priced.itemCount})</span>
            )}
          </SheetTitle>
          <SheetDescription className="sr-only">Items in your shopping bag</SheetDescription>
        </div>

        {empty ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="size-9 text-gold-deep" strokeWidth={1.1} />
            <p className="mt-5 font-serif text-2xl">Your bag is empty</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover a timepiece that suits your style.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to="/shop" onClick={closeCart}>
                Shop the collection
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 sm:px-6">
              <CartLines onNavigate={closeCart} />
            </div>
            <div className="border-t border-border bg-card px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-6">
              <CartTotals />
              <Button asChild size="xl" className="mt-5 w-full">
                <Link to="/checkout" onClick={closeCart}>
                  Checkout
                </Link>
              </Button>
              <div className="mt-3 flex items-center justify-between gap-4">
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="eyebrow py-2 underline-offset-8 hover:underline"
                >
                  View bag
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="eyebrow cursor-pointer py-2 underline-offset-8 hover:underline"
                >
                  Continue shopping
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
