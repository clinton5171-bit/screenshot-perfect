import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { Assurances } from "@/components/site/Assurances";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Price, SaleBadge } from "@/components/site/Price";
import { QuantityStepper } from "@/components/site/QuantityStepper";
import { Button } from "@/components/ui/button";
import { getProductBySlug, isOnSale } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { name: product.name, summary: product.summary };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Reylics` : "Watch — Reylics";
    const description = loaderData?.summary ?? "A Reylics timepiece.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="shell py-24 text-center">
      <h1 className="text-4xl">Watch not found</h1>
      <Button asChild size="lg" className="mt-6">
        <Link to="/shop">Shop the collection</Link>
      </Button>
    </div>
  ),
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [active, setActive] = useState(0);
  if (!product) return null;
  const image = product.images[active] ?? product.images[0];

  return (
    <div className="shell grid gap-10 py-8 pb-24 md:grid-cols-2 md:py-14">
      <div>
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            className="aspect-square w-full bg-card object-cover"
          />
        )}
        <ul className="mt-3 grid grid-cols-6 gap-2">
          {product.images.map((thumb, index) => (
            <li key={thumb.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === active}
                className={`block cursor-pointer border ${index === active ? "border-foreground" : "border-transparent"}`}
              >
                <img src={thumb.src} alt="" width={120} height={120} loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {isOnSale(product) && <SaleBadge />}
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">{product.name}</h1>
        <Price product={product} size="lg" className="mt-5" />
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} label="Quantity" />
          <Button size="lg" className="min-w-0 flex-1" onClick={() => add(product.id, quantity)}>
            Add to cart
          </Button>
        </div>
        <Assurances className="mt-8" perfume={product.perfumeIncluded} />
        <h2 className="mt-10 text-2xl">Specifications</h2>
        <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 py-3">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mb-4 mt-10 text-2xl">Questions</h2>
        <FaqAccordion items={product.faqs} idPrefix="product-faq" />
      </div>
    </div>
  );
}
