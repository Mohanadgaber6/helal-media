import React from "react";
import { Locale } from "@/data/types";
import { BUSINESS_CONFIG, getCopy } from "@/data/content";

export function ContactDetails({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const { email, phones, socials } = BUSINESS_CONFIG;

  return (
    <div
      data-testid="contact-details"
      className="flex flex-col space-y-5"
    >
      {/* 1. Dedicated Email Card */}
      <div
        data-testid="contact-card-email"
        className="rounded-2xl border border-white/12 bg-slateStudio p-6 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-colors hover:border-brandBlue/45"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brandBlue/35 bg-brandBlue/10 text-brandBlue">
            <EmailIcon />
          </span>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gradient">
            {copy.contactPage.infoLabels.email}
          </h2>
        </div>
        <a
          href={`mailto:${email}`}
          dir="ltr"
          data-testid="contact-email-link"
          className="inline-block font-sans text-lg sm:text-xl font-bold tracking-tight text-alabaster transition hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded [unicode-bidi:isolate] break-all"
        >
          {email}
        </a>
      </div>

      {/* 2. Dedicated Phone Numbers Card (Standard Phone Dialing Only — Inline Green WhatsApp Icon Removed) */}
      <div
        data-testid="contact-card-phones"
        className="rounded-2xl border border-white/12 bg-slateStudio p-6 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-colors hover:border-brandPurple/45"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brandPurple/35 bg-brandPurple/10 text-brandBlue">
            <PhoneIcon />
          </span>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gradient">
            {copy.contactPage.infoLabels.phone}
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {phones.map((phone) => (
            <div
              key={phone.raw}
              className="flex items-center rounded-xl border border-white/12 bg-carbon px-4 py-3 shadow-sm transition hover:border-brandBlue/50"
            >
              <a
                href={phone.telHref}
                dir="ltr"
                data-testid={`contact-phone-${phone.raw}`}
                aria-label={`${lang === "ar" ? "اتصال هاتفي" : "Call"} ${phone.display}`}
                className="group inline-flex w-full items-center gap-3 text-sm sm:text-base font-bold text-alabaster transition hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue [unicode-bidi:isolate]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-brandBlue transition group-hover:border-brandBlue group-hover:bg-brandBlue/15">
                  <PhoneIcon />
                </span>
                <span className="font-mono">{phone.display}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Dedicated Social Media Card */}
      <div
        data-testid="contact-card-socials"
        className="rounded-2xl border border-white/12 bg-slateStudio p-6 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-colors hover:border-brandPink/45"
      >
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gradient mb-4">
          {copy.contactPage.infoLabels.followUs}
        </h2>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socials.instagramLabel}
            data-testid="contact-social-instagram"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-carbon px-5 py-2.5 text-xs sm:text-sm font-semibold text-alabaster transition-all duration-200 hover:border-brandPink hover:bg-brand-gradient-subtle hover:text-brandPink hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPink"
          >
            <InstagramIcon />
            <span>{lang === "ar" ? "إنستجرام" : "Instagram"}</span>
          </a>

          <a
            href={socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socials.facebookLabel}
            data-testid="contact-social-facebook"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-carbon px-5 py-2.5 text-xs sm:text-sm font-semibold text-alabaster transition-all duration-200 hover:border-brandBlue hover:bg-brand-gradient-subtle hover:text-brandBlue hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
          >
            <FacebookIcon />
            <span>{lang === "ar" ? "فيسبوك" : "Facebook"}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M15 3H12.5C10.567 3 9 4.567 9 6.5V10H6.5V14H9V21H13V14H16L16.8 10H13V6.8C13 6.358 13.358 6 13.8 6H16.8V3H15Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path
        d="M5 4H9L11 9L8.5 10.5C9.57 12.67 11.33 14.43 13.5 15.5L15 13L20 15V19C20 19.55 19.55 20 19 20C10.72 20 4 13.28 4 5C4 4.45 4.45 4 5 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
