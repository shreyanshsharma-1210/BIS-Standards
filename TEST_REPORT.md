# BIS AI Standards Engine — Verification & Test Report

**Latest Verification Baseline:** Commit [`1ebc90c`](https://github.com/shreyanshsharma-1210/BIS-Standards) (`main`) + Live Groq Integration Commit  
**Workspace Root:** `D:\Major`  
**Academic Scope Notice:** Academic project prototype. Not an official BIS or Government of India portal.

---

## 1. Automated Backend Suite (`pytest`)

- **Deterministic Offline Command:**
  ```powershell
  cd D:\Major\bis_scraper
  $env:PYTHONPATH = "D:\Major\bis_scraper\src"
  python -m pytest -o addopts="" -m "not live_llm" -q --tb=short
  ```
- **Observed Offline Result:** **`512 passed, 3 deselected, 1 warning in 166.64s (0:02:46)`** (`0` failed, `0` skipped deterministic checks; only `live_llm`-marked cloud cases deselected in offline mode).
- **Live Cloud LLM Command (`GROQ_API_KEY` configured in `.gitignore`d `.env`):**
  ```powershell
  cd D:\Major\bis_scraper
  $env:PYTHONPATH = "D:\Major\bis_scraper\src"
  python -m pytest -m live_llm -v
  ```
- **Observed Live LLM Result:** **`3 passed, 512 deselected, 1 warning in 138.20s (0:02:18)`** (`tests/test_live_groq_api.py::test_api_with_and_without_groq`, `tests/test_rag_citations.py::test_a_real_model_does_not_invent_citations_past_the_guard`, and `tests/test_rag_citations.py::test_a_real_model_answers_from_the_context_it_was_given`). Combined backend pass coverage: **`515 / 515`** (`0` failures).
- **Key Additions Verified:**
  - `test_unknown_specification_checks_cap_fully_compliant_grade` (`tests/test_spec_compliance.py`): confirms `UNKNOWN` engineering checks cap `"FULLY COMPLIANT"` / `"MOSTLY COMPLIANT"` at `"PARTIALLY COMPLIANT"` when zero parameters pass (or `"MOSTLY COMPLIANT"` when mixed with `PASS`), setting explicit `grade_capped_by` explanations.
  - `test_tender_unknown_requirements_cannot_grade_fully_compliant` (`tests/test_tender_compliance.py`): confirms `TenderComplianceEngine` similarly enforces `UNKNOWN != PASS`.
  - `test_tender_hybrid_search_adds_retrieved_candidates` (`tests/test_tender_compliance.py`): verifies optional `HybridSearch` integration surfaces `retrieved_candidate` standards (`applicability="CANDIDATE"`) when tenders describe implicit technical needs without explicit IS codes.
  - Complete regression pass across `test_api.py`, `test_rag_compliance.py`, `test_qco_verified_integration.py`, `test_document_reader.py`, `test_report_builder.py`, `test_tender_report_builder.py`, `test_hybrid_search.py`, and corpus schema validators.

---

## 2. Frontend Unit, TypeScript, Lint & Production Build (`bis_web`)

- **Commands Executed:**
  ```powershell
  cd D:\Major\bis_web
  npm test
  npm run typecheck
  npm run lint
  npm run build
  ```
- **Observed Results:**
  - **Vitest (`npm test`):** **`3 test files passed (3)` · `58 passed (58)`** (`format.test.ts`: `27`, `api.test.ts`: `13` including `/recommend/pdf` FormData upload test, `render.test.tsx`: `18` including neutral `variant="muted"` badge check for `NOT_APPLICABLE` in `TenderMatrixView`).
  - **TypeScript (`tsc --noEmit`):** Exit code `0` (`0` errors).
  - **ESLint (`next lint`):** `✔ No ESLint warnings or errors`.
  - **Next.js Build (`npm run build`):** All `16` static App Router pages compiled cleanly (`next build` exit `0`).

---

## 3. Isolated Live End-to-End Browser Verification (Playwright Chromium/Edge)

- **Environment Isolation:** Verified our modified FastAPI server directly on `127.0.0.1:8010` (`BIS_DATA_DIR=D:\Major`, `BIS_STORE_DIR=D:\Major\vector_store`, `BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5`) paired with Next.js (`127.0.0.1:3100`, `API_PROXY_TARGET=http://127.0.0.1:8010`), confirming `/healthz` returned `{"status": "ok", "data_dir": "D:\\Major", "standards": 1000}`.
- **Desktop (`1440x900`) & Mobile (`390x844`) Coverage:**
  - All primary routes (`/`, `/standards`, `/standards/detail`, `/dashboard`, `/chat`, `/search`, `/compliance`, `/upload`, `/reports`, `/help`, `/about`, `/disclaimer`) returned **HTTP `200`** with **`0` console errors**, **`0` uncaught page errors**, and **`0` horizontal overflow**.
  - **Live Functional Checks Observed:**
    - `standards_has_1000: true` & `standards_no_raw_html: true` (clean canonical deduplication across `16` divisions).
    - `home_live_counts: true` (`1,000` canonical standards / `24,353` active chunks) & `a11y_font_scale: "lg"` (`A+` accessibility toggle verified).
    - `search_pdf_recommend_ok: true` (uploaded ReportLab text-layer PDF via `/search` -> `/api/v1/recommend/pdf` returned `200 OK`, detected `IS 694:2010`, and rendered `AnswerPanel`).
    - `search_is_694: true` (`1100 V PVC insulated copper cable` query rendered citations & supersession warnings).
    - `compliance_unknown_capped: true` (`1100 V PVC Insulated Copper Cable` sample rendered **`PARTIALLY COMPLIANT`** with `PASS: 0, FAIL: 0, UNKNOWN: 1` and explicit `"Compliance Grade Capped Deterministically"` alert — never `FULLY COMPLIANT`).
    - `tender_matrix_rendered: true` (pasted tender clause generated interactive matrix + DOCX/PDF export buttons).
    - `reports_recorded_runs: true` (`/reports` session archive displayed executed search, compliance, and tender analyses).
    - **Post-Audit Proxy & Tender RAG Checks (`:3100` / `:8010`):** `GET /docs` (`200`, Swagger UI) and `GET /openapi.json` (`200`) proxied cleanly through `next.config.mjs`; `POST /api/v1/tender/analyze/text` surfaced `[('IS 7098 (Part 1):1988', 'retrieved_candidate', 'CANDIDATE'), ('IS 694:2010', 'retrieved_candidate', 'CANDIDATE'), ('IS 1554 (Part 1):1988', 'retrieved_candidate', 'CANDIDATE')]`.
- **Updated Visual Evidence:** [`docs/evidence/screenshots/`](./docs/evidence/screenshots/)

---

## 4. Live Corpus Retrieval & 6-Way Ablation Benchmark (`bis_rag eval`)

- **Command:** `python -m bis_rag eval --data-dir D:\Major --store-dir D:\Major\vector_store --production --ablation --baseline --out-dir docs/evidence/eval_production`
- **Coverage Summary:** `68` total cases (`56` positive cases — `33` covered inside the `1,000`-standard subset (`58.93%` coverage) + `23` outside subset — plus `12` out-of-scope negative rejection diagnostics).
- **Extractive Citation Safety:** **`0.0%` invalid citations** (`0 / 176` in recommend mode) and **`0.0%` recommend-mode superseded exposure** (`3.0%` unfiltered main-run superseded-first violation rate; `0/12` strict negative score-threshold rejection due to RRF rank-score overlap `max_neg = 0.0388` vs. `min_pos = 0.0177`).

| Configuration | Hit@1 (Covered) | Hit@5 (Covered) | MRR@5 | Exact Edition | Hard Hit@5 | P50 Latency (ms) | Superseded-1st |
|---|---|---|---|---|---|---|---|
| `tfidf_only` | `0.0%` | `0.0%` | `0.0000` | `0.0%` | `0.0%` | `1.21` | `3.0%` |
| `bm25_only` | `57.6%` | `72.7%` | `0.6389` | `78.8%` | `75.0%` | `120.21` | `0.0%` |
| `dense_only` | `54.5%` | `66.7%` | `0.5833` | `66.7%` | `25.0%` | `228.76` | `0.0%` |
| `bm25_dense` (score) | `57.6%` | `75.8%` | `0.6323` | `72.7%` | `50.0%` | `363.64` | `3.0%` |
| `bm25_dense_rrf` | `60.6%` | `72.7%` | `0.6333` | `72.7%` | `25.0%` | `347.26` | `0.0%` |
| **`bm25_dense_rrf_rerank`** *(shipped)* | **`63.6%`** | **`81.8%`** | **`0.6869`** | `78.8%` | **`75.0%`** | `2,225.79` | **`0.0%`** |

*(Raw artifacts persisted cleanly in [`docs/evidence/eval_production/ablation.csv`](./docs/evidence/eval_production/ablation.csv), [`latest.json`](./docs/evidence/eval_production/latest.json), [`latest.md`](./docs/evidence/eval_production/latest.md), and [`test_summary.json`](./docs/evidence/eval_production/test_summary.json).)*
