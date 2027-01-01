import type { Metadata } from "next";
import { BRAND, IMAGES } from "./brand";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const CORE_SEO_KEYWORDS = [
  "Wellness Coach in Pune",
  "Weight Loss Coach in Pune",
  "Weight Gain Coach in Pune",
  "Fitness Coach in Pune",
  "Personal Wellness Coach Pune",
  "Healthy Lifestyle Coach Pune",
  "HEALTHYWITHNAMS",
  "Namrata Rathod Wellness Coach",
  "Namrata Dhananjay Rathod",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${BRAND.siteUrl}${path === "/" ? "" : path}`;
  const mergedKeywords = Array.from(new Set([...CORE_SEO_KEYWORDS, ...keywords]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: IMAGES.blazerPortrait,
          width: 1024,
          height: 1536,
          alt: `${BRAND.coachName} — ${BRAND.name} Personal Wellness & Fitness Coach in Pune`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [IMAGES.blazerPortrait],
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BRAND.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getCoreStructuredData() {
  const personId = `${BRAND.siteUrl}/#namrata-rathod`;
  const orgId = `${BRAND.siteUrl}/#organization`;
  const websiteId = `${BRAND.siteUrl}/#website`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: BRAND.coachName,
      alternateName: BRAND.shortCoachName,
      jobTitle: "Personal Wellness & Fitness Coach",
      description:
        "Personal Wellness & Fitness Coach in Pune, Maharashtra with 5 years of experience guiding individuals in weight loss, weight gain, fitness coaching, and healthy lifestyle habits.",
      url: `${BRAND.siteUrl}/about`,
      image: IMAGES.blazerPortrait,
      email: `mailto:${BRAND.email}`,
      telephone: BRAND.whatsappNumberDisplay,
      address: {
        "@type": "PostalAddress",
        addressLocality: BRAND.city,
        addressRegion: BRAND.region,
        addressCountry: BRAND.country,
      },
      worksFor: { "@id": orgId },
      sameAs: [BRAND.instagramUrl, BRAND.facebookUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: BRAND.name,
      url: BRAND.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${BRAND.siteUrl}/icon-512x512.png`,
        width: 512,
        height: 512,
      },
      founder: { "@id": personId },
      email: BRAND.email,
      telephone: BRAND.whatsappNumberDisplay,
      address: {
        "@type": "PostalAddress",
        addressLocality: BRAND.city,
        addressRegion: BRAND.region,
        addressCountry: BRAND.country,
      },
      sameAs: [BRAND.instagramUrl, BRAND.facebookUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${BRAND.siteUrl}/#service`,
      name: `${BRAND.name} — Personal Wellness & Fitness Coaching`,
      url: BRAND.siteUrl,
      image: IMAGES.blazerPortrait,
      provider: { "@id": personId },
      areaServed: {
        "@type": "City",
        name: "Pune",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: BRAND.city,
        addressRegion: BRAND.region,
        addressCountry: BRAND.country,
      },
      telephone: BRAND.whatsappNumberDisplay,
      email: BRAND.email,
      serviceType: [
        "Weight Loss Coaching",
        "Weight Gain Guidance",
        "Fitness Coaching",
        "Healthy Lifestyle Improvement",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: BRAND.name,
      alternateName: ["HealthyWithNams", "healthywithnams.online"],
      url: BRAND.siteUrl,
      publisher: { "@id": orgId },
      creator: {
        "@type": "Organization",
        name: BRAND.partner.name,
        url: BRAND.partner.url,
      },
    },
  ];
}
