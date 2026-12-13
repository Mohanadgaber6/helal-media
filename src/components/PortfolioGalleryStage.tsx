"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Locale, MediaAssetRecord } from "@/data/types";

export type GalleryVariant =
  | "arc-3d"
  | "coverflow"
  | "fan-stack"
  | "focus-carousel"
  | "flip-cards";

interface PortfolioGalleryStageProps {
  assets: MediaAssetRecord[];
  variant: GalleryVariant;
  lang: Locale;
  title: string;
  categoryLabel: string;
  activeIndex: number;
  onActiveIndexChange: (idx: number) => void;
  onOpenPreview: (idx: number) => void;
  cardTestIdPrefix?: string;
  controlsTestIdPrefix?: string;
  boxNumber?: number;
  eagerCount?: number;
  renderActiveOverlayCta?: (
    asset: MediaAssetRecord,
    idx: number
  ) => React.ReactNode;
}

function getResponsiveImageAttrs(
  asset: Pick<MediaAssetRecord, "localPath" | "width" | "height">,
  sizes: string
) {
  const localPath = asset.localPath;
  const src = localPath || "/brand/helal-symbol.svg";
  if (
    localPath &&
    localPath.startsWith("/portfolio/designs/drive-") &&
    localPath.endsWith(".webp")
  ) {
    const thumb480 = localPath.replace(/\.webp$/, "-480w.webp");
    const thumb540 = localPath.replace(/\.webp$/, "-540w.webp");
    const isTallPortrait =
      Boolean(asset.width && asset.height) &&
      (asset.height as number) / (asset.width as number) > 1.3;
    const thumb480Width = isTallPortrait ? 338 : 480;
    const fullWidth = asset.width || 1200;
    return {
      src: thumb480,
      srcSet: `${thumb480} ${thumb480Width}w, ${thumb540} 540w, ${localPath} ${fullWidth}w`,
      sizes,
    };
  }
  return { src };
}

function getAssetTitle(
  asset: MediaAssetRecord,
  idx: number,
  fallbackTitle: string,
  isAr: boolean
): string {
  if (asset.id === "design-latest-1") {
    return isAr ? "حملة 4 مشتبه فيهم" : "4 Suspects Campaign";
  }
  if (asset.clientName && asset.clientName.trim().length > 0) {
    return asset.clientName;
  }
  const num = String(idx + 1).padStart(2, "0");
  return isAr ? `${fallbackTitle} — ${num}` : `${fallbackTitle} ${num}`;
}

export function PortfolioGalleryStage({
  assets,
  variant,
  lang,
  title,
  categoryLabel,
  activeIndex,
  onActiveIndexChange,
  onOpenPreview,
  cardTestIdPrefix = "showcase-card",
  controlsTestIdPrefix = "showcase",
  boxNumber = 1,
  eagerCount = 4,
  renderActiveOverlayCta,
}: PortfolioGalleryStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isAr = lang === "ar";
  const total = assets.length || 1;
  const pointerStartX = useRef<number | null>(null);
  const pointerTypeRef = useRef<string>("mouse");
  const didDragRef = useRef<boolean>(false);
  const stageRootRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredFanIdx, setHoveredFanIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Reset per-mode transient states when switching gallery mode
  useEffect(() => {
    setHoveredFanIdx(null);
    setFocusedIdx(null);
    setFlippedMap({});
    setDragOffsetPx(0);
    setIsDragging(false);
  }, [variant]);

  const goPrev = () => {
    onActiveIndexChange((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    onActiveIndexChange((activeIndex + 1) % total);
  };

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const totalRef = useRef(total);
  totalRef.current = total;
  const onActiveIndexChangeRef = useRef(onActiveIndexChange);
  onActiveIndexChangeRef.current = onActiveIndexChange;

  const dragCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (dragCleanupRef.current) dragCleanupRef.current();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a")) return;

    if (dragCleanupRef.current) {
      dragCleanupRef.current();
      dragCleanupRef.current = null;
    }

    const startX = e.clientX;
    pointerStartX.current = startX;
    pointerTypeRef.current = e.pointerType || "mouse";
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 8) {
        didDragRef.current = true;
      }
      const clamped = Math.max(-140, Math.min(140, dx * 0.65));
      setDragOffsetPx(clamped);
    };

    const onEnd = (ev: PointerEvent | null) => {
      if (dragCleanupRef.current) {
        dragCleanupRef.current();
        dragCleanupRef.current = null;
      }
      const dx = ev ? ev.clientX - startX : 0;
      pointerStartX.current = null;
      setIsDragging(false);
      setDragOffsetPx(0);
      if (Math.abs(dx) > 36) {
        didDragRef.current = true;
        const t = totalRef.current;
        const curr = activeIndexRef.current;
        onActiveIndexChangeRef.current(
          dx < 0 ? (curr + 1) % t : (curr - 1 + t) % t
        );
      }
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 80);
    };

    const onUp = (ev: PointerEvent) => onEnd(ev);
    const onCancel = () => onEnd(null);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);

    dragCleanupRef.current = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  };

  const handlePointerMove = () => {};
  const handlePointerUp = () => {};
  const handlePointerCancel = () => {};

  const getSignedOffset = (idx: number) => {
    let diff = idx - activeIndex;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandLabel = isAr ? "معاينة ⤢" : "Preview ⤢";
  const dragHint = isAr
    ? "اسحب بالماوس أو مرّر بإصبعك للتنقل"
    : "DRAG OR SWIPE TO EXPLORE";

  const transitionClass =
    prefersReducedMotion || isDragging
      ? "transition-none"
      : "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

  // =========================================================================
  // 1. 3D CURVED GALLERY (Prominent Center + Partially Visible Neighbors)
  // =========================================================================
  const renderCurvedGallery = () => {
    const stepX = isMobile ? 215 : 330;
    const stepAngle = isMobile ? 14 : 13;
    const depthCurve = isMobile ? 38 : 64;

    return (
      <div
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{ perspective: "1400px" }}
        className="relative z-10 mx-auto h-[370px] sm:h-[490px] lg:h-[550px] w-full max-w-7xl select-none touch-pan-y cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden"
      >
        {/* Soft Panoramic Side Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-8 sm:w-20 bg-gradient-to-r from-[#090612] via-[#090612]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-8 sm:w-20 bg-gradient-to-l from-[#090612] via-[#090612]/55 to-transparent"
        />

        {assets.map((asset, idx) => {
          const offset = getSignedOffset(idx);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 3;
          if (!isVisible) return null;

          const angleDeg = -offset * stepAngle;
          const rad = (Math.abs(offset) * stepAngle * Math.PI) / 180;
          const translateX = offset * stepX + dragOffsetPx;
          // Prominent central design with curved neighboring depth
          const translateZ =
            offset === 0
              ? 24
              : -75 + (1 - Math.cos(rad)) * depthCurve * 2.8;
          const scale =
            offset === 0
              ? 1.03
              : Math.max(0.78, 0.92 - absOffset * 0.04);
          const imgAttrs = getResponsiveImageAttrs(
            asset,
            "(max-width: 640px) 260px, (max-width: 1024px) 350px, 400px"
          );
          const cardTitle = getAssetTitle(asset, idx, title, isAr);

          return (
            <div
              key={asset.id}
              data-testid={`${cardTestIdPrefix}-${asset.id}`}
              data-active={offset === 0 ? "true" : "false"}
              onClick={() => {
                if (didDragRef.current) return;
                if (offset === 0) onOpenPreview(idx);
                else onActiveIndexChange(idx);
              }}
              style={{
                transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${angleDeg}deg) scale(${scale})`,
                zIndex: offset === 0 ? 28 : 22 - absOffset * 3,
                opacity: Math.max(0.35, 1 - absOffset * 0.2),
              }}
              className={`group absolute w-[255px] sm:w-[345px] lg:w-[400px] aspect-[4/5] rounded-2xl overflow-hidden border bg-[#0D0A1A] flex items-center justify-center ${transitionClass} ${
                offset === 0
                  ? "border-brandBlue/85 shadow-[0_24px_65px_rgba(20,172,243,0.28)]"
                  : "border-white/15 shadow-[0_14px_35px_rgba(0,0,0,0.65)] hover:border-brandPurple/60"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...imgAttrs}
                alt={cardTitle}
                width={asset.width || 1080}
                height={asset.height || 1080}
                loading={boxNumber === 1 && absOffset <= 1 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="h-full w-full object-contain object-center p-1.5 sm:p-2 bg-[#07050E]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 font-mono text-white">
                <span className="rounded-full bg-black/75 backdrop-blur-md px-2 py-0.5 text-[10px] sm:text-[11px] border border-white/20">
                  {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                {offset === 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (didDragRef.current) return;
                      onOpenPreview(idx);
                    }}
                    className="rounded-full bg-brand-gradient px-2.5 py-0.5 sm:px-3 sm:py-1 font-sans text-[10px] sm:text-[11px] font-bold tracking-wide text-white shadow-sm transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
                  >
                    {expandLabel}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // 2. 3D COVERFLOW CAROUSEL (Prominent Center + Scaled Depth — Frames 04-07)
  // =========================================================================
  const renderCoverflow = () => {
    const stepX = isMobile ? 135 : 215;

    return (
      <div
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ perspective: "1200px" }}
        className="relative z-10 mx-auto h-[320px] sm:h-[400px] lg:h-[440px] w-full max-w-5xl select-none cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden"
      >
        {assets.map((asset, idx) => {
          const offset = getSignedOffset(idx);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 3;

          const translateX = offset * stepX;
          const translateY = absOffset * 8;
          const translateZ = -absOffset * 105;
          const rotateY = offset * -15;
          const scale =
            offset === 0 ? 1.06 : Math.max(0.62, 0.88 - absOffset * 0.11);
          const imgSrc = asset.localPath || "/brand/helal-symbol.svg";
          const cardTitle = getAssetTitle(asset, idx, title, isAr);

          return (
            <div
              key={asset.id}
              data-testid={`${cardTestIdPrefix}-${asset.id}`}
              data-active={offset === 0 ? "true" : "false"}
              onClick={() => {
                if (offset === 0) onOpenPreview(idx);
                else onActiveIndexChange(idx);
              }}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex: 30 - absOffset * 5,
                opacity: isVisible ? Math.max(0.35, 1 - absOffset * 0.22) : 0,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              className={`group absolute w-[225px] sm:w-[320px] lg:w-[360px] aspect-square rounded-2xl overflow-hidden border bg-[#07050E] flex items-center justify-center ${transitionClass} ${
                offset === 0
                  ? "border-brandBlue/90 ring-1 ring-brandPurple/45 shadow-[0_26px_70px_rgba(129,69,202,0.52),0_0_32px_rgba(20,172,243,0.28)]"
                  : "border-white/15 shadow-[0_14px_35px_rgba(0,0,0,0.65)] hover:border-brandPurple/60"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={cardTitle}
                width={asset.width || 1080}
                height={asset.height || 1080}
                loading={absOffset <= 2 && idx < eagerCount ? "eager" : "lazy"}
                draggable={false}
                className="h-full w-full object-contain object-center p-2 bg-[#07050E]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs font-mono text-white">
                <span className="rounded-full bg-black/70 backdrop-blur-md px-2.5 py-1 border border-white/20">
                  {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                {offset === 0 &&
                  (renderActiveOverlayCta ? (
                    renderActiveOverlayCta(asset, idx)
                  ) : (
                    <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      {expandLabel}
                    </span>
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // 3. FAN CARD GALLERY (Overlapping Hand-of-Cards Arc — Frames 08-10)
  // =========================================================================
  const renderFanGallery = () => {
    const highlightedIdx = hoveredFanIdx !== null ? hoveredFanIdx : activeIndex;
    const spreadX = isMobile ? 34 : 74;
    const maxAngle = isMobile ? 6.5 : 8.5;

    return (
      <div
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onMouseLeave={() => setHoveredFanIdx(null)}
        className="relative z-10 mx-auto h-[330px] sm:h-[410px] lg:h-[440px] w-full max-w-5xl select-none flex items-center justify-center overflow-hidden"
      >
        {assets.map((asset, idx) => {
          const offset = idx - highlightedIdx;
          const absOffset = Math.abs(offset);
          const isHighlighted = idx === highlightedIdx;
          const isVisible = absOffset <= 3;

          const rotateZ = offset * maxAngle;
          const translateX = offset * spreadX;
          const translateY = isHighlighted ? -18 : absOffset * 16;
          const scale = isHighlighted ? 1.07 : Math.max(0.82, 0.96 - absOffset * 0.05);
          const imgSrc = asset.localPath || "/brand/helal-symbol.svg";
          const cardTitle = getAssetTitle(asset, idx, title, isAr);

          return (
            <div
              key={asset.id}
              data-testid={`${cardTestIdPrefix}-${asset.id}`}
              data-active={isHighlighted ? "true" : "false"}
              onMouseEnter={() => {
                if (!isMobile) setHoveredFanIdx(idx);
              }}
              onClick={() => {
                if (isHighlighted) onOpenPreview(idx);
                else onActiveIndexChange(idx);
              }}
              style={{
                transformOrigin: "bottom center",
                transform: `translate3d(${translateX}px, ${translateY}px, 0px) rotate(${rotateZ}deg) scale(${scale})`,
                zIndex: isHighlighted ? 40 : 28 - absOffset * 4,
                opacity: isVisible ? Math.max(0.55, 1 - absOffset * 0.14) : 0,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              className={`group absolute w-[205px] sm:w-[270px] lg:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden border bg-[#07050E] cursor-pointer flex items-center justify-center ${transitionClass} ${
                isHighlighted
                  ? "border-brandBlue/90 shadow-[0_26px_65px_rgba(129,69,202,0.55),0_0_28px_rgba(20,172,243,0.3)]"
                  : "border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.7)] hover:border-brandPurple/70"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={cardTitle}
                width={asset.width || 1080}
                height={asset.height || 1080}
                loading={absOffset <= 2 && idx < eagerCount ? "eager" : "lazy"}
                draggable={false}
                className="h-full w-full object-contain object-center p-2 bg-[#07050E]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white">
                <span className="rounded-full bg-black/75 backdrop-blur-md px-2.5 py-1 border border-white/20">
                  {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                {isHighlighted && (
                  <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {expandLabel}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // 4. HOVER-TO-FOCUS GALLERY (Sharp Focus + Blur Others — Frames 12-17)
  // =========================================================================
  const renderFocusGallery = () => {
    const hasFocus = focusedIdx !== null;
    const colsClass =
      assets.length <= 5
        ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";

    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        onMouseLeave={() => setFocusedIdx(null)}
        className={`relative z-10 mx-auto grid ${colsClass} gap-3 sm:gap-4 max-w-6xl`}
      >
        {assets.map((asset, idx) => {
          const isFocused = focusedIdx === idx;
          const isDimmed = hasFocus && !isFocused;
          const imgSrc = asset.localPath || "/brand/helal-symbol.svg";
          const cardTitle = getAssetTitle(asset, idx, title, isAr);

          return (
            <div
              key={asset.id}
              data-testid={`${cardTestIdPrefix}-${asset.id}`}
              data-active={isFocused ? "true" : "false"}
              tabIndex={0}
              onMouseEnter={() => {
                if (pointerTypeRef.current !== "touch") {
                  setFocusedIdx(idx);
                }
              }}
              onFocus={() => setFocusedIdx(idx)}
              onBlur={() => setFocusedIdx(null)}
              onPointerDown={(e) => {
                pointerTypeRef.current = e.pointerType || "mouse";
              }}
              onClick={() => {
                // On touch devices, first tap focuses card to reveal metadata; second tap opens preview
                if (pointerTypeRef.current === "touch" && !isFocused) {
                  setFocusedIdx(idx);
                  onActiveIndexChange(idx);
                  return;
                }
                onActiveIndexChange(idx);
                onOpenPreview(idx);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onActiveIndexChange(idx);
                  onOpenPreview(idx);
                }
              }}
              className={`group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border bg-[#07050E] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${transitionClass} ${
                isFocused
                  ? "z-20 scale-[1.03] border-brandBlue/90 shadow-[0_22px_55px_rgba(20,172,243,0.3)] blur-0 opacity-100"
                  : isDimmed
                  ? "border-white/10 opacity-50 brightness-75 blur-[4px] scale-[0.98]"
                  : "border-white/15 opacity-95 hover:border-brandPurple/60"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={cardTitle}
                width={asset.width || 1080}
                height={asset.height || 1080}
                loading={idx < eagerCount ? "eager" : "lazy"}
                draggable={false}
                className="h-full w-full object-contain object-center p-2 bg-[#07050E]"
              />
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 via-black/65 to-transparent ${transitionClass} ${
                  isFocused ? "opacity-100" : "opacity-60 sm:opacity-0"
                }`}
              />
              <div
                className={`absolute inset-x-3 bottom-3 flex flex-col gap-1 ${transitionClass} ${
                  isFocused
                    ? "translate-y-0 opacity-100"
                    : "sm:translate-y-2 sm:opacity-0"
                }`}
              >
                <p
                  className={`text-xs sm:text-sm font-bold text-white leading-snug line-clamp-1 ${
                    isAr ? "font-arabic" : "font-display"
                  }`}
                >
                  {cardTitle}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-brandBlue">
                    {categoryLabel}
                  </span>
                  <span className="rounded-full bg-brand-gradient px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {expandLabel}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // 5. INTERACTIVE 3D FLIP CARDS (180deg RotateY Reveal — Frame 18)
  // =========================================================================
  const renderFlipCards = () => {
    const colsClass =
      assets.length <= 5
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className={`relative z-10 mx-auto grid ${colsClass} gap-4 max-w-6xl`}
      >
        {assets.map((asset, idx) => {
          const isFlipped = Boolean(flippedMap[asset.id]);
          const imgSrc = asset.localPath || "/brand/helal-symbol.svg";
          const cardTitle = getAssetTitle(asset, idx, title, isAr);

          return (
            <div
              key={asset.id}
              data-testid={`${cardTestIdPrefix}-${asset.id}`}
              data-flipped={isFlipped ? "true" : "false"}
              style={{ perspective: "1200px" }}
              className="aspect-[3/4] w-full"
            >
              <div
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={
                  isAr
                    ? `اقلب البطاقة لعرض تفاصيل ${cardTitle}`
                    : `Flip card to reveal details for ${cardTitle}`
                }
                onClick={() => {
                  onActiveIndexChange(idx);
                  toggleFlip(asset.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onActiveIndexChange(idx);
                    toggleFlip(asset.id);
                  }
                }}
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
                className={`relative h-full w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
                  prefersReducedMotion
                    ? "transition-none"
                    : "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
              >
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-white/15 bg-[#07050E] shadow-[0_14px_40px_rgba(0,0,0,0.65)] hover:border-brandBlue/70 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={cardTitle}
                    width={asset.width || 1080}
                    height={asset.height || 1080}
                    loading={idx < eagerCount ? "eager" : "lazy"}
                    draggable={false}
                    className="h-full w-full object-contain object-center p-2 bg-[#07050E]"
                  />
                  {/* Top-right flip indicator icon */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md shadow-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                      <path d="M21 3v5h-5" />
                    </svg>
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white border border-white/15">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* BACK FACE */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-brandBlue/65 bg-gradient-to-br from-[#130D24] via-[#0A0714] to-[#081524] p-5 text-alabaster shadow-[0_20px_55px_rgba(20,172,243,0.22)]"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block rounded-full border border-brandBlue/40 bg-brand-gradient-subtle px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brandBlue">
                      {categoryLabel}
                    </span>
                    <h3
                      className={`text-base sm:text-lg font-bold text-white leading-snug ${
                        isAr ? "font-arabic" : "font-display"
                      }`}
                    >
                      {cardTitle}
                    </h3>
                    <p
                      className={`text-xs text-pewter leading-relaxed ${
                        isAr ? "font-arabic" : ""
                      }`}
                    >
                      {isAr
                        ? "عمل إبداعي أصلي من إنتاج فريق هلال ميديا — اضغط لمعاينة التصميم بالحجم الكامل."
                        : "Original Helal Media creative production — open the full-resolution preview."}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPreview(idx);
                      }}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-gradient px-3.5 py-2 text-xs font-bold text-white shadow-brandGlow transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
                    >
                      <span>{isAr ? "معاينة كاملة ⤢" : "Open Full Preview ⤢"}</span>
                    </button>
                    <span className="text-center text-[11px] font-medium text-pewter/80">
                      {isAr ? "اضغط للرجوع ↺" : "Tap card to flip back ↺"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const handleCloseExpanded = () => {
    setIsExpanded(false);
    window.requestAnimationFrame(() => {
      stageRootRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    });
  };

  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseExpanded();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded]);

  const showMoreLabel = isAr ? "عرض المزيد" : "Show More";
  const closeLabel = isAr ? "إغلاق" : "Close";

  return (
    <div ref={stageRootRef} className="w-full">
      {isExpanded ? (
        <div
          data-testid={`${controlsTestIdPrefix}-expanded-${boxNumber}`}
          dir={isAr ? "rtl" : "ltr"}
          className="relative z-10 mx-auto max-w-4xl"
        >
          {/* Sticky Close Bar — Accessible While Scrolling Through Any Category */}
          <div className="sticky top-20 z-30 mb-6 sm:mb-8 flex items-center justify-between gap-4 rounded-2xl border border-brandBlue/35 bg-[#0C0818]/90 px-4 py-3 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-block truncate rounded-full border border-brandBlue/40 bg-brand-gradient-subtle px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brandBlue">
                {categoryLabel}
              </span>
              <span className="font-mono text-xs font-semibold text-pewter">
                {assets.length} {isAr ? "تصميم" : "Designs"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCloseExpanded}
              aria-label={isAr ? "إغلاق المعرض الموسّع" : "Close expanded gallery"}
              data-testid={`${controlsTestIdPrefix}-close-expanded-${boxNumber}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-xs font-bold text-alabaster transition-all duration-200 hover:border-brandPink/70 hover:bg-brand-gradient hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>{closeLabel}</span>
            </button>
          </div>

          {/* Single Vertical Column Displaying ALL Designs in Full Detail */}
          <div className="flex flex-col items-center gap-6 sm:gap-8">
            {assets.map((asset, idx) => {
              const imgAttrs = getResponsiveImageAttrs(
                asset,
                "(max-width: 768px) 94vw, 768px"
              );
              const cardTitle = getAssetTitle(asset, idx, title, isAr);
              return (
                <div
                  key={asset.id}
                  data-testid={`${cardTestIdPrefix}-${asset.id}`}
                  onClick={() => onOpenPreview(idx)}
                  className="group relative w-full max-w-3xl cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#0D0A1A] shadow-[0_18px_50px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-brandBlue/70"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    {...imgAttrs}
                    alt={cardTitle}
                    width={asset.width || 1080}
                    height={asset.height || 1080}
                    loading={idx < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="block w-full h-auto object-contain bg-[#07050E]"
                  />
                  <div className="flex items-center justify-between border-t border-white/10 bg-[#0A0714]/95 px-4 py-2.5 text-xs">
                    <span className="font-mono text-pewter">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-brand-gradient px-3 py-0.5 text-[11px] font-bold text-white shadow-sm">
                      {expandLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {variant === "arc-3d" && renderCurvedGallery()}
          {variant === "coverflow" && renderCoverflow()}
          {variant === "fan-stack" && renderFanGallery()}
          {variant === "focus-carousel" && renderFocusGallery()}
          {variant === "flip-cards" && renderFlipCards()}

          {/* Controls Bar: Prev Arrow + Pill/Dot Pagination + Next Arrow + Show More */}
          <div
            dir="ltr"
            className="relative z-10 mt-8 flex flex-col items-center gap-3"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={isAr ? "التصميم السابق" : "Previous design"}
                data-testid={`${controlsTestIdPrefix}-prev-${boxNumber}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brandPurple/45 bg-brandPurple/20 text-alabaster transition-all duration-200 hover:scale-105 hover:border-brandBlue hover:bg-brandPurple/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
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

              <div className="flex items-center justify-center gap-2">
                {total <= 14 ? (
                  assets.map((asset, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => onActiveIndexChange(idx)}
                        aria-label={`${isAr ? "انتقل إلى التصميم" : "Go to design"} ${
                          idx + 1
                        }`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-7 bg-brand-gradient shadow-[0_0_10px_rgba(20,172,243,0.6)]"
                            : "w-2 bg-white/30 hover:bg-white/55"
                        }`}
                      />
                    );
                  })
                ) : (
                  <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5">
                    <span className="font-mono text-xs font-bold text-alabaster">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                    <div className="h-1.5 w-24 sm:w-36 overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-brand-gradient transition-all duration-300"
                        style={{
                          width: `${Math.round(((activeIndex + 1) / total) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label={isAr ? "التصميم التالي" : "Next design"}
                data-testid={`${controlsTestIdPrefix}-next-${boxNumber}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brandPurple/45 bg-brandPurple/20 text-alabaster transition-all duration-200 hover:scale-105 hover:border-brandBlue hover:bg-brandPurple/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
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

              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                data-testid={`${controlsTestIdPrefix}-show-more-${boxNumber}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-brandBlue/45 bg-brand-gradient-subtle px-5 text-xs sm:text-sm font-bold text-alabaster shadow-[0_0_20px_rgba(20,172,243,0.16)] transition-all duration-200 hover:scale-105 hover:border-brandBlue hover:bg-brand-gradient hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
              >
                <span>{showMoreLabel}</span>
              </button>
            </div>

            <p
              dir={isAr ? "rtl" : "ltr"}
              className={`text-[11px] font-medium tracking-[0.12em] uppercase text-pewter/80 ${
                isAr ? "font-arabic tracking-normal text-xs" : ""
              }`}
            >
              {dragHint}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
