export type ProductBadgeVariant = "discount" | "new";

export type ShopDepartment =
  | "cosmetics"
  | "skincare"
  | "jewellery"
  | "watches"
  | "fashion"
  | "handbags";

export type ShopBrand =
  | "Maison Aurelia Atelier"
  | "Lumière Botanics"
  | "Étoile Horology";

export type ShopTone =
  | "burgundy"
  | "rose"
  | "gold"
  | "ivory"
  | "charcoal";

export interface ProductBadge {
  label: string;
  variant: ProductBadgeVariant;
}

export interface ProductRating {
  score: number;
  count: number;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt: string;
  href: string;
  badge?: ProductBadge;
  rating?: ProductRating;
  department?: ShopDepartment;
  brand?: ShopBrand;
  tone?: ShopTone;
  inStock?: boolean;
  isFeatured?: boolean;
}
