"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { BRAND, WELLNESS_SERVICES, getWhatsAppUrl } from "@/lib/brand";

interface FormDataState {
  fullName: string;
  whatsapp: string;
  email: string;
  goal: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormDataState, string>>;

export function ContactEnquiryForm() {
  const [form, setForm] = useState<FormDataState>({
    fullName: "",
    whatsapp: "",
    email: "",
    goal: WELLNESS_SERVICES[0].title,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    data: FormDataState;
    emailSent: boolean;
    notice: string;
  } | null>(null);

  const validate = (data: FormDataState): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const digitsOnly = data.whatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      next.whatsapp = "Please enter a valid 10–15 digit WhatsApp number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.goal.trim()) {
      next.goal = "Please select your main wellness goal.";
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = "Please share a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const waUrl = getWhatsAppUrl(buildCustomWhatsAppMessage(form));
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (res.ok && json.ok) {
        setSubmitResult({
          data: { ...form },
          emailSent: true,
          notice: `Thank you, ${form.fullName.trim()}. Your enquiry email has been sent directly to ${BRAND.shortCoachName} (${BRAND.email}). You can also continue the conversation on WhatsApp below.`,
        });
      } else {
        setSubmitResult({
          data: { ...form },
          emailSent: false,
          notice:
            json.error ||
            "Your enquiry is validated and ready, though SMTP email credentials are not configured yet. Please tap below to send directly via WhatsApp or your email app.",
        });
      }
    } catch {
      setSubmitResult({
        data: { ...form },
        emailSent: false,
        notice:
          "Could not reach the email server right now. Please tap below to send your enquiry straight to Namrata on WhatsApp or via your email app.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const buildCustomWhatsAppMessage = (data: FormDataState) =>
    [
      `Hello Namrata, I filled out the enquiry form on HEALTHYWITHNAMS.`,
      `Name: ${data.fullName.trim()}`,
      `WhatsApp: ${data.whatsapp.trim()}`,
      `Email: ${data.email.trim()}`,
      `Main Wellness Goal: ${data.goal}`,
      `Message: ${data.message.trim()}`,
    ].join("\n");

  const buildMailtoHref = (data: FormDataState) => {
    const subject = encodeURIComponent(
      `Consultation Enquiry (${data.goal}) — ${data.fullName.trim()}`
    );
    const body = encodeURIComponent(buildCustomWhatsAppMessage(data));
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  if (submitResult) {
    const { data, emailSent, notice } = submitResult;
    return (
      <div className="hwn-card-shadow rounded-3xl border border-[#0B3D2E]/20 bg-white p-5 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8CF665]/35 text-[#073B2C]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B3D2E]">
              {emailSent
                ? "Consultation Email Sent Successfully"
                : "Your Enquiry Is Ready to Send"}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#17251E]/75">
              {notice}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F1] p-4 text-sm text-[#17251E] space-y-1.5 border border-[#0B3D2E]/10 break-words">
          <p>
            <strong className="font-medium text-[#0B3D2E]">Name:</strong>{" "}
            {data.fullName.trim()}
          </p>
          <p>
            <strong className="font-medium text-[#0B3D2E]">WhatsApp:</strong>{" "}
            {data.whatsapp.trim()}
          </p>
          <p>
            <strong className="font-medium text-[#0B3D2E]">Email:</strong>{" "}
            {data.email.trim()}
          </p>
          <p>
            <strong className="font-medium text-[#0B3D2E]">Goal:</strong>{" "}
            {data.goal}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={getWhatsAppUrl(buildCustomWhatsAppMessage(data))}
            target="_blank"
            rel="noopener noreferrer"
            className="hwn-btn-interactive inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#073B2C]"
          >
            <MessageCircle className="h-4 w-4 text-[#8CF665]" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
          <a
            href={buildMailtoHref(data)}
            className="hwn-btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0B3D2E]/25 bg-white px-5 py-3.5 text-sm font-medium text-[#0B3D2E] hover:bg-[#F8F7F1]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open Email App</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitResult(null)}
          className="hwn-btn-interactive inline-flex min-h-[36px] items-center rounded-full border border-[#0B3D2E]/20 bg-white px-4 py-1.5 text-xs font-medium text-[#0B3D2E] hover:bg-[#F8F7F1]"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="hwn-card-shadow rounded-3xl border border-[#0B3D2E]/15 bg-white p-5 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#0B3D2E]">
          Send a Consultation Enquiry
        </h2>
        <p className="mt-1 text-sm text-[#17251E]/75">
          Share your wellness goal below to send an email directly to{" "}
          {BRAND.shortCoachName} and continue on WhatsApp.
        </p>
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#17251E]">
          Full Name
        </label>
        <input
          id="contact-name"
          name="fullName"
          type="text"
          required
          placeholder="Your full name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#0B3D2E]/20 bg-[#F8F7F1]/50 px-4 py-3 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
        />
        {errors.fullName ? (
          <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-whatsapp"
            className="block text-sm font-medium text-[#17251E]"
          >
            WhatsApp Number
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#0B3D2E]/20 bg-[#F8F7F1]/50 px-4 py-3 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {errors.whatsapp ? (
            <p className="mt-1 text-xs text-rose-700">{errors.whatsapp}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#17251E]">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#0B3D2E]/20 bg-[#F8F7F1]/50 px-4 py-3 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="contact-goal" className="block text-sm font-medium text-[#17251E]">
          Main Wellness Goal
        </label>
        <select
          id="contact-goal"
          name="goal"
          value={form.goal}
          onChange={(e) => setForm({ ...form, goal: e.target.value })}
          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#0B3D2E]/20 bg-[#F8F7F1]/50 px-4 py-3 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
        >
          {WELLNESS_SERVICES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
        {errors.goal ? (
          <p className="mt-1 text-xs text-rose-700">{errors.goal}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#17251E]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell Namrata a bit about your current routine or wellness goals..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-[#0B3D2E]/20 bg-[#F8F7F1]/50 px-4 py-3 text-base sm:text-sm text-[#17251E] focus:border-[#0B3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8CF665]/60"
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-rose-700">{errors.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group hwn-btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#073B2C] disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Consultation Enquiry...</span>
          </>
        ) : (
          <>
            <span>Send Consultation Enquiry</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
