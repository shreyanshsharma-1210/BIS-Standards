# Table of Contents & Table Border Audit (`Major Report Revised v3`)

**Date:** 2026-11-30  
**Source Document:** `D:\Major\docs\academic\Report\Major Report Revised.docx` (and `.pdf`)  
**Backup Location:** `D:\Major\docs\archive\report_revised_backup_2026-11-30_2055\`  
**Deliverables:**
- `D:\Major\docs\academic\Report\Major Report Revised v3.docx`
- `D:\Major\docs\academic\Report\Major Report Revised v3.pdf` (68 pages total)

---

## Audit Checklist (10 Required Verifications)

1. **TOC Entries Before and After:**
   - **Before (`Major Report Revised.docx`):** 32 TOC entries (8 preliminary + 8 chapters + 10 subsections from Ch. 5–6 + `REFERENCES` + `APPENDICES` + `Appendix A–D`).
   - **After (`Major Report Revised v3.docx`):** **70 TOC entries** (8 preliminary + 8 chapters + **48** subsections across Ch. 1–8 + `REFERENCES` + `APPENDICES` + `Appendix A–D`).

2. **Number of Subsection Headings Added:**
   - **38** previously missing subsection headings were added from the report body (`1.1–1.9`, `2.1–2.7`, `3.1–3.7`, `4.1–4.7`, `7.1–7.5`, `8.1–8.3`), bringing total subsections in the TOC from `10` to `48`.

3. **All Eight Chapters Checked:**
   - Verified against the authoritative report body: Chapter 1 (9 subsections), Chapter 2 (7), Chapter 3 (7), Chapter 4 (7), Chapter 5 (5), Chapter 6 (5), Chapter 7 (5), Chapter 8 (3). Every heading matches the report body verbatim.

4. **Dotted Leaders Verified:**
   - All TOC entries with page numbers use genuine Microsoft Word right-aligned tab stops (`6.2 in`) with `WD_TAB_LEADER.DOTS`. Verified visually on rendered PDF pages `VIII` and `IX` (`p08.png`, `p09.png`).

5. **Page-Number Alignment & Accuracy Verified:**
   - Preliminary entries (`Declaration II` through `List of Abbreviations XIII`) retain uppercase Roman numerals; `CHAPTER 1` restarts at Arabic `1` (physical page 14) through `REFERENCES 55` (physical page 68). All page numbers align vertically at the right margin and were verified via 2-pass PDF scanning with zero missing matches. `Appendix A–D` entries have no page numbers and no `Appendix E`.

6. **Confirmation That TOC Has No Borders:**
   - Programmatically verified zero `<w:pBdr>` elements across all 70 TOC paragraphs and visually confirmed in `p08.png`–`p10.png` that the TOC is a clean text-based layout with no table borders or gridlines.

7. **Total Number of Actual Tables Identified:**
   - **21** actual `<w:tbl>` elements identified across the entire DOCX:
     - **3 Preliminary List Tables:** `List of Figures` (`12×3`), `List of Tables` (`14×3`), `List of Abbreviations` (`35×2`).
     - **13 Numbered Chapter Tables:** `TABLE I` through `TABLE XIII`.
     - **5 Inline Specification/Algorithm Tables:** `Algorithm 4.1`–`4.4` and `Module Responsibility Specification`.

8. **Confirmation That All Actual Tables Received Bolder Borders:**
   - Programmatically verified all 21 tables have black (`#000000`) `1.5 pt` (`w:sz="12"`) outer borders (`top`, `bottom`, `left`, `right`) and `1.0 pt` (`w:sz="8"`) internal borders (`insideH`, `insideV`), with conflicting cell-level `tcBorders` cleared. Visually verified on `List of Figures` (`p11.png`), `List of Tables` (`p12.png`), `List of Abbreviations` (`p13.png`), and `TABLE I`–`II` (`p22.png`).

9. **Confirmation That No Table Content Was Modified:**
   - Programmatically compared cell-by-cell text (`[[c.text for c in r.cells] for r in tbl.rows]`) across all 21 tables between `Major Report Revised.docx` and `Major Report Revised v3.docx`: **100% identical**.

10. **Confirmation That No Other Report Content or Formatting Was Changed:**
    - Programmatically verified all paragraphs before `TABLE OF CONTENTS` and all paragraphs from `LIST OF FIGURES` through the end of `REFERENCES` are **100% identical** between `Major Report Revised.docx` and `Major Report Revised v3.docx`.
