import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
  align?: "left" | "center";
  size?: "md" | "lg";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  rightSlot,
  align = "left",
  size = "lg",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-medium uppercase leading-4 tracking-[1.2px] text-[#894C5A] sm:text-[12px]">
          {eyebrow}
        </span>
        <h2
          className={cn(
            "font-serif font-semibold text-[#632D42]",
            size === "lg"
              ? "text-[30px] leading-[36px] tracking-[-0.25px] sm:text-[36px] sm:leading-[42px]"
              : "text-[26px] leading-[32px] tracking-[-0.15px] sm:text-[28px] sm:leading-[34px]"
          )}
        >
          {title}
        </h2>
      </div>

      {description ? (
        <p className="max-w-[448px] text-[14px] leading-[22px] text-[#514347]">
          {description}
        </p>
      ) : null}

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
