import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { contactSchema, createOrderSchema, newsletterSchema, trackOrderSchema } from "./order-schema";
import {
  createOrderRecord,
  fetchOrderConfirmation,
  findTrackedOrder,
  saveContactMessage,
  saveNewsletterSubscriber,
} from "./orders.server";

export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => createOrderSchema.parse(data))
  .handler(async ({ data }) => createOrderRecord(data));

export const getOrderConfirmation = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z.object({ reference: z.string().min(6).max(20), key: z.string().uuid() }).parse(data),
  )
  .handler(async ({ data }) => fetchOrderConfirmation(data.reference, data.key));

export const trackOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => trackOrderSchema.parse(data))
  .handler(async ({ data }) => findTrackedOrder(data.reference, data.phone));

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data) => newsletterSchema.parse(data))
  .handler(async ({ data }) => saveNewsletterSubscriber(data.email));

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => saveContactMessage(data));
