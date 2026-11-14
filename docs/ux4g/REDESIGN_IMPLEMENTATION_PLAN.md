# UX4G Redesign Implementation Plan (Revised — Institutional Blue Direction)

**Status:** Pending Visual Approval of Concepts (Do Not Modify `D:\Major\bis_web` Until Approved)  
**Active Workspace:** `D:\Major\bis_web\` (Never use `D:\Shreyansh PC\Project\160-39-1-4-main\bis_web`)

---

## Phase 0 — Runtime & Workspace Hygiene
- Stop the stale Node process (`PID 4392`) running from `D:\Shreyansh PC\Project\160-39-1-4-main\bis_web` on port `3000`.
- Verify `D:\Major\bis_web` runs on a clean port (e.g. `3000` or dedicated dev port) with `Get-CimInstance Win32_Process` confirming `D:\Major\bis_web` before browser testing.

## Phase 1 — Design Tokens & P0 Accessibility / Responsive Fixes
- **Files:** `src/app/globals.css`, `tailwind.config.ts`, `src/components/chat-panel.tsx`, `src/components/upload-dropzone.tsx`, `src/app/standards/page.tsx`, `src/app/not-found.tsx`.
- **Actions:**
  - Replace `--ux4g-color-primary-*` violet tokens in `globals.css` / `tailwind.config.ts` with Institutional Blue (`#173B65`), Secondary Service Blue (`#315F8C`), Warm Accent (`#D9A441` / `#8A5A00`), Canvas (`#F3F5F7`), Surface (`#FFFFFF`), and Primary Ink (`#263746`).
  - Fix `unlabeledInputs` on `/chat` (`Select`) and `/upload` (`UploadDropzone` file input).
  - Fix `/standards` tablet (`768px`) horizontal overflow (`801 > 768`) via `flex-wrap`.
  - Eliminate console errors on `not-found.tsx`.

## Phase 2 — Institutional Header, Navigation, PageHeader & GIGW Footer
- **Files:** `src/components/site-nav.tsx`, `src/components/site-footer.tsx`, `src/components/page-header.tsx`, `src/app/accessibility/page.tsx`, `src/app/sitemap/page.tsx`.
- **Actions:**
  - Remove tricolor flag SVG; build `#173B65` solid desktop nav bar (`14px` text, `#D9A441` active underline, `aria-current="page"`).
  - Replace boxed SaaS-pill `PageHeader` with crisp institutional title band (`border-l-4 border-l-[#173B65]`).
  - Rebuild `SiteFooter` in `#173B65` with Last Updated Date, `/accessibility`, `/sitemap`, and `(opens in new tab)` sr-text on external links; remove SaaS pre-footer CTA and alignment pill.

## Phase 3 — Homepage (`/`) & Shared UI Primitives
- **Files:** `src/app/page.tsx`, `src/components/ui/button.tsx`, `badge.tsx`, `card.tsx`, `table.tsx`, `tabs.tsx`, `alert.tsx`.
- **Actions:**
  - Remove `.ux4g-grid-backdrop` and `rounded-full` pills; implement National Portal-inspired search-first band, 6-service grid, MyGov-inspired verified corpus statistics strip, featured standards & QCO summary, and operational advisories.

## Phase 4 — Internal Service Pages & Verification
- **Files:** `src/app/search/page.tsx`, `compliance/page.tsx`, `upload/page.tsx`, `standards/detail/page.tsx`, `dashboard/page.tsx`, `about/page.tsx`, `src/components/tender-matrix-view.tsx`.
- **Actions:**
  - Remove raw `(IS|694|None|None|2010|None)` and `/recommend/pdf` copy; unify `<Table>` with `scope="col"`; fix `H1 -> H3` heading skips; preserve 100% of `UNKNOWN != PASS`, QCO states, and DOCX/PDF/CSV exports.
- **Verification Gate:** `npm run typecheck`, `npm run lint`, `npm test` (`58/58` Vitest), `npm run build`, and Playwright screenshots at `1440×900`, `768×1024`, `390×844`.
