"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Locale } from "@/data/types";
import { DESIGN_SHOWCASE_BOXES } from "@/data/content";
import { getMediaAssetsByIds } from "@/data/media";
import { FloatingBackground } from "./FloatingBackground";
import { PortfolioGalleryStage } from "./PortfolioGalleryStage";
import { MediaLightbox } from "./MediaLightbox";

export function LatestWorkSection({ lang }: { lang: Locale }) {
  const prefersReducedMotion = useReducedMotion();
  const isAr = lang === "ar";
  const easePremium: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Curated featured Hilal Media assets led by "4 Suspects" (design-latest-1)
  const featuredIds = DESIGN_SHOWCASE_BOXES[0]?.assetIds.slice(0, 7) || [
    "design-latest-1",
  ];
  const featuredAssets = getMediaAssetsByIds(featuredIds);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const total = featuredAssets.length || 1;

  useEffect(() => {
    if (prefersReducedMotion || isInteracting || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isInteracting, lightboxIndex, total]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIsInteracting(true);
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIsInteracting(true);
        setActiveIndex((prev) => (prev + 1) % total);
      }
    },
    [total]
  );

  if (featuredAssets.length === 0) return null;

  const activeAsset = featuredAssets[activeIndex] || featuredAssets[0];

  return (
    <section
      id="latest-work"
      dir={isAr ? "rtl" : "ltr"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => setIsInteracting(false)}
      aria-roledescription="carousel"
      aria-label={
        isAr ? "أحدث أعمالنا في هلال ميديا" : "Our Latest Work at Helal Media"
      }
      data-testid="latest-work-section"
      className="relative border-b border-white/[0.08] bg-obsidian py-24 sm:py-32 lg:py-36 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
    >
      {/* Subtle Brand Gradient Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(20,172,243,0.14)_0%,rgba(129,69,202,0.09)_45%,transparent_75%)]"
        aria-hidden="true"
      />
      <FloatingBackground variant="section" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: easePremium }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brandBlue/35 bg-brand-gradient-subtle px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brandBlue">
              <span
                className="h-1.5 w-1.5 rounded-full bg-brand-gradient"
                aria-hidden="true"
              />
              {isAr ? "أحدث الإبداعات" : "Featured Campaign"}
            </span>
            <h2
              data-testid="latest-work-heading"
              className={`font-extrabold text-alabaster ${
                isAr
                  ? "font-arabic text-3xl sm:text-4xl lg:text-5xl leading-[1.22]"
                  : "font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight"
              }`}
            >
              {isAr
                ? "أحدث أعمالنا في هلال ميديا"
                : "Our Latest Work at Helal Media"}
            </h2>
          </div>

          <Link
            href={`/${lang}/work/designs`}
            data-testid="latest-work-view-all"
            className="group inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-bold text-alabaster transition-all duration-300 hover:border-brandBlue/60 hover:bg-brand-gradient-subtle hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
          >
            <span>
              {isAr ? "استعرض معرض التصميمات" : "Explore Designs Portfolio"}
            </span>
            <span
              aria-hidden="true"
              className={`inline-block transition-transform duration-300 ${
                isAr
                  ? "group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
            >
              {isAr ? "←" : "→"}
            </span>
          </Link>
        </motion.div>

        {/* Default Latest Work Presentation: 3D Coverflow Carousel */}
        <div className="relative rounded-[28px] border border-brandPurple/25 bg-[#090612]/90 px-4 py-10 sm:px-8 sm:py-14 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          <PortfolioGalleryStage
            assets={featuredAssets}
            variant="coverflow"
            lang={lang}
            title={
              isAr ? "أحدث أعمال هلال ميديا" : "Helal Media Featured Work"
            }
            categoryLabel={isAr ? "أحدث الحملات" : "FEATURED CAMPAIGN"}
            activeIndex={activeIndex}
            onActiveIndexChange={(idx) => {
              setIsInteracting(true);
              setActiveIndex(idx);
            }}
            onOpenPreview={(idx) => setLightboxIndex(idx)}
            cardTestIdPrefix="latest-work-slide"
            controlsTestIdPrefix="latest-work"
            boxNumber={1}
            eagerCount={4}
            renderActiveOverlayCta={(asset) => (
              <Link
                href={`/${lang}/work/designs?design=${asset.id}#showcase-box-1`}
                onClick={(e) => e.stopPropagation()}
                data-testid={
                  asset.id === "design-latest-1"
                    ? "latest-work-card-design-latest-1"
                    : `latest-work-open-${asset.id}`
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-3.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-brandGlow transition-transform duration-200 hover:scale-105"
              >
                <span>{isAr ? "استعراض في المعرض" : "Open in Portfolio"}</span>
                <span aria-hidden="true">{isAr ? "←" : "↗"}</span>
              </Link>
            )}
          />

          {/* Ensure deep-link CTA to Featured Campaign remains accessible regardless of active slide */}
          {activeAsset.id !== "design-latest-1" && (
            <div className="mt-4 flex justify-center">
              <Link
                href={`/${lang}/work/designs?design=design-latest-1#showcase-box-1`}
                data-testid="latest-work-card-design-latest-1"
                className="inline-flex items-center gap-2 rounded-full border border-brandBlue/40 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-alabaster transition-colors hover:border-brandBlue hover:bg-brand-gradient-subtle"
              >
                <span>
                  {isAr
                    ? "عرض الحملة الرئيسية في المعرض"
                    : "View Featured Campaign in Portfolio"}
                </span>
                <span aria-hidden="true">{isAr ? "←" : "↗"}</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {lightboxIndex !== null && (
        <MediaLightbox
          lang={lang}
          assets={featuredAssets}
          currentIndex={lightboxIndex}
          clientName={
            isAr
              ? "أحدث أعمال هلال ميديا"
              : "Our Latest Work at Helal Media"
          }
          credit="All Creative Works Featured Are the Intellectual Property of Omar Abdelrahim."
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex(
              (prev) =>
                ((prev ?? 0) - 1 + featuredAssets.length) %
                featuredAssets.length
            )
          }
          onNext={() =>
            setLightboxIndex(
              (prev) => ((prev ?? 0) + 1) % featuredAssets.length
            )
          }
        />
      )}
    </section>
  );
}
