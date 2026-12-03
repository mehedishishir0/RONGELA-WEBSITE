import * as React from "react";

import { cn } from "@/lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-[4px] border border-[#E2D5D8] bg-white px-4 text-[14px] text-[#292426] placeholder:text-[#837377] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632D42]/30 focus-visible:border-[#632D42] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
