import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Flame,
  HeartHandshake,
  MessageCircle,
  ShoppingBasket,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/brand";
import { BookConsultationButton } from "./BookConsultationButton";

const SERVICE_HIGHLIGHTS = [
  {
    title: "Weight Loss | Gain | Energy | Skin",
    description:
      "Holistic wellness focus tailored to healthy weight management, daily vitality, and natural glow.",
    icon: Sparkles,
  },
  {
    title: "Access to 20+ Workout Live Class",
    description:
      "Interactive live guided workout sessions designed for consistent movement from home.",
    icon: Activity,
  },
  {
    title: "Access to 20+ Live Mind Wellness Class",
    description:
      "Mindset and positive habit sessions that support mental clarity and daily consistency.",
    icon: Video,
  },
  {
    title: "1 on 1 Coaching",
    description:
      "Direct personal guidance from Namrata Rathod aligned with your individual goals.",
    icon: Users,
  },
  {
    title: "Customised Diet Plan",
    description:
      "Practical meal structures built around balanced nutrition and everyday Indian home food.",
    icon: ClipboardList,
  },
  {
    title: "Grocery List",
    description:
      "Simple, organized grocery guidance so healthy meal prep feels effortless every week.",
    icon: ShoppingBasket,
  },
  {
    title: "Strong Follow-Up",
    description:
      "Regular progress check-ins and accountability to help you stay consistent.",
    icon: CheckCircle2,
  },
  {
    title: "Health Class - Morning & Evening (40+ Classes)",
    description:
      "Flexible morning and evening wellness education sessions across the week.",
    icon: CalendarClock,
  },
  {
    title: "Free 4 Passes to Health Gala Event",
    description:
      "Community wellness celebration passes to stay inspired and connected.",
    icon: Award,
  },
  {
    title: "10 Day Weightloss Marathon",
    description:
      "Focused 10-day group momentum challenge to build discipline and healthy habits.",
    icon: Flame,
  },
  {
    title: "Motivational Support",
    description:
      "Continuous encouragement and supportive coaching throughout your wellness journey.",
    icon: HeartHandshake,
  },
] as const;

export function OurServiceHighlights() {
  return (
    <section
      id="our-service"
      aria-labelledby="our-service-heading"
      className="border-y border-[#0B3D2E]/10 bg-[#F8F7F1] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Big Centered Title */}
        <div className="mx-auto max-w-2xl text-center space-y-2.5 sm:space-y-3.5">
          <div className="inline-flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C8A44D]" aria-hidden="true" />
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A44D]">
              {BRAND.name} Coaching
            </p>
            <span className="h-[1px] w-6 bg-[#C8A44D]" aria-hidden="true" />
          </div>

          <h2
            id="our-service-heading"
            className="font-serif text-[1.75rem] font-semibold leading-tight text-[#0B3D2E] sm:text-5xl"
          >
            Our Service
          </h2>

          <p className="text-[11px] sm:text-base leading-relaxed text-[#17251E]/75">
            Structured one-on-one coaching, live classes, customised meal guidance,
            and consistent support designed around your everyday lifestyle.
          </p>
        </div>

        {/* Wellness-Programs-style Card Grid (2-col on mobile, 4-col on desktop) */}
        <div className="mt-7 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
          {SERVICE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group hwn-card-shadow flex h-full flex-col justify-between rounded-2xl border border-[#0B3D2E]/15 bg-white p-3.5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/30 hover:shadow-xl"
              >
                <div>
                  <div className="inline-flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#0B3D2E]/8 text-[#0B3D2E] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0B3D2E] group-hover:text-[#8CF665]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold leading-snug text-[#17251E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-2.5 text-[10px] sm:text-sm leading-relaxed text-[#17251E]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-6 pt-3 sm:pt-4 border-t border-[#0B3D2E]/10">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Namrata, I would like to enquire about "${item.title}" at HEALTHYWITHNAMS.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hwn-btn-interactive inline-flex min-h-[34px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-3 sm:px-4 py-1.5 text-[10.5px] sm:text-sm font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                  >
                    <span>Enquiry</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}

          {/* 12th Card: Balanced Symmetrical Book Consultation Card */}
          <article className="hwn-card-shadow-dark flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#073B2C] p-3.5 text-white sm:p-7">
            <div>
              <div className="inline-flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#8CF665] text-[#073B2C] shadow-sm">
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold leading-snug text-white">
                Start Your Personal Plan
              </h3>
              <p className="mt-1 sm:mt-2.5 text-[10px] sm:text-sm leading-relaxed text-[#F8F7F1]/80">
                Connect with {BRAND.shortCoachName} to explore the right coaching
                routine for your goals.
              </p>
            </div>

            <div className="mt-3.5 sm:mt-6 pt-3 sm:pt-4 border-t border-white/15 flex flex-col gap-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group hwn-btn-interactive hwn-btn-shake inline-flex min-h-[34px] sm:min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#8CF665] px-3 py-1.5 text-[10.5px] sm:text-sm font-medium text-[#073B2C] hover:bg-[#7CE954]"
              >
                <span>Enquiry Now</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
          <BookConsultationButton
            label="Book Free Consultation"
            variant="primary"
            size="lg"
            shakeLoop
            className="w-full sm:w-auto !min-h-[42px] sm:!min-h-[48px] !text-xs sm:!text-base"
          />
          <Link
            href="/services"
            className="group hwn-btn-interactive inline-flex min-h-[42px] sm:min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#0B3D2E]/25 bg-white px-6 py-3 text-xs sm:text-base font-medium text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
          >
            <span>Explore Full Service Details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
