# Finalization Audit — BIS AI Standards Engine Research & Review Papers

**Audit Date:** 2026-11-30  
**Scope:** Final academic, technical, formatting, authorship, cross-version, and page-by-page visual QA of all four manuscripts.

---

## 1. Files Inspected & Final Deliverable Paths

| Manuscript | Editable DOCX | Final PDF | Markdown Source |
|---|---|---|---|
| **Standard Research Paper** | `docs/academic/BIS_AI_Standards_Research_Paper.docx` | `docs/academic/BIS_AI_Standards_Research_Paper.pdf` (6 pp.) | `docs/academic/BIS_AI_Standards_Research_Paper.md` |
| **IEEE Research Paper** | `docs/academic/BIS_AI_Standards_Research_Paper_IEEE.docx` | `docs/academic/BIS_AI_Standards_Research_Paper_IEEE.pdf` (4 pp.) | — |
| **Standard Review Paper** | `docs/academic/BIS_AI_Standards_Review_Paper.docx` | `docs/academic/BIS_AI_Standards_Review_Paper.pdf` (6 pp.) | `docs/academic/BIS_AI_Standards_Review_Paper.md` |
| **IEEE Review Paper** | `docs/academic/BIS_AI_Standards_Review_Paper_IEEE.docx` | `docs/academic/BIS_AI_Standards_Review_Paper_IEEE.pdf` (4 pp.) | — |

**Pre-finalization backup preserved at:** `docs/archive/paper_finalization_backup_2026-11-30/`

---

## 2. Corrections Made During Finalization

1. **Standard vs. IEEE Layout Differentiation:** Replaced the previously duplicated Standard DOCX/PDF files with genuinely distinct **single-column academic manuscripts** (`8.5" × 11"`, `1.0"` margins, Times New Roman 11pt, 1.15 line spacing, `Page X` footer, numbered `1.` / `1.1` headings, `4.6"` centered figures), while preserving **official IEEE two-column formatting** (`0.625"` L/R margins, `0.25"` column gap, `10pt` body, `Abstract—`, `Index Terms—`, `I.` / `A.` headings) in the `_IEEE` versions.
2. **Author Information & Mentor Confirmation:** Updated `Prof. Deepak Singh Chouhan`'s email from `[Email: Pending Verification]` to verified `deepaksinghchouhan@acropolis.in` across all four DOCX/PDFs and both Markdown sources; removed third-party mentor thanks for him from Acknowledgment since he is fifth co-author.
3. **Table & Page-Break Polish:**
   - Added `<w:cantSplit/>` and `<w:tblHeader/>` across all tables in all four manuscripts so no row splits mid-row across pages.
   - Formatted IEEE Research Paper Table I to 3 decimal places with compact cell padding so all 8 columns fit on one line per row.
   - Adjusted IEEE Review Paper `Fig. 3` / Table II spacing so Table II (`[9]`–`[10]`) fits intact on Page 3.

---

## 3. Authorship & Affiliation Verification

Exact 5-author order verified on Page 1 of all four manuscripts (`3 + 2` borderless centered block):
1. **Shreyansh Sharma** — `shreyanshsharma231224@acropolis.in`
2. **Somil Jain** — `somiljain231200@acropolis.in`
3. **Mo. Furqan Qureshi** — `furqanqureshi231005@acropolis.in`
4. **Siddharth Joshi** — `siddharthjoshi230325@acropolis.in`
5. **Prof. Deepak Singh Chouhan** *(Professor and Internal Mentor)* — `deepaksinghchouhan@acropolis.in`

Shared affiliation: `Department of Information Technology, Acropolis Institute of Technology and Research, Indore, Madhya Pradesh, India`. No invented ORCIDs or corresponding-author designations.

---

## 4. Reference & Citation Verification

Automated parity check confirmed `[1]`–`[11]` in-text citations match `[1]`–`[11]` in References with **0 missing** and **0 uncited** entries in both Research and Review papers. No fabricated references; Review Paper Section 3.2 explicitly states it is a structured (non-PRISMA) survey.

---

## 5. Technical Claims & Metrics Verification

Cross-checked directly against `docs/evidence/eval_production/latest.json`, `ablation.csv`, and `test_summary.json`:
- **Corpus:** `1,000` canonical IS (`500` primary BIS catalog + `500` archival/auxiliary; `820` current, `180` superseded), `24,353` active chunks, `24,371` ChromaDB chunk vectors, `16` divisions, `33` Gazette-verified QCO mappings (`44` QCO audit entries).
- **Evaluation (`68` cases = `56` positive + `12` negative; `33/56` covered):** Covered `Hit@1 = 63.6% (0.6364)`, `Hit@5 = 81.8% (0.8182)`, `MRR@5 = 0.6869`; End-to-End `Hit@1 = 37.5%`, `Hit@5 = 48.2%`; `0/176` extractive invalid citations.
- **Regression:** `512/512` offline + `3/3` live Groq pytest; `58/58` Vitest specs.
- **Compliance & Boundaries:** `PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE` (`UNKNOWN ≠ PASS`); explicitly states prototype scope (~4.5% of BIS catalog), does not claim exhaustive BIS/QCO coverage or official BIS status.

---

## 6. Cross-Version Consistency

| Dimension | Standard vs. IEEE Research | Standard vs. IEEE Review |
|---|---|---|
| Author order, emails & affiliations | Identical (`3+2` borderless) | Identical (`3+2` borderless) |
| Technical claims, metrics & limits | Identical | Identical |
| References (`[1]`–`[11]`) | Identical | Identical |
| Layout & typography | Distinct: 1-col (6 pp.) vs. IEEE 2-col (4 pp.) | Distinct: 1-col (6 pp.) vs. IEEE 2-col (4 pp.) |

---

## 7. Page-by-Page Visual QA Results

All `20` rendered pages (`6 + 4 + 6 + 4`) were inspected visually via `pypdfium2` PNGs after final regeneration:
- **Standard Research Paper (pp. 1–6):** Clean `3+2` author block, single-column body, `Page 1`–`Page 6` footers, Eq. (1)–(2), Figs. 1–4, Tables 1–2 intact (zero mid-row splits), zero clipping/overlap.
- **IEEE Research Paper (pp. 1–4):** Clean `3+2` author block, two-column IEEE body, Eqs. (1)–(2), Table I single-line cells, Table II intact, Figs. 3–6 crisp, `[1]`–`[11]` intact.
- **Standard Review Paper (pp. 1–6):** Clean `3+2` author block, single-column body, Figs. 1–3, Table 1 intact, Table 2 with repeating header across pp. 4–5 (zero mid-row split), zero clipping/overlap.
- **IEEE Review Paper (pp. 1–4):** Clean `3+2` author block, two-column IEEE body, Figs. 1–3, Table I & Table II intact on p. 3, Sections VI–VII + Ack + Refs `[1]`–`[11]` balanced on p. 4.

---

## 8. Pending External Actions

1. **Formal Similarity Check:** Submit manuscripts to institutional **Turnitin / iThenticate** (no similarity score claimed without an actual report).
2. **Physical Signatures & Venue Selection:** Collect any required institutional signatures and select a target publication venue.
