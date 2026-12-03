import { SHOP_PRODUCTS } from "@/data/shop.data";
import type { Product } from "@/types/product.types";

export interface CategoryDepartmentDetail {
  slug: string;
  departmentLabel: string;
  navLabel: string;
  title: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  products: Product[];
}

const LAYERED_VERMEIL_PEARL_SET: Product = {
  id: "jewellery-layered-vermeil-pearl-set",
  title: "Layered Vermeil Pearl Set",
  category: "NECKLACES",
  price: 4450,
  image: "/images/jewellery.jpg",
  imageAlt: "Layered Vermeil Pearl Set",
  href: "/category/jewellery",
  rating: { score: 4.9, count: 112 },
  department: "jewellery",
  brand: "Maison Aurelia Atelier",
  tone: "gold",
  inStock: true,
};

const JEWELLERY_HOOPS: Product = {
  id: "new-pearl-hoops",
  title: "Aurelia Pearl Drop Hoops",
  category: "EARRINGS",
  price: 3120,
  originalPrice: 3900,
  image: "/images/product-pearl-hoops.jpg",
  imageAlt: "Aurelia Pearl Drop Hoops",
  href: "/category/jewellery",
  badge: { label: "-20%", variant: "discount" },
  rating: { score: 4.8, count: 86 },
  department: "jewellery",
  brand: "Maison Aurelia Atelier",
  tone: "gold",
  inStock: true,
};

export const CATEGORY_DEPARTMENTS: CategoryDepartmentDetail[] = [
  {
    slug: "cosmetics",
    departmentLabel: "DEPARTMENT 01",
    navLabel: "Cosmetics",
    title: "Beauty & Cosmetics",
    description:
      "Velvet lip elixirs, luminous satin tints, and curated atelier palettes formulated for effortless everyday radiance.",
    heroImage: "/images/hero-beauty.jpg",
    heroImageAlt: "Beauty and Cosmetics collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "cosmetics"),
  },
  {
    slug: "skincare",
    departmentLabel: "DEPARTMENT 02",
    navLabel: "Skincare",
    title: "Skincare & Botanicals",
    description:
      "Cold-pressed rosehip serums, calming mists, and barrier-loving rituals designed for a serene morning glow.",
    heroImage: "/images/skincare.jpg",
    heroImageAlt: "Skincare and Face Wash collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "skincare"),
  },
  {
    slug: "jewellery",
    departmentLabel: "DEPARTMENT 03",
    navLabel: "Jewellery",
    title: "Jewellery & Accessories",
    description:
      "18k champagne-gold vermeil hoops, freshwater pearl drops, and delicate layering chains designed for heirloom longevity.",
    heroImage: "/images/jewellery.jpg",
    heroImageAlt: "Fine Jewellery collection",
    products: [
      JEWELLERY_HOOPS,
      LAYERED_VERMEIL_PEARL_SET,
      ...SHOP_PRODUCTS.filter(
        (p) => p.department === "jewellery" && p.id !== "new-pearl-hoops"
      ),
    ],
  },
  {
    slug: "watches",
    departmentLabel: "DEPARTMENT 04",
    navLabel: "Watches",
    title: "Signature Timepieces",
    description:
      "Ultra-slim mother-of-pearl dials paired with rose-gold mesh bracelets and supple Italian leather straps.",
    heroImage: "/images/watches.jpg",
    heroImageAlt: "Women Watches collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "watches"),
  },
  {
    slug: "fashion",
    departmentLabel: "DEPARTMENT 05",
    navLabel: "Fashion",
    title: "Dresses & Fashion",
    description:
      "Fluid satin wrap silhouettes and tailored day-to-evening pieces cut to drape with understated grace.",
    heroImage: "/images/fashion-dresses.jpg",
    heroImageAlt: "Fashion and Dresses collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "fashion"),
  },
  {
    slug: "handbags",
    departmentLabel: "DEPARTMENT 06",
    navLabel: "Handbags",
    title: "Handbags & Purses",
    description:
      "Structured full-grain leather carryalls, mini totes, and silk-scarf accents finished with brushed gold hardware.",
    heroImage: "/images/handbags.jpg",
    heroImageAlt: "Handbags and Accessories collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "handbags"),
  },
  {
    slug: "hair-care",
    departmentLabel: "DEPARTMENT 07",
    navLabel: "Hair Care",
    title: "Botanical Hair Care",
    description:
      "Weightless camellia oils and silk-infusing repair elixirs crafted to restore shine and softness.",
    heroImage: "/images/product-camellia-hair-elixir.jpg",
    heroImageAlt: "Botanical Hair Care collection",
    products: SHOP_PRODUCTS.filter(
      (p) =>
        p.id === "best-camellia-hair-elixir" || p.department === "skincare"
    ),
  },
  {
    slug: "beauty-tools",
    departmentLabel: "DEPARTMENT 08",
    navLabel: "Beauty Tools",
    title: "Ritual Beauty Tools",
    description:
      "Hand-carved rose quartz gua sha stones and sculpted facial rollers for mindful daily lymphatic rituals.",
    heroImage: "/images/product-rose-quartz-gua-sha.jpg",
    heroImageAlt: "Rose Quartz Beauty Tools collection",
    products: SHOP_PRODUCTS.filter(
      (p) =>
        p.id === "best-rose-quartz-gua-sha" || p.department === "skincare"
    ),
  },
  {
    slug: "lip-cheek-tints",
    departmentLabel: "DEPARTMENT 09",
    navLabel: "Lip & Cheek Tints",
    title: "Lip & Cheek Tints",
    description:
      "Rich burgundy and dusty-rose velvet pigments infused with botanical oils for plush, buildable color.",
    heroImage: "/images/product-velvet-rose-lip.jpg",
    heroImageAlt: "Lip and Cheek Tints collection",
    products: SHOP_PRODUCTS.filter((p) => p.department === "cosmetics"),
  },
  {
    slug: "bridal-keepsakes",
    departmentLabel: "DEPARTMENT 10",
    navLabel: "Bridal Keepsakes",
    title: "Bridal Keepsakes",
    description:
      "Luminous freshwater pearls, rose-gold timepieces, and heirloom accents curated for wedding celebrations.",
    heroImage: "/images/product-pearl-hoops.jpg",
    heroImageAlt: "Bridal Keepsakes collection",
    products: [
      JEWELLERY_HOOPS,
      LAYERED_VERMEIL_PEARL_SET,
      ...SHOP_PRODUCTS.filter(
        (p) =>
          (p.department === "jewellery" && p.id !== "new-pearl-hoops") ||
          p.id === "best-etoile-watch"
      ),
    ],
  },
];

export function getCategoryBySlug(
  slug: string
): CategoryDepartmentDetail | undefined {
  return CATEGORY_DEPARTMENTS.find((category) => category.slug === slug);
}
