import { z } from "zod";
import { NIGERIAN_STATES } from "./site-config";

/** Reduces a Nigerian phone number to its last 10 digits so 080…, +23480… and 23480… match. */
export function normalizePhone(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("234")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function isValidNigerianPhone(input: string): boolean {
  return /^[789]\d{9}$/.test(normalizePhone(input));
}

export function normalizeReference(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

export const ORDER_STATUSES = [
  "received",
  "processing",
  "confirmed",
  "dispatched",
  "out_for_delivery",
  "delivered",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  received: "Order Received",
  processing: "Processing",
  confirmed: "Confirmed",
  dispatched: "Dispatched",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_NOTES: Record<OrderStatus, string> = {
  received: "We have your order and will be in touch to confirm it.",
  processing: "Your order is being prepared.",
  confirmed: "Your order has been confirmed with you.",
  dispatched: "Your order has left us and is on its way.",
  out_for_delivery: "Your order is with the rider and will reach you soon.",
  delivered: "Your order has been delivered. Enjoy your Reylics.",
  cancelled: "This order has been cancelled.",
};

export function toOrderStatus(value: string): OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value) ? (value as OrderStatus) : "received";
}

export type PaymentMethod = "cash_on_delivery" | "online";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash_on_delivery: "Cash on Delivery",
  online: "Online payment",
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  pending: "Payment pending",
  paid: "Paid",
  failed: "Payment failed",
  refunded: "Refunded",
};

export const customerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Enter your full name.")
    .max(100, "Name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .max(20, "Enter a valid Nigerian phone number.")
    .refine(isValidNigerianPhone, "Enter a valid Nigerian phone number, e.g. 0803 123 4567."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .email("Enter a valid email address."),
  state: z
    .string()
    .refine((value) => (NIGERIAN_STATES as readonly string[]).includes(value), "Select your state."),
  city: z.string().trim().min(2, "Enter your city or town.").max(80, "City must be under 80 characters."),
  address: z
    .string()
    .trim()
    .min(8, "Enter your full delivery address.")
    .max(300, "Address must be under 300 characters."),
  notes: z.string().trim().max(500, "Instructions must be under 500 characters."),
});

export type CustomerDetails = z.infer<typeof customerSchema>;

export const createOrderSchema = z.object({
  customer: customerSchema,
  paymentMethod: z.literal("cash_on_delivery"),
  items: z
    .array(
      z.object({
        productId: z.string().min(1).max(120),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, "Your bag is empty.")
    .max(30),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const trackOrderSchema = z.object({
  reference: z
    .string()
    .trim()
    .min(6, "Enter your order reference, e.g. RYL-AB12CD34.")
    .max(20, "Enter your order reference, e.g. RYL-AB12CD34."),
  phone: z
    .string()
    .trim()
    .max(20, "Enter the phone number used for the order.")
    .refine(isValidNigerianPhone, "Enter the phone number used for the order."),
});

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .email("Enter a valid email address."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(20, "Enter a valid phone number.")
    .refine((value) => value === "" || isValidNigerianPhone(value), "Enter a valid Nigerian phone number."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more so we can help.")
    .max(1500, "Message must be under 1,500 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type OrderItemSnapshot = {
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type OrderConfirmation = {
  reference: string;
  customerName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  address: string;
  deliveryNotes: string | null;
  items: OrderItemSnapshot[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  status: OrderStatus;
  createdAt: string;
};

export type TrackedOrder = {
  reference: string;
  firstName: string;
  city: string;
  state: string;
  items: { name: string; quantity: number }[];
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
};
