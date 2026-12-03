import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-[2px] px-2.5 py-1 text-[11px] font-medium leading-[14px] tracking-[0.55px]",
  {
    variants: {
      variant: {
        discount: "bg-[#632D42] text-white",
        new: "bg-[#FFFDF9] text-[#38091E] border border-[#E2D5D8]/80",
        count:
          "h-4 min-w-4 rounded-full bg-[#632D42] px-1 text-[10px] font-medium leading-none text-white",
        payment:
          "rounded-[2px] border border-[#837377]/50 bg-transparent px-2.5 py-1 text-[11px] font-medium tracking-[0.5px] text-[#FFFDF9]",
      },
    },
    defaultVariants: {
      variant: "discount",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}

export { badgeVariants };
