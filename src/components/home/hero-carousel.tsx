"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { OrganicCurvesBackdrop } from "@/components/common/organic-curves-backdrop";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { HERO_SLIDES } from "@/data/homepage.data";
import { useCarousel } from "@/hooks/use-carousel";
import { cn } from "@/lib/cn";

export function HeroCarousel() {
  const { activeIndex, goTo, goNext, goPrev } = useCarousel(HERO_SLIDES.length);
  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Campaigns"
      className="bg-aurelia-hero relative overflow-hidden border-b border-[#E2D5D8]"
    >
      <OrganicCurvesBackdrop variant="hero" />

      <Container className="relative py-10 sm:py-11 lg:py-[44px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <span className="inline-block border-b border-[#D6B77A] pb-1 text-[12px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A]">
              {activeSlide.eyebrow}
            </span>

            <h1 className="font-serif text-[42px] font-semibold leading-[1.1] tracking-[-0.5px] text-[#632D42] sm:text-[56px] sm:leading-[62px]">
              {activeSlide.title}
            </h1>

            <p className="max-w-[360px] text-[16px] font-normal leading-[26px] text-[#514347]">
              {activeSlide.description}
            </p>

            <div className="pt-1">
              <Button asChild size="lg">
                <Link href={activeSlide.ctaHref}>{activeSlide.ctaLabel}</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[671/422] w-full overflow-hidden rounded-[6px] border border-[#FFFDF9] bg-[#F9EEF1] shadow-[0_12px_36px_rgba(99,45,66,0.08)]">
              <Image
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 lg:absolute lg:bottom-4 lg:left-10 lg:mt-0 xl:left-12">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2D5D8] bg-[#FFFDF9] text-[#292426] transition-colors hover:border-[#632D42] hover:text-[#632D42]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            role="tablist"
            aria-label="Slide pagination"
            className="flex items-center gap-2 px-2"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  onClick={() => goTo(index)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-200",
                    isSelected
                      ? "w-6 bg-[#632D42]"
                      : "w-2 bg-[#E2D5D8] hover:bg-[#C98291]"
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2D5D8] bg-[#FFFDF9] text-[#292426] transition-colors hover:border-[#632D42] hover:text-[#632D42]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </section>
  );
}
