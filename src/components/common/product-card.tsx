import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardFooter } from "@/components/ui/card";
import {
  QuickAddButton,
  WishlistToggleButton,
} from "@/components/common/product-card-actions";
import { StarRating } from "@/components/common/star-rating";
import { formatBdt } from "@/lib/format";
import type { Product } from "@/types/product.types";

export interface ProductCardProps {
  product: Product;
  wishlistPlacement?: "image" | "footer";
  actionLabel?: string;
}

export function ProductCard({
  product,
  wishlistPlacement = "image",
  actionLabel,
}: ProductCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(99,45,66,0.08)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F9EEF1]">
        <Link href={product.href} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {product.badge ? (
          <div className="absolute left-2.5 top-2.5">
            <Badge variant={product.badge.variant}>{product.badge.label}</Badge>
          </div>
        ) : null}

        {wishlistPlacement === "image" ? (
          <div className="absolute right-2.5 top-2.5">
            <WishlistToggleButton
              productId={product.id}
              productTitle={product.title}
            />
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-medium uppercase leading-[14px] tracking-[0.55px] text-[#837377]">
            {product.category}
          </span>
          {product.rating ? (
            <StarRating
              rating={product.rating.score}
              count={product.rating.count}
              mode="compact"
            />
          ) : null}
        </div>

        <h3 className="text-[14px] font-medium leading-5 text-[#292426]">
          <Link href={product.href} className="hover:text-[#632D42]">
            {product.title}
          </Link>
        </h3>

        <p className="mt-auto flex items-baseline gap-2 pt-0.5">
          <span className="text-[13px] font-medium leading-5 text-[#632D42]">
            {formatBdt(product.price)}
          </span>
          {product.originalPrice ? (
            <span className="text-[11px] font-normal leading-4 text-[#837377] line-through">
              {formatBdt(product.originalPrice)}
            </span>
          ) : null}
        </p>
      </div>

      <CardFooter className="gap-2 px-3.5 pb-3.5">
        <QuickAddButton product={product} label={actionLabel} />
        {wishlistPlacement === "footer" ? (
          <WishlistToggleButton
            productId={product.id}
            productTitle={product.title}
            variant="outline"
          />
        ) : null}
      </CardFooter>
    </Card>
  );
}
