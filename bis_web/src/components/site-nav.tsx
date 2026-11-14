"use client";

import {
  AlertCircle,
  BookOpen,
  Contrast,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FileUp,
  Home,
  LayoutDashboard,
  Library,
  Menu,
  MessageSquareText,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { ApiStatus } from "@/components/api-status";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/chat", label: "AI Recommendation", icon: MessageSquareText },
  { href: "/search", label: "Search", icon: Search },
  { href: "/compliance", label: "Compliance Check", icon: ShieldCheck },
  { href: "/upload", label: "Tender Analyzer", icon: FileUp },
  { href: "/standards", label: "Standards Catalogue", icon: Library },
  { href: "/reports", label: "Reports", icon: FileSpreadsheet },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

type FontScale = "sm" | "md" | "lg";

export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [fontScale, setFontScale] = React.useState<FontScale>("md");
  const [highContrast, setHighContrast] = React.useState(false);

  React.useEffect(() => {
    try {
      const savedScale = window.localStorage.getItem("bis_font_scale") as FontScale | null;
      const savedContrast = window.localStorage.getItem("bis_high_contrast") === "1";
      if (savedScale && ["sm", "md", "lg"].includes(savedScale)) {
        setFontScale(savedScale);
        document.documentElement.setAttribute("data-font-scale", savedScale);
      }
      if (savedContrast) {
        setHighContrast(true);
        document.documentElement.classList.add("high-contrast");
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function applyFontScale(scale: FontScale) {
    setFontScale(scale);
    document.documentElement.setAttribute("data-font-scale", scale);
    try {
      window.localStorage.setItem("bis_font_scale", scale);
    } catch {
      // Ignore
    }
  }

  function toggleHighContrast() {
    const next = !highContrast;
    setHighContrast(next);
    document.documentElement.classList.toggle("high-contrast", next);
    try {
      window.localStorage.setItem("bis_high_contrast", next ? "1" : "0");
    } catch {
      // Ignore
    }
  }

  return (
    <header className="w-full bg-white" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* 1. Institutional Utility & Accessibility Strip (GIGW 3.0 / National Portal Pattern) */}
      <div className="border-b border-white/10 bg-ux4g-primary-900 text-xs text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-white">
              AITR Indore · Dept. of Information Technology (B.Tech Major Project Prototype)
            </span>
            <span className="hidden text-slate-400 sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href="https://www.bis.gov.in/"
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-1 text-slate-200 transition-colors hover:text-white hover:underline sm:inline-flex"
            >
              <span>Official BIS Portal</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#main-content"
              className="hidden text-slate-200 underline-offset-2 hover:text-white hover:underline md:inline"
            >
              Skip to main content
            </a>

            <span className="hidden text-slate-500 md:inline" aria-hidden="true">
              |
            </span>

            <div className="flex items-center gap-1" role="group" aria-label="Text size controls">
              <button
                type="button"
                onClick={() => applyFontScale("sm")}
                aria-pressed={fontScale === "sm"}
                aria-label="Decrease text size"
                className={cn(
                  "rounded-sm px-1.5 py-0.5 text-xs font-semibold transition-colors",
                  fontScale === "sm"
                    ? "border border-white bg-white text-ux4g-primary-900"
                    : "border border-white/25 text-slate-100 hover:border-white/60 hover:text-white",
                )}
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => applyFontScale("md")}
                aria-pressed={fontScale === "md"}
                aria-label="Reset default text size"
                className={cn(
                  "rounded-sm px-1.5 py-0.5 text-xs font-semibold transition-colors",
                  fontScale === "md"
                    ? "border border-white bg-white text-ux4g-primary-900"
                    : "border border-white/25 text-slate-100 hover:border-white/60 hover:text-white",
                )}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => applyFontScale("lg")}
                aria-pressed={fontScale === "lg"}
                aria-label="Increase text size"
                className={cn(
                  "rounded-sm px-1.5 py-0.5 text-xs font-semibold transition-colors",
                  fontScale === "lg"
                    ? "border border-white bg-white text-ux4g-primary-900"
                    : "border border-white/25 text-slate-100 hover:border-white/60 hover:text-white",
                )}
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              aria-label={highContrast ? "Switch to standard contrast" : "Enable high contrast mode"}
              className={cn(
                "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-xs font-semibold transition-colors",
                highContrast
                  ? "border-ux4g-secondary-300 bg-ux4g-secondary-300 text-ux4g-primary-950"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20",
              )}
            >
              <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{highContrast ? "Standard" : "High Contrast"}</span>
            </button>

            <nav className="hidden items-center gap-2 lg:flex" aria-label="Utility links">
              <span className="text-slate-500" aria-hidden="true">
                |
              </span>
              <Link href="/help" className="text-slate-100 hover:text-white hover:underline">
                Help
              </Link>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <Link href="/accessibility" className="text-slate-100 hover:text-white hover:underline">
                Accessibility
              </Link>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <Link href="/disclaimer" className="text-slate-100 hover:text-white hover:underline">
                Disclaimer
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* 2. Institutional Identity Band (Academic geometric mark — no official Govt seals) */}
      <div className="border-b border-ux4g-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3.5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-ux4g-primary-900 bg-ux4g-primary-700 text-white"
              aria-hidden="true"
            >
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
                <rect x="4" y="4" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M9 11h14" stroke="#D9A441" strokeWidth="2.4" strokeLinecap="square" />
                <path d="M9 16h10M9 21h9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="square" />
              </svg>
            </span>

            <div className="min-w-0">
              <span className="block truncate font-display text-lg font-bold tracking-tight text-ux4g-primary-700 sm:text-xl">
                BIS AI Standards Engine
              </span>
              <span className="hidden truncate text-xs text-ux4g-neutral-600 sm:block">
                Indian Standards Identification &amp; Procurement Compliance Support Portal
              </span>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden md:block">
              <ApiStatus />
            </div>
            <Link
              href="/search"
              className="hidden items-center gap-1.5 rounded bg-ux4g-primary-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-ux4g-primary-500 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search Standards</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-primary-nav"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center gap-1.5 rounded border border-ux4g-neutral-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-ux4g-neutral-900 hover:bg-ux4g-neutral-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Solid Institutional Blue Primary Navigation Bar (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-b-[3px] border-ux4g-secondary-500 bg-ux4g-primary-700 lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center px-4 sm:px-6">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap border-r border-white/10 px-3.5 py-3 text-sm font-semibold transition-colors first:border-l",
                  active
                    ? "bg-ux4g-primary-900 text-white shadow-[inset_0_-3px_0_#D9A441]"
                    : "text-slate-100 hover:bg-ux4g-primary-500 hover:text-white",
                )}
              >
                <link.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-b-2 border-ux4g-secondary-500 bg-white lg:hidden"
        >
          <div className="mx-auto max-w-7xl divide-y divide-ux4g-neutral-200 px-4 py-2">
            <div className="pb-2">
              <ApiStatus />
            </div>
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded px-3 py-2.5 text-sm font-semibold",
                    active
                      ? "bg-ux4g-primary-50 text-ux4g-primary-700"
                      : "text-ux4g-neutral-800 hover:bg-ux4g-neutral-100",
                  )}
                >
                  <link.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <div className="flex flex-wrap gap-4 pt-2.5 text-xs text-ux4g-neutral-700">
              <Link href="/help" className="flex items-center gap-1 hover:text-ux4g-primary-700 hover:underline">
                <BookOpen className="h-3.5 w-3.5" /> Help
              </Link>
              <Link href="/accessibility" className="flex items-center gap-1 hover:text-ux4g-primary-700 hover:underline">
                <ShieldCheck className="h-3.5 w-3.5" /> Accessibility
              </Link>
              <Link href="/about" className="flex items-center gap-1 hover:text-ux4g-primary-700 hover:underline">
                <FileCheck2 className="h-3.5 w-3.5" /> About
              </Link>
              <Link href="/disclaimer" className="flex items-center gap-1 hover:text-ux4g-primary-700 hover:underline">
                <AlertCircle className="h-3.5 w-3.5" /> Disclaimer
              </Link>
            </div>
          </div>
        </nav>
      )}

      {/* 4. Academic Scope & Official Verification Notice Strip */}
      <div className="border-b border-ux4g-orange-300 bg-ux4g-orange-50 text-xs text-ux4g-orange-900">
        <div className="mx-auto flex max-w-7xl items-start gap-2.5 px-4 py-2 sm:items-center sm:px-6">
          <span className="shrink-0 rounded-sm bg-ux4g-orange-800 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
            Academic Prototype
          </span>
          <p className="leading-snug">
            Not an official BIS or Government of India portal. Always verify standards and Gazette
            notifications via official BIS publications.{" "}
            <Link
              href="/disclaimer"
              className="font-semibold text-ux4g-primary-700 underline underline-offset-2 hover:text-ux4g-primary-900"
            >
              Read methodology &amp; scope policy
            </Link>
          </p>
        </div>
      </div>
    </header>
  );
}
