import Link from "next/link";
import { Bookmark, Globe } from "lucide-react";

import { InstagramIcon } from "@/components/common/social-icons";
import { BrandLogo } from "@/components/common/brand-logo";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import {
  FOOTER_CUSTOMER_LINKS,
  FOOTER_POLICY_LINKS,
  FOOTER_SHOP_LINKS,
  PAYMENT_METHODS,
  SITE_CONFIG,
} from "@/config/site";
import { ROUTES } from "@/constants/routes";

export function Footer() {
  return (
    <footer className="border-t border-[#E2D5D8] bg-[#292426] text-[#FFFDF9]">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#837377]/40 pb-8 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col gap-4 md:col-span-4">
            <BrandLogo tone="gold" />
            <p className="max-w-[373px] text-[14px] leading-[22px] text-[#FFFDF9]/90">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <Link
                href={ROUTES.NEWSLETTER}
                aria-label="Maison Aurelia Instagram"
                className="text-[#FFFDF9] transition-colors hover:text-[#D6B77A]"
              >
                <InstagramIcon className="h-5 w-5" />
              </Link>
              <Link
                href={ROUTES.NEWSLETTER}
                aria-label="Maison Aurelia Facebook"
                className="text-[#FFFDF9] transition-colors hover:text-[#D6B77A]"
              >
                <Globe className="h-5 w-5 stroke-[1.6]" />
              </Link>
              <Link
                href={ROUTES.NEWSLETTER}
                aria-label="Maison Aurelia Lookbook"
                className="text-[#FFFDF9] transition-colors hover:text-[#D6B77A]"
              >
                <Bookmark className="h-5 w-5 stroke-[1.6]" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <h3 className="mb-1 text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#D6B77A]">
              SHOP
            </h3>
            {FOOTER_SHOP_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[12px] leading-[18px] tracking-[0.1px] text-[#FFFDF9]/90 transition-colors hover:text-[#D6B77A]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <h3 className="mb-1 text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#D6B77A]">
              CUSTOMER CARE
            </h3>
            {FOOTER_CUSTOMER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[12px] leading-[18px] tracking-[0.1px] text-[#FFFDF9]/90 transition-colors hover:text-[#D6B77A]"
              >
                {link.label}
              </Link>
            ))}
            <p className="pt-1 text-[12px] leading-[18px] tracking-[0.1px] text-[#FFFDF9]/90">
              {SITE_CONFIG.address}
            </p>
            <p className="font-mono text-[12px] font-medium leading-4 tracking-[0.2px] text-[#FFFDF9]">
              {SITE_CONFIG.phone}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <h3 className="mb-1 text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#D6B77A]">
              POLICIES
            </h3>
            {FOOTER_POLICY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[12px] leading-[18px] tracking-[0.1px] text-[#FFFDF9]/90 transition-colors hover:text-[#D6B77A]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] leading-[18px] tracking-[0.1px] text-[#FFFDF9]/90">
            {SITE_CONFIG.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {PAYMENT_METHODS.map((method) => (
              <Badge key={method} variant="payment">
                {method}
              </Badge>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
