import { Check, X } from "lucide-react";

import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_NOTES,
  type OrderStatus,
} from "@/lib/order-schema";
import { cn } from "@/lib/utils";

const steps = ORDER_STATUSES.filter((status) => status !== "cancelled");

export function OrderProgress({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <div className="flex gap-4 border border-destructive/40 bg-card p-5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
          <X className="size-4" />
        </span>
        <div>
          <p className="font-medium">{ORDER_STATUS_LABELS.cancelled}</p>
          <p className="mt-1 text-sm text-muted-foreground">{ORDER_STATUS_NOTES.cancelled}</p>
        </div>
      </div>
    );
  }

  const currentIndex = steps.indexOf(status);

  return (
    <ol aria-label="Order progress">
      {steps.map((step, index) => {
        const done = index < currentIndex;
        const current = index === currentIndex;
        const last = index === steps.length - 1;
        return (
          <li
            key={step}
            {...(current ? { "aria-current": "step" as const } : {})}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {!last && (
              <span
                aria-hidden="true"
                className={cn("absolute left-[0.6875rem] top-6 h-full w-px", done ? "bg-gold" : "bg-border")}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex size-[1.4375rem] shrink-0 items-center justify-center rounded-full border",
                done && "border-gold bg-gold text-gold-foreground",
                current && "border-foreground bg-foreground text-background",
                !done && !current && "border-input bg-background",
              )}
            >
              {done && <Check className="size-3" strokeWidth={2.5} />}
              {current && <span className="size-1.5 rounded-full bg-gold" />}
            </span>
            <div className="-mt-0.5">
              <p className={cn("text-sm", current ? "font-medium" : !done && "text-muted-foreground")}>
                {ORDER_STATUS_LABELS[step]}
                <span className="sr-only">
                  {done ? " — completed" : current ? " — current status" : " — not yet reached"}
                </span>
              </p>
              {current && (
                <p className="mt-1 text-sm text-muted-foreground">{ORDER_STATUS_NOTES[step]}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
