"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Locale } from "@/data/types";
import { getCopy } from "@/data/content";
import { HelalLogo } from "./HelalLogo";

const SESSION_KEY = "helal_intro_seen_v1";

export function IntroOverlay({ lang }: { lang: Locale }) {
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors in restricted environments
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setVisible(false);
      return;
    }

    setVisible(true);

    const duration = prefersReducedMotion ? 500 : 2500;
    const timer = window.setTimeout(() => {
      dismiss();
    }, duration);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss, prefersReducedMotion]);

  const easePremium: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Helal Media Production Intro"
          data-testid="intro-overlay"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  scale: 1.02,
                  filter: "blur(6px)",
                  transition: { duration: 0.5, ease: easePremium },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian px-6 text-center"
        >
          {/* Subtle brand-gradient ambient light reveal */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(129,69,202,0.18)_0%,rgba(20,172,243,0.08)_35%,transparent_68%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            {/* Official Helal Media Production Vector Logo + Brand Text */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: easePremium }}
              className="flex flex-col items-center"
            >
              <HelalLogo size="xl" priority />
              <p
                dir="ltr"
                data-testid="intro-brand-name"
                className="mt-4 font-display text-lg sm:text-2xl font-bold tracking-[0.16em] uppercase text-alabaster"
              >
                Helal Media Production
              </p>
            </motion.div>

            {/* Multicolor Brand Gradient Divider Line */}
            <motion.span
              initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.18, ease: easePremium }}
              className="my-5 h-[2px] w-28 origin-center bg-brand-gradient rounded-full"
              aria-hidden="true"
            />

            {/* Official Arabic Slogan — Unclipped, Connected, Smooth RTL Wipe Motion Reveal */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 10,
                      clipPath: "inset(-14% 0% -14% 100%)",
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                clipPath: "inset(-14% 0% -14% 0%)",
              }}
              transition={{ duration: 0.9, delay: 0.22, ease: easePremium }}
              className="w-full overflow-visible px-2"
            >
              <p
                dir="rtl"
                data-testid="intro-slogan-ar"
                className="slogan-arabic-safe text-2xl sm:text-3xl md:text-4xl font-black text-brand-gradient"
              >
                التسويق ملوش كتالوج
              </p>
            </motion.div>
          </div>

          {/* Accessible Skip Control */}
          <button
            type="button"
            onClick={dismiss}
            data-testid="intro-skip-button"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-alabaster/85 transition hover:border-brandBlue hover:text-brandBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue"
          >
            {copy.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
