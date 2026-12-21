/**
 * Business details for the Reylics store, in one place.
 *
 * Anything the business has not confirmed yet is left as an empty string or empty list.
 * The site hides the matching button, link or line until a value is filled in, so nothing
 * unverified is ever shown to customers.
 */

export type CustomerReview = {
  name: string;
  location: string;
  quote: string;
};

type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  announcement: { enabled: boolean; messages: string[] };
  contact: {
    /** International format, digits only, e.g. 2348012345678. Empty hides WhatsApp buttons. */
    whatsappNumber: string;
    whatsappMessage: string;
    phone: string;
    email: string;
    address: string;
    supportHours: string;
  };
  social: { instagram: string; facebook: string; tiktok: string };
  delivery: {
    /** Delivery charge in naira added to every order. 0 = free nationwide delivery. */
    fee: number;
    /** e.g. "2–5 working days". Empty = the team confirms timing per order. */
    estimate: string;
  };
  payments: {
    cashOnDelivery: boolean;
    /** Turn on only after an online payment provider has been connected. */
    online: boolean;
  };
  policies: {
    /** Returns and exchanges wording. Empty = customers are asked to contact support. */
    returns: string;
  };
  about: { foundedYear: string; founder: string; location: string; story: string };
  /** Genuine customer reviews only. The reviews section appears once this has entries. */
  reviews: CustomerReview[];
  order: { maxQuantityPerItem: number };
};

export const siteConfig: SiteConfig = {
  name: "Reylics",
  tagline: "Timeless style. Unmistakable presence.",
  description:
    "Reylics brings sophisticated, accessible timepieces to Nigeria — with a complimentary perfume, free nationwide delivery and cash on delivery.",
  announcement: {
    enabled: true,
    messages: ["Free nationwide delivery", "Complimentary perfume with every watch"],
  },
  contact: {
    whatsappNumber: "2348160907566",
    whatsappMessage: "Hello Reylics, I would like to ask about your watches.",
    phone: "",
    email: "",
    address: "",
    supportHours: "",
  },
  social: { instagram: "", facebook: "", tiktok: "" },
  delivery: { fee: 0, estimate: "" },
  payments: { cashOnDelivery: true, online: false },
  policies: { returns: "" },
  about: { foundedYear: "", founder: "", location: "", story: "" },
  reviews: [],
  order: { maxQuantityPerItem: 10 },
};

export function whatsappLink(message: string = siteConfig.contact.whatsappMessage): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.slice(0, 600))}`;
}

export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT - Abuja",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
] as const;
