# Current UI Audit & Root Cause Investigation

**Audit Date:** 2026-11-30  
**Repository:** `D:\Major\bis_web\` (Next.js 14.2.15 App Router, React 18, TypeScript 5, Tailwind CSS 3.4.1, Radix UI, Lucide, Recharts, Axios)  
**Backend:** FastAPI (`http://127.0.0.1:8000`, proxied via `next.config.mjs` `/api/v1/*`)  
**Visual Evidence Directory:** `docs/ux4g/screenshots/` (39 viewport screenshots + 3 interactive/contrast screenshots + 3 legacy `:3000` screenshots)

---

## 1. Root Cause of the Previous Redesign Failure

A key objective of this audit was to determine why the running application appeared to retain the original SaaS UI despite commit `c0a21cb` (*"Redesign BIS AI Standards Engine web portal to UX4G 3.0 & GIGW 3.0"*). Inspection of live processes and source code established **two distinct root causes**:

### 1.1 Immediate Runtime Cause — Stale Server Process on Port `3000`
Process inspection (`Win32_Process`) revealed that `http://localhost:3000` is **not** serving `D:\Major\bis_web`:
- **PID `4392` (`D:\Node\node.exe`)** is listening on `0.0.0.0:3000` from an older workspace path:
  `D:\Shreyansh PC\Project\160-39-1-4-main\bis_web\node_modules\next\dist\server\lib\start-...`
- Screenshots captured directly from `http://localhost:3000` (`docs/ux4g/screenshots/legacy_port3000/`) confirm it renders the pre-redesign UI: orange/green `"Smart India Hackathon · PS 26108"` pill, `"Find the Indian Standard your product must meet"` SaaS hero, 6 generic rounded cards, single-line footer, and no UX4G utility bar.

### 1.2 Architectural & Visual Cause Inside `D:\Major\bis_web` (`c0a21cb`)
To audit the actual current codebase, `D:\Major\bis_web` was started separately on port `3005` (`npx next start -p 3005`, stopped after inspection). While `c0a21cb` *did* add `NotoSansVF`/`NotoSansDisplayVF`, `--ux4g-*` CSS variables, a top utility bar, and a 5-column footer, **it still fails to achieve an authentic UX4G Government Portal experience** because:
1. **No Official UX4G CSS/Component Package:** `package.json` contains **zero** UX4G packages (`ux4g-web-components` or CDN CSS). All components remain Shadcn/Radix + Tailwind primitives re-colored with `#4A2BC2` violet.
2. **SaaS Visual Patterns Retained:**
   - Every inner `PageHeader` wraps the title in a bordered white card (`rounded-lg`) with a **rounded-full SaaS pill tag** (`Hybrid Retrieval + RAG`, `Deterministic Evaluation`, `Grounded Q&A`).
   - Homepage (`/`) uses `.ux4g-grid-backdrop` (a developer/SaaS blueprint grid) and 6 rounded module cards instead of a structured government service portal layout.
   - Footer uses `rounded-full` pill buttons and a pill badge (`"UI Aligned to UX4G & GIGW Principles"`).
3. **Low-Contrast / Understated Navigation Bar:** Primary desktop nav (`site-nav.tsx`) sits on a plain white strip at `12px` (`text-xs`) rather than a distinct, authoritative government navigation band (`>= 14px` text).
4. **Incomplete GIGW 3.0 Footer & Policy Links:** Missing **Last Updated Date**, **Sitemap**, **Accessibility Statement**, and **Privacy/Terms** links.
5. **Raw Internal Data Leaked in UI:** `standards/detail` displays `(IS|694|None|None|2010|None)`; `/search` displays `/recommend/pdf`.

---

## 2. Complete Frontend Inventory

### 2.1 Architecture & Styling Files
- **Framework:** Next.js `14.2.15` (`app/` router, client-heavy `"use client"` pages).
- **Fonts (`src/app/layout.tsx`):** `NotoSansVF.woff` (`--font-ux4g-sans`), `NotoSansDisplayVF.woff` (`--font-ux4g-display`), `GeistVF.woff`, `GeistMonoVF.woff`.
- **Styling (`src/app/globals.css`, `tailwind.config.ts`):** Defines `--ux4g-color-*` tokens mapped into Shadcn HSL variables (`--primary: 252 64% 46%` = `#4A2BC2`), `html[data-font-scale="sm|md|lg"]`, and `html.high-contrast`.
- **Shared Components (29 files):**
  - *Layout & Chrome:* `site-nav.tsx`, `site-footer.tsx`, `breadcrumbs.tsx`, `page-header.tsx`, `api-status.tsx`, `error-banner.tsx`
  - *Domain Workflows:* `search-bar.tsx`, `standard-card.tsx`, `answer-panel.tsx`, `chat-panel.tsx`, `tender-matrix-view.tsx`, `upload-dropzone.tsx`, `score-gauge.tsx`, `match-meter.tsx`
  - *UI Primitives (`src/components/ui/`):* `alert.tsx`, `badge.tsx`, `button.tsx`, `card.tsx`, `empty-state.tsx`, `input.tsx`, `label.tsx`, `progress.tsx`, `select.tsx`, `separator.tsx`, `skeleton.tsx`, `table.tsx`, `tabs.tsx`, `textarea.tsx`, `tooltip.tsx`
- **API & State (`src/lib/`):** `api.ts` (909 lines, Axios client for `/api/v1/*`), `format.ts`, `history.ts` (`localStorage` session register), `utils.ts`, `hooks/use-api.ts`.

### 2.2 Complete Route Inventory (12 Page Routes + 1 Not-Found Route = 13 Total)

| Route | Page Name | Purpose | Main Components | Responsive Status (1440 / 768 / 390) | UX4G Alignment | Priority |
|---|---|---|---|---|---|---|
| `/` | Portal Overview | Search-first landing, live corpus metrics, 6 module links, bulletins, BIS links | `SearchBar`, `Card`, `Alert`, `Badge` | No overflow (`1440`, `768`, `390`) | Partial (SaaS blueprint grid, rounded cards) | **High (P1)** |
| `/chat` | Guided Standards Assistant | Multi-turn grounded Q&A with citation verification & feedback | `Breadcrumbs`, `PageHeader`, `ChatPanel`, `Select`, `Textarea` | No overflow; `1 unlabeledInput` (`Select`) | Partial (pill tag, unlabeled select) | **High (P0/P1)** |
| `/search` | Standards Search & AI Recommendation | Hybrid search + RAG advisory + Product PDF upload (`/recommend/pdf`) | `Breadcrumbs`, `PageHeader`, `SearchBar`, `Tabs`, `StandardCard`, `AnswerPanel` | No overflow; exposes `/recommend/pdf` path | Partial (pill tag, H1->H3 skip) | **High (P1)** |
| `/compliance` | Procurement Compliance Evaluator | Deterministic product parameter + QCO audit + gap PDF export | `Breadcrumbs`, `PageHeader`, `ScoreGauge`, `Tabs`, `Table`, `Badge` | No overflow; clean sample profile execution | Partial (pill tag, custom table wrappers) | **High (P1)** |
| `/upload` | Tender / RFP Compliance Matrix | Upload PDF/DOCX/TXT or paste clauses; view matrix & export DOCX/PDF | `Breadcrumbs`, `PageHeader`, `UploadDropzone`, `Tabs`, `TenderMatrixView` | No overflow; `1 unlabeledInput` (file input) | Partial (hidden file input lacks label) | **Critical (P0)** |
| `/standards` | Indian Standards Master Catalogue | Deduplicated 1,000-IS directory with filter, sort, pagination, CSV export | `Breadcrumbs`, `PageHeader`, `Table`, `Input`, `Badge` | **FAILS Tablet (`801 > 768` overflow)** | Partial (tablet filter bar clips `QCO Only`) | **High (P1)** |
| `/standards/detail` | Standard Record Detail | Full metadata (`?is=IS%20694%3A2010`), supersession & related standards | `Breadcrumbs`, `PageHeader`, `Card`, `Badge`, `EmptyState` | No overflow; leaks `(IS\|694\|None\|None\|2010\|None)` | Partial (raw internal ID shown) | **Medium (P2)** |
| `/reports` | Session Export Register | Lists session runs from `localStorage` and triggers DOCX/PDF re-export | `Breadcrumbs`, `PageHeader`, `Alert`, `EmptyState`, `Button` | No overflow | Partial (pill tag) | **Medium (P2)** |
| `/dashboard` | Corpus Coverage & Diagnostics | Recharts division/decade/ratio charts, QCO breakdown, API telemetry | `Breadcrumbs`, `PageHeader`, `Card`, Recharts (`BarChart`, `PieChart`) | No overflow | Partial (pill tag, chart legend density) | **Medium (P2)** |
| `/help` | Help & User Guide | Operator manual for search, `PASS/FAIL/UNKNOWN/NOT_APPLICABLE`, shortcuts | `Breadcrumbs`, `PageHeader`, `Card` | No overflow | Good structure; pill tag | **Low (P3)** |
| `/about` | About Project & Team | AITR Indore B.Tech team, mentors, architecture summary | `Breadcrumbs`, `PageHeader`, `Alert`, `Card`, HTML `<table>` | No overflow | Good structure; raw `<table>` not `<Table>` | **Low (P3)** |
| `/disclaimer` | Disclaimer & Policy | Non-official notice, corpus scope, QCO audit state policy, AI vs rules | `Breadcrumbs`, `PageHeader`, `Alert`, `Card` | No overflow | Good structure; missing Sitemap/Privacy | **Medium (P2)** |
| `/*` (`not-found.tsx`) | HTTP 404 Page | Graceful fallback for invalid routes | `PageHeader`, `EmptyState`, `Button` | No overflow; `13` console errors logged | Partial (console errors on 404) | **Medium (P2)** |

---

## 3. Functionality & API Inventory (Must Be Preserved 100%)

All endpoints in `bis_web/src/lib/api.ts` communicate via `/api/v1/*` proxy (`next.config.mjs`):
- `GET /api/v1/health` — Live corpus counts (`1,000` canonical, `24,353` chunks, `44` QCO entries) & engine mode (`Hybrid Dense + BM25`, `groq`).
- `GET /api/v1/search` — Hybrid BM25/TF-IDF/BGE search (`q`, `limit`, `domain`, `include_superseded`, `include_passages`, `reranker`).
- `POST /api/v1/recommend` & `POST /api/v1/recommend/pdf` — Grounded RAG + citation verification + product PDF extraction.
- `POST /api/v1/compliance` & `GET/POST /api/v1/compliance/gap-report/pdf` — Deterministic SI-unit evaluation (`PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE`, `QCO` states).
- `POST /api/v1/tender/analyze` & `POST /api/v1/tender/analyze/file` — Tender clause extraction & matrix.
- `POST /api/v1/report/docx|pdf` & `POST /api/v1/tender/report/docx|pdf` — Binary report exports.
- `GET /api/v1/standards` & `GET /api/v1/standards/{is_number}` — Catalogue & standard detail.
- `POST /api/v1/feedback` — Citation relevance feedback (`up`/`down`).
- `GET /docs`, `/redoc`, `/openapi.json` — Backend OpenAPI docs.
