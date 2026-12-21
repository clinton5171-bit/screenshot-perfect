import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Reylics" },
      { name: "description", content: "The terms for shopping with Reylics." },
      { property: "og:title", content: "Terms and Conditions — Reylics" },
      { property: "og:description", content: "The terms for shopping with Reylics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Terms and Conditions" />;
}
