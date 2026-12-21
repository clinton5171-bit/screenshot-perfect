import { createFileRoute } from "@tanstack/react-router";

import { FaqAccordion } from "@/components/site/FaqAccordion";
import { PageIntro } from "@/components/site/PageIntro";
import { faqs } from "@/lib/faqs";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — Reylics" },
      { name: "description", content: "Answers about ordering, delivery, cash on delivery and the complimentary perfume." },
      { property: "og:title", content: "Frequently Asked Questions — Reylics" },
      { property: "og:description", content: "Answers about ordering, delivery, cash on delivery and the complimentary perfume." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="pb-24">
      <PageIntro eyebrow="Support" title="Frequently Asked Questions" />
      <div className="shell max-w-3xl">
        <FaqAccordion items={faqs} />
      </div>
    </div>
  );
}
