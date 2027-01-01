"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Compass, HeartHandshake } from "lucide-react";
import { BRAND, IMAGES } from "@/lib/brand";
import { BookConsultationButton } from "./BookConsultationButton";

const COACH_HIGHLIGHTS = [
  {
    label: "5 Years",
    sublabel: "Coaching Experience",
    icon: Award,
  },
  {
    label: "1-on-1",
    sublabel: "Personalized Guidance",
    icon: Compass,
  },
  {
    label: "Sustainable",
    sublabel: "Lifestyle Habits",
    icon: HeartHandshake,
  },
] as const;

export function MeetCoachSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="meet-coach-heading"
      className="relative overflow-hidden bg-[#073B2C] py-10 text-[#F8F7F1] sm:py-20 lg:py-24"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#8CF665]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-[#C8A44D]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="hwn-card-shadow-dark rounded-2xl sm:rounded-[2rem] border border-white/15 bg-[#0B3D2E] p-3.5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-12 items-center gap-x-3 gap-y-4 sm:gap-x-8 sm:gap-y-6 lg:gap-x-12">
            {/* Editorial Portrait Column (Left side on both phone and desktop) */}
            <motion.div
              initial={prefersReducedMotion ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="col-span-5 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2"
            >
              <div className="relative mx-auto max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1.5 -right-1.5 sm:-bottom-3 sm:-right-3 inset-0 rounded-2xl sm:rounded-[1.75rem] border border-[#C8A44D]/60 bg-[#073B2C]/60"
                />

                <div className="group relative overflow-hidden rounded-2xl sm:rounded-[1.5rem] border border-white/20 bg-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={IMAGES.coachSeatedPortrait}
                      alt={`${BRAND.coachName} — Personal Wellness & Fitness Coach`}
                      fill
                      sizes="(max-width: 640px) 40vw, (max-width: 1024px) 42vw, 38vw"
                      className="object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Editorial Story Top (Right side on both phone and desktop) */}
            <motion.div
              initial={prefersReducedMotion ? false : { y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
              className="col-span-7 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end space-y-2 sm:space-y-4"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="h-[1px] w-4 sm:w-8 bg-[#C8A44D]" aria-hidden="true" />
                <p className="text-[8.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#8CF665] leading-tight">
                  {BRAND.secondaryMessage}
                </p>
              </div>

              <h2
                id="meet-coach-heading"
                className="font-serif text-[1.05rem] font-semibold leading-[1.15] text-white sm:text-4xl lg:text-[2.6rem]"
              >
                Meet Your Wellness Coach
              </h2>

              <blockquote className="rounded-r-xl sm:rounded-r-2xl border-l-2 sm:border-l-4 border-[#C8A44D] bg-[#073B2C]/85 px-2.5 py-1.5 sm:px-5 sm:py-4 shadow-md">
                <p className="font-serif text-[9.5px] sm:text-lg italic leading-snug sm:leading-relaxed text-[#F8F7F1]">
                  “Wellness is about more than just numbers on a scale — it is
                  about building steady habits for everyday life.”
                </p>
              </blockquote>

              <p className="text-[9.5px] sm:text-base leading-relaxed text-[#F8F7F1]/85">
                With five years of experience,{" "}
                <strong className="font-semibold text-white">
                  {BRAND.coachName}
                </strong>{" "}
                helps individuals in {BRAND.city} work towards weight management,
                fitness, and healthy lifestyle goals.
              </p>
            </motion.div>

            {/* Highlights Strip + Dual Buttons (Full width bottom on phone, bottom-right on desktop) */}
            <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start space-y-3 sm:space-y-5">
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {COACH_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="hwn-card-shadow-dark rounded-xl sm:rounded-2xl border border-white/15 bg-[#073B2C] p-2.5 sm:p-4 text-center sm:text-left transition-colors hover:border-[#8CF665]/45"
                    >
                      <span className="mx-auto sm:mx-0 inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-[#8CF665]/15 text-[#8CF665]">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                      <p className="mt-1.5 sm:mt-2 font-serif text-xs sm:text-xl font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[9.5px] sm:text-xs leading-tight text-[#F8F7F1]/75">
                        {item.sublabel}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/about"
                  className="group hwn-btn-interactive inline-flex min-h-[40px] sm:min-h-[46px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#8CF665] px-3 py-2 sm:px-6 sm:py-3 text-[11px] sm:text-sm font-medium text-[#073B2C] hover:bg-[#7CE954] whitespace-nowrap"
                >
                  <span className="sm:hidden">Read More</span>
                  <span className="hidden sm:inline">Read More About Namrata</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <BookConsultationButton
                  label="Book Consultation"
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto !min-h-[40px] sm:!min-h-[46px] !border-white/30 !bg-[#073B2C] !px-3 !py-2 sm:!px-5 sm:!py-2.5 !text-[11px] sm:!text-sm !text-white hover:!bg-white/10 whitespace-nowrap"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
