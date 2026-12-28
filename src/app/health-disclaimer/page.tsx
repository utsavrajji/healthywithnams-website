import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Health Disclaimer",
  description: `Health and wellness disclaimer for ${BRAND.name} calculators and coaching information.`,
  path: "/health-disclaimer",
});

export default function HealthDisclaimerPage() {
  return (
    <section className="bg-[#F8F7F1] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Health Disclaimer" }]}
        />
        <h1 className="font-serif text-4xl font-semibold text-[#0B3D2E]">
          Health Disclaimer
        </h1>
        <p className="text-sm text-[#17251E]/65">Last updated: December 2026</p>

        <div className="rounded-3xl border border-[#0B3D2E]/12 bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#17251E]/85">
          <p>
            The content, coaching descriptions, and interactive calculators (BMI,
            Water Intake, Daily Calorie/BMR, and Ideal Weight range) on{" "}
            {BRAND.name} are intended strictly for general wellness awareness and
            educational purposes.
          </p>
          <p>
            {BRAND.name} and {BRAND.coachName} do not provide medical diagnosis,
            medical nutrition therapy, or clinical treatment. Calculator estimates are
            general reference values—not medical prescriptions.
          </p>
          <p>
            Always consult a qualified physician or healthcare professional before
            starting any new exercise, weight-management, or nutrition regimen,
            especially if you have pre-existing medical conditions, are pregnant, or
            take prescription medication.
          </p>
          <p>
            Individual results shown in transformation photography are not typical
            guarantees; outcomes vary based on personal and lifestyle factors.
          </p>
        </div>
      </div>
    </section>
  );
}
