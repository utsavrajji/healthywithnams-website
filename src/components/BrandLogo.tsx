import Image from "next/image";
import Link from "next/link";
import { BRAND, IMAGES } from "@/lib/brand";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <Link
      href="/"
      aria-label={`${BRAND.name} — Home`}
      className={`group inline-flex min-w-0 items-center gap-2.5 sm:gap-3 rounded-lg transition-transform duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] ${className}`}
    >
      <span
        className={`relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          isLightText
            ? "bg-white/95 shadow-sm ring-1 ring-white/20"
            : "bg-white shadow-sm ring-1 ring-[#0B3D2E]/10"
        }`}
      >
        <Image
          src={IMAGES.emblem}
          alt={`${BRAND.name} emblem`}
          width={40}
          height={40}
          className="h-7 w-7 sm:h-9 sm:w-9 object-contain"
          priority
        />
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate font-sans text-[15px] sm:text-lg font-extrabold tracking-tight">
          <span className={isLightText ? "text-white" : "text-[#0B3D2E]"}>
            HEALTHY
          </span>
          <span className={isLightText ? "text-[#8CF665]" : "text-[#3B8722]"}>
            WITH
          </span>
          <span className={isLightText ? "text-white" : "text-[#0B3D2E]"}>
            NAMS
          </span>
        </span>
        {showTagline ? (
          <span
            className={`mt-0.5 sm:mt-1 truncate text-[9px] sm:text-[10px] font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase ${
              isLightText ? "text-[#F8F7F1]/75" : "text-[#17251E]/65"
            }`}
          >
            Personal Wellness Coach
          </span>
        ) : null}
      </span>
    </Link>
  );
}
