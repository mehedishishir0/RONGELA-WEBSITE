import { cn } from "@/lib/cn";

export interface OrganicCurvesBackdropProps {
  variant?: "hero" | "editorial" | "newsletter";
  className?: string;
}

export function OrganicCurvesBackdrop({
  variant = "hero",
  className,
}: OrganicCurvesBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className={cn(
          "absolute rounded-full bg-[#FFFDF9]/70",
          variant === "hero"
            ? "-top-24 right-[-80px] h-96 w-96"
            : "-top-24 left-[45%] h-96 w-96 opacity-65"
        )}
      />
      <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#C98291]/10" />

      {variant !== "editorial" ? (
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 1280 510"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-71.1111 372.692C248.889 235.385 551.111 431.538 906.667 284.423C1102.22 205.962 1226.67 255 1351.11 176.538"
            stroke="#FFFDF9"
            strokeWidth="1.87"
          />
          <path
            d="M-35.5556 411.923C302.222 284.423 622.222 460.962 960 323.654C1137.78 250.096 1244.44 289.327 1351.11 230.481"
            stroke="#D6B77A"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
        </svg>
      ) : null}
    </div>
  );
}
