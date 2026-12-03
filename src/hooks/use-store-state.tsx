"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/types/product.types";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreContextValue {
  cartItems: CartItem[];
  wishlistIds: string[];
  bagCount: number;
  wishlistCount: number;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  addToBag: (product: Product) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeFromBag: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const INITIAL_CART_ITEMS: CartItem[] = [
  {
    product: {
      id: "new-velvet-rose-lip",
      title: "Velvet Rose Lip Elixir",
      category: "COSMETICS",
      price: 1450,
      originalPrice: 1700,
      image: "/images/product-velvet-rose-lip.jpg",
      imageAlt: "Velvet Rose Lip Elixir",
      href: "#new-arrivals",
    },
    quantity: 1,
  },
  {
    product: {
      id: "new-rosehip-serum",
      title: "Rosehip Botanical Serum",
      category: "SKINCARE",
      price: 2650,
      originalPrice: 2950,
      image: "/images/product-rosehip-serum.jpg",
      imageAlt: "Rosehip Botanical Serum",
      href: "#new-arrivals",
    },
    quantity: 1,
  },
  {
    product: {
      id: "best-etoile-watch",
      title: "Étoile Rose-Gold Watch",
      category: "WATCHES",
      price: 8900,
      originalPrice: 10500,
      image: "/images/product-etoile-watch.jpg",
      imageAlt: "Étoile Rose-Gold Watch",
      href: "#best-sellers",
    },
    quantity: 1,
  },
];

const INITIAL_WISHLIST_IDS = ["new-velvet-rose-lip", "best-etoile-watch"];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [wishlistIds, setWishlistIds] =
    useState<string[]>(INITIAL_WISHLIST_IDS);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const addToBag = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsBagOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const bagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cartItems,
      wishlistIds,
      bagCount,
      wishlistCount: wishlistIds.length,
      isBagOpen,
      setIsBagOpen,
      addToBag,
      updateQuantity,
      removeFromBag,
      toggleWishlist,
      isWishlisted,
    }),
    [
      cartItems,
      wishlistIds,
      bagCount,
      isBagOpen,
      addToBag,
      updateQuantity,
      removeFromBag,
      toggleWishlist,
      isWishlisted,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStoreState(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStoreState must be used within a StoreProvider");
  }
  return ctx;
}
