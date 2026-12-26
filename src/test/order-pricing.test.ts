import { describe, expect, it } from "vitest";

import { getProductById, isOnSale } from "@/lib/catalog";
import { priceCart } from "@/lib/order-pricing";
import { createOrderSchema, isValidNigerianPhone, normalizePhone } from "@/lib/order-schema";

const POEDAGAR = "poedagar-mens-date-chronograph";

describe("cash-on-delivery checkout", () => {
  const order = {
    customer: { fullName: "Test Customer", phone: "08031234567", email: "test@example.com", state: "Lagos", city: "Ikeja", address: "12 Example Street", notes: "" },
    paymentMethod: "cash_on_delivery",
    items: [{ productId: POEDAGAR, quantity: 1 }],
  };
  it("accepts delivery details and cash on delivery", () => {
    expect(createOrderSchema.safeParse(order).success).toBe(true);
  });
  it("does not allow checkout with an empty bag", () => {
    expect(createOrderSchema.safeParse({ ...order, items: [] }).success).toBe(false);
  });
  it("rejects online payment until supported", () => {
    expect(createOrderSchema.safeParse({ ...order, paymentMethod: "online" }).success).toBe(false);
  });
});

describe("Poedagar promotional price", () => {
  it("sells at ₦40,500, down from ₦47,500", () => {
    const product = getProductById(POEDAGAR);
    expect(product?.price).toBe(40500);
    expect(product?.compareAtPrice).toBe(47500);
    expect(product && isOnSale(product)).toBe(true);
  });
});

describe("order totals", () => {
  it("charges the promotional price per watch with free nationwide delivery", () => {
    const priced = priceCart([{ productId: POEDAGAR, quantity: 2 }]);
    expect(priced.subtotal).toBe(81000);
    expect(priced.deliveryFee).toBe(0);
    expect(priced.total).toBe(81000);
    expect(priced.itemCount).toBe(2);
  });

  it("refuses to price products that are not in the catalogue", () => {
    const priced = priceCart([{ productId: "made-up-watch", quantity: 1 }]);
    expect(priced.lines).toHaveLength(0);
    expect(priced.unavailable).toEqual(["made-up-watch"]);
    expect(priced.total).toBe(0);
  });
});

describe("order tracking phone match", () => {
  it("treats 080…, +23480… and 23480… as the same number", () => {
    expect(normalizePhone("0803 123 4567")).toBe("8031234567");
    expect(normalizePhone("+234 803 123 4567")).toBe("8031234567");
    expect(normalizePhone("2348031234567")).toBe("8031234567");
  });

  it("rejects numbers that are not Nigerian mobile numbers", () => {
    expect(isValidNigerianPhone("08031234567")).toBe(true);
    expect(isValidNigerianPhone("12345")).toBe(false);
  });
});
