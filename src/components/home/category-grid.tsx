"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { SHOP_CATEGORIES } from "@/data/homepage.data";
import { cn } from "@/lib/cn";

export function CategoryGrid() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  function scrollByDirection(direction: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="categories"
      className="border-b border-[#E2D5D8] bg-[#F9EEF1] py-10 sm:py-12 lg:py-14"
    >
      <Container className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
        <SectionHeading
          eyebrow="CURATED DEPARTMENTS"
          title="Shop by Category"
          // description="Explore signature worlds crafted to transition effortlessly from morning rituals to evening occasions."
          rightSlot={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByDirection("prev")}
                disabled={!canScrollPrev}
                aria-label="Previous categories"
                className={cn(
                  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2D5D8] bg-[#FFFDF9] text-[#292426] transition-colors",
                  canScrollPrev
                    ? "hover:border-[#632D42] hover:text-[#632D42]"
                    : "cursor-not-allowed opacity-45"
                )}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection("next")}
                disabled={!canScrollNext}
                aria-label="Next categories"
                className={cn(
                  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2D5D8] bg-[#FFFDF9] text-[#292426] transition-colors",
                  canScrollNext
                    ? "hover:border-[#632D42] hover:text-[#632D42]"
                    : "cursor-not-allowed opacity-45"
                )}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Category slider"
          className="no-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth pb-2 pt-1 sm:gap-3.5 md:gap-4 lg:gap-5"
        >
          {SHOP_CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex w-[calc((100%-20px)/3)] shrink-0 snap-start flex-col rounded-t-[64px] rounded-b-[4px] border border-[#E2D5D8] bg-white p-1.5 shadow-[0_4px_16px_rgba(99,45,66,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B77A] hover:shadow-[0_14px_28px_rgba(99,45,66,0.10)] sm:w-[172px] sm:rounded-t-[88px] sm:p-2 md:w-[205px] md:rounded-t-[102px] lg:w-[236px] lg:rounded-t-[115px] lg:rounded-b-[6px] lg:p-2.5"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-t-[58px] rounded-b-[2px] bg-[#F2E6E9] sm:rounded-t-[80px] md:rounded-t-[94px] lg:rounded-t-[105px] lg:rounded-b-[3px]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 639px) 33vw, (max-width: 1023px) 205px, 240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-[58px] rounded-b-[2px] bg-gradient-to-t from-[#292426]/35 via-transparent to-transparent ring-1 ring-inset ring-[#D6B77A]/35 sm:rounded-t-[80px] md:rounded-t-[94px] lg:rounded-t-[105px] lg:rounded-b-[3px]"
                />
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border border-[#FFFDF9]/50 bg-[#FFFDF9]/90 px-1.5 py-0.5 font-mono text-[8px] font-medium tracking-[0.6px] text-[#632D42] backdrop-blur-xs sm:bottom-2 sm:px-2 sm:text-[9px] lg:bottom-2.5 lg:px-2.5 lg:text-[10px] lg:tracking-[0.8px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col items-center justify-between gap-1 px-1 pb-1 pt-2 text-center sm:px-2 sm:pb-1.5 sm:pt-3">
                <h3 className="font-serif text-[12px] font-semibold leading-[15px] text-[#632D42] transition-colors group-hover:text-[#38091E] sm:text-[15px] sm:leading-5 md:text-[17px] md:leading-[22px] lg:text-[18px] lg:leading-6">
                  {category.title}
                </h3>
                <div className="flex flex-col items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="my-0.5 h-px w-4 bg-[#D6B77A] transition-all duration-300 group-hover:w-7 sm:w-5 sm:group-hover:w-8 lg:w-6 lg:group-hover:w-10"
                  />
                  <span className="inline-flex items-center gap-0.5 text-[9px] font-medium uppercase leading-3 tracking-[0.3px] text-[#514347] sm:gap-1 sm:text-[10px] sm:leading-3.5 sm:tracking-[0.5px] lg:text-[11px] lg:leading-4 lg:tracking-[0.65px]">
                    <span>{category.itemCountLabel}</span>
                    <ArrowRight className="hidden h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#632D42] sm:inline-block" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* <div className="flex items-center justify-between gap-4">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#E2D5D8]">
            <div
              className="h-full rounded-full bg-[#632D42] transition-all duration-200"
              style={{ width: `${Math.max(18, Math.round(scrollProgress * 100))}%` }}
            />
          </div>
          <span className="font-mono text-[11px] font-medium tracking-[0.5px] text-[#894C5A]">
            {SHOP_CATEGORIES.length} DEPARTMENTS
          </span>
        </div> */}
      </Container>
    </section>
  );
}
