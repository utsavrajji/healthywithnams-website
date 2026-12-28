"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/brand";

interface BookConsultationButtonProps {
  label?: string;
  customMessage?: string;
  variant?: "primary" | "lime" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
  shakeLoop?: boolean;
}

export function BookConsultationButton({
  label = "Book Consultation",
  customMessage,
  variant = "primary",
  size = "md",
  className = "",
  showIcon = true,
  shakeLoop = false,
}: BookConsultationButtonProps) {
  const variantClasses: Record<
    NonNullable<BookConsultationButtonProps["variant"]>,
    string
  > = {
    primary:
      "bg-[#0B3D2E] text-white hover:bg-[#073B2C] border border-[#0B3D2E] shadow-sm",
    lime: "bg-[#8CF665] text-[#073B2C] hover:bg-[#7CE954] border border-[#8CF665] shadow-sm",
    outline:
      "bg-transparent text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white border border-[#0B3D2E]/30",
    subtle:
      "bg-[#F8F7F1] text-[#0B3D2E] hover:bg-[#8CF665]/30 border border-[#0B3D2E]/15",
  };

  const sizeClasses: Record<
    NonNullable<BookConsultationButtonProps["size"]>,
    string
  > = {
    sm: "min-h-[40px] px-4 py-2 text-sm",
    md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-[15px]",
    lg: "min-h-[48px] px-6 sm:px-7 py-3.5 text-sm sm:text-base",
  };

  return (
    <a
      href={getWhatsAppUrl(customMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group hwn-btn-interactive ${
        shakeLoop ? "hwn-btn-shake" : ""
      } inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] focus-visible:ring-offset-2 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {showIcon ? (
        <MessageCircle
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        />
      ) : null}
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
