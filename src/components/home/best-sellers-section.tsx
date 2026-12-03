import { ProductCard } from "@/components/common/product-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { BEST_SELLER_PRODUCTS } from "@/data/homepage.data";

export function BestSellersSection() {
  return (
    <section id="best-sellers" className="py-16">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="MOST LOVED"
          title="Best Sellers"
          description="Signature icons rated 4.8+ by our community across Bangladesh."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BEST_SELLER_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
