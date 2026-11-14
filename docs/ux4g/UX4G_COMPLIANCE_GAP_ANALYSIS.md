# UX4G Compliance Gap Analysis

**Audit Date:** 2026-11-30  
**Baseline:** Official UX4G Design System (`ux4g.gov.in`), GIGW 3.0, and WCAG 2.1 Level AA  
**Evidence:** Playwright inspection (`1440×900`, `768×1024`, `390×844`) across all 13 routes on `D:\Major\bis_web` (`:3005`) and legacy `:3000` comparison.

---

## 1. Priority Classification Summary

### P0 — Critical
1. **Stale Server Process on Port `3000` (`PID 4392`):** Serves the pre-redesign SaaS UI from `D:\Shreyansh PC\Project\160-39-1-4-main\bis_web` instead of `D:\Major\bis_web`.
2. **Unlabeled Form Controls (WCAG 1.3.1 / 4.1.2):**
   - `/upload`: Hidden `<input type="file">` in `UploadDropzone` has no `aria-label` or associated `<label>` (`unlabeledInputs = 1`).
   - `/chat`: `Passages (top-k)` Radix `<Select>` leaves an unlabeled native `<select>`/`input` in the DOM (`unlabeledInputs = 1`).
3. **Missing GIGW 3.0 Mandatory Governance Links & Metadata:** No **Last Updated Date**, **Accessibility Statement**, **Sitemap**, or **Privacy/Terms** links in `SiteFooter`.

### P1 — High
1. **Tablet Horizontal Overflow on `/standards` (`801px > 768px`):** Filter bar (`Search` + `All Divisions` + `All Statuses` + `QCO Only`) overflows the `768px` viewport, clipping `QCO Only`.
2. **Non-Authoritative Primary Navigation (`site-nav.tsx`):** White nav bar with `12px` (`text-xs`) labels lacks the high-contrast institutional nav band characteristic of UX4G/GIGW portals.
3. **SaaS Visual Tropes in `PageHeader`, Homepage, and Footer:**
   - `rounded-full` pill tags on every `PageHeader` (`Hybrid Retrieval + RAG`, etc.) and footer CTAs.
   - `.ux4g-grid-backdrop` developer-style blueprint grid on `/`.
   - Footer badge `"UI Aligned to UX4G & GIGW Principles"` risks implying formal certification without STQC/UX4G audit.
4. **National Flag SVG Next to College Name (`site-nav.tsx` L99–103):** Miniature tricolor flag icon next to `"B.Tech Major Project Prototype · AITR Indore"` blurs academic prototype vs. official government portal boundaries.

### P2 — Medium
1. **Typography Sizing & Hierarchy:** Nav (`12px`), utility bar (`11px`), and footer (`12px`) are below comfortable `14px` government portal minimums; `/search` and `/chat` skip from `H1` (`PageHeader`) to `H3` (`CardTitle`) inside `<main>`.
2. **Raw Internal Identifiers Exposed:** `/standards/detail` renders `(IS|694|None|None|2010|None)`; `/search` renders raw API path `/recommend/pdf`.
3. **404 Route Console Errors (`not-found.tsx`):** `13` console errors observed during Playwright load of `/nonexistent-route-audit`.
4. **Inconsistent Table Usage:** `/about` uses a raw HTML `<table>` instead of the shared `<Table>` component; `QCO` breakdown in `/dashboard` uses raw `<table>`.

### P3 — Low
1. **Missing Screen-Reader Cue on External Links:** External links (`Official BIS Portal`, `Archive`) use a visual `ExternalLink` icon (`aria-hidden="true"`) without visually hidden `(opens in new tab)` text required by UX4G footer/link guidance.
2. **Mobile Utility Bar Density (`390×844`):** Text-size and contrast controls wrap onto a second line cleanly, but lack explicit `Help / Disclaimer` quick access without opening the hamburger drawer.

---

## 2. Detailed Area-by-Area Gap Analysis

| UI Area | Current State (`D:\Major\bis_web`) | UX4G / GIGW Expectation | Gap | Recommended Correction |
|---|---|---|---|---|
| **Runtime / Deployment** | Port `3000` occupied by old PID `4392` (`160-39-1-4-main`) | Active workspace `D:\Major\bis_web` served cleanly | **Critical (P0)** | Stop stale PID `4392` before starting/verifying `D:\Major\bis_web` |
| **Utility Bar** | Has `Skip`, `A-/A/A+`, `High Contrast`, `Help/About/Disclaimer`, but `11px` text & flag SVG | Clean `36px` strip, `12–13px` readable controls, no flag/emblem confusion | **High (P1)** | Remove flag SVG; increase utility text to `12px`; add Accessibility Statement link |
| **Primary Header & Nav** | White nav bar, `12px` text, icon+text crowded across 8 items | Solid institutional primary nav bar (`#3D239F` / `#24145C` or `#0F3561`), `13–14px` semibold links, crisp active tab | **High (P1)** | Rebuild nav bar with high-contrast UX4G primary surface and clear active indicator |
| **Page Header** | White card (`rounded-lg`) with `rounded-full` SaaS pill tag | Full-bleed or structured institutional title band with left accent bar, no SaaS pills | **High (P1)** | Replace card+pill `PageHeader` with crisp rectangular institutional title band |
| **Homepage (`/`)** | `.ux4g-grid-backdrop` + 6 rounded SaaS-like module cards | Structured e-governance service directory, crisp search band, official-style notice strip | **High (P1)** | Replace blueprint grid with clean neutral surface (`#F5F5F5`/`#FAFAFA`) and rectangular service panels |
| **Forms & File Upload** | `/chat` Select & `/upload` file input flagged as unlabeled | 100% `<label>` / `aria-label` coverage (WCAG 1.3.1, 4.1.2) | **Critical (P0)** | Add explicit `aria-label` / `<label>` to `UploadDropzone` input and `ChatPanel` Select |
| **Tables (`/standards`, `/about`)** | `/standards` overflows at `768px` (`801 > 768`); `/about` uses raw `<table>` | `0px` overflow at all breakpoints; `scope="col"` on all `<th>`; unified `<Table>` | **High (P1)** | Make `/standards` filter bar `flex-wrap`; standardize all tables on `<Table>` with `scope="col"` |
| **Footer** | 5-col + pre-footer SaaS CTA + `"UI Aligned to UX4G"` pill; no Last Updated/Sitemap | Institutional `role="contentinfo"` with `<nav>`, Last Updated Date, Sitemap, Accessibility Statement, Privacy/Disclaimer | **Critical (P0)** | Remove SaaS CTA & alignment pill; add Last Updated Date, Sitemap, Accessibility Statement, `(opens in new tab)` sr-text |

---

## 3. Functionality Preservation Requirements

During the upcoming redesign, **zero business logic or API contracts may be altered**:
1. **`UNKNOWN != PASS` Gate:** Preserve amber `UNKNOWN (Manual Review)` badge styling and grade-capping behavior on `/compliance` and `/upload`.
2. **QCO Audit States:** Preserve all 5 distinct QCO states (`VERIFIED`, `NOT_APPLICABLE`, `SUPERSEDED_OR_CHANGED`, `NOT_FOUND`, `AMBIGUOUS`).
3. **Provenance & Grounding:** Preserve `Extracted from standards` vs `Generated by LLM` badges and unsupported-citation warnings in `AnswerPanel` and `ChatPanel`.
4. **Exports:** Preserve DOCX, PDF, and CSV downloads across `/search`, `/chat`, `/compliance`, `/upload`, `/standards`, and `/reports`.
