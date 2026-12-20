import { productPhotos, type SiteImage } from "./images";

/**
 * The Reylics catalogue. To add a watch or accessory, add one entry to `products` below —
 * the shop, search, filters, product page, bag and checkout all read from this list.
 * Only list real products with confirmed prices and details.
 */

export const categories = [
  { id: "watches", label: "Watches" },
  { id: "accessories", label: "Accessories" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type ProductFaq = { question: string; answer: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  /** Selling price in naira. */
  price: number;
  /** Previous price in naira, or null when the product is not on promotion. */
  compareAtPrice: number | null;
  featured: boolean;
  /** ISO date the product was added; drives "Newest" sorting. */
  addedOn: string;
  perfumeIncluded: boolean;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  specifications: { label: string; value: string }[];
  images: SiteImage[];
  faqs: ProductFaq[];
};

export const products: Product[] = [
  {
    id: "poedagar-mens-date-chronograph",
    slug: "poedagar-mens-date-chronograph",
    name: "Reylics Poedagar Men’s Date Chronograph",
    brand: "Poedagar",
    category: "watches",
    price: 40500,
    compareAtPrice: 47500,
    featured: true,
    addedOn: "2025-07-01",
    perfumeIncluded: true,
    tagline: "Steel, sapphire glass and a deep green dial.",
    summary:
      "A stainless-steel watch with sapphire glass and a sunburst green dial — delivered free nationwide with a complimentary perfume.",
    description: [
      "The Poedagar Men’s Date Chronograph is the watch Reylics is known for: a deep green sunburst dial set in a brushed stainless-steel case, on a matching steel bracelet that sits close to the wrist.",
      "It is made with stainless steel and sapphire glass, and designed to handle everyday splashes and rain. A day and date window keeps the essentials in view, and the hands glow in low light.",
      "Understated enough for the office and polished enough for a wedding, church or an evening out — and it arrives boxed, with a complimentary perfume, ready to give or to keep.",
    ],
    highlights: [
      "Stainless-steel case and bracelet",
      "Sapphire glass",
      "Day and date display",
      "Handles everyday splashes and rain",
      "Arrives in a Poedagar presentation box",
    ],
    specifications: [
      { label: "Brand", value: "Poedagar" },
      { label: "Style", value: "Men’s wristwatch" },
      { label: "Movement", value: "Quartz" },
      { label: "Case and bracelet", value: "Stainless steel" },
      { label: "Glass", value: "Sapphire glass" },
      { label: "Dial", value: "Green sunburst with day and date window" },
      { label: "Hands", value: "Luminous" },
      { label: "Water resistance", value: "Everyday splashes and rain" },
      { label: "Packaging", value: "Poedagar presentation box" },
      { label: "Included", value: "Complimentary perfume" },
    ],
    images: [
      productPhotos.closeup,
      productPhotos.stand,
      productPhotos.boxDisplay,
      productPhotos.giftBox,
      productPhotos.perfumePackage,
      productPhotos.lume,
    ],
    faqs: [
      {
        question: "Does this watch come with a perfume?",
        answer:
          "Yes. Every Reylics wristwatch comes with a complimentary perfume, included in your delivery at no extra cost.",
      },
      {
        question: "Can I wear it in the rain?",
        answer:
          "The watch is designed to withstand everyday splashes and rain. We do not recommend swimming, showering or diving with it.",
      },
      {
        question: "Can I pay when it arrives?",
        answer:
          "Yes. Choose Cash on Delivery at checkout and pay when your order arrives, where the service is available in your area.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function isOnSale(product: Product): boolean {
  return product.compareAtPrice !== null && product.compareAtPrice > product.price;
}

export function categoryLabel(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.label ?? id;
}

const nairaFormatter = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export function formatNaira(amount: number): string {
  return `₦${nairaFormatter.format(amount)}`;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];

export type CatalogFilters = {
  query: string;
  category: CategoryId | null;
  saleOnly: boolean;
  maxPrice: number | null;
  sort: SortOption;
};

export function searchProducts(query: string, list: Product[] = products): Product[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return list;
  return list.filter((product) => {
    const haystack = [
      product.name,
      product.brand,
      product.tagline,
      product.summary,
      categoryLabel(product.category),
      ...product.highlights,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export function filterProducts(filters: CatalogFilters, list: Product[] = products): Product[] {
  const matches = searchProducts(filters.query, list).filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.saleOnly && !isOnSale(product)) return false;
    if (filters.maxPrice !== null && product.price > filters.maxPrice) return false;
    return true;
  });

  const sorted = [...matches];
  switch (filters.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      sorted.sort((a, b) => b.addedOn.localeCompare(a.addedOn));
      break;
    case "featured":
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  return sorted;
}

export function priceBounds(list: Product[] = products): { min: number; max: number } {
  const prices = list.map((product) => product.price);
  if (prices.length === 0) return { min: 0, max: 0 };
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
