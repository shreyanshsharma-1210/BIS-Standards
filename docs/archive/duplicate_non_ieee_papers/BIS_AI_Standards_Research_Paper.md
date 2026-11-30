# BIS AI Standards Engine: Hybrid Retrieval Fusion, Citation Grounding, and Deterministic Compliance Evaluation for Indian Procurement Specifications

**Authors:** Shreyansh Sharma | Somil Jain | Mo. Furqan Qureshi | Siddharth Joshi | Prof. Deepak Singh Chouhan (Professor and Internal Mentor)  
**Department:** Department of Information Technology  
**Institution:** Acropolis Institute of Technology and Research, Indore, Madhya Pradesh, India  
**Emails:** shreyanshsharma231224@acropolis.in | somiljain231200@acropolis.in | furqanqureshi231005@acropolis.in | siddharthjoshi230325@acropolis.in | deepaksinghchouhan@acropolis.in  

---

## Abstract

Selecting applicable Indian Standards (IS) and verifying bidder compliance against procurement specifications is error-prone when tenders employ natural-language trade descriptions, cite withdrawn standards, or specify heterogeneous physical tolerances. Generic lexical engines miss synonymous product intent, while unconstrained Large Language Models (LLMs) risk citing fabricated standard numbers or smoothing over missing quantitative parameters. We present the **BIS AI Standards Engine**, an open-source, offline-capable procurement decision-support architecture built over a curated corpus of 1,000 canonical Indian Standards (820 current, 180 superseded across 16 cleaned technical divisions), 24,353 active text chunks, and 24,371 dense vector representations indexed via `BAAI/bge-base-en-v1.5`. The system unites four retrieval channels—Okapi BM25, TF-IDF, exact IS designation parsing, and ChromaDB dense vector similarity—using scale-invariant Reciprocal Rank Fusion (RRF), cross-encoder reranking, and current-edition-first promotion. Answer synthesis separates optional LLM prose from deterministic extractive fallback while auditing every cited standard against retrieved evidence chunks. Independently, a deterministic Python compliance module performs SI-unit normalization (`PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE`) in which unresolved `UNKNOWN` clauses never award passing verdicts, paired with a 44-entry Quality Control Order (QCO) audit layer. Live evaluation across 68 procurement queries and 6 retrieval configurations verifies `63.6%` Hit@1, `81.8%` Hit@5, `0.6869` MRR@5, `0.0%` extractive invalid citations, and complete full-stack verification.

**Index Terms—** Bureau of Indian Standards, Citation Grounding, Compliance Matrix, Cross-Encoder Reranking, Hybrid Information Retrieval, Quality Control Orders, Reciprocal Rank Fusion, Retrieval-Augmented Generation.

---

## I. Introduction

Under *The Bureau of Indian Standards Act, 2016* (Act No. 11 of 2016) [1], public infrastructure tenders and regulated industrial goods in India rely on Indian Standards (IS) spanning electrical conductors, structural steel, Portland cement, potable water pipes, luminaires, and medical consumables. Engineers preparing tender specifications or auditing vendor bids face three persistent bottlenecks: (1) terminological gaps between procurement trade phrases and archival IS titles, (2) silent reliance on withdrawn editions (such as `IS 456:1978` instead of `IS 456:2000`), and (3) confusion between generative text fluency and auditable engineering or regulatory compliance.

Existing information retrieval paradigms exhibit complementary strengths yet leave critical gaps when applied individually to statutory procurement standards. Sparse BM25 models (Robertson & Zaragoza [8]) preserve alphanumeric precision (`IS 694:2010` versus `IS 1554`) yet miss paraphrased domain queries. Dense Passage Retrieval [5] and BGE bi-encoders [10] recover semantic intent across engineering divisions but require second-stage cross-encoder reranking [7] and scale-invariant rank fusion [2] to preserve part-level specificity. Moreover, generative Retrieval-Augmented Generation (RAG) frameworks [3], [6] exhibit hallucination risks cataloged by Ji et al. [4] unless every synthesized standard token undergoes programmatic grounding verification and remains isolated from deterministic numeric rule evaluation [11].

In this paper, we present the design, implementation, and empirical validation of the **BIS AI Standards Engine**, contributing:
1. A canonical corpus hygiene pipeline unifying 1,000 deduplicated Indian Standards (`820` current, `180` superseded) and 24,353 active passage chunks (`>= 40` characters) across 16 cleaned divisions while stripping legacy HTML artifacts.
2. A four-channel hybrid retrieval architecture fusing exact IS parsing, Okapi BM25, TF-IDF, and ChromaDB BGE embeddings through scale-invariant RRF (`k = 60`), MiniLM cross-encoder reranking, and strict current-edition-first promotion.
3. A decoupled verification stack combining post-generation citation checking (paired with deterministic extractive fallback) and SI unit-normalized product and tender compliance engines enforcing `UNKNOWN != PASS` across 44 audited QCO records.
4. Empirical 6-way ablation experiments measured live across 68 procurement and out-of-scope queries alongside end-to-end tender matrix generation and automated regression verification.

---

## II. Related Work

### A. Lexical and Hybrid Information Retrieval

Classical term-weighting models built upon TF-IDF [9] and Okapi BM25 [8] deliver reliable exact-token lookup and deterministic response speed for explicit standard identifiers and technical abbreviations. However, surface overlap degrades sharply when tenders express specifications functionally rather than copying catalog titles. Cormack et al. [2] showed that Reciprocal Rank Fusion (RRF) merges heterogeneous candidate rankings cleanly without fragile inter-system score calibration. Neural bi-encoders [5], including BGE [10], capture latent semantics in vector space, whereas BERT cross-encoders [7] re-score top candidates using full token cross-attention.

### B. Citation-Grounded RAG and Automated Compliance

Lewis et al. [6] and Gao et al. [3] formalized Retrieval-Augmented Generation architectures anchored to non-parametric passage corpora, while Ji et al. [4] characterized extrinsic citation hallucinations that pose severe liability in high-stakes engineering tasks. Within construction code automation, Zhang and El-Gohary [11] coupled structured NLP rule extraction with domain conflict resolution over quantitative regulatory clauses, achieving `0.969` precision and `0.944` recall. Extending these principles to Indian procurement, our architecture combines hybrid rank fusion and programmatic citation verification with unit-normalized compliance grading and state-typed QCO lookup.

---

## III. System Architecture & Methodology

![Fig. 1. End-to-End Request Lifecycle Sequence Diagram.](../architecture/03_sequence_diagram.png) <!-- wide -->

### A. Corpus Hygiene and Canonical Indexing

The data service layer loads curated records from merged catalog, knowledge-base, search-summary, and passage chunk files, filtering out short fragments below 40 characters to retain 24,353 active chunks across 1,000 canonical Indian Standards (`820` current, `180` superseded) and 16 technical divisions. Because raw knowledge-base partitions omit canonical partition keys and expand into 1,953 unmerged in-memory rows, deterministic client and catalog deduplication utilities fold duplicate designations conservatively while stripping residual HTML formatting strings from division and replacement metadata.

![Fig. 2. Backend Domain and Service Class Diagram.](../architecture/02_class_diagram.png) <!-- wide -->

As depicted across the runtime sequence flow (Fig. 1) and service class hierarchy (Fig. 2), FastAPI initializes an explicit `AppServices` lifecycle container separating web routing from core retrieval and compliance logic. Uploaded product brochures or tender files undergo extension, MIME, 10 MB size, and selectable text-layer verification prior to executing hybrid search or clause segmentation.

![Fig. 3. Hybrid retrieval fusion, edition protection, and post-generation citation grounding pipeline.](./figures/paper_research_fig3_pipeline.png)

### B. Hybrid Retrieval and Supersession Protection

Given user query `q` or extracted PDF text, `QueryProcessor` classifies intent (`exact_code`, `supersession_check`, or `topic_search`), normalizes multi-part IS strings, and dispatches four concurrent retrieval channels (Fig. 3): exact key lookup, BM25Okapi over chunks and titles, TF-IDF vector matching, and ChromaDB cosine dense retrieval (`BAAI/bge-base-en-v1.5`, 768 dimensions, 24,371 chunk vectors). Ranked results merge via scale-invariant Reciprocal Rank Fusion (`k = 60`):

> EQ: RRF(d) = ∑<sub>r ∈ R</sub> 1 / (60 + rank<sub>r</sub>(d)) || (1)

Following canonical folding across chunks belonging to the same standard, optional cross-encoder reranking (`ms-marco-MiniLM-L-6-v2`) refines candidate boundaries before `_current_edition_first()` places active revisions ahead of superseded editions and injects explicit replacement warnings.

### C. Citation Grounding and Deterministic Compliance

`RAGPipeline` synthesizes structured answers through either an optional OpenAI-compatible cloud endpoint (e.g., Groq API) or an offline `ExtractiveGenerator` assembled strictly from retrieved evidence blocks. A post-generation citation verifier extracts every IS pattern in synthesized prose and cross-checks canonical and edition keys against retrieved chunk IDs, surfacing any mismatch cleanly inside `unsupported_citations`.

Independently, `ComplianceChecker` and `TenderComplianceEngine` parse dimensional, electrical, mechanical, pressure, and IP ingress ratings into canonical SI units, classify quantitative constraints strictly as `PASS`, `FAIL`, `UNKNOWN`, or `NOT_APPLICABLE`, and apply a conjunctive weighted grade lattice (`0.7` mandatory coverage + `0.2` currency + `0.1` conflict absence):

> EQ: S<sub>c</sub> = 0.7 M + 0.2 C + 0.1 F   (|UNKNOWN| > 0 ⇒ Capped) || (2)

Crucially, `UNKNOWN` specifications never promote to `PASS` or `FULLY COMPLIANT`. Regulatory auditing evaluates 44 curated `QCOEntry` records partitioned explicitly across `VERIFIED` (`33`), `NOT_APPLICABLE` (`6`), `SUPERSEDED_OR_CHANGED` (`2`), `NOT_FOUND` (`2`), and `AMBIGUOUS` (`1`).

---

## IV. Experimental Setup & Dataset

Retrieval evaluation ran against the production corpus store (`st:BAAI/bge-base-en-v1.5` dense embedder, ChromaDB backend, BM25 and TF-IDF indices) without synthetic mocks or simplified fixture subsets. The benchmark suite contains 68 authored test queries: 56 positive procurement specifications balanced across difficulty strata (easy direct-product prompts, medium trade phrasing, hard implicit descriptions) and 12 unrelated out-of-scope queries testing negative domain rejection.

Two explicit methodological controls safeguard honest measurement:
1. **Covered Versus End-to-End Reporting:** Because the research store indexes 1,000 curated standards rather than the full historical BIS catalog (~22,025 records), 33 of 56 positive queries (`58.93%`) have ground-truth standards present inside the store while 23 target uncovered standards. Both *covered* metrics (isolating ranking effectiveness) and strict *end-to-end* totals (`37.5%` Hit@1, `48.2%` Hit@5, `0.4048` MRR@5) are reported explicitly.
2. **Relaxed Filter Ablation Pass:** Six-way ablation sweeps temporarily disable the default active-only filter (`check_supersession=True`) to stress-test whether fusion rankers themselves suppress stale superseded editions.

---

## V. Empirical Results & Ablation Study

On the live corpus benchmark (`33/56` covered answerable queries out of `68` total cases including 12 out-of-scope diagnostics), the shipped hybrid configuration recorded covered Hit@1 of `63.6%`, Hit@5 of `81.8%`, MRR@5 of `0.6869`, unfiltered superseded-first rate of `3.0%`, recommend-mode superseded exposure of `0.0%`, extractive invalid citation rate of `0.0%` (0 of 176 citations), and retrieval P50 latency of `2279.79 ms`. Table I compares all six retrieval configurations quantitatively across covered recall, mean reciprocal rank, exact-edition matching, hard-query performance, CPU latency, and superseded-first error rates.

**TABLE I**  
**Live Corpus 6-Way Retrieval Ablation Results (Covered Subset n = 33 / 56)**

| Config | Hit@1 | Hit@5 | MRR@5 | Exact | Hard@5 | P50 (ms) | Sup-1st |
|---|---|---|---|---|---|---|---|
| `tfidf_only` | 0.0000 | 0.0000 | 0.0000 | 0.0000 | 0.0000 | 1.21 | 0.0303 |
| `bm25_only` | 0.5758 | 0.7273 | 0.6389 | 0.7879 | 0.7500 | 120.21 | 0.0000 |
| `dense_only` | 0.5455 | 0.6667 | 0.5833 | 0.6667 | 0.2500 | 228.76 | 0.0000 |
| `bm25_dense` | 0.5758 | 0.7576 | 0.6323 | 0.7273 | 0.5000 | 363.64 | 0.0303 |
| `bm25_dense_rrf` | 0.6061 | 0.7273 | 0.6333 | 0.7273 | 0.2500 | 347.26 | 0.0000 |
| `bm25_dense_rrf_rerank` | 0.6364 | 0.8182 | 0.6869 | 0.7879 | 0.7500 | 2225.79 | 0.0000 |

![Fig. 4. Retrieval configuration performance comparison across Hit@1, Hit@5, and MRR@5 for six benchmark pipelines.](./figures/paper_research_fig4_ablation_metrics.png)

**Key Empirical Observations:**
1. *Lexical Versus Dense Complementarity (Fig. 4):* Pure `tfidf_only` over the legacy 197-entry summary index recorded `0.0000` Hit@5 despite `1.21 ms` latency, demonstrating why passage-level chunk indexing is mandatory. Chunked `bm25_only` scored `0.5758` Hit@1 and `0.7273` Hit@5 (`120.21 ms` P50), outperforming standalone `dense_only` (`0.5455` Hit@1, `0.6667` Hit@5 at `228.76 ms`) on alphanumeric code precision and hard queries (`0.7500` vs. `0.2500`).
2. *Scale-Invariant RRF and Cross-Encoder Gains:* Uncalibrated linear combination (`bm25_dense`) lifted Hit@5 to `0.7576` yet degraded MRR@5 to `0.6323` and introduced `0.0303` superseded-first violations. Scale-invariant RRF fusion (`bm25_dense_rrf`) restored `0.0000` superseded-first errors and lifted Hit@1 to `0.6061` (`347.26 ms` P50). Adding MiniLM cross-encoder reranking (`bm25_dense_rrf_rerank`) achieved peak effectiveness across every metric: `0.6364` Hit@1 (`+6.06` points over BM25), `0.8182` Hit@5 (`+9.09` points), `0.6869` MRR@5, `0.7879` exact-edition precision, and `0.0000` superseded-first violations in ablation.

![Fig. 5. Median retrieval latency comparison across six configurations in milliseconds on a logarithmic axis.](./figures/paper_research_fig5_latency.png)

![Fig. 6. Retrieval quality versus computational cost trade-off plotting P50 latency against covered Hit@5.](./figures/paper_research_fig6_tradeoff.png)

3. *Latency Trade-Off and Negative-Rejection Finding (Figs. 5 and 6):* Per-stage telemetry establishes that MiniLM cross-encoder pairwise scoring consumes `1,905.15 ms` (`83.6%`) of the `2,279.44 ms` stage median latency sum (`query_processing = 0.68 ms`, `fusion = 0.64 ms`, `sparse = 134.30 ms`, `dense = 236.74 ms`). Consequently, disabling reranking (`bm25_dense_rrf`) cuts median CPU response latency by `6.4x` (`347.26 ms`) while retaining `0.7273` Hit@5 along the Pareto frontier (Fig. 6). In generation mode, extractive invalid citations held at `0.0%` (`0/176`) and recommend-mode superseded exposure at `0.0%` (`0/33`). On negative out-of-scope diagnostics, raw RRF rank sums overlapped between borderline in-scope prompts (`min = 0.0177`) and off-topic queries (`max = 0.0388`), yielding `0/12` cutoff rejections and motivating supervised domain gating.

**TABLE II**  
**System Validation & Regression Summary**

| Layer | Tools | Scope Covered | Result |
|---|---|---|---|
| Backend Core | Pytest (offline) | Retrieval, RRF, schema, QCO, `UNKNOWN` cap, tender RAG, exports | 512/512 passed (3 live deselected) |
| Backend Cloud | Pytest (`live_llm`) | Groq `openai/gpt-oss-120b` synthesis & citation guard | 3/3 passed (0 failed) |
| Frontend UI | Vitest, `tsc`, Lint, Build | Formatters, `/recommend/pdf`, matrix badges, App Router | 58/58 passed; 0 TS/Lint errors |
| Live E2E Web | Chromium (`1440px`, `390px`) | 12 routes, `/docs` proxy, A11y, PDF upload, matrix | HTTP 200; 0 errors/overflow |

Beyond quantitative ablation, full-stack regression verification summarized in Table II confirms deterministic stability across all 515 backend tests (`512` offline + `3` live Groq LLM integration cases), `58` frontend unit and rendering specifications, clean TypeScript/ESLint/Next.js builds, and responsive browser checks without console or layout errors.

---

## VI. Discussion

Measured evidence underscores three design lessons for domain procurement AI. First, coupling exact code lookups and chunked BM25 with normalized 768-dimensional BGE embeddings under Reciprocal Rank Fusion eliminates distribution skew across disparate retrieval signals while retaining multi-part alphanumeric fidelity. Second, decoupling citation-checked prose synthesis from pure Python unit scaling and `UNKNOWN`-capped grading guarantees that missing laboratory tolerances or unconfirmed QCO tiers can never masquerade behind confident compliance badges. Third, profiling CPU cross-encoder dominance cleanly justifies exposing an interactive `reranker=off` fast path alongside full cross-attention reranking.

---

## VII. Limitations & Threats to Validity

1. **Curated Subset Scope:** Indexing 1,000 canonical Indian Standards (~4.5% of historical ~22,025 BIS publications) causes strictly end-to-end Hit@5 across all 56 benchmark queries to stand at `48.2%` whenever target standards lie outside the subset boundary.
2. **Static QCO Verification Table:** The 44-entry QCO store captures build-time verified Gazette records rather than a live government notification synchronization stream.
3. **Digital Text-Layer Prerequisite:** Document parsers intentionally return HTTP `422` on image-only scanned PDFs rather than risking silent OCR character misreads on critical IS numbers.
4. **Uncalibrated Out-of-Scope RRF Scores:** Rank-reciprocal score summation compresses negative query distances (`0/12` strict threshold rejections), representing an internal threat requiring explicit out-of-domain binary classification.

---

## VIII. Conclusion & Future Work

The **BIS AI Standards Engine** demonstrates a practical, offline-capable architecture for automated Indian procurement support. Combining multi-channel hybrid retrieval (`BM25 + TF-IDF + BGE + RRF + Cross-Encoder`), current-edition promotion, verified citation grounding, and `UNKNOWN`-capped deterministic unit evaluation delivers `81.8%` covered Hit@5 and `0.0%` extractive citation fabrication without requiring proprietary cloud services. Future engineering priorities span periodic corpus scaling across uncovered divisions, automated Ministry Gazette QCO ingestion, calibrated out-of-domain classifiers, and confidence-gated bilingual OCR pipelines.

---

## Acknowledgment

The authors sincerely thank their External Mentor, Miss Anushka Joshi, Internal Mentor, Prof. Deepak Singh Chouhan, and Project In-charge, Prof. Pawan Kumar Gupta, of the Department of Information Technology, Acropolis Institute of Technology and Research, Indore, for their constructive technical guidance, structured evaluations, and support throughout this Major Project.

---

## References

[1] Bureau of Indian Standards Act, 2016, Act No. 11 of 2016, Parliament of India, Gazette of India, Mar. 2016.
[2] G. V. Cormack, C. L. A. Clarke, and S. Büttcher, "Reciprocal rank fusion outperforms condorcet and individual rank learning methods," in *Proc. 32nd Int. ACM SIGIR Conf. Res. Develop. Inf. Retr. (SIGIR)*, Boston, MA, USA, 2009, pp. 758–759.
[3] Y. Gao, Y. Xiong, X. Gao, K. Jia, J. Pan, Y. Bi, Y. Dai, J. Sun, Q. Guo, M. Wang, and H. Wang, "Retrieval-augmented generation for large language models: A survey," *arXiv preprint arXiv:2312.10997*, 2023.
[4] Z. Ji, N. Lee, R. M. Frieske, T. Yu, D. Su, Y. Xu, E. Ishii, Y. J. Bang, A. Madotto, and P. Fung, "Survey of hallucination in natural language generation," *ACM Comput. Surv.*, vol. 55, no. 12, Art. no. 248, 2023.
[5] V. Karpukhin, B. Oğuz, S. Min, P. Lewis, L. Wu, S. Edunov, D. Chen, and W.-T. Yih, "Dense passage retrieval for open-domain question answering," in *Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP)*, 2020, pp. 6769–6781.
[6] P. Lewis, E. Perez, A. Piktus, F. Petroni, V. Karpukhin, N. Goyal, H. Küttler, M. Lewis, W.-T. Yih, T. Rocktäschel, S. Riedel, and D. Kiela, "Retrieval-augmented generation for knowledge-intensive NLP tasks," in *Adv. Neural Inf. Process. Syst. (NeurIPS)*, vol. 33, 2020, pp. 9459–9474.
[7] R. Nogueira and K. Cho, "Passage re-ranking with BERT," *arXiv preprint arXiv:1901.04085*, 2019.
[8] S. Robertson and H. Zaragoza, "The probabilistic relevance framework: BM25 and beyond," *Found. Trends Inf. Retr.*, vol. 3, no. 4, pp. 333–389, 2009.
[9] G. Salton and C. Buckley, "Term-weighting approaches in automatic text retrieval," *Inf. Process. Manage.*, vol. 24, no. 5, pp. 513–523, 1988.
[10] S. Xiao, Z. Liu, P. Zhang, N. Muennighoff, D. Lian, and J.-Y. Nie, "C-Pack: Packaged resources to advance general Chinese embedding," in *Proc. 47th Int. ACM SIGIR Conf. Res. Develop. Inf. Retr. (SIGIR)*, 2024 (arXiv:2309.07597).
[11] J. Zhang and N. M. El-Gohary, "Semantic NLP-based information extraction from construction regulatory documents for automated compliance checking," *J. Comput. Civ. Eng.*, vol. 30, no. 2, Art. no. 04015014, Mar. 2016, doi: 10.1061/(ASCE)CP.1943-5487.0000346.
