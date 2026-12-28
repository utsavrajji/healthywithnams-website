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
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] rounded-lg ${className}`}
    >
      <span
        className={`relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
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
          className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
          priority
        />
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-sans text-base sm:text-lg font-extrabold tracking-tight">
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
            className={`mt-1 text-[10px] font-medium tracking-[0.16em] uppercase ${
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
