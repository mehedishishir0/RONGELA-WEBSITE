import * as React from "react";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] font-sans text-[13px] font-semibold tracking-[0.65px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632D42]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#632D42] text-white hover:bg-[#4F2334]",
        outline:
          "border border-[#E2D5D8] bg-[#FFFDF9] text-[#292426] hover:bg-[#F9EEF1]",
        ghost:
          "text-[#292426] hover:bg-[#F9EEF1] hover:text-[#632D42]",
        quickAdd:
          "w-full rounded-[4px] border border-[#E2D5D8] bg-[#F9EEF1] text-[11px] font-medium tracking-[0.6px] text-[#292426] hover:bg-[#632D42] hover:text-white hover:border-[#632D42]",
      },
      size: {
        default: "h-11 px-7 py-3",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8",
        icon: "h-10 w-10 rounded-full",
        quickAdd: "h-[34px] px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
