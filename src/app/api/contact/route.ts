import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BUSINESS_CONFIG, CONTACT_DROPDOWN_SERVICES } from "@/data/content";

// Bounded in-memory rate limit store per IP (per-instance; pair with Cloudflare WAF Rate Limiting Rules in multi-instance production)
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 6;
const MAX_RATE_LIMIT_ENTRIES = 2000;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const ALLOWED_SERVICES = new Set(
  CONTACT_DROPDOWN_SERVICES.map((s) => s.title.en)
);

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function sanitizeMultilineText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function sanitizeHeaderValue(input: string, maxLength: number): string {
  return input
    .replace(/[\r\n\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/`/g, "&#96;")
    .replace(/\//g, "&#x2F;");
}

function resolveClientIp(req: NextRequest): string {
  // Only trust cf-connecting-ip when Cloudflare proxy verification is explicitly enabled and cf-ray is present
  const trustCloudflare = process.env.TRUST_CLOUDFLARE_PROXY === "true";
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  const cfRay = req.headers.get("cf-ray")?.trim();
  if (trustCloudflare && cfIp && cfRay) {
    return cfIp.slice(0, 64);
  }

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp.slice(0, 64);
  }

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  return "local";
}

function checkRateLimit(ip: string, now: number): { allowed: boolean } {
  const existing = rateLimitMap.get(ip);
  if (existing) {
    if (now < existing.resetAt) {
      if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
        return { allowed: false };
      }
      existing.count += 1;
      return { allowed: true };
    }
    rateLimitMap.delete(ip);
  }

  // Prune only expired entries when approaching capacity; never evict active entries to prevent bypass
  if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [key, entry] of rateLimitMap.entries()) {
      if (now >= entry.resetAt) {
        rateLimitMap.delete(key);
      }
    }
    if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
      return { allowed: false };
    }
  }

  rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  return { allowed: true };
}

export async function POST(req: NextRequest) {
  try {
    const ip = resolveClientIp(req);
    const { allowed } = checkRateLimit(ip, Date.now());
    if (!allowed) {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "RATE_LIMITED",
          error: "Too many inquiries submitted recently. Please wait a moment.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "INVALID_PAYLOAD",
          error: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    // Check honeypot
    if (body.company_website && String(body.company_website).trim().length > 0) {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "SPAM_REJECTED",
          error: "Submission rejected.",
        },
        { status: 400 }
      );
    }

    const name = sanitizeHeaderValue(
      sanitizeMultilineText(body.name, 140),
      140
    );
    const email = sanitizeHeaderValue(
      sanitizeMultilineText(body.email, 180),
      180
    );
    const service = sanitizeHeaderValue(
      sanitizeMultilineText(body.service, 100),
      100
    );
    const project = sanitizeMultilineText(body.project, 4000);
    const lang = body.lang === "ar" ? "ar" : "en";

    if (!name || !email || !STRICT_EMAIL_REGEX.test(email) || !project) {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "VALIDATION_FAILED",
          error:
            lang === "ar"
              ? "يرجى التأكد من ملء جميع الحقول المطلوبة بشكل صحيح."
              : "Please complete all required fields with valid information.",
        },
        { status: 422 }
      );
    }

    if (service && !ALLOWED_SERVICES.has(service)) {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "INVALID_SERVICE",
          error: "Selected service is not recognized.",
        },
        { status: 422 }
      );
    }

    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || BUSINESS_CONFIG.email;

    const formattedDate = new Date().toLocaleString("en-US", {
      timeZone: "Africa/Cairo",
      dateStyle: "full",
      timeStyle: "long",
    });

    const emailSubject = sanitizeHeaderValue(
      `[Helal Media Inquiry] ${name}${service ? ` — ${service}` : ""}`,
      200
    );
    const safeReplyToName = sanitizeHeaderValue(name.replace(/["<>\\]/g, ""), 120);

    const textBody = [
      `New Project Inquiry — Helal Media Production`,
      `============================================`,
      `Date & Time: ${formattedDate} (Cairo Time)`,
      `Customer Name: ${name}`,
      `Customer Email: ${email}`,
      `Selected Service: ${service || "Not specified (Optional)"}`,
      `Website Language: ${lang.toUpperCase()}`,
      ``,
      `Project Description:`,
      `--------------------------------------------`,
      project,
      `============================================`,
      `Recipient: ${receiverEmail}`,
    ].join("\n");

    const escapedDate = escapeHtml(formattedDate);
    const escapedName = escapeHtml(name);
    const escapedEmail = escapeHtml(email);
    const escapedService = escapeHtml(service || "Not specified (Optional)");
    const escapedLang = escapeHtml(lang.toUpperCase());
    const escapedProject = escapeHtml(project);
    const escapedReceiver = escapeHtml(receiverEmail);

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Project Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0b0b0e; color: #ffffff; padding: 24px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #151519; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; overflow: hidden;">
    <div style="background: linear-gradient(110deg, #14ACF3 0%, #8145CA 35%, #F3398D 68%, #FF7538 100%); padding: 3px;">
      <div style="background-color: #0d0d10; padding: 24px; text-align: center;">
        <h1 style="color: #ffffff; font-size: 20px; font-weight: 700; margin: 0; letter-spacing: 1px;">HELAL MEDIA PRODUCTION</h1>
        <p style="color: #b7b7bf; font-size: 13px; margin: 6px 0 0 0; text-transform: uppercase; letter-spacing: 2px;">New Client Project Inquiry</p>
      </div>
    </div>
    <div style="padding: 28px;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px; width: 140px;">Submission Time</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #ffffff; font-size: 14px; font-weight: 500;">${escapedDate}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px;">Customer Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #ffffff; font-size: 15px; font-weight: 600;">${escapedName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px;">Customer Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08);"><a href="mailto:${escapedEmail}" style="color: #14ACF3; text-decoration: none; font-weight: 500;">${escapedEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px;">Selected Service</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #F3398D; font-size: 14px; font-weight: 600;">${escapedService}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px;">Website Locale</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #b7b7bf; font-size: 13px;">${escapedLang}</td>
        </tr>
      </table>

      <div style="margin-top: 20px;">
        <h3 style="color: #14ACF3; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 12px 0;">Project Description</h3>
        <div style="background-color: #0b0b0e; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 18px; color: #ffffff; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapedProject}</div>
      </div>
    </div>
    <div style="background-color: #0d0d10; padding: 16px 28px; text-align: center; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #71717a;">
      Sent automatically from Helal Media Production Contact Form to ${escapedReceiver}
    </div>
  </div>
</body>
</html>
    `;

    // 1. Check Resend / Transactional API Keys if configured
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Helal Media Inquiries <onboarding@resend.dev>",
          to: [receiverEmail],
          reply_to: email,
          subject: emailSubject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json(
          { ok: true, delivered: true, transport: "resend" },
          { status: 200 }
        );
      }
      console.error(
        "[Contact API] Resend API error:",
        await resendRes.text().catch(() => "")
      );
    }

    // 2. Check Webhook / CRM integration if configured
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CONTACT_WEBHOOK_SECRET
            ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }
            : {}),
        },
        body: JSON.stringify({
          brand: BUSINESS_CONFIG.brandName,
          destination: receiverEmail,
          name,
          email,
          service: service || "Not specified",
          project,
          lang,
          submittedAt: new Date().toISOString(),
          formattedDate,
          subject: emailSubject,
          text: textBody,
        }),
      });

      if (!whRes.ok) {
        console.error(
          "[Contact API] Webhook delivery failed with status",
          whRes.status
        );
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            code: "DELIVERY_FAILED",
            error:
              lang === "ar"
                ? "تعذر تسليم الرسالة عبر الخادم. يرجى المحاولة مرة أخرى لاحقاً."
                : "Could not deliver inquiry at this time. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, delivered: true, transport: "webhook" },
        { status: 200 }
      );
    }

    // 3. Check SMTP Transport (Gmail App Password, Custom SMTP, etc.)
    const smtpHost =
      process.env.SMTP_HOST ||
      (process.env.GMAIL_USER ? "smtp.gmail.com" : undefined);
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const smtpPort = Number(
      process.env.SMTP_PORT || (smtpHost === "smtp.gmail.com" ? 465 : 587)
    );
    const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from:
          process.env.SMTP_FROM_EMAIL ||
          `"Helal Media Inquiries" <${smtpUser}>`,
        to: receiverEmail,
        replyTo: safeReplyToName ? `"${safeReplyToName}" <${email}>` : email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json(
        { ok: true, delivered: true, transport: "smtp" },
        { status: 200 }
      );
    }

    // 4. Honest Configuration Blocker (without exposing internal/receiver email in payload)
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "TRANSPORT_UNCONFIGURED",
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "INTERNAL_ERROR",
        error: "An error occurred while dispatching the message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
