# Diagram Readability, Scale & Layout Audit

**Audit Date:** 2026-11-30  
**Scope:** All 9 architecture, UML, sequence, DFD, and lifecycle/state diagrams in `docs/architecture/`  
**Toolkit:** `docs/architecture/sources/diagram_kit.py` + `build_01_use_case.py` through `build_05_lifecycles.py`

---

## 1. Readability Improvements Applied

The previous orthogonal reconstruction (`15fc807`) improved grouping and routing, but rendered text at `6.6pt`–`9.5pt` (`14pt` title) on compact canvases (`11.5"`–`16.0"`), making attributes, methods, and connector labels small when placed at A4 report width.

All 9 diagrams were reconstructed with **expanded canvases, wider/taller boxes, dedicated orthogonal routing corridors, and scaled-up typography**:

| Element | Previous (`diagram_kit.py`) | Upgraded (`diagram_kit.py`) | Target 96 DPI Equivalent |
|---|---|---|---|
| **Main Diagram Title** | `14.0 pt` | `21.0–22.0 pt` | `~28–29 px` |
| **Subtitle** | `9.5 pt` | `13.0–13.5 pt` | `~17–18 px` |
| **Section / Group Headings** | `9.2 pt` | `14.5–14.8 pt` | `~19–20 px` |
| **Node / Class Titles** | `8.8–9.0 pt` | `12.5–13.5 pt` | `~17–18 px` |
| **Node / Class Content** | `6.9–7.6 pt` | `10.8–11.8 pt` | `~14.5–16 px` |
| **Connector / Transition Labels** | `7.0–7.5 pt` | `10.2–11.0 pt` | `~13.6–14.7 px` |
| **Secondary Annotations** | `6.6–7.0 pt` | `9.8–10.5 pt` | `~13–14 px` |

---

## 2. Final Canvas Dimensions & Export Inventory

Every diagram has an editable Python vector source in `docs/architecture/sources/` and exports in **SVG**, **300 DPI PNG**, and **PDF**:

| # | Stem | Canvas Size (`in`) | Editable Source | Visual QA Result |
|---|---|---|---|---|
| 1 | `01_use_case` | `21.5 × 13.4` | `build_01_use_case.py` | **PASS** — Wide `Supporting Internal Verifiers` column (`4.50"`), all `UC-01`–`UC-12` + `<<include>>`/`<<extend>>` legible, zero border clipping. |
| 2 | `02_class_diagram` | `23.0 × 17.2` | `build_02_class.py` | **PASS** — A3-scale canvas, all 15 classes/interfaces across Groups `A`–`F` legible, empty-attribute `Generator`/`ExtractiveGenerator` fixed, zero lines crossing headings. |
| 3 | `03a_product_spec_recommendation_sequence` | `21.5 × 14.2` | `build_03_sequences.py` | **PASS** — `2.65"` participant boxes, clean `par` and `alt` (LLM vs Extractive) frames, `opt` export frame separated from msg 17. |
| 4 | `03b_tender_compliance_sequence` | `22.8 × 14.2` | `build_03_sequences.py` | **PASS** — 8 participants (`2.50"` boxes), `alt [No text layer]` HTTP 422 guard, `rule [UNKNOWN != PASS]` safety gate, `opt` export. |
| 5 | `04_data_flow` | `20.0 × 13.8` | `build_04_dfd.py` | **PASS** — 4 distinct layers with dedicated inter-layer label corridors; `Outputs & Portal Views` heading clear of green flow arrows. |
| 6 | `05a_engine_startup_runtime_lifecycle` | `15.0 × 8.8` | `build_05_lifecycles.py` | **PASS** — `Ready_Full_Hybrid` vs `Degraded_Lexical_Fallback`, widened boxes, startup independence note unobstructed. |
| 7 | `05b_procurement_request_lifecycle` | `17.5 × 12.2` | `build_05_lifecycles.py` | **PASS** — Activity diagram with clean file vs JSON and Advisory vs Compliance branches. |
| 8 | `05c_deterministic_parameter_evaluation` | `16.5 × 10.2` | `build_05_lifecycles.py` | **PASS** — Crisp SI normalization, `UNKNOWN` -> `Grade Capped` (`NEVER Promoted to PASS`), `PASS`/`FAIL`. |
| 9 | `05d_qco_evidence_verification` | `17.0 × 9.8` | `build_05_lifecycles.py` | **PASS** — 6 explicit QCO evidence states (`33 VERIFIED`, `6 N/A`, `2 SUPERSEDED`, `1 AMBIGUOUS`, `2 NOT_FOUND`, `SEED_UNVERIFIED`). |

---

## 3. Documents & Presentations Updated

- **Main B.Tech Major Project Report:** `docs/academic/BTech_Major_Project_Report.docx` and `docs/academic/BTech_Major_Project_Report.pdf` (`rId8`–`rId12` updated via `python-docx` at full `6.3"` width preserving aspect ratio, re-exported via Word COM).
- **Diagrams Presentation (Deck 2):** `docs/academic/presentations/02_Diagrams_Presentation.pptx` and `docs/academic/presentations/02_Diagrams_Presentation.pdf` (Slides 3–11 updated with each of the 9 dedicated diagrams, re-exported via PowerPoint COM).
- **Architecture Index:** `docs/architecture/README.md` verified up to date.

---

## 4. Remaining Limitations

- In `BTech_Major_Project_Report.docx`, Chapter 3 embeds the 5 primary architectural diagrams (`01_use_case`, `02_class_diagram`, `03a`, `04`, `05b`) at full `6.3"` portrait body width; readers needing full-spread inspection of the A3-scale `02_class_diagram` or separated `03b`/`05a`/`05c`/`05d` diagrams can view the standalone vector PDFs/SVGs in `docs/architecture/` or Slides 3–11 of `02_Diagrams_Presentation.pdf`.
