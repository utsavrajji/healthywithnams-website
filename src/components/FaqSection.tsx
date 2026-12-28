"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { BookConsultationButton } from "./BookConsultationButton";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do you help with both weight loss and healthy weight gain?",
    answer:
      "Yes! We personalize your wellness guidance around your specific health objective—whether you want to manage weight and reduce stubborn body fat, build healthy weight and strength, or improve your everyday stamina and energy.",
  },
  {
    question: "Is this coaching completely online? Can I join from any city?",
    answer:
      "Yes. While Namrata Dhananjay Rathod is based in Pune, Maharashtra, HEALTHYWITHNAMS provides flexible online 1-on-1 coaching, live workout and mind-wellness classes, and WhatsApp check-ins so you can join comfortably from any city.",
  },
  {
    question: "Do I need to go to a gym or buy expensive equipment?",
    answer:
      "No gym membership or heavy equipment is required. Guidance and live workout sessions are designed to be practical and approachable so you can stay consistent right from home.",
  },
  {
    question: "Will I have to starve or give up Indian home food?",
    answer:
      "Not at all. Our customised diet guidance and grocery lists are built around balanced portions and wholesome everyday Indian home-cooked meals—focused on sustainable habits rather than crash dieting or starvation.",
  },
  {
    question: "What kind of support and classes are included during coaching?",
    answer:
      "Along with 1-on-1 coaching and strong follow-up, members get access to 20+ live workout classes, 20+ live mind-wellness classes, morning and evening health classes (40+ classes), motivational support, and community challenges like our 10-day marathon.",
  },
  {
    question: `How do I get started with Coach ${BRAND.shortCoachName}?`,
    answer:
      "Simply tap any Book Free Consultation or Enquiry button to connect directly with Namrata on WhatsApp (+91 9370673988), or submit the consultation form below to share your goals and get started.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-[#0B3D2E]/10 bg-white py-10 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-3.5 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 sm:space-y-3 mb-7 sm:mb-12">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
            Got Questions?
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-[1.3rem] font-semibold leading-tight text-[#0B3D2E] sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-[11px] sm:text-base text-[#17251E]/75">
            Clear answers to common questions about our nutrition, coaching
            programs, live classes, and daily support.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className={`hwn-card-shadow overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#0B3D2E]/30 bg-[#F8F7F1]"
                    : "border-[#0B3D2E]/12 bg-white hover:border-[#0B3D2E]/25"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665]"
                >
                  <span className="font-serif text-xs sm:text-lg font-semibold leading-snug text-[#0B3D2E]">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ${
                      isOpen
                        ? "border-[#0B3D2E] bg-[#0B3D2E] text-[#8CF665]"
                        : "border-[#0B3D2E]/20 bg-[#F8F7F1] text-[#0B3D2E]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#0B3D2E]/10 px-4 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-3.5 text-[11px] sm:text-sm leading-relaxed text-[#17251E]/80">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <BookConsultationButton
            label="Still Have Questions? Ask on WhatsApp"
            variant="outline"
            size="md"
            className="w-full sm:w-auto !text-xs sm:!text-sm"
          />
        </div>
      </div>
    </section>
  );
}
