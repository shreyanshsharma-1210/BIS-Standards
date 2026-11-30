# Final Research and Review Paper Audit Report

**Project:** BIS AI Standards Engine (B.Tech Major Project)  
**Audit Date:** 2026-11-30  
**Scope:** Final canonical IEEE conference-format manuscripts in `docs/academic/`

---

## 1. Canonical Two-Manuscript Confirmation

Exactly **two** canonical academic manuscripts exist in `docs/academic/`, both formatted in IEEE conference two-column layout:

1. **Research Paper (System & Empirical Evaluation):**
   - Editable DOCX: `docs/academic/BIS_AI_Standards_Research_Paper_IEEE.docx`
   - Rendered PDF: `docs/academic/BIS_AI_Standards_Research_Paper_IEEE.pdf` (4 pages)
   - Title: *Hybrid Retrieval, Citation-Grounded RAG, and Deterministic Compliance Verification for Indian Standards and Public Procurement*

2. **Review Paper (Structured Literature Survey):**
   - Editable DOCX: `docs/academic/BIS_AI_Standards_Review_Paper_IEEE.docx`
   - Rendered PDF: `docs/academic/BIS_AI_Standards_Review_Paper_IEEE.pdf` (4 pages)
   - Title: *A Survey of Hybrid Information Retrieval, Citation-Grounded RAG, and Automated Compliance Checking for Technical Standards and Public Procurement*

All prior non-IEEE / duplicate versions (`BIS_AI_Standards_Research_Paper.{docx,pdf,md}` and `BIS_AI_Standards_Review_Paper.{docx,pdf,md}`) were moved to `docs/archive/duplicate_non_ieee_papers/` so no duplicate or non-IEEE final manuscripts remain in `docs/academic/`.

---

## 2. Author Block & Affiliation Verification

Both papers use a full-width, borderless **3 + 2** author-block arrangement above the two-column section, with **4 lines per author** (`Name`, `IT Department`, `Acropolis Institute of Technology and Research, Indore, India`, `Email`) and **no** role/designation labels (`Internal Mentor`, `Team Leader`, etc.), while retaining `Prof.` for faculty co-authors:

### Row 1 (Both Papers — Centered, 3 Columns)
1. **Shreyansh Sharma** — `shreyanshsharma231224@acropolis.in`
2. **Somil Jain** — `somiljain231200@acropolis.in`
3. **Mo. Furqan Qureshi** — `furqanqureshi231005@acropolis.in`

### Row 2 (Centered, 2 Columns — Paper-Specific 5th Author)
- **Research Paper (`BIS_AI_Standards_Research_Paper_IEEE`):**
  4. **Siddharth Joshi** — `siddharthjoshi230325@acropolis.in`
  5. **Prof. Deepak Singh Chouhan** — `deepaksinghchouhan@acropolis.in`

- **Review Paper (`BIS_AI_Standards_Review_Paper_IEEE`):**
  4. **Siddharth Joshi** — `siddharthjoshi230325@acropolis.in`
  5. **Prof. Pawan Kumar Gupta** — `pawangupta@acropolis.in`

### Paper-Specific Acknowledgments
- **Research Paper:** Thanks External Mentor **Miss Anushka Joshi** and Project In-charge **Prof. Pawan Kumar Gupta** (does not thank co-author Prof. Deepak Singh Chouhan as a third-party mentor), plus AI Use Disclosure naming Google Deepmind Antigravity.
- **Review Paper:** Thanks External Mentor **Miss Anushka Joshi** and Internal Mentor **Prof. Deepak Singh Chouhan** (does not thank co-author Prof. Pawan Kumar Gupta as a third-party mentor), plus AI Use Disclosure naming Google Deepmind Antigravity.

---

## 3. IEEE Layout & Structural Verification

| Formatting Element | Research Paper | Review Paper |
|---|---|---|
| Page size & margins | US Letter (`8.5" x 11"`), T=0.75", B=1.0", L/R=0.625" | US Letter (`8.5" x 11"`), T=0.75", B=1.0", L/R=0.625" |
| Full-width header | Title + `3+2` borderless author block | Title + `3+2` borderless author block |
| Continuous two-column break | Placed immediately before `Abstract—` | Placed immediately before `Abstract—` |
| `Abstract—` & `Index Terms—` | Single continuous paragraph inside **Column 1** | Single continuous paragraph inside **Column 1** |
| Body layout | Two-column (`0.25"` gap), Times New Roman 10pt | Two-column (`0.25"` gap), Times New Roman 10pt |
| Section / subsection headings | Centered uppercase Roman (`I.`–`VIII.`), italic `A.`–`D.`, `keepNext` enabled | Centered uppercase Roman (`I.`–`VII.`), italic `A.`–`E.`, `keepNext` enabled |
| Equations / Figures / Tables | Eqs. `(1)`–`(2)`, `Figs. 3–6`, `TABLE I`–`TABLE II` | `Figs. 1–3`, `TABLE I`–`TABLE II` |
| References | `[1]`–`[11]` IEEE numbered bibliography | `[1]`–`[11]` IEEE numbered bibliography |

---

## 4. Technical Claims, Metrics & Review Methodology Consistency

- **Corpus Breakdown (Research Paper Section III.A):** 1,000 BIS standards (`500` primary BIS-supported records and `500` authoritative archival/auxiliary records; `820` current and `180` superseded).
- **Evaluation Benchmark (`docs/evidence/eval_production/latest.json`):** `68` total cases (`56` positive: `33` covered answerable, `23` unanswerable; `12` rejection; `58.93%` corpus coverage).
  - Covered (`n = 33`): `Hit@1 = 63.6% (0.6364)`, `Hit@5 = 81.8% (0.8182)`, `MRR@5 = 0.6869`.
  - End-to-end (`n = 56`): `Hit@1 = 37.5%`, `Hit@5 = 48.2%`.
- **Test Suites (`docs/evidence/eval_production/test_summary.json`):** `512` offline backend pytest + `3` live Groq pytest passing; `58/58` frontend Vitest passing.
- **QCO Audit Dataset:** `44` entries (`33 VERIFIED`, `6 NOT_APPLICABLE`, `2 SUPERSEDED`, `2 NOT_FOUND`, `1 AMBIGUOUS`).
- **Review Paper Methodology & Scope:** Non-systematic structured survey (explicitly states no formal PRISMA/QUORUM/inter-rater reliability protocol was conducted), synthesizing `11` foundational references `[1]`–`[11]` across sparse/dense/hybrid retrieval, RAG hallucination control, and automated regulatory compliance checking.

---

## 5. Page-by-Page Visual QA Summary (All 8 Pages Inspected)

### `BIS_AI_Standards_Research_Paper_IEEE.pdf` (4 Pages)
- **Page 1:** Full-width title + `3+2` borderless author block (`Prof. Deepak Singh Chouhan` as 5th author); single-paragraph `Abstract—` and `Index Terms—` in Column 1; two-column `I. INTRODUCTION` and `II. BACKGROUND & MOTIVATION`.
- **Page 2:** `III. SYSTEM ARCHITECTURE & METHODOLOGY`, `Fig. 3`, `IV. HYBRID RETRIEVAL & COMPLIANCE FORMULATION`, Eqs. `(1)` and `(2)`, `Fig. 4`.
- **Page 3:** `V. IMPLEMENTATION DETAILS`, `TABLE I` (single-line cells, no mid-row break), `VI. EXPERIMENTAL SETUP & EVALUATION`, `Fig. 5`, `VII. RESULTS & DISCUSSION`.
- **Page 4:** `TABLE II` intact, `Fig. 6`, `VIII. CONCLUSION`, `ACKNOWLEDGMENT` (Miss Anushka Joshi, Prof. Pawan Kumar Gupta, AI Use Disclosure), `REFERENCES` `[1]`–`[11]`.

### `BIS_AI_Standards_Review_Paper_IEEE.pdf` (4 Pages)
- **Page 1:** Full-width title + `3+2` borderless author block (`Prof. Pawan Kumar Gupta` as 5th author); single-paragraph `Abstract—` and `Index Terms—` in Column 1; two-column `I. INTRODUCTION` and `II. BACKGROUND & DOMAIN CHALLENGES`.
- **Page 2:** `III. REVIEW METHODOLOGY` (`A`–`C`), `IV. COMPARATIVE LITERATURE SURVEY` (`A`–`C`), `Fig. 1`, `TABLE I` header + `TF-IDF [9]` row (clean break, no mid-row split).
- **Page 3:** `TABLE I` continuation (`BM25 [8]` through `Cross-Enc. [7]`), `D`–`E`, `Fig. 2`, `Fig. 3`, `V. COMPARATIVE ANALYSIS OF PRIOR METHODOLOGIES`, `TABLE II` complete on page 3.
- **Page 4:** `VI. OPEN RESEARCH GAPS & DESIGN IMPLICATIONS` (1–5), `VII. CONCLUSION`, `ACKNOWLEDGMENT` (Miss Anushka Joshi, Prof. Deepak Singh Chouhan, AI Use Disclosure), `REFERENCES` `[1]`–`[11]`.

---

## 6. Pending External Actions (Not Fabricated)

1. **Plagiarism / Similarity Check:** Turnitin / iThenticate screening has not been executed locally and must be run prior to journal/conference submission.
2. **Physical Signatures & Submission:** Author copyright/consent signatures and formal IEEE portal submission remain pending external author actions.
