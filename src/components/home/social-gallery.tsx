import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { SITE_CONFIG } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { SOCIAL_GALLERY_ITEMS } from "@/data/homepage.data";

export function SocialGallery() {
  return (
    <section id="social-gallery" className="pb-16">
      <Container className="flex flex-col gap-6">
        <SectionHeading
          size="md"
          eyebrow={SITE_CONFIG.instagramHandle}
          title="In Your Everyday Rituals"
          rightSlot={
            <Link
              href={ROUTES.NEWSLETTER}
              className="inline-flex items-center gap-1 text-[12px] font-medium uppercase leading-4 tracking-[0.6px] text-[#632D42] transition-colors hover:text-[#894C5A]"
            >
              <span>FOLLOW ON INSTAGRAM</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SOCIAL_GALLERY_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-square overflow-hidden rounded-[2px] border border-[#E2D5D8] bg-[#F2E6E9]"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 184px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
