import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/track-order")({
  head: () => ({
    meta: [
      { title: "Track Your Order — Reylics" },
      { name: "description", content: "Check the status of your Reylics order." },
      { property: "og:title", content: "Track Your Order — Reylics" },
      { property: "og:description", content: "Check the status of your Reylics order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Track Your Order" />;
}
