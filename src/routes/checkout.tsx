import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Reylics" },
      { name: "description", content: "Complete your Reylics order." },
      { property: "og:title", content: "Checkout — Reylics" },
      { property: "og:description", content: "Complete your Reylics order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Checkout" />;
}
