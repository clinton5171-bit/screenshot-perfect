import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-serif text-[1.35rem] font-medium uppercase leading-none tracking-[0.34em] md:text-2xl",
        className,
      )}
    >
      Reylics
    </span>
  );
}
