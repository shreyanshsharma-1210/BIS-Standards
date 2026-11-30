# Plagiarism Self-Similarity Check Report
## BIS AI Standards Engine — IEEE Papers

**Date:** 2026-11-30  
**Method:** Computational n-gram similarity analysis (inter-paper self-plagiarism check)

> [!IMPORTANT]
> This is a **computational self-similarity check only**. It does **NOT** replace iThenticate, Turnitin, or IEEE CrossCheck. Formal similarity checking via your institution's iThenticate/Turnitin access is still required before submitting to any IEEE venue.

---

## Document Statistics

| Paper | Word Count | Char Count |
|---|---|---|
| Research Paper | 2,294 words | 18,224 chars |
| Review Paper | 2,249 words | 17,773 chars |

---

## Inter-Paper N-Gram Overlap (Self-Plagiarism Check)

*How much of one paper's text appears verbatim in the other.*

| N-gram Size | Research → Review | Review → Research |
|---|---|---|
| 4-gram | 17.21% (387 shared) | 17.56% (387 shared) |
| 6-gram | 16.33% (372 shared) | 16.67% (372 shared) |
| 8-gram | 16.04% (366 shared) | 16.36% (366 shared) |
| 10-gram | 15.72% (359 shared) | 16.04% (359 shared) |

---

## Shared Verbatim Passages (runs ≥ 8 words)

**5 shared runs detected. Analysis:**

| Run Length | Content | Assessment |
|---|---|---|
| **314 words** | References section [1]–[11] (identical in both papers) | ✅ **ACCEPTABLE** — same reference list is standard practice for companion papers |
| **36 words** | Acknowledgment paragraph (same mentors named in both) | ✅ **ACCEPTABLE** — same research team, same mentors |
| **35 words** | Author header block (names, dept, institution) | ✅ **ACCEPTABLE** — same authors, same affiliation |
| **11 words** | "Quality Control Orders, Reciprocal Rank Fusion, Retrieval-Augmented Generation..." | ✅ **ACCEPTABLE** — standard index term phrasing |
| **10 words** | "Under the Bureau of Indian Standards Act, Act No. of" | ✅ **ACCEPTABLE** — statutory citation phrasing |

> [!NOTE]
> **All 5 shared runs are structurally expected.** The references section, acknowledgment, and author block are intentionally identical in companion papers from the same team. The body text of both papers is distinct with no shared narrative passages.

---

## Reference Title Verbatim Copy Check

*Checks whether reference paper titles appear verbatim in the manuscript body (body text only, not the references section).*

| Reference | Research Paper Body | Review Paper Body |
|---|---|---|
| Robertson & Zaragoza 2009 | ✅ refs only | ✅ refs only |
| Lewis et al. 2020 RAG | ✅ refs only | ✅ refs only |
| Ji et al. 2023 | ✅ refs only | ✅ refs only |
| Cormack et al. 2009 | ✅ refs only | ✅ refs only |
| Karpukhin et al. 2020 | ✅ refs only | ✅ refs only |
| Nogueira & Cho 2019 | ✅ refs only | ✅ refs only |
| Zhang & El-Gohary 2016 | ✅ refs only | ✅ refs only |
| Gao et al. 2023 | ✅ refs only | ✅ refs only |
| Salton & Buckley 1988 | ✅ refs only | ✅ refs only |
| Xiao et al. 2024 | ✅ refs only | ✅ refs only |

**Result: No reference titles copied verbatim into manuscript body. ✅**

---

## Vocabulary Analysis

| Metric | Value |
|---|---|
| Research vocabulary | 1,023 unique words |
| Review vocabulary | 960 unique words |
| Shared vocabulary | 520 words (50.8% of Research) |
| Research-unique words | 503 |
| Review-unique words | 440 |

> [!NOTE]
> ~50% shared vocabulary is **entirely normal** for two companion papers on the same technical subject using the same terminology (BM25, RRF, compliance, QCO, etc.). Vocabulary overlap ≠ text plagiarism.

---

## Final Verdict

| Metric | Value | Assessment |
|---|---|---|
| Body text shared runs ≥ 15 words | **0** | ✅ No problematic overlap |
| Reference title verbatim copying in body | **0** | ✅ Clean |
| Structural shared content | References, Ack, Author block | ✅ Expected and acceptable |
| 6-gram inter-paper overlap | 16.3% | ⚠️ Moderate — entirely from shared structural sections |

**Overall Assessment: LOW RISK for self-plagiarism in body content.**

The measured overlap is entirely from structurally necessary shared content (references, acknowledgment, author block) which IEEE considers standard practice for companion papers. The technical body of each paper is distinct.

---

## Action Required

| Priority | Item |
|---|---|
| 🔴 Critical | Submit both papers through your institution's **iThenticate** or **Turnitin** for formal similarity check against the web corpus and published papers |
| 🔴 Critical | Report the iThenticate similarity score in submission cover letter if required by the venue |
| 🟡 Recommended | If iThenticate scores indicate overlap with existing publications, identify specific passages and rephrase |
