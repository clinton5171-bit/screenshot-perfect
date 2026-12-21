import { createFileRoute, Link } from "@tanstack/react-router";

import { CartLines, CartTotals } from "@/components/site/CartLines";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — Reylics" },
      { name: "description", content: "Review the watches in your Reylics bag." },
      { property: "og:title", content: "Your Bag — Reylics" },
      { property: "og:description", content: "Review the watches in your Reylics bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { priced, hydrated } = useCart();
  const empty = priced.lines.length === 0;
  return (
    <div className="pb-24">
      <PageIntro eyebrow="Shopping bag" title="Your Bag" />
      <div className="shell max-w-3xl">
        {!hydrated ? null : empty ? (
          <div className="text-center">
            <p className="text-muted-foreground">Your bag is empty.</p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/shop">Shop the collection</Link>
            </Button>
          </div>
        ) : (
          <>
            <CartLines roomy />
            <CartTotals className="mt-8" />
            <Button asChild size="xl" className="mt-6 w-full">
              <Link to="/checkout">Proceed to checkout</Link>
            </Button>
            <Link to="/shop" className="eyebrow mt-5 block text-center underline-offset-8 hover:underline">
              Continue shopping
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
