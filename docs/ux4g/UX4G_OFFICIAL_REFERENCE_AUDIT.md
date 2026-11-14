# UX4G Official Reference & GIGW 3.0 Audit

**Audit Date:** 2026-11-30  
**Target Application:** BIS AI Standards Engine (`bis_web/`)  
**Status:** Audit-Only Reference Baseline (No Application Changes Made)

---

## 1. Official Documentation & Sources Inspected

| Source | URL / Identifier | Scope Reviewed | Availability |
|---|---|---|---|
| **UX4G Official Portal** | https://www.ux4g.gov.in/ | Design system overview, foundations (`F-01`–`F-03`), components, React/Angular/Flutter kits, CDN & npm distribution (`UX4G@3.4.0`, `ux4g-web-components`) | Inspected via web search |
| **UX4G Foundations — Color & Typography** | https://www.ux4g.gov.in/ (Foundations) | Brand Violet (`#6A4EFF` / `#4A2BC2`), Secondary Amber (`#C47D00` / `#FF7700`), Semantic Green (`#1AA64A` / `#128937`), Red (`#F55E57` / `#DB372D`), Orange (`#FFAB27`), Neutrals (`0`–`950`); **Noto Sans** & **Noto Sans Display** | Inspected via web search |
| **UX4G Header, Utility Bar & Footer** | https://www.ux4g.gov.in/ (Patterns) | Top accessibility/utility bar, `role="banner"`, `Skip to main content`, `A- / A / A+` text sizing, language selector, `role="contentinfo"`, `aria-current="page"` | Inspected via web search |
| **GIGW 3.0 (Guidelines for Indian Government Websites)** | https://guidelines.india.gov.in/ | 88 guidelines across Quality (25), Accessibility (50), Cybersecurity (3), Lifecycle (10); WCAG 2.1 Level AA mandate; State Emblem Act 2005 rules | Inspected (live portal + web search; `docs/GOVERNMENT_PORTAL_UI_RESEARCH.md`) |
| **Live Indian Government Portals (Prior Baseline)** | `bis.gov.in`, `standards.bis.gov.in`, `gem.gov.in`, `india.gov.in` | Header/nav anatomy, search-first service entry, notice strips, data tables, multi-column footers | Inspected (`docs/GOVERNMENT_PORTAL_UI_RESEARCH.md`; `services.india.gov.in` DNS unreachable; `igod.gov.in` TLS chain issue) |

*Limitations:* Interactive Figma Design Kits and Storybook private/internal links on `ux4g.gov.in` that require external login or interactive browsing were not downloaded; CDN CSS (`cdn.ux4g.gov.in/UX4G@3.4.0/index.css`) and npm (`ux4g-web-components`) integration patterns were verified from official documentation summaries.

---

## 2. Official UX4G Design Principles & Foundations

### 2.1 Core Principles
- **Standardized e-Governance Identity:** Unified visual language developed by NeGD (National e-Governance Division) under MeitY so citizens and institutional users experience consistent navigation, forms, and status cues across Indian public-sector portals.
- **Accessibility-First (WCAG 2.1 AA + GIGW 3.0):** Every component is engineered for keyboard operability, screen-reader landmarks, `4.5:1` minimum text contrast (`3:1` for large text/UI boundaries), and `200%` text scaling without layout breakage.
- **Tokenized Architecture:** Separates **primitive tokens** (color ramps `50`–`950`, base-4/base-8 spacing, typography scales) from **semantic tokens** (`--ux4g-color-surface-*`, `--ux4g-color-text-*`, `--ux4g-radius-*`).
- **Framework Interoperability:** Provides Bootstrap-influenced CSS bundles (`.ux4g-*`), web components (`ux4g-web-components`), and CSS isolation patterns (`.ux4g-scope`, CSS `@layer`) to avoid collisions with Tailwind or legacy stylesheets.

### 2.2 Typography (`F-02`)
- **Mandated Typefaces:** **Noto Sans** (weights `400`, `500`, `600`, `700`) for body, UI controls, tables, and navigation; **Noto Sans Display** for large display headings (`36px+`).
- **Multilingual Readiness:** Native support for English, Hindi, and Indic scripts.
- **Scale & Readability:** Clear `h1`–`h6` hierarchy, proportional line-heights (`1.4`–`1.6` for body), and support for user-controlled text scaling (`A- / A / A+` and browser zoom to `200%`).

### 2.3 Color System
- **Primary Brand Violet:** `#6A4EFF` (`500`) / `#4A2BC2` (`600` accessible dark) ramping `#F2EFFF` (`50`) to `#1A0E3D` (`950`). Note: For text and button backgrounds with white foreground, `#4A2BC2` (`600`) or darker is required to meet `>= 4.5:1` contrast (whereas `#6A4EFF` on white is borderline for small text).
- **Secondary Accent (Warm Amber / Saffron):** `#C47D00` / `#FF7700` (use dark amber `#AD4E00` / `#873800` for text on light backgrounds).
- **Semantic States:**
  - **Success / Green:** `#128937` / `#006C35` (`bg: #F2FCEF`, `border: #80DA88`)
  - **Error / Red:** `#DB372D` / `#B3251E` (`bg: #FFF8F8`, `border: #FFB3AE`)
  - **Warning / Orange:** `#D46B08` / `#AD4E00` (`bg: #FFF7E6`, `border: #FFC973`)
  - **Info / Blue:** `#1157CE` / `#04409F` (`bg: #F5FAFF`, `border: #E7F2FF`)
- **Neutrals:** `#FFFFFF` (`0`), `#FAFAFA` (`50`), `#F5F5F5` (`100`), `#E5E5E5` (`200`), `#525252` (`600`), `#171717` (`900`), `#0A0A0A` (`950`).

### 2.4 Grid & Spacing (`F-03`)
- **Base-4 / Base-8 Mathematical Scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`.
- **Responsive Multi-Column Grid:** Fluid gutters and breakpoints adapting cleanly across Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Mobile (`< 768px`) with **zero horizontal overflow**.

---

## 3. Official UX4G Component & Pattern Guidance

| Component / Pattern | Official UX4G / GIGW Specification | Relevance to BIS AI Standards Engine |
|---|---|---|
| **Top Accessibility / Utility Bar** | Mandatory on GOI-style portals: `Skip to main content` (WCAG 2.4.1), Font Size (`A- / A / A+`), Contrast toggle, Language selector, Help/Feedback links. | Essential top-of-page strip; must remain keyboard-focusable and clearly separated from primary nav. |
| **Header (`<header role="banner">`)** | Institutional emblem/mark (non-government geometric mark for academic prototype!), clear title + subtitle, global search entry. State Emblem of India is **legally prohibited** for non-government prototypes (Act of 2005). | Must establish institutional credibility without implying BIS or GOI ownership. |
| **Primary Navigation (`<nav>`)** | High-contrast horizontal bar with `aria-current="page"` on active item, >= 14px legible labels, clean mobile drawer below `1024px`. | Houses 8 core workflows without crowding or wrapping. |
| **Breadcrumbs (`<nav aria-label="Breadcrumb">`)** | Ordered list `<ol class="ux4g-breadcrumb">` with `aria-current="page"` on current item. | Required on all inner routes (`/search`, `/compliance`, `/upload`, `/standards`, `/standards/detail`, `/reports`, `/dashboard`, `/help`, `/about`, `/disclaimer`). |
| **Buttons (`.ux4g-btn*`)** | Rectangular (`4px`–`6px` radius, NOT rounded SaaS pills), clear primary/secondary/outline hierarchy, visible `2px–3px` focus ring. | Used for Search, Run Compliance, Analyze Tender, Export DOCX/PDF/CSV. |
| **Tables (`.ux4g-table*`)** | Bordered/striped high-density tables with `<thead>`, `scope="col"`, sortable column indicators, crisp status badges, and accessible pagination. | Critical for `/standards`, `/standards/detail`, `/compliance` parameter table, and `/upload` tender matrix. |
| **Forms & Inputs (`.ux4g-form-*`)** | Explicit `<label for="...">` on every `<input>`, `<select>`, `<textarea>`, and file dropzone; clear inline validation errors (`aria-describedby`). | Critical for `/search`, `/chat`, `/compliance`, `/upload`. |
| **Alerts & Notices (`.ux4g-alert*`)** | Left-accented semantic banners (`role="alert"`) for warnings, errors, and compliance disclaimers. | Essential for `UNKNOWN != PASS` warnings, QCO caveats, and non-official prototype notices. |
| **Footer (`<footer role="contentinfo">`)** | Multi-column institutional footer with `<nav aria-label="...">`, ownership/lineage, **Last Updated Date**, **Accessibility Statement**, **Disclaimer**, **Privacy/Terms**, **Sitemap**, and external link screen-reader cues (`(opens in new tab)`). | Currently missing Last Updated Date, Sitemap, and Accessibility Statement. |

---

## 4. Official Requirements vs. Project Recommendations

- **Official UX4G/GIGW Mandates (Non-Negotiable for Alignment):**
  1. Top utility bar with Skip link, `A-/A/A+`, High Contrast, `role="banner"`, `role="contentinfo"`, `aria-current="page"`.
  2. Explicit `<label>` on all form controls (including custom Radix Selects and hidden file inputs).
  3. Zero horizontal overflow across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`).
  4. `4.5:1` contrast minimum and full keyboard navigation.
  5. Institutional authenticity: **NO** State Emblem of India, Ashoka Lion, or official BIS logo; explicit academic disclaimer.
- **Architect Recommendations (Preserving UX4G Principles Where UX4G Lacks Specialized Components):**
  - UX4G does not ship a dedicated *Tender Compliance Matrix* or *Recharts Analytics* component. These should be built using UX4G table tokens (`.ux4g-table-bordered`), rectangular `4px`–`6px` cards (removing SaaS `rounded-full` pills), and UX4G semantic colors (`#128937` PASS, `#B3251E` FAIL, `#AD4E00` UNKNOWN, `#525252` NOT_APPLICABLE).
