import { Banknote, Gift, Truck } from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Delivery, perfume and payment reassurance shown beside buying controls. */
export function Assurances({ className, perfume = true }: { className?: string; perfume?: boolean }) {
  const items = [
    {
      icon: Truck,
      title: siteConfig.delivery.fee === 0 ? "Free nationwide delivery" : "Nationwide delivery",
      text: "Delivered to your address anywhere in Nigeria, under our delivery terms.",
    },
    ...(perfume
      ? [
          {
            icon: Gift,
            title: "Complimentary perfume",
            text: "Included with your watch at no extra cost.",
          },
        ]
      : []),
    ...(siteConfig.payments.cashOnDelivery
      ? [
          {
            icon: Banknote,
            title: "Cash on delivery",
            text: "Pay when your order arrives, where the service is available.",
          },
        ]
      : []),
  ];

  return (
    <ul className={cn("divide-y divide-border border-y border-border", className)}>
      {items.map((item) => (
        <li key={item.title} className="flex gap-4 py-4">
          <item.icon className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.3} />
          <div>
            <p className="text-sm font-medium">{item.title}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
