import type { Metadata } from "next";
import Image from "next/image";
import { Film, ShieldCheck } from "lucide-react";
import { BRAND, IMAGES } from "@/lib/brand";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TransformationSlider } from "@/components/TransformationSlider";
import { BookConsultationButton } from "@/components/BookConsultationButton";

export const metadata: Metadata = buildPageMetadata({
  title: `Success Stories & Transformations`,
  description:
    "View authentic wellness transformation stories and personal coaching milestones at HEALTHYWITHNAMS with Namrata Rathod in Pune.",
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
              Transformation Portfolio
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
              Real Journeys. Inspiring Transformations.
            </h1>
            <p className="text-base leading-relaxed text-[#17251E]/80 sm:text-lg">
              Consistency, balanced daily habits, and supportive personal guidance
              make lasting change possible. Explore verified transformation
              photography shared with permission.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Before & After Comparison */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <TransformationSlider showModeToggle />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Featured Transformation
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E]">
                Before &amp; After Wellness Journey
              </h2>
              <p className="text-base leading-relaxed text-[#17251E]/80">
                This authentic before-and-after comparison highlights how steady
                lifestyle improvements and guided wellness habits support real-world
                progress over time.
              </p>
              <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-5 text-sm leading-relaxed text-[#17251E]/75">
                <strong className="font-semibold text-[#0B3D2E]">
                  Transparency Note:
                </strong>{" "}
                Individual results may vary. Results depend on various personal and
                lifestyle factors, consistency, and overall health context.
              </div>
              <BookConsultationButton
                label="Start Your Own Journey"
                variant="primary"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Visual Gallery */}
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Visual Gallery
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E]">
              Coaching &amp; Community Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.transformationOriginal}
                alt="Original before and after wellness transformation photograph"
                width={1280}
                height={1280}
                className="aspect-square w-full object-cover"
              />
              <figcaption className="p-4 text-xs text-[#17251E]/75">
                Original Before &amp; After Transformation Comparison
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.pageantPoster}
                alt="Namrata Rathod featured in Vishwasundari 2026 by The Royal Group"
                width={1280}
                height={1280}
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs text-[#17251E]/75">
                Vishwasundari 2026 — The Royal Group
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.outdoorPortrait}
                alt="Namrata Rathod — Personal Wellness Coach in Pune"
                width={960}
                height={1280}
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs text-[#17251E]/75">
                {BRAND.coachName} — {BRAND.experienceLabel}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Client Feedback & Optional Video Section Ready for Future Content */}
      <section className="border-t border-[#0B3D2E]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-8 space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#8CF665]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
                Client Feedback &amp; Stories
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                To protect client privacy and uphold full authenticity, written
                client feedback is published only with explicit permission. New
                permissioned client stories will appear here soon.
              </p>
            </div>

            <div className="rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-8 space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#8CF665]">
                <Film className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
                Video Testimonials (Upcoming)
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                A dedicated space reserved for upcoming client video reflections
                shared directly with {BRAND.name}.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <BookConsultationButton
              label="Book Consultation on WhatsApp"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
