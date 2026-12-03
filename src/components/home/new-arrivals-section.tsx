import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/common/product-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { ROUTES } from "@/constants/routes";
import { NEW_ARRIVALS_PRODUCTS } from "@/data/homepage.data";

export function NewArrivalsSection() {
  return (
    <section id="new-arrivals" className="py-16">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="JUST LANDED"
          title="New Arrivals"
          rightSlot={
            <Link
              href={ROUTES.SHOP}
              className="inline-flex items-center gap-1 text-[13px] font-semibold uppercase leading-[18px] tracking-[0.65px] text-[#632D42] transition-colors hover:text-[#894C5A]"
            >
              <span>VIEW ALL PIECES</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {NEW_ARRIVALS_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
