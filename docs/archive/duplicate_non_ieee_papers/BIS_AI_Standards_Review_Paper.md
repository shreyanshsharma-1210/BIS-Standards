# A Comprehensive Review of Hybrid Information Retrieval, Citation-Grounded RAG, and Automated Compliance Checking for Indian Procurement Standards

**Authors:** Shreyansh Sharma | Somil Jain | Mo. Furqan Qureshi | Siddharth Joshi | Prof. Deepak Singh Chouhan (Professor and Internal Mentor)  
**Department:** Department of Information Technology  
**Institution:** Acropolis Institute of Technology and Research, Indore, Madhya Pradesh, India  
**Emails:** shreyanshsharma231224@acropolis.in | somiljain231200@acropolis.in | furqanqureshi231005@acropolis.in | siddharthjoshi230325@acropolis.in | deepaksinghchouhan@acropolis.in  

---

## Abstract

Public and industrial procurement in India relies on identifying exact Indian Standards (IS) published by the Bureau of Indian Standards (BIS), tracking edition supersession chains, and auditing mandatory Quality Control Orders (QCOs). Conventional keyword catalogs fail to resolve natural-language tender requirements when procurement specifications use trade terms or implicit engineering criteria, whereas unconstrained Large Language Models (LLMs) frequently hallucinate plausible-sounding standard designations or misinterpret numeric engineering tolerances. This review paper presents a structured survey of four foundational research pillars underpinning automated standards intelligence: (1) classical lexical and modern hybrid information retrieval methods including TF-IDF, Okapi BM25, dense bi-encoder representations, Reciprocal Rank Fusion (RRF), and cross-encoder reranking; (2) Retrieval-Augmented Generation (RAG) and post-generation citation verification strategies designed to constrain generative hallucination; (3) Semantic Natural Language Processing and deterministic rule engines for Automated Compliance Checking (ACC) over regulatory clauses; and (4) procurement-domain requirements under the Bureau of Indian Standards Act, 2016. We synthesize a comparative taxonomy of eleven seminal peer-reviewed and statutory references, examine conceptual retrieval, grounding, and regulatory compliance workflows, analyze trade-offs across recall, faithfulness, unit-normalization rigor, and offline resilience, and delineate open research gaps motivating hybrid neuro-symbolic compliance platforms.

**Index Terms—** Automated Compliance Checking, Bureau of Indian Standards, Citation Grounding, Dense Passage Retrieval, Hybrid Information Retrieval, Okapi BM25, Quality Control Orders, Reciprocal Rank Fusion, Retrieval-Augmented Generation.

---

## I. Introduction

Procurement engineering in civil infrastructure, electrical distribution, metallurgy, water supply, and medical devices requires mapping functional product requirements onto authoritative technical standards. Under *The Bureau of Indian Standards Act, 2016* (Act No. 11 of 2016) [1], BIS serves as the national standards body of India, publishing specifications spanning materials, testing methods, safety codes, and compulsory Quality Control Orders (QCOs) notified by administrative ministries. In practical tendering workflows, tender issuers and vendor qualification teams encounter three persistent technical bottlenecks:

1. **Terminological Vocabulary Mismatch:** Procurement tenders commonly describe materials using field terminology (for example, *"TMT reinforcement bars"*, *"1100 V armoured PVC power cable"*, or *"ordinary cement Grade 43"*) rather than exact archival standard titles, rendering exact substring matching brittle.
2. **Edition Lifecycle & Supersession Risk:** Recommending or procuring against a withdrawn Indian Standard (for example citing `IS 456:1978` instead of `IS 456:2000`, or `IS 8112:1989` instead of revised editions) introduces direct legal and safety noncompliance.
3. **Deterministic Tolerance Verification:** Tender documents mix qualitative text clauses with dimensional and physical inequalities (e.g., voltage ratings, compressive strength in MPa, mm/sq mm tolerances, or ohms/km conductor resistance) that generative language models cannot evaluate reliably through next-token probability alone.

Recent progress in hybrid neural search [2], [5], [10], citation-grounded Retrieval-Augmented Generation (RAG) [3], [6], [7], and NLP-driven regulatory compliance extraction [11] provides promising building blocks. However, single-paradigm pipelines rarely satisfy procurement audit requirements in isolation. Pure dense retrieval can confuse closely numbered alphanumeric codes (`IS 694` vs. `IS 1554`), whereas unconstrained LLM synthesis introduces citation fabrication risks surveyed extensively by Ji et al. [4].

The objective of this survey is to examine existing methodologies across retrieval fusion, grounded RAG, and deterministic compliance auditing, evaluate their strengths and failure modes in high-stakes regulatory environments, and articulate architectural principles for transparent procurement decision-support systems.

---

## II. Background on Standards Retrieval & Compliance Workflows

Unlike open-domain web QA, Indian Standards retrieval involves mixed granularity: users either issue exact standard identifiers (`IS 269:2015`), multi-part qualifiers (`IS 10322 Part 5 Sec 3`), or natural-language requirement prose referencing parameters across multiple technical divisions. Furthermore, compliance determination splits into two distinct verification axes:

- **Engineering Specification Compliance:** Extracting quantitative property-value pairs (`parameter`, `operator`, `value`, `unit`) from tender clauses or supplier brochures, normalizing physical units, and checking against authoritative clause limits. Crucially, missing or unverified clause thresholds must remain tagged as `UNKNOWN` rather than defaulting optimistically to `PASS`.
- **Regulatory QCO Compliance:** Checking whether a given standard designation carries an active Gazette Quality Control Order requiring mandatory ISI mark certification, keeping verified orders distinct from voluntary or unconfirmed rules.

This dual requirement creates an inherent tension between **semantic recall** (retrieving the right family of standards even when keywords differ) and **deterministic auditability** (never approving a requirement without traceable clause and unit verification).

---

## III. Comparative Literature Survey

### A. Classical Sparse & Vector-Space Retrieval

Foundational information retrieval relies on statistical term overlap. Salton and Buckley [9] formalized the classic Term Frequency–Inverse Document Frequency (TF-IDF) weighting framework along three dimensions—term frequency, collection frequency (IDF), and length normalization—establishing reproducible single-term baselines in the SMART retrieval system. Building upon the probabilistic relevance framework, Robertson and Zaragoza [8] synthesized Okapi BM25 and multi-field BM25F, introducing term-frequency saturation and document-length scaling parameters (`k1`, `b`). While TF-IDF and BM25 excel at exact technical token matching (such as IS numbers, polymer abbreviations `XLPE`, or chemical symbols), they fail completely when queries and clauses share no surface tokens.

![Fig. 1. Conceptual progression of information retrieval approaches from surface lexical matching to neural reranking.](./figures/paper_review_fig1_ir_evolution.png)

### B. Dense Semantic Representations & Neural Reranking

To bridge vocabulary mismatch, Karpukhin et al. [5] introduced Dense Passage Retrieval (DPR), demonstrating that dual-encoder BERT architectures trained with in-batch contrastive negatives significantly outperform BM25 alone on open-domain question answering. Extending representation quality across multi-task benchmarks, Xiao et al. [10] developed the BAAI General Embedding (BGE / C-Pack) family (`BAAI/bge-base-en-v1.5`, 768 dimensions), strengthening semantic clustering via retro-masked pre-training and contrastive hard-negative mining.

Despite superior semantic recall, bi-encoder embeddings compress entire passages into single vectors, limiting fine-grained token alignment between numeric specifications and standard sub-parts. Nogueira and Cho [7] addressed this limitation via cross-encoder neural passage reranking (`ms-marco` BERT cross-encoders), computing full cross-attention between query tokens and top-K retrieved passages before final selection.

### C. Hybrid Fusion Frameworks

Because lexical search excels on alphanumeric designations while dense vectors capture functional semantics, combining heterogeneous retrievers improves robustness (Fig. 1). Cormack, Clarke, and Büttcher [2] proved that Reciprocal Rank Fusion (RRF)—computing ∑<sub>r</sub> 1 / (k + rank<sub>r</sub>(d)) (typically with `k = 60`) without requiring score calibration across incompatible distributions—consistently outperforms individual ranking engines and Condorcet voting across TREC collections. Hybrid RRF pipelines have subsequently emerged as an engineering baseline for domain search engines where sparse precision and dense recall are jointly mandatory. Table I summarizes conceptual mechanisms and boundaries across these retrieval families.

**TABLE I**  
**Taxonomy of Retrieval Paradigms for Technical Standards**

| Approach | Mechanism | Key Advantage | Core Limitation |
|---|---|---|---|
| TF-IDF [9] | Normalized term–IDF weighting | Fast exact keyword baseline | Fails under synonymy or paraphrasing |
| BM25 [8] | Saturated probabilistic TF weighting | Preserves alphanumeric IS codes | Zero out-of-vocabulary semantic recall |
| Dense [5], [10] | Bi-encoder cosine vector matching | Captures functional trade intent | Blurs adjacent sub-part code digits |
| Hybrid + RRF [2] | Parallel sparse/dense rank fusion | Scale-invariant robustness | Lacks absolute relevance calibration |
| Cross-Encoder [7] | Joint query–passage self-attention | High top-K alignment precision | Elevated CPU inference latency |

### D. Retrieval-Augmented Generation (RAG) & Hallucination Control

Lewis et al. [6] formulated Retrieval-Augmented Generation (RAG), coupling pre-trained parametric sequence-to-sequence models with non-parametric dense document memory to ground knowledge-intensive tasks. However, Ji et al. [4] documented pervasive intrinsic and extrinsic hallucination failure modes across neural generation systems, showing that fluent synthesis alone offers no guarantee of source faithfulness. Surveying rapid evolution across Naive, Advanced, and Modular RAG architectures, Gao et al. [3] emphasized pre-retrieval query routing, iterative post-retrieval filtering, hybrid indexing, and explicit provenance verification to prevent ungrounded claims in technical domains (Fig. 2).

![Fig. 2. Conceptual citation-grounded RAG architecture separating synthesis from programmatic citation verification.](./figures/paper_review_fig2_grounded_rag.png)

### E. Automated Regulatory & Procurement Compliance Checking

In the construction and engineering regulatory domain, Zhang and El-Gohary [11] proposed semantic NLP information extraction combining Phrase Structure Grammar (PSG) rules, conflict resolution logic, and domain ontologies to convert unstructured building codes (*2009 IBC*) into logic-ready regulatory constraints, achieving precision of `0.969` and recall of `0.944` on quantitative requirement extraction. Their findings established a core principle for procurement AI (Fig. 3): free-form text classification cannot substitute for explicit unit normalization, quantitative operator evaluation, and rule-based conflict resolution when validating technical codes.

![Fig. 3. Conceptual automated procurement compliance framework isolating quantitative evaluation from QCO audit states.](./figures/paper_review_fig3_compliance_framework.png)

---

## IV. Comparative Analysis of Prior Methodologies

Table II synthesizes key peer-reviewed methodologies and statutory context across retrieval paradigms, grounding mechanisms, deterministic rigor, and applicability to Indian procurement standards.

**TABLE II**  
**Comparative Summary of Surveyed Literature and Standards Compliance Approaches**

| Ref. | Authors / Source (Year) | Primary Technique | Key Strengths | Limitations for Procurement Standards |
|---|---|---|---|---|
| [9] | Salton & Buckley (1988) | TF-IDF & SMART weighting | Fast, deterministic lexical baseline; low compute footprint | Fails on synonymy, trade names, and multi-parameter semantic intent |
| [8] | Robertson & Zaragoza (2009) | Okapi BM25 & BM25F | Strong exact-token matching (IS codes, technical terms) with length scaling | Zero semantic generalization beyond lexical overlap |
| [2] | Cormack et al. (2009) | Reciprocal Rank Fusion (RRF) | Scale-invariant fusion of lexical and semantic rankers | Depends on constituent ranker diversity; no edition-currency logic |
| [11] | Zhang & El-Gohary (2016) | Semantic NLP + PSG + Ontology Rules | High precision (`0.969`) & recall (`0.944`) extracting quantitative code rules | Rule authoring tied closely to specific domain schemas; lacks neural retrieval |
| [1] | Government of India (2016) | Bureau of Indian Standards Act, 2016 | Legal framework governing IS formulation and mandatory QCO conformity | Authoritative statutory text; provides no automated retrieval engine |
| [7] | Nogueira & Cho (2019) | BERT Cross-Encoder Reranking | Joint query–passage attention significantly improves top-K precision | Higher inference latency on CPU if run across large unpruned candidate sets |
| [5] | Karpukhin et al. (2020) | Dense Passage Retrieval (DPR) | Overcomes vocabulary mismatch via dense bi-encoder embeddings | Can confuse visually similar numeric identifiers (e.g., IS editions) |
| [6] | Lewis et al. (2020) | End-to-End RAG | Fluent synthesis grounded dynamically on external vector indices | Vulnerable to unverified citations without post-generation audit |
| [4] | Ji et al. (2023) | Hallucination Taxonomy & Survey | Systematizes intrinsic/extrinsic factual fabrication risks in NLG | Survey contribution; highlights necessity of extractive/citation fallbacks |
| [3] | Gao et al. (2023) | Modular RAG Survey | Unifies query routing, hybrid retrieval, reranking, and context compression | Focuses on text QA rather than deterministic numeric unit compliance |
| [10] | Xiao et al. (2024) | BGE / C-Pack Embeddings | High-accuracy general dense representation with contrastive pre-training | Bi-encoder alone cannot enforce supersession policy or numeric tolerances |

---

## V. Open Research Gaps & Design Implications

Synthesizing prior literature against public procurement requirements in India exposes five unresolved gaps:

1. **Supersession-Blind Retrieval Rankings:** Standard RRF and cosine similarity reward older revisions when tender or archival OCR text contains higher term repetition (`IS 456:1978` vs. `IS 456:2000`), creating regulatory risk unless explicit edition-currency awareness is enforced.
2. **Alphanumeric Code Confusion in Dense Retrieval:** Dense embeddings cluster standards within identical engineering families (such as PVC cables `IS 694` vs. heavy-duty PVC cables `IS 1554`), requiring exact designation parsing fused with lexical and cross-encoder signals.
3. **Lack of Epistemic Separation (`UNKNOWN` vs. `PASS`):** Prior AI checklists frequently collapse absent clause values into optimistic passes. Safe procurement decision support requires explicit evaluation (`PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE`) where `UNKNOWN` caps compliance scores.
4. **Conflating Generative Fluency with Legal QCO Audits:** Coupling LLM answers directly with unverified QCO claims leads to regulatory misreporting; QCO evidence must remain strictly table-driven and explicitly typed by audit verification state.
5. **Dependence on Cloud LLM Availability:** Public-sector environments often operate air-gapped or under tight API quotas, necessitating seamless fallback to deterministic extractive citation assembly without loss of compliance audit capability.

---

## VI. Conclusion

Hybrid information retrieval combining sparse exact-token matching (BM25/TF-IDF), dense semantic embeddings (BGE), Reciprocal Rank Fusion, and cross-encoder reranking substantially mitigates the vocabulary mismatch inherent in Indian procurement inquiries. Nevertheless, high-stakes compliance engineering cannot be solved by neural text generation alone. Surveyed literature confirms that combining citation-verified modular RAG with deterministic NLP clause parsing, explicit unit normalization, edition-currency enforcement, and state-typed QCO audit databases provides the safest trajectory for transforming unstructured standards corpora into auditable procurement tools.

---

## Acknowledgment

The authors wish to thank their External Mentor, Miss Anushka Joshi, Internal Mentor, Prof. Deepak Singh Chouhan, and Project In-charge, Prof. Pawan Kumar Gupta, of the Department of Information Technology, Acropolis Institute of Technology and Research, Indore, for their scholarly feedback and continuous encouragement during this survey.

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
