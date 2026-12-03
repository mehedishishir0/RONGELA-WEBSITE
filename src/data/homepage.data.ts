import { ROUTES } from "@/constants/routes";
import type { Product } from "@/types/product.types";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  itemCountLabel: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface EditorialCampaign {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface TrustPillar {
  id: string;
  icon: "shield" | "gem" | "lock" | "rotate" | "truck";
  title: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  rating: number;
  verifiedLabel: string;
  quote: string;
  author: string;
  location: string;
}

export interface SocialGalleryItem {
  id: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "beauty-edit",
    eyebrow: "THE BEAUTY EDIT",
    title: "Beauty, Every Day.",
    description:
      "Discover your everyday beauty essentials and timeless favorites.",
    ctaLabel: "SHOP BEAUTY",
    ctaHref: ROUTES.NEW_ARRIVALS,
    image: "/images/hero-beauty.jpg",
    imageAlt:
      "Premium cosmetics, lipsticks, skincare bottles, and perfume on soft blush satin",
  },
  {
    id: "jewellery-edit",
    eyebrow: "THE JEWELLERY ATELIER",
    title: "Luminous Keepsakes.",
    description:
      "18k gold-vermeil chains, freshwater pearls, and heirloom rings crafted for daily wear.",
    ctaLabel: "SHOP JEWELLERY",
    ctaHref: ROUTES.JEWELLERY,
    image: "/images/jewellery.jpg",
    imageAlt:
      "Champagne gold pearl jewellery and delicate chains styled on travertine",
  },
  {
    id: "timepiece-edit",
    eyebrow: "SIGNATURE TIMEPIECES",
    title: "Poise in Every Hour.",
    description:
      "Slim mother-of-pearl dials paired with rose-gold bracelets for effortless refinement.",
    ctaLabel: "SHOP WATCHES",
    ctaHref: ROUTES.WATCHES,
    image: "/images/watches.jpg",
    imageAlt: "Rose-gold women's wristwatch with mother-of-pearl dial",
  },
  {
    id: "fashion-edit",
    eyebrow: "ATELIER WARDROBE",
    title: "Fluid Silk & Satin.",
    description:
      "Tailored wrap silhouettes and structured leather carryalls made to move with you.",
    ctaLabel: "SHOP FASHION",
    ctaHref: ROUTES.FASHION,
    image: "/images/fashion-dresses.jpg",
    imageAlt: "Model in dusty rose satin wrap dress with structured handbag",
  },
];

export const SHOP_CATEGORIES: CategoryItem[] = [
  {
    id: "beauty-cosmetics",
    title: "Beauty & Cosmetics",
    itemCountLabel: "84 Items",
    image: "/images/hero-beauty.jpg",
    imageAlt: "Beauty and Cosmetics collection",
    href: ROUTES.COSMETICS,
  },
  {
    id: "skincare",
    title: "Skincare",
    itemCountLabel: "62 Items",
    image: "/images/skincare.jpg",
    imageAlt: "Skincare and Face Wash collection",
    href: ROUTES.SKINCARE,
  },
  {
    id: "jewellery",
    title: "Jewellery",
    itemCountLabel: "95 Items",
    image: "/images/jewellery.jpg",
    imageAlt: "Jewellery collection",
    href: ROUTES.JEWELLERY,
  },
  {
    id: "watches",
    title: "Watches",
    itemCountLabel: "38 Items",
    image: "/images/watches.jpg",
    imageAlt: "Women Watches collection",
    href: ROUTES.WATCHES,
  },
  {
    id: "fashion-dresses",
    title: "Fashion & Dresses",
    itemCountLabel: "74 Items",
    image: "/images/fashion-dresses.jpg",
    imageAlt: "Fashion and Dresses collection",
    href: ROUTES.FASHION,
  },
  {
    id: "handbags-purses",
    title: "Handbags & Purses",
    itemCountLabel: "46 Items",
    image: "/images/handbags.jpg",
    imageAlt: "Handbags and Accessories collection",
    href: ROUTES.HANDBAGS,
  },
  {
    id: "hair-care",
    title: "Hair Care",
    itemCountLabel: "29 Items",
    image: "/images/product-camellia-hair-elixir.jpg",
    imageAlt: "Botanical hair care elixirs",
    href: ROUTES.HAIR_CARE,
  },
  {
    id: "beauty-tools",
    title: "Beauty Tools",
    itemCountLabel: "24 Items",
    image: "/images/product-rose-quartz-gua-sha.jpg",
    imageAlt: "Rose quartz facial massage tools",
    href: ROUTES.BEAUTY_TOOLS,
  },
  {
    id: "lip-cheek-tints",
    title: "Lip & Cheek Tints",
    itemCountLabel: "41 Items",
    image: "/images/product-velvet-rose-lip.jpg",
    imageAlt: "Velvet lip tints and pigments",
    href: ROUTES.LIP_CHEEK_TINTS,
  },
  {
    id: "bridal-keepsakes",
    title: "Bridal Keepsakes",
    itemCountLabel: "32 Items",
    image: "/images/product-pearl-hoops.jpg",
    imageAlt: "Pearl bridal jewellery keepsakes",
    href: ROUTES.BRIDAL_KEEPSAKES,
  },
];

export const NEW_ARRIVALS_PRODUCTS: Product[] = [
  {
    id: "new-velvet-rose-lip",
    title: "Velvet Rose Lip Elixir",
    category: "COSMETICS",
    price: 1450,
    originalPrice: 1700,
    image: "/images/product-velvet-rose-lip.jpg",
    imageAlt: "Velvet Rose Lip Elixir",
    href: ROUTES.NEW_ARRIVALS,
    badge: { label: "-15%", variant: "discount" },
  },
  {
    id: "new-rosehip-serum",
    title: "Rosehip Botanical Serum",
    category: "SKINCARE",
    price: 2650,
    originalPrice: 2950,
    image: "/images/product-rosehip-serum.jpg",
    imageAlt: "Rosehip Botanical Serum",
    href: ROUTES.NEW_ARRIVALS,
    badge: { label: "NEW", variant: "new" },
  },
  {
    id: "new-pearl-hoops",
    title: "Aurelia Pearl Drop Hoops",
    category: "JEWELLERY",
    price: 3120,
    originalPrice: 3900,
    image: "/images/product-pearl-hoops.jpg",
    imageAlt: "Aurelia Pearl Drop Hoops",
    href: ROUTES.NEW_ARRIVALS,
    badge: { label: "-20%", variant: "discount" },
  },
  {
    id: "new-satin-wrap-dress",
    title: "Céleste Satin Wrap Dress",
    category: "FASHION",
    price: 6400,
    originalPrice: 7200,
    image: "/images/product-satin-wrap-dress.jpg",
    imageAlt: "Céleste Satin Wrap Dress",
    href: ROUTES.NEW_ARRIVALS,
  },
  {
    id: "new-lumiere-silk-mist",
    title: "Lumière Botanical Mist",
    category: "SKINCARE",
    price: 1950,
    originalPrice: 2300,
    image: "/images/skincare.jpg",
    imageAlt: "Lumière Botanical Mist",
    href: ROUTES.NEW_ARRIVALS,
    badge: { label: "-15%", variant: "discount" },
  },
  {
    id: "new-burgundy-shoulder-bag",
    title: "Sorbonne Silk Scarf Bag",
    category: "HANDBAGS",
    price: 4200,
    image: "/images/handbags.jpg",
    imageAlt: "Sorbonne Silk Scarf Bag",
    href: ROUTES.NEW_ARRIVALS,
    badge: { label: "NEW", variant: "new" },
  },
];

export const EDITORIAL_CAMPAIGN: EditorialCampaign = {
  eyebrow: "HAUTE BEAUTY CAMPAIGN",
  title: "BEAUTY, REDEFINED.",
  subtitle: "Discover the art of everyday elegance.",
  description:
    "Explore our curated collection of beauty essentials, skincare, and timeless accessories—crafted with luminous botanicals and velvet pigments.",
  ctaLabel: "EXPLORE THE COLLECTION",
  ctaHref: ROUTES.COSMETICS,
  image: "/images/campaign-beauty-redefined.jpg",
  imageAlt:
    "Maison Aurelia luxury lipstick, rosehip serum, and crystal perfume flacon on blush satin",
};

export const BEST_SELLER_PRODUCTS: Product[] = [
  {
    id: "best-etoile-watch",
    title: "Étoile Rose-Gold Watch",
    category: "WATCHES",
    price: 8900,
    originalPrice: 10500,
    image: "/images/product-etoile-watch.jpg",
    imageAlt: "Étoile Rose-Gold Watch",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.9, count: 142 },
  },
  {
    id: "best-margaux-tote",
    title: "Margaux Leather Mini Tote",
    category: "HANDBAGS",
    price: 5450,
    image: "/images/product-margaux-tote.jpg",
    imageAlt: "Margaux Leather Mini Tote",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.8, count: 98 },
  },
  {
    id: "best-camellia-hair-elixir",
    title: "Camellia Hair Repair Elixir",
    category: "HAIR CARE",
    price: 1890,
    originalPrice: 2200,
    image: "/images/product-camellia-hair-elixir.jpg",
    imageAlt: "Camellia Hair Repair Elixir",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.9, count: 214 },
  },
  {
    id: "best-rose-quartz-gua-sha",
    title: "Rose Quartz Gua Sha Set",
    category: "BEAUTY TOOLS",
    price: 1650,
    image: "/images/product-rose-quartz-gua-sha.jpg",
    imageAlt: "Rose Quartz Gua Sha Set",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.8, count: 76 },
  },
  {
    id: "best-solstice-pearl-set",
    title: "Solstice Pearl Chain Set",
    category: "JEWELLERY",
    price: 3650,
    originalPrice: 4100,
    image: "/images/jewellery.jpg",
    imageAlt: "Solstice Pearl Chain Set",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.9, count: 164 },
  },
  {
    id: "best-atelier-beauty-coffret",
    title: "Atelier Beauty Coffret",
    category: "COSMETICS",
    price: 3200,
    image: "/images/hero-beauty.jpg",
    imageAlt: "Atelier Beauty Coffret",
    href: ROUTES.BEST_SELLERS,
    rating: { score: 4.8, count: 118 },
  },
];

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    id: "everyday-beauty",
    title: "Everyday Beauty",
    description:
      "Weightless tints, dewy serums, and effortless daily essentials.",
    image: "/images/campaign-beauty-redefined.jpg",
    imageAlt: "Everyday Beauty Collection",
    href: ROUTES.COSMETICS,
  },
  {
    id: "elegant-jewellery",
    title: "Elegant Jewellery",
    description:
      "18k gold-vermeil chains, freshwater pearls, and heirloom rings.",
    image: "/images/jewellery.jpg",
    imageAlt: "Elegant Jewellery Collection",
    href: ROUTES.JEWELLERY,
  },
  {
    id: "timeless-watches",
    title: "Timeless Watches",
    description:
      "Slim mother-of-pearl dials paired with rose-gold and leather straps.",
    image: "/images/watches.jpg",
    imageAlt: "Timeless Watches Collection",
    href: ROUTES.WATCHES,
  },
  {
    id: "modern-fashion",
    title: "Modern Fashion",
    description:
      "Fluid satin wrap dresses and structured leather carryalls.",
    image: "/images/fashion-dresses.jpg",
    imageAlt: "Modern Fashion Collection",
    href: ROUTES.FASHION,
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "authentic-products",
    icon: "shield",
    title: "Authentic Products",
    description:
      "100% genuine beauty and fashion sourced directly from verified houses.",
  },
  {
    id: "premium-quality",
    icon: "gem",
    title: "Premium Quality",
    description:
      "Every piece is hand-inspected and presented in signature keepsake packaging.",
  },
  {
    id: "secure-payments",
    icon: "lock",
    title: "Secure Payments",
    description:
      "Encrypted checkout with bKash, Nagad, cards, and Cash on Delivery.",
  },
  {
    id: "easy-returns",
    icon: "rotate",
    title: "Easy Returns",
    description:
      "14-day hassle-free exchange or refund on unworn and sealed items.",
  },
  {
    id: "reliable-delivery",
    icon: "truck",
    title: "Reliable Delivery",
    description:
      "Express 24–48 hour delivery in Dhaka and tracked nationwide courier.",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-farhana",
    rating: 5,
    verifiedLabel: "Verified Buyer",
    quote:
      "\"The rosehip serum gave my skin a calm, luminous glow within a week, and the keepsake box felt like receiving a gift from Paris.\"",
    author: "Farhana Rahman",
    location: "Gulshan, Dhaka",
  },
  {
    id: "review-tasnim",
    rating: 5,
    verifiedLabel: "Verified Buyer",
    quote:
      "\"My Étoile rose-gold watch looks far more refined in person. Same-day bKash confirmation and next-day delivery to Chattogram.\"",
    author: "Tasnim Kabir",
    location: "Chattogram",
  },
  {
    id: "review-maliha",
    rating: 5,
    verifiedLabel: "Verified Buyer",
    quote:
      "\"Finally a women's store that curates authentic makeup alongside understated dresses and jewellery without feeling cluttered.\"",
    author: "Maliha Zaman",
    location: "Sylhet",
  },
];

export const SOCIAL_GALLERY_ITEMS: SocialGalleryItem[] = [
  {
    id: "social-1",
    image: "/images/product-satin-wrap-dress.jpg",
    imageAlt: "Maison Aurelia community look",
    href: ROUTES.NEWSLETTER,
  },
  {
    id: "social-2",
    image: "/images/product-velvet-rose-lip.jpg",
    imageAlt: "Velvet Rose Lip Elixir flatlay",
    href: ROUTES.NEW_ARRIVALS,
  },
  {
    id: "social-3",
    image: "/images/jewellery.jpg",
    imageAlt: "Champagne gold pearl jewellery",
    href: ROUTES.JEWELLERY,
  },
  {
    id: "social-4",
    image: "/images/skincare.jpg",
    imageAlt: "Morning botanical skincare ritual",
    href: ROUTES.COSMETICS,
  },
  {
    id: "social-5",
    image: "/images/product-margaux-tote.jpg",
    imageAlt: "Burgundy leather handbag styling",
    href: ROUTES.FASHION,
  },
  {
    id: "social-6",
    image: "/images/product-etoile-watch.jpg",
    imageAlt: "Rose-gold wristwatch detail",
    href: ROUTES.WATCHES,
  },
];

export const ALL_CATALOG_PRODUCTS: Product[] = [
  ...NEW_ARRIVALS_PRODUCTS,
  ...BEST_SELLER_PRODUCTS,
];
