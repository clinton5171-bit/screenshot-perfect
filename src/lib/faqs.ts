import { siteConfig } from "./site-config";

export type Faq = { id: string; question: string; answer: string };

const { delivery, policies, contact } = siteConfig;

const deliveryAnswer =
  delivery.fee === 0
    ? "Yes. Delivery is free nationwide across Nigeria, under our applicable delivery terms."
    : "A delivery charge is shown at checkout before you place your order.";

const deliveryTimeAnswer =
  delivery.estimate !== ""
    ? `Delivery usually takes ${delivery.estimate}. Our team will confirm the details with you after you order.`
    : "Delivery time depends on where you are in Nigeria. After you place your order, our team will contact you to confirm it and let you know when to expect it.";

const returnsAnswer =
  policies.returns !== ""
    ? policies.returns
    : "If something is wrong with your order, please contact our support team as soon as you receive it, with your order reference. We will look into it and agree the next step with you.";

const supportChannels = [
  "the contact form on our Contact page",
  ...(contact.whatsappNumber !== "" ? ["WhatsApp"] : []),
  ...(contact.phone !== "" ? [`phone on ${contact.phone}`] : []),
  ...(contact.email !== "" ? [`email at ${contact.email}`] : []),
];

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} or ${items[items.length - 1] ?? ""}`;
}

export const faqs: Faq[] = [
  {
    id: "how-to-order",
    question: "How do I place an order?",
    answer:
      "Choose your watch, add it to your bag and go to checkout. Enter your name, phone number and delivery address, choose how you would like to pay and place your order. You will see an order reference straight away.",
  },
  { id: "free-delivery", question: "Is delivery free?", answer: deliveryAnswer },
  {
    id: "cash-on-delivery",
    question: "How does Cash on Delivery work?",
    answer:
      "Select Cash on Delivery at checkout. You pay nothing upfront — you pay when your order arrives. Cash on Delivery is offered where the service is available in your location.",
  },
  {
    id: "perfume",
    question: "Does a perfume come with every watch?",
    answer:
      "Yes. Each Reylics wristwatch comes with a complimentary perfume, delivered together with your watch.",
  },
  { id: "delivery-time", question: "How long does delivery take?", answer: deliveryTimeAnswer },
  {
    id: "water-resistance",
    question: "Are the watches water-resistant?",
    answer:
      "Our watches are designed to withstand everyday splashes and rain. Water resistance varies by model, so please check the product page, and avoid swimming or showering with your watch unless its rating allows it.",
  },
  {
    id: "materials",
    question: "What materials are used?",
    answer:
      "Reylics watches are made with stainless steel and sapphire glass. The materials for each model are listed in the specifications on its product page.",
  },
  {
    id: "contact-support",
    question: "How do I contact customer support?",
    answer: `You can reach us through ${joinList(supportChannels)}. Please include your order reference if your question is about an order.`,
  },
  {
    id: "after-order",
    question: "What happens after I place an order?",
    answer:
      "Your order is saved and you receive an order reference. Our team then confirms the order with you and arranges delivery. You can check its progress at any time on the Track Order page using your reference and phone number.",
  },
  { id: "returns", question: "Can I return or exchange my watch?", answer: returnsAnswer },
];

export function faqsById(ids: string[]): Faq[] {
  return ids.flatMap((id) => faqs.filter((faq) => faq.id === id));
}
