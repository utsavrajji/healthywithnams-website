import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  BRAND,
  IMAGES,
  WELLNESS_PILLARS,
  WELLNESS_SERVICES,
} from "@/lib/brand";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookConsultationButton } from "@/components/BookConsultationButton";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${BRAND.shortCoachName} | Personal Wellness Coach in Pune`,
  description:
    "Learn about Namrata Dhananjay Rathod, founder of HEALTHYWITHNAMS in Pune, Maharashtra. Discover her five years of wellness coaching experience, philosophy, and personal gallery.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* 1. ABOUT NAMRATA HERO */}
      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-4 pb-10 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <div className="grid grid-cols-12 items-center gap-x-3 gap-y-4 sm:gap-10 lg:gap-12">
            <div className="col-span-7 lg:col-span-7 space-y-2.5 sm:space-y-6">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C8A44D]">
                About {BRAND.name}
              </p>
              <h1 className="font-serif text-[1.35rem] font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
                {BRAND.coachName}
              </h1>
              <p className="text-[11px] sm:text-lg font-medium text-[#17251E]/85">
                {BRAND.category} • {BRAND.experienceLabel}
              </p>
              <p className="text-[11px] sm:text-base leading-relaxed text-[#17251E]/80">
                Welcome to {BRAND.name}. Based in {BRAND.location}, Namrata
                Dhananjay Rathod helps individuals build practical, sustainable
                habits for weight management, fitness, and a balanced lifestyle.
              </p>
              <div className="hidden sm:flex flex-wrap items-center gap-4 text-sm text-[#0B3D2E]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-2 font-medium">
                  <MapPin className="h-4 w-4 text-[#C8A44D]" aria-hidden="true" />
                  {BRAND.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-2 font-medium">
                  <Award className="h-4 w-4 text-[#C8A44D]" aria-hidden="true" />
                  {BRAND.experienceLabel}
                </span>
              </div>
              <div className="pt-1 sm:pt-2">
                <BookConsultationButton
                  label="Book Consultation"
                  variant="primary"
                  size="md"
                  shakeLoop
                  className="!min-h-[38px] sm:!min-h-[48px] !px-3.5 sm:!px-7 !py-2 sm:!py-3.5 !text-[11px] sm:!text-base"
                />
              </div>
            </div>

            <div className="col-span-5 lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-white shadow-md">
                <Image
                  src={IMAGES.blazerPortrait}
                  alt={`${BRAND.coachName} in navy blazer — ${BRAND.name}`}
                  width={832}
                  height={1248}
                  priority
                  sizes="(max-width: 640px) 40vw, (max-width: 1024px) 42vw, 38vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HER WELLNESS JOURNEY & 3. FIVE YEARS OF EXPERIENCE */}
      <section className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 items-center gap-x-3 gap-y-5 sm:gap-12">
            <div className="col-span-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] shadow-sm">
                <Image
                  src={IMAGES.outdoorPortrait}
                  alt={`${BRAND.coachName} outdoor portrait`}
                  width={960}
                  height={1280}
                  sizes="(max-width: 640px) 40vw, 38vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="col-span-7 lg:col-span-7 space-y-3 sm:space-y-8">
              <div className="space-y-1.5 sm:space-y-4">
                <p className="text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C8A44D]">
                  Her Wellness Journey
                </p>
                <h2 className="font-serif text-base sm:text-3xl font-semibold text-[#0B3D2E]">
                  More Than Just Numbers on a Scale
                </h2>
                <p className="text-[11px] sm:text-base leading-relaxed text-[#17251E]/80">
                  Namrata founded {BRAND.name} with a clear belief: real wellness is
                  built through daily consistency, mindful choices, and personal
                  support—not temporary extremes.
                </p>
              </div>

              <div className="hwn-card-shadow rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-[#F8F7F1] p-3.5 sm:p-7 space-y-1.5 sm:space-y-3">
                <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0B3D2E]">
                  Five Years of Experience
                </p>
                <h3 className="font-serif text-sm sm:text-2xl font-semibold text-[#0B3D2E]">
                  5 Years of Personal Wellness &amp; Fitness Coaching
                </h3>
                <p className="text-[10.5px] sm:text-base leading-relaxed text-[#17251E]/80">
                  Guiding clients across weight loss, healthy weight gain, fitness
                  improvement, and realistic everyday habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY I BELIEVE IN HEALTHY LIVING */}
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="hwn-card-shadow rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-10">
            <div className="grid grid-cols-12 items-center gap-x-3 gap-y-5 sm:gap-10">
              <div className="col-span-7 lg:col-span-7 space-y-2.5 sm:space-y-4">
                <p className="text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  Personal Inspiration
                </p>
                <h2 className="font-serif text-lg sm:text-3xl font-semibold text-[#0B3D2E]">
                  Why I Believe in Healthy Living
                </h2>
                <p className="text-[11px] sm:text-base leading-relaxed text-[#17251E]/80">
                  Becoming a wellness coach began with my own personal wellness
                  experience—starting at 90.4 KG and losing approximately 20 KG
                  through patient nutrition and daily lifestyle habits.
                </p>
                <p className="hidden sm:block text-sm sm:text-base leading-relaxed text-[#17251E]/75">
                  Combining that lived experience with five years of wellness coaching,
                  a genuine passion for everyday nutrition, and a deep desire to help
                  others work toward their own health goals, HEALTHYWITHNAMS exists to
                  make healthy living approachable and supportive.
                </p>
                <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                  <Link
                    href="/my-transformation-journey"
                    className="group hwn-btn-interactive inline-flex min-h-[40px] sm:min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#0B3D2E] px-4 py-2 sm:px-6 sm:py-3 text-[11px] sm:text-sm font-medium text-white hover:bg-[#073B2C]"
                  >
                    <span>Discover My Full Journey</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <BookConsultationButton
                    label="Book Consultation"
                    variant="outline"
                    size="sm"
                    className="!min-h-[40px] sm:!min-h-[46px] !text-[11px] sm:!text-sm"
                  />
                </div>
              </div>

              <div className="col-span-5 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#0B3D2E]/15 bg-[#F8F7F1] shadow-sm">
                  <Image
                    src={IMAGES.transformationOriginal}
                    alt="Namrata Rathod personal before and after wellness transformation"
                    width={1280}
                    height={1280}
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COACHING PHILOSOPHY */}
      <section className="border-y border-[#0B3D2E]/10 bg-[#073B2C] py-10 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3 mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
              Coaching Philosophy
            </p>
            <h2 className="font-serif text-xl sm:text-4xl font-semibold">
              Small Changes. Healthier Habits. Better Living.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
            {WELLNESS_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="hwn-card-shadow-dark rounded-2xl border border-white/15 bg-[#0B3D2E] p-3.5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8CF665]/45"
              >
                <span className="font-serif text-sm sm:text-lg text-[#C8A44D]">{pillar.step}</span>
                <h3 className="mt-2 sm:mt-3 font-serif text-sm sm:text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm leading-relaxed text-[#F8F7F1]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AREAS OF EXPERTISE */}
      <section className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Areas of Expertise
              </p>
              <h2 className="mt-1 sm:mt-2 font-serif text-xl sm:text-3xl font-semibold text-[#0B3D2E]">
                Core Coaching Focus Areas
              </h2>
            </div>
            <Link
              href="/services"
              className="shrink-0 text-xs sm:text-sm font-medium text-[#0B3D2E] underline underline-offset-4 hover:text-[#073B2C]"
            >
              View services
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
            {WELLNESS_SERVICES.map((service) => (
              <div
                key={service.id}
                className="hwn-card-shadow rounded-2xl border border-[#0B3D2E]/15 bg-[#F8F7F1]/70 p-3.5 sm:p-7 space-y-2 sm:space-y-3 transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="font-serif text-sm sm:text-2xl font-semibold text-[#0B3D2E]">
                  {service.title}
                </h3>
                <p className="text-[11px] sm:text-sm leading-relaxed text-[#17251E]/80">
                  {service.fullDescription}
                </p>
                <ul className="pt-1 sm:pt-2 space-y-1.5 sm:space-y-2 text-[10.5px] sm:text-sm text-[#17251E]/80">
                  {service.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-1.5 sm:gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0B3D2E]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PERSONAL GALLERY & RECOGNITION */}
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3 mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Personal Gallery &amp; Milestones
            </p>
            <h2 className="font-serif text-xl sm:text-4xl font-semibold text-[#0B3D2E]">
              Personal Gallery
            </h2>
            <p className="text-xs sm:text-base text-[#17251E]/75">
              Moments from Namrata’s wellness brand, personal portraits, and
              community pageant participation at Vishwasundari 2026 by The Royal
              Group.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
            <figure className="hwn-card-shadow overflow-hidden rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.blazerPortrait}
                alt="Namrata Rathod professional coaching portrait"
                width={832}
                height={1248}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-2.5 sm:p-4 text-[10px] sm:text-xs font-medium text-[#17251E]/80">
                Professional Wellness Coach Portrait — {BRAND.name}
              </figcaption>
            </figure>

            <figure className="hwn-card-shadow overflow-hidden rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.outdoorPortrait}
                alt="Namrata Rathod outdoor portrait"
                width={960}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-2.5 sm:p-4 text-[10px] sm:text-xs font-medium text-[#17251E]/80">
                Outdoor Personal Portrait — {BRAND.shortCoachName}
              </figcaption>
            </figure>

            <figure className="hwn-card-shadow overflow-hidden rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.pageantPoster}
                alt="Namrata Rathod featured in Vishwasundari 2026 by The Royal Group"
                width={1280}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-2.5 sm:p-4 text-[10px] sm:text-xs font-medium text-[#17251E]/80">
                Vishwasundari 2026 — Featured Poster (The Royal Group)
              </figcaption>
            </figure>

            <figure className="hwn-card-shadow overflow-hidden rounded-2xl border border-[#0B3D2E]/15 bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={IMAGES.pageantPortrait}
                alt="Namrata Rathod wearing pageant crown and sash at Vishwasundari 2026"
                width={719}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-2.5 sm:p-4 text-[10px] sm:text-xs font-medium text-[#17251E]/80">
                Vishwasundari 2026 — Pageant Portrait
              </figcaption>
            </figure>
          </div>

          {/* Official Brand Mark Showcase */}
          <div className="hwn-card-shadow mt-6 sm:mt-10 rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-8 flex items-center justify-between gap-4 sm:gap-6">
            <div className="max-w-lg space-y-1 sm:space-y-2 text-left">
              <p className="text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Official Brand Identity
              </p>
              <h3 className="font-serif text-base sm:text-2xl font-semibold text-[#0B3D2E]">
                {BRAND.name}
              </h3>
              <p className="text-[11px] sm:text-sm text-[#17251E]/75">
                {BRAND.tagline} — {BRAND.secondaryMessage}
              </p>
            </div>
            <div className="w-28 sm:w-full sm:max-w-xs shrink-0">
              <Image
                src={IMAGES.logoFull}
                alt={`${BRAND.name} official logo — ${BRAND.coachName}`}
                width={1498}
                height={980}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-white py-14 border-t border-[#0B3D2E]/10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-5">
          <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B3D2E]/8 text-[#0B3D2E]">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E]">
            Ready to Begin Your Wellness Journey?
          </h2>
          <p className="text-base text-[#17251E]/75">
            Connect directly with {BRAND.coachName} to discuss your personal fitness,
            weight management, or healthy lifestyle goals.
          </p>
          <BookConsultationButton
            label="Book Free Consultation"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          />
        </div>
      </section>

      {/* 7. MANDATORY: WEBSITE DESIGN & DEVELOPMENT PARTNER (REKA Creative Labs) */}
      <section
        aria-labelledby="dev-partner-heading"
        className="border-t border-[#0B3D2E]/12 bg-[#F8F7F1] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="hwn-card-shadow rounded-3xl border border-[#0B3D2E]/15 bg-white p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Digital Craftsmanship
                </p>
                <h2
                  id="dev-partner-heading"
                  className="font-serif text-2xl font-semibold text-[#0B3D2E] sm:text-3xl"
                >
                  Website Design &amp; Development Partner
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                  {BRAND.partner.description}
                </p>
                <div className="pt-1 text-sm text-[#17251E]/75">
                  <span className="font-medium text-[#0B3D2E]">Company Name:</span>{" "}
                  {BRAND.partner.name}
                  <span className="mx-2 text-[#C8A44D]">•</span>
                  <a
                    href={BRAND.partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0B3D2E] underline decoration-[#C8A44D]/60 underline-offset-4 hover:text-[#073B2C]"
                  >
                    rekacreativelabs.com
                  </a>
                </div>
              </div>

              <a
                href={BRAND.partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${BRAND.partner.name} website`}
                className="group hwn-btn-interactive inline-flex w-full md:w-auto shrink-0 items-center justify-between md:justify-start gap-3 rounded-2xl border border-[#0B3D2E]/15 bg-[#073B2C] px-6 py-4 text-white shadow-sm hover:bg-[#0B3D2E] hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8A44D]/20 font-serif text-lg font-bold text-[#C8A44D]">
                  R
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-sans text-base font-semibold tracking-tight text-white">
                    {BRAND.partner.name}
                  </span>
                  <span className="text-[11px] text-[#F8F7F1]/75">
                    Web • Branding • Digital
                  </span>
                </span>
                <ExternalLink
                  className="ml-1 h-4 w-4 text-[#8CF665] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
