import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

import { PageIntro } from "./PageIntro";

/** Shown on pages that have not been built yet. */
export function Unfinished({ title }: { title: string }) {
  return (
    <div className="pb-24">
      <PageIntro eyebrow="Reylics" title={title}>
        This page is not ready yet.
      </PageIntro>
      <div className="text-center">
        <Button asChild size="lg">
          <Link to="/shop">Shop the collection</Link>
        </Button>
      </div>
    </div>
  );
}
