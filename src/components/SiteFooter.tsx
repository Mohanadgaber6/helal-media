import React from "react";
import Link from "next/link";
import { Locale } from "@/data/types";
import { BUSINESS_CONFIG, getCopy } from "@/data/content";
import { HelalLogo } from "./HelalLogo";

export function SiteFooter({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const { email, phones, socials } = BUSINESS_CONFIG;

  const navLinks = [
    { label: copy.nav.home, href: `/${lang}` },
    { label: copy.nav.about, href: `/${lang}#about` },
    { label: copy.nav.work, href: `/${lang}/work` },
    { label: copy.nav.services, href: `/${lang}/services` },
    { label: copy.nav.contact, href: `/${lang}/contact` },
  ];

  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-white/10 bg-obsidian text-alabaster"
    >
      {/* Subtle top brand gradient accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brandPurple/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Three-Column Desktop Grid (Naturally flips in RTL because of dir="rtl" on document/container) */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          {/* Column 1 (LEFT in EN, RIGHT in AR): Official Logo + Tagline */}
          <div className="flex flex-col items-start space-y-5">
            <Link
              href={`/${lang}`}
              aria-label="Helal Media Production"
              data-testid="footer-brand-logo"
              className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded-md"
            >
              <HelalLogo size="md" />
            </Link>
            <p
              dir="rtl"
              data-testid="footer-tagline"
              className="slogan-arabic-safe max-w-sm text-xl sm:text-2xl font-black text-brand-gradient"
            >
              {copy.footer.tagline}
            </p>
          </div>

          {/* Column 2 (CENTER): NAVIGATE */}
          <div className="flex flex-col items-start space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gradient">
              {copy.footer.navigateHeading}
            </h2>
            <ul className="flex flex-col space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm sm:text-base text-alabaster/85 transition-colors hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (RIGHT in EN, LEFT in AR): GET IN TOUCH */}
          <div className="flex flex-col items-start space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gradient">
              {copy.footer.getInTouchHeading}
            </h2>

            <div className="flex flex-col space-y-3 text-sm sm:text-base">
              <a
                href={`mailto:${email}`}
                dir="ltr"
                className="inline-block font-medium text-alabaster transition-colors hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded [unicode-bidi:isolate]"
              >
                {email}
              </a>

              <div className="flex flex-col space-y-2.5 pt-1">
                {phones.map((phone) => (
                  <div
                    key={phone.raw}
                    className="flex items-center gap-2 text-sm text-alabaster/90"
                  >
                    {/* Clickable Phone Action */}
                    <a
                      href={phone.telHref}
                      dir="ltr"
                      data-testid={`footer-phone-${phone.raw}`}
                      aria-label={`${lang === "ar" ? "اتصال هاتفي" : "Call"} ${phone.display}`}
                      className="group inline-flex items-center gap-2 transition-colors hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue rounded [unicode-bidi:isolate]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/5 text-brandBlue transition-all group-hover:border-brandBlue group-hover:bg-brandBlue/15">
                        <PhoneIcon />
                      </span>
                      <span className="font-mono text-xs sm:text-sm tracking-wide">
                        {phone.display}
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Follow us + Official Social Media Links */}
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-pewter mb-2.5">
                {copy.footer.followUs}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={socials.instagramLabel}
                  data-testid="footer-social-instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-alabaster transition-all duration-200 hover:border-brandPink hover:bg-brand-gradient-subtle hover:text-brandPink hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPink"
                >
                  <InstagramIcon />
                </a>

                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={socials.facebookLabel}
                  data-testid="footer-social-facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-alabaster transition-all duration-200 hover:border-brandBlue hover:bg-brand-gradient-subtle hover:text-brandBlue hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center text-xs sm:text-sm text-pewter">
          <p>{copy.footer.copyright}</p>
          <p className="font-medium tracking-wider text-alabaster/85">
            {copy.footer.signature}
          </p>
        </div>
      </div>
    </footer>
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
      className="h-3 w-3"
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
