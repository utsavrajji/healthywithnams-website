import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BRAND } from "@/lib/brand";

interface ContactPayload {
  fullName?: string;
  whatsapp?: string;
  email?: string;
  city?: string;
  goal?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = (body.fullName || "").trim();
    const whatsapp = (body.whatsapp || "").trim();
    const email = (body.email || "").trim();
    const city = (body.city || "").trim();
    const goal = (body.goal || "").trim();
    const message = (body.message || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const digitsOnly = whatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid 10–15 digit phone / WhatsApp number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!goal) {
      return NextResponse.json(
        { error: "Please select your primary wellness goal." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;
    const coachEmail = process.env.COACH_EMAIL || BRAND.email;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          code: "SMTP_NOT_CONFIGURED",
          error:
            "Email server credentials (SMTP_USER / SMTP_PASS) are not configured yet. Please send your consultation details directly on WhatsApp.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const plainText = [
      `New Consultation Enquiry — ${BRAND.name}`,
      `----------------------------------------`,
      `Name: ${fullName}`,
      `Phone / WhatsApp: ${whatsapp}`,
      `Email: ${email || "Not provided"}`,
      `City: ${city || "Not provided"}`,
      `Primary Goal: ${goal}`,
      `Message: ${message || "No additional notes"}`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d9e2dc; border-radius: 16px; overflow: hidden; background: #ffffff;">
        <div style="background: #0B3D2E; color: #ffffff; padding: 20px 24px;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #8CF665;">${BRAND.name}</p>
          <h2 style="margin: 6px 0 0; font-size: 20px;">New Consultation Enquiry</h2>
        </div>
        <div style="padding: 24px; color: #17251E; font-size: 14px; line-height: 1.6;">
          <p style="margin: 0 0 12px;">Hello ${escapeHtml(BRAND.shortCoachName)}, you received a new consultation enquiry from your website:</p>
          <table style="width: 100%; border-collapse: collapse; background: #F8F7F1; border-radius: 10px;">
            <tr><td style="padding: 10px 14px; font-weight: bold; width: 150px;">Name</td><td style="padding: 10px 14px;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 10px 14px; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 10px 14px;">${escapeHtml(whatsapp)}</td></tr>
            <tr><td style="padding: 10px 14px; font-weight: bold;">Email</td><td style="padding: 10px 14px;">${escapeHtml(email || "Not provided")}</td></tr>
            <tr><td style="padding: 10px 14px; font-weight: bold;">City</td><td style="padding: 10px 14px;">${escapeHtml(city || "Not provided")}</td></tr>
            <tr><td style="padding: 10px 14px; font-weight: bold;">Primary Goal</td><td style="padding: 10px 14px;">${escapeHtml(goal)}</td></tr>
            <tr><td style="padding: 10px 14px; font-weight: bold; vertical-align: top;">Notes</td><td style="padding: 10px 14px;">${escapeHtml(message || "No additional notes").replace(/\n/g, "<br/>")}</td></tr>
          </table>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${BRAND.name} Website" <${smtpUser}>`,
      to: coachEmail,
      ...(email ? { replyTo: email } : {}),
      subject: `New Wellness Consultation Enquiry (${goal}) — ${fullName}`,
      text: plainText,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send contact email via Nodemailer:", error);
    return NextResponse.json(
      {
        error:
          "Could not send email right now. Please continue directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
