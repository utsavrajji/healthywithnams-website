import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND, WELLNESS_SERVICES, getWhatsAppUrl } from "@/lib/brand";
import { BrandLogo } from "./BrandLogo";
import { BookConsultationButton } from "./BookConsultationButton";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/my-transformation-journey", label: "My Transformation Journey" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/contact", label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/health-disclaimer", label: "Health Disclaimer" },
];

export function Footer() {
  return (
    <footer className="bg-[#073B2C] text-[#F8F7F1] border-t border-[#C8A44D]/25">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#F8F7F1]/80 max-w-sm">
              {BRAND.tagline} Personal wellness and fitness coaching by{" "}
              <strong className="font-medium text-white">{BRAND.coachName}</strong>,
              guiding individuals in Pune and beyond toward sustainable health habits.
            </p>
            <BookConsultationButton
              label="Book Free Consultation"
              variant="lime"
              size="md"
              className="w-full sm:w-auto"
            />
          </div>

          {/* Quick Links & Services side-by-side on mobile phones */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            <div className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                Quick Links
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-[#F8F7F1]/80 transition-all duration-200 hover:translate-x-0.5 hover:text-[#8CF665]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {WELLNESS_SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-block py-0.5 text-[#F8F7F1]/80 transition-all duration-200 hover:translate-x-0.5 hover:text-[#8CF665]"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#F8F7F1]/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8CF665]" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#8CF665]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#8CF665]" aria-hidden="true" />
                    <span>WhatsApp: {BRAND.whatsappNumberDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-[#8CF665]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#8CF665]" aria-hidden="true" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hwn-btn-interactive inline-flex min-h-[38px] items-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white hover:border-[#8CF665] hover:text-[#8CF665]"
                  >
                    Instagram
                  </a>
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hwn-btn-interactive inline-flex min-h-[38px] items-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white hover:border-[#8CF665] hover:text-[#8CF665]"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                Legal
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#F8F7F1]/75">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#8CF665]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-7 text-center text-xs text-[#F8F7F1]/75 sm:mt-12 sm:flex-row sm:text-left">
          <p>© 2026 {BRAND.name}. All Rights Reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href={BRAND.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C8A44D] underline decoration-[#C8A44D]/40 underline-offset-4 transition-colors hover:text-[#8CF665] hover:decoration-[#8CF665]"
            >
              {BRAND.partner.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
