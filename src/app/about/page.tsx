import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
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
      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                About {BRAND.name}
              </p>
              <h1 className="font-serif text-4xl font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
                {BRAND.coachName}
              </h1>
              <p className="text-lg font-medium text-[#17251E]/85">
                {BRAND.category} • {BRAND.experienceLabel}
              </p>
              <p className="text-base leading-relaxed text-[#17251E]/80">
                Welcome to {BRAND.name}. Based in {BRAND.location}, Namrata
                Dhananjay Rathod is dedicated to helping individuals build practical,
                sustainable habits for weight management, everyday fitness, and a
                balanced lifestyle.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#0B3D2E]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-2 font-medium">
                  <MapPin className="h-4 w-4 text-[#C8A44D]" aria-hidden="true" />
                  {BRAND.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-2 font-medium">
                  <Award className="h-4 w-4 text-[#C8A44D]" aria-hidden="true" />
                  {BRAND.experienceLabel}
                </span>
              </div>
              <div className="pt-2">
                <BookConsultationButton
                  label="Book Consultation with Namrata"
                  variant="primary"
                  size="lg"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#0B3D2E]/15 bg-white shadow-md">
                <Image
                  src={IMAGES.blazerPortrait}
                  alt={`${BRAND.coachName} in navy blazer — ${BRAND.name}`}
                  width={832}
                  height={1248}
                  priority
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HER WELLNESS JOURNEY & 3. FIVE YEARS OF EXPERIENCE */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] shadow-sm">
                <Image
                  src={IMAGES.outdoorPortrait}
                  alt={`${BRAND.coachName} outdoor portrait`}
                  width={960}
                  height={1280}
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  Her Wellness Journey
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E]">
                  More Than Just Numbers on a Scale
                </h2>
                <p className="text-base leading-relaxed text-[#17251E]/80">
                  Namrata founded {BRAND.name} with a clear belief: real wellness is
                  built through daily consistency, mindful choices, and personal
                  support—not temporary extremes. Her coaching centers on helping
                  everyday people feel stronger, more energetic, and more confident
                  in their own routines.
                </p>
              </div>

              <div className="rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B3D2E]">
                  Five Years of Experience
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
                  5 Years of Personal Wellness &amp; Fitness Coaching
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                  Over the past five years, Namrata has guided individuals across
                  weight loss, healthy weight gain, fitness improvement, and overall
                  lifestyle habits—supporting clients with patience, encouragement,
                  and realistic everyday structure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COACHING PHILOSOPHY */}
      <section className="border-y border-[#0B3D2E]/10 bg-[#073B2C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
              Coaching Philosophy
            </p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Small Changes. Healthier Habits. Better Living.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WELLNESS_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/12 bg-[#0B3D2E] p-6"
              >
                <span className="font-serif text-lg text-[#C8A44D]">{pillar.step}</span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F7F1]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AREAS OF EXPERTISE */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Areas of Expertise
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2E]">
                Core Coaching Focus Areas
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-[#0B3D2E] underline underline-offset-4 hover:text-[#073B2C]"
            >
              View full service details
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WELLNESS_SERVICES.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F7F1]/70 p-7 space-y-3"
              >
                <h3 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#17251E]/80">
                  {service.fullDescription}
                </p>
                <ul className="pt-2 space-y-2 text-sm text-[#17251E]/80">
                  {service.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0B3D2E]"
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
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
              Personal Gallery &amp; Milestones
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
              Personal Gallery
            </h2>
            <p className="text-base text-[#17251E]/75">
              Moments from Namrata’s wellness brand, personal portraits, and
              community pageant participation at Vishwasundari 2026 by The Royal
              Group.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.blazerPortrait}
                alt="Namrata Rathod professional coaching portrait"
                width={832}
                height={1248}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs font-medium text-[#17251E]/80">
                Professional Wellness Coach Portrait — {BRAND.name}
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.outdoorPortrait}
                alt="Namrata Rathod outdoor portrait"
                width={960}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs font-medium text-[#17251E]/80">
                Outdoor Personal Portrait — {BRAND.shortCoachName}
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.pageantPoster}
                alt="Namrata Rathod featured in Vishwasundari 2026 by The Royal Group"
                width={1280}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs font-medium text-[#17251E]/80">
                Vishwasundari 2026 — Featured Event Poster (The Royal Group)
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-white shadow-xs">
              <Image
                src={IMAGES.pageantPortrait}
                alt="Namrata Rathod wearing pageant crown and sash at Vishwasundari 2026"
                width={719}
                height={1280}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="p-4 text-xs font-medium text-[#17251E]/80">
                Vishwasundari 2026 — Pageant Portrait
              </figcaption>
            </figure>
          </div>

          {/* Official Brand Mark Showcase */}
          <div className="mt-10 rounded-3xl border border-[#0B3D2E]/12 bg-white p-6 sm:p-8 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-lg space-y-2 text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Official Brand Identity
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
                {BRAND.name}
              </h3>
              <p className="text-sm text-[#17251E]/75">
                {BRAND.tagline} — {BRAND.secondaryMessage}
              </p>
            </div>
            <div className="w-full max-w-xs">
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
          />
        </div>
      </section>

      {/* 7. MANDATORY: WEBSITE DESIGN & DEVELOPMENT PARTNER (REKA Creative Labs) */}
      <section
        aria-labelledby="dev-partner-heading"
        className="border-t border-[#0B3D2E]/12 bg-[#F8F7F1] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#0B3D2E]/12 bg-white p-7 shadow-xs sm:p-10">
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
                className="group inline-flex shrink-0 items-center gap-3 rounded-2xl border border-[#0B3D2E]/15 bg-[#073B2C] px-6 py-4 text-white shadow-sm transition-all hover:bg-[#0B3D2E] hover:shadow-md"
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
