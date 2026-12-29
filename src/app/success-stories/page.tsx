import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Scale } from "lucide-react";
import { BRAND, IMAGES } from "@/lib/brand";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TransformationSlider } from "@/components/TransformationSlider";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { CustomerTestimonialsShowcase } from "@/components/CustomerTestimonialsShowcase";

export const metadata: Metadata = buildPageMetadata({
  title: `Success Stories & Transformations`,
  description:
    "Explore Coach Namrata Rathod’s personal transformation journey (90.4 KG, approximately 20 KG reported weight loss) and verified community highlights at HEALTHYWITHNAMS in Pune.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Success Stories", path: "/success-stories" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Success Stories" }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Transformations &amp; Stories
            </p>
            <h1 className="font-serif text-[2.05rem] font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
              Real Journeys. Inspiring Transformations.
            </h1>
            <p className="text-base leading-relaxed text-[#17251E]/80 sm:text-lg">
              Consistency, balanced daily habits, and supportive personal guidance
              make lasting change possible. Explore Coach Namrata’s own personal
              transformation alongside our space for genuine customer stories.
            </p>
          </div>
        </div>
      </section>

      {/* PART 1: COACH'S PERSONAL JOURNEY (Clearly labeled & separated from customer testimonials) */}
      <section
        aria-labelledby="coach-personal-transformation"
        className="bg-white py-10 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#0B3D2E]/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3D2E] px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8CF665]">
                Coach’s Personal Transformation
              </span>
              <h2
                id="coach-personal-transformation"
                className="mt-2 font-serif text-xl sm:text-3xl font-semibold text-[#0B3D2E]"
              >
                {BRAND.coachName} — Personal Wellness Journey
              </h2>
            </div>
            <Link
              href="/my-transformation-journey"
              className="group hwn-btn-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-4 py-2 text-xs sm:text-sm font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
            >
              <span>Read Full Transformation Story</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-12 items-center gap-x-3 gap-y-5 sm:gap-12">
            <div className="col-span-6 lg:col-span-6">
              <TransformationSlider showModeToggle compactMobile />
            </div>

            <div className="col-span-6 lg:col-span-6 space-y-2.5 sm:space-y-5">
              <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C8A44D]">
                Coach’s Personal Journey
              </p>
              <h3 className="font-serif text-base sm:text-3xl font-semibold leading-tight text-[#0B3D2E]">
                From 90.4 KG to Approximately 20 KG Weight Loss
              </h3>
              <p className="text-[10.5px] sm:text-base leading-relaxed text-[#17251E]/80">
                Before becoming a wellness coach, Namrata faced physical and
                lifestyle challenges while carrying 90.4 KG. Through patient,
                everyday habit changes, she personally reported approximately 20 KG
                weight loss, better daily mobility, and renewed energy.
              </p>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="hwn-card-shadow rounded-xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-2.5 sm:p-4">
                  <Scale className="h-4 w-4 text-[#0B3D2E]" aria-hidden="true" />
                  <p className="mt-1 text-[9px] sm:text-xs uppercase tracking-wider text-[#C8A44D] font-semibold">
                    Starting Weight
                  </p>
                  <p className="font-serif text-xs sm:text-lg font-semibold text-[#0B3D2E]">
                    90.4 KG
                  </p>
                </div>
                <div className="hwn-card-shadow rounded-xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-2.5 sm:p-4">
                  <Award className="h-4 w-4 text-[#0B3D2E]" aria-hidden="true" />
                  <p className="mt-1 text-[9px] sm:text-xs uppercase tracking-wider text-[#C8A44D] font-semibold">
                    Reported Loss
                  </p>
                  <p className="font-serif text-xs sm:text-lg font-semibold text-[#0B3D2E]">
                    Approx. 20 KG
                  </p>
                </div>
              </div>

              <div className="rounded-xl sm:rounded-2xl border border-[#0B3D2E]/15 bg-[#F8F7F1] p-2.5 sm:p-4 text-[10px] sm:text-sm leading-relaxed text-[#17251E]/75 shadow-sm">
                <strong className="font-semibold text-[#0B3D2E]">
                  Disclaimer:
                </strong>{" "}
                This is Coach Namrata’s own personal transformation (not a customer
                testimonial). Individual results vary based on personal and lifestyle
                factors.
              </div>

              <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                <Link
                  href="/my-transformation-journey"
                  className="group hwn-btn-interactive inline-flex min-h-[40px] sm:min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#0B3D2E] px-4 py-2 text-[11px] sm:text-sm font-medium text-white hover:bg-[#073B2C]"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <BookConsultationButton
                  label="Book Consultation"
                  variant="outline"
                  size="sm"
                  shakeLoop
                  className="!min-h-[40px] sm:!min-h-[46px] !text-[11px] sm:!text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3 mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Visual Gallery
            </p>
            <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#0B3D2E]">
              Coach Highlights &amp; Milestones
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-6">
            <figure className="hwn-card-shadow overflow-hidden rounded-xl sm:rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.transformationOriginal}
                alt="Namrata Rathod personal before and after transformation photograph"
                width={1280}
                height={1280}
                className="aspect-square w-full object-cover"
              />
              <figcaption className="p-2 sm:p-4 text-[9.5px] sm:text-xs text-[#17251E]/75">
                Coach’s Personal Before &amp; After
              </figcaption>
            </figure>

            <figure className="hwn-card-shadow overflow-hidden rounded-xl sm:rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.pageantPoster}
                alt="Namrata Rathod featured in Vishwasundari 2026 by The Royal Group"
                width={1280}
                height={1280}
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="p-2 sm:p-4 text-[9.5px] sm:text-xs text-[#17251E]/75">
                Vishwasundari 2026 — The Royal Group
              </figcaption>
            </figure>

            <figure className="hwn-card-shadow overflow-hidden rounded-xl sm:rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.outdoorPortrait}
                alt="Namrata Rathod — Personal Wellness Coach in Pune"
                width={960}
                height={1280}
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="p-2 sm:p-4 text-[9.5px] sm:text-xs text-[#17251E]/75">
                {BRAND.coachName} — {BRAND.experienceLabel}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* PART 2: CUSTOMER TRANSFORMATION STORIES (Distinct from Coach's Personal Journey) */}
      <section
        id="customer-stories"
        aria-labelledby="customer-stories-heading"
        className="border-t border-[#0B3D2E]/10 bg-white py-12 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]">
              Customer Transformation Stories
            </span>
            <h2
              id="customer-stories-heading"
              className="font-serif text-xl sm:text-3xl font-semibold text-[#0B3D2E]"
            >
              Client Results &amp; Video Testimonials
            </h2>
            <p className="text-xs sm:text-base text-[#17251E]/75">
              Separate from Coach Namrata’s own journey above, browse genuine
              before-and-after client results and real video testimonials shared by
              our wellness community.
            </p>
          </div>

          <CustomerTestimonialsShowcase mode="full" theme="light" />

          <div className="pt-4 text-center">
            <BookConsultationButton
              label="Book Consultation on WhatsApp"
              variant="primary"
              size="lg"
              shakeLoop
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
