"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Locale } from "@/data/types";
import { getCopy } from "@/data/content";
import { FloatingBackground } from "./FloatingBackground";

export function Hero({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const isAr = lang === "ar";
  const easePremium: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const heroImageSrc = "/portfolio/designs/latest-work/latest-work-01.webp";

  return (
    <section
      data-testid="hero-section"
      className="relative overflow-hidden border-b border-white/[0.08] bg-obsidian pb-20 sm:pb-28 lg:pb-32"
    >
      {/* Full-Width Cinematic Campaign Image (Unframed, Edge-to-Edge, Immediate LCP Paint) */}
      <div className="relative w-full overflow-hidden bg-[#090612]">
        <picture>
          <source
            type="image/avif"
            srcSet="/portfolio/designs/latest-work/latest-work-01-800w.avif 800w, /portfolio/designs/latest-work/latest-work-01-1600w.avif 1600w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/portfolio/designs/latest-work/latest-work-01-800w.webp 800w, /portfolio/designs/latest-work/latest-work-01.webp 1600w"
            sizes="100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImageSrc}
            alt={
              isAr
                ? "حملة هلال ميديا الإبداعية — 4 مشتبه فيهم"
                : "HELAL Media Creative Campaign"
            }
            data-testid="hero-campaign-image"
            width={1600}
            height={711}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="block w-full h-auto max-h-[82vh] object-cover object-center select-none"
          />
        </picture>
        {/* Subtle Bottom Gradient Fade Blending Seamlessly into Dark Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 lg:h-44 bg-gradient-to-b from-transparent via-obsidian/65 to-obsidian"
        />
      </div>

      {/* Subtle Ambient Glow & Floating Background Elements for Editorial Section Below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[45%] bg-[radial-gradient(ellipse_65%_50%_at_50%_35%,rgba(129,69,202,0.16)_0%,rgba(20,172,243,0.09)_42%,transparent_74%)]"
        aria-hidden="true"
      />
      <FloatingBackground variant="hero" />

      {/* Editorial Hero Text Directly Below Campaign Image */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* 1. Small Eyebrow Entrance */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easePremium }}
            className="inline-flex items-center gap-3 rounded-full border border-brandBlue/30 bg-white/[0.04] px-4 py-2 mb-6 sm:mb-8 backdrop-blur-sm shadow-[0_0_25px_rgba(20,172,243,0.14)]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-brand-gradient animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-alabaster/90">
              {copy.hero.eyebrow}
            </span>
          </motion.div>

          {/* 2. Large Editorial Headline Entrance */}
          <motion.h1
            data-testid="hero-headline"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: easePremium }}
            className={`font-extrabold text-alabaster ${
              lang === "ar"
                ? "font-arabic text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.24]"
                : "font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.08] tracking-tight"
            }`}
          >
            <span>{copy.hero.headlinePrefix}</span>
            <span
              data-testid="hero-accent-word"
              className="text-brand-gradient inline-block relative pb-1.5"
            >
              {copy.hero.headlineAccent}
              <motion.span
                aria-hidden="true"
                initial={
                  prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }
                }
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: 1, opacity: 0.9 }
                }
                transition={{
                  duration: 0.85,
                  delay: 0.3,
                  ease: easePremium,
                }}
                className="absolute bottom-0 left-0 right-0 h-[3px] origin-left rounded-full bg-brand-gradient shadow-[0_0_14px_rgba(243,57,141,0.65)]"
              />
            </span>
            {copy.hero.headlineSuffix && (
              <span>{copy.hero.headlineSuffix}</span>
            )}
          </motion.h1>

          {/* 3. Signature Brand Slogan — Smooth RTL Calligraphic Wipe Reveal + Gentle Studio Float */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 12,
                    clipPath: "inset(-12% 0% -12% 100%)",
                  }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(-12% 0% -12% 0%)",
                  }
            }
            transition={{ duration: 0.95, delay: 0.2, ease: easePremium }}
            className="mt-5 sm:mt-7 overflow-visible"
          >
            <motion.p
              dir="rtl"
              data-testid="hero-slogan-ar"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 4.6,
                      delay: 1.15,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }
              }
              className="slogan-arabic-safe text-2xl sm:text-3xl md:text-4xl font-black text-brand-gradient"
            >
              التسويق ملوش كتالوج
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
