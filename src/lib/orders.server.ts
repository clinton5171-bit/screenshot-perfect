import type { Json } from "@/integrations/supabase/types";
import { priceCart } from "./order-pricing";
import {
  normalizePhone,
  normalizeReference,
  toOrderStatus,
  type CreateOrderInput,
  type OrderConfirmation,
  type OrderItemSnapshot,
  type PaymentMethod,
  type TrackedOrder,
} from "./order-schema";

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateReference(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) {
    code += REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length] ?? "X";
  }
  return `RYL-${code}`;
}

function parseItems(value: Json): OrderItemSnapshot[] {
  if (!Array.isArray(value)) return [];
  const items: OrderItemSnapshot[] = [];
  for (const entry of value) {
    if (entry === null || typeof entry !== "object" || Array.isArray(entry)) continue;
    const { productId, slug, name, unitPrice, quantity, lineTotal } = entry;
    if (
      typeof productId === "string" &&
      typeof slug === "string" &&
      typeof name === "string" &&
      typeof unitPrice === "number" &&
      typeof quantity === "number" &&
      typeof lineTotal === "number"
    ) {
      items.push({ productId, slug, name, unitPrice, quantity, lineTotal });
    }
  }
  return items;
}

function toPaymentMethod(value: string): PaymentMethod {
  return value === "online" ? "online" : "cash_on_delivery";
}

export type CreateOrderResult =
  | { ok: true; reference: string; accessKey: string }
  | { ok: false; error: string };

export async function createOrderRecord(input: CreateOrderInput): Promise<CreateOrderResult> {
  const priced = priceCart(input.items);
  if (priced.unavailable.length > 0 || priced.lines.length === 0) {
    return {
      ok: false,
      error:
        "One or more items in your bag are no longer available. Please review your bag and try again.",
    };
  }

  const items: OrderItemSnapshot[] = priced.lines.map((line) => ({
    productId: line.product.id,
    slug: line.product.slug,
    name: line.product.name,
    unitPrice: line.product.price,
    quantity: line.quantity,
    lineTotal: line.lineTotal,
  }));

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { customer } = input;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const reference = generateReference();
    const { data, error } = await supabaseAdmin
      .from("orders")
      .insert({
        reference,
        customer_name: customer.fullName,
        phone: customer.phone,
        phone_normalized: normalizePhone(customer.phone),
        email: customer.email.toLowerCase(),
        state: customer.state,
        city: customer.city,
        address: customer.address,
        delivery_notes: customer.notes === "" ? null : customer.notes,
        items: items as unknown as Exclude<Json, null>,
        subtotal: priced.subtotal,
        delivery_fee: priced.deliveryFee,
        total: priced.total,
        payment_method: input.paymentMethod,
        payment_status: "pending",
        status: "received",
      })
      .select("reference, access_key")
      .single();

    if (!error && data) {
      return { ok: true, reference: data.reference, accessKey: data.access_key };
    }
    // 23505 = the generated reference already exists; try another one.
    if (error?.code !== "23505") {
      console.error("Order could not be saved", error?.code, error?.message);
      break;
    }
  }

  return {
    ok: false,
    error: "We could not place your order just now. Nothing has been charged — please try again.",
  };
}

export async function fetchOrderConfirmation(
  reference: string,
  accessKey: string,
): Promise<OrderConfirmation | null> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(
      "reference, customer_name, phone, email, state, city, address, delivery_notes, items, subtotal, delivery_fee, total, payment_method, payment_status, status, created_at",
    )
    .eq("reference", normalizeReference(reference))
    .eq("access_key", accessKey)
    .maybeSingle();

  if (error) {
    console.error("Order confirmation lookup failed", error.code, error.message);
    throw new Error("We could not load this order. Please try again.");
  }
  if (!data) return null;

  return {
    reference: data.reference,
    customerName: data.customer_name,
    phone: data.phone,
    email: data.email,
    state: data.state,
    city: data.city,
    address: data.address,
    deliveryNotes: data.delivery_notes,
    items: parseItems(data.items),
    subtotal: data.subtotal,
    deliveryFee: data.delivery_fee,
    total: data.total,
    paymentMethod: toPaymentMethod(data.payment_method),
    paymentStatus: data.payment_status,
    status: toOrderStatus(data.status),
    createdAt: data.created_at,
  };
}

export type TrackOrderResult =
  | { ok: true; order: TrackedOrder }
  | { ok: false; reason: "not_found" | "unavailable" };

export async function findTrackedOrder(reference: string, phone: string): Promise<TrackOrderResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(
      "reference, customer_name, state, city, items, total, payment_method, payment_status, status, created_at, updated_at",
    )
    .eq("reference", normalizeReference(reference))
    .eq("phone_normalized", normalizePhone(phone))
    .maybeSingle();

  if (error) {
    console.error("Order tracking lookup failed", error.code, error.message);
    return { ok: false, reason: "unavailable" };
  }
  if (!data) return { ok: false, reason: "not_found" };

  return {
    ok: true,
    order: {
      reference: data.reference,
      firstName: data.customer_name.trim().split(/\s+/)[0] ?? "",
      city: data.city,
      state: data.state,
      items: parseItems(data.items).map((item) => ({ name: item.name, quantity: item.quantity })),
      total: data.total,
      paymentMethod: toPaymentMethod(data.payment_method),
      paymentStatus: data.payment_status,
      status: toOrderStatus(data.status),
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    },
  };
}

export type FormResult = { ok: true } | { ok: false; error: string };

export async function saveNewsletterSubscriber(email: string): Promise<FormResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin
    .from("newsletter_subscribers")
    .upsert({ email: email.toLowerCase() }, { onConflict: "email", ignoreDuplicates: true });
  if (error) {
    console.error("Newsletter sign-up failed", error.code, error.message);
    return { ok: false, error: "We could not add you just now. Please try again." };
  }
  return { ok: true };
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  phone: string;
  message: string;
}): Promise<FormResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("contact_messages").insert({
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone === "" ? null : input.phone,
    message: input.message,
  });
  if (error) {
    console.error("Contact message failed", error.code, error.message);
    return { ok: false, error: "We could not send your message just now. Please try again." };
  }
  return { ok: true };
}
