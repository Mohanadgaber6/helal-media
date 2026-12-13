import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale, SUPPORTED_LOCALES } from "@/data/content";
import { Locale } from "@/data/types";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroOverlay } from "@/components/IntroOverlay";
import { LocaleDocumentSync } from "@/components/LocaleDocumentSync";
import { SoundProvider } from "@/components/SoundProvider";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FloatingSectionNav } from "@/components/FloatingSectionNav";
import { InteractiveMotionLayer } from "@/components/InteractiveMotionLayer";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isValidLocale(rawLang)) {
    notFound();
  }

  const lang: Locale = rawLang;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div
      dir={dir}
      lang={lang}
      className={`min-h-screen flex flex-col bg-obsidian text-alabaster ${
        lang === "ar" ? "font-arabic" : "font-sans"
      }`}
    >
      <SoundProvider>
        <LocaleDocumentSync lang={lang} />
        <InteractiveMotionLayer />
        <IntroOverlay lang={lang} />
        <SiteHeader lang={lang} />
        <main id="main-content" className="flex-1 animate-[fadeIn_0.35s_ease-out]">
          {children}
        </main>
        <SiteFooter lang={lang} />
        <FloatingSectionNav lang={lang} />
        <FloatingWhatsApp lang={lang} />
      </SoundProvider>
    </div>
  );
}
