"""Reproduce a standalone Next.js source export without changing the Lovable app."""
from pathlib import Path
import json, shutil, subprocess
ROOT=Path('/dev-server'); OUT=Path('/tmp/reylics-nextjs')
OUT.mkdir(exist_ok=True)
def w(p,t):
 f=OUT/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(t)
def cp(p):
 f=OUT/p; f.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(ROOT/p,f)
base=json.loads((ROOT/'package.json').read_text())
keep=['@hookform/resolvers','@radix-ui/react-accordion','@radix-ui/react-dialog','@radix-ui/react-select','@radix-ui/react-slot','@tanstack/react-query','class-variance-authority','clsx','lucide-react','react','react-dom','react-hook-form','sonner','tailwind-merge','tailwindcss','tw-animate-css','zod']
deps={k:base['dependencies'][k] for k in keep};deps.update({'next':'16.5.3','@prisma/client':'7.10.1','@prisma/adapter-pg':'7.10.1','pg':'^8.16.3','dotenv':'^17.2.3','server-only':'^0.0.1'})
w('package.json',json.dumps({'name':'reylics-nextjs','version':'1.0.0','private':True,'type':'module','engines':{'node':'>=22.12.0'},'scripts':{'dev':'next dev','build':'prisma generate && next build --webpack','start':'next start','typecheck':'prisma generate && tsgo --noEmit','test':'vitest run --maxWorkers=2','db:generate':'prisma generate','db:migrate':'prisma migrate dev','db:deploy':'prisma migrate deploy','db:studio':'prisma studio'},'dependencies':deps,'devDependencies':{'prisma':'7.10.1','@tailwindcss/postcss':'^4.3.5','@types/node':'^22.16.5','@types/pg':'^8.15.5','@types/react':'^19.2.0','@types/react-dom':'^19.2.0','@typescript/native-preview':'latest','typescript':'^5.8.3','vitest':'^4.1.12'}},indent=2)+'\n')
w('tsconfig.json',json.dumps({'compilerOptions':{'target':'ES2022','lib':['dom','dom.iterable','esnext'],'skipLibCheck':True,'strict':True,'noEmit':True,'esModuleInterop':True,'module':'esnext','moduleResolution':'bundler','resolveJsonModule':True,'isolatedModules':True,'jsx':'react-jsx','incremental':True,'noUncheckedIndexedAccess':True,'noPropertyAccessFromIndexSignature':True,'exactOptionalPropertyTypes':True,'plugins':[{'name':'next'}],'paths':{'@/*':['./src/*']}},'include':['next-env.d.ts','**/*.ts','**/*.tsx','.next/types/**/*.ts'],'exclude':['node_modules']},indent=2))
w('postcss.config.mjs','export default { plugins: { "@tailwindcss/postcss": {} } };\n')
w('next.config.ts','import type { NextConfig } from "next";\nconst config: NextConfig = { experimental: { cpus: 2 }, poweredByHeader: false, async headers() { return [{ source: "/order-confirmation", headers: [{ key: "Referrer-Policy", value: "no-referrer" }, { key: "Cache-Control", value: "private, no-store" }] }]; } };\nexport default config;\n')
w('.gitignore','node_modules/\n.next/\n.env\n.env.local\n.env.*.local\nsrc/generated/\n*.tsbuildinfo\n')
w('.env.example','# Set a private connection string for your own external PostgreSQL database.\nDATABASE_URL=\n')
w('prisma.config.ts','import "dotenv/config";\nimport { defineConfig } from "prisma/config";\nexport default defineConfig({ schema: "prisma/schema.prisma", migrations: { path: "prisma/migrations" }, datasource: { url: process.env["DATABASE_URL"] ?? "" } });\n')
w('prisma/schema.prisma','''generator client {
 provider = "prisma-client"
 output = "../src/generated/prisma"
}
datasource db {
 provider = "postgresql"
}
model Order {
 id String @id @default(uuid()) @db.Uuid
 reference String @unique
 accessKey String @default(uuid()) @db.Uuid
 customerName String
 phone String
 phoneNormalized String
 email String
 state String
 city String
 address String
 deliveryNotes String?
 subtotal Int
 deliveryFee Int
 total Int
 paymentMethod String @default("cash_on_delivery")
 paymentStatus String @default("pending")
 status String @default("received")
 createdAt DateTime @default(now()) @db.Timestamptz(3)
 updatedAt DateTime @updatedAt @db.Timestamptz(3)
 items OrderItem[]
 @@index([reference, phoneNormalized])
 @@index([createdAt, id])
}
model OrderItem {
 id String @id @default(uuid()) @db.Uuid
 orderId String @db.Uuid
 order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)
 productId String
 slug String
 name String
 unitPrice Int
 quantity Int
 lineTotal Int
 @@index([orderId])
}
model NewsletterSubscriber {
 id String @id @default(uuid()) @db.Uuid
 email String @unique
 createdAt DateTime @default(now()) @db.Timestamptz(3)
}
model ContactMessage {
 id String @id @default(uuid()) @db.Uuid
 name String
 email String
 phone String?
 message String
 createdAt DateTime @default(now()) @db.Timestamptz(3)
 @@index([createdAt, id])
}
''')
w('src/lib/db.ts','''import "server-only";
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const shared = globalThis as unknown as { reylicsDB?: PrismaClient };
export function getDB(): PrismaClient {
 if (shared.reylicsDB) return shared.reylicsDB;
 const url = process.env["DATABASE_URL"];
 if (!url) throw new Error("Configure DATABASE_URL before accepting orders.");
 return shared.reylicsDB = new PrismaClient({ adapter: new PrismaPg({ connectionString: url, max: 5 }) });
}
''')
for p in ['src/lib/catalog.ts','src/lib/images.ts','src/lib/order-schema.ts','src/lib/order-pricing.ts','src/lib/site-config.ts','src/lib/faqs.ts','src/lib/utils.ts','public/favicon.svg','src/test/order-pricing.test.ts']:cp(p)
for p in (ROOT/'src/assets').glob('*.asset.json'):
 meta=json.loads(p.read_text()); name=meta['original_filename'];target=OUT/'public/images'/name;target.parent.mkdir(parents=True,exist_ok=True)
 subprocess.run(['curl','--fail','--silent','--show-error','http://localhost:8080'+meta['url'],'-o',str(target)],check=True)
 w('src/assets/'+p.name,json.dumps({'url':'/images/'+name},indent=2))
w('src/app/globals.css',(ROOT/'src/styles.css').read_text().replace('@source "../src";','@source "..";'))
for p in (ROOT/'src/components/site').glob('*.tsx'):
 if p.name=='Unfinished.tsx':continue
 t=p.read_text().replace('"@tanstack/react-router"','"@/lib/navigation"').replace('import { useServerFn } from "@tanstack/react-start";\n','').replace('useServerFn(subscribeToNewsletter)','subscribeToNewsletter')
 w('src/components/site/'+p.name,'"use client";\n'+t)
for name in ['button','sheet','dialog','select','accordion','sonner']:
 p=f'src/components/ui/{name}.tsx';t=(ROOT/p).read_text();w(p,t if t.startswith('"use client"') else '"use client";\n'+t)
w('src/lib/cart.tsx','"use client";\n'+(ROOT/'src/lib/cart.tsx').read_text())
w('src/lib/navigation.tsx','''"use client";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps } from "react";
type Destination = { to: string; params?: Record<string, string>; search?: Record<string, string | boolean | number | undefined> };
export function destination({ to, params, search }: Destination): string {
 let path = to.replace(/\\$([a-zA-Z]+)/g, (_, key: string) => encodeURIComponent(params?.[key] ?? ""));
 const query = new URLSearchParams();
 for (const [key, value] of Object.entries(search ?? {})) if (value !== undefined) query.set(key, String(value));
 return path + (query.size ? "?" + query.toString() : "");
}
type Props = Omit<ComponentProps<typeof NextLink>, "href"> & Destination & { activeOptions?: { exact?: boolean }; activeProps?: { className?: string } };
export function Link({ to, params, search, activeOptions, activeProps, className, ...rest }: Props) {
 const pathname = usePathname();
 const href = destination({ to, ...(params ? { params } : {}), ...(search ? { search } : {}) });
 const target = href.split("?")[0] ?? href;
 const active = activeOptions?.exact ? pathname === target : pathname === target || (target !== "/" && pathname.startsWith(target + "/"));
 return <NextLink href={href} className={[className, active ? activeProps?.className : ""].filter(Boolean).join(" ")} {...rest} />;
}
export function useNavigate() { const router = useRouter(); return (input: Destination) => router.push(destination(input)); }
''')
w('src/app/providers.tsx','''"use client";
import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "@/lib/cart";
import { CartDrawer } from "@/components/site/CartDrawer";
import { Toaster } from "@/components/ui/sonner";
export function Providers({ children }: { children: ReactNode }) { const [queryClient] = useState(() => new QueryClient()); return <QueryClientProvider client={queryClient}><CartProvider>{children}<CartDrawer /><Toaster position="top-center" /></CartProvider></QueryClientProvider>; }
''')
w('src/app/layout.tsx','''import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import "./globals.css";
export const metadata: Metadata = { title: { default: "Reylics — Luxury Watches in Nigeria", template: "%s — Reylics" }, description: "Sophisticated timepieces with a complimentary perfume, free nationwide delivery and cash on delivery.", icons: { icon: "/favicon.svg" } };
export default function Layout({ children }: { children: ReactNode }) { return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" /></head><body><Providers><div className="flex min-h-dvh flex-col"><AnnouncementBar /><Header /><main className="flex-1">{children}</main><Footer /></div></Providers></body></html>; }
''')
def convert(name):
 t=(ROOT/f'src/routes/{name}.tsx').read_text();a=t.index('export const Route =');b=t.index('\n});',a)+4;t=t[:a]+t[b:]
 return t.replace('createFileRoute, ','').replace('createFileRoute }','}').replace('"@tanstack/react-router"','"@/lib/navigation"').replace('import { } from "@/lib/navigation";\n','')
for name,func,title in [('index','Index','Timeless Style. Unmistakable Presence.'),('faq','Page','Frequently Asked Questions')]:
 t=convert(name).replace(f'function {func}()',f'export default function {func}()');w('src/app/'+('' if name=='index' else name+'/')+'page.tsx',f'export const metadata = {{ title: {json.dumps(title)} }};\n'+t)
for name,title in [('cart','Your Bag'),('checkout','Checkout')]:
 t=convert(name).replace('import { useServerFn } from "@tanstack/react-start";\n','').replace('useServerFn(createOrder)','createOrder').replace('function Page()','export default function Page()')
 if name=='checkout':
  t=t.replace('import { useState, type FormEvent }','import { useForm } from "react-hook-form";\nimport { zodResolver } from "@hookform/resolvers/zod";\nimport { useState }')
  t=t.replace('  const update =','  const form = useForm<CustomerDetails>({ resolver: zodResolver(customerSchema), defaultValues: customer });\n  const update =').replace('    setCustomer((current)','    form.setValue(key, value);\n    setCustomer((current)')
  a=t.index('  function submit(');b=t.index('    if (priced.unavailable',a);t=t[:a]+'''  const submit = form.handleSubmit((values) => {
    if (mutation.isPending) return;
    setFailure("");
'''+t[b:]
  t=t.replace('customer: parsed.data','customer: values').replace('  }\n  return <div','  }, (validationErrors) => { setErrors(Object.fromEntries(Object.entries(validationErrors).map(([key, error]) => [key, error?.message ?? "Check this field."]))); });\n  return <div')
 w(f'src/components/pages/{name}.tsx','"use client";\n'+t)
 w(f'src/app/{name}/page.tsx',f'import Page from "@/components/pages/{name}";\nexport const metadata = {{ title: "{title}", robots: {{ index: false, follow: false }} }};\nexport default Page;\n')
t=convert('product.$slug').replace('Link, notFound','Link').replace('function Page() {\n  const { slug } = Route.useParams();\n  const product = getProductBySlug(slug);','export default function Page({ product }: { product: import("@/lib/catalog").Product }) {').replace('getProductBySlug, isOnSale','isOnSale')
w('src/components/pages/product.tsx','"use client";\n'+t)
w('src/app/product/[slug]/page.tsx','''import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/catalog";
import ProductPage from "@/components/pages/product";
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const product = getProductBySlug((await params).slug); return { title: product?.name ?? "Watch not found", description: product?.summary }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const product = getProductBySlug((await params).slug); if (!product) notFound(); return <ProductPage product={product} />; }
''')
t=convert('shop').replace('import { z } from "zod";\n','').replace('function Page() {\n  const search = Route.useSearch();','export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; sale?: string }> }) {\n  const search = await searchParams;').replace('search.sale === true','search.sale === "true"')
w('src/app/shop/page.tsx','export const metadata = { title: "Shop All Watches", description: "Browse watches with free nationwide delivery." };\n'+t)
w('src/app/not-found.tsx','import Link from "next/link";\nexport default function NotFound() { return <div className="shell py-24 text-center"><h1 className="text-4xl">Page not found</h1><Link href="/shop" className="mt-6 inline-block underline">Shop the collection</Link></div>; }\n')
w('src/app/error.tsx','"use client";\nexport default function ErrorPage({ reset }: { reset: () => void }) { return <div className="shell py-24 text-center"><h1 className="text-4xl">This page didn’t load</h1><button onClick={reset} className="mt-6 underline">Try again</button></div>; }\n')
w('vitest.config.ts','import { defineConfig } from "vitest/config";\nimport { fileURLToPath } from "node:url";\nexport default defineConfig({ resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)), "server-only": fileURLToPath(new URL("./src/test/server-only.ts", import.meta.url)) } }, test: { environment: "node" } });\n')
w('src/test/server-only.ts','export {};\n')
print('Base export assembled')
w('src/lib/orders.functions.ts','''"use server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { getDB } from "./db";
import { priceCart } from "./order-pricing";
import { contactSchema, createOrderSchema, newsletterSchema, trackOrderSchema, normalizePhone, normalizeReference, toOrderStatus, type CreateOrderInput, type OrderConfirmation, type TrackedOrder, type ContactInput } from "./order-schema";
export async function createOrder({ data }: { data: CreateOrderInput }): Promise<{ ok: true; reference: string; accessKey: string } | { ok: false; error: string }> {
 const input = createOrderSchema.safeParse(data);
 if (!input.success) return { ok: false, error: "Please review your delivery details and bag." };
 const priced = priceCart(input.data.items);
 if (priced.unavailable.length || !priced.lines.length) return { ok: false, error: "One or more items are unavailable. Please review your bag." };
 try {
  const customer = input.data.customer;
  const order = await getDB().order.create({ data: {
   reference: "RYL-" + randomBytes(5).toString("hex").toUpperCase(),
   customerName: customer.fullName, phone: customer.phone, phoneNormalized: normalizePhone(customer.phone), email: customer.email.toLowerCase(), state: customer.state, city: customer.city, address: customer.address, deliveryNotes: customer.notes || null,
   subtotal: priced.subtotal, deliveryFee: priced.deliveryFee, total: priced.total,
   items: { create: priced.lines.map(({ product, quantity, lineTotal }) => ({ productId: product.id, slug: product.slug, name: product.name, unitPrice: product.price, quantity, lineTotal })) }
  }, select: { reference: true, accessKey: true } });
  return { ok: true, ...order };
 } catch { return { ok: false, error: "We could not place your order just now. Nothing has been charged — please try again." }; }
}
export async function getOrderConfirmation({ data }: { data: { reference: string; key: string } }): Promise<OrderConfirmation | null> {
 const input = z.object({ reference: z.string().min(6).max(20), key: z.string().uuid() }).safeParse(data);
 if (!input.success) return null;
 const order = await getDB().order.findFirst({ where: { reference: normalizeReference(input.data.reference), accessKey: input.data.key }, include: { items: true } });
 if (!order) return null;
 return { reference: order.reference, customerName: order.customerName, phone: order.phone, email: order.email, state: order.state, city: order.city, address: order.address, deliveryNotes: order.deliveryNotes, subtotal: order.subtotal, deliveryFee: order.deliveryFee, total: order.total, paymentMethod: "cash_on_delivery", paymentStatus: order.paymentStatus, status: toOrderStatus(order.status), createdAt: order.createdAt.toISOString(), items: order.items.map(({ productId, slug, name, unitPrice, quantity, lineTotal }) => ({ productId, slug, name, unitPrice, quantity, lineTotal })) };
}
export async function trackOrder({ data }: { data: { reference: string; phone: string } }): Promise<{ ok: true; order: TrackedOrder } | { ok: false; reason: "not_found" | "unavailable" }> {
 const input = trackOrderSchema.safeParse(data);
 if (!input.success) return { ok: false, reason: "not_found" };
 try {
  const order = await getDB().order.findFirst({ where: { reference: normalizeReference(input.data.reference), phoneNormalized: normalizePhone(input.data.phone) }, include: { items: true } });
  if (!order) return { ok: false, reason: "not_found" };
  return { ok: true, order: { reference: order.reference, firstName: order.customerName.split(/\\s+/)[0] ?? "", city: order.city, state: order.state, total: order.total, paymentMethod: "cash_on_delivery", paymentStatus: order.paymentStatus, status: toOrderStatus(order.status), createdAt: order.createdAt.toISOString(), updatedAt: order.updatedAt.toISOString(), items: order.items.map(({ name, quantity }) => ({ name, quantity })) } };
 } catch { return { ok: false, reason: "unavailable" }; }
}
export async function subscribeToNewsletter({ data }: { data: { email: string } }): Promise<{ ok: true } | { ok: false; error: string }> {
 const input = newsletterSchema.safeParse(data);
 if (!input.success) return { ok: false, error: "Enter a valid email address." };
 try { const email = input.data.email.toLowerCase(); await getDB().newsletterSubscriber.upsert({ where: { email }, create: { email }, update: {} }); return { ok: true }; }
 catch { return { ok: false, error: "We could not add you just now. Please try again." }; }
}
export async function sendContactMessage({ data }: { data: ContactInput }): Promise<{ ok: true } | { ok: false; error: string }> {
 const input = contactSchema.safeParse(data);
 if (!input.success) return { ok: false, error: "Please review the details in your message." };
 try { await getDB().contactMessage.create({ data: { ...input.data, email: input.data.email.toLowerCase(), phone: input.data.phone || null } }); return { ok: true }; }
 catch { return { ok: false, error: "We could not save your message. Please try again or contact us on WhatsApp." }; }
}
''')
s=(ROOT/'src/routes/order-confirmation.tsx').read_text();body=s[s.index('  return <div className="pb-24">',s.index('function Page()')):]
w('src/app/order-confirmation/page.tsx','''import { notFound } from "next/navigation";
import { Link } from "@/lib/navigation";
import { PageIntro } from "@/components/site/PageIntro";
import { OrderProgress } from "@/components/site/OrderProgress";
import { Button } from "@/components/ui/button";
import { getOrderConfirmation } from "@/lib/orders.functions";
import { formatNaira } from "@/lib/catalog";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your Order", robots: { index: false, follow: false }, referrer: "no-referrer" as const };
export default async function Page({ searchParams }: { searchParams: Promise<{ reference?: string; key?: string }> }) {
 const search = await searchParams;
 const order = await getOrderConfirmation({ data: { reference: search.reference ?? "", key: search.key ?? "" } });
 if (!order) notFound();
'''+body)
w('src/components/pages/track-order.tsx','''"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { trackOrderSchema, type TrackedOrder } from "@/lib/order-schema";
import { trackOrder } from "@/lib/orders.functions";
import { PageIntro } from "@/components/site/PageIntro";
import { OrderProgress } from "@/components/site/OrderProgress";
import { controlClass } from "@/components/site/Field";
import { Button } from "@/components/ui/button";
import { formatNaira } from "@/lib/catalog";
export default function Page() {
 const form = useForm<{ reference: string; phone: string }>({ resolver: zodResolver(trackOrderSchema) });
 const [order, setOrder] = useState<TrackedOrder | null>(null); const [error, setError] = useState("");
 const submit = form.handleSubmit(async (data) => { setError(""); setOrder(null); try { const result = await trackOrder({ data }); if (result.ok) setOrder(result.order); else setError(result.reason === "not_found" ? "No order matches that reference and phone number." : "Tracking is unavailable just now. Please try again."); } catch { setError("Tracking is unavailable just now. Please try again."); } });
 return <div className="pb-24"><PageIntro eyebrow="Support" title="Track Your Order">Use your reference and the phone number you ordered with.</PageIntro><div className="shell max-w-2xl"><form onSubmit={submit} noValidate className="space-y-5"><div><label htmlFor="reference" className="mb-2 block">Order reference</label><input id="reference" className={controlClass} {...form.register("reference")} />{form.formState.errors.reference && <p role="alert">{form.formState.errors.reference.message}</p>}</div><div><label htmlFor="trackingPhone" className="mb-2 block">Phone number</label><input id="trackingPhone" type="tel" className={controlClass} {...form.register("phone")} />{form.formState.errors.phone && <p role="alert">{form.formState.errors.phone.message}</p>}</div><Button type="submit" size="lg" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? "Checking…" : "Track order"}</Button>{error && <p role="alert" className="text-destructive">{error}</p>}</form>{order && <section className="mt-10 space-y-6 border border-border bg-card p-6"><h2 className="text-3xl">{order.reference}</h2><p>Hello, {order.firstName}. Your order total is {formatNaira(order.total)}.</p><OrderProgress status={order.status} /><p>{order.city}, {order.state}</p><ul>{order.items.map((item, i) => <li key={i}>{item.name} × {item.quantity}</li>)}</ul></section>}</div></div>;
}
''')
w('src/app/track-order/page.tsx','import Page from "@/components/pages/track-order";\nexport const metadata = { title: "Track Your Order", robots: { index: false, follow: false } };\nexport default Page;\n')
w('src/components/pages/contact.tsx','''"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/order-schema";
import { sendContactMessage } from "@/lib/orders.functions";
import { PageIntro } from "@/components/site/PageIntro";
import { controlClass } from "@/components/site/Field";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
export default function Page() {
 const form = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { name: "", email: "", phone: "", message: "" } });
 const [status, setStatus] = useState("");
 const submit = form.handleSubmit(async (data) => { setStatus(""); try { const result = await sendContactMessage({ data }); setStatus(result.ok ? "Your message has been saved. For immediate enquiries, contact us on WhatsApp." : result.error); if (result.ok) form.reset(); } catch { setStatus("We could not save your message. Please try again."); } });
 return <div className="pb-24"><PageIntro eyebrow="Support" title="Contact Us">Questions about a watch or an order? Get in touch.</PageIntro><div className="shell grid gap-12 md:grid-cols-2"><form onSubmit={submit} noValidate className="space-y-5">{([['name', 'Your name'], ['email', 'Email address'], ['phone', 'Phone number (optional)']] as const).map(([key,label]) => <div key={key}><label htmlFor={key} className="mb-2 block">{label}</label><input id={key} type={key === "email" ? "email" : key === "phone" ? "tel" : "text"} className={controlClass} {...form.register(key)} />{form.formState.errors[key] && <p role="alert" className="text-destructive">{form.formState.errors[key]?.message}</p>}</div>)}<div><label htmlFor="message" className="mb-2 block">Your message</label><textarea id="message" rows={5} className={controlClass + " h-auto py-3"} {...form.register("message")} />{form.formState.errors.message && <p role="alert" className="text-destructive">{form.formState.errors.message.message}</p>}</div><Button type="submit" size="lg" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? "Sending…" : "Send message"}</Button><p role="status">{status}</p></form><div><h2 className="mb-5 text-3xl">Chat with Reylics</h2><WhatsAppButton /><p className="mt-6 text-muted-foreground">Please include your order reference when asking about an existing order.</p></div></div></div>;
}
''')
w('src/app/contact/page.tsx','import Page from "@/components/pages/contact";\nexport const metadata = { title: "Contact Us", description: "Contact Reylics about watches and orders." };\nexport default Page;\n')
w('src/app/about/page.tsx','''import { PageIntro } from "@/components/site/PageIntro";
import { productPhotos } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
export const metadata = { title: "About Reylics", description: "Timeless style. Unmistakable presence." };
export default function Page() { return <div className="pb-24"><PageIntro title="About Reylics" eyebrow="Timeless style">Unmistakable presence.</PageIntro><section className="shell grid items-center gap-10 md:grid-cols-2"><img src={productPhotos.stand.src} alt={productPhotos.stand.alt} width={720} height={720} className="w-full" /><div><h2 className="text-4xl">More than a watch.</h2><p className="mt-6 leading-relaxed text-muted-foreground">{siteConfig.description}</p>{siteConfig.about.story && <p className="mt-5">{siteConfig.about.story}</p>}</div></section></div>; }
''')
w('src/app/shipping-returns/page.tsx','''import { PolicyPage } from "@/components/site/PolicyPage";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";
export const metadata = { title: "Shipping and Returns" };
export default function Page() { return <PolicyPage title="Shipping and Returns" intro="Delivery information for your Reylics order."><section><h2>Free nationwide delivery</h2><p>Delivery is free nationwide. We will contact you to confirm your order and delivery timing.</p></section><section><h2>Cash on delivery</h2><p>Pay for your order when it arrives. No online payment is required at checkout.</p></section><section><h2>Returns and exchanges</h2><p>{siteConfig.policies.returns || "Contact Reylics about any issue with your order. Ask the team to confirm the applicable return or exchange arrangements before purchasing."}</p><WhatsAppButton /></section></PolicyPage>; }
''')
for path,title,intro,content in [('terms','Terms and Conditions','Information about shopping with Reylics.','Orders are submitted for confirmation by the Reylics team. Checkout currently accepts cash on delivery. Prices and the final order total are displayed before you place your order.'),('privacy-policy','Privacy Policy','Information collected by this store.','Checkout collects your name, phone number, email and delivery address to process your order. Contact messages and newsletter subscriptions are stored separately. Your bag is saved in this browser. Your order confirmation link is private; do not share it.')]:
 w(f'src/app/{path}/page.tsx',f'''import {{ PolicyPage }} from "@/components/site/PolicyPage";
import {{ WhatsAppButton }} from "@/components/site/WhatsAppButton";
export const metadata = {{ title: "{title}" }};
export default function Page() {{ return <PolicyPage title="{title}" intro="{intro}"><section><h2>Store information</h2><p>{content}</p></section><section><h2>Questions</h2><p>Contact Reylics for further information before placing an order.</p><WhatsAppButton /></section></PolicyPage>; }}
''')
print('All storefront pages assembled')
w('README.md','''# Reylics — standalone Next.js store

This is a separate Next.js App Router / React / strict TypeScript / Tailwind v4 / shadcn/ui application. It does not replace the Lovable app or use its database. PostgreSQL access uses Prisma 7.10.1 and @prisma/adapter-pg (pg driver), in Node.js only.

## Included
Original black, ivory and champagne-gold design, original fonts, all 13 image files, home page, catalogue/search, product gallery and quantity selection, persistent browser bag, cash-on-delivery checkout, private confirmation, reference + phone tracking, FAQ, About, WhatsApp, contact-message storage and newsletter storage. Public pages are Server Components; interactive controls are Client Components. Order and item writes are atomic, prices are recomputed on the server, and all actions validate input. No public order-list or update API exists.

## Requirements and setup
Use Node.js 22.12+ (or Node 24), npm and a separate PostgreSQL 16+ database. Keep its connection string private. No live customer data, credentials, Lovable metadata or dependency folders are included.

1. Run `npm ci`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your own PostgreSQL connection string. The example intentionally contains no credential or fictitious connection string.
3. Run `npm run db:generate`.
4. Run `npm run db:deploy` to apply the included initial migration to an EMPTY external database. Do not run it against the existing Lovable database. For future model changes, use `npm run db:migrate -- --name describe_change` in development and deploy those migrations with `db:deploy`.
5. Run `npm run dev`; open http://localhost:3000.
6. Check `npm run typecheck`, `npm test`, `npm run build`, then `npm start`.

## External deployment
Deploy this directory to a Node.js Next.js host. Set private `DATABASE_URL` there. Use `npm ci && npm run build` to build, `npm run db:deploy` as a controlled release step, and `npm start` to serve. Use HTTPS and hosting-level anti-abuse controls. Do not expose PostgreSQL directly to visitors. A single Prisma client with a bounded five-connection pool is reused per server process; account for server instance counts in your hosting plan. No Redis, Express or Auth.js service is needed for the current customer flows.

## Owner operations
Run `npm run db:studio` locally with your private connection to see Order (with OrderItem), ContactMessage and NewsletterSubscriber. Studio must not be publicly hosted. Update an order's status using: received, processing, confirmed, dispatched, out_for_delivery, delivered, cancelled. There is no admin login or public editing area in this export.

Messages are stored in ContactMessage and can be read in Prisma Studio. Automated owner emails are NOT configured; use WhatsApp for immediate enquiries. No payment processor or online payment is connected. Do not enable online payments by changing a switch alone.

## Content to approve before launch
Terms/privacy pages contain only operational descriptions, not approved legal policies. Provide approved terms, privacy wording, retention/deletion policy and return/exchange terms before launch. No return window, guarantee, delivery deadline, social profile, founder or review was invented. Unknown settings remain blank in `src/lib/site-config.ts`. Product content is copied from the existing store and should be checked against the actual watch specifications. The confirmed offer is ₦40,500 (previously ₦47,500), complimentary perfume, free nationwide delivery, cash on delivery. WhatsApp is +234 816 090 7566. Catalogue entries and prices remain in `src/lib/catalog.ts` to preserve the current architecture.

## Security and testing
Confirmation requires both reference and a random UUID access key, is dynamic/noindex/no-referrer, and is not cached. Tracking requires reference and matching normalized Nigerian phone; it returns no full address or email. Server Actions rely on Next.js same-origin protections. Database failures return generic messages. Do not share confirmation links or log request payloads.

Unit tests cover confirmed pricing, free delivery, input validation and phone matching. Integration tests run only with `RUN_DB_TESTS=1` and a DISPOSABLE local database in `DATABASE_URL`. Never point them at customer data. See VERIFICATION.md for checks performed for this delivery.

No existing live orders are migrated. This independent database starts empty; importing customer records is a separate, explicitly approved operation.
''')
w('src/test/order-storage.test.ts','''import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { getDB } from "@/lib/db";
import { createOrder, getOrderConfirmation, trackOrder, subscribeToNewsletter, sendContactMessage } from "@/lib/orders.functions";
import { randomUUID } from "node:crypto";
const run = process.env["RUN_DB_TESTS"] === "1";
const tag = randomUUID();
const email = `export-test-${tag}@example.com`;
const data = { customer: { fullName: "Export Test", phone: "08031234567", email, state: "Lagos", city: "Ikeja", address: "12 Test Street", notes: "DO NOT FULFIL" }, paymentMethod: "cash_on_delivery" as const, items: [{ productId: "poedagar-mens-date-chronograph", quantity: 2 }] };
let saved: { reference: string; accessKey: string };
describe.skipIf(!run)("Prisma order storage and privacy", () => {
 beforeAll(async () => { const url = process.env["DATABASE_URL"] ?? ""; if (!url.includes("127.0.0.1") || !url.includes("reylics_export_test")) throw new Error("Integration checks require the named disposable local database."); const result = await createOrder({ data }); if (!result.ok) throw new Error(result.error); saved = result; });
 afterAll(async () => { const db = getDB(); await db.order.deleteMany({ where: { email } }); await db.contactMessage.deleteMany({ where: { email } }); await db.newsletterSubscriber.deleteMany({ where: { email } }); await db.$disconnect(); });
 it("saves atomic items and confirmed server totals", async () => { const order = await getDB().order.findUniqueOrThrow({ where: { reference: saved.reference }, include: { items: true } }); expect(order.total).toBe(81000); expect(order.deliveryFee).toBe(0); expect(order.items).toHaveLength(1); expect(order.items[0]?.quantity).toBe(2); expect(order.paymentMethod).toBe("cash_on_delivery"); });
 it("requires the private access key", async () => { expect(await getOrderConfirmation({ data: { reference: saved.reference, key: randomUUID() } })).toBeNull(); expect((await getOrderConfirmation({ data: { reference: saved.reference, key: saved.accessKey } }))?.total).toBe(81000); });
 it("matches normalized phones without exposing address or email", async () => { const result = await trackOrder({ data: { reference: saved.reference, phone: "+2348031234567" } }); expect(result.ok).toBe(true); if (result.ok) { expect(result.order.total).toBe(81000); expect(result.order).not.toHaveProperty("address"); expect(result.order).not.toHaveProperty("email"); } expect((await trackOrder({ data: { reference: saved.reference, phone: "08031234568" } })).ok).toBe(false); });
 it("rejects unsupported payment and unknown product without saving", async () => { expect((await createOrder({ data: { ...data, paymentMethod: "online" } as unknown as typeof data })).ok).toBe(false); expect((await createOrder({ data: { ...data, items: [{ productId: "unknown", quantity: 1 }] } })).ok).toBe(false); expect(await getDB().order.count({ where: { email } })).toBe(1); });
 it("stores contact messages and deduplicates subscriptions", async () => { expect((await sendContactMessage({ data: { name: "Export Test", email, phone: "", message: "Export verification message." } })).ok).toBe(true); expect(await getDB().contactMessage.count({ where: { email } })).toBe(1); await subscribeToNewsletter({ data: { email } }); await subscribeToNewsletter({ data: { email } }); expect(await getDB().newsletterSubscriber.count({ where: { email } })).toBe(1); });
});
''')
