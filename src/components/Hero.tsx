"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Locale } from "@/data/types";
import { getCopy } from "@/data/content";
import { FloatingBackground } from "./FloatingBackground";

export function Hero({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();

  const easePremium: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      data-testid="hero-section"
      className="relative overflow-hidden border-b border-white/[0.08] bg-obsidian pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-44"
    >
      {/* Subtle multicolor brand ambient studio glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_18%,rgba(129,69,202,0.18)_0%,rgba(20,172,243,0.1)_40%,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brandBlue/40 to-transparent"
        aria-hidden="true"
      />

      {/* Floating Background Elements */}
      <FloatingBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          {/* 1. Small Eyebrow Entrance */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easePremium }}
            className="inline-flex items-center gap-3 rounded-full border border-brandBlue/30 bg-white/[0.04] px-4 py-2 mb-8 sm:mb-10 backdrop-blur-sm shadow-[0_0_25px_rgba(20,172,243,0.14)]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-brand-gradient animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-alabaster/90">
              {copy.hero.eyebrow}
            </span>
          </motion.div>

          {/* 2. Large Editorial Headline Entrance (Natural, Uncompressed Proportions) */}
          <motion.h1
            data-testid="hero-headline"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: easePremium }}
            className={`font-extrabold text-alabaster ${
              lang === "ar"
                ? "font-arabic text-4xl sm:text-6xl md:text-7xl lg:text-[4.85rem] leading-[1.24]"
                : "font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.08] tracking-tight"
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
                initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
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
            {copy.hero.headlineSuffix && <span>{copy.hero.headlineSuffix}</span>}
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
            className="mt-6 sm:mt-8 overflow-visible"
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
