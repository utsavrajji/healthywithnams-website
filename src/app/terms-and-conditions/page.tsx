import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using the ${BRAND.name} website and personal wellness coaching information.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="bg-[#F8F7F1] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
        />
        <h1 className="font-serif text-4xl font-semibold text-[#0B3D2E]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#17251E]/65">Last updated: December 2026</p>

        <div className="rounded-3xl border border-[#0B3D2E]/12 bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#17251E]/85">
          <p>
            By accessing and using the {BRAND.name} website, you agree to use its
            content and interactive wellness tools for personal, informational
            purposes only.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#0B3D2E]">
            Coaching &amp; Individual Outcomes
          </h2>
          <p>
            Personal wellness coaching services provided by {BRAND.coachName} focus
            on lifestyle habits, fitness guidance, and general wellness support.
            Individual results vary depending on personal commitment, lifestyle, and
            individual health factors.
          </p>
          <h2 className="font-serif text-xl font-semibold text-[#0B3D2E]">
            Intellectual Property
          </h2>
          <p>
            All original photography, brand marks, and website copy belong to{" "}
            {BRAND.name} and may not be reproduced or redistributed without prior
            written consent.
          </p>
        </div>
      </div>
    </section>
  );
}
