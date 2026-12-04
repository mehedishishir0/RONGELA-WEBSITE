import Image from "next/image";
import Link from "next/link";

import { OrganicCurvesBackdrop } from "@/components/common/organic-curves-backdrop";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { EDITORIAL_CAMPAIGN } from "@/data/homepage.data";

export function EditorialCampaign() {
  return (
    <section className="bg-aurelia-editorial relative hidden overflow-hidden border-y border-[#E2D5D8] py-10 md:block lg:py-14">
      <OrganicCurvesBackdrop variant="editorial" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-3.5 lg:col-span-6">
            <span className="inline-block border-b border-[#D6B77A] pb-1 text-[11px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A] sm:text-[12px]">
              {EDITORIAL_CAMPAIGN.eyebrow}
            </span>

            <h2 className="font-serif text-[34px] font-semibold leading-[1.1] tracking-[-0.4px] text-[#632D42] sm:text-[42px] lg:text-[46px]">
              {EDITORIAL_CAMPAIGN.title}
            </h2>

            <p className="font-serif text-[19px] font-semibold italic leading-7 text-[#894C5A] sm:text-[20px]">
              {EDITORIAL_CAMPAIGN.subtitle}
            </p>

            <p className="max-w-[500px] text-[15px] font-normal leading-6 text-[#514347]">
              {EDITORIAL_CAMPAIGN.description}
            </p>

            <div className="pt-1">
              <Button asChild>
                <Link href={EDITORIAL_CAMPAIGN.ctaHref}>
                  {EDITORIAL_CAMPAIGN.ctaLabel}
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto h-[260px] w-full max-w-[580px] overflow-hidden rounded-[6px] border border-[#FFFDF9] bg-[#F9EEF1] shadow-[0_12px_36px_rgba(99,45,66,0.08)] sm:h-[310px] lg:ml-auto lg:mr-0 lg:h-[340px]">
              <Image
                src={EDITORIAL_CAMPAIGN.image}
                alt={EDITORIAL_CAMPAIGN.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
