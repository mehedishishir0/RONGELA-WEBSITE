import Image from "next/image";
import Link from "next/link";

import { SITE_CONFIG } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  tone?: "burgundy" | "gold";
  className?: string;
  onClick?: () => void;
}

export function BrandLogo({
  tone = "burgundy",
  className,
  onClick,
}: BrandLogoProps) {
  return (
    <Link
      href={ROUTES.HOME}
      onClick={onClick}
      className={cn(
        "relative block h-10 w-auto aspect-[756/299] shrink-0 self-start justify-self-start overflow-hidden sm:h-11",
        className
      )}
    >
      <Image
        src="/logo.png"
        alt={SITE_CONFIG.brandName}
        width={2000}
        height={2000}
        preload
        sizes="(min-width: 640px) 640px, 500px"
        className={cn(
          "pointer-events-none absolute left-[-86.38%] top-[-254.85%] h-[668.9%] w-[264.55%] max-w-none",
          tone === "gold" && "brightness-0 invert opacity-95"
        )}
      />
    </Link>
  );
}
