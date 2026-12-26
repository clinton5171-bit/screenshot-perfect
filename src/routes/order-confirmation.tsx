import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { PageIntro } from "@/components/site/PageIntro";
import { OrderProgress } from "@/components/site/OrderProgress";
import { Button } from "@/components/ui/button";
import { getOrderConfirmation } from "@/lib/orders.functions";
import { formatNaira } from "@/lib/catalog";

const searchSchema = z.object({ reference: z.string().optional(), key: z.string().optional() });
function orderOptions(reference?: string, key?: string) {
  return queryOptions({
    queryKey: ["order-confirmation", reference, key],
    queryFn: async () => {
      const input = z.object({ reference: z.string().min(6).max(20), key: z.string().uuid() }).safeParse({ reference, key });
      if (!input.success) throw notFound();
      const order = await getOrderConfirmation({ data: input.data });
      if (!order) throw notFound();
      return order;
    },
  });
}
export const Route = createFileRoute("/order-confirmation")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ reference: search.reference, key: search.key }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(orderOptions(deps.reference, deps.key)),
  head: () => ({ meta: [
    { title: "Your Order — Reylics" },
    { name: "description", content: "Your Reylics order confirmation and delivery details." },
    { property: "og:title", content: "Your Order — Reylics" },
    { property: "og:description", content: "Your Reylics order confirmation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
    { name: "referrer", content: "no-referrer" },
  ] }),
  pendingComponent: () => <PageIntro title="Loading your order…" />,
  notFoundComponent: () => <PageIntro title="Order not found">Use the private confirmation link provided after checkout.</PageIntro>,
  errorComponent: () => <OrderError />,
  component: Page,
});
function OrderError() {
  const router = useRouter();
  return <PageIntro title="Unable to load your order"><Button onClick={() => void router.invalidate()}>Try again</Button></PageIntro>;
}
function Page() {
  const { reference, key } = Route.useSearch();
  const { data: order } = useSuspenseQuery(orderOptions(reference, key));
  return <div className="pb-24"><PageIntro eyebrow="Thank you" title="Your order is received">Keep this private page link to check your order. We’ll contact you to confirm delivery.</PageIntro>
    <div className="shell max-w-3xl space-y-8">
      <div className="border border-border bg-card p-6 sm:p-8"><p className="eyebrow text-muted-foreground">Order reference</p><h2 className="mt-3 font-serif text-3xl">{order.reference}</h2><p className="mt-4">Thank you, {order.customerName}.</p><div className="mt-6"><OrderProgress status={order.status} /></div></div>
      <div className="border border-border p-6 sm:p-8"><h2 className="font-serif text-2xl">Order details</h2><ul className="my-5 divide-y divide-border">{order.items.map((item) => <li key={item.productId} className="flex justify-between gap-4 py-3"><span>{item.name} × {item.quantity}</span><span className="shrink-0 tabular-nums">{formatNaira(item.lineTotal)}</span></li>)}</ul><p>Delivery: {order.deliveryFee === 0 ? "Free" : formatNaira(order.deliveryFee)}</p><p className="mt-3 font-medium">Total: {formatNaira(order.total)} · Cash on Delivery</p><h3 className="mt-6 font-medium">Delivery address</h3><p className="mt-2 text-muted-foreground">{order.address}, {order.city}, {order.state}</p><p className="mt-2 text-muted-foreground">{order.phone}</p></div>
      <Button asChild size="lg"><Link to="/shop">Continue shopping</Link></Button>
    </div>
  </div>;
}
