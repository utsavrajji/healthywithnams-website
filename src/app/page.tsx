import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Utensils,
  Activity,
  Repeat,
  Users,
} from "lucide-react";
import {
  BRAND,
  IMAGES,
  WELLNESS_PILLARS,
  WELLNESS_SERVICES,
  WHY_CHOOSE_ITEMS,
} from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { ServiceCard } from "@/components/ServiceCard";
import { TransformationSlider } from "@/components/TransformationSlider";
import { WellnessCalculators } from "@/components/WellnessCalculators";
import { MotionFadeIn } from "@/components/MotionSection";

export const metadata: Metadata = buildPageMetadata({
  title: `${BRAND.name} | Personal Wellness & Fitness Coach in Pune — ${BRAND.shortCoachName}`,
  description:
    "Discover personalized weight loss, weight gain, fitness coaching, and healthy lifestyle guidance with Namrata Dhananjay Rathod in Pune, Maharashtra. 5 years of wellness coaching experience.",
  path: "/",
});

const PILLAR_ICONS = [Utensils, Activity, Repeat, Users];

export default function HomePage() {
  return (
    <>
      {/* SECTION A: HERO */}
      <section className="relative overflow-hidden border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#8CF665]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#0B3D2E] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#8CF665] ring-2 ring-[#0B3D2E]/20" />
                <span>{BRAND.name}</span>
                <span aria-hidden="true" className="text-[#C8A44D]">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#C8A44D]" aria-hidden="true" />
                  {BRAND.location}
                </span>
              </div>

              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#0B3D2E] sm:text-5xl lg:text-[3.5rem]">
                {BRAND.tagline}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#17251E]/80 sm:text-lg">
                Discover a healthier, fitter and more confident version of yourself
                with personalized wellness guidance from{" "}
                <strong className="font-semibold text-[#0B3D2E]">
                  {BRAND.shortCoachName}
                </strong>
                .
              </p>

              {/* Key trust highlights */}
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#0B3D2E]/10 bg-white px-4 py-3.5 shadow-xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Experience
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B3D2E]">
                    5 Years of Experience
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0B3D2E]/10 bg-white px-4 py-3.5 shadow-xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Role
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B3D2E]">
                    Personal Wellness Coach
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0B3D2E]/10 bg-white px-4 py-3.5 shadow-xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Focus
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B3D2E]">
                    Weight Loss &amp; Gain Guidance
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
                <BookConsultationButton
                  label="Book Free Consultation"
                  variant="primary"
                  size="lg"
                />
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B3D2E]/25 bg-white px-6 py-3.5 text-base font-medium text-[#0B3D2E] transition-colors hover:bg-[#0B3D2E]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665]"
                >
                  <span>Explore My Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Hero Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] border border-[#C8A44D]/35 bg-[#0B3D2E]/4"
                />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-[#0B3D2E]/15 bg-white shadow-lg">
                  <Image
                    src={IMAGES.blazerPortrait}
                    alt={`${BRAND.coachName} — Personal Wellness & Fitness Coach in Pune`}
                    width={832}
                    height={1248}
                    priority
                    sizes="(max-width: 1024px) 92vw, 40vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="border-t border-[#0B3D2E]/10 bg-white/95 px-5 py-4 backdrop-blur-xs">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-serif text-lg font-semibold text-[#0B3D2E]">
                          {BRAND.coachName}
                        </p>
                        <p className="text-xs text-[#17251E]/70">
                          {BRAND.category} • {BRAND.city}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#8CF665]/30 px-3 py-1 text-xs font-semibold text-[#073B2C]">
                        5 Years
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#0B3D2E]/12 bg-[#F8F7F1] shadow-sm">
                  <Image
                    src={IMAGES.outdoorPortrait}
                    alt={`${BRAND.coachName} outdoor wellness portrait`}
                    width={960}
                    height={1280}
                    sizes="(max-width: 1024px) 90vw, 38vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/40 bg-[#073B2C]/90 px-4 py-3 text-white backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8CF665]">
                      {BRAND.experienceLabel}
                    </p>
                    <p className="mt-0.5 text-sm text-white/90">
                      Guiding individuals toward balanced, lasting habits
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  {BRAND.secondaryMessage}
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
                  Meet Your Wellness Coach
                </h2>
                <p className="text-base leading-relaxed text-[#17251E]/80 sm:text-lg">
                  Welcome to {BRAND.name}, where wellness is about more than just
                  numbers on a scale. With five years of experience in wellness
                  coaching,{" "}
                  <strong className="font-medium text-[#0B3D2E]">
                    {BRAND.coachName}
                  </strong>{" "}
                  helps individuals work towards their weight management, fitness and
                  healthy lifestyle goals through personalized guidance.
                </p>
                <p className="text-base leading-relaxed text-[#17251E]/75">
                  Based in {BRAND.location}, Namrata focuses on practical routines,
                  everyday nutrition awareness, and consistent personal encouragement
                  so healthy living feels approachable and sustainable.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#073B2C]"
                  >
                    <span>Read More About Namrata</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <BookConsultationButton
                    label="Book Consultation"
                    variant="outline"
                    size="md"
                  />
                </div>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION C: WELLNESS SERVICES */}
      <section className="border-y border-[#0B3D2E]/10 bg-[#F8F7F1] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  Wellness Programs
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
                  Personalized Wellness &amp; Fitness Services
                </h2>
                <p className="text-base text-[#17251E]/75">
                  Thoughtful one-on-one coaching designed around your personal pace,
                  goals, and daily lifestyle.
                </p>
              </div>
              <BookConsultationButton
                label="Book Consultation"
                variant="primary"
                size="md"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WELLNESS_SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION D: WELLNESS PHILOSOPHY */}
      <section className="bg-[#073B2C] py-16 text-[#F8F7F1] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
                Wellness Philosophy
              </p>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                Small Changes. Healthier Habits. Better Living.
              </h2>
              <p className="text-sm sm:text-base text-[#F8F7F1]/75">
                Lasting wellness grows from four steady everyday pillars rather than
                short-lived extremes.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WELLNESS_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/12 bg-[#0B3D2E] p-7 transition-colors hover:border-[#8CF665]/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#8CF665]/15 text-[#8CF665]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-lg font-medium text-[#C8A44D]">
                        {pillar.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F8F7F1]/80">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION E: TRANSFORMATION STORIES */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  Transformation Stories
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
                  Real Journeys. Inspiring Transformations.
                </h2>
                <p className="text-base leading-relaxed text-[#17251E]/80">
                  Every wellness journey is personal. Move the interactive comparison
                  slider to view a real transformation achieved through consistent
                  daily habits and guided lifestyle coaching.
                </p>
                <ul className="space-y-3 text-sm text-[#17251E]/80">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <span>Authentic before-and-after transformation photo</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <span>
                      Focused on sustainable everyday nutrition and consistent support
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/success-stories"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#073B2C]"
                  >
                    <span>View Success Stories</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <BookConsultationButton
                    label="Book Consultation"
                    variant="outline"
                    size="md"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <TransformationSlider />
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION F: FREE WELLNESS TOOLS */}
      <section
        id="wellness-tools"
        className="border-y border-[#0B3D2E]/10 bg-[#F8F7F1] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Free Interactive Tools
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
                Your Health, Your Numbers.
              </h2>
              <p className="text-base text-[#17251E]/75">
                Explore simple wellness calculators and understand your body’s
                estimated daily requirements.
              </p>
            </div>

            <WellnessCalculators />
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION G: WHY CHOOSE HEALTHYWITHNAMS */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Why Choose Us
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B3D2E] sm:text-4xl">
                Why Choose {BRAND.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const icons = [Award, Compass, Sparkles, HeartHandshake];
                const Icon = icons[idx];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F7F1]/65 p-7"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#8CF665]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#17251E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#17251E]/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION H: TESTIMONIALS (Honest, Ready for Client-Approved Feedback) */}
      <section className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#0B3D2E]/12 bg-white p-8 text-center shadow-xs sm:p-12">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D2E]/8 text-[#0B3D2E]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Client Feedback &amp; Privacy
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2E]">
                Authentic Client Voices
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#17251E]/75">
                {BRAND.name} shares only genuine client experiences and photography
                with full client permission. Written client reflections are being
                curated and will be featured here soon—without fabricated reviews or
                unverified ratings.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/success-stories"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B3D2E]/25 px-5 py-2.5 text-sm font-medium text-[#0B3D2E] transition-colors hover:bg-[#0B3D2E]/5"
                >
                  <span>View Success Stories</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <BookConsultationButton
                  label="Start Your Journey"
                  variant="primary"
                  size="md"
                />
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION I: FINAL CTA */}
      <section className="bg-[#0B3D2E] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
            Begin Today
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
            Your Healthier Journey Starts Today.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#F8F7F1]/85 sm:text-lg">
            Take the first step towards a healthier lifestyle. Connect with Namrata
            and explore the right wellness guidance for your goals.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <BookConsultationButton
              label="Book Your Free Consultation"
              variant="lime"
              size="lg"
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Contact Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
