"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Calculator,
  Droplets,
  Flame,
  RotateCcw,
  Scale,
  X,
} from "lucide-react";
import { BookConsultationButton } from "./BookConsultationButton";

type CalculatorId = "bmi" | "water" | "calories" | "ideal-weight";

interface CalculatorCardMeta {
  id: CalculatorId;
  title: string;
  description: string;
  badge: string;
  icon: typeof Calculator;
}

const CALCULATOR_CARDS: CalculatorCardMeta[] = [
  {
    id: "bmi",
    title: "BMI Calculator",
    description:
      "Check your Body Mass Index score and see where it falls on the standard adult range.",
    badge: "Body Mass Index",
    icon: Scale,
  },
  {
    id: "water",
    title: "Water Intake Calculator",
    description:
      "Estimate your daily hydration needs in liters and glasses based on weight and activity.",
    badge: "Daily Hydration",
    icon: Droplets,
  },
  {
    id: "calories",
    title: "Daily Calorie Calculator",
    description:
      "Estimate your Basal Metabolic Rate (BMR) and daily maintenance energy using Mifflin-St Jeor.",
    badge: "BMR & Maintenance",
    icon: Flame,
  },
  {
    id: "ideal-weight",
    title: "Ideal Weight Calculator",
    description:
      "Explore an estimated healthy adult weight range based on your height and standard BMI bands.",
    badge: "Healthy Range",
    icon: Activity,
  },
];

export function WellnessCalculators() {
  const [activeCalc, setActiveCalc] = useState<CalculatorId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCalc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCalc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCalc]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-4">
        {CALCULATOR_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => setActiveCalc(card.id)}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="group hwn-card-shadow-dark hwn-btn-interactive flex h-full flex-col justify-between rounded-2xl border border-white/20 bg-white p-3.5 sm:p-6 text-left hover:border-[#8CF665]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3D2E]/8 text-[#0B3D2E] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0B3D2E] group-hover:text-[#8CF665]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline-block rounded-full bg-[#F8F7F1] px-2.5 py-1 text-[11px] font-medium text-[#0B3D2E]/80 border border-[#0B3D2E]/10">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-2.5 sm:mt-5 font-serif text-xs sm:text-xl font-semibold leading-snug text-[#17251E]">
                  {card.title}
                </h3>
                <p className="mt-1 sm:mt-2 text-[10px] sm:text-sm leading-relaxed text-[#17251E]/75">
                  {card.description}
                </p>
              </div>
              <span className="mt-3.5 sm:mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] px-3 py-1.5 text-[11px] sm:text-sm font-medium text-[#0B3D2E] shadow-md transition-all duration-200 group-hover:bg-[#0B3D2E] group-hover:text-white">
                <Calculator className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C8A44D] transition-transform duration-200 group-hover:rotate-6 group-hover:text-[#8CF665]" aria-hidden="true" />
                <span>Open</span>
                <span className="hidden sm:inline">Calculator</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeCalc ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calc-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#073B2C]/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCalc(null);
            }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#0B3D2E]/15 bg-[#F8F7F1] p-5 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0B3D2E]/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A44D]">
                    Free Wellness Tool
                  </p>
                  <h3
                    id="calc-modal-title"
                    className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#0B3D2E]"
                  >
                    {CALCULATOR_CARDS.find((c) => c.id === activeCalc)?.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCalc(null)}
                  aria-label="Close calculator modal"
                  className="hwn-btn-interactive inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0B3D2E]/15 bg-white text-[#17251E] hover:bg-[#0B3D2E] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick switcher */}
              <div className="mt-4 flex flex-wrap gap-2">
                {CALCULATOR_CARDS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCalc(tab.id)}
                    className={`hwn-btn-interactive min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      activeCalc === tab.id
                        ? "bg-[#0B3D2E] text-white"
                        : "bg-white text-[#17251E]/80 border border-[#0B3D2E]/15 hover:border-[#0B3D2E]/35"
                    }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>

              <div className="mt-5 sm:mt-6">
                {activeCalc === "bmi" ? <BmiCalculatorPanel /> : null}
                {activeCalc === "water" ? <WaterCalculatorPanel /> : null}
                {activeCalc === "calories" ? <CalorieCalculatorPanel /> : null}
                {activeCalc === "ideal-weight" ? <IdealWeightCalculatorPanel /> : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function BmiCalculatorPanel() {
  const [heightCm, setHeightCm] = useState("162");
  const [weightKg, setWeightKg] = useState("64");

  const h = parseFloat(heightCm);
  const w = parseFloat(weightKg);

  const heightError =
    !heightCm || Number.isNaN(h) || h < 100 || h > 250
      ? "Enter a valid height between 100 and 250 cm."
      : "";
  const weightError =
    !weightKg || Number.isNaN(w) || w < 25 || w > 300
      ? "Enter a valid weight between 25 and 300 kg."
      : "";

  const isValid = !heightError && !weightError;
  const bmi = isValid ? w / ((h / 100) * (h / 100)) : 0;

  let category = "";
  let badgeColor = "bg-[#0B3D2E]/10 text-[#0B3D2E]";
  if (isValid) {
    if (bmi < 18.5) {
      category = "Underweight";
      badgeColor = "bg-amber-100 text-amber-900";
    } else if (bmi < 25) {
      category = "Healthy Weight";
      badgeColor = "bg-[#8CF665]/35 text-[#073B2C]";
    } else if (bmi < 30) {
      category = "Overweight";
      badgeColor = "bg-amber-100 text-amber-900";
    } else {
      category = "Obesity Range";
      badgeColor = "bg-rose-100 text-rose-900";
    }
  }

  const barPercent = isValid
    ? Math.max(2, Math.min(98, ((bmi - 12) / (40 - 12)) * 100))
    : 0;

  const reset = () => {
    setHeightCm("");
    setWeightKg("");
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bmi-height"
            className="block text-sm font-medium text-[#17251E]"
          >
            Height (cm)
          </label>
          <input
            id="bmi-height"
            type="number"
            inputMode="decimal"
            min={100}
            max={250}
            placeholder="e.g. 162"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {heightError ? (
            <p className="mt-1 text-xs text-rose-700">{heightError}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="bmi-weight"
            className="block text-sm font-medium text-[#17251E]"
          >
            Weight (kg)
          </label>
          <input
            id="bmi-weight"
            type="number"
            inputMode="decimal"
            min={25}
            max={300}
            placeholder="e.g. 64"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {weightError ? (
            <p className="mt-1 text-xs text-rose-700">{weightError}</p>
          ) : null}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={reset}
          className="hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#17251E] hover:bg-[#0B3D2E]/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {isValid ? (
        <div className="rounded-2xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#17251E]/60">
                Your Estimated BMI
              </p>
              <p className="mt-0.5 font-serif text-3xl sm:text-4xl font-semibold text-[#0B3D2E]">
                {bmi.toFixed(1)}
              </p>
            </div>
            <span
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${badgeColor}`}
            >
              {category}
            </span>
          </div>

          {/* Visual BMI indicator */}
          <div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#F8F7F1] flex">
              <div className="h-full w-[23%] bg-amber-300" title="Underweight (<18.5)" />
              <div className="h-full w-[23%] bg-[#8CF665]" title="Healthy (18.5-24.9)" />
              <div className="h-full w-[18%] bg-amber-400" title="Overweight (25-29.9)" />
              <div className="h-full w-[36%] bg-rose-400" title="Obesity (30+)" />
            </div>
            <div className="relative h-4 w-full">
              <span
                className="absolute top-1 -translate-x-1/2 h-3 w-3 rotate-45 bg-[#0B3D2E] border border-white transition-all duration-300"
                style={{ left: `${barPercent}%` }}
                aria-hidden="true"
              />
            </div>
            <div className="grid grid-cols-4 gap-1 text-center text-[10px] sm:text-[11px] leading-tight text-[#17251E]/70">
              <span>Under (&lt;18.5)</span>
              <span>Healthy (18.5–24.9)</span>
              <span>Over (25–29.9)</span>
              <span>30+</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#17251E]/70">
            Note: BMI is a general screening measure for adults and is not a medical
            diagnosis of body fatness or overall health.
          </p>

          <div className="pt-2 border-t border-[#0B3D2E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#0B3D2E]">
              Want personalized guidance for your goals?
            </span>
            <BookConsultationButton
              label="Book Consultation"
              variant="primary"
              size="sm"
              className="w-full sm:w-auto"
              customMessage={`Hello Namrata, I checked my BMI (${bmi.toFixed(1)} - ${category}) on the HEALTHYWITHNAMS website and would like to book a wellness consultation.`}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function WaterCalculatorPanel() {
  const [weightKg, setWeightKg] = useState("60");
  const [activity, setActivity] = useState<"sedentary" | "moderate" | "active">(
    "sedentary"
  );

  const w = parseFloat(weightKg);
  const weightError =
    !weightKg || Number.isNaN(w) || w < 20 || w > 300
      ? "Enter a valid body weight between 20 and 300 kg."
      : "";
  const isValid = !weightError;

  const baseLiters = isValid ? w / 20 : 0;
  const extra =
    activity === "sedentary" ? 0 : activity === "moderate" ? 0.3 : 0.5;
  const liters = isValid ? baseLiters + extra : 0;
  const glasses = isValid ? Math.round((liters * 1000) / 250) : 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="water-weight"
            className="block text-sm font-medium text-[#17251E]"
          >
            Body Weight (kg)
          </label>
          <input
            id="water-weight"
            type="number"
            inputMode="decimal"
            min={20}
            max={300}
            placeholder="e.g. 60"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {weightError ? (
            <p className="mt-1 text-xs text-rose-700">{weightError}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="water-activity"
            className="block text-sm font-medium text-[#17251E]"
          >
            Activity Level
          </label>
          <select
            id="water-activity"
            value={activity}
            onChange={(e) =>
              setActivity(e.target.value as "sedentary" | "moderate" | "active")
            }
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          >
            <option value="sedentary">Standard / Light (1 L per 20 kg)</option>
            <option value="moderate">Moderate Activity (+0.3 L)</option>
            <option value="active">Active / Regular Workouts (+0.5 L)</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setWeightKg("");
            setActivity("sedentary");
          }}
          className="hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#17251E] hover:bg-[#0B3D2E]/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {isValid ? (
        <div className="rounded-2xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl bg-[#F8F7F1] p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#17251E]/60">
                Estimated Daily Water
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold text-[#0B3D2E]">
                {liters.toFixed(1)} Liters
              </p>
              <p className="mt-1 text-[11px] text-[#17251E]/65">
                Formula: 1 L per 20 kg ({baseLiters.toFixed(1)} L base{extra > 0 ? ` + ${extra.toFixed(1)} L activity` : ""})
              </p>
            </div>
            <div className="rounded-xl bg-[#F8F7F1] p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#17251E]/60">
                Approx. 250 ml Glasses
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold text-[#0B3D2E]">
                ~{glasses} Glasses
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#17251E]/70">
            This is a general daily estimate. Individual hydration needs vary depending
            on climate, personal health conditions, diet, and daily activity.
          </p>

          <div className="pt-2 border-t border-[#0B3D2E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#0B3D2E]">
              Build better daily wellness habits with coaching
            </span>
            <BookConsultationButton
              label="Book Consultation"
              variant="primary"
              size="sm"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function CalorieCalculatorPanel() {
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [heightCm, setHeightCm] = useState("162");
  const [weightKg, setWeightKg] = useState("64");
  const [activityFactor, setActivityFactor] = useState("1.55");

  const a = parseFloat(age);
  const h = parseFloat(heightCm);
  const w = parseFloat(weightKg);
  const factor = parseFloat(activityFactor);

  const ageErr =
    !age || Number.isNaN(a) || a < 15 || a > 100
      ? "Enter an age between 15 and 100 years."
      : "";
  const heightErr =
    !heightCm || Number.isNaN(h) || h < 100 || h > 250
      ? "Enter a height between 100 and 250 cm."
      : "";
  const weightErr =
    !weightKg || Number.isNaN(w) || w < 25 || w > 300
      ? "Enter a weight between 25 and 300 kg."
      : "";

  const isValid = !ageErr && !heightErr && !weightErr;

  const bmr = isValid
    ? 10 * w + 6.25 * h - 5 * a + (gender === "male" ? 5 : -161)
    : 0;
  const maintenance = isValid ? Math.round(bmr * factor) : 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cal-age"
            className="block text-sm font-medium text-[#17251E]"
          >
            Age (years)
          </label>
          <input
            id="cal-age"
            type="number"
            inputMode="numeric"
            min={15}
            max={100}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {ageErr ? <p className="mt-1 text-xs text-rose-700">{ageErr}</p> : null}
        </div>
        <div>
          <label
            htmlFor="cal-gender"
            className="block text-sm font-medium text-[#17251E]"
          >
            Gender
          </label>
          <select
            id="cal-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as "female" | "male")}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="cal-height"
            className="block text-sm font-medium text-[#17251E]"
          >
            Height (cm)
          </label>
          <input
            id="cal-height"
            type="number"
            inputMode="decimal"
            min={100}
            max={250}
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {heightErr ? (
            <p className="mt-1 text-xs text-rose-700">{heightErr}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="cal-weight"
            className="block text-sm font-medium text-[#17251E]"
          >
            Weight (kg)
          </label>
          <input
            id="cal-weight"
            type="number"
            inputMode="decimal"
            min={25}
            max={300}
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {weightErr ? (
            <p className="mt-1 text-xs text-rose-700">{weightErr}</p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="cal-activity"
            className="block text-sm font-medium text-[#17251E]"
          >
            Activity Level
          </label>
          <select
            id="cal-activity"
            value={activityFactor}
            onChange={(e) => setActivityFactor(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          >
            <option value="1.2">Sedentary (Desk routine, minimal exercise)</option>
            <option value="1.375">Lightly Active (Light activity 1–3 days/week)</option>
            <option value="1.55">Moderately Active (Moderate activity 3–5 days/week)</option>
            <option value="1.725">Very Active (Hard exercise 6–7 days/week)</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setAge("");
            setHeightCm("");
            setWeightKg("");
          }}
          className="hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#17251E] hover:bg-[#0B3D2E]/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {isValid ? (
        <div className="rounded-2xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl bg-[#F8F7F1] p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#17251E]/60">
                Estimated BMR
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold text-[#0B3D2E]">
                {Math.round(bmr)} kcal
              </p>
              <p className="mt-1 text-[11px] text-[#17251E]/60">Mifflin-St Jeor estimate</p>
            </div>
            <div className="rounded-xl bg-[#0B3D2E] p-4 text-white">
              <p className="text-xs font-medium uppercase tracking-wider text-[#8CF665]">
                Maintenance Calories
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold">
                {maintenance} kcal/day
              </p>
              <p className="mt-1 text-[11px] text-white/70">Estimated daily energy</p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#17251E]/70">
            Disclaimer: Estimated BMR and maintenance calorie numbers are educational
            references only and should not be treated as medical prescriptions.
          </p>

          <div className="pt-2 border-t border-[#0B3D2E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#0B3D2E]">
              Need practical nutrition &amp; lifestyle coaching?
            </span>
            <BookConsultationButton
              label="Book Consultation"
              variant="primary"
              size="sm"
              className="w-full sm:w-auto"
              customMessage={`Hello Namrata, I used the Daily Calorie Calculator (estimated maintenance: ${maintenance} kcal/day) on HEALTHYWITHNAMS and would like to book a consultation.`}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function IdealWeightCalculatorPanel() {
  const [heightCm, setHeightCm] = useState("162");
  const [gender, setGender] = useState<"female" | "male">("female");

  const h = parseFloat(heightCm);
  const heightErr =
    !heightCm || Number.isNaN(h) || h < 100 || h > 250
      ? "Enter a valid height between 100 and 250 cm."
      : "";
  const isValid = !heightErr;

  const hMeters = h / 100;
  const minHealthy = isValid ? 18.5 * hMeters * hMeters : 0;
  const maxHealthy = isValid ? 24.9 * hMeters * hMeters : 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="iw-height"
            className="block text-sm font-medium text-[#17251E]"
          >
            Height (cm)
          </label>
          <input
            id="iw-height"
            type="number"
            inputMode="decimal"
            min={100}
            max={250}
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {heightErr ? (
            <p className="mt-1 text-xs text-rose-700">{heightErr}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="iw-gender"
            className="block text-sm font-medium text-[#17251E]"
          >
            Gender (Context)
          </label>
          <select
            id="iw-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as "female" | "male")}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setHeightCm("")}
          className="hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#17251E] hover:bg-[#0B3D2E]/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {isValid ? (
        <div className="rounded-2xl border border-[#0B3D2E]/15 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="rounded-xl bg-[#F8F7F1] p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#17251E]/60">
              Estimated Healthy Adult Weight Range (BMI 18.5 – 24.9)
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold text-[#0B3D2E]">
              {minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg
            </p>
          </div>

          <p className="text-xs leading-relaxed text-[#17251E]/70">
            There is no single perfect weight for everyone. A healthy weight depends on
            muscle mass, body frame, age, and overall wellness habits rather than one
            fixed number.
          </p>

          <div className="pt-2 border-t border-[#0B3D2E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#0B3D2E]">
              Work towards your personal goals sustainably
            </span>
            <BookConsultationButton
              label="Book Consultation"
              variant="primary"
              size="sm"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
