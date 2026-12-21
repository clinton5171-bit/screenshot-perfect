import { createFileRoute, Link } from "@tanstack/react-router";

import { NewsletterForm } from "@/components/site/NewsletterForm";
import { SectionHeading } from "@/components/site/PageIntro";
import { Price } from "@/components/site/Price";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/catalog";
import { campaignPhotos, productPhotos } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reylics — Timeless Style. Unmistakable Presence." },
      {
        name: "description",
        content:
          "Discover sophisticated Reylics timepieces with a complimentary perfume, free nationwide delivery and cash on delivery across Nigeria.",
      },
      { property: "og:title", content: "Reylics — Timeless Style. Unmistakable Presence." },
      {
        property: "og:description",
        content:
          "Sophisticated timepieces with a complimentary perfume and free nationwide delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const offer = products[0];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <picture>
          <source media="(min-width: 768px)" srcSet={campaignPhotos.heroWide.src} />
          <img
            src={campaignPhotos.heroTall.src}
            alt={campaignPhotos.heroTall.alt}
            width={campaignPhotos.heroTall.width}
            height={campaignPhotos.heroTall.height}
            fetchPriority="high"
            className="hero-settle absolute inset-0 -z-10 h-full w-full object-cover object-center md:object-right"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-ink/20 md:bg-linear-to-r md:from-ink md:via-ink/70 md:to-transparent" />
        <div className="shell flex min-h-[78dvh] flex-col justify-end pb-12 pt-40 md:min-h-[82dvh] md:justify-center md:py-24">
          <p className="eyebrow text-gold">The Reylics collection</p>
          <h1 className="mt-5 max-w-xl text-[2.6rem] uppercase leading-[1.02] tracking-[0.03em] sm:text-6xl md:text-7xl">
            Timeless style. Unmistakable presence.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted md:text-lg">
            Discover sophisticated timepieces designed to complement your style, elevate your
            presence and make every moment count.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <Link to="/shop">Shop collection</Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link to="/about">Explore Reylics</Link>
            </Button>
          </div>
        </div>
      </section>

      {offer && (
        <section className="shell grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <img
            src={productPhotos.perfumePackage.src}
            alt={productPhotos.perfumePackage.alt}
            width={productPhotos.perfumePackage.width}
            height={productPhotos.perfumePackage.height}
            loading="lazy"
            className="aspect-[4/5] w-full bg-card object-cover"
          />
          <div>
            <p className="eyebrow text-gold-deep">Current offer</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">{offer.name}</h2>
            <Price product={offer} size="lg" className="mt-6" />
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Comes with a complimentary luxury perfume and free nationwide delivery, subject to
              current terms.
            </p>
            <Button asChild size="xl" className="mt-8">
              <Link to="/product/$slug" params={{ slug: offer.slug }}>
                Shop now
              </Link>
            </Button>
          </div>
        </section>
      )}

      <section className="bg-secondary py-16 md:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Featured" title="The Reylics Collection">
            Discover timepieces that combine refined aesthetics with everyday functionality.
          </SectionHeading>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-ink-foreground md:py-24">
        <div className="shell flex flex-col items-center text-center">
          <SectionHeading tone="dark" title="Stay in the loop.">
            Be the first to discover new arrivals, exclusive offers and updates from Reylics.
          </SectionHeading>
          <div className="mt-8 flex w-full justify-center">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
