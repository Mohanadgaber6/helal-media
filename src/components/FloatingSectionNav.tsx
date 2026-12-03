"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Locale } from "@/data/types";
import {
  DESIGN_SHOWCASE_BOXES,
  VIDEO_INDUSTRY_GROUPS,
  WEBSITE_PROJECTS,
} from "@/data/content";

interface NavItem {
  id: string;
  label: string;
  href: string;
  isCurrentPageAnchor?: boolean;
}

export function FloatingSectionNav({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}`;
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isAr = lang === "ar";

  const isVideos = pathname.startsWith(`/${lang}/work/videos`);
  const isDesigns = pathname.startsWith(`/${lang}/work/designs`);
  const isWebsites = pathname.startsWith(`/${lang}/work/websites`);
  const isWorkHub = pathname === `/${lang}/work`;

  // Build contextual section navigation items using canonical data
  const portfolioLinks: NavItem[] = [
    {
      id: "hub-designs",
      label: isAr ? "التصميمات" : "Designs",
      href: `/${lang}/work/designs`,
    },
    {
      id: "hub-videos",
      label: isAr ? "الفيديوهات" : "Videos",
      href: `/${lang}/work/videos`,
    },
    {
      id: "hub-websites",
      label: isAr ? "المواقع الإلكترونية" : "Websites",
      href: `/${lang}/work/websites`,
    },
  ];

  const sectionItems: NavItem[] = isVideos
    ? [
        {
          id: "helal-media-intro",
          label: "HELAL Media",
          href: `#helal-media-intro`,
          isCurrentPageAnchor: true,
        },
        ...VIDEO_INDUSTRY_GROUPS.map((g) => ({
          id: g.slug,
          label: g.title[lang],
          href: `#${g.slug}`,
          isCurrentPageAnchor: true,
        })),
      ]
    : isDesigns
    ? DESIGN_SHOWCASE_BOXES.map((b, idx) => ({
        id: `showcase-box-${idx + 1}`,
        label: b.eyebrow ? b.eyebrow[lang] : b.title[lang],
        href: `#showcase-box-${idx + 1}`,
        isCurrentPageAnchor: true,
      }))
    : isWebsites
    ? WEBSITE_PROJECTS.map((p) => ({
        id: p.slug,
        label: isAr && p.arabicName ? p.arabicName : p.name,
        href: `#${p.slug}`,
        isCurrentPageAnchor: true,
      }))
    : [];

  // Only show on portfolio pages where quick section jumping adds clear value
  const shouldRender = isVideos || isDesigns || isWebsites || isWorkHub;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape or outside click
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  if (!shouldRender) return null;

  const handleAnchorClick = (id: string) => {
    setActiveId(id);
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  // Position on the OPPOSITE side of FloatingWhatsApp (which is right-6 in EN / left-6 in AR)
  const positionClass = isAr
    ? "right-3 sm:right-5 bottom-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2"
    : "left-3 sm:left-5 bottom-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2";

  return (
    <div
      ref={containerRef}
      dir={isAr ? "rtl" : "ltr"}
      data-testid="floating-section-nav"
      className={`fixed z-40 ${positionClass}`}
    >
      {/* Collapsed Compact Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? isAr
              ? "إغلاق قائمة الأقسام"
              : "Close quick section navigation"
            : isAr
            ? "تصفح أقسام الأعمال"
            : "Quick section navigation"
        }
        data-testid="floating-section-nav-toggle"
        className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-bold backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue ${
          open
            ? "border-brandBlue/70 bg-[#141026]/95 text-alabaster"
            : "border-white/20 bg-obsidian/85 text-alabaster/90 hover:border-brandBlue/60 hover:bg-[#141026]/95"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 text-brandBlue transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="14" y2="12" />
          <line x1="4" y1="18" x2="18" y2="18" />
        </svg>
        <span className="hidden sm:inline">
          {isAr ? "الأقسام" : "Sections"}
        </span>
      </button>

      {/* Expanded Slide-Out Menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label={isAr ? "تنقل سريع للأقسام" : "Quick Section Navigation"}
            data-testid="floating-section-nav-panel"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: isAr ? 16 : -16, scale: 0.96 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: isAr ? 16 : -16, scale: 0.96 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute bottom-14 md:bottom-auto md:top-1/2 md:-translate-y-1/2 ${
              isAr ? "right-0 md:right-14" : "left-0 md:left-14"
            } w-64 max-h-[68vh] overflow-y-auto rounded-2xl border border-brandPurple/40 bg-[#0C0918]/95 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl`}
          >
            {/* Portfolio Hubs */}
            <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brandBlue">
              {isAr ? "معرض الأعمال" : "Portfolio"}
            </p>
            <div className="flex flex-col space-y-1 mb-3">
              {portfolioLinks.map((item) => {
                const isCurrent = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    data-testid={`floating-nav-link-${item.id}`}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      isCurrent
                        ? "bg-brand-gradient text-alabaster shadow-sm"
                        : "text-pewter hover:bg-white/[0.06] hover:text-alabaster"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[11px] opacity-80">
                      {isAr ? "←" : "→"}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* On-Page Subsections */}
            {sectionItems.length > 0 && (
              <>
                <div className="my-2 border-t border-white/10" />
                <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-pewter">
                  {isAr ? "أقسام الصفحة" : "On This Page"}
                </p>
                <div className="flex flex-col space-y-1">
                  {sectionItems.map((sec) => {
                    const isSecActive = activeId === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => handleAnchorClick(sec.id)}
                        data-testid={`floating-nav-sec-${sec.id}`}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-xs font-medium transition ${
                          isSecActive
                            ? "border border-brandBlue/50 bg-brandBlue/15 text-alabaster"
                            : "text-pewter hover:bg-white/[0.05] hover:text-alabaster"
                        }`}
                      >
                        <span className="truncate">{sec.label}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
