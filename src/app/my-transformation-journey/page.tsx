import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  Scale,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { BRAND, IMAGES } from "@/lib/brand";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getCoreStructuredData,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookConsultationButton } from "@/components/BookConsultationButton";
import { TransformationSlider } from "@/components/TransformationSlider";
import { MotionFadeIn } from "@/components/MotionSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Namrata Rathod’s Transformation Journey",
  description:
    "Discover Namrata Rathod’s personal journey from 90.4 kg to approximately 20 kg weight loss, overcoming everyday challenges and finding a passion for healthier living.",
  path: "/my-transformation-journey",
  keywords: [
    "Namrata Rathod Transformation Journey",
    "Namrata Rathod Weight Loss Journey",
    "Personal Wellness Transformation",
    "Weight Loss Journey",
    "HEALTHYWITHNAMS",
    "Wellness Coach in Pune",
  ],
});

const STORY_CHAPTERS = [
  {
    number: "01",
    heading: "Before My Transformation: The Struggle Behind My Smile",
    image: IMAGES.transformationBefore,
    imageAlt:
      "Namrata Rathod before her personal wellness transformation at 90.4 kg",
    caption: "Starting point: 90.4 KG — navigating everyday physical and lifestyle challenges",
    paragraphs: [
      "For a long time, my outward smile hid quiet everyday struggles. At 90.4 KG, simple daily movements—climbing stairs, staying active through long days, and keeping up with routine responsibilities—felt much heavier and more exhausting than they should have.",
      "Along with extra body weight came ongoing physical discomfort, low stamina, and challenges around physical strain and ligament discomfort that made staying active feel intimidating. Like many women balancing family and daily life, I kept putting my own health last.",
    ],
  },
  {
    number: "02",
    heading: "The Turning Point: Choosing Myself",
    image: IMAGES.outdoorPortrait,
    imageAlt: "Namrata Rathod outdoor portrait during her wellness journey",
    caption: "Choosing small, consistent daily habits over quick fixes",
    paragraphs: [
      "The shift began the day I decided to stop waiting for the 'perfect time' and start showing up for myself honestly. I realized I didn’t need extreme crash diets or unrealistic routines—I needed steady, sustainable changes I could live with every single day.",
      "I began focusing on mindful Indian home-cooked meals, better hydration, gentle daily movement, and patience with my own body’s pace. Step by step, small disciplined habits started replacing overwhelm.",
    ],
  },
  {
    number: "03",
    heading: "After My Transformation: A New Chapter Begins",
    image: IMAGES.transformationAfter,
    imageAlt:
      "Namrata Rathod after losing approximately 20 kg through consistent lifestyle habits",
    caption: "Reported weight loss: approximately 20 KG through steady habits",
    paragraphs: [
      "Over time, those consistent everyday choices led to approximately 20 KG of weight loss from my starting weight of 90.4 KG. Just as meaningful as the change on the scale was how everyday life began to feel.",
      "Personally, I experienced noticeably lighter daily mobility, steadier natural energy throughout the day, and a renewed sense of ease in routine activities. Each milestone proved that patient, structured lifestyle habits truly add up.",
    ],
  },
  {
    number: "04",
    heading: "More Than Weight Loss: A New Perspective on Life",
    image: IMAGES.pageantPortrait,
    imageAlt:
      "Namrata Rathod wearing crown and sash at Vishwasundari 2026 — renewed confidence",
    caption: "Renewed self-confidence and stepping forward with pride",
    paragraphs: [
      "Transformation is never only about inches or kilograms. Caring for my nutrition, movement, and mindset rebuilt my confidence from the inside out—helping me feel comfortable, present, and proud in spaces I once might have hesitated to step into.",
      "Wellness became a way of respecting my body and mind every day rather than a temporary project with an end date.",
    ],
  },
  {
    number: "05",
    heading: "From My Own Transformation to Helping Others",
    image: IMAGES.blazerPortrait,
    imageAlt: `${BRAND.coachName} — Personal Wellness & Fitness Coach in Pune`,
    caption: `${BRAND.coachName} • ${BRAND.experienceLabel} in ${BRAND.city}`,
    paragraphs: [
      "Going through that journey myself changed my purpose. Because I remember exactly how overwhelming it feels to start at 90.4 KG with physical discomfort and self-doubt, I wanted to be the steady support system I once wished for.",
      "Over the past five years as the founder of HEALTHYWITHNAMS in Pune, I have guided individuals across weight loss, healthy weight gain, fitness routines, and everyday lifestyle improvement—always with practical food habits, patience, and consistent encouragement.",
    ],
  },
] as const;

export default function MyTransformationJourneyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Success Stories", path: "/success-stories" },
    { name: "My Transformation Journey", path: "/my-transformation-journey" },
  ]);

  const personSchema = getCoreStructuredData()[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, personSchema]),
        }}
      />

      {/* HERO / INTRO */}
      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-6 pb-12 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Success Stories", href: "/success-stories" },
              { label: "My Transformation Journey" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                My Transformation Journey | {BRAND.shortCoachName}
              </p>
              <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.15] text-[#0B3D2E] sm:text-5xl">
                From Pain to Power. From Struggle to Strength.
              </h1>
              <p className="font-serif text-base sm:text-xl italic text-[#0B3D2E]/85">
                “The journey that changed not just my body, but my entire life.”
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                Before guiding others at{" "}
                <strong className="font-semibold text-[#0B3D2E]">
                  {BRAND.name}
                </strong>
                , {BRAND.coachName} walked her own personal wellness path—starting at{" "}
                <strong className="font-semibold text-[#0B3D2E]">90.4 KG</strong> and
                achieving approximately{" "}
                <strong className="font-semibold text-[#0B3D2E]">
                  20 KG weight loss
                </strong>{" "}
                through patient, sustainable daily lifestyle habits.
              </p>

              {/* Verified Milestones */}
              <div className="hwn-card-shadow grid grid-cols-3 divide-x divide-[#0B3D2E]/12 rounded-2xl border border-[#0B3D2E]/15 bg-white py-3 sm:py-4">
                <div className="px-3 sm:px-5">
                  <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Starting Weight
                  </p>
                  <p className="mt-0.5 font-serif text-sm sm:text-xl font-semibold text-[#0B3D2E]">
                    90.4 KG
                  </p>
                </div>
                <div className="px-3 sm:px-5">
                  <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Reported Loss
                  </p>
                  <p className="mt-0.5 font-serif text-sm sm:text-xl font-semibold text-[#0B3D2E]">
                    Approx. 20 KG
                  </p>
                </div>
                <div className="px-3 sm:px-5">
                  <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Impact Today
                  </p>
                  <p className="mt-0.5 font-serif text-sm sm:text-xl font-semibold text-[#0B3D2E]">
                    5 Yrs Coaching
                  </p>
                </div>
              </div>

              {/* CTA 1: After introduction */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <BookConsultationButton
                  label="Book Consultation"
                  variant="primary"
                  size="lg"
                  shakeLoop
                  className="w-full sm:w-auto"
                />
                <Link
                  href="/services"
                  className="group hwn-btn-interactive inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#0B3D2E]/25 bg-white px-6 py-3 text-sm sm:text-base font-medium text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
                >
                  <span>Explore Services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="hwn-card-shadow relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#0B3D2E]/15 bg-white">
                <Image
                  src={IMAGES.transformationOriginal}
                  alt="Namrata Rathod personal before and after transformation photograph"
                  width={1280}
                  height={1280}
                  priority
                  className="h-auto w-full object-contain"
                />
                <div className="border-t border-[#0B3D2E]/10 bg-[#073B2C] px-5 py-3.5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8CF665]">
                    Coach’s Personal Transformation
                  </p>
                  <p className="mt-0.5 text-xs text-white/85">
                    {BRAND.coachName} • 90.4 KG starting weight • Approx. 20 KG reported
                    loss
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMINENT BEFORE & AFTER COMPARISON */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <MotionFadeIn>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <TransformationSlider showModeToggle />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                  Visual Comparison
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#0B3D2E]">
                  90.4 KG to Approximately 20 KG Lighter — One Habit at a Time
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                  Drag the comparison slider to see Namrata’s personal before-and-after
                  transformation. Alongside weight reduction, she personally reported
                  improved daily mobility, higher energy, and renewed self-confidence
                  that inspired her coaching path.
                </p>

                <ul className="space-y-2.5 text-sm text-[#17251E]/85">
                  <li className="flex items-start gap-2.5">
                    <Scale
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <span>Starting weight: 90.4 KG</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <span>Reported weight loss: Approximately 20 KG</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <span>
                      Improved daily mobility, energy, and healthier lifestyle habits
                    </span>
                  </li>
                </ul>

                {/* CTA 2: After transformation section */}
                <div className="pt-2">
                  <BookConsultationButton
                    label="Book Consultation"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                    customMessage="Hello Namrata, I read your transformation story on HEALTHYWITHNAMS and would like to book a wellness consultation."
                  />
                </div>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* EDITORIAL STORYTELLING CHAPTERS (1 TO 5) */}
      <section className="border-y border-[#0B3D2E]/10 bg-[#F8F7F1] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
          {STORY_CHAPTERS.map((chapter, index) => {
            const reverse = index % 2 === 1;
            return (
              <MotionFadeIn key={chapter.number}>
                <article className="hwn-card-shadow rounded-3xl border border-[#0B3D2E]/12 bg-white p-5 sm:p-10">
                  <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
                    <div
                      className={`lg:col-span-5 ${
                        reverse ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <figure className="overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-[#F8F7F1] shadow-sm">
                        <Image
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          width={960}
                          height={1280}
                          className="aspect-[4/5] w-full object-cover object-top"
                        />
                        <figcaption className="border-t border-[#0B3D2E]/10 bg-white px-4 py-3 text-xs font-medium text-[#17251E]/75">
                          {chapter.caption}
                        </figcaption>
                      </figure>
                    </div>

                    <div
                      className={`lg:col-span-7 space-y-4 sm:space-y-5 ${
                        reverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#0B3D2E]/12 bg-[#F8F7F1] px-3.5 py-1 text-xs font-semibold text-[#0B3D2E]">
                        <span className="text-[#C8A44D]">Chapter {chapter.number}</span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#0B3D2E]">
                        {chapter.heading}
                      </h2>
                      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#17251E]/80">
                        {chapter.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>

                      {chapter.number === "05" ? (
                        <div className="pt-2 flex flex-wrap gap-3 text-xs sm:text-sm">
                          <Link
                            href="/about"
                            className="hwn-btn-interactive rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-4 py-2 font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                          >
                            About {BRAND.shortCoachName}
                          </Link>
                          <Link
                            href="/services"
                            className="hwn-btn-interactive rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-4 py-2 font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                          >
                            Coaching Services
                          </Link>
                          <Link
                            href="/contact"
                            className="hwn-btn-interactive rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-4 py-2 font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                          >
                            Contact Page
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              </MotionFadeIn>
            );
          })}
        </div>
      </section>

      {/* CHAPTER 6: A MESSAGE FROM MY HEART + DISCLAIMER + FINAL CTA */}
      <section className="bg-[#073B2C] py-14 text-[#F8F7F1] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <MotionFadeIn>
            <div className="hwn-card-shadow-dark rounded-3xl border border-white/15 bg-[#0B3D2E] p-6 sm:p-12 text-center space-y-5">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8CF665]/15 text-[#8CF665]">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Chapter 06
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white">
                A Message From My Heart
              </h2>
              <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#F8F7F1]/85">
                If you are reading this while feeling stuck, tired, or unsure where
                to begin, please know that you do not have to figure everything out
                alone. Every lasting change starts with one honest, manageable step—and
                compassionate support along the way makes all the difference.
              </p>
              <p className="font-serif text-xl sm:text-2xl italic text-[#8CF665]">
                “Your transformation begins with your first step.”
              </p>

              {/* CTA 3: End of complete story */}
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <BookConsultationButton
                  label="Book Your Consultation"
                  variant="lime"
                  size="lg"
                  shakeLoop
                  className="w-full sm:w-auto"
                  customMessage="Hello Namrata, I read your full transformation journey on HEALTHYWITHNAMS and would like to book my consultation."
                />
                <Link
                  href="/contact"
                  className="group hwn-btn-interactive inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-[#073B2C] px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-white/10"
                >
                  <Sparkles className="h-4 w-4 text-[#C8A44D]" aria-hidden="true" />
                  <span>Send an Enquiry</span>
                </Link>
              </div>
            </div>
          </MotionFadeIn>

          {/* Professional Medical / Individual Results Disclaimer */}
          <aside className="rounded-2xl border border-white/15 bg-[#0B3D2E]/70 p-5 text-xs sm:text-sm leading-relaxed text-[#F8F7F1]/80 flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A44D]"
              aria-hidden="true"
            />
            <div>
              <strong className="font-semibold text-white">
                Personal Experience &amp; Health Disclaimer:
              </strong>{" "}
              The transformation story, starting weight (90.4 KG), and approximate
              20 KG weight loss shared on this page reflect Namrata Rathod’s own
              personal experience. Individual results vary based on personal body
              type, consistency, and lifestyle factors. Personal coaching stories
              are not medical guarantees, and weight loss does not cure torn
              ligaments or any medical condition—always consult a qualified
              healthcare professional for medical concerns.
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
