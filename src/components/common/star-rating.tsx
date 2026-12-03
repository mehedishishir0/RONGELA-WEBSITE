import { Star } from "lucide-react";

import { cn } from "@/lib/cn";

export interface StarRatingProps {
  rating?: number;
  count?: number;
  mode?: "compact" | "five-stars";
  className?: string;
}

export function StarRating({
  rating = 5,
  count,
  mode = "compact",
  className,
}: StarRatingProps) {
  if (mode === "five-stars") {
    return (
      <div
        className={cn("flex items-center gap-1", className)}
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className="h-3.5 w-3.5 fill-[#D6B77A] text-[#D6B77A]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-1 text-[12px]", className)}>
      <Star className="h-3.5 w-3.5 fill-[#D6B77A] text-[#D6B77A]" />
      <span className="font-normal text-[#292426]">{rating.toFixed(1)}</span>
      {count !== undefined ? (
        <span className="text-[#837377]">({count})</span>
      ) : null}
    </div>
  );
}
