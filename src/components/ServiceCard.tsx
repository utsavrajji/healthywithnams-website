import Link from "next/link";
import { Dumbbell, Scale, Sparkles, TrendingUp, ArrowRight } from "lucide-react";
import type { WellnessServiceItem } from "@/lib/brand";
import { BookConsultationButton } from "./BookConsultationButton";

const ICON_MAP = {
  scale: Scale,
  "trending-up": TrendingUp,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
};

interface ServiceCardProps {
  service: WellnessServiceItem;
  showConsultationCta?: boolean;
}

export function ServiceCard({
  service,
  showConsultationCta = false,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <article className="group hwn-card-shadow flex h-full flex-col justify-between rounded-2xl border border-[#0B3D2E]/15 bg-white p-3.5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/30 hover:shadow-xl">
      <div>
        <div className="inline-flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#0B3D2E]/8 text-[#0B3D2E] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0B3D2E] group-hover:text-[#8CF665]">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold leading-snug text-[#17251E]">
          {service.shortTitle}
        </h3>
        <p className="mt-1 sm:mt-2.5 text-[10px] sm:text-sm leading-relaxed text-[#17251E]/75">
          {service.homeSummary}
        </p>
      </div>

      <div className="mt-3.5 sm:mt-6 pt-3 sm:pt-4 border-t border-[#0B3D2E]/10">
        {showConsultationCta ? (
          <BookConsultationButton
            label="Book Consultation"
            variant="outline"
            size="sm"
            className="w-full sm:w-auto !text-[11px] sm:!text-sm"
            customMessage={`Hello Namrata, I am interested in ${service.title} at HEALTHYWITHNAMS and would like to book a consultation.`}
          />
        ) : (
          <Link
            href={`/services#${service.slug}`}
            className="hwn-btn-interactive inline-flex min-h-[34px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-3 sm:px-4 py-1.5 text-[11px] sm:text-sm font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
          >
            <span>
              Explore{" "}
              <span className="hidden sm:inline">{service.shortTitle}</span>
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
