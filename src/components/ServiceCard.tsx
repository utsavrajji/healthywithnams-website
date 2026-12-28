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
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#0B3D2E]/12 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/30 hover:shadow-md">
      <div>
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D2E]/8 text-[#0B3D2E] transition-colors duration-300 group-hover:bg-[#0B3D2E] group-hover:text-[#8CF665]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-serif text-xl font-semibold text-[#17251E]">
          {service.shortTitle}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#17251E]/75">
          {service.homeSummary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#0B3D2E]/8">
        {showConsultationCta ? (
          <BookConsultationButton
            label="Book Consultation"
            variant="outline"
            size="sm"
            customMessage={`Hello Namrata, I am interested in ${service.title} at HEALTHYWITHNAMS and would like to book a consultation.`}
          />
        ) : (
          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B3D2E] transition-colors hover:text-[#073B2C]"
          >
            <span>Explore {service.shortTitle}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}
