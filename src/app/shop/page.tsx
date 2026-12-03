import type { Metadata } from "next";
import { Suspense } from "react";

import { NewsletterSection } from "@/components/home/newsletter-section";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Container } from "@/components/layout/container";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ShopCatalog } from "@/components/shop/shop-catalog";

export const metadata: Metadata = {
  title: "Shop All Curated Pieces | Maison Aurelia",
  description:
    "Explore our complete collection across cosmetics, skincare, fine jewellery, watches, silk dresses, and leather carryalls.",
};

function ShopCatalogFallback() {
  return (
    <Container className="py-12">
      <div className="h-8 w-56 animate-pulse rounded bg-[#F2E6E9]" />
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[272px_1fr]">
        <div className="hidden h-[540px] animate-pulse rounded-[4px] border border-[#E2D5D8] bg-white lg:block" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[420px] animate-pulse rounded-[4px] border border-[#E2D5D8] bg-white"
            />
          ))}
        </div>
      </div>
    </Container>
  );
}

export default function ShopPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#292426]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<ShopCatalogFallback />}>
          <ShopCatalog />
        </Suspense>
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
