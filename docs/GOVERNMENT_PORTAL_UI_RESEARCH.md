# Indian Government & E-Governance Portal UI/UX Research Note

**Inspection Date:** 2026-11-30  
**Project:** BIS AI Standards Engine (*AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications*)  
**Scope:** Design research grounded in live inspection of official Indian public-sector web portals and GIGW 3.0 guidelines prior to redesigning `bis_web/`.

> **Authenticity Notice:** This project is a **B.Tech Major Project prototype** (Acropolis Institute of Technology and Research, Indore). Official Government of India, BIS, NIC, and GeM portals were inspected solely as public-sector UX/UI and accessibility references. This application does **not** use the State Emblem of India, BIS official logos, or NIC/Ministry seals, and does **not** claim GIGW or STQC certification.

---

## 1. Websites & Pages Inspected

| # | Portal / Document | URL | Inspection Method & Outcome (`2026-11-30`) |
|---|---|---|---|
| 1 | Bureau of Indian Standards (BIS) Home | `https://www.bis.gov.in/?lang=en` | **Inspected (HTTP 200 + Headless Edge desktop 1440px & mobile 390px)** — loaded cleanly, 0px horizontal overflow. |
| 2 | BIS Standards Portal | `https://standards.bis.gov.in/` | **Inspected (HTTP 200 + Headless Edge desktop 1440px & mobile 390px)** — Angular SPA loaded cleanly, 0px horizontal overflow. |
| 3 | BIS Know Your Standard | `https://www.bis.gov.in/know-your-standard/?lang=en` | **Inspected (HTTP 200 + Headless Edge desktop 1440px & mobile 390px)** — breadcrumb, heading underline, video/explore layout inspected. |
| 4 | National Portal of India | `https://www.india.gov.in/` | **Partially Inspected** — HTTP 200 via `requests` (Next.js CSS/DOM inspected: `#12396c`, `#006934`, `#f2f4f8`, Noto Sans); headless browser returned `Access Denied` (WAF/bot edge rule; not bypassed). |
| 5 | GIGW 3.0 Home | `https://guidelines.india.gov.in/` | **Inspected (HTTP 200 + Headless Edge desktop 1440px & mobile 390px)** — Accessibility Tools drawer, top utility strip, horizontal nav inspected. |
| 6 | GIGW Scope and Objectives | `https://guidelines.india.gov.in/scope-and-objective/` | **Inspected (HTTP 200)** — UUU trilogy (Usability, User-centricity, Universal Accessibility), ISO 23026, WCAG 2.1, RPwD Act 2016. |
| 7 | GIGW Focus Areas | `https://guidelines.india.gov.in/focus-areas/` | **Inspected (HTTP 200)** — Quality, Accessibility, Cybersecurity, Lifecycle Management pillars & risk items (`Q.1`–`Q.5`). |
| 8 | GIGW Guidelines | `https://guidelines.india.gov.in/guidelines/` | **Inspected (HTTP 200)** — Statement / Benefit / Government Org / Developer / Evaluator breakdown; State Emblem Act 2005 rules. |
| 9 | GIGW 3.0 New Features | `https://guidelines.india.gov.in/new-features-of-gigw-3-0/` | **Inspected (HTTP 200)** — Role-based structure, WCAG 2.1 Level AA alignment, mobile responsiveness, UI/UX thrust. |
| 10 | National Government Services Portal | `https://services.india.gov.in/` | **Unreachable** — DNS `NameResolutionError` (`getaddrinfo failed`) from workspace environment; UX patterns reviewed separately via web search documentation (UX4G/GIGW). |
| 11 | Government e-Marketplace (GeM) | `https://gem.gov.in/` | **Inspected (HTTP 200 + Headless Edge desktop 1440px & mobile 390px)** — utility bar (`Font Size A- A A+`, `Skip to Main Content`, high-contrast toggle), notice banner, search bar, 4-column footer inspected. |
| 12 | Integrated Government Online Directory (IGOD) | `https://igod.gov.in/` | **Unreachable via strict TLS** — `SSLCertVerificationError` (missing local issuer chain in Python trust store; not bypassed); taxonomy conventions reviewed via web search. |

*Note on Chrome DevTools Subagent:* Interactive Chrome remote debugging (`DevToolsActivePort`) was not enabled on the user's running Chrome profile during unattended execution. Inspection was therefore performed via `requests` + `BeautifulSoup`, `search_web`, and isolated headless Microsoft Edge (Playwright) rendering at `1440x900` and `390x844`.

---

## 2. Observed Common Patterns Across Inspected Portals

### 2.1 Top Utility & Accessibility Strip
* Observed on `guidelines.india.gov.in`, `gem.gov.in`, `www.bis.gov.in`, and `www.india.gov.in` DOM:
  * A narrow utility band (`32–36px`) sits above the main identity header.
  * Left side displays jurisdictional/portal identity and a keyboard-focusable **Skip to Main Content** anchor.
  * Right side exposes **Font Size Controls (`A-`, `A`, `A+`)**, **High-Contrast / Display Mode** toggle, and quick links (`Help`, `Feedback`).

### 2.2 Institutional Header & Navigation Bar
* **Identity Band:** Crisp `#FFFFFF` background, clear typography pairing a primary title with a descriptive subtitle, paired with right-aligned status/utility actions.
* **Primary Navigation Bar:** Solid deep institutional blue/navy (`#2957A3` on `bis.gov.in`, `#1C418E` on `standards.bis.gov.in`, `#12396C` on `india.gov.in`, `#07222E` on `gem.gov.in`) with crisp rectangular links and an explicit active state.
* **Mobile Navigation:** Collapses cleanly into an accessible menu drawer toggle at `< 1024px` without horizontal page overflow (`390px` verified on `bis.gov.in`, `standards.bis.gov.in`, `guidelines.india.gov.in`, `gem.gov.in`).

### 2.3 Inner Page Anatomy (`know-your-standard`, `guidelines/*`, `standards.bis.gov.in`)
* **Breadcrumb Trail:** Placed immediately at the top of inner content (`Home > Module > Detail`) inside a subtle light container (`#F1F5F9` / `#FFFFFF` with `1px` border).
* **Search-First Service Entry (`standards.bis.gov.in`, `gem.gov.in`):** A clean white card or band featuring `"Search Indian Standards (IS) By Number or Keywords"` with a crisp rectangular input and solid deep-blue primary button (`Search`).
* **Notices & Advisory Strips (`gem.gov.in`, `bis.gov.in`):** Dedicated horizontal notice strips for real system advisories and scope boundaries rather than decorative marketing hero banners.
* **Structured Tables & Catalogues:** High-contrast borders (`#CBD5E1`), uppercase column headers on light slate (`#F1F5F9`), alternating zebra rows (`#FFFFFF` / `#F8FAFC`), crisp status badges, and explicit pagination.

### 2.4 Institutional Multi-Column Footer
* Observed on `bis.gov.in`, `guidelines.india.gov.in`, `gem.gov.in`, and `india.gov.in`:
  * Dark slate/navy footer containing organized columns for **Core Services**, **Catalogue & Resources**, **Help & Policies / Disclaimers**, and **Project/System Ownership**.
  * Explicit disclaimer statement, last-updated / snapshot metadata, and link to technical API documentation.

---

## 3. Design Decisions for BIS AI Standards Engine

### What We Will Adapt
1. **Top Accessibility Utility Bar:** Working **Skip to Main Content** link, working **Text Size (`A-`, `A`, `A+`)**, working **High-Contrast Mode** toggle, and direct links to **Help**, **About**, and **Disclaimer**.
2. **Institutional Header & Horizontal Nav:** Clean white header band featuring an original geometric academic standards mark (non-government), full official project title, API health badge, and a solid deep-navy primary navigation bar covering all real routes (`Overview`, `AI Recommendation`, `Search`, `Compliance Check`, `Tender Analyzer`, `Standards Catalogue`, `Reports & History`, `Dashboard`).
3. **Breadcrumbs & Uniform Page Shell:** Every route renders a breadcrumb trail and an institutional page title strip with clear scope subtitle.
4. **Search-First Overview & Task Panels:** Replace the SaaS gradient hero on `/` with a formal portal landing workspace: notice banner, IS number/keyword search form, quick-service cards with clear inputs/outputs, live backend corpus metrics, and authoritative resource links.
5. **Rectangular, High-Legibility Tables & Badges:** Sharp `4px`–`6px` radii, clean `1px` borders, unambiguous deterministic compliance statuses (`PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE`) where `UNKNOWN` is visibly distinct and never conflated with `PASS`.
6. **Complete Module Coverage:** Upgrade existing routes (`/`, `/chat`, `/search`, `/compliance`, `/upload`, `/standards`, `/dashboard`) AND add dedicated `/standards/detail` (or query-driven standard detail view backed by `GET /api/v1/standards/{is_number}`), `/reports` (session report/analysis register + export launcher), `/help`, `/about`, and `/disclaimer`.

### What We Will Deliberately NOT Copy
1. **No Official Government Branding:** Zero use of the State Emblem of India (prohibited by the State Emblem of India Act, 2005), Ashoka Lion, BIS logo, NIC logo, Digital India logo, or `.gov.in` claims.
2. **No Promotional Sliders / Auto-Rotating Carousels:** `bis.gov.in` and `guidelines.india.gov.in` feature promotional hero banners; we omit carousels in favor of immediate task/search utility and reduced-motion friendliness.
3. **No Fake Content:** No fake news tickers, fake testimonials, fake user avatars, or hardcoded metrics.
4. **No AI SaaS Tropes:** Eliminate gradient text (`tricolor-text`), gradient buttons (`from-blue-700 to-indigo-700`), glowing borders, and generic `"Sparkles"` AI fluff.

---

## 4. Design Token Proposal

| Token Category | Proposed Value | Rationale |
|---|---|---|
| **Page Background** | `#F4F6F9` (Light neutral slate-gray) | Matches institutional portals (`india.gov.in` `#f2f4f8`, `bis.gov.in` `#f5f5f5`) and elevates white cards. |
| **Surface / Card** | `#FFFFFF` | Crisp white primary reading surface (`bis_standards` `#fff`). |
| **Primary Structural Navy** | `#0F3561` (Hover `#1C418E`) | Inspired by `standards.bis.gov.in` (`#1c418e`) and `india.gov.in` (`#12396c`); >= 10:1 contrast with white text. |
| **Secondary Institutional Blue** | `#1D4ED8` / `#2957A3` | Links, active focus rings, and secondary action borders (`bis.gov.in` `#2957a3`). |
| **Restrained Saffron Accent** | `#C25900` (border/highlight `#D97706`) | Darker accessible saffron for high contrast (`>= 4.5:1` on white) used sparingly for key active indicators/warnings. |
| **Semantic Compliance Green** | `#116B2D` (bg `#ECFDF3`, border `#A7F3D0`) | Accessible dark India green for `PASS` / `Current` / `VERIFIED`. |
| **Semantic Fail / Critical** | `#B91C1C` (bg `#FEF2F2`, border `#FECACA`) | Clear accessible red for `FAIL` / `NON-COMPLIANT`. |
| **Semantic Unknown / Caution** | `#92400E` (bg `#FFFBEB`, border `#FDE68A`) | Explicit amber alert for `UNKNOWN` / `Superseded` / `UNVERIFIED` — visually distinct from `PASS` and `NOT_APPLICABLE`. |
| **Text Primary / Muted** | `#0F172A` / `#475569` | High-legibility slate inks (`>= 7:1` and `>= 4.8:1` on `#FFFFFF`). |
| **Border & Divider** | `#CBD5E1` (Subtle `#E2E8F0`) | Clean structural separation (`bis.gov.in` `#d3dadf`). |
| **Typography** | `Noto Sans` / `Inter` / system sans (`GeistVF` local fallback) + `GeistMonoVF` for IS designations | Matches `india.gov.in` / `guidelines.india.gov.in` (`Noto Sans`); crisp tabular numerals & monospace IS codes. |
| **Border Radius** | `4px` (`sm`), `6px` (`md`), `8px` (`lg`) | Formal rectangular institutional feel instead of bubbly SaaS pills. |
| **Max Content Width** | `1280px` (`max-w-7xl`) | Comfortable desktop density on `1280px`–`1440px` screens. |
| **Breakpoints** | Mobile `< 640px`, Tablet `640–1023px`, Desktop `>= 1024px` | Standard responsive collapse without horizontal overflow. |

---

## 5. GIGW 3.0-Inspired Checklist (Baseline Tracking)

> **Status Legend:** `implemented` | `partially implemented` | `not applicable` | `not verified`  
> *Verified on 2026-11-30 via headless Microsoft Edge Playwright (`1440x900` desktop & `390x844` mobile), `vitest` (58 tests), `tsc --noEmit`, `next lint`, and `next build`.*

| # | GIGW-Inspired Practice | Verified Status | Evidence / Notes |
|---|---|---|---|
| 1 | **Skip to Main Content** link | `implemented` | Top utility bar first focusable link targeting `#main-content` (`site-nav.tsx`). |
| 2 | **Text Size Controls (`A-` / `A` / `A+`)** | `implemented` | Verified toggling `A+` updates `<html data-font-scale="lg">` cleanly without layout breakage. |
| 3 | **High-Contrast Mode Toggle** | `implemented` | CSS class `.high-contrast` on `<html>` enforcing stark institutional contrast (`globals.css`). |
| 4 | **Visible Keyboard Focus Indicators** | `implemented` | Explicit `:focus-visible` `2px solid` outline across links, tabs, buttons, and inputs. |
| 5 | **Semantic Landmarks & Heading Hierarchy** | `implemented` | `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, and single `<h1>` per page verified. |
| 6 | **Breadcrumb Navigation** | `implemented` | Rendered on every non-home route via `Breadcrumbs` (`<nav aria-label="Breadcrumb">`, unit-tested). |
| 7 | **Consistent Navigation & Mobile Drawer** | `implemented` | Responsive nav bar + mobile drawer with `0px` horizontal overflow across `390x844` and `1440x900`. |
| 8 | **Form Labels, Validation & Error Clarity** | `implemented` | Explicit `<label htmlFor>` bindings and descriptive non-leaking errors across Search, Compliance, Tender forms. |
| 9 | **Accessible Data Tables & Pagination** | `implemented` | Semantic `<table>`/`<th>` scopes, sorting, `[25, 50, 100]` pagination, and CSV/DOCX/PDF/HTML export controls. |
| 10 | **Reduced Motion Support** | `implemented` | `@media (prefers-reduced-motion: reduce)` suppresses animations/transitions globally in `globals.css`. |
| 11 | **About, Help, and Disclaimer Pages** | `implemented` | Dedicated `/help`, `/about`, and `/disclaimer` routes verified HTTP 200 with zero console errors. |
| 12 | **Official Government Identity / Emblem** | `not applicable` | Deliberately omitted: academic B.Tech Major Project prototype, not a Government of India site. |
| 13 | **STQC / GIGW Formal Certification** | `not applicable` | Academic prototype; no official certification audit performed or claimed. |
| 14 | **Multilingual Regional Translation** | `partially implemented` | English (`en-IN`) interface with IS domain terminology; full Hindi/regional UI translation out of current prototype scope. |
