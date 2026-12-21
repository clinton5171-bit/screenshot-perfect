import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Reylics" },
      { name: "description", content: "Get in touch with the Reylics team." },
      { property: "og:title", content: "Contact Us — Reylics" },
      { property: "og:description", content: "Get in touch with the Reylics team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Contact Us" />;
}
