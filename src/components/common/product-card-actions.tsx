"use client";

import { Heart, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useStoreState } from "@/hooks/use-store-state";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product.types";

export interface WishlistToggleButtonProps {
  productId: string;
  productTitle: string;
  variant?: "floating" | "outline";
}

export function WishlistToggleButton({
  productId,
  productTitle,
  variant = "floating",
}: WishlistToggleButtonProps) {
  const { isWishlisted, toggleWishlist } = useStoreState();
  const active = isWishlisted(productId);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(productId)}
      aria-label={
        active
          ? `Remove ${productTitle} from wishlist`
          : `Add ${productTitle} to wishlist`
      }
      aria-pressed={active}
      className={cn(
        "flex cursor-pointer items-center justify-center border border-[#E2D5D8] text-[#632D42] transition-colors",
        variant === "floating"
          ? "h-8 w-8 rounded-full bg-[#FFFDF9]/90 shadow-xs hover:bg-white"
          : "h-[34px] w-[36px] shrink-0 rounded-[4px] bg-white hover:border-[#632D42] hover:bg-[#F9EEF1]"
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-colors",
          active ? "fill-[#632D42] text-[#632D42]" : "text-[#632D42]"
        )}
      />
    </button>
  );
}

export interface QuickAddButtonProps {
  product: Product;
  label?: string;
}

export function QuickAddButton({
  product,
  label = "QUICK ADD",
}: QuickAddButtonProps) {
  const { addToBag } = useStoreState();

  return (
    <Button
      type="button"
      variant="quickAdd"
      size="quickAdd"
      onClick={() => addToBag(product)}
    >
      <ShoppingBag className="h-3.5 w-3.5" />
      <span>{label}</span>
    </Button>
  );
}
