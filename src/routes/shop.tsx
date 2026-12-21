import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageIntro } from "@/components/site/PageIntro";
import { ProductCard } from "@/components/site/ProductCard";
import { filterProducts } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  validateSearch: z.object({ q: z.string().optional(), sale: z.boolean().optional() }),
  head: () => ({
    meta: [
      { title: "Shop All Watches — Reylics" },
      { name: "description", content: "Browse the Reylics collection of watches with free nationwide delivery and a complimentary perfume." },
      { property: "og:title", content: "Shop All Watches — Reylics" },
      { property: "og:description", content: "Browse the Reylics collection of watches with free nationwide delivery and a complimentary perfume." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const results = filterProducts({
    query: search.q ?? "",
    category: null,
    saleOnly: search.sale === true,
    maxPrice: null,
    sort: "featured",
  });
  return (
    <div className="pb-24">
      <PageIntro eyebrow="The collection" title="Shop All Watches">
        Timepieces that combine refined aesthetics with everyday functionality.
      </PageIntro>
      <div className="shell">
        <p className="eyebrow text-muted-foreground">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
        {results.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">No watches match your search.</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
