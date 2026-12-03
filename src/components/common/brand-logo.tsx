import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  tone?: "burgundy" | "gold";
  className?: string;
}

export function BrandLogo({ tone = "burgundy", className }: BrandLogoProps) {
  return (
    <Link
      href={ROUTES.HOME}
      className={cn(
        "inline-block font-serif text-[20px] font-semibold leading-[28px] tracking-[2.2px] whitespace-nowrap sm:text-[22px]",
        tone === "burgundy" ? "text-[#632D42]" : "text-[#D6B77A]",
        className
      )}
    >
      {SITE_CONFIG.brandName}
    </Link>
  );
}
