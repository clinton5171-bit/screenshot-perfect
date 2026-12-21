import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Reylics — Reylics" },
      { name: "description", content: "More than a watch. It’s a statement." },
      { property: "og:title", content: "About Reylics — Reylics" },
      { property: "og:description", content: "More than a watch. It’s a statement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="About Reylics" />;
}
