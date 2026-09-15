# BIS AI Standards Engine

**Project Title:** AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications  
**Academic Context:** B.Tech. Major Project · Department of Information Technology · Acropolis Institute of Technology and Research, Indore (RGPV Bhopal, Session 2026–2027)  
**Repository:** https://github.com/shreyanshsharma-1210/BIS-Standards

> **Disclaimer:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.

---

## 1. Overview

The **BIS AI Standards Engine** is a full-stack academic decision-support platform designed to help procurement officers, technical evaluators, and quality engineers:
- Identify applicable **Bureau of Indian Standards (BIS)** specifications from natural-language procurement descriptions or product PDFs.
- Audit **dimensional and engineering parameters** deterministically using SI unit normalization, strict `UNKNOWN` isolation (never promoted to `PASS`), and supersession detection.
- Verify **Quality Control Order (QCO)** applicability separately against a curated audit table (`VERIFIED`, `SUPERSEDED_OR_CHANGED`, `NOT_APPLICABLE`, `NOT_FOUND`, `AMBIGUOUS`).
- Analyse uploaded **tender documents (PDF, DOCX, TXT)** or pasted clauses to generate structured compliance matrices and formatted **Word (DOCX)**, **PDF**, **HTML Gap Report**, and **CSV** exports.

---

## 2. Verified Live Corpus & System Capabilities

- **Curated Standards Corpus:** `1,000` canonical Indian Standards (`820` current, `180` superseded across `16` cleaned technical divisions).
- **Indexed Text Chunks & Vectors:** `24,353` active retrieval chunks (`>= 40` characters) indexed across BM25Okapi, TF-IDF, and `24,371` ChromaDB dense vectors (`BAAI/bge-base-en-v1.5`, 768-dim cosine space).
- **QCO Audit Table:** `44` curated Quality Control Order mappings (`33 VERIFIED`, `6 NOT_APPLICABLE`, `2 SUPERSEDED_OR_CHANGED`, `2 NOT_FOUND`, `1 AMBIGUOUS`).
- **Offline / Extractive Safety:** Operates deterministically with `ExtractiveGenerator` when external LLM keys (`GROQ_API_KEY` / Ollama) are disabled, verifying every cited IS code against retrieved chunk IDs.
- **Institutional Public-Sector Frontend (`bis_web/`):** Designed following Indian e-Governance usability practices (`#0F3561` navy, skip-to-main landmark, `A-`/`A`/`A+` text sizing, high-contrast toggle, breadcrumbs, deduplicated catalogue, and responsive mobile support).

---

## 3. Repository Layout

```text
BIS-Standards/
├── bis_scraper/                  # FastAPI backend, RAG engine, compliance checker & pytest suite
│   ├── src/bis_api/              # FastAPI REST routers, Pydantic models, document_reader, AppServices
│   ├── src/bis_rag/              # HybridSearch, RAGPipeline, ComplianceChecker, TenderEngine, DOCX/PDF builders
│   ├── src/bis_pipeline/         # IS designation parser & corpus ingestion utilities
│   ├── tests/                    # Automated pytest suite (deterministic + optional live_llm)
│   └── eval/                     # Retrieval evaluation cases & scripts
├── bis_web/                      # Next.js 14 TypeScript + Tailwind web portal + Vitest tests
├── docs/
│   ├── architecture/             # 5 Mandatory Diagrams (.mmd, .svg, .png) & DIAGRAMS.md
│   ├── academic/                 # Major Project Report, Research Paper, Review Paper & Presentations
│   ├── evidence/                 # Playwright UI screenshots & live evaluation benchmarks
│   ├── ARCHITECTURE.md           # High-level system architecture
│   ├── API_OVERVIEW.md           # FastAPI REST endpoint catalog
│   ├── USER_MANUAL.md            # Portal operating & accessibility guide
│   ├── INSTALLATION_AND_DEPLOYMENT.md
│   └── GOVERNMENT_PORTAL_UI_RESEARCH.md
├── data/                         # Curated QCO verification index & domain registries
├── merged/                       # Merged canonical Indian Standards JSON
├── rag/                          # Knowledge base JSON, search corpus & chunked_documents.jsonl
├── vector_store/                 # ChromaDB persistence directory
├── start.ps1 / start.bat         # Local launcher scripts reading .env safely
└── .env.example                  # Configuration template (no secrets)
```

---

## 4. Quick Start

See [`docs/INSTALLATION_AND_DEPLOYMENT.md`](./docs/INSTALLATION_AND_DEPLOYMENT.md) for detailed instructions.

### Start FastAPI Backend (`http://127.0.0.1:8000`)
```powershell
cd bis_scraper
$env:PYTHONPATH = "$PWD\src"
$env:BIS_DATA_DIR = (Resolve-Path "..").Path
$env:BIS_STORE_DIR = Join-Path $env:BIS_DATA_DIR "vector_store"
$env:BIS_RAG_EMBEDDER = "st:BAAI/bge-base-en-v1.5"
python -m uvicorn bis_api.main:app --host 127.0.0.1 --port 8000
```

### Start Next.js Frontend (`http://127.0.0.1:3000`)
```powershell
cd bis_web
npm install
npm run build
npm run start -- -p 3000
```

---

## 5. Key Project Deliverables

- **System Architecture & 5 Mandatory Diagrams:** [`docs/architecture/DIAGRAMS.md`](./docs/architecture/DIAGRAMS.md)
- **Government Portal UI Research:** [`docs/GOVERNMENT_PORTAL_UI_RESEARCH.md`](./docs/GOVERNMENT_PORTAL_UI_RESEARCH.md)
- **Academic Deliverables (Report, Papers & Presentations):** [`docs/academic/`](./docs/academic/)
- **Project Audit & Handover:** [`PROJECT_AUDIT.md`](./PROJECT_AUDIT.md), [`HANDOVER_SUMMARY.md`](./HANDOVER_SUMMARY.md), [`TEST_REPORT.md`](./TEST_REPORT.md)

---

## 6. Project Team & Academic Guidance

**Institute:** Acropolis Institute of Technology and Research, Indore (Department of Information Technology)  
**Affiliated University:** Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal

| Student Name | Enrollment Number |
|---|---|
| Mo. Furqan Qureshi | `0827IT231086` |
| Shreyansh Sharma | `0827IT231130` |
| Siddharth Joshi | `0827IT231132` |
| Somil Jain | `0827IT231135` |

- **External Mentor:** Miss Anushka Joshi
- **Internal Mentor:** Prof. Deepak Singh Chouhan
- **Project In-charge:** Prof. Pawan Kumar Gupta
