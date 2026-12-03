"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Locale, MediaAssetRecord } from "@/data/types";
import {
  getCopy,
  HELAL_INTRO_VIDEO,
  VIDEO_INDUSTRY_GROUPS,
} from "@/data/content";
import { getMediaAssetById, getMediaAssetsByIds } from "@/data/media";
import { CollectionHero } from "./CollectionHero";
import { FinalCTA } from "./FinalCTA";

export function VideoIndustryShowcase({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const introAsset = getMediaAssetById(HELAL_INTRO_VIDEO.id);
  const isAr = lang === "ar";

  const registerVideoRef = useCallback(
    (id: string, el: HTMLVideoElement | null) => {
      videoRefs.current[id] = el;
    },
    []
  );

  // Notify SoundProvider whenever any video plays or stops so UI sounds do not overlap
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("helal:video-playback", {
          detail: { playing: Boolean(activeVideoId) },
        })
      );
    }
    return () => {
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("helal:video-playback", {
            detail: { playing: false },
          })
        );
      }
    };
  }, [activeVideoId]);

  // Pause any other playing video when a new video starts playing
  const handleVideoPlay = useCallback((playingId: string) => {
    setActiveVideoId(playingId);
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== playingId && el && !el.paused) {
        el.pause();
      }
    });
  }, []);

  const visibleGroups =
    selectedCategory === "all"
      ? VIDEO_INDUSTRY_GROUPS
      : VIDEO_INDUSTRY_GROUPS.filter((g) => g.slug === selectedCategory);

  return (
    <div
      data-testid="videos-collection-page"
      className="bg-obsidian text-alabaster"
    >
      <CollectionHero
        lang={lang}
        eyebrow={copy.videosPage.eyebrow}
        headline={copy.videosPage.headline}
        supportingCopy={copy.videosPage.supportingCopy}
        overviewLabel={copy.videosPage.overviewLabel}
        overviewCopy={copy.videosPage.overviewCopy}
        inThisCollection={copy.videosPage.inThisCollection}
      />

      {/* Category Filter & Navigation Pills (Includes Motion Graphics / موشن جرافيك) */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label={isAr ? "تصفية الفيديوهات حسب القسم" : "Filter videos by category"}
          data-testid="video-category-filter-bar"
          className="flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            data-testid="video-filter-all"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
              selectedCategory === "all"
                ? "border-transparent bg-brand-gradient text-alabaster shadow-brandGlow"
                : "border-white/15 bg-white/[0.04] text-pewter hover:border-brandBlue/50 hover:text-alabaster"
            }`}
          >
            {isAr ? "جميع الأقسام" : "All Categories"}
          </button>

          {VIDEO_INDUSTRY_GROUPS.map((group) => {
            const isSelected = selectedCategory === group.slug;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`video-filter-${group.slug}`}
                onClick={() => setSelectedCategory(group.slug)}
                className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
                  isSelected
                    ? "border-transparent bg-brand-gradient text-alabaster shadow-brandGlow"
                    : "border-white/15 bg-white/[0.04] text-pewter hover:border-brandBlue/50 hover:text-alabaster"
                }`}
              >
                {group.title[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured HELAL Media Intro Section + Industry Sections */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-28 sm:space-y-36">
        {/* Featured HELAL Media Introductory Video Section (Autoplays Muted When Visible) */}
        {selectedCategory === "all" && introAsset && (
          <motion.section
            id="helal-media-intro"
            data-testid="helal-intro-video-section"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative scroll-mt-24 border-b border-white/10 pb-24 sm:pb-32"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
              {/* Left Side (Desktop LTR / Right Side RTL): Brand Heading & Introductory Description */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gradient">
                    {isAr ? "فيديو تعريفي" : "Featured Reel"}
                  </span>
                  <span className="h-1 w-8 rounded-full bg-brand-gradient" />
                </div>

                <h2
                  dir="ltr"
                  data-testid="helal-intro-video-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-alabaster leading-[1.08] [unicode-bidi:isolate] text-start"
                >
                  {HELAL_INTRO_VIDEO.heading[lang]}
                </h2>

                <div
                  data-testid="helal-intro-video-description"
                  className={`space-y-3 text-base sm:text-lg lg:text-xl leading-relaxed text-pewter ${
                    isAr ? "font-arabic" : "font-sans"
                  }`}
                >
                  {HELAL_INTRO_VIDEO.paragraphs[lang].map((line, lineIdx) => (
                    <p
                      key={lineIdx}
                      className={
                        lineIdx === 2
                          ? "font-semibold text-alabaster"
                          : undefined
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right Side (Desktop LTR / Left Side RTL): Featured Introductory Video Card */}
              <div className="lg:col-span-7 flex justify-center lg:justify-start">
                <div className="w-full max-w-[380px] sm:max-w-[400px]">
                  <PlayableVideoCard
                    asset={introAsset}
                    industryTitle={HELAL_INTRO_VIDEO.heading[lang]}
                    groupIdx={0}
                    index={0}
                    lang={lang}
                    isActive={activeVideoId === introAsset.id}
                    autoPlayWhenVisible={true}
                    registerRef={registerVideoRef}
                    onPlay={() => handleVideoPlay(introAsset.id)}
                    onPause={() => {
                      if (activeVideoId === introAsset.id) {
                        setActiveVideoId(null);
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {visibleGroups.map((group, groupIdx) => {
          const assets = getMediaAssetsByIds(group.assetIds);

          return (
            <motion.section
              key={group.id}
              id={group.slug}
              data-testid={`video-industry-section-${group.slug}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative scroll-mt-24 border-b border-white/10 pb-24 sm:pb-32 last:border-b-0 last:pb-8"
            >
              {/* Split Layout: Alternating Large Sticky Category Label on One Side, Playable Videos on the Other */}
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
                {/* Sticky Industry Heading & Editorial Note */}
                <div
                  className={`lg:col-span-4 lg:sticky lg:top-28 space-y-4 ${
                    groupIdx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gradient">
                      0{groupIdx + 1}
                    </span>
                    <span className="h-1 w-8 rounded-full bg-brand-gradient" />
                    <span
                      data-testid={`video-industry-count-${group.slug}`}
                      className="font-mono text-xs text-pewter"
                    >
                      {assets.length} {isAr ? "فيديو" : "Films"}
                    </span>
                  </div>

                  <h3
                    data-testid={`video-industry-heading-${group.slug}`}
                    className={`font-bold text-alabaster ${
                      isAr
                        ? "font-arabic text-3xl sm:text-4xl lg:text-5xl leading-[1.2]"
                        : "font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight"
                    }`}
                  >
                    {group.title[lang]}
                  </h3>

                  <p
                    data-testid={`video-industry-note-${group.slug}`}
                    className="text-base sm:text-lg leading-relaxed text-pewter"
                  >
                    {group.editorialNote[lang]}
                  </p>
                </div>

                {/* Playable Video Cards Grid */}
                <div
                  className={`lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start ${
                    groupIdx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {assets.map((asset, idx) => (
                    <PlayableVideoCard
                      key={asset.id}
                      asset={asset}
                      industryTitle={group.title[lang]}
                      groupIdx={groupIdx}
                      index={idx}
                      lang={lang}
                      isActive={activeVideoId === asset.id}
                      registerRef={registerVideoRef}
                      onPlay={() => handleVideoPlay(asset.id)}
                      onPause={() => {
                        if (activeVideoId === asset.id) {
                          setActiveVideoId(null);
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>

      <FinalCTA lang={lang} />
    </div>
  );
}

/**
 * Reusable Professional Video Thumbnail Overlay
 * Displays the optimized poster image with a cinematic vignette and hover zoom
 * before playback and after video reset.
 */
function VideoThumbnailCover({
  posterPath,
  title,
  index,
  eagerLoad,
  playLabel,
  onPlayClick,
}: {
  posterPath: string | null;
  title: string;
  index: number;
  eagerLoad: boolean;
  playLabel: string;
  onPlayClick: () => void;
}) {
  const [posterError, setPosterError] = useState(false);
  const numStr = String(index + 1).padStart(2, "0");

  return (
    <div
      data-testid="video-thumbnail-cover"
      onClick={onPlayClick}
      className="group/thumb absolute inset-0 z-10 flex cursor-pointer items-center justify-center overflow-hidden bg-obsidian"
    >
      {posterPath && !posterError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterPath}
          alt={`${title} — Reel ${numStr} Thumbnail`}
          loading={eagerLoad ? "eager" : "lazy"}
          decoding="async"
          onError={() => setPosterError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/thumb:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_38%,rgba(129,69,202,0.28),rgba(20,172,243,0.12),#08080B_75%)] p-6 text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-brandBlue">
            {title}
          </span>
          <span className="mt-2 font-display text-2xl font-bold text-alabaster">
            Reel {numStr}
          </span>
        </div>
      )}

      {/* Subtle Cinematic Vignette & Hover Glow Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/50 transition-opacity duration-500 group-hover/thumb:from-black/70"
      />

      {/* Centered Elegant Play Button on Poster Cover */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPlayClick();
        }}
        aria-label={playLabel}
        data-testid="video-thumbnail-play-button"
        className="relative z-20 m-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/30 bg-black/65 text-alabaster shadow-[0_14px_38px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 group-hover/thumb:scale-110 group-hover/thumb:border-brandBlue group-hover/thumb:bg-brand-gradient group-hover/thumb:shadow-brandGlow focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/25 transition-transform duration-500 group-hover/thumb:scale-125 group-hover/thumb:opacity-0"
        />
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6 translate-x-0.5"
        >
          <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
        </svg>
      </button>
    </div>
  );
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function PlayableVideoCard({
  asset,
  industryTitle,
  groupIdx,
  index,
  lang,
  isActive,
  autoPlayWhenVisible = false,
  registerRef,
  onPlay,
  onPause,
}: {
  asset: MediaAssetRecord;
  industryTitle: string;
  groupIdx: number;
  index: number;
  lang: Locale;
  isActive: boolean;
  autoPlayWhenVisible?: boolean;
  registerRef: (id: string, el: HTMLVideoElement | null) => void;
  onPlay: () => void;
  onPause: () => void;
}) {
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const localRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const [videoSrc, setVideoSrc] = useState<string>(
    asset.localPath || `/api/video/${asset.driveFileId}`
  );
  const [triedProxy, setTriedProxy] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(autoPlayWhenVisible);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(asset.duration || 0);
  const [showEmbed, setShowEmbed] = useState(false);

  const numStr = String(index + 1).padStart(2, "0");
  const eagerThumbnail = groupIdx === 0 && index < 2;

  const setRefs = (el: HTMLVideoElement | null) => {
    localRef.current = el;
    registerRef(asset.id, el);
  };

  // Native aspect ratio derived from actual video/poster dimensions (supports portrait reels AND landscape motion graphics)
  const nativeAspect =
    asset.width && asset.height
      ? `${asset.width} / ${asset.height}`
      : "9 / 16";

  // When another video becomes active, pause this video
  useEffect(() => {
    if (!isActive && showEmbed) {
      setShowEmbed(false);
      setHasStarted(false);
      setIsPlaying(false);
    }
  }, [isActive, showEmbed]);

  const fallbackToProxyOrEmbed = useCallback(() => {
    const proxyUrl = `/api/video/${asset.driveFileId}`;
    if (!triedProxy && videoSrc !== proxyUrl) {
      setTriedProxy(true);
      setVideoSrc(proxyUrl);
      setIsLoading(true);
      window.setTimeout(() => {
        const el = localRef.current;
        if (el) {
          el.load();
          el.muted = isMuted;
          el.play().catch(() => {
            setIsLoading(false);
            setHasStarted(false);
            setIsPlaying(false);
          });
        }
      }, 30);
      return;
    }

    setIsLoading(false);
    setShowEmbed(true);
    setIsPlaying(true);
    onPlay();
  }, [asset.driveFileId, isMuted, onPlay, triedProxy, videoSrc]);

  // Automatic muted inline playback when featured HELAL Media video enters the viewport
  useEffect(() => {
    if (!autoPlayWhenVisible || prefersReducedMotion || showEmbed) return;
    const targetEl = cardRef.current;
    if (!targetEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const videoEl = localRef.current;
        if (!videoEl) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          if (!userPausedRef.current && videoEl.paused) {
            videoEl.muted = true;
            setIsMuted(true);
            setHasStarted(true);
            videoEl.play().catch(() => {
              // Browser rejected autoplay: fall back gracefully to thumbnail + normal play button
              setHasStarted(false);
              setIsPlaying(false);
            });
          }
        } else {
          if (!videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      { threshold: [0, 0.45] }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [autoPlayWhenVisible, prefersReducedMotion, showEmbed]);

  const startOrTogglePlay = () => {
    if (showEmbed) {
      return;
    }

    const el = localRef.current;
    if (!el) {
      setHasStarted(true);
      setShowEmbed(true);
      onPlay();
      return;
    }

    setHasStarted(true);
    el.muted = isMuted;
    if (el.paused) {
      userPausedRef.current = false;
      setIsLoading(true);
      el.play().catch(() => {
        fallbackToProxyOrEmbed();
      });
    } else {
      userPausedRef.current = true;
      el.pause();
    }
  };

  const resetToThumbnail = () => {
    userPausedRef.current = true;
    const el = localRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // ignore seek errors on unloaded media
      }
    }
    setShowEmbed(false);
    setIsPlaying(false);
    setIsLoading(false);
    setHasStarted(false);
    setCurrentTime(0);
    onPause();
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const el = localRef.current;
    if (el) {
      el.muted = nextMuted;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    const el = localRef.current;
    if (el && Number.isFinite(nextTime)) {
      try {
        el.currentTime = nextTime;
      } catch {
        // ignore seek error if not ready
      }
    }
  };

  const requestFullscreen = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const el = localRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (typeof el.webkitEnterFullscreen === "function") {
      try {
        el.webkitEnterFullscreen();
      } catch {
        // ignore iOS fullscreen fallback errors
      }
    }
  };

  const showThumbnailCover = !hasStarted && !isPlaying && !showEmbed;
  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <article
      ref={cardRef}
      data-testid={`video-asset-card-${asset.id}`}
      data-industry={asset.groupSlug}
      data-video-player="true"
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        isActive
          ? "border-brandBlue shadow-focal bg-slateStudio"
          : "border-white/10 bg-carbon hover:border-brandPurple/50 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,0,0,0.65)]"
      }`}
    >
      <div
        style={{ aspectRatio: nativeAspect }}
        className="relative w-full bg-obsidian flex items-center justify-center overflow-hidden max-h-[540px]"
      >
        {showEmbed ? (
          <iframe
            src={`https://drive.google.com/file/d/${asset.driveFileId}/preview`}
            title={`${industryTitle} — Reel ${numStr}`}
            allow="autoplay; encrypted-media; fullscreen"
            className="h-full w-full border-0"
          />
        ) : (
          <video
            ref={setRefs}
            src={videoSrc}
            poster={asset.posterPath || undefined}
            preload={autoPlayWhenVisible ? "metadata" : "none"}
            playsInline
            muted={isMuted}
            loop={autoPlayWhenVisible}
            onPlay={() => {
              setHasStarted(true);
              setIsPlaying(true);
              setIsLoading(false);
              onPlay();
            }}
            onWaiting={() => setIsLoading(true)}
            onPlaying={() => setIsLoading(false)}
            onCanPlay={() => setIsLoading(false)}
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) {
                setDuration(d);
              }
            }}
            onTimeUpdate={(e) => {
              setCurrentTime(e.currentTarget.currentTime);
            }}
            onPause={() => {
              setIsPlaying(false);
              setIsLoading(false);
              onPause();
            }}
            onEnded={() => {
              setIsPlaying(false);
              setIsLoading(false);
              setHasStarted(false);
              setCurrentTime(0);
              onPause();
            }}
            onVolumeChange={() => {
              if (localRef.current) {
                setIsMuted(localRef.current.muted);
              }
            }}
            onError={() => {
              if (hasStarted) {
                fallbackToProxyOrEmbed();
              }
            }}
            aria-label={`${industryTitle} — Reel ${numStr}`}
            className="h-full w-full object-contain cursor-pointer"
            onClick={startOrTogglePlay}
          />
        )}

        {/* Reusable Thumbnail Cover Displayed Before Playback and After Reset */}
        {showThumbnailCover && (
          <VideoThumbnailCover
            posterPath={asset.posterPath}
            title={industryTitle}
            index={index}
            eagerLoad={eagerThumbnail || autoPlayWhenVisible}
            playLabel={copy.videosPage.playVideo}
            onPlayClick={startOrTogglePlay}
          />
        )}

        {/* Subtle Loading Spinner (only while buffering) */}
        {isLoading && (
          <div
            aria-hidden="true"
            className="pointer-events-none z-20 absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-md"
          >
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-brandBlue border-t-transparent" />
          </div>
        )}

        {/* Minimal Top Badge Bar (Industry Label + Reset Button Only) */}
        <div className="pointer-events-none z-20 absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 via-black/25 to-transparent p-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 text-xs font-medium text-alabaster">
            <span
              className={`h-2 w-2 rounded-full ${
                isPlaying || showEmbed
                  ? "bg-brand-gradient animate-pulse"
                  : "bg-white/40"
              }`}
            />
            <span>
              {industryTitle} · {numStr}
            </span>
          </span>

          {(hasStarted || showEmbed) && (
            <button
              type="button"
              onClick={resetToThumbnail}
              aria-label={copy.videosPage.resetVideo}
              title={copy.videosPage.resetVideo}
              data-testid={`video-reset-${asset.id}`}
              className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/75 text-xs text-alabaster transition hover:border-brandBlue hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
            >
              ↺
            </button>
          )}
        </div>

        {/* Always-Visible Compact Bottom Control Bar */}
        {!showEmbed && (
          <div
            dir="ltr"
            data-testid={`video-bottom-controls-${asset.id}`}
            onClick={(e) => e.stopPropagation()}
            className="z-30 absolute inset-x-0 bottom-0 flex items-center justify-between gap-2.5 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-3 pt-6 pb-3"
          >
            {/* Bottom-Left: Compact Play / Pause Button */}
            <button
              type="button"
              onClick={startOrTogglePlay}
              aria-label={
                isPlaying
                  ? copy.videosPage.pauseVideo
                  : copy.videosPage.playVideo
              }
              data-testid={`video-play-toggle-${asset.id}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/80 text-alabaster shadow-md backdrop-blur-md transition hover:border-brandBlue hover:bg-brandBlue/20 hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
            >
              {isPlaying ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
                </svg>
              )}
            </button>

            {/* Bottom-Center: Interactive Progress Seek Bar & Time */}
            <div className="flex flex-1 items-center gap-2 min-w-0">
              <div className="relative flex-1 flex items-center h-6">
                <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-brand-gradient transition-all duration-100"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Seek video timeline"
                  data-testid={`video-seek-${asset.id}`}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <span className="shrink-0 font-mono text-[10px] sm:text-[11px] text-alabaster/85 tabular-nums">
                {formatTime(currentTime)}
                {duration > 0 ? ` / ${formatTime(duration)}` : ""}
              </span>
            </div>

            {/* Bottom-Right: Always-Visible Audio/Mute Control + Fullscreen */}
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={isMuted}
                aria-label={
                  isMuted
                    ? copy.videosPage.unmuteVideo
                    : copy.videosPage.muteVideo
                }
                title={
                  isMuted
                    ? copy.videosPage.unmuteVideo
                    : copy.videosPage.muteVideo
                }
                data-testid={`video-mute-toggle-${asset.id}`}
                data-muted={isMuted ? "true" : "false"}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-md backdrop-blur-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
                  isMuted
                    ? "border-brandPink/60 bg-brandPink/20 text-brandPink hover:bg-brandPink/30"
                    : "border-white/25 bg-black/80 text-alabaster hover:border-brandBlue hover:bg-brandBlue/20 hover:text-brandBlue"
                }`}
              >
                {isMuted ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 5L6 9H2V15H6L11 19V5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 9L16 15M16 9L22 15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 5L6 9H2V15H6L11 19V5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 11.995C17.004 13.3208 16.4774 14.5924 15.54 15.53"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={requestFullscreen}
                aria-label={copy.videosPage.fullscreenVideo}
                title={copy.videosPage.fullscreenVideo}
                data-testid={`video-fullscreen-${asset.id}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/80 text-alabaster shadow-md backdrop-blur-md transition hover:border-brandBlue hover:bg-brandBlue/20 hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
