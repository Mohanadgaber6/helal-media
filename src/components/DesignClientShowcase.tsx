"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  DesignShowcaseBox,
  Locale,
  MediaAssetRecord,
} from "@/data/types";
import {
  DESIGN_SHOWCASE_BOXES,
  getCopy,
} from "@/data/content";
import { getMediaAssetsByIds } from "@/data/media";
import { CollectionHero } from "./CollectionHero";
import { MediaLightbox } from "./MediaLightbox";
import { FinalCTA } from "./FinalCTA";

export function DesignClientShowcase({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const [lightboxState, setLightboxState] = useState<{
    title: string;
    credit: string;
    assets: MediaAssetRecord[];
    index: number;
  } | null>(null);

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
          5 Interactive Curated Design Showcase Boxes (34 Designs Total)
          Full 4:5 (1080×1350) Artwork Proportions with Zero Cropping,
          Complete EN/AR Localization, and Omar Abdelrahim IP Attribution.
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

/**
 * Interactive Framed Showcase Box
 * - Supports 1080×1350 (4:5 aspect ratio) portrait designs with object-contain so full artwork is never cropped.
 * - Fully localized in English and Arabic.
 * - Includes the exact Omar Abdelrahim Intellectual Property attribution line in Box 1.
 */
function InteractiveDesignBox({
  box,
  boxIndex,
  assets,
  lang,
  onOpenLightbox,
}: {
  box: DesignShowcaseBox;
  boxIndex: number;
  assets: MediaAssetRecord[];
  lang: Locale;
  onOpenLightbox: (index: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = assets.length || 1;
  const isAr = lang === "ar";

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const getSignedOffset = (idx: number) => {
    let diff = idx - activeIndex;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  const headingFont = isAr ? "font-arabic" : "font-display";
  const expandLabel = isAr ? "تكبير ⤢" : "Expand ⤢";
  const viewFullLabel = isAr ? "عرض كامل ⤢" : "View Full ⤢";
  const dragHint = isAr
    ? "اسحب أو مرر لاستكشاف التصميمات"
    : "Drag or swipe to explore";

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      data-testid={`design-showcase-box-${boxIndex + 1}`}
      className="relative overflow-hidden rounded-[28px] border border-brandPurple/25 bg-[#090612] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
    >
      {/* Top & Center Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_55%,rgba(129,69,202,0.18)_0%,rgba(20,172,243,0.06)_48%,transparent_75%)]"
      />

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-3xl text-center mb-10 sm:mb-14">
        {boxIndex === 0 ? (
          <>
            <span
              data-testid="showcase-box-1-eyebrow"
              className="inline-block rounded-full border border-brandPurple/40 bg-brandPurple/15 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-brandBlue mb-4"
            >
              {box.eyebrow ? box.eyebrow[lang] : isAr ? "من إبداع فريقنا" : "BY OUR TEAM"}
            </span>
            <h2
              data-testid="showcase-box-1-heading"
              className={`${headingFont} text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-alabaster leading-[1.2]`}
            >
              {box.subtitle ? box.subtitle[lang] : box.title[lang]}
            </h2>
            {box.ipAttribution && (
              <p
                dir="ltr"
                data-testid="omar-ip-attribution"
                className="mt-4 inline-block rounded-full border border-brandBlue/35 bg-brand-gradient-subtle px-5 py-2 font-sans text-xs sm:text-sm md:text-base font-bold tracking-wide text-brand-gradient shadow-[0_0_24px_rgba(20,172,243,0.18)]"
              >
                {box.ipAttribution}
              </p>
            )}
          </>
        ) : (
          <>
            {box.eyebrow && (
              <span className="inline-block rounded-full border border-brandBlue/35 bg-brand-gradient-subtle px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brandBlue mb-3">
                {box.eyebrow[lang]}
              </span>
            )}
            <h2
              data-testid={`showcase-box-${boxIndex + 1}-heading`}
              className={`${headingFont} text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-alabaster leading-[1.25]`}
            >
              {box.title[lang]}
            </h2>
          </>
        )}
      </div>

      {/* Interactive Stage: Variant-Specific 3D / Expanding Motion (dir="ltr" for consistent 3D math) */}
      {box.variant === "expand-strip" ? (
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative z-10 mx-auto flex h-[360px] sm:h-[440px] max-w-6xl items-stretch gap-2.5 sm:gap-3.5 overflow-x-auto sm:overflow-hidden pb-2 select-none"
        >
          {assets.map((asset, idx) => {
            const isSelected = idx === activeIndex;
            const imgSrc = asset.localPath || "/brand/helal-symbol.svg";
            return (
              <div
                key={asset.id}
                data-testid={`showcase-card-${asset.id}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  if (isSelected) onOpenLightbox(idx);
                  else setActiveIndex(idx);
                }}
                style={{
                  flex: isSelected ? "3.4 1 0%" : "1 1 0%",
                }}
                className={`group relative min-w-[90px] sm:min-w-[64px] cursor-pointer overflow-hidden rounded-2xl border bg-[#07050E] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isSelected
                    ? "border-brandBlue/70 shadow-[0_20px_50px_rgba(129,69,202,0.4)]"
                    : "border-white/10 opacity-65 hover:opacity-90"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc}
                  alt={`${box.title[lang]} — ${idx + 1}`}
                  width={1080}
                  height={1350}
                  loading={boxIndex === 0 && idx < 3 ? "eager" : "lazy"}
                  draggable={false}
                  className={`h-full w-full transition-transform duration-500 ${
                    isSelected
                      ? "object-contain p-1.5 sm:p-2"
                      : "object-cover object-center"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white/90">
                  <span className="rounded-full bg-black/60 backdrop-blur-md px-2.5 py-1 border border-white/15">
                    0{idx + 1}
                  </span>
                  {isSelected && (
                    <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      {viewFullLabel}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* 3D Concave Arc / Fan Stack / Focus Carousel Stage supporting 1080×1350 (4:5) full uncropped artwork */
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{ perspective: "1100px" }}
          className="relative z-10 mx-auto h-[370px] sm:h-[460px] w-full max-w-5xl select-none cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden"
        >
          {assets.map((asset, idx) => {
            const offset = getSignedOffset(idx);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 3;

            let translateX = offset * 175;
            let translateY = absOffset * absOffset * 8;
            let translateZ = -absOffset * 95;
            let rotateY = offset * -14;
            let rotateZ = 0;
            let scale = Math.max(0.68, 1 - absOffset * 0.11);

            if (box.variant === "fan-stack") {
              translateX = offset * 145;
              translateY = absOffset * 16;
              rotateY = offset * -6;
              rotateZ = offset * 4.5;
            } else if (box.variant === "focus-carousel") {
              translateX = offset * 195;
              translateY = 0;
              rotateY = offset * -8;
              scale = offset === 0 ? 1.03 : Math.max(0.74, 0.88 - absOffset * 0.08);
            } else if (box.variant === "film-strip") {
              translateX = offset * 210;
              translateY = absOffset * 6;
              rotateY = offset * -10;
            }

            const imgSrc = asset.localPath || "/brand/helal-symbol.svg";

            return (
              <div
                key={asset.id}
                data-testid={`showcase-card-${asset.id}`}
                onClick={() => {
                  if (offset === 0) onOpenLightbox(idx);
                  else setActiveIndex(idx);
                }}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                  zIndex: 20 - absOffset * 3,
                  opacity: isVisible ? Math.max(0.25, 1 - absOffset * 0.25) : 0,
                  filter:
                    box.variant === "focus-carousel" && absOffset > 0
                      ? `blur(${Math.min(4, absOffset * 1.5)}px)`
                      : "none",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={`group absolute w-[240px] sm:w-[310px] aspect-[4/5] rounded-2xl overflow-hidden border bg-[#07050E] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  offset === 0
                    ? "border-brandBlue/75 shadow-[0_24px_65px_rgba(129,69,202,0.5)]"
                    : "border-white/15 shadow-[0_14px_35px_rgba(0,0,0,0.65)] hover:border-brandPurple/50"
                }`}
              >
                {/* 1080×1350 (4:5) Portrait Container with object-contain so zero artwork is ever cropped */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc}
                  alt={`${box.title[lang]} — ${idx + 1}`}
                  width={1080}
                  height={1350}
                  loading={boxIndex === 0 && idx < 3 ? "eager" : "lazy"}
                  draggable={false}
                  className="h-full w-full object-contain object-center bg-[#07050E]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white">
                  <span className="rounded-full bg-black/65 backdrop-blur-md px-2.5 py-1 border border-white/15">
                    0{idx + 1} / 0{total}
                  </span>
                  {offset === 0 && (
                    <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      {expandLabel}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Controls: Prev Arrow + Pagination Dots + Next Arrow + Drag Hint */}
      <div
        dir="ltr"
        className="relative z-10 mt-8 flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={isAr ? "التصميم السابق" : "Previous design"}
            data-testid={`showcase-prev-${boxIndex + 1}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brandPurple/40 bg-brandPurple/15 text-alabaster transition-all duration-200 hover:scale-105 hover:border-brandBlue hover:bg-brandPurple/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {assets.map((asset, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${isAr ? "انتقل إلى التصميم" : "Go to design"} ${
                    idx + 1
                  }`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-brand-gradient shadow-[0_0_10px_rgba(20,172,243,0.6)]"
                      : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={isAr ? "التصميم التالي" : "Next design"}
            data-testid={`showcase-next-${boxIndex + 1}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brandPurple/40 bg-brandPurple/15 text-alabaster transition-all duration-200 hover:scale-105 hover:border-brandBlue hover:bg-brandPurple/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <p
          dir={isAr ? "rtl" : "ltr"}
          className={`text-[11px] font-medium tracking-[0.14em] uppercase text-pewter/75 ${
            isAr ? "font-arabic tracking-normal text-xs" : ""
          }`}
        >
          {dragHint}
        </p>
      </div>
    </section>
  );
}
