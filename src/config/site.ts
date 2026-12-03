import { ROUTES } from "@/constants/routes";

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isActive?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: "MAISON AURELIA",
  title: "Maison Aurelia | Luxury Beauty, Jewellery, Timepieces & Fashion",
  description:
    "An international women's beauty, jewellery, timepiece, and fashion destination curated for effortless everyday elegance.",
  announcementLeft: "COMPLIMENTARY DELIVERY ACROSS BANGLADESH OVER ৳3,500",
  announcementRight: "AUTUMN ATELIER BEAUTY EDIT NOW LIVE",
  address: "Road 71, Gulshan 2, Dhaka 1212",
  phone: "+880 1711-004829",
  instagramHandle: "@MAISONAURELIA.ATELIER",
  copyright: "© 2026 Maison Aurelia. All rights reserved.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: ROUTES.HOME, isActive: true },
  { label: "Shop", href: ROUTES.SHOP, hasDropdown: true },
  { label: "Cosmetics", href: ROUTES.COSMETICS },
  { label: "Jewellery", href: ROUTES.JEWELLERY },
  { label: "Watches", href: ROUTES.WATCHES },
  { label: "Fashion", href: ROUTES.FASHION },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Contact", href: ROUTES.CONTACT },
];

export const SHOP_DROPDOWN_ITEMS: NavItem[] = [
  { label: "Shop All Pieces", href: ROUTES.SHOP },
  { label: "Cosmetics & Makeup", href: ROUTES.COSMETICS },
  { label: "Skincare & Botanicals", href: ROUTES.SKINCARE },
  { label: "Fine Jewellery", href: ROUTES.JEWELLERY },
  { label: "Women's Watches", href: ROUTES.WATCHES },
  { label: "Dresses & Fashion", href: ROUTES.FASHION },
  { label: "Handbags & Purses", href: ROUTES.HANDBAGS },
];

export const FOOTER_SHOP_LINKS: FooterLink[] = [
  { label: "Cosmetics & Skincare", href: ROUTES.COSMETICS },
  { label: "Fine Jewellery", href: ROUTES.JEWELLERY },
  { label: "Women's Watches", href: ROUTES.WATCHES },
  { label: "Dresses & Handbags", href: ROUTES.FASHION },
];

export const FOOTER_CUSTOMER_LINKS: FooterLink[] = [
  { label: "Contact Atelier Support", href: ROUTES.CONTACT },
  { label: "Track Your Order", href: ROUTES.LOGIN },
  { label: "Frequently Asked Questions", href: ROUTES.FAQ },
];

export const FOOTER_POLICY_LINKS: FooterLink[] = [
  { label: "Shipping & Delivery Policy", href: ROUTES.ABOUT },
  { label: "Return & Refund Policy", href: ROUTES.ABOUT },
  { label: "Privacy Policy", href: ROUTES.ABOUT },
  { label: "Terms & Conditions", href: ROUTES.ABOUT },
];

export const PAYMENT_METHODS: string[] = [
  "bKash",
  "Nagad",
  "Visa",
  "Mastercard",
  "Cash on Delivery",
];
