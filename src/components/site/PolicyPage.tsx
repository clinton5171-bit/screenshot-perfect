import type { ReactNode } from "react";

import { PageIntro } from "./PageIntro";

/** Shared layout for the policy pages. */
export function PolicyPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="pb-24">
      <PageIntro eyebrow="Reylics" title={title}>
        {intro}
      </PageIntro>
      <div className="shell max-w-3xl space-y-10 [&_h2]:text-2xl [&_h2]:md:text-3xl [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:leading-relaxed [&_ul]:text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
