import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({
    meta: [
      { title: "Shipping and Returns — Reylics" },
      { name: "description", content: "Delivery and returns information for Reylics orders." },
      { property: "og:title", content: "Shipping and Returns — Reylics" },
      { property: "og:description", content: "Delivery and returns information for Reylics orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Shipping and Returns" />;
}
