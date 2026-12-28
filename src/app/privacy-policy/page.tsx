import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${BRAND.name}, personal wellness and fitness coaching by ${BRAND.coachName} in Pune, Maharashtra.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F8F7F1] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <h1 className="font-serif text-4xl font-semibold text-[#0B3D2E]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#17251E]/65">Last updated: December 2026</p>

        <div className="rounded-3xl border border-[#0B3D2E]/12 bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#17251E]/85">
          <p>
            {BRAND.name}, operated by {BRAND.coachName} in {BRAND.location}, respects
            your privacy. This website serves as an informational portfolio and
            direct consultation portal.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#0B3D2E]">
            Information You Choose to Share
          </h2>
          <p>
            The free wellness calculators (BMI, Water Intake, Daily Calorie, and
            Ideal Weight) run entirely inside your browser and do not transmit or
            store your measurements on any server.
          </p>
          <p>
            When you use the consultation enquiry form or click a WhatsApp or email
            link, your details are shared directly with {BRAND.shortCoachName} solely
            to respond to your wellness coaching enquiry.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#0B3D2E]">
            Contact for Privacy Questions
          </h2>
          <p>
            For any questions regarding this policy, email{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="font-medium text-[#0B3D2E] underline underline-offset-4"
            >
              {BRAND.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
