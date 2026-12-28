"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, WELLNESS_SERVICES, getWhatsAppUrl } from "@/lib/brand";

interface FormState {
  fullName: string;
  whatsapp: string;
  email: string;
  city: string;
  goal: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function GetInTouchSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    whatsapp: "",
    email: "",
    city: "",
    goal: WELLNESS_SERVICES[0].title,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverNotice, setServerNotice] = useState<{
    type: "sent" | "fallback";
    text: string;
  } | null>(null);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Please enter your name.";
    }
    const digits = data.whatsapp.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.whatsapp = "Enter a valid 10–15 digit phone number.";
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    return next;
  };

  const buildWhatsAppSummary = (data: FormState) =>
    [
      `Hello Namrata, I filled out the consultation form on HEALTHYWITHNAMS.`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.whatsapp.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : "",
      data.city.trim() ? `City: ${data.city.trim()}` : "",
      `Primary Goal: ${data.goal}`,
      data.message.trim() ? `About Me: ${data.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerNotice(null);

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const waUrl = getWhatsAppUrl(buildWhatsAppSummary(form));
    // Open WhatsApp synchronously inside user gesture so mobile Safari/Chrome won't block it
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; code?: string };

      if (res.ok && json.ok) {
        setServerNotice({
          type: "sent",
          text: `Thank you, ${form.fullName.trim()}! Your enquiry email has been sent to ${BRAND.shortCoachName} (${BRAND.email})${
            opened ? " and WhatsApp opened in a new window." : "."
          }`,
        });
      } else {
        setServerNotice({
          type: "fallback",
          text:
            json.error ||
            "WhatsApp was triggered with your details. Note: SMTP email credentials are not configured on the server yet.",
        });
      }
    } catch {
      setServerNotice({
        type: "fallback",
        text: "WhatsApp was triggered with your details, though the email server could not be reached right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="get-in-touch"
      aria-labelledby="get-in-touch-heading"
      className="bg-[#073B2C] py-12 text-[#F8F7F1] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Contact Column */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <span className="inline-flex items-center rounded-full border border-[#8CF665]/35 bg-[#0B3D2E] px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#8CF665]">
              Get in Touch
            </span>

            <h2
              id="get-in-touch-heading"
              className="font-serif text-2xl font-semibold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Ready to Become{" "}
              <span className="text-[#8CF665]">Healthy &amp; Happy?</span>
            </h2>

            <p className="text-xs sm:text-base leading-relaxed text-[#F8F7F1]/80">
              Take the first step towards your fitness goals. Book your free
              consultation with{" "}
              <strong className="font-medium text-white">
                {BRAND.coachName}
              </strong>{" "}
              today.
            </p>

            <ul className="space-y-3.5 pt-1 text-sm">
              <li className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0B3D2E] text-[#8CF665] shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-[#8CF665] transition-colors"
                  >
                    {BRAND.whatsappNumberDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0B3D2E] text-[#8CF665] shadow-sm">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="break-all font-medium text-white hover:text-[#8CF665] transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0B3D2E] text-[#8CF665] shadow-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C8A44D]">
                    Location
                  </p>
                  <p className="font-medium text-white">{BRAND.location}</p>
                </div>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hwn-btn-interactive inline-flex min-h-[38px] items-center rounded-full border border-white/20 bg-[#0B3D2E] px-4 py-1.5 text-xs font-medium text-white hover:border-[#8CF665] hover:text-[#8CF665]"
              >
                Instagram
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hwn-btn-interactive inline-flex min-h-[38px] items-center rounded-full border border-white/20 bg-[#0B3D2E] px-4 py-1.5 text-xs font-medium text-white hover:border-[#8CF665] hover:text-[#8CF665]"
              >
                Facebook
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#8CF665]/40 bg-[#0B3D2E] px-4 py-1.5 text-xs font-medium text-[#8CF665] hover:bg-[#8CF665] hover:text-[#073B2C]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="hwn-card-shadow rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-[#F8F7F1] p-5 text-[#17251E] sm:p-8 lg:p-10">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B3D2E]">
                Book Free Consultation
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#17251E]/75">
                Fill out the quick form below to email {BRAND.shortCoachName} directly,
                or continue on WhatsApp anytime.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label
                      htmlFor="git-name"
                      className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Your Name
                    </label>
                    <input
                      id="git-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                    />
                    {errors.fullName ? (
                      <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="git-phone"
                      className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Phone Number
                    </label>
                    <input
                      id="git-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                    />
                    {errors.whatsapp ? (
                      <p className="mt-1 text-xs text-rose-700">{errors.whatsapp}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="git-city"
                      className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Your City
                    </label>
                    <input
                      id="git-city"
                      type="text"
                      placeholder="e.g. Pune"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="git-goal"
                      className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                    >
                      Primary Goal
                    </label>
                    <select
                      id="git-goal"
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                    >
                      {WELLNESS_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="git-email"
                    className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="git-email"
                    type="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="git-notes"
                    className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]/80"
                  >
                    Tell Us About Yourself (Optional)
                  </label>
                  <textarea
                    id="git-notes"
                    rows={3}
                    placeholder="Share your current lifestyle, schedule, or fitness goals..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#17251E] focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
                  />
                </div>

                {serverNotice ? (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 text-xs sm:text-sm space-y-3 ${
                      serverNotice.type === "sent"
                        ? "border-[#0B3D2E]/25 bg-[#8CF665]/25 text-[#073B2C]"
                        : "border-[#C8A44D]/45 bg-white text-[#17251E]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3D2E]"
                        aria-hidden="true"
                      />
                      <p>{serverNotice.text}</p>
                    </div>
                    <a
                      href={getWhatsAppUrl(buildWhatsAppSummary(form))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hwn-btn-interactive inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-4 py-2 text-xs font-medium text-white hover:bg-[#073B2C]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#8CF665]" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                  </div>
                ) : null}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group hwn-btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3.5 text-xs sm:text-sm font-medium text-white hover:bg-[#073B2C] disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending &amp; Opening WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4 text-[#8CF665] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                        <span>Send to Coach Namrata</span>
                        <Send className="h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
