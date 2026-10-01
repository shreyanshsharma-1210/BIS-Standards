# BIS AI Standards Engine — System Architecture

**Project Title:** AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications  
**Academic Prototype Notice:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.

## 1. High-Level Multi-Tier Architecture

1. **Presentation Tier (`bis_web/` — Next.js 14 App Router + React 18 + Tailwind CSS)**
   - Institutional public-sector interface (`#0F3561` deep navy, `#F4F6F9` slate background, accessible utility bar with `A-`/`A`/`A+` font scaling, high-contrast toggle, skip-to-main landmark, and responsive breadcrumbs).
   - Routes: `/`, `/search`, `/chat`, `/compliance`, `/upload`, `/standards`, `/standards/detail`, `/reports`, `/dashboard`, `/help`, `/about`, `/disclaimer`.
   - Frontend canonical deduplication (`dedupeCanonicalStandards` in `src/lib/format.ts`) resolves `1,000` canonical standards cleanly from `/api/v1/standards`, separating raw unmerged KB duplicates and cleaning scraped division/supersession strings.

2. **API & Orchestration Tier (`bis_scraper/src/bis_api/` — FastAPI + Pydantic)**
   - `AppServices` (`services.py`) loads `BisData`, `HybridSearch`, `RAGPipeline`, and `ComplianceChecker` at application startup, exposing non-blocking readiness states and graceful fallback to lexical BM25 + TF-IDF and extractive generation when dense vector stores or external LLM keys are absent.
   - Routers (`routers/`): `system.py`, `standards.py`, `search.py`, `recommend.py`, `compliance.py`, `tender.py`, `report.py`, and `demo.py` (all mounted under `/api/v1`).

3. **Core Intelligence & Compliance Tier (`bis_scraper/src/bis_rag/`)**
   - **Data Layer (`data.py`, `schema.py`, `bis_pipeline/iscode.py`):** Reads `merged_standards.json`, `knowledge_base.json`, `search_corpus.jsonl`, and `chunked_documents.jsonl` (`24,353` active chunks >= 40 chars; `1,000` standards across `16` clean divisions).
   - **Hybrid Retrieval (`hybrid.py`, `bm25.py`, `vectorstore.py`, `embeddings.py`, `query_processor.py`):** Executes query intent detection, exact IS code extraction, BM25Okapi lexical scoring, TF-IDF vector matching, and dense semantic vector search (`ChromaVectorStore` with `st:BAAI/bge-base-en-v1.5` across `24,371` vectors), combined via Reciprocal Rank Fusion (RRF), Cross-Encoder/lexical reranking, and current-edition-first promotion.
   - **Grounded RAG Advisory (`rag.py`):** Builds strict citation-indexed context and verifies every returned IS designation against retrieved chunks (`ExtractiveGenerator` or configured LLM `OpenAICompatibleGenerator` / `OllamaGenerator`), flagging `unsupported_citations`.
   - **Deterministic Compliance & Tender Assessment (`compliance.py`, `tender_extractor.py`, `tender_compliance.py`):** Parses product parameters and tender PDF/DOCX/TXT clauses, normalizes SI/engineering units, evaluates numeric limits (`PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE` — with `UNKNOWN` strictly isolated from `PASS`), detects supersessions/conflicts, and audits regulatory mandates against `qco_verified_database.json` (`44` audited entries across 6 explicit evidence states).
   - **Document Reporting (`report_builder.py`, `tender_report_builder.py`):** Generates formatted `.docx` (`python-docx`) and `.pdf` (`ReportLab`) procurement and tender compliance deliverables carrying corpus-scope notices and academic disclaimers.

## 2. Five Mandatory Architecture Diagrams

Detailed Mermaid sources (`.mmd`), vector SVGs (`.svg`), and high-DPI PNGs (`.png`) are documented in [`docs/architecture/DIAGRAMS.md`](./architecture/DIAGRAMS.md):

1. [`01_use_case.png`](./architecture/01_use_case.png) — System Use Case Diagram
2. [`02_class_diagram.png`](./architecture/02_class_diagram.png) — Backend Domain & Service Class Diagram
3. [`03_sequence_diagram.png`](./architecture/03_sequence_diagram.png) — End-to-End Request Lifecycle Sequence Diagram
4. [`04_data_flow_diagram.png`](./architecture/04_data_flow_diagram.png) — Level 0/1 System Data Flow Diagram
5. [`05_state_diagram.png`](./architecture/05_state_diagram.png) — Startup, Requirement Evaluation & QCO Evidence State Diagram
