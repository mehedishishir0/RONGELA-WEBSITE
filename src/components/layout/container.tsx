import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-12",
        className
      )}
    >
      {children}
    </div>
  );
}
