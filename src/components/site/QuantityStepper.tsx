import { Minus, Plus } from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  label,
  size = "md",
  min = 1,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  size?: "sm" | "md";
  /** Use 0 to let the minus button remove the item. */
  min?: number;
  className?: string;
}) {
  const max = siteConfig.order.maxQuantityPerItem;
  const button = cn(
    "flex shrink-0 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35",
    size === "sm" ? "h-9 w-9" : "h-12 w-12",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center border border-input bg-card", className)}
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="size-3.5" />
      </button>
      <span
        aria-live="polite"
        className={cn("text-center text-sm font-medium tabular-nums", size === "sm" ? "w-8" : "w-10")}
      >
        {value}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
