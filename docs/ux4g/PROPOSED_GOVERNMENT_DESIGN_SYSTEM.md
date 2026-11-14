# Proposed Government-Style Design System (Revised — National Portal & MyGov Direction)

**Status:** Proposal Only — Pending Visual Approval (No Application Changes Made)  
**Target Workspace:** `D:\Major\bis_web\`  
**Reference Hierarchy:**
1. **National Portal of India (`india.gov.in`):** Primary visual and information architecture reference (institutional blue authority, utility strip, search-first + trending topics, categorized service directory, statistics, structured footer).
2. **MyGov India (`mygov.in`):** Secondary reference for accessibility controls, structured activity categories, statistics highlights, and engagement/guidance sections.
3. **UX4G (`ux4g.gov.in`):** Mandatory component, token, and Noto Sans typography reference.
4. **GIGW 3.0 (`guidelines.india.gov.in`):** Accessibility (WCAG 2.1 Level AA), governance, and website quality requirements.

> **Authenticity Notice:** This is a **B.Tech Major Project academic prototype** (Acropolis Institute of Technology and Research, Indore). The palette and layout are inspired by Indian government portal conventions and do **not** represent an official BIS or Government of India specification or endorsement. No State Emblem of India or official BIS seal is used.

---

## 1. Visual Identity & Rejection of Previous Deep-Indigo Direction

The earlier deep-indigo/violet (`#3D239F` / `#4A2BC2`) direction is **superseded**. The revised design adopts a **restrained Institutional Blue** government portal aesthetic:
- **Included:** Clean `#FFFFFF` surfaces on `#F3F5F7` light neutral canvas, `#173B65` institutional blue navigation & headers, `#315F8C` secondary service blue, `#D9A441` warm gold-amber structural accents, prominent search with suggested queries, categorized service grids, verified corpus statistics, and a GIGW-compliant footer.
- **Excluded:** Deep-purple navigation, SaaS dashboards, dark oversized hero sections, glassmorphism, excessive rounded cards (`rounded-full` pills), decorative gradients, neon accents, blueprint-grid backgrounds, and startup tropes.

---

## 2. Colour System & WCAG 2.1 AA Verification

### 2.1 Core Institutional Palette
| Token | Hex | Role | WCAG 2.1 AA Contrast Check |
|---|---|---|---|
| `--gov-blue-primary` | `#173B65` | Primary nav bar, institutional headers, primary CTA buttons, footer base | `11.17:1` with `#FFFFFF` (AAA) |
| `--gov-blue-secondary` | `#315F8C` | Secondary buttons, links, hover states, section accents | `6.69:1` with `#FFFFFF` (AA+) |
| `--gov-accent-warm` | `#D9A441` | Structural bottom border on active nav, indicator rules, badge fill with `#173B65` text | `4.89:1` against `#173B65` (AA); **never** used as small text on white |
| `--gov-accent-warm-ink` | `#8A5A00` | Warm-accent text/labels on light surfaces | `5.7:1` on `#FFFFFF` (AA) |
| `--gov-bg-canvas` | `#F3F5F7` | Main page background | `11.1:1` with `#263746` (AAA) |
| `--gov-surface` | `#FFFFFF` | Cards, forms, tables, search panels (`1px solid #D5DCE4` border) | `12.2:1` with `#263746` (AAA) |
| `--gov-text-primary` | `#263746` | Primary headings & body copy | `12.2:1` on `#FFFFFF` (AAA) |
| `--gov-text-muted` | `#4F6070` | Subtitles, metadata, captions | `6.3:1` on `#FFFFFF` (AA+) |

### 2.2 Semantic Compliance & QCO Status Tokens (Never Overridden by Theme)
| Status | Text | Background | Border | Contrast | Meaning |
|---|---|---|---|---|---|
| `PASS` / `VERIFIED` | `#116B2D` | `#ECFDF3` | `#86EFAC` | `6.8:1` | Meets clause threshold / Verified mandatory QCO |
| `FAIL` | `#B91C1C` | `#FEF2F2` | `#FCA5A5` | `6.2:1` | Violates mandatory clause threshold |
| `UNKNOWN` / `AMBIGUOUS` / `SUPERSEDED_OR_CHANGED` | `#8A4B00` | `#FFFBEB` | `#FCD34D` | `6.6:1` | Missing/ambiguous data (`UNKNOWN != PASS`) or superseded QCO |
| `NOT_APPLICABLE` | `#475569` | `#F1F5F9` | `#CBD5E1` | `7.1:1` | Outside declared sector/scope or voluntary standard |
| `NOT_FOUND` | `#334155` | `#F8FAFC` | `#94A3B8` | `9.4:1` | Absent from 44-entry audited QCO index |

---

## 3. Typography, Spacing & Grid (UX4G Foundations)

- **Typefaces:** `Noto Sans` (`400`, `500`, `600`, `700`) for body, forms, tables, and navigation; `Noto Sans Display` for `H1` (`28–32px`) and `H2` (`20–22px`); `GeistMonoVF` exclusively for IS designations (`IS 694:2010`), numeric tolerances, and enrollment IDs.
- **Readable Sizing:** Body `16px`, Navigation `14px` semibold, Utility bar `12.5px`, Table cells `14px`, Form labels `14px` semibold.
- **Radius & Borders:** Formal `4px` (`rounded`) buttons/inputs/badges and `6px` (`rounded-md`) panels with `1px solid #D5DCE4`. Zero `rounded-full` SaaS pills.
- **Container:** `max-w-7xl` (`1280px`), base-4/8 spacing scale (`8px`, `16px`, `24px`, `32px`), zero horizontal overflow at `1440px`, `768px`, and `390px`.

---

## 4. National Portal & MyGov-Inspired Page Architecture

### 4.1 Global Shell (`<header role="banner">`, `<main>`, `<footer role="contentinfo">`)
1. **Top Accessibility & Utility Strip (`#0F2947` / `#173B65`, `38px`):**
   - Left: Text-only institutional identity (`AITR Indore · Dept. of IT · Academic Major Project Prototype` — **no** tricolor flag SVG) + `Official BIS Portal` (`(opens in new tab)` sr-text).
   - Right: `Skip to main content`, `A- / A / A+` font scaling, `High Contrast` toggle, `Help`, `Accessibility Statement`, `Disclaimer`.
2. **Institutional Identity Band (`#FFFFFF`):**
   - Original non-government geometric standards mark + `BIS AI Standards Engine` + descriptive subtitle + live `System Online` status + `Standards Catalogue` quick link + Mobile `Menu` button (`< 1024px`).
3. **Solid Primary Navigation Bar (`#173B65` desktop, collapsible drawer `< 1024px`):**
   - 8 routes (`Overview`, `AI Recommendation`, `Search`, `Compliance Check`, `Tender Analyzer`, `Standards Catalogue`, `Reports`, `Dashboard`) in `14px` white text; active tab marked with `#D9A441` bottom accent bar and `#0F2947` background (`aria-current="page"`).
4. **Structured Institutional Footer (`#173B65`):**
   - 4–5 organized `<nav>` columns (**Core Workflows**, **Standards & Data**, **Governance & Policies** including `/accessibility` & `/sitemap`, **External References** with `(opens in new tab)` sr-text, **Project Ownership & Last Updated Date**).

### 4.2 Homepage (`/`) Information Architecture
1. **Prominent Search & Discovery Band** (white surface on `#F3F5F7` canvas, no blueprint grid): Search by IS number, product, or material + **Trending / Sample Searches** (`IS 694:2010`, `IS 269:2015`, `drinking water quality limits`, `LED street lighting luminaires`).
2. **Quick-Access Procurement Services (6-card structured grid):** Search Standards, AI Recommendations, Product Compliance, Tender Analysis, Standards Catalogue, Reports.
3. **Verified Corpus Statistics Highlight Bar (MyGov-inspired):** `1,000` Canonical Standards (`820` Current / `180` Superseded), `24,353` Indexed Chunks across `16` Technical Divisions, `44` Audited QCO Entries (`33` Verified Mandatory).
4. **Categorized Information & Announcements (2-column split):**
   - Left: **Featured Standards & QCO Scope Summary** (backed by actual corpus/QCO counts, no fabricated news).
   - Right: **Operational Advisories & Verification Policy** (`UNKNOWN != PASS`, offline extractive fallback, official BIS reference links).

### 4.3 Service Page Template (`/search`, `/compliance`, `/upload`, `/standards`, `/chat`, `/reports`, `/dashboard`)
- **Breadcrumbs** (`<nav aria-label="Breadcrumb">`) -> **Structured Institutional Title Band** (`H1`, concise description, right-aligned export/action button, no SaaS pill tag) -> **Clearly Labelled Form / Filter Panel** -> **High-Legibility Tables / Semantic Badges** -> **Report Export Bar (DOCX/PDF/CSV)**.
