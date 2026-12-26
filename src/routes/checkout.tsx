import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CartTotals } from "@/components/site/CartLines";
import { Field, TextField, TextAreaField, fieldErrors } from "@/components/site/Field";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/catalog";
import { customerSchema, type CustomerDetails } from "@/lib/order-schema";
import { createOrder } from "@/lib/orders.functions";
import { NIGERIAN_STATES } from "@/lib/site-config";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [
    { title: "Checkout — Reylics" },
    { name: "description", content: "Complete your Reylics order with free nationwide delivery and cash on delivery." },
    { property: "og:title", content: "Checkout — Reylics" },
    { property: "og:description", content: "Order your watch with free nationwide delivery and cash on delivery." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: Page,
});

function Page() {
  const { priced, hydrated, clear } = useCart();
  const navigate = useNavigate();
  const save = useServerFn(createOrder);
  const [customer, setCustomer] = useState<CustomerDetails>({ fullName: "", phone: "", email: "", state: "", city: "", address: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [failure, setFailure] = useState("");
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: (result) => {
      if (!result.ok) { setFailure(result.error); return; }
      clear();
      void navigate({ to: "/order-confirmation", search: { reference: result.reference, key: result.accessKey } });
    },
    onError: () => setFailure("We could not confirm your order. Please try again. Nothing has been charged."),
  });
  const update = (key: keyof CustomerDetails, value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailure("");
    const parsed = customerSchema.safeParse(customer);
    if (!parsed.success) { setErrors(fieldErrors<keyof CustomerDetails>(parsed.error.issues)); return; }
    if (priced.unavailable.length || !priced.lines.length) { setFailure("Please review your bag before placing your order."); return; }
    setErrors({});
    mutation.mutate({ data: { customer: parsed.data, paymentMethod: "cash_on_delivery", items: priced.lines.map(({ product, quantity }) => ({ productId: product.id, quantity })) } });
  }
  return <div className="pb-24">
    <PageIntro eyebrow="One step away" title="Checkout">Free nationwide delivery. Pay when your watch arrives.</PageIntro>
    <div className="shell">
      {!hydrated ? <p role="status" className="text-center">Loading your bag…</p> : !priced.lines.length ? <div className="text-center"><p>Your bag is empty.</p><Button asChild size="lg" className="mt-6"><Link to="/shop">Shop the collection</Link></Button></div> :
      <form onSubmit={submit} noValidate className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
        <fieldset disabled={mutation.isPending} className="min-w-0 space-y-6">
          <legend className="mb-6 font-serif text-3xl">Delivery details</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="fullName" label="Full name" value={customer.fullName} onChange={(v) => update("fullName", v)} error={errors.fullName} autoComplete="name" maxLength={100} />
            <TextField id="phone" label="Phone number" type="tel" value={customer.phone} onChange={(v) => update("phone", v)} error={errors.phone} autoComplete="tel" maxLength={20} />
            <TextField id="email" label="Email address" type="email" value={customer.email} onChange={(v) => update("email", v)} error={errors.email} autoComplete="email" maxLength={255} className="sm:col-span-2" />
            <Field id="state" label="State" error={errors.state}>
              <Select value={customer.state} onValueChange={(v) => update("state", v)} disabled={mutation.isPending}>
                <SelectTrigger id="state" className="h-12 rounded-none bg-card text-base" aria-invalid={!!errors.state} aria-describedby={errors.state ? "state-error" : undefined}><SelectValue placeholder="Select your state" /></SelectTrigger>
                <SelectContent>{NIGERIAN_STATES.map((state) => <SelectItem key={state} value={state}>{state}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <TextField id="city" label="City or town" value={customer.city} onChange={(v) => update("city", v)} error={errors.city} autoComplete="address-level2" maxLength={80} />
            <TextAreaField id="address" label="Delivery address" value={customer.address} onChange={(v) => update("address", v)} error={errors.address} autoComplete="street-address" maxLength={300} className="sm:col-span-2" />
            <TextAreaField id="notes" label="Delivery instructions" optional value={customer.notes} onChange={(v) => update("notes", v)} error={errors.notes} maxLength={500} className="sm:col-span-2" />
          </div>
        </fieldset>
        <div className="min-w-0 border border-border bg-card p-6 sm:p-8">
          <h2 className="font-serif text-3xl">Your order</h2>
          <ul className="my-6 divide-y divide-border">{priced.lines.map(({ product, quantity, lineTotal }) => <li key={product.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-4"><div><p className="font-medium">{product.name}</p><p className="mt-1 text-sm text-muted-foreground">Quantity: {quantity}</p>{product.perfumeIncluded && <p className="mt-1 text-xs text-gold-deep">+ Complimentary perfume</p>}</div><p className="text-sm tabular-nums">{formatNaira(lineTotal)}</p></li>)}</ul>
          <CartTotals />
          <div className="my-6 border-y border-border py-5"><h3 className="font-medium">Cash on Delivery</h3><p className="mt-2 text-sm text-muted-foreground">Pay {formatNaira(priced.total)} when your order arrives. No online payment is required.</p></div>
          {failure && <p role="alert" className="mb-4 text-sm text-destructive">{failure}</p>}
          <Button type="submit" size="xl" className="w-full" disabled={mutation.isPending || priced.unavailable.length > 0}>{mutation.isPending ? "Placing your order…" : "Place order — Cash on Delivery"}</Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">We’ll contact you to confirm your order and delivery timing.</p>
          <Link to="/cart" className="mt-5 block text-center text-sm underline underline-offset-4">Return to bag</Link>
        </div>
      </form>}
    </div>
  </div>;
}
