import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/brand";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { BookConsultationButton } from "@/components/BookConsultationButton";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${BRAND.shortCoachName} | Book Wellness Consultation in Pune`,
  description:
    "Connect with Namrata Dhananjay Rathod at HEALTHYWITHNAMS in Pune, Maharashtra via WhatsApp (+91 9370673988), email, Instagram, Facebook, or the consultation enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-[#0B3D2E]/10 bg-[#F8F7F1] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A44D]">
                Get in Touch
              </p>
              <h1 className="font-serif text-[2.05rem] font-semibold leading-tight text-[#0B3D2E] sm:text-5xl">
                Connect with {BRAND.shortCoachName}
              </h1>
              <p className="text-base leading-relaxed text-[#17251E]/80">
                Take the first step toward your weight management, fitness, or
                healthy lifestyle goals. Reach out directly on WhatsApp, email, or
                submit your details using the consultation enquiry form.
              </p>

              <div className="hwn-card-shadow rounded-3xl border border-[#0B3D2E]/15 bg-white p-6 space-y-5">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#0B3D2E]">
                    {BRAND.coachName}
                  </p>
                  <p className="text-sm text-[#17251E]/75">
                    {BRAND.name} • {BRAND.category}
                  </p>
                </div>

                <ul className="space-y-4 text-sm text-[#17251E]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#0B3D2E]">Location</p>
                      <p className="text-[#17251E]/75">{BRAND.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#0B3D2E]">WhatsApp</p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#17251E]/80 underline decoration-[#C8A44D]/60 underline-offset-4 hover:text-[#0B3D2E]"
                      >
                        {BRAND.whatsappNumberDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3D2E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#0B3D2E]">Email</p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="break-all text-[#17251E]/80 underline decoration-[#C8A44D]/60 underline-offset-4 hover:text-[#0B3D2E]"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="pt-2 border-t border-[#0B3D2E]/10 flex flex-wrap gap-3">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hwn-btn-interactive inline-flex min-h-[40px] items-center rounded-full border border-[#0B3D2E]/20 bg-white px-4 py-2 text-xs font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                  >
                    Instagram
                  </a>
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hwn-btn-interactive inline-flex min-h-[40px] items-center rounded-full border border-[#0B3D2E]/20 bg-white px-4 py-2 text-xs font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                  >
                    Facebook
                  </a>
                  {BRAND.googleBusinessProfileUrl ? (
                    <a
                      href={BRAND.googleBusinessProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hwn-btn-interactive inline-flex min-h-[40px] items-center rounded-full border border-[#0B3D2E]/20 bg-white px-4 py-2 text-xs font-medium text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                    >
                      Google Profile
                    </a>
                  ) : null}
                </div>
              </div>

              <BookConsultationButton
                label="Quick Book on WhatsApp"
                variant="lime"
                size="lg"
                className="w-full sm:w-auto"
              />
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
