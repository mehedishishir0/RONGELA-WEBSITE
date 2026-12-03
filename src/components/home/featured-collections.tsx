import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { FEATURED_COLLECTIONS } from "@/data/homepage.data";

export function FeaturedCollections() {
  return (
    <section
      id="featured-collections"
      className="border-y border-[#E2D5D8] bg-[#F9EEF1] py-16"
    >
      <Container className="flex flex-col gap-8">
        <SectionHeading
          align="center"
          eyebrow="CURATED EDITS"
          title="Featured Collections"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_COLLECTIONS.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[#E2D5D8] bg-white transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(99,45,66,0.08)]"
            >
              <div className="relative aspect-[276/207] w-full overflow-hidden bg-[#F2E6E9]">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 278px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col gap-1 p-6">
                <h3 className="font-serif text-[22px] font-semibold leading-[28px] text-[#632D42]">
                  {collection.title}
                </h3>
                <p className="text-[12px] font-normal leading-[18px] tracking-[0.1px] text-[#514347]">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
