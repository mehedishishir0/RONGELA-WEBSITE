"use client";

import { useCallback, useState } from "react";

export function useCarousel(totalSlides: number, initialIndex = 0) {
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);

  const goTo = useCallback(
    (index: number) => {
      if (totalSlides <= 0) return;
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  return { activeIndex, goTo, goNext, goPrev };
}
