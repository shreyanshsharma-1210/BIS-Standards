# PROJECT AUDIT — BIS AI Standards Engine (Baseline & Gap Analysis)

**Audit Date:** 2026-11-30  
**Repository Root:** `D:\Major` (restructured from nested `160-39-1-4-main/`)  
**Baseline Commit:** `dbc0dbd2e508e6fdbe04a57cfad0becf50c5a309`  
**Target Remote:** `https://github.com/shreyanshsharma-1210/BIS-Standards.git`

---

## 1. Purpose

This audit verifies the actual implementation, dataset/index metrics, runtime behavior, and test health of the **BIS AI Standards Engine** against its prior SIH handover documentation (`docs/40_*`, `docs/42_*`, `docs/52_*`) before transforming the project for the B.Tech Major Project.

---

## 2. Verified Technical Stack (Code-Level Ground Truth)

| Layer | Verified Implementation | Location |
|---|---|---|
| **Backend Runtime** | Python 3.14.4, FastAPI, Pydantic, Uvicorn | `bis_scraper/src/bis_api/main.py` |
| **Frontend Runtime** | Next.js 14.2.15 (App Router), React 18, TypeScript 5, Tailwind CSS 3.4.1, Radix UI, Lucide React, Recharts 3.10.1, Axios 1.20.0 | `bis_web/package.json` |
| **Vector Store** | ChromaDB persistent store (`vector_store/`), HNSW cosine space | `bis_scraper/src/bis_rag/vectorstore.py` |
| **Dense Embeddings** | `BAAI/bge-base-en-v1.5` (768-dim) via `sentence-transformers`, with offline `HashingEmbedder` fallback | `bis_scraper/src/bis_rag/embeddings.py` |
| **Lexical Retrieval** | Okapi BM25 (`bis_rag/bm25.py`) + TF-IDF (`bis_pipeline/index.py`) | `bis_scraper/src/bis_rag/hybrid.py` |
| **Fusion & Reranking** | Reciprocal Rank Fusion ($k=60$) + Cross-Encoder (`cross-encoder/ms-marco-MiniLM-L-6-v2` / lexical fallback) | `bis_scraper/src/bis_rag/hybrid.py` |
| **LLM Generation** | OpenAI-compatible provider (Groq configured in `.env`: `openai/gpt-oss-120b` in `bis_scraper/.env`, `llama-3.3-70b-versatile` in root `.env`), Ollama, `ExtractiveGenerator` fallback | `bis_scraper/src/bis_rag/rag.py` |
| **Document Parsing** | PDF (`PyMuPDF` / zlib fallback), DOCX (`python-docx`), TXT | `bis_scraper/src/bis_api/document_reader.py` |
| **Report Exports** | Native DOCX (`python-docx`) & PDF (`ReportLab`), plus printable HTML gap report | `bis_scraper/src/bis_rag/report_builder.py`, `tender_report_builder.py` |

---

## 3. Verified Live Corpus & Index Counts (vs. Historical Snapshot)

| Metric | Prior Handover (`docs/52`) | Live Measured Value (`2026-11-30`) | Source File / Endpoint |
|---|---|---|---|
| Canonical KB standards | 1,000 | **1,000** | `rag/knowledge_base.json` (`len() == 1000`) |
| Search corpus lines | 1,000 | **1,000** | `rag/search_corpus.jsonl` (`1000` lines) |
| Merged standards records | 1,000 | **1,000** | `merged/merged_standards.json` (`len() == 1000`) |
| `BisData.standards()` in-memory rows | — | **1,953** (3-way merge artifact) | `knowledge_base.json` lacks `canonical` field so `dedupe_standards()` leaves unmerged KB rows |
| Merged current vs superseded | 983 current / 17 superseded | **783 current / 217 superseded** in `merged_standards.json`; **820 current / 180 superseded** after `BisData.standards()` merge | `merged/merged_standards.json` & `BisData.standards()` |
| Active retrieval chunks (`>=40` chars) | 24,353 | **24,353** | `BisData.chunks()` |
| Raw chunk lines / Chroma `bis_chunks` vectors | 24,371 | **24,371** | `rag/chunked_documents.jsonl` & Chroma `bis_chunks` |
| Chroma `bis_standards` vectors | 1,000 | **1,000** | Chroma `bis_standards` (`hnsw:space: cosine`) |
| Normalized engineering divisions | 16 | **16** | `BisData.divisions()` |
| QCO verified database records | 44 total (33 VERIFIED) | **44 total**: `33 VERIFIED`, `6 NOT_APPLICABLE`, `2 SUPERSEDED_OR_CHANGED`, `2 NOT_FOUND`, `1 AMBIGUOUS` | `data/qco_verified_database.json` |

---

## 4. Baseline Test Run Results (Before Major Changes)

1. **Backend offline regression (`pytest -m "not live_llm" --ignore=tests/test_live_groq_api.py`):**
   * **507 passed, 2 deselected** in 155.22s (exit code `0`).
2. **Backend unfiltered run (`pytest -q` before stabilization):**
   * **2 failures observed:**
     1. `tests/test_live_groq_api.py::test_api_with_and_without_groq`: lacked `@pytest.mark.live_llm`, hardcoded `data_dir=Path(".")` (failed when `cwd` is `bis_scraper/` instead of repo root), and called `load_dotenv()` at import time, leaking `GROQ_API_KEY` into later tests.
     2. `tests/test_rag_citations.py::test_a_real_model_answers_from_the_context_it_was_given`: triggered because of the leaked `GROQ_API_KEY` and hit Groq's 8,000 TPM rate limit (`HTTP 429`), causing `RAGPipeline` to fall back gracefully to `extractive` mode (`assert 'extractive' == 'llm'`).
3. **Frontend checks (`bis_web/`):**
   * `npm test` (Vitest): **50 passed (3 test files)** — exit code `0`.
   * `npm run typecheck` (`tsc --noEmit`): **0 errors** — exit code `0`.
   * `npm run lint` (`next lint`): **0 warnings or errors** — exit code `0`.
   * `npm run build` (`next build`): **Clean production build**, 11/11 static pages generated — exit code `0`.

---

## 5. Defects & Gaps Identified During Audit

### Critical Functional / Schema Mismatches
1. **Tender Analysis Frontend/Backend Schema Drift (`bis_web/src/components/tender-matrix-view.tsx`, `bis_web/src/lib/api.ts`, `bis_web/src/app/upload/page.tsx`):**
   * Live `POST /api/v1/tender/analyze/text` returns `source_type`, `page_count`, `character_count`, `detected_standards`, `took_ms`, `clauses[].title`, `compliance_matrix.evaluations`, `compliance_matrix.status`, `compliance_matrix.overall_grade`, `compliance_matrix.risk_flags`, `standards_assessed[].designation`, and `evaluations[].requirement_id / standard / required_standard_value / evaluation_reason`.
   * `tender-matrix-view.tsx` expects stale property names (`document_type`, `pages`, `requirement_evaluations`, `standard_code`, `key_risks`, `overall_status`, etc.). Calling `analysis.document_type.toUpperCase()` throws a runtime `TypeError` against the live API!
   * `analyzeTenderFile` sent `product_type` as a query parameter instead of `product_description` in `FormData`, and report exports did not reshape `tender_title` / `product_description` for `TenderReportExportRequest`.
2. **Standards Browser & Dashboard Incomplete/Duplicate Catalog Handling (`bis_web/src/app/standards/page.tsx`, `dashboard/page.tsx`):**
   * `GET /api/v1/standards?limit=1000` returns the first 1,000 of 1,953 unmerged `BisData.standards()` rows (~506 duplicate KB-only entries lacking `canonical`, `division`, `is_current` accuracy, plus only 494 classified divisions in the first 1,000 rows).
   * `standards/page.tsx` omitted `current_only: false`, so its `"Superseded only"` filter always returned 0 rows.
   * `standards/page.tsx` used `key={row.canonical}` (producing duplicate empty keys `""`), lacked pagination across 1,000 rows, and linked standard designations to `/search?q=...` instead of a dedicated standard detail view powered by `GET /api/v1/standards/{is_number}`.
3. **Default Data Directory Resolution (`bis_scraper/src/bis_rag/data.py`):**
   * `default_data_dir()` only checked `bis_scraper/bis_data` when `BIS_DATA_DIR` was unset, ignoring `D:\Major\rag\knowledge_base.json` at the restructured repository root.
4. **Path & Credential Hygiene:**
   * `bis_scraper/tests/comprehensive_system_validation.py` hardcoded `D:\Shreyansh PC\Project\160-39-1-4-main`.
   * Untracked `start.bat` and `start.ps1` contained a hardcoded `GROQ_API_KEY`. (Sanitized to read `.env` files instead.)
   * `.env.example` was missing at the repository root.

### UI / Academic / Compliance Gaps
5. **UI Branding & Design Language:**
   * Current UI (`bis_web`) uses SIH PS 26108 branding, gradient buttons/text (`tricolor-text`, `from-blue-700 to-indigo-700`), rounded SaaS styling, lacks institutional header/breadcrumbs/footer/accessibility skip-links, lacks dedicated Help / About / Disclaimer / Reports & History views, and omits the mandatory academic prototype disclaimer.
6. **Academic & Architecture Deliverables Pending:**
   * `docs/GOVERNMENT_PORTAL_UI_RESEARCH.md` (Phase 5)
   * Five mandatory project diagrams in `docs/architecture/` (Phase 7)
   * B.Tech Major Project Report following AITR/RGPV format (Phase 8)
   * Original Research Paper draft & Review Paper draft (Phase 9)
   * Three separate presentation decks (Phase 10)
   * Final `TEST_REPORT.md` & `HANDOVER_SUMMARY.md` (Phases 11–12)
