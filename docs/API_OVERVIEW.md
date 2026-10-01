# BIS AI Standards Engine — API Overview

All API endpoints are served by FastAPI (`bis_scraper/src/bis_api/main.py`) under the `/api/v1` prefix (with interactive OpenAPI documentation available at `/docs`). Frontend requests proxy `/api/v1/*` cleanly to `http://127.0.0.1:8000` (configurable via `NEXT_PUBLIC_API_URL` / `API_PROXY_TARGET`).

## Endpoint Summary

| Method | Path | Router File | Purpose |
|---|---|---|---|
| `GET` | `/api/v1/health` | `routers/system.py` | Returns corpus counts, index readiness (`bm25_chunks`, `dense_enabled`, `vectors`), QCO audit counters, LLM mode, and startup diagnostics. |
| `POST` | `/api/v1/feedback` | `routers/system.py` | Appends user citation-helpfulness feedback (`query`, `helpful`, `correct_is`, `comment`) to `feedback.jsonl`. |
| `GET` | `/api/v1/standards` | `routers/standards.py` | Lists standards with optional filtering (`division`, `committee`, `year_from`, `year_to`, `current_only`, `compulsory_only`, `limit<=2000`, `offset`). |
| `GET` | `/api/v1/standards/{is_number}` | `routers/standards.py` | Resolves an exact or yearless IS code, returning metadata, supersession chain (`replacement_designation`, `in_dataset`), keywords, and same-division related standards. |
| `GET` | `/api/v1/search` | `routers/search.py` | Executes hybrid BM25 + TF-IDF + Dense retrieval with optional division filter, `include_superseded`, `include_passages`, `reranker`, and `supersession_warnings`. |
| `POST` | `/api/v1/recommend` | `routers/recommend.py` | Runs `RAGPipeline.answer()`, producing grounded recommendation prose, `StructuredReport`, verified `citations`, `unsupported_citations`, and optional compliance summary. |
| `POST` | `/api/v1/recommend/pdf` | `routers/recommend.py` | Extracts text from an uploaded product specification PDF (`multipart/form-data`) and executes grounded standards recommendation. |
| `POST` | `/api/v1/compliance/check` | `routers/compliance.py` | Performs deterministic SI unit-normalized compliance evaluation (`PASS`/`FAIL`/`UNKNOWN`/`NOT_APPLICABLE`), conflict detection, supersession checks, and QCO verification. |
| `GET` | `/api/v1/compliance/report` | `routers/compliance.py` | Renders printable/downloadable HTML compliance gap analysis report (`?product=...&standard=...&download=1`). |
| `POST` | `/api/v1/tender/analyze/file` | `routers/tender.py` | Parses uploaded tender PDF, DOCX, or TXT files (`document_reader` + `tender_extractor`), assesses clauses/requirements deterministically, and returns `TenderAnalysisResponseOut`. |
| `POST` | `/api/v1/tender/analyze/text` | `routers/tender.py` | Analyzes pasted raw tender clause text JSON (`{ text, title, product_description, sector }`) and returns `TenderAnalysisResponseOut`. |
| `POST` | `/api/v1/report/docx` | `routers/report.py` | Generates downloadable `.docx` Procurement Recommendation Report (`python-docx`). |
| `POST` | `/api/v1/report/pdf` | `routers/report.py` | Generates downloadable `.pdf` Procurement Recommendation Report (`ReportLab`). |
| `POST` | `/api/v1/tender/report/docx` | `routers/tender.py` | Generates downloadable `.docx` Tender Compliance Matrix Report (`tender_report_builder.py`). |
| `POST` | `/api/v1/tender/report/pdf` | `routers/tender.py` | Generates downloadable `.pdf` Tender Compliance Matrix Report (`tender_report_builder.py`). |

## Important Design Contracts

- **Deterministic Grade Capping:** `ComplianceChecker` and `TenderComplianceEngine` cap overall grades when verified mandatory QCOs are missing, superseded standards are cited, numeric specification failures occur, or unresolved `UNKNOWN` parameter checks exist (`UNKNOWN` is never counted as `PASS`).
- **Offline Resilience:** When `GROQ_API_KEY` and `Ollama` are unconfigured, `/api/v1/recommend` seamlessly switches to `ExtractiveGenerator` (`mode: "extractive"`) with zero unverified citations.
- **Validation Safeguards:** Tender file upload rejects empty (`0` byte) files, unsupported extensions, oversized uploads, and scanned image-only PDFs lacking selectable text with descriptive HTTP `422` errors.
