"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { useStoreState } from "@/hooks/use-store-state";
import { formatBdt } from "@/lib/format";

const FREE_DELIVERY_THRESHOLD = 3500;

export function BagDrawer() {
  const {
    cartItems,
    bagCount,
    isBagOpen,
    setIsBagOpen,
    updateQuantity,
    removeFromBag,
  } = useStoreState();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotal
  );

  return (
    <Sheet open={isBagOpen} onOpenChange={setIsBagOpen}>
      <SheetContent side="right" className="flex flex-col justify-between p-0">
        <div className="border-b border-[#E2D5D8] px-6 py-5">
          <SheetTitle>Your Bag ({bagCount})</SheetTitle>
          <p className="mt-1 text-[12px] text-[#514347]">
            {remainingForFreeDelivery === 0
              ? "Complimentary delivery across Bangladesh unlocked."
              : `Add ${formatBdt(remainingForFreeDelivery)} more for complimentary delivery.`}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <ShoppingBag className="h-8 w-8 text-[#894C5A]" />
              <p className="font-serif text-xl text-[#632D42]">
                Your bag is currently empty
              </p>
              <p className="text-[13px] text-[#514347]">
                Explore our signature beauty and atelier pieces to begin.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2D5D8]">
              {cartItems.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.5px] text-[#837377]">
                          {product.category}
                        </p>
                        <Link
                          href={product.href}
                          onClick={() => setIsBagOpen(false)}
                          className="text-[14px] font-medium text-[#292426] hover:text-[#632D42]"
                        >
                          {product.title}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(product.id)}
                        aria-label={`Remove ${product.title}`}
                        className="cursor-pointer p-1 text-[#837377] transition-colors hover:text-[#632D42]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-[4px] border border-[#E2D5D8] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Decrease ${product.title} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#514347] hover:text-[#632D42]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-6 text-center text-[12px] font-medium text-[#292426]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.title} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#514347] hover:text-[#632D42]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-[14px] font-medium text-[#632D42]">
                        {formatBdt(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#E2D5D8] bg-[#FFFDF9] p-6">
          <div className="mb-4 flex items-center justify-between text-[14px]">
            <span className="text-[#514347]">Subtotal</span>
            <span className="text-[16px] font-semibold text-[#632D42]">
              {formatBdt(subtotal)}
            </span>
          </div>
          <Button
            type="button"
            className="w-full"
            disabled={cartItems.length === 0}
            onClick={() => setIsBagOpen(false)}
          >
            PROCEED TO CHECKOUT
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
