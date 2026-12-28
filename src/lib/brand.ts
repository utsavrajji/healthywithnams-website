export const BRAND = {
  name: "HEALTHYWITHNAMS",
  coachName: "Namrata Dhananjay Rathod",
  shortCoachName: "Namrata Rathod",
  location: "Pune, Maharashtra, India",
  city: "Pune",
  region: "Maharashtra",
  country: "India",
  experienceYears: 5,
  experienceLabel: "5 Years of Experience",
  category: "Personal Wellness & Fitness Coaching",
  tagline: "Transform Your Body. Elevate Your Lifestyle.",
  secondaryMessage: "Your Journey to a Healthier, Happier You.",
  whatsappNumberDisplay: "+91 9370673988",
  whatsappNumberDigits: "919370673988",
  email: "namratarathod0505@gmail.com",
  instagramUrl: "https://www.instagram.com/healthywithnams?avpt=eXRudm1wMTQ2OWVr",
  facebookUrl: "https://www.facebook.com/share/1AULCHL3ga/",
  defaultWhatsappMessage:
    "Hello Namrata, I visited your HEALTHYWITHNAMS website and would like to know more about your wellness coaching services. I am interested in booking a consultation.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://healthywithnams.online",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  googleBusinessProfileUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL || "",
  partner: {
    name: "REKA Creative Labs",
    url: "https://rekacreativelabs.com",
    description:
      "This website is proudly designed and developed by REKA Creative Labs, a creative digital agency specializing in website development, digital marketing, branding and creative solutions.",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || BRAND.defaultWhatsappMessage);
  return `https://wa.me/${BRAND.whatsappNumberDigits}?text=${text}`;
}

export interface WellnessServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  homeSummary: string;
  fullDescription: string;
  benefits: string[];
  focusAreas: string[];
  iconName: "scale" | "trending-up" | "dumbbell" | "sparkles";
}

export const WELLNESS_SERVICES: WellnessServiceItem[] = [
  {
    id: "weight-loss",
    slug: "weight-loss",
    title: "Weight Loss Coaching",
    shortTitle: "Weight Loss",
    homeSummary:
      "Build healthier habits and work towards sustainable weight management.",
    fullDescription:
      "Structured, practical weight management coaching designed around everyday routines in Pune and across India—focusing on balanced nutrition habits, portion awareness, and steady lifestyle progress without extreme crash diets.",
    benefits: [
      "Personalized daily routine and meal-habit guidance",
      "Focus on sustainable fat and weight management over quick fixes",
      "Consistent accountability and check-ins to stay on track",
      "Adaptable approach suited for busy professionals and homemakers",
    ],
    focusAreas: [
      "Portion balance & mindful eating",
      "Daily hydration & movement targets",
      "Practical habit consistency",
    ],
    iconName: "scale",
  },
  {
    id: "weight-gain",
    slug: "weight-gain",
    title: "Weight Gain Guidance",
    shortTitle: "Weight Gain",
    homeSummary:
      "Get personalized guidance to support your healthy weight goals.",
    fullDescription:
      "Supportive, wholesome guidance for individuals looking to build healthy weight and strength naturally through nutrient-dense meals, steady routines, and balanced movement.",
    benefits: [
      "Focus on nourishing, wholesome food choices rather than empty calories",
      "Structured meal timing and routine consistency",
      "Guided physical activity to complement healthy weight goals",
      "One-on-one support tailored to your personal pace",
    ],
    focusAreas: [
      "Nutrient-dense meal structure",
      "Consistent energy & appetite habits",
      "Strength-supportive daily movement",
    ],
    iconName: "trending-up",
  },
  {
    id: "fitness-coaching",
    slug: "fitness-coaching",
    title: "Fitness Coaching",
    shortTitle: "Fitness Coaching",
    homeSummary:
      "Improve your fitness through consistent and goal-oriented guidance.",
    fullDescription:
      "Goal-oriented personal fitness coaching centered on building stamina, mobility, active energy, and a dependable exercise rhythm that fits comfortably into your daily schedule.",
    benefits: [
      "Routine guidance aligned with your current fitness level",
      "Steady progression focused on stamina, strength, and flexibility",
      "Practical movement habits you can sustain long-term",
      "Regular motivation and guidance from Namrata Rathod",
    ],
    focusAreas: [
      "Daily movement consistency",
      "Energy, stamina & mobility",
      "Goal-aligned personal coaching",
    ],
    iconName: "dumbbell",
  },
  {
    id: "healthy-lifestyle",
    slug: "healthy-lifestyle",
    title: "Healthy Lifestyle Improvement",
    shortTitle: "Healthy Lifestyle",
    homeSummary:
      "Create better everyday habits for a healthier and more balanced lifestyle.",
    fullDescription:
      "Holistic habit coaching for anyone seeking better daily energy, mindful eating, hydration, sleep rhythm, and long-term balance—because true wellness goes far beyond numbers on a scale.",
    benefits: [
      "Simple, actionable improvements across daily meals, water, and activity",
      "Supportive mindset shifts for lasting consistency",
      "Balanced approach for working individuals and families",
      "Ongoing guidance grounded in five years of coaching experience",
    ],
    focusAreas: [
      "Balanced everyday habits",
      "Hydration, rest & active routines",
      "Long-term sustainable wellness",
    ],
    iconName: "sparkles",
  },
];

export const WELLNESS_PILLARS = [
  {
    step: "01",
    title: "Eat Better",
    description:
      "Nourish your body with balanced, practical everyday food choices instead of restrictive extremes.",
  },
  {
    step: "02",
    title: "Move More",
    description:
      "Build consistent, approachable movement into your day to boost energy, strength, and vitality.",
  },
  {
    step: "03",
    title: "Stay Consistent",
    description:
      "Focus on small, repeatable daily actions that compound into lasting lifestyle change.",
  },
  {
    step: "04",
    title: "Get Support",
    description:
      "Walk your wellness journey with encouraging one-on-one coaching and steady accountability.",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Five Years of Experience",
    description:
      "Benefit from five years of hands-on personal wellness and fitness coaching guidance.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Receive coaching tailored to your personal goals—whether weight loss, weight gain, or fitness.",
  },
  {
    title: "Lifestyle-Focused Approach",
    description:
      "Build everyday habits around nutrition, movement, and routine rather than temporary extremes.",
  },
  {
    title: "Consistent Support",
    description:
      "Stay encouraged with direct communication and ongoing guidance through every step of your journey.",
  },
] as const;

export const IMAGES = {
  logoFull: "/images/healthywithnams-logo-full.png",
  emblem: "/images/healthywithnams-emblem.png",
  blazerPortrait: "/images/namrata-blazer-portrait.jpg",
  outdoorPortrait: "/images/namrata-outdoor-portrait.jpg",
  pageantPoster: "/images/pageant-vishwasundari-poster.jpg",
  pageantPortrait: "/images/namrata-pageant-portrait.jpg",
  transformationOriginal: "/images/transformation-original.jpg",
  transformationBefore: "/images/transformation-before.jpg",
  transformationAfter: "/images/transformation-after.jpg",
} as const;
