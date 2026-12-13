import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy, isValidLocale } from "@/data/content";
import { buildPageMetadata } from "@/lib/seo";
import { ContactDetails } from "@/components/ContactDetails";
import { InquiryForm } from "@/components/InquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata(lang, "contact", "contact");
}

export default async function ContactRoute({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const copy = getCopy(lang);

  return (
    <section
      data-testid="contact-page"
      className="relative bg-obsidian py-16 sm:py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_20%,rgba(129,69,202,0.14),rgba(20,172,243,0.06),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Top Editorial Contact Header */}
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block rounded-full border border-brandBlue/40 bg-brand-gradient-subtle px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brandBlue">
              {copy.nav.contact}
            </span>
            <span
              dir="rtl"
              data-testid="contact-slogan-ar"
              className="slogan-arabic-safe text-lg sm:text-xl font-black text-brand-gradient"
            >
              التسويق ملوش كتالوج
            </span>
          </div>

          <h1
            data-testid="contact-hero-headline"
            className={`font-bold text-alabaster ${
              lang === "ar"
                ? "font-arabic text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.24]"
                : "font-display text-3xl sm:text-5xl lg:text-[3.65rem] leading-[1.08] tracking-tight"
            }`}
          >
            <span>{copy.contactPage.heroPrefix}</span>
            <span
              data-testid="contact-accent-catalog"
              className="text-brand-gradient relative inline-block pb-1"
            >
              {copy.contactPage.heroAccent}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-brand-gradient opacity-80"
              />
            </span>
            <span>{copy.contactPage.heroSuffix}</span>
          </h1>

          <p
            data-testid="contact-supporting-copy"
            className="max-w-xl text-base sm:text-xl leading-relaxed text-pewter"
          >
            {copy.contactPage.supportingCopy}
          </p>
        </div>

        {/* Contact Form FIRST in DOM, Tab, and Visual Order; Contact Information Cards SECOND */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <InquiryForm lang={lang} />
          </div>
          <div className="lg:col-span-5">
            <ContactDetails lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
