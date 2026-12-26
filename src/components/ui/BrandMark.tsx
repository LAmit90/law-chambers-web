import { FIRM_CONFIG } from "@/config/firm";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandMark({ variant = "dark", className = "" }: BrandMarkProps) {
  const isLight = variant === "light";
  return (
    <span
      className={`inline-flex items-center justify-center w-10 h-10 border shrink-0 transition-colors ${
        isLight
          ? "border-[#C5A46D]/70 text-[#C5A46D]"
          : "border-[#101D35]/80 text-[#101D35]"
      } ${className}`}
      aria-hidden="true"
    >
      <span className="font-serif text-base font-semibold tracking-wider leading-none">
        {FIRM_CONFIG.monogram}
      </span>
    </span>
  );
}
