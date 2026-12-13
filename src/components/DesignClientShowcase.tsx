"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  DesignShowcaseBox,
  Locale,
  MediaAssetRecord,
} from "@/data/types";
import { DESIGN_SHOWCASE_BOXES, getCopy } from "@/data/content";
import { getMediaAssetsByIds } from "@/data/media";
import dynamic from "next/dynamic";
import { CollectionHero } from "./CollectionHero";
import { FinalCTA } from "./FinalCTA";
import { PortfolioGalleryStage } from "./PortfolioGalleryStage";

const MediaLightbox = dynamic(
  () => import("./MediaLightbox").then((m) => m.MediaLightbox),
  { ssr: false }
);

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
          All Portfolio Design Sections — 3D Curved Gallery Only
          - Includes BY OUR TEAM + all 12 Google Drive Industry Sections
          - Preserves aspect ratios, brand identity, and full lightbox preview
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
              highlightedDesignId={highlightedDesignId}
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
  const [isInteracting, setIsInteracting] = useState(false);
  const [isStageMounted, setIsStageMounted] = useState(boxIndex < 2);
  const sectionRef = useRef<HTMLElement | null>(null);
  const total = assets.length || 1;
  const isAr = lang === "ar";
  const boxHash = `#showcase-box-${boxIndex + 1}`;

  useEffect(() => {
    if (!highlightedDesignId) return;
    const matchIdx = assets.findIndex((a) => a.id === highlightedDesignId);
    if (matchIdx >= 0) {
      setIsStageMounted(true);
      setActiveIndex(matchIdx);
    }
  }, [highlightedDesignId, assets]);

  useEffect(() => {
    if (isStageMounted || typeof window === "undefined") return;

    const checkHash = () => {
      if (window.location.hash === boxHash) {
        setIsStageMounted(true);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);

    if (typeof IntersectionObserver === "undefined") {
      setIsStageMounted(true);
      return () => {
        window.removeEventListener("hashchange", checkHash);
      };
    }

    const el = sectionRef.current;
    if (!el) {
      return () => {
        window.removeEventListener("hashchange", checkHash);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsStageMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", checkHash);
    };
  }, [isStageMounted, boxHash]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Gentle auto-advance on Box 1 when not interacting
  useEffect(() => {
    if (
      boxIndex !== 0 ||
      prefersReducedMotion ||
      isInteracting ||
      highlightedDesignId
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [boxIndex, prefersReducedMotion, isInteracting, highlightedDesignId, total]);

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
  const categoryLabel = box.eyebrow ? box.eyebrow[lang] : box.title[lang];

  return (
    <section
      ref={sectionRef}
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
      className="relative overflow-x-clip rounded-[28px] border border-brandPurple/25 bg-[#090612] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 shadow-[0_24px_80px_rgba(0,0,0,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
    >
      {/* Top & Center Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_55%,rgba(129,69,202,0.2)_0%,rgba(20,172,243,0.08)_48%,transparent_75%)]"
      />

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-3xl text-center mb-8 sm:mb-12">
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
      </div>

      {/* 3D Curved Gallery Only (Lazy-Mounted Below the Fold) */}
      {isStageMounted ? (
        <PortfolioGalleryStage
          assets={assets}
          variant="arc-3d"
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
      ) : (
        <div
          aria-hidden="true"
          data-testid={`design-showcase-placeholder-${boxIndex + 1}`}
          className="relative z-10 w-full h-[466px] sm:h-[598px] lg:h-[658px]"
        />
      )}
    </section>
  );
}
