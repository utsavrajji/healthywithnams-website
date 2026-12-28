import type { Metadata } from "next";
import { CheckCircle2, Dumbbell, Scale, Sparkles, TrendingUp } from "lucide-react";
import { BRAND, WELLNESS_SERVICES } from "@/lib/brand";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { OurServiceHighlights } from "@/components/OurServiceHighlights";

export const metadata: Metadata = buildPageMetadata({
  title: `Wellness & Fitness Coaching Services in Pune`,
  description:
    "Explore Weight Loss Coaching, Weight Gain Guidance, Fitness Coaching, and Healthy Lifestyle Improvement with Namrata Rathod at HEALTHYWITHNAMS in Pune, Maharashtra.",
  path: "/services",
});

const SERVICE_ICONS = {
  scale: Scale,
  "trending-up": TrendingUp,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
};

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Personal Wellness Coaching • {BRAND.city}
            </p>
            <h1 className="font-serif text-[2.05rem] font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
              Personalized Wellness &amp; Fitness Services
            </h1>
            <p className="text-base leading-relaxed text-[#17251E]/80 sm:text-lg">
              With {BRAND.experienceYears} years of personal coaching experience,{" "}
              {BRAND.coachName} supports clients across four core wellness areas
              focused on sustainable daily habits.
            </p>
            <div className="pt-2">
              <BookConsultationButton
                label="Book Free Consultation"
                variant="primary"
                size="lg"
                shakeLoop
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
          {WELLNESS_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isEven = index % 2 === 1;

            return (
              <article
                id={service.slug}
                key={service.id}
                className="hwn-card-shadow scroll-mt-24 rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-[#F8F7F1]/65 p-4 sm:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12">
                  {/* Visual Accent Block */}
                  <div
                    className={`lg:col-span-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="hwn-card-shadow-dark rounded-2xl bg-[#073B2C] p-5 sm:p-8 text-white space-y-3.5 sm:space-y-5">
                      <span className="inline-flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[#8CF665] text-[#073B2C]">
                        <Icon className="h-5 w-5 sm:h-7 sm:w-7" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                          Program 0{index + 1}
                        </p>
                        <h2 className="mt-1 font-serif text-lg sm:text-2xl font-semibold text-white">
                          {service.title}
                        </h2>
                      </div>
                      <ul className="grid grid-cols-1 sm:block gap-1.5 space-y-0 sm:space-y-2 border-t border-white/15 pt-3 sm:pt-4 text-[11px] sm:text-xs text-[#F8F7F1]/85">
                        {service.focusAreas.map((area) => (
                          <li key={area} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#8CF665]" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Content & Benefits */}
                  <div
                    className={`lg:col-span-8 space-y-3.5 sm:space-y-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#0B3D2E] sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-base leading-relaxed text-[#17251E]/80">
                      {service.fullDescription}
                    </p>

                    <div>
                      <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]/70">
                        Key Coaching Benefits
                      </p>
                      <ul className="mt-2.5 sm:mt-3 grid grid-cols-2 gap-2 sm:gap-3">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-1.5 sm:gap-2.5 rounded-xl border border-[#0B3D2E]/15 bg-white p-2.5 sm:p-3.5 text-[11px] sm:text-sm text-[#17251E]/85 shadow-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0B3D2E]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1 sm:pt-2">
                      <BookConsultationButton
                        label={`Consult About ${service.shortTitle}`}
                        variant="primary"
                        size="md"
                        className="w-full sm:w-auto !text-xs sm:!text-[15px]"
                        customMessage={`Hello Namrata, I am interested in ${service.title} from HEALTHYWITHNAMS and would like to book a consultation.`}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <OurServiceHighlights />

      <section className="border-t border-[#0B3D2E]/10 bg-[#0B3D2E] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Not Sure Which Program Fits Best?
          </h2>
          <p className="text-base text-[#F8F7F1]/85">
            Book a one-on-one conversation with {BRAND.shortCoachName} to share your
            goals and find the right wellness approach for your lifestyle.
          </p>
          <BookConsultationButton
            label="Book Your Free Consultation"
            variant="lime"
            size="lg"
            className="w-full sm:w-auto"
          />
        </div>
      </section>
    </>
  );
}
