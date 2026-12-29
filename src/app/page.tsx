import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  HeartHandshake,
  MapPin,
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
  WHY_CHOOSE_ITEMS,
} from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { TransformationSlider } from "@/components/TransformationSlider";
import { WellnessCalculators } from "@/components/WellnessCalculators";
import { MotionFadeIn } from "@/components/MotionSection";
import { MeetCoachSection } from "@/components/MeetCoachSection";
import { OurServiceHighlights } from "@/components/OurServiceHighlights";
import { FaqSection } from "@/components/FaqSection";
import { GetInTouchSection } from "@/components/GetInTouchSection";
import { CustomerTestimonialsShowcase } from "@/components/CustomerTestimonialsShowcase";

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
      <section className="relative overflow-hidden border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-4 pb-8 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#8CF665]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#C8A44D]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 items-center gap-x-3 gap-y-4 sm:gap-x-8 sm:gap-y-6 lg:gap-x-12 lg:gap-y-6">
            {/* Hero Headline & Supporting Copy (Side-by-side left on both phone and desktop) */}
            <div className="col-span-7 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end space-y-1.5 sm:space-y-4 lg:space-y-5">
              <div className="inline-flex max-w-full flex-wrap items-center gap-1 sm:gap-2 rounded-full border border-[#0B3D2E]/15 bg-white px-2 py-0.5 sm:px-4 sm:py-1.5 text-[8px] sm:text-xs font-medium text-[#0B3D2E] shadow-sm">
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#8CF665] ring-2 ring-[#0B3D2E]/20" />
                <span>{BRAND.name}</span>
                <span aria-hidden="true" className="text-[#C8A44D]">•</span>
                <span className="inline-flex items-center gap-0.5 sm:gap-1">
                  <MapPin className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-[#C8A44D]" aria-hidden="true" />
                  <span className="sm:hidden">{BRAND.city}</span>
                  <span className="hidden sm:inline">{BRAND.location}</span>
                </span>
              </div>

              <h1 className="font-serif text-[1.12rem] font-semibold leading-[1.16] tracking-tight text-[#0B3D2E] sm:text-4xl lg:text-[3.5rem]">
                {BRAND.tagline}
              </h1>

              <p className="max-w-xl text-[10px] leading-[1.4] text-[#17251E]/80 sm:text-base lg:text-lg">
                Discover a healthier, fitter and more confident version of yourself
                with personalized wellness guidance from{" "}
                <strong className="font-semibold text-[#0B3D2E]">
                  {BRAND.shortCoachName}
                </strong>
                .
              </p>
            </div>

            {/* Hero Portrait Card (Ovoid frame with compact shadowed text directly over image) */}
            <div className="col-span-5 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
              <div className="relative mx-auto w-full max-w-[390px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 sm:-inset-3 rounded-[50%_50%_48%_48%/42%_42%_38%_38%] border border-[#C8A44D]/65 bg-gradient-to-b from-[#8CF665]/15 via-[#0B3D2E]/5 to-[#C8A44D]/10 shadow-[0_16px_36px_-12px_rgba(11,61,46,0.24)]"
                />
                <div className="relative overflow-hidden rounded-[50%_50%_48%_48%/42%_42%_38%_38%] border-2 border-[#0B3D2E]/15 bg-white shadow-[0_18px_40px_-10px_rgba(11,61,46,0.3)]">
                  <Image
                    src={IMAGES.blazerPortrait}
                    alt={`${BRAND.coachName} — Personal Wellness & Fitness Coach in Pune`}
                    width={832}
                    height={1248}
                    priority
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 42vw, 40vw"
                    className="aspect-[4/5] w-full scale-[1.15] origin-[50%_18%] object-cover object-[50%_12%] transition-transform duration-500"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-32 bg-gradient-to-t from-[#073B2C]/92 via-[#073B2C]/55 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-10 px-2 pb-1.5 pt-3 sm:px-7 sm:pb-6 sm:pt-8 text-center">
                    <p className="font-serif text-[8px] sm:text-base font-semibold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                      {BRAND.coachName}
                    </p>
                    <p className="mt-0.5 text-[6.5px] sm:text-xs leading-tight text-[#F8F7F1]/95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                      {BRAND.category} • {BRAND.city}
                    </p>
                    <span className="mt-0.5 sm:mt-1.5 inline-block rounded-full bg-[#8CF665] px-1.5 py-[1px] sm:px-3 sm:py-0.5 text-[6.5px] sm:text-[11px] font-semibold text-[#073B2C] shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                      5 Years
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Dual Action Buttons + Stats Bar (Buttons above Experience/Role/Guidance) */}
            <div className="col-span-12 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start space-y-3 sm:space-y-5">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <BookConsultationButton
                  label="Book Free Consultation"
                  variant="primary"
                  size="sm"
                  shakeLoop
                  className="w-full sm:w-auto !min-h-[36px] sm:!min-h-[42px] !px-2.5 !py-1.5 sm:!px-5 sm:!py-2.5 !text-[10px] sm:!text-sm whitespace-nowrap"
                />
                <Link
                  href="/about"
                  className="group hwn-btn-interactive inline-flex min-h-[36px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-[#0B3D2E]/25 bg-white px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-sm font-medium text-[#0B3D2E] hover:bg-[#0B3D2E]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] whitespace-nowrap"
                >
                  <span>Explore My Journey</span>
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="hwn-card-shadow grid grid-cols-3 divide-x divide-[#0B3D2E]/12 rounded-xl sm:rounded-2xl border border-[#0B3D2E]/15 bg-white py-2 sm:py-3.5">
                <div className="px-2 sm:px-4">
                  <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Experience
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-sm font-semibold leading-snug text-[#0B3D2E]">
                    5 Years Experience
                  </p>
                </div>
                <div className="px-2 sm:px-4">
                  <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Role
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-sm font-semibold leading-snug text-[#0B3D2E]">
                    Personal Wellness Coach
                  </p>
                </div>
                <div className="px-2 sm:px-4">
                  <p className="text-[7.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Guidance
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-sm font-semibold leading-snug text-[#0B3D2E]">
                    Weight Loss &amp; Gain
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: INTRODUCTION */}
      <MeetCoachSection />

      {/* OUR SERVICE (Replaces Wellness Programs with unified card layout) */}
      <OurServiceHighlights />

      {/* SECTION D: WELLNESS PHILOSOPHY */}
      <section className="bg-[#073B2C] py-10 text-[#F8F7F1] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-2 sm:space-y-3">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
                Wellness Philosophy
              </p>
              <h2 className="font-serif text-[1.15rem] font-semibold leading-tight text-white sm:text-4xl">
                Small Changes. Healthier Habits. Better Living.
              </h2>
              <p className="text-[10.5px] sm:text-base text-[#F8F7F1]/75">
                Lasting wellness grows from four steady everyday pillars rather than
                short-lived extremes.
              </p>
            </div>

            <div className="mt-7 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
              {WELLNESS_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx];
                return (
                  <div
                    key={pillar.title}
                    className="hwn-card-shadow-dark rounded-2xl border border-white/15 bg-[#0B3D2E] p-3.5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8CF665]/45"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#8CF665]/15 text-[#8CF665]">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-sm sm:text-lg font-medium text-[#C8A44D]">
                        {pillar.step}
                      </span>
                    </div>
                    <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 sm:mt-2.5 text-[10px] sm:text-sm leading-relaxed text-[#F8F7F1]/80">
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
      <section className="bg-white py-10 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="grid grid-cols-12 items-center gap-x-3 gap-y-5 sm:gap-10 lg:gap-12">
              <div className="col-span-6 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end space-y-2.5 sm:space-y-4">
                <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C8A44D]">
                  Coach’s Personal Transformation
                </p>
                <h2 className="font-serif text-[1.1rem] font-semibold leading-tight text-[#0B3D2E] sm:text-4xl">
                  She Didn’t Just Lose Weight. She Rediscovered Herself.
                </h2>
                <p className="text-[10.5px] sm:text-base leading-relaxed text-[#17251E]/80">
                  Meet {BRAND.shortCoachName} and discover the personal journey that
                  inspired her passion for wellness coaching.
                </p>

                {/* Highlighted Starting Weight & Weight Loss */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-1">
                  <div className="hwn-card-shadow rounded-xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-2.5 sm:p-3.5">
                    <p className="text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                      Starting Weight
                    </p>
                    <p className="mt-0.5 font-serif text-xs sm:text-lg font-semibold text-[#0B3D2E]">
                      90.4 KG
                    </p>
                  </div>
                  <div className="hwn-card-shadow rounded-xl border border-[#0B3D2E]/12 bg-[#F8F7F1] p-2.5 sm:p-3.5">
                    <p className="text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                      Weight Loss
                    </p>
                    <p className="mt-0.5 font-serif text-xs sm:text-lg font-semibold text-[#0B3D2E]">
                      Approx. 20 KG
                    </p>
                  </div>
                </div>

                <p className="hidden sm:block text-sm leading-relaxed text-[#17251E]/75">
                  Overcoming everyday physical discomfort and low energy through
                  consistent nutrition and lifestyle habits transformed how Namrata
                  moves, feels, and coaches others every day.
                </p>
              </div>

              <div className="col-span-6 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
                <TransformationSlider compactMobile />
              </div>

              <div className="col-span-12 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  <Link
                    href="/my-transformation-journey"
                    className="group hwn-btn-interactive inline-flex min-h-[40px] sm:min-h-[46px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0B3D2E] px-2.5 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-sm font-medium text-white hover:bg-[#073B2C] whitespace-nowrap"
                  >
                    <span className="sm:hidden">Read My Story</span>
                    <span className="hidden sm:inline">Read My Transformation Story</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <BookConsultationButton
                    label="Book Consultation"
                    variant="outline"
                    size="sm"
                    className="w-full sm:w-auto !min-h-[40px] sm:!min-h-[46px] !px-2.5 !py-2 sm:!px-5 sm:!py-2.5 !text-[10px] sm:!text-sm whitespace-nowrap"
                  />
                </div>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION F: FREE WELLNESS TOOLS */}
      <section
        id="wellness-tools"
        className="border-y border-white/10 bg-[#073B2C] py-10 text-[#F8F7F1] sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-2 sm:space-y-3 mb-7 sm:mb-12">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
                Free Interactive Tools
              </p>
              <h2 className="font-serif text-[1.2rem] font-semibold leading-tight text-white sm:text-4xl">
                Your Health, Your Numbers.
              </h2>
              <p className="text-[10.5px] sm:text-base text-[#F8F7F1]/80">
                Explore simple wellness calculators and understand your body’s
                estimated daily requirements.
              </p>
            </div>

            <WellnessCalculators />
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION G: WHY CHOOSE HEALTHYWITHNAMS */}
      <section className="bg-white py-10 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-2 sm:space-y-3 mb-7 sm:mb-12">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Why Choose Us
              </p>
              <h2 className="font-serif text-[1.2rem] font-semibold leading-tight text-[#0B3D2E] sm:text-4xl">
                Why Choose {BRAND.name}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const icons = [Award, Compass, Sparkles, HeartHandshake];
                const Icon = icons[idx];
                return (
                  <div
                    key={item.title}
                    className="hwn-card-shadow rounded-2xl border border-[#0B3D2E]/15 bg-[#F8F7F1]/75 p-3.5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/30"
                  >
                    <span className="inline-flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#8CF665]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold leading-snug text-[#17251E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 sm:mt-2.5 text-[10px] sm:text-sm leading-relaxed text-[#17251E]/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* SECTION H: TESTIMONIALS & CLIENT RESULTS */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="border-t border-white/10 bg-[#073B2C] py-12 text-[#F8F7F1] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <MotionFadeIn>
            <div className="mx-auto max-w-2xl text-center space-y-2 sm:space-y-3">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
                Testimonials &amp; Results
              </p>
              <h2
                id="testimonials-heading"
                className="font-serif text-[1.35rem] font-semibold leading-tight text-white sm:text-4xl"
              >
                Real People. Real Wellness Journeys.
              </h2>
              <p className="text-[11px] sm:text-base leading-relaxed text-[#F8F7F1]/80">
                Explore verified before-and-after transformations and real video
                stories shared from our wellness community.
              </p>
            </div>
          </MotionFadeIn>

          <CustomerTestimonialsShowcase mode="preview" theme="dark" />

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <Link
              href="/success-stories#customer-stories"
              className="group hwn-btn-interactive inline-flex min-h-[42px] sm:min-h-[46px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-white/30 bg-[#0B3D2E] px-3 py-2 sm:px-6 sm:py-3 text-[10.5px] sm:text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap"
            >
              <span>View All Results &amp; Videos</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <BookConsultationButton
              label="Book Consultation"
              variant="lime"
              size="sm"
              shakeLoop
              className="w-full sm:w-auto !min-h-[42px] sm:!min-h-[46px] !px-3 !py-2 sm:!px-6 sm:!py-3 !text-[10.5px] sm:!text-sm whitespace-nowrap"
            />
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* GET IN TOUCH (NODEMAILER + WHATSAPP) */}
      <GetInTouchSection />

      {/* SECTION I: FINAL CTA */}
      <section className="border-t border-[#C8A44D]/25 bg-[#0B3D2E] py-12 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-3.5 text-center sm:px-6 lg:px-8">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8CF665]">
            Begin Today
          </p>
          <h2 className="mt-2 sm:mt-3 font-serif text-2xl font-semibold sm:text-5xl">
            Your Healthier Journey Starts Today.
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-xs sm:text-lg leading-relaxed text-[#F8F7F1]/85">
            Take the first step towards a healthier lifestyle. Connect with Namrata
            and explore the right wellness guidance for your goals.
          </p>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <BookConsultationButton
              label="Book Free Consultation"
              variant="lime"
              size="lg"
              shakeLoop
              className="w-full sm:w-auto !min-h-[42px] sm:!min-h-[48px] !px-2.5 !py-2 sm:!px-7 sm:!py-3.5 !text-[11px] sm:!text-base whitespace-nowrap"
            />
            <Link
              href="/contact"
              className="group hwn-btn-interactive inline-flex min-h-[42px] sm:min-h-[48px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-white/25 px-3 py-2 sm:px-6 sm:py-3.5 text-[11px] sm:text-base font-medium text-white hover:bg-white/10 whitespace-nowrap"
            >
              <span>Contact Page</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
