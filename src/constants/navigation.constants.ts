export interface NavLinkItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isActive?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
  address?: string;
  phone?: string;
}

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", isActive: true },
  { label: "Shop", href: "#new-arrivals", hasDropdown: true },
  { label: "Cosmetics", href: "#categories" },
  { label: "Jewellery", href: "#categories" },
  { label: "Watches", href: "#best-sellers" },
  { label: "Fashion", href: "#collections" },
  { label: "About", href: "#why-shop" },
];

export const SHOP_DROPDOWN_ITEMS: NavLinkItem[] = [
  { label: "Beauty & Cosmetics", href: "#categories" },
  { label: "Skincare", href: "#categories" },
  { label: "Fine Jewellery", href: "#collections" },
  { label: "Women's Watches", href: "#best-sellers" },
  { label: "Fashion & Dresses", href: "#collections" },
  { label: "Handbags & Purses", href: "#categories" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "SHOP",
    links: [
      { label: "Cosmetics & Skincare", href: "#categories" },
      { label: "Fine Jewellery", href: "#categories" },
      { label: "Women's Watches", href: "#best-sellers" },
      { label: "Dresses & Handbags", href: "#collections" },
    ],
  },
  {
    heading: "CUSTOMER CARE",
    links: [
      { label: "Contact Atelier Support", href: "#newsletter" },
      { label: "Track Your Order", href: "#why-shop" },
      { label: "Frequently Asked Questions", href: "#why-shop" },
    ],
    address: "Road 71, Gulshan 2, Dhaka 1212",
    phone: "+880 1711-004829",
  },
  {
    heading: "POLICIES",
    links: [
      { label: "Shipping & Delivery Policy", href: "#why-shop" },
      { label: "Return & Refund Policy", href: "#why-shop" },
      { label: "Privacy Policy", href: "#newsletter" },
      { label: "Terms & Conditions", href: "#newsletter" },
    ],
  },
];

export const PAYMENT_METHODS: string[] = [
  "bKash",
  "Nagad",
  "Visa",
  "Mastercard",
  "Cash on Delivery",
];
