"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import {
  DesignShowcaseBox,
  Locale,
  MediaAssetRecord,
} from "@/data/types";
import { DESIGN_SHOWCASE_BOXES, getCopy } from "@/data/content";
import { getMediaAssetsByIds } from "@/data/media";
import { CollectionHero } from "./CollectionHero";
import { MediaLightbox } from "./MediaLightbox";
import { FinalCTA } from "./FinalCTA";
import {
  GalleryVariant,
  PortfolioGalleryStage,
} from "./PortfolioGalleryStage";

const GALLERY_MODES: {
  id: GalleryVariant;
  label: Record<Locale, string>;
}[] = [
  { id: "arc-3d", label: { en: "3D Curved", ar: "منحني ثلاثي الأبعاد" } },
  { id: "coverflow", label: { en: "Coverflow", ar: "كفر فلو" } },
  { id: "fan-stack", label: { en: "Fan Cards", ar: "مروحة البطاقات" } },
  { id: "focus-carousel", label: { en: "Hover Focus", ar: "تركيز تفاعلي" } },
  { id: "flip-cards", label: { en: "3D Flip", ar: "قلب ثلاثي الأبعاد" } },
];

export function DesignClientShowcase({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const [highlightedDesignId, setHighlightedDesignId] = useState<string | null>(
    null
  );
  const [lightboxState, setLightboxState] = useState<{
    title: string;
    credit: string;
    assets: MediaAssetRecord[];
    index: number;
  } | null>(null);

  // Support deep-linking from Homepage "Our Latest Work at Helal Media" (?design=<id>)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get("design");
    if (targetId) {
      setHighlightedDesignId(targetId);
      const box1El = document.getElementById("showcase-box-1");
      if (box1El) {
        window.setTimeout(() => {
          box1El.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      }
    }
  }, []);

  return (
    <div
      data-testid="designs-collection-page"
      className="bg-obsidian text-alabaster"
    >
      <CollectionHero
        lang={lang}
        eyebrow={copy.designsPage.eyebrow}
        headline={copy.designsPage.headline}
        supportingCopy={copy.designsPage.supportingSentence}
        overviewLabel={copy.designsPage.overviewLabel}
        overviewCopy={copy.designsPage.overviewCopy}
        inThisCollection={copy.designsPage.inThisCollection}
      />

      {/* =====================================================================
          8 Interactive Showcase Collections across all 5 Gallery Experiences
          - 3D Curved Gallery, 3D Coverflow Carousel, Fan Card Gallery,
            Hover-to-Focus Gallery, Interactive 3D Flip Cards
          - Zero duplicate projects; original Hilal Media assets preserved
          - Interactive mode switcher per collection
         ===================================================================== */}
      <div
        data-testid="designs-interactive-showcases"
        className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 space-y-20 sm:space-y-28"
      >
        {DESIGN_SHOWCASE_BOXES.map((box, boxIdx) => {
          const boxAssets = getMediaAssetsByIds(box.assetIds);
          return (
            <InteractiveDesignBox
              key={box.id}
              box={box}
              boxIndex={boxIdx}
              assets={boxAssets}
              lang={lang}
              highlightedDesignId={boxIdx === 0 ? highlightedDesignId : null}
              onOpenLightbox={(index) =>
                setLightboxState({
                  title: box.title[lang],
                  credit:
                    "All Creative Works Featured Are the Intellectual Property of Omar Abdelrahim.",
                  assets: boxAssets,
                  index,
                })
              }
            />
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxState && (
        <MediaLightbox
          lang={lang}
          assets={lightboxState.assets}
          currentIndex={lightboxState.index}
          clientName={lightboxState.title}
          credit={lightboxState.credit}
          onClose={() => setLightboxState(null)}
          onPrev={() =>
            setLightboxState((prev) =>
              prev
                ? {
                    ...prev,
                    index:
                      (prev.index - 1 + prev.assets.length) %
                      prev.assets.length,
                  }
                : null
            )
          }
          onNext={() =>
            setLightboxState((prev) =>
              prev
                ? {
                    ...prev,
                    index: (prev.index + 1) % prev.assets.length,
                  }
                : null
            )
          }
        />
      )}

      <FinalCTA lang={lang} />
    </div>
  );
}

function InteractiveDesignBox({
  box,
  boxIndex,
  assets,
  lang,
  highlightedDesignId,
  onOpenLightbox,
}: {
  box: DesignShowcaseBox;
  boxIndex: number;
  assets: MediaAssetRecord[];
  lang: Locale;
  highlightedDesignId: string | null;
  onOpenLightbox: (index: number) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVariant, setActiveVariant] = useState<GalleryVariant>(
    box.variant
  );
  const [isInteracting, setIsInteracting] = useState(false);
  const total = assets.length || 1;
  const isAr = lang === "ar";

  useEffect(() => {
    if (!highlightedDesignId) return;
    const matchIdx = assets.findIndex((a) => a.id === highlightedDesignId);
    if (matchIdx >= 0) {
      setActiveIndex(matchIdx);
    }
  }, [highlightedDesignId, assets]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Gentle auto-advance on Box 1 when in curved/coverflow mode and not interacting
  useEffect(() => {
    if (
      boxIndex !== 0 ||
      prefersReducedMotion ||
      isInteracting ||
      highlightedDesignId ||
      (activeVariant !== "arc-3d" && activeVariant !== "coverflow")
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [
    boxIndex,
    prefersReducedMotion,
    isInteracting,
    highlightedDesignId,
    activeVariant,
    total,
  ]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setIsInteracting(true);
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setIsInteracting(true);
      goNext();
    }
  };

  const headingFont = isAr ? "font-arabic" : "font-display";
  const categoryLabel = box.eyebrow
    ? box.eyebrow[lang]
    : box.title[lang];

  return (
    <section
      id={`showcase-box-${boxIndex + 1}`}
      dir={isAr ? "rtl" : "ltr"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => setIsInteracting(false)}
      aria-roledescription="carousel"
      aria-label={box.title[lang]}
      data-testid={`design-showcase-box-${boxIndex + 1}`}
      className="relative overflow-hidden rounded-[28px] border border-brandPurple/25 bg-[#090612] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 shadow-[0_24px_80px_rgba(0,0,0,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
    >
      {/* Top & Center Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_55%,rgba(129,69,202,0.2)_0%,rgba(20,172,243,0.08)_48%,transparent_75%)]"
      />

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-3xl text-center mb-8 sm:mb-10">
        {boxIndex === 0 ? (
          <>
            <span
              data-testid="showcase-box-1-eyebrow"
              className="inline-block rounded-full border border-brandPurple/45 bg-brandPurple/20 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-brandBlue mb-4"
            >
              {box.eyebrow
                ? box.eyebrow[lang]
                : isAr
                ? "من إبداع فريقنا"
                : "BY OUR TEAM"}
            </span>
            <h2
              data-testid="showcase-box-1-heading"
              className={`${headingFont} text-2xl sm:text-4xl lg:text-5xl font-extrabold text-alabaster leading-[1.2]`}
            >
              {box.subtitle ? box.subtitle[lang] : box.title[lang]}
            </h2>
            {box.ipAttribution && (
              <p
                dir="ltr"
                data-testid="omar-ip-attribution"
                className="mt-5 inline-block rounded-full border border-brandBlue/60 bg-[#140F28]/95 px-6 py-2.5 font-sans text-xs sm:text-sm md:text-base font-bold tracking-wide text-alabaster shadow-[0_0_24px_rgba(20,172,243,0.22)]"
              >
                {box.ipAttribution}
              </p>
            )}
          </>
        ) : (
          <>
            {box.eyebrow && (
              <span className="inline-block rounded-full border border-brandBlue/40 bg-brand-gradient-subtle px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brandBlue mb-3">
                {box.eyebrow[lang]}
              </span>
            )}
            <h2
              data-testid={`showcase-box-${boxIndex + 1}-heading`}
              className={`${headingFont} text-2xl sm:text-3xl lg:text-4xl font-bold text-alabaster leading-[1.25]`}
            >
              {box.title[lang]}
            </h2>
          </>
        )}

        {/* Interactive Experience Switcher */}
        <div
          role="tablist"
          aria-label={isAr ? "نمط العرض التفاعلي" : "Gallery View Mode"}
          className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {GALLERY_MODES.map((mode) => {
            const selected = activeVariant === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`showcase-mode-${boxIndex + 1}-${mode.id}`}
                onClick={() => {
                  setIsInteracting(true);
                  setActiveVariant(mode.id);
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
                  selected
                    ? "bg-brand-gradient text-white shadow-brandGlow"
                    : "border border-white/15 bg-white/[0.04] text-pewter hover:border-brandBlue/50 hover:text-alabaster"
                }`}
              >
                {mode.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Gallery Stage */}
      <PortfolioGalleryStage
        assets={assets}
        variant={activeVariant}
        lang={lang}
        title={box.title[lang]}
        categoryLabel={categoryLabel}
        activeIndex={activeIndex}
        onActiveIndexChange={(idx) => {
          setIsInteracting(true);
          setActiveIndex(idx);
        }}
        onOpenPreview={(idx) => onOpenLightbox(idx)}
        cardTestIdPrefix="showcase-card"
        controlsTestIdPrefix="showcase"
        boxNumber={boxIndex + 1}
        eagerCount={boxIndex === 0 ? 4 : 2}
      />
    </section>
  );
}
