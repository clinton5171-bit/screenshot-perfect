import { createFileRoute } from "@tanstack/react-router";

import { Unfinished } from "@/components/site/Unfinished";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Reylics" },
      { name: "description", content: "How Reylics handles your information." },
      { property: "og:title", content: "Privacy Policy — Reylics" },
      { property: "og:description", content: "How Reylics handles your information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <Unfinished title="Privacy Policy" />;
}
