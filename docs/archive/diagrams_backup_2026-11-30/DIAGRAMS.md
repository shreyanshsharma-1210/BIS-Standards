# BIS AI Standards Engine — Five Mandatory System Architecture Diagrams

**Project Title:** AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications  
**Institute:** Acropolis Institute of Technology and Research, Indore (Department of Information Technology)  
**Academic Disclaimer:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.

All five architecture diagrams are stored in editable Mermaid source format (`.mmd`), crisp vector format (`.svg`), and high-DPI raster images (`.png`) for direct inclusion in technical documentation, the B.Tech. Major Project Report, and academic presentation decks.

---

## Diagram Index & Source Traceability

| Figure | Diagram Type | Mermaid Source | Vector Export | Raster Image | Core Codebase Mapping |
|---|---|---|---|---|---|
| Fig. 1 | System Use Case Diagram | [`01_use_case.mmd`](./01_use_case.mmd) | [`01_use_case.svg`](./01_use_case.svg) | [`01_use_case.png`](./01_use_case.png) | `bis_web/src/app/*`, `bis_api/routers/*` |
| Fig. 2 | Backend Class Diagram | [`02_class_diagram.mmd`](./02_class_diagram.mmd) | [`02_class_diagram.svg`](./02_class_diagram.svg) | [`02_class_diagram.png`](./02_class_diagram.png) | `bis_api/services.py`, `bis_rag/{data,schema,hybrid,rag,compliance,tender_compliance}.py` |
| Fig. 3 | End-to-End Sequence Diagram | [`03_sequence_diagram.mmd`](./03_sequence_diagram.mmd) | [`03_sequence_diagram.svg`](./03_sequence_diagram.svg) | [`03_sequence_diagram.png`](./03_sequence_diagram.png) | `recommend.py`, `tender.py`, `report_builder.py`, `tender_report_builder.py` |
| Fig. 4 | System Data Flow Diagram | [`04_data_flow_diagram.mmd`](./04_data_flow_diagram.mmd) | [`04_data_flow_diagram.svg`](./04_data_flow_diagram.svg) | [`04_data_flow_diagram.png`](./04_data_flow_diagram.png) | `merged_standards.json`, `chunked_documents.jsonl`, ChromaDB `bis_chunks`, `qco_verified_database.json` |
| Fig. 5 | Compliance & Lifecycle State Diagram | [`05_state_diagram.mmd`](./05_state_diagram.mmd) | [`05_state_diagram.svg`](./05_state_diagram.svg) | [`05_state_diagram.png`](./05_state_diagram.png) | `AppServices`, `SpecificationCheck` (`PASS`/`FAIL`/`UNKNOWN`/`NOT_APPLICABLE`), `QCOEvidenceState` |

---

## 1. Use Case Diagram (`Fig. 1.`)

![System Use Case Diagram](./01_use_case.png)

- **Actors Represented:** Procurement Officer, Quality Assurance / Standards Engineer, Project Evaluator / System Maintainer, and Optional External LLM Provider (`OpenAICompatibleGenerator` / `OllamaGenerator`, with deterministic `ExtractiveGenerator` fallback).
- **Functional Boundaries:** Captures hybrid retrieval (`/api/v1/search`), citation-verified AI recommendation (`/api/v1/recommend` and `/recommend/pdf`), deterministic product compliance checking (`/api/v1/compliance/check`), automated tender clause/table evaluation (`/api/v1/tender/analyze/*`), deduplicated standards catalogue browsing (`/api/v1/standards`), DOCX/PDF/HTML/CSV report exports, corpus analytics, and relevance feedback capture.
- **Architectural Highlights:** `<<include>>` enforces citation grounding against indexed chunk IDs and QCO regulatory checks separately from dimensional/unit limit validation.

---

## 2. Class Diagram (`Fig. 2.`)

![Backend Domain and Service Class Diagram](./02_class_diagram.png)

- **Service Orchestration:** `AppServices` initializes and owns `BisData`, `HybridSearch`, `RAGPipeline`, and `ComplianceChecker`.
- **Corpus Schema:** `BisData` parses `Standard` and `Chunk` domain objects, computes designation lookups and `Supersession` mappings, and exposes clean technical divisions and TF-IDF indexes.
- **Retrieval & Grounded Generation:** `HybridSearch` fuses BM25 (`BM25Index`), TF-IDF, and dense vector retrieval (`ChromaVectorStore` backed by `BAAI/bge-base-en-v1.5`) and re-ranks results before passing context to `RAGPipeline`, which swaps cleanly across `Generator` implementations (`OpenAICompatibleGenerator`, `ExtractiveGenerator`).
- **Deterministic Compliance & Tender Assessment:** Both `ComplianceChecker` and `TenderComplianceEngine` share `QCODatabase` (`QCOEntry`, `QCOEvidenceState`) and emit structured domain outputs (`ComplianceReport`, `TenderComplianceMatrix`).

---

## 3. Sequence Diagram (`Fig. 3.`)

![End-to-End Request Lifecycle Sequence Diagram](./03_sequence_diagram.png)

- **Workflow A (Standards Search, Grounded RAG & Report Export):** Traces user submission on `/search` through `POST /api/v1/recommend`, `QueryProcessor.process()`, parallel lexical + Chroma dense retrieval in `HybridSearch.search()`, Reciprocal Rank Fusion (`_fuse()`), cross-encoder reranking, supersession annotation, optional LLM or extractive synthesis, post-generation citation validation, UI rendering (`AnswerPanel` and `StandardCard`), and binary PDF/DOCX streaming via `report_builder.py`.
- **Workflow B (Tender Document Ingestion & Compliance Matrix):** Traces PDF/DOCX/TXT upload or text submission through `document_reader` and `tender_extractor` (`TenderExtractionResult`), `TenderComplianceEngine.analyze()`, separate QCO verification, unit-normalized requirement evaluation (`UNKNOWN` strictly isolated from `PASS`), interactive `TenderMatrixView` rendering, and client-side session register archival.

---

## 4. Data Flow Diagram (`Fig. 4.`)

![System Data Flow Diagram](./04_data_flow_diagram.png)

- **Data Stores:**
  - `D1` (`merged_standards.json` + `knowledge_base.json`): `1,000` curated Indian Standards (`820` current, `180` superseded across `16` divisions in canonical registry).
  - `D2` (`chunked_documents.jsonl` + ChromaDB `vector_store`): `24,353` active text passages and `24,371` dense vector embeddings.
  - `D3` (`qco_verified_database.json`): `44` audited Quality Control Order entries (`33 VERIFIED`, `6 NOT_APPLICABLE`, `2 SUPERSEDED_OR_CHANGED`, `2 NOT_FOUND`, `1 AMBIGUOUS`).
  - `D4` (`feedback.jsonl`): User helpfulness feedback records.
- **Processes (`P1`–`P5`):** Cover schema-validated loading, document parsing, multi-channel hybrid fusion, deterministic unit-normalized compliance evaluation, and cited report export without leaking unverified claims.

---

## 5. State Diagram (`Fig. 5.`)

![System, Compliance, and QCO Evidence State Diagram](./05_state_diagram.png)

- **Application Startup Lifecycle:** Distinguishes `Ready_Full_Hybrid` (BM25 + TF-IDF + Chroma BGE active) from graceful `Degraded_Lexical_Fallback` when dense embeddings or external LLMs are disabled.
- **Procurement Request Execution Lifecycle:** Traces requests from `Idle` and `Input_Received` through `Validating` (rejecting empty/EXE/image-only PDFs with `HTTP 422`), `Extracting_Document` / `Preprocessing`, `Retrieving` + `Reranking` (RRF `k = 60`), `Generating_Advisory` (or `Extractive_Fallback`) / `Evaluating_Compliance`, `Results_Ready`, and `Report_Generating` (DOCX/PDF/HTML/CSV) to `Completed`.
- **Requirement Evaluation State Machine:** Models extracted parameters passing through SI unit normalization into deterministic comparison (`PASS`, `FAIL`, `NOT_APPLICABLE`) or strict `UNKNOWN` isolation requiring manual review and capping the overall compliance grade.
- **QCO Evidence State Machine:** Explicitly models all six verified audit states (`VERIFIED`, `NOT_APPLICABLE`, `SUPERSEDED_OR_CHANGED`, `AMBIGUOUS`, `NOT_FOUND`, `SEED_UNVERIFIED`) defined in `QCOEvidenceState`.
