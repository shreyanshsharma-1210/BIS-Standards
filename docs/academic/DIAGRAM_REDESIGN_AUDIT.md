# Diagram Redesign & Visual Reconstruction Audit
## BIS AI Standards Engine — B.Tech Major Project

**Audit Date:** 2026-11-30  
**Deliverables:** 9 reconstructed vector diagrams (`SVG` + `300 DPI PNG` + `PDF`) with editable Python vector sources in `docs/architecture/sources/`.

---

## 1. Original Diagram Inventory & Problems Identified

Original files backed up at `docs/archive/diagrams_backup_2026-11-30/`:

| Original File | Observed Visual & Structural Problems |
|---|---|
| `01_use_case.mmd/.png/.svg` | Long curved actor lines crossing unrelated use cases; no logical domain grouping; crowded `<<include>>` labels. |
| `02_class_diagram.mmd/.png/.svg` | Dense crossing association lines across a wide ungrouped layout; small text when scaled to A4. |
| `03_sequence_diagram.mmd/.png/.svg` | Two independent workflows (Search/Recommend + Tender/Compliance) compressed into one overly tall/wide diagram. |
| `04_data_flow_diagram.mmd/.png/.svg` | Long diagonal/curved flows; scattered data stores; overlapping flow labels. |
| `05_state_diagram.mmd/.png/.svg` | Four distinct state/activity models (Startup, Request Lifecycle, Parameter Evaluation, QCO Verification) crammed into one giant diagram with unreadable labels; mixed UML state vs. activity semantics. |

---

## 2. Redesigned Diagram Inventory & Source/Export Paths

Index maintained in [docs/architecture/README.md](file:///D:/Major/docs/architecture/README.md).

| # | Stem | Editable Source | Exports |
|---|---|---|---|
| 1 | `01_use_case` | `docs/architecture/sources/build_01_use_case.py` | `.svg`, `.png`, `.pdf` |
| 2 | `02_class_diagram` | `docs/architecture/sources/build_02_class.py` | `.svg`, `.png`, `.pdf` |
| 3 | `03a_product_spec_recommendation_sequence` | `docs/architecture/sources/build_03_sequences.py` | `.svg`, `.png`, `.pdf` |
| 4 | `03b_tender_compliance_sequence` | `docs/architecture/sources/build_03_sequences.py` | `.svg`, `.png`, `.pdf` |
| 5 | `04_data_flow` | `docs/architecture/sources/build_04_dfd.py` | `.svg`, `.png`, `.pdf` |
| 6 | `05a_engine_startup_runtime_lifecycle` | `docs/architecture/sources/build_05_lifecycles.py` | `.svg`, `.png`, `.pdf` |
| 7 | `05b_procurement_request_lifecycle` | `docs/architecture/sources/build_05_lifecycles.py` | `.svg`, `.png`, `.pdf` |
| 8 | `05c_deterministic_parameter_evaluation` | `docs/architecture/sources/build_05_lifecycles.py` | `.svg`, `.png`, `.pdf` |
| 9 | `05d_qco_evidence_verification` | `docs/architecture/sources/build_05_lifecycles.py` | `.svg`, `.png`, `.pdf` |

Shared orthogonal routing & academic palette engine: `docs/architecture/sources/diagram_kit.py`.

---

## 3. Technical Content Preserved & Corrections

- **Use Case (`01_use_case`):** All 3 human actors + optional `External LLM Provider` outside boundary; `UC-01`–`UC-12` + `<<extend>> Inspect Replacement` grouped into Search/Recommendation, Deterministic Compliance/Reporting, Catalogue/Diagnostics, and Supporting Internal Verifiers.
- **Class Diagram (`02_class_diagram`):** All 15 classes/interfaces (`AppServices`, `HybridSearch`, `RAGPipeline`, `Generator`, `OpenAICompatibleGenerator`, `ExtractiveGenerator`, `ComplianceChecker`, `TenderComplianceEngine`, `TenderExtractionResult`, `TenderComplianceMatrix`, `BisData`, `Standard`, `Chunk`, `QCODatabase`, `QCOEntry`) arranged into 6 architectural groups (`A`–`F`) with orthogonal UML relationships.
- **Separated Sequences (`03a`, `03b`):** Workflow A (Product Spec Search & AI Recommendation with `par` multi-channel retrieval, `alt` LLM/Extractive branch, citation verification, and `opt` report export) separated from Workflow B (Tender Analysis & Deterministic Compliance with HTTP 422 scanned-PDF guard, `QCODatabase` 44-entry lookup, SI normalization, and `UNKNOWN != PASS` safety gate).
- **Level 1 DFD (`04_data_flow`):** Layered grid with External Entities, Processes `P1`–`P5`, Data Stores `D1`–`D4` (`merged_standards.json`, `knowledge_base.json`, `chunked_documents.jsonl`, `ChromaDB Vectors`, `qco_verified_database.json`, `feedback.jsonl`), and Output Sinks.
- **Separated Lifecycles (`05a`–`05d`):**
  - `05a`: Startup readiness (`Ready_Full_Hybrid` vs. `Degraded_Lexical_Fallback`, explicitly noting Cloud LLM is not required for startup).
  - `05b`: Accurately titled **Activity Diagram** (`Procurement Request Execution Lifecycle`) with `Uploaded File` vs. `JSON Query` and `Advisory` vs. `Compliance` branches.
  - `05c`: Deterministic Parameter Evaluation (`Extracted` → `Unit_Normalized` → `Threshold_Compare` → `PASS` / `FAIL` / `UNKNOWN` → `Grade Capped`).
  - `05d`: QCO Evidence Verification (`33 VERIFIED`, `6 NOT_APPLICABLE_QCO`, `2 SUPERSEDED_OR_CHANGED`, `1 AMBIGUOUS`, `2 NOT_FOUND`, `SEED_UNVERIFIED`).

---

## 4. Documents & Presentations Updated

- **Main B.Tech Project Report:** `docs/academic/BTech_Major_Project_Report.docx` & `.pdf` (Chapter 3 `rId8`–`rId12` updated with redesigned PNGs preserving aspect ratio) + `BTech_Major_Project_Report.md`.
- **Diagrams Presentation:** `docs/academic/presentations/02_Diagrams_Presentation.pptx` & `.pdf` (rebuilt to 12 slides giving each of the 9 redesigned diagrams a dedicated high-readability slide in the Acropolis IT reference theme).
- **Architecture Index:** `docs/architecture/README.md` created.

---

## 5. Visual QA Results

Every one of the 9 PNG exports (`300 DPI`) was inspected visually after final generation:
- **Pass (9/9):** Clean orthogonal routing, zero arrows passing through unrelated boxes or text labels, zero clipped labels, consistent academic palette (`#0F3561` navy, `#1C418E` blue, `#C25900` muted orange, `#116B2D` green, `#B91C1C` red), and legible typography at A4 report and 16:9 slide sizes.
- **Obsolete Backups:** All original `.mmd`/`.png`/`.svg` files are preserved at `docs/archive/diagrams_backup_2026-11-30/`.
