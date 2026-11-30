# BIS AI Standards Engine — Handover & Milestone Summary

**Project Title:** AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications  
**Repository:** https://github.com/shreyanshsharma-1210/BIS-Standards.git (branch `main`)  
**Workspace Root:** `D:\Major`  
**Institute:** Acropolis Institute of Technology and Research, Indore (Department of Information Technology, RGPV Bhopal, Session 2026–2027)

> **Disclaimer:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.

---

## 1. Phase 1 Git & Workspace Integrity Checkpoint

- **GitHub Remote & History:** `origin` is connected cleanly to `https://github.com/shreyanshsharma-1210/BIS-Standards.git` after preserving local commits and safely disconnecting the previous remote without history rewriting or `git push --force`.
- **Workspace Consolidation (`D:\Major\`):** Full application (`bis_scraper/`, `bis_web/`, `merged/`, `rag/`, `semantic/`, `vector_store/`, `data/`) cleanly resides at root while `reference/` and `BIS_Antigravity_Handover/` stay preserved and ignored in `.gitignore`.
- **Credential & Environment Safety:** Zero secrets committed (`.env` ignored, `.env.example` template provided); `start.ps1` (`0` syntax parse errors) and `start.bat` use explicit `BIS_DATA_DIR`, `BIS_STORE_DIR`, and `BIS_RAG_EMBEDDER` configuration aligned with `bis_api/config.py`.

---

## 2. Verified Live Corpus & Remediation Highlights

- **Verified Data Store (`bis_rag doctor --data-dir D:\Major --store-dir D:\Major\vector_store`):**
  - `1,000` canonical Indian Standards (`820` current, `180` superseded across `16` divisions; `1,953` unmerged rows in `BisData.standards()` reconciled by frontend `dedupeCanonicalStandards()`).
  - `24,353` active chunks indexed across BM25Okapi, TF-IDF, and `24,371` ChromaDB vectors (`st:BAAI/bge-base-en-v1.5`, 768-dim cosine).
  - `44` audited QCO entries (`33 VERIFIED`, `6 NOT_APPLICABLE`, `2 SUPERSEDED_OR_CHANGED`, `2 NOT_FOUND`, `1 AMBIGUOUS`).
- **Post-Audit Remediations Completed:**
  1. **`UNKNOWN` Grade Capping (`bis_scraper/src/bis_rag/compliance.py`, `tender_compliance.py`):** Prevented `UNKNOWN` engineering parameters from receiving `"FULLY COMPLIANT"` (caps to `"PARTIALLY COMPLIANT"` when `0` specs pass, or `"MOSTLY COMPLIANT"` when partial `PASS` exists alongside `UNKNOWN`).
  2. **Product Specification PDF UI (`bis_web/src/app/search/page.tsx`):** Wired `POST /api/v1/recommend/pdf` (`recommendPdf`) directly into `/search` with file size/type validation, extractor provenance banner, detected IS links, `AnswerPanel`, DOCX/PDF report export, and unit/E2E coverage.
  3. **Request Lifecycle State Diagram (`docs/architecture/05_state_diagram.mmd`):** Expanded Fig. 5 to depict `Idle -> Input_Received -> Validating -> Rejected_HTTP422 | Extracting_Document -> Preprocessing -> Retrieving -> Reranking -> Generating_Advisory / Evaluating_Compliance -> Results_Ready -> Report_Generating -> Completed`.
  4. **Academic Report & Paper Structure:** Added formatted `TABLE OF CONTENTS`, expanded 330-word Abstract, complete numbered subsections (`1.1–1.9` through `8.1–8.3`), expanded Synopsis Appendix A, separate `VI. Discussion` & `VII. Limitations & Threats to Validity` in the Research Paper, and live QA metrics across Table IX and Slide 11.
  5. **Environment Variable & Portal Doc Consistency:** Aligned `README.md` and `docs/INSTALLATION_AND_DEPLOYMENT.md` to use `BIS_RAG_EMBEDDER` and `BIS_RAG_LLM`; documented `/recommend/pdf` in `USER_MANUAL.md` and updated `bis_api/main.py` OpenAPI metadata.
  6. **Tender Hybrid RAG & Matrix Neutrality (`bis_scraper/src/bis_rag/tender_compliance.py`, `bis_web/src/components/tender-matrix-view.tsx`):** Wired optional `HybridSearch` discovery (`retrieved_candidate`, `CANDIDATE`) in `TenderComplianceEngine` and separated `NOT_APPLICABLE` badges from red `destructive` styling into neutral `variant="muted"`.
  7. **Next.js `/docs` OpenAPI Proxy & Dashboard Clarity (`bis_web/next.config.mjs`, `bis_web/src/app/dashboard/page.tsx`):** Added `/docs`, `/redoc`, and `/openapi.json` proxy rewrites so footer Swagger links return `200`, and updated Dashboard Card 1 to display `Canonical KB: 1,000 (1,953 unmerged rows)`.
  8. **Final Word/IEEE/PPTX Formatting Polish:** Verified `BTech_Major_Project_Report.docx` Abstract (`310` words), single-spaced left-aligned `REFERENCES` (`11/11` passing), centered tables (`T1..T11`), and synchronized Research Paper Table II & Deck 3 Slide 11 (`512 passed`, `58/58`).
  9. **Local `.env` Autoloading & Live Groq LLM Verification:** Added `.gitignore`d `.env` autoloading in `bis_api/config.py` and `bis_rag/cli.py`, transient disconnect retries in `OpenAICompatibleGenerator`, `eol=#` fix in `start.bat`, and `.env` support across all `3` `live_llm` pytest specs (`3 passed` live Groq + `512 passed` offline = `515/515` passing, with zero keys in `bis_web/` or Git).

---

## 3. Master Deliverables & Audit Matrix

| Category | Deliverable Path | Verified State |
|---|---|---|
| Independent Audit Report | [`FINAL_INDEPENDENT_AUDIT.md`](./FINAL_INDEPENDENT_AUDIT.md) | 40-item pre-correction & post-correction independent audit (`39/40 = 97.5%` verified post-fix + live Groq) |
| Final Completion Audit | [`FINAL_COMPLETION_AUDIT.md`](./FINAL_COMPLETION_AUDIT.md) | Requirement-by-requirement verification across Master Prompt & Handover `00`–`10` |
| Verification Report | [`TEST_REPORT.md`](./TEST_REPORT.md) | `512` offline + `3` live Groq pytest (`515/515` passed); `58/58` Vitest; `0` TS/lint/build errors; Playwright E2E passed |
| UI Research & Screenshots | [`GOVERNMENT_PORTAL_UI_RESEARCH.md`](./docs/GOVERNMENT_PORTAL_UI_RESEARCH.md), [`docs/evidence/screenshots/`](./docs/evidence/screenshots/) | All `12` routes responsive (`1440x900` & `390x844`), accessibility controls working |
| Five Mandatory Diagrams | [`docs/architecture/DIAGRAMS.md`](./docs/architecture/DIAGRAMS.md) (`01`–`05` `.mmd`/`.svg`/`.png`) | All 5 rendered crisp SVGs & PNGs aligned directly to live code |
| B.Tech. Major Project Report | [`BTech_Major_Project_Report.docx`](./docs/academic/BTech_Major_Project_Report.docx), [`.md`](./docs/academic/BTech_Major_Project_Report.md) | AITR formatting (Times New Roman 16/14/12pt, 1.5 spacing, 1.5"/1" margins, TOC, Chapters 1–8, 12 tables, 9 embedded figures) |
| Original IEEE Research Paper | [`BIS_AI_Standards_Research_Paper.pdf`](./docs/academic/BIS_AI_Standards_Research_Paper.pdf), [`.md`](./docs/academic/BIS_AI_Standards_Research_Paper.md) | Two-column IEEE A4 layout with 6-way ablation, Discussion, Limitations & verified `[1]`–`[11]` refs |
| Separate IEEE Review Paper | [`BIS_AI_Standards_Review_Paper.pdf`](./docs/academic/BIS_AI_Standards_Review_Paper.pdf), [`.md`](./docs/academic/BIS_AI_Standards_Review_Paper.md) | Two-column IEEE comparative taxonomy & 5 research gaps |
| Presentation Decks | [`01_Synopsis_Presentation.pptx`](./docs/academic/presentations/01_Synopsis_Presentation.pptx) (`13` slides), [`02_Diagrams_Presentation.pptx`](./docs/academic/presentations/02_Diagrams_Presentation.pptx) (`9` slides), [`03_Final_Major_Project_Presentation.pptx`](./docs/academic/presentations/03_Final_Major_Project_Presentation.pptx) (`16` slides) | Institutional AITR styling with team/mentor details, embedded PNGs, ablation metrics & live QA results |
| Supporting Guides | [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md), [`API_OVERVIEW.md`](./docs/API_OVERVIEW.md), [`USER_MANUAL.md`](./docs/USER_MANUAL.md), [`INSTALLATION_AND_DEPLOYMENT.md`](./docs/INSTALLATION_AND_DEPLOYMENT.md), [`README.md`](./README.md) | Updated cleanly and cross-checked |

---

## 4. Team & Academic Guidance Attribution

| Student Name | Enrollment Number |
|---|---|
| Mo. Furqan Qureshi | `0827IT231086` |
| Shreyansh Sharma | `0827IT231130` |
| Siddharth Joshi | `0827IT231132` |
| Somil Jain | `0827IT231135` |

- **External Mentor:** Miss Anushka Joshi
- **Internal Mentor:** Prof. Deepak Singh Chouhan
- **Project In-charge:** Prof. Pawan Kumar Gupta
