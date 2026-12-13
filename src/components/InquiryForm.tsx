"use client";

import React, { useState } from "react";
import { Locale } from "@/data/types";
import { CONTACT_DROPDOWN_SERVICES, getCopy } from "@/data/content";

const WHATSAPP_BUSINESS_NUMBER = "201055515576";

function buildWhatsAppMessage({
  lang,
  name,
  phone,
  email,
  serviceLabel,
  project,
}: {
  lang: Locale;
  name: string;
  phone: string;
  email: string;
  serviceLabel: string;
  project: string;
}): string {
  if (lang === "ar") {
    const lines = [
      "مرحبًا هلال ميديا،",
      "أرغب في إرسال استفسار جديد:",
      "",
      `الاسم: ${name}`,
      ...(phone ? [`رقم الهاتف: ${phone}`] : []),
      `البريد الإلكتروني: ${email}`,
      ...(serviceLabel ? [`الخدمة / الموضوع: ${serviceLabel}`] : []),
      "الرسالة:",
      project,
    ];
    return lines.join("\n");
  }

  const lines = [
    "Hello Helal Media,",
    "I would like to submit an inquiry:",
    "",
    `Name: ${name}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    `Email: ${email}`,
    ...(serviceLabel ? [`Subject / Service: ${serviceLabel}`] : []),
    "Message:",
    project,
  ];
  return lines.join("\n");
}

export function InquiryForm({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const f = copy.contactPage.form;

  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [project, setProject] = useState("");

  // Hidden honeypot
  const [honeypot, setHoneypot] = useState("");

  // Submission states
  const [status, setStatus] = useState<"idle" | "whatsapp_ready">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");
  const [popupBlocked, setPopupBlocked] = useState<boolean>(false);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    project?: string;
  }>({});

  const validateClient = () => {
    const errs: { name?: string; email?: string; project?: string } = {};
    if (!name.trim()) {
      errs.name = f.validation.nameRequired;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errs.email = f.validation.emailRequired;
    }
    if (!project.trim()) {
      errs.project = f.validation.projectRequired;
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateClient()) {
      return;
    }

    // Ignore automated bot submissions silently
    if (honeypot.trim().length > 0) {
      return;
    }

    const selectedServiceObj = CONTACT_DROPDOWN_SERVICES.find(
      (srv) => srv.title.en === service
    );
    const serviceDisplay = selectedServiceObj
      ? selectedServiceObj.title[lang]
      : service.trim();

    const formattedMessage = buildWhatsAppMessage({
      lang,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceLabel: serviceDisplay,
      project: project.trim(),
    });

    const targetUrl = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setWhatsappUrl(targetUrl);

    let wasBlocked = false;
    try {
      const opened = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (!opened || opened.closed || typeof opened.closed === "undefined") {
        wasBlocked = true;
      }
    } catch {
      wasBlocked = true;
    }

    setPopupBlocked(wasBlocked);
    setStatus("whatsapp_ready");
  };

  return (
    <div
      data-testid="inquiry-form-container"
      className="rounded-3xl border border-white/12 bg-gradient-to-b from-slateStudio to-carbon p-7 sm:p-10 lg:p-12 shadow-2xl"
    >
      {status === "whatsapp_ready" ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="contact-form-whatsapp-ready"
          className="flex min-h-[420px] flex-col items-center justify-center text-center space-y-6 py-12"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366]/20 border border-[#25D366]/50 text-2xl text-[#25D366] shadow-[0_0_28px_rgba(37,211,102,0.22)]">
            ✓
          </div>
          <h2
            className={`font-bold text-alabaster max-w-lg ${
              lang === "ar"
                ? "font-arabic text-2xl sm:text-3xl leading-relaxed"
                : "font-display text-2xl sm:text-3xl"
            }`}
          >
            {f.whatsappReadyMessage}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-pewter">
            {popupBlocked ? f.whatsappPopupBlockedNote : f.whatsappFallbackNote}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="whatsapp-fallback-link"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-bold text-alabaster shadow-brandGlow transition-all duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
            >
              <span>{f.openWhatsappButton}</span>
              <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setPopupBlocked(false);
              }}
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-alabaster transition hover:border-brandBlue hover:text-brandBlue"
            >
              {f.sendAnother}
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          data-testid="contact-inquiry-form"
          className="space-y-6"
        >
          {/* Field 1: Your name (Required) */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-alabaster mb-2"
            >
              {f.nameLabel} <span className="text-brandPink">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              placeholder={f.namePlaceholder}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "err-name" : undefined}
              data-testid="input-name"
              className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-base text-alabaster placeholder:text-pewter/50 transition focus:border-brandBlue focus:outline-none focus:ring-2 focus:ring-brandPurple/40"
            />
            {fieldErrors.name && (
              <p
                id="err-name"
                role="alert"
                data-testid="error-name"
                className="mt-1.5 text-xs font-medium text-brandOrange"
              >
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Field 2: Phone number (Optional) */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-alabaster mb-2"
            >
              {f.phoneLabel}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={f.phonePlaceholder}
              data-testid="input-phone"
              className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-base text-alabaster placeholder:text-pewter/50 transition focus:border-brandBlue focus:outline-none focus:ring-2 focus:ring-brandPurple/40 text-start"
            />
          </div>

          {/* Field 3: Email address (Required) */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-alabaster mb-2"
            >
              {f.emailLabel} <span className="text-brandPink">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              dir="ltr"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder={f.emailPlaceholder}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "err-email" : undefined}
              data-testid="input-email"
              className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-base text-alabaster placeholder:text-pewter/50 transition focus:border-brandBlue focus:outline-none focus:ring-2 focus:ring-brandPurple/40 text-start"
            />
            {fieldErrors.email && (
              <p
                id="err-email"
                role="alert"
                data-testid="error-email"
                className="mt-1.5 text-xs font-medium text-brandOrange"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Field 3: Service of interest (Custom-styled accessible dropdown/select, Optional, Exact 8 values) */}
          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-semibold text-alabaster mb-2"
            >
              {f.serviceLabel}
            </label>
            <div className="relative">
              <select
                id="contact-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                data-testid="select-service"
                className="w-full appearance-none rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 pe-11 text-base text-alabaster transition focus:border-brandBlue focus:outline-none focus:ring-2 focus:ring-brandPurple/40"
              >
                <option value="" className="bg-obsidian text-pewter">
                  {f.servicePlaceholder}
                </option>
                {CONTACT_DROPDOWN_SERVICES.map((srv) => (
                  <option
                    key={srv.id}
                    value={srv.title.en}
                    className="bg-obsidian text-alabaster"
                  >
                    {srv.title[lang]}
                  </option>
                ))}
              </select>

              {/* Visible Chevron / Arrow */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 flex items-center text-brandBlue ${
                  lang === "ar" ? "left-4" : "right-4"
                }`}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>

          {/* Field 4: Tell us about your project (Multiline textarea, Required) */}
          <div>
            <label
              htmlFor="contact-project"
              className="block text-sm font-semibold text-alabaster mb-2"
            >
              {f.projectLabel} <span className="text-brandPink">*</span>
            </label>
            <textarea
              id="contact-project"
              name="project"
              rows={5}
              required
              value={project}
              onChange={(e) => {
                setProject(e.target.value);
                if (fieldErrors.project) {
                  setFieldErrors((prev) => ({ ...prev, project: undefined }));
                }
              }}
              placeholder={f.projectPlaceholder}
              aria-invalid={Boolean(fieldErrors.project)}
              aria-describedby={fieldErrors.project ? "err-project" : undefined}
              data-testid="textarea-project"
              className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-base text-alabaster placeholder:text-pewter/50 transition focus:border-brandBlue focus:outline-none focus:ring-2 focus:ring-brandPurple/40"
            />
            {fieldErrors.project && (
              <p
                id="err-project"
                role="alert"
                data-testid="error-project"
                className="mt-1.5 text-xs font-medium text-brandOrange"
              >
                {fieldErrors.project}
              </p>
            )}
          </div>

          {/* Hidden Honeypot for Anti-Spam (Not visible to users) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
          >
            <label htmlFor="company_website">Company Website</label>
            <input
              id="company_website"
              name="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            data-testid="contact-submit-button"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-gradient px-8 py-4 text-base font-bold text-alabaster shadow-brandGlow transition-all duration-200 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            <span>{f.submitButton}</span>
            <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
          </button>
        </form>
      )}
    </div>
  );
}
