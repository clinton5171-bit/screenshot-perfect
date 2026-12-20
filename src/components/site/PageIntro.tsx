import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  children,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "shell pb-10 pt-12 md:pb-14 md:pt-20",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow text-gold-deep">{eyebrow}</p>}
      <h1
        className={cn(
          "mt-4 text-4xl uppercase leading-[1.05] tracking-[0.04em] sm:text-5xl md:text-6xl",
          align === "center" && "mx-auto max-w-4xl",
        )}
      >
        {title}
      </h1>
      {children && (
        <div
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = "light",
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center")}>
      {eyebrow && (
        <p className={cn("eyebrow", tone === "dark" ? "text-gold" : "text-gold-deep")}>{eyebrow}</p>
      )}
      <h2 className="mt-4 text-[2rem] uppercase leading-[1.08] tracking-[0.04em] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            tone === "dark" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}
