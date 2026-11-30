# AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications

**Degree:** Bachelor of Technology in Information Technology (Session 2026–2027)  
**Institute:** Acropolis Institute of Technology and Research, Indore (M.P.) — Affiliated to RGPV, Bhopal  
**Students:** Mo. Furqan Qureshi (0827IT231086), Shreyansh Sharma (0827IT231130), Siddharth Joshi (0827IT231132), Somil Jain (0827IT231135)  
**Guidance:** External Mentor: Miss Anushka Joshi | Internal Mentor: Prof. Deepak Singh Chouhan | Project In-charge: Prof. Pawan Kumar Gupta

> **Academic Scope Notice:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.

Formatted editable Microsoft Word deliverable: [`BTech_Major_Project_Report.docx`](./BTech_Major_Project_Report.docx).

---

## CHAPTER 1 — INTRODUCTION & BACKGROUND

**Academic Scope Notice:** Academic project prototype. Not an official BIS or Government of India portal. Refer to official BIS publications and Gazette notifications for authoritative information.


### 1.1 Problem Context

Standardization serves as the quantitative backbone of industrial manufacturing, civil infrastructure construction, electrical power distribution, and public procurement auditing in India. Under The Bureau of Indian Standards Act, 2016 (Act No. 11 of 2016) [1], the Bureau of Indian Standards (BIS) acts as India's statutory national standards body, formulating, revising, and withdrawing Indian Standards (IS) specifications, test method codes, product classification handbooks, and safety practices across specialized technical division councils. Government departments, public-sector undertakings (PSUs), municipal engineering wings, and private original equipment manufacturers (OEMs) rely directly on accurate IS citations when drafting Request for Proposal (RFP) schedules, evaluating technical bids, and clearing consignments under compulsory certification schemes.

In addition to voluntary consensus standards, ministries of the Government of India—most prominently the Department for Promotion of Industry and Internal Trade (DPIIT), the Ministry of Steel, the Ministry of Electronics and Information Technology (MeitY), and the Ministry of Consumer Affairs—notify statutory Quality Control Orders (QCOs) in the Official Gazette under the BIS Act, 2016 [1]. Once a QCO takes effect for a product category, domestic manufacturing, import, storage, and sale become legally contingent on holding an active BIS conformity assessment licence (ISI Standard Mark or Compulsory Registration Scheme mark) conforming to the designated IS revision. Misidentifying an applicable IS edition or overlooking a mandatory QCO notification in procurement specifications creates immediate exposure to bid rejection, contractual dispute, regulatory non-compliance, and physical infrastructure failure.

Despite the statutory centrality of these documents, technical buyers and QA engineers typically work across fragmented, multi-kilobyte PDF tender schedules, legacy bill-of-quantities (BoQ) templates, and heterogeneous product brochures. Specifications routinely mix trade terminology (for instance, '1100 V armored PVC insulated heavy-duty cable' or 'OPC 43 grade cement for coastal piling'), abbreviated multi-part qualifiers (such as IS 10322 Part 5 Section 3 for road lighting luminaires), and physical tolerance clauses expressed in incompatible units (kV versus V, MPa versus bar, or meters versus millimeters). Identifying every applicable standard and validating parameter thresholds manually across dispersed catalogs requires substantial specialist domain familiarity and remains prone to oversight.


### 1.2 Motivation and Need

Existing keyword-indexed standards portals break down along three well-documented operational fault lines when applied to real procurement documents. First, terminological vocabulary mismatch occurs whenever a tender buyer specifies functional performance attributes—such as rated impulse withstand voltage, ingress protection rating (IP66), or sulphate-resisting chemical composition—whose surface phrasing diverges from archival IS titles. Pure exact-string or legacy boolean keyword search returns zero hits unless the searcher already knows the numerical IS designation or exact title phrasing.

Second, version lifecycle and edition supersession errors remain widespread in legacy templates copied across multi-year public tenders. A procurement document referencing IS 456:1978 (withdrawn third revision of the Plain and Reinforced Concrete Code of Practice) instead of its governing revision IS 456:2000, or citing older editions of Ordinary Portland Cement and structural steel standards, introduces legal invalidity even when the numerical base code appears correct. Search tools that rank purely by archival word frequency frequently surface withdrawn documents ahead of current revisions simply because legacy OCR text contains higher keyword repetition.

Third, general-purpose conversational Large Language Models (LLMs) exhibit two critical failure modes in regulatory decision support: extrinsic citation hallucination (inventing plausible-looking IS numbers or non-existent publication years [4]) and epistemic over-claiming (pronouncing a product compliant in fluent prose when key clause parameters remain absent or unverified). An automated decision-support tool for Indian procurement must therefore couple high-recall semantic discovery with strict lexical IS code precision, program-level citation auditing, deterministic unit-normalized verification, and transparent QCO state reporting—while remaining functional on local infrastructure without mandatory internet cloud dependencies.


### 1.3 Literature Review Summary

Scholarly foundations for the BIS AI Standards Engine span four converging research disciplines: classical sparse retrieval, neural dense representations and rank fusion, Retrieval-Augmented Generation (RAG) with hallucination controls, and automated regulatory compliance checking (ACC). In classical information retrieval, Salton and Buckley [9] formalized Term Frequency–Inverse Document Frequency (TF-IDF) vector-space weighting and document-length normalization, while Robertson and Zaragoza [8] synthesized Okapi BM25 and multi-field BM25F, introducing non-linear term-frequency saturation (k1) and proportional length normalization (b) that remain highly competitive for exact alphanumeric identifiers such as 'IS 694:2010' or 'IP66'.

To resolve vocabulary mismatch where keywords do not overlap, Karpukhin et al. [5] demonstrated through Dense Passage Retrieval (DPR) that dual-encoder BERT representations trained with in-batch contrastive negatives capture functional similarity substantially better than BM25 on natural-language questions. Building on general embedding scaling and retro-masked contrastive pre-training, Xiao et al. [10] introduced the BAAI General Embedding (BGE) family (including the 768-dimensional BAAI/bge-base-en-v1.5 model used in this project), delivering high semantic clustering density for compact engineering passages. Because dual-encoders project queries and passages independently into fixed-length vectors and can blur fine-grained alphanumeric distinctions, Nogueira and Cho [7] showed that BERT-based cross-encoders computing joint token-level self-attention across query-candidate pairs yield major precision gains in second-stage reranking.

Combining sparse and dense retrieval requires fusing scores distributed on incompatible numerical scales. Cormack, Clarke, and Büttcher [2] proved that Reciprocal Rank Fusion (RRF)—aggregating reciprocals of per-retriever ranks with a smoothing constant k=60—consistently outperforms individual engines and Condorcet voting without hyperparameter score calibration. Beyond ranking, Lewis et al. [6] formulated Retrieval-Augmented Generation (RAG) to condition neural text generation on non-parametric dense corpora, while Gao et al. [3] surveyed modular RAG pipelines incorporating pre-retrieval routing, hybrid indexing, and post-retrieval provenance auditing. Crucially, Ji et al. [4] cataloged intrinsic and extrinsic NLG hallucinations, establishing why generated citations must undergo programmatic audit. Finally, Zhang and El-Gohary [11] demonstrated in construction code automation (achieving 0.969 precision and 0.944 recall over the 2009 International Building Code) that extracting physical constraints via structured NLP patterns, ontology normalization, and deterministic rule conflict resolution ensures regulatory rigor unattainable via black-box text generation alone.


### 1.4 Problem Statement

Design, implement, and empirically validate an auditable, offline-capable decision-support system for Indian procurement workflows that accurately identifies governing Indian Standards from natural-language product queries, multi-part IS designations, uploaded product specification PDFs, and multi-clause tender documents (PDF, DOCX, TXT). The system must prioritize current standards over withdrawn revisions, validate every synthesized IS citation against retrieved textual evidence without fabrication, decouple stochastic retrieval from deterministic SI-unit quantitative tolerance evaluation (strictly distinguishing PASS, FAIL, UNKNOWN, and NOT_APPLICABLE so that UNKNOWN requirements never masquerade as PASS), surface verified Quality Control Order (QCO) audit states separately from unconfirmed entries, and expose every analytical workflow and export format through an accessible institutional web interface.


### 1.5 Proposed Solution

The BIS AI Standards Engine adopts a dual-track neuro-symbolic architecture separating semantic discovery from deterministic verification. On the retrieval track, user inquiries and extracted specification prose are normalized by a dedicated QueryProcessor into classified intents (exact code lookup, supersession verification, compliance check, or topic search) and routed across four parallel search channels: exact key lookup, Okapi BM25 over 24,353 active text chunks and 1,000 standard summaries, TF-IDF vector cosine matching, and ChromaDB cosine dense retrieval using 768-dimensional BAAI/bge-base-en-v1.5 vectors. Ranked candidate sets merge via scale-invariant Reciprocal Rank Fusion (RRF, k=60), undergo optional second-stage MiniLM cross-encoder reranking (cross-encoder/ms-marco-MiniLM-L-6-v2), and pass an edition-safety post-processor enforcing current-edition-first ordering and explicit supersession warnings.

On the synthesis and compliance track, recommendation advisory defaults safely to a deterministic ExtractiveGenerator assembled strictly from retrieved standard passages whenever external LLM API keys are unavailable, while supporting optional OpenAI-compatible/Groq synthesis guarded by regex-based post-generation citation checking (unsupported_citations). Crucially, numerical compliance checking and tender schedule auditing never rely on probabilistic LLM guesses: dedicated deterministic engines extract physical units (power, voltage, current, dimensions, mass, force, pressure, temperature, IP ratings), convert values into canonical SI bases, evaluate domain applicability to prevent cross-sector false negatives, cap compliance grades strictly whenever UNKNOWN specifications persist, and join results with a state-typed 44-entry QCO audit database rendered across a responsive Next.js portal and structured DOCX, PDF, HTML, and CSV exports.


### 1.6 Measurable Objectives

Four measurable engineering objectives anchor implementation and validation across this Major Project:

- **O1 — Canonical Corpus Integrity & Hygiene:** Assemble and serve a cleanly deduplicated catalog of 1,000 canonical Indian Standards (820 current editions and 180 superseded editions across 16 normalized engineering divisions) alongside 24,353 active passage chunks (>= 40 characters) and 24,371 dense vector representations, stripping HTML boilerplate noise and reconciling multi-source metadata entries consistently.
- **O2 — High-Precision Hybrid Retrieval & Supersession Safety:** Fuse sparse BM25/TF-IDF matching with dense BGE embeddings and cross-encoder reranking to achieve high Top-5 recall and Top-1 exact-edition precision on procurement terminology while ensuring 0.0% superseded standard exposure in recommendation mode.
- **O3 — Citation Grounding & Deterministic Compliance Separation:** Guarantee 0.0% ungrounded citations in offline extractive advisory mode, flag any out-of-context LLM citations explicitly, implement SI-unit quantitative normalization with conjunctive UNKNOWN grade capping, and resolve QCO status via six explicit evidence classifications.
- **O4 — Accessible Public-Sector Web Portal & Exportability:** Deliver an institutional Next.js web application inspired by Indian public-sector digital guidelines (skip-to-main navigation, A-/A/A+ scaling, high-contrast mode, WCAG focus states, desktop 1440px and mobile 390px responsiveness) supporting text search, Product PDF uploads, tender file matrix evaluation, catalog browsing, analytics dashboards, and downloadable Word/PDF/HTML/CSV reports.

### 1.7 Major Project Contributions

Building from foundational data acquisition pipelines, this B.Tech. Major Project delivers a complete end-to-end engineering transformation. Key technical contributions include canonical front-end and API reconciliation uniting raw knowledge-base rows with curated standard records while cleaning legacy HTML tags; integrating direct Product Specification PDF analysis (/api/v1/recommend/pdf) and multi-clause tender ingestion with hybrid RAG candidate discovery for tenders lacking explicit IS designations; and implementing strict conjunctive UNKNOWN grade capping across both product and tender compliance engines.

Beyond algorithmic pipelines, the project contributes modular UML and Data Flow architectural modeling tailored directly to live domain classes, a comprehensive institutional frontend redesign built around public-sector usability principles with explicit academic prototype disclaimers, server-side ReportLab PDF and OpenXML DOCX audit report builders embedding grounding warnings and evidence matrices, and a live 6-way ablation benchmark paired with 515 backend and 58 frontend automated regression tests.


### 1.8 Scope & Limitations

To maintain engineering rigor and academic honesty, system boundaries are stated explicitly throughout both software interfaces and documentation. First, the indexed dataset represents a curated 1,000-standard research subset (plus 44 audited QCO entries bundled statically) rather than the complete ~22,025-document historical BIS publication universe or a live Ministry Gazette polling service. Consequently, evaluation separates covered queries from out-of-subset queries so metrics remain transparent. Second, document extraction assumes uploaded PDFs and DOCX tenders possess a machine-readable digital text layer; image-only scanned documents are rejected deterministically with HTTP 422 rather than silently substituting unverified Optical Character Recognition (OCR) noise.

Third, the BIS AI Standards Engine is framed strictly as an academic procurement decision-support prototype and never as a legal compliance authority or replacement for official Bureau of Indian Standards publications or BIS certification audits. External LLM phrasing (e.g., via Groq API) remains strictly optional, with every installation defaulting smoothly to citation-anchored extractive assembly.


### 1.9 Report Organization

The remainder of this report is organized systematically across seven subsequent chapters. Chapter 2 captures stakeholder needs, functional and non-functional specifications, technology comparisons, feasibility studies, risk mitigations, and engineering project phases. Chapter 3 details system architecture alongside comprehensive explanations of the five mandatory UML and Data Flow diagrams, REST API design, persistence layout, and security safeguards. Chapter 4 presents the mathematical models, hybrid ranking fusion algorithms, citation verification rules, unit normalization logic, and QCO classification methodology.

Chapter 5 documents module-by-module backend and frontend implementation, document ingestion workflows, automated testing layers, and boundary error handling. Chapter 6 examines live 6-way ablation results, latency trade-offs, diagnostic negative rejection limits, and portal verification outcomes using empirical tables and analytical charts. Chapter 7 describes environment configuration, deployment procedures, hardware sizing, and repository organization, while Chapter 8 summarizes project contributions, current boundaries, and future research directions, followed by alphabetical IEEE references and supporting academic appendices.


---

## CHAPTER 2 — REQUIREMENTS & PLANNING


### 2.1 Stakeholders

Procurement standardization workflows involve distinct operational personas whose tooling requirements range from rapid natural-language discovery to strict compliance traceability. Understanding each group prevents UI clutter while guaranteeing that critical regulatory warnings remain unmistakable across every workflow. Table I classifies the four core stakeholder groups served by the BIS AI Standards Engine.


**TABLE I — Stakeholder Groups and Portal Capabilities**

| Stakeholder Role | Primary Operational Goals | Key Verification & Audit Needs |
|---|---|---|
| Procurement Officer / Tender Writer | Translate functional product descriptions or draft Request for Proposal (RFP) documents into applicable Indian Standards and formatted audit summaries. | High Top-5 recall on trade terminology, zero hidden superseded editions, one-click Word/PDF export matrices. |
| Quality Assurance / Standards Engineer | Verify physical product specifications (voltage, pressure, dimensions, IP rating) against governing standard tolerances and audit QCO necessity. | SI-unit quantitative traceability, strict separation of PASS/FAIL/UNKNOWN/NOT_APPLICABLE, explicit QCO evidence states. |
| Bidder / Compliance Analyst | Inspect multi-clause tender schedules, extract technical obligations, check for explicit IS code mismatches, and identify unverified parameters before submission. | Clause-by-clause tender extraction matrix, transparent candidate standard recommendations, clear UNKNOWN action items. |
| System Maintainer / Evaluator | Verify corpus provenance, monitor dense index integrity and FastAPI latency, and execute repeatable ablation and regression test suites. | CLI doctor diagnostics, /api/v1/health component status, reproducible offline testing without mandatory cloud tokens. |


### 2.2 Functional Requirements

System capabilities are decomposed into eight core functional requirements (FR-1 through FR-8) spanning retrieval, generative grounding, PDF ingestion, product checking, tender matrix evaluation, catalog management, session persistence, and multi-format export, paired with six non-functional mandates (NFR-1 through NFR-6) summarized in Table II. Each identifier traces directly to API endpoints and automated regression test specifications.


**TABLE II — Functional and Non-Functional Requirements Summary**

| Category | ID | Requirement Specification & Acceptance Behavior |
|---|---|---|
| Functional | FR-1 | Hybrid Retrieval: Fuse BM25Okapi, TF-IDF, exact IS regex lookup, and BGE dense vectors via RRF (k=60) with optional MiniLM cross-encoder toggle (reranker=auto\|off) across 1,000 canonical standards. |
| Functional | FR-2 | Edition Lifecycle Safety: Promote current editions ahead of withdrawn standards in recommendation mode and attach explicit superseded_by replacement notices. |
| Functional | FR-3 | Citation-Verified RAG Advisory: Synthesize structured recommendations from text queries (/recommend) and uploaded Product Specification PDFs (/recommend/pdf), verifying every mentioned IS token against retrieved chunk IDs. |
| Functional | FR-4 | Extractive Fallback Operation: Automatically assemble structured passage-anchored advisories (mode='extractive') when cloud LLM credentials are absent or unreachable. |
| Functional | FR-5 | Deterministic Product Compliance Engine: Parse physical units from product specifications, normalize to SI base units, evaluate IP digits, cap grades whenever UNKNOWN parameters exist, and distinguish 6 QCO evidence states. |
| Functional | FR-6 | Tender Document Ingestion & Matrix Analysis: Accept PDF, DOCX, TXT files (<= 10 MB, selectable text layer required) or raw text, segment technical clauses, audit explicit IS codes, and surface hybrid RAG candidates. |
| Functional | FR-7 | Deduplicated Standards Catalog & Dashboard: Serve canonicalized 1,000-standard catalog (820 current / 180 superseded), cleaned 16 division facets, pagination, CSV export, and real-time division/decade analytics. |
| Functional | FR-8 | Multi-Format Evidence Reporting: Generate OpenXML Word (.docx), ReportLab PDF (.pdf), printable HTML Gap Reports, and maintain browser Session Archive history strictly over real executed runs. |
| Non-Functional | NFR-1 | Offline Resilience: Complete search, catalog browsing, compliance checking, and extractive QA must operate fully offline once model weights reside in local cache. |
| Non-Functional | NFR-2 | Responsiveness & Bounded Latency: Deliver median search turnaround under 400 ms in lexical-plus-dense mode (reranker=off) and <= 2.5 s median CPU latency with cross-encoder reranking active. |
| Non-Functional | NFR-3 | Credential & Data Hygiene: Load environment keys exclusively via version-control-excluded configuration without exposing backend secrets in frontend bundles or logs. |
| Non-Functional | NFR-4 | Public-Sector Accessibility & UI Clarity: Provide skip-to-main navigation, A-/A/A+ text scaling, high-contrast theme, WCAG focus indicators, reduced-motion support, and zero horizontal overflow across 1440px and 390px viewports. |
| Non-Functional | NFR-5 | Input Sanitization & Abuse Guardrails: Enforce extension/MIME verification, 10 MB upload caps (HTTP 413), blank/scanned PDF rejection (HTTP 422), HTML escaping, and sliding-window API rate limits (HTTP 429). |
| Non-Functional | NFR-6 | Non-Affiliation Transparency: Display persistent academic prototype notices across top utility strips, footers, help pages, and exported audit documents. |


### 2.3 Non-Functional Requirements

Non-functional qualities govern trustworthiness in public procurement tooling just as strongly as core retrieval accuracy. Determinism constitutes a primary design constraint: engineering tolerance comparisons, IP digit parsing, QCO table joins, and UNKNOWN grade caps must execute cleanly as pure side-effect-free Python functions so identical product payloads produce bit-identical scores and classifications regardless of external API status. Similarly, every HTTP response attaches traceable X-Request-ID and X-Response-Time-Ms headers while sanitizing scraped HTML entities prior to rendering.

Accessibility requirements draw directly upon the Guidelines for Indian Government Websites (GIGW) and WCAG 2.1 Level AA ergonomics without falsely asserting official government certification. All interactive portal controls—including tab switches between text recommendations and PDF uploads, compliance sample presets, pagination buttons, and contrast/typography controls—support full keyboard traversal, clear focus rings, high color contrast (primary navy #0F3561 on crisp white surfaces), and responsive single-column stacking down to 390px mobile screens.


### 2.4 Technology Stack Selection

Every library in the BIS AI Standards Engine was evaluated against three selection criteria: open-source licensing suitable for university deployment, zero dependency on mandatory cloud vector databases or proprietary SaaS APIs, and deterministic CPU performance on commodity engineering workstations. Table III contrasts each selected component against evaluated alternatives across all five architectural layers.


**TABLE III — Technology Stack Selection and Rationale**

| Architectural Layer | Selected Stack | Selection Rationale | Evaluated Alternative & Trade-Off |
|---|---|---|---|
| Backend Web & Validation | Python 3.14, FastAPI, Pydantic v2, Uvicorn | Native OpenAPI schema generation, strict Pydantic boundary validation, clean dependency injection via AppServices, high-throughput async routing. | Flask + Marshmallow rejected due to weaker built-in async/OpenAPI contract generation; Django rejected as unnecessarily heavy without relational ORM needs. |
| Sparse & Semantic Retrieval | rank-bm25, scikit-learn TF-IDF, ChromaDB, BAAI/bge-base-en-v1.5 | Embedded persistent vector store on local disk holding 25,371 768-dim cosine vectors paired with millisecond in-memory BM25Okapi exact matching. | External Pinecone/Weaviate cloud stores rejected for failing offline operation; hash embeddings kept solely for fast CI unit suites. |
| Second-Stage Reranker | cross-encoder/ms-marco-MiniLM-L-6-v2 | Lightweight 6-layer MiniLM cross-attention resolves subtle IS sub-part alignment and elevates Top-1/Top-5 recall with toggleable CPU execution. | Larger monoT5/BGE-reranker-large models rejected for exceeding 5–8 s per query on CPU-only laptops. |
| Document Parsing & Export | PyMuPDF (fitz), pypdf, python-docx, ReportLab | Dual PDF extraction (PyMuPDF primary plus pure-Python zlib stream fallback), structured DOCX tables/paragraphs, deterministic ReportLab PDF compliance output. | Tesseract OCR deliberately excluded to prevent silent character misreads on blurry IS numbers; headless-Chrome PDF export rejected as fragile. |
| Frontend Portal & Analytics | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Recharts | Static pre-rendering of all 12 portal routes, built-in server-side API proxy rewrites eliminating CORS/localhost leaks, accessible semantic primitives. | Plain SPA without Next.js proxy rejected due to cross-origin URL hardcoding risks across local and tunneled deployments. |


### 2.5 Feasibility Analysis (Technical, Economic, Operational, Legal)

Technical Feasibility: Full hybrid retrieval across 24,353 text chunks and 1,000 canonical standard records operates comfortably in memory on standard 16 GB RAM multi-core x86_64 hardware (and remains operational on 8 GB systems with reranker=off). Persistent ChromaDB HNSW indices eliminate costly cold-start embedding passes across restarts, keeping system startup within roughly 15–20 seconds once sentence-transformers weights reside in local cache.

Economic & Operational Feasibility: Because sparse retrieval, dense vector search, MiniLM reranking, compliance evaluation, and extractive report assembly execute entirely locally using permissively licensed open-source packages, recurring software licensing costs remain zero. Operational adoption across engineering teams is aided by one-command local launch scripts, intuitive Indian public-sector navigation patterns, pre-loaded procurement sample profiles, and self-contained DOCX/PDF reports suitable for inclusion directly inside procurement file notes.

Legal & Academic Integrity Feasibility: Regulatory risk in standards automation stems from misrepresenting prototype outputs as statutory BIS determinations or distributing restricted copyrighted full standard PDFs. This system stores only curated metadata, short educational search chunks, and audited QCO summaries, linking externally to provenance URLs while displaying prominent academic disclaimers on every screen, API schema description, and exported document.


### 2.6 Risk Analysis & Mitigation

Designing AI software for engineering procurement demands proactive failure analysis covering retrieval mistakes, generative hallucinations, incomplete QCO evidence, and malformed user file uploads. Table IV documents the six primary technical and regulatory risk vectors mitigated across the architecture.


**TABLE IV — Risk Assessment and Mitigation Matrix**

| Risk Factor | Severity | Potential Failure Consequence | Architectural Mitigation Strategy |
|---|---|---|---|
| LLM Citation Hallucination | Critical | Model fabricates a non-existent IS number or cites an edition unsupported by retrieved passages, misleading tender writers. | verify_citations() extracts every IS pattern from generated output, validates canonical/edition presence against retrieved chunks, and populates unsupported_citations warnings. |
| Conflating UNKNOWN with PASS | Critical | Product or tender missing voltage/material parameters falsely receives 'FULLY COMPLIANT', risking unsafe equipment procurement. | Conjunctive _grade() cap in ComplianceChecker and TenderComplianceEngine forbids FULLY COMPLIANT whenever any spec check is UNKNOWN and forces PARTIALLY COMPLIANT at 0 passes. |
| Recommending Superseded Standards | High | Buyer specifies withdrawn code (e.g., IS 456:1978), causing legal invalidity or structural/safety non-conformity. | _current_edition_first() post-filter demotes superseded editions below active replacements and emits mandatory replacement notices. |
| External Cloud LLM Unavailability | Medium | Network outage, API quota exhaustion, or air-gapped lab deployment halts recommendation workflows entirely. | OpenAICompatibleGenerator handles transient disconnects with bounded retries and degrades automatically to citation-locked ExtractiveGenerator. |
| Malformed / Image-Only Tender Uploads | Medium | Empty or scanned PDFs yield zero extracted text, triggering empty vector queries or deceptive 'compliant' results. | document_reader enforces extension/MIME checks, 10 MB limits (HTTP 413), and minimum extractable character thresholds (HTTP 422 rejection). |
| Unverified QCO Coverage Gaps | High | Assuming a static or seed QCO list proves absence of mandatory BIS certification. | Six explicit QCOEvidenceState values isolate VERIFIED entries from NOT_APPLICABLE, SUPERSEDED_OR_CHANGED, AMBIGUOUS, NOT_FOUND, and SEED_UNVERIFIED tiers. |


### 2.7 Project Timeline & Team Allocation

Engineering execution progressed systematically through eight cohesive academic project phases integrating literature synthesis, corpus engineering, retrieval fusion, deterministic compliance logic, web interface implementation, and empirical validation. Table V records the project work breakdown structure and functional engineering focus across phases without artificial scheduling claims.


**TABLE V — Project Development Milestones and Team Responsibility Allocation**

| Engineering Phase | Technical Activities & Core Deliverables | Team Allocation |
|---|---|---|
| Phase 1: Problem Identification & Requirement Analysis | Analyzed procurement standards bottlenecks, BIS Act 2016 QCO workflows, stakeholder personas, and formal functional/non-functional boundaries. | Full Project Group (4 Members) |
| Phase 2: Literature Review & Technology Selection | Surveyed 11 foundational retrieval, RAG, hallucination, and automated compliance works; benchmarked FastAPI, ChromaDB, BGE, and Next.js candidates. | Full Project Group (4 Members) |
| Phase 3: Dataset Curation & Corpus Normalization | Processed and merged 1,000 canonical Indian Standards across 16 cleaned divisions, segmented 24,353 active text chunks, built 25,371 ChromaDB BGE vectors, and structured 44 QCO audit entries. | Data & Retrieval Engineering Track |
| Phase 4: System Architecture & Diagram Modeling | Designed layered Next.js–FastAPI API separation, Pydantic schemas, persistence contracts, and five UML/DFD architectural specifications. | Architecture & Systems Track |
| Phase 5: Hybrid Retrieval & Citation-Verified RAG | Implemented QueryProcessor, BM25Okapi + TF-IDF + BGE dense channels, RRF fusion (k=60), MiniLM cross-encoder reranking, current-edition promotion, ExtractiveGenerator, and Product PDF recommendation (/recommend/pdf). | Information Retrieval & AI Track |
| Phase 6: Compliance Engine & Tender Document Analyzer | Engineered SI unit normalization, IP rating tuple comparison, conjunctive UNKNOWN grade capping, PDF/DOCX/TXT tender extraction, hybrid candidate discovery, and DOCX/PDF/HTML export builders. | Compliance & Document Track |
| Phase 7: Institutional Web Portal & Integration | Built responsive 12-route Next.js interface with public-sector visual hierarchy, GIGW-inspired accessibility controls (skip link, font scale, high contrast), proxy rewrites, and session reporting. | Frontend & Integration Track |
| Phase 8: Evaluation, Regression Testing & Academic Documentation | Executed live 6-way ablation experiments over 68 queries, ran full backend (515 tests) and frontend (58 tests) validation suites, and authored scholarly papers and final report deliverables. | Full Project Group (4 Members) |


---

## CHAPTER 3 — SYSTEM DESIGN & ARCHITECTURE


### 3.1 High-Level System Architecture

The BIS AI Standards Engine employs a cleanly decoupled, three-tier client–service–storage architecture written across Python (backend package bis_scraper) and TypeScript/React (frontend portal bis_web). At the presentation tier, a Next.js 14 App Router server renders 12 responsive user interfaces covering search, AI chat workspace, deterministic compliance auditing, tender file matrix verification, standards catalog browsing, session archives, and telemetry dashboards. Rather than hardcoding localhost ports into client-side JavaScript fetch calls, Next.js rewrite rules proxy relative /api/v1/*, /healthz, /docs, and /openapi.json routes seamlessly to the FastAPI ASGI service.

At the application tier, FastAPI initializes an immutable container object (AppServices) during ASGI lifespan startup. AppServices sequentially hydrates the merged standards corpus (BisData), constructs BM25 and TF-IDF in-memory indices while mounting persistent ChromaDB collections (HybridSearch), configures either an OpenAI-compatible/Groq generator or local ExtractiveGenerator inside RAGPipeline, and initializes QCODatabase alongside ComplianceChecker. If optional cloud credentials or external services are absent during startup, AppServices records explicit diagnostic notes rather than crashing, ensuring /api/v1/health reports operational truth cleanly.

At the domain-engine and storage tier, independent modules enforce clean separation of responsibilities: bis_rag/hybrid.py handles parallel candidate fusion and edition-safe sorting; bis_rag/rag.py manages context budget assembly and post-generation citation checking; bis_rag/compliance.py and bis_rag/tender_compliance.py execute deterministic unit comparisons, tender clause audits, and QCO state classification; and report_builder.py / tender_report_builder.py compile reproducible binary Word and PDF deliverables.


### 3.2 Use Case & Class Models

Figure 1 illustrates the system boundary and primary actor interactions modeled directly after live portal workflows. Four actors interact across distinct system boundaries: Procurement Officers initiate semantic discovery, Product PDF extraction, and report exports; QA/Compliance Engineers execute parameter-level tolerance verification and tender matrix inspections; System Maintainers monitor component diagnostics via /health and CLI doctor tooling; and external systems (Optional Cloud LLM APIs and Archival Source Links) remain strictly isolated outside deterministic grading logic.


![Fig. 1. System Use Case Diagram](../architecture/01_use_case.png)
*Fig. 1. System Use Case Diagram*

Figure 2 maps the static object-oriented composition of backend core classes inside the backend domain package. AppServices aggregates BisData (record loader and supersession index), HybridSearch (multi-channel retriever composing BM25Index, DenseVectorStore, and CrossEncoderReranker), RAGPipeline (combining QueryProcessor, Generator protocol implementations, and verify_citations), ComplianceChecker (holding UNIT_CONVERSIONS, ProductSpec, SpecificationCheck, and QCODatabase), and TenderComplianceEngine (pairing DocumentReader and TenderExtractionResult with hybrid candidate lookup).


![Fig. 2. Backend Domain & Service Class Diagram](../architecture/02_class_diagram.png)
*Fig. 2. Backend Domain & Service Class Diagram*


### 3.3 Request Sequence & Data Flow Models

Figure 3 traces chronological runtime execution across two flagship end-to-end interactions: Citation-Grounded Recommendation (/recommend and /recommend/pdf) and Tender Document Compliance Analysis (/tender/analyze/file). When a procurement officer uploads a Product PDF, RequestContextMiddleware assigns a trace UUID and starts request latency measurement prior to RateLimitMiddleware validation. document_reader / pdf_text validates MIME headers, checks the 10 MB byte cap, extracts text via PyMuPDF (or built-in FlateDecode stream fallback), detects explicit IS references, and forwards cleaned prose to HybridSearch. After RRF fusion and cross-encoder scoring, RAGPipeline injects supersession constraints into prompts (or assembles extractive blocks), executes verify_citations(), and optionally returns OpenXML or ReportLab binary exports.


![Fig. 3. End-to-End Request Lifecycle Sequence Diagram](../architecture/03_sequence_diagram.png)
*Fig. 3. End-to-End Request Lifecycle Sequence Diagram*

Figure 4 depicts Level 0 and Level 1 Data Flow across external entities, five core transformation processes (P1 Query & Document Ingestion, P2 Hybrid Retrieval & RRF Fusion, P3 Grounded Answer Synthesis & Citation Verification, P4 Deterministic Compliance & Tender Auditing, and P5 Evidence Report Assembly), and four persistent data stores: D1 Curated Standards Metadata (1,000 canonical / 1,953 merged in-memory records), D2 Passage Chunks JSONL (24,353 active passages), D3 ChromaDB Vector Collections (24,371 chunk vectors + 1,000 standard summary vectors), and D4 Verified QCO Database (44 audit entries). Importantly, store D4 connects strictly into Process P4, preventing unverified generative text from altering regulatory compliance verdicts.


![Fig. 4. System Data Flow Diagram (DFD Level 0 / 1)](../architecture/04_data_flow_diagram.png)
*Fig. 4. System Data Flow Diagram (DFD Level 0 / 1)*


### 3.4 Lifecycle & Compliance State Machine

Figure 5 captures dynamic runtime transitions across four orthogonal system state regions: (1) Application Initialization & Health Readiness (progressing from ColdBoot through IndexLoading into Operational_Full, Operational_Degraded_NoDense, or Operational_Extractive depending on vector/LLM availability), (2) Request Execution Pipeline (tracing Idle through Validation, Document Extraction, Hybrid Retrieval, Reranking, Synthesis/Evaluation, Results_Ready, and Report_Generating to Completed or Rejected_HTTP422/413 guards), (3) Parameter Evaluation States (PASS, FAIL, UNKNOWN, NOT_APPLICABLE governing conjunctive grade capping), and (4) the six audited QCOEvidenceState transitions separating verified Ministry orders from unconfirmed records.


![Fig. 5. Application, Request Lifecycle & Compliance State Diagram](../architecture/05_state_diagram.png)
*Fig. 5. Application, Request Lifecycle & Compliance State Diagram*


### 3.5 REST API Architecture

All client–server communication occurs over typed HTTP/JSON and multipart endpoints exposed by FastAPI under the /api/v1 namespace (plus OpenAPI /docs, /redoc, and /openapi.json metadata schemas). Validation errors uniformly map Pydantic schema mismatches or unreadable PDFs into structured JSON envelopes carrying error slug, human-readable detail, request_id, and status_code so client views never expose raw stack traces. Table VI documents the complete endpoint inventory implemented across the FastAPI API routing layer.


**TABLE VI — Core FastAPI REST Endpoints Summary**

| HTTP Method | Endpoint Path | Input Payload / Query Params | Primary Role & Output Semantics |
|---|---|---|---|
| GET | /api/v1/health & /health | None (exempt from rate limiter & API key) | Returns corpus standard/chunk counts, dense/BM25/reranker status, LLM provider mode, QCO tier, and latency. |
| GET | /api/v1/standards | division, committee, current_only, compulsory_only, year_from/to, limit, offset | Paginated BIS standards listing plus cleaned division and committee facet metadata. |
| GET | /api/v1/standards/{is_number} | Yearless or edition-qualified IS identifier (URL encoded) | Resolves canonical record, full description, archive provenance URL, and supersession chain. |
| GET | /api/v1/search | q, top_k, division, include_superseded, reranker (auto\|off\|lexical) | Executes multi-channel hybrid search with RRF fusion, per-retriever found_by tags, and supersession flags. |
| POST | /api/v1/recommend | {query, top_k, include_passages, reranker} | Runs RAGPipeline synthesis (LLM or extractive fallback), citation audit, structured report object, and compliance summary. |
| POST | /api/v1/recommend/pdf | Multipart FormData (PDF file <= 10 MB, top_k, reranker) | Extracts selectable PDF text, detects embedded IS designations, and executes grounded advisory. |
| POST | /api/v1/compliance/check | {product_description, standards, sector} | Extracts SI units, evaluates specification checks (PASS/FAIL/UNKNOWN/NOT_APPLICABLE), and audits QCO states. |
| GET | /api/v1/compliance/report | Query params mirroring check inputs | Renders printable standalone HTML Compliance Gap Report with full evidence rationale and legal disclaimer. |
| POST | /api/v1/tender/analyze/file | Multipart PDF/DOCX/TXT <= 10 MB + optional sector/product | Segments tender clauses, resolves QCOs, finds RAG candidate IS codes, and outputs interactive compliance matrix. |
| POST | /api/v1/tender/analyze/text | {tender_text, product_type, sector} | Analyzes pasted BoQ/tender text clauses identically to file ingestion with clause-level requirement status. |
| POST | /api/v1/report/docx & /report/pdf | Recommendation payload JSON | Generates downloadable binary OpenXML Word (.docx) or ReportLab PDF advisory report including warnings. |
| POST | /api/v1/tender/report/docx & /pdf | Tender compliance matrix JSON | Compiles multi-section Word or PDF tender audit deliverables separating VERIFIED, CANDIDATE, and UNKNOWN items. |
| POST | /api/v1/feedback | {query, helpful, correct_is, request_id} | Appends atomic UTF-8 JSONL user quality feedback records with UTC timestamps for empirical error tracking. |


### 3.6 Storage, Vector Index & File Layout

Data persistence intentionally balances version-control reproducibility with large-scale local vector lookup. Authoritative small and structured JSON datasets reside at repository root inside merged/merged_standards.json (1.1 MB), data/qco_verified_database.json, and semantic index hierarchies (semantic/*.json), while higher-volume text corpora live in rag/knowledge_base.json (532.9 KB), rag/search_corpus.jsonl (596.6 KB), and rag/chunked_documents.jsonl (29.0 MB). ChromaDB persists HNSW cosine indices across two dedicated collections in vector_store/: bis_chunks (24,371 passage vectors indexed at 768 dimensions) and bis_standards (1,000 summary vectors), paired with an explicit embedding fingerprint (7d4854ea0228b5cf) so embedder mismatches fail loudly at health check rather than silently corrupting vector distances.


### 3.7 Security & Configuration Safeguards

Configuration flows exclusively through typed dataclasses in bis_api/config.py (Settings and settings_from_env()). During live non-test execution, local .env overrides populate unset process keys cleanly via os.environ.setdefault while strict .gitignore patterns block all .env variants and private credentials from frontend bundles and version history. Optional X-API-Key gating, configurable CORS allow-lists, proxy header controls, and per-client sliding-window rate limiting (default 100 requests / 60 s returning Retry-After on HTTP 429) protect API endpoints.

At upload boundaries, document_reader.py verifies file extensions, magic byte / MIME compatibility (explicitly blocking renamed executables or archives), strict 10 MB payload thresholds (returning exact formatted byte errors on HTTP 413), and minimum readable text presence. Report builders and HTML gap views escape all dynamic user input via html.escape() and ReportLab XML entity sanitization, preventing injection defects inside downloadable artifacts.


---

## CHAPTER 4 — METHODOLOGY / MODEL DEVELOPMENT


### 4.1 Dataset Description & Curated Provenance

Grounded evaluation demands complete transparency regarding dataset origins, cardinality, filtering rules, and regulatory audit composition. Curated records inside merged/merged_standards.json combine catalog metadata sourced from official BIS listings (500 records tagged OFFICIAL_BIS_CATALOG), digitized archival full-text standards (253 records tagged ARCHIVE_ORG), and normalized auxiliary standard records (247 entries). Segmentation across archived technical texts produces 24,371 raw JSONL chunks, from which BisData filters 18 fragments shorter than 40 characters to retain 24,353 high-signal active passages (minimum length 41 characters, median 580, mean 565.1, maximum 2,077 characters). Independently, data/qco_verified_database.json encodes 44 manual regulatory audit mappings cross-checked against Gazette notifications across DPIIT, Ministry of Steel, MeitY, Consumer Affairs/FSSAI, PESO, MoRTH, CDSCO, and Ministry of Heavy Industries. Table VII consolidates all verified metrics.


**TABLE VII — Verified Corpus and QCO Audit State Counts**

| Dataset / Artifact Component | Verified Quantitative Count | Engineering Semantics & Provenance Details |
|---|---|---|
| Canonical Deduplicated Standards | 1,000 standards | 820 current editions + 180 superseded editions across 16 cleaned divisions (deduped frontend & API union). |
| Unmerged In-Memory Standards (BisData) | 1,953 rows (1,773 cur / 180 sup) | Union of merged_standards.json (1,000), knowledge_base.json (1,000), and search_corpus.jsonl (1,000) sharing 147 canonical keys. |
| Primary Catalog Provenance | 500 BIS Catalog / 253 Archive / 247 Alt. | Provenance tags preserved inside merged_standards.json with external archive URLs where digitized. |
| Active Passage Chunks (>= 40 chars) | 24,353 active (24,371 raw; 18 filtered) | Length stats: min = 41 chars, median = 580 chars, mean = 565.1 chars, max = 2,077 chars; spans 1957–2023 editions. |
| ChromaDB Vector Index (BGE-base-en-v1.5) | 25,371 vectors total | 768-dim normalized cosine embeddings: bis_chunks = 24,371 vectors + bis_standards = 1,000 vectors. |
| Verified QCO Audit Database | 44 audit records | VERIFIED: 33 \| NOT_APPLICABLE: 6 \| SUPERSEDED_OR_CHANGED: 2 \| NOT_FOUND: 2 \| AMBIGUOUS: 1. |


### 4.2 Corpus Cleaning & Canonical Deduplication

Integrating historical BIS catalog metadata with extracted knowledge-base files exposes two practical structural inconsistencies. First, because entries in rag/knowledge_base.json omit canonicalized IS partition keys, loading all three source manifests sequentially in BisData.standards() expands 1,000 authoritative standards into 1,953 raw in-memory entries when 147 intersecting designations differ slightly in key representation. Second, legacy scraped fields occasionally embed raw HTML tags (such as '<br/>', 'Section Name:', 'Designator of', or entity-encoded ampersands) inside division names and archival banner slogans inside 'superseded_by' strings.

To resolve duplication deterministically without mutating underlying JSON files, TypeScript helper dedupeCanonicalStandards() normalizes keys by trimmed lowercase designation/canonical form, merging metadata rows by preferring records carrying rich 'canonical' keys, populated 'division' labels, and conservative edition currency (boolean conjunction across duplicates so a withdrawn duplicate cannot falsely promote as current). Simultaneously, cleanDivisionName() and cleanSupersededBy() decode HTML entities, strip tag sequences via regex, drop boilerplate banners, and collapse raw strings down to exactly 16 clean BIS divisions led by General (300: 120 current / 180 superseded), Civil Engineering (137), Chemical (102), Mechanical Engineering (94), Electrotechnical (81), Food and Agriculture (52), and Metallurgical Engineering (46).


### 4.3 Hybrid Retrieval (BM25, TF-IDF, Dense BGE, Exact IS)

Standard search inputs combine heterogeneous lexical tokens and semantic descriptors. Prior to executing vector lookup, QueryProcessor applies regex grammar rules from bis_pipeline/iscode.py to parse alphanumeric Indian Standard signatures including optional Part and Section qualifiers (e.g., mapping 'IS 10322 part 5 sec 3 2012' onto canonical form 'IS 10322 (Part 5 / Section 3):2012' and yearless lookup key 'IS 10322 (Part 5 / Section 3)') and routes the query intent across exact lookup, supersession check, compliance verification, or general topic discovery.

Four independent retrieval legs execute per query to balance alphanumeric precision against conceptual recall. For sparse exact-token matching, the engine applies Okapi BM25 [8] across tokenized passage chunks and standard titles:

> `BM25(q, d) = Sum_{t in q} IDF(t) * [ f(t, d) * (k1 + 1) ] / [ f(t, d) + k1 * (1 - b + b * |d| / avgdl) ]`   *(Eq. 4.1)*

where f(t, d) denotes term frequency of token t in passage d, |d| is passage token length, avgdl is mean corpus passage length, and standard saturation/length hyperparameters k1 and b temper repetition in long archival annexes. Complementary TF-IDF scoring over standard titles/summaries provides lightweight n-gram weighting [9]:

> `Score_TFIDF(q, d) = (V_q . V_d) / (||V_q||_2 * ||V_d||_2),   w_{t,d} = tf(t,d) * log(N / df(t))`   *(Eq. 4.2)*

Meanwhile, dense semantic retrieval projects query text q through the local 768-dimensional BAAI/bge-base-en-v1.5 transformer encoder E(.) [10] and computes L2-normalized cosine similarity against pre-indexed ChromaDB passage vectors:

> `Cos_Dense(q, d) = (E(q) . E(d)) / (||E(q)||_2 * ||E(d)||_2)`   *(Eq. 4.3)*

Whenever the query contains a parsed IS number or yearless base code, an exact lookup leg injects all matching canonical records directly at rank 1 prior to downstream fusion, guaranteeing deterministic alphanumeric recall even if semantic distances fluctuate.


### 4.4 Reciprocal Rank Fusion & Cross-Encoder Reranking

Raw BM25 unbounded log-odds, TF-IDF vector inner products, and dense cosine similarities occupy incompatible numerical ranges, making unweighted linear score addition brittle across query lengths. Following Cormack, Clarke, and Büttcher [2], HybridSearch aggregates candidate documents across all active retriever rankings R_1, ..., R_m via scale-invariant Reciprocal Rank Fusion (RRF) with smoothing constant k = 60:

> `RRF(d) = Sum_{r in R} [ 1 / (60 + rank_r(d)) ]`   *(Eq. 4.4)*

Deduplicating chunk hits down to distinct canonical standards ensures multiple high-scoring passages from a single long standard cannot crowd out complementary candidate standards within top-K results. When reranker='auto' is enabled, top fused candidates pass sequentially through cross-encoder/ms-marco-MiniLM-L-6-v2 [7], computing full token-level cross-attention logits S_cross(q, d) over concatenated '[CLS] q [SEP] title + text [SEP]' inputs. Finally, when mode='recommend' or current_only filtering is active, _current_edition_first() sorts active standards ahead of superseded editions sharing the same canonical base code, attaching mandatory replacement warnings whenever older versions appear in retrieved context (Algorithm 4.1).


**Algorithm 4.1 — Multi-Channel Hybrid Retrieval & Edition-Safe Ranking**
```text
Input: Raw query q, top_k, mode in {'search', 'recommend'}, reranker_flag
1. processed <- QueryProcessor.parse(q)  # Extract intent, normalized IS codes, filters
2. R_exact <- ExactLookup(processed.codes); R_bm25 <- BM25(q); R_tfidf <- TFIDF(q); R_dense <- ChromaBGE(q)
3. For each candidate d in union(R_exact, R_bm25, R_tfidf, R_dense): score_rrf[d] <- Sum_{r} 1 / (60 + rank_r(d))
4. Fold multi-chunk hits by canonical IS designation keeping highest-scoring evidence passage
5. If reranker_flag != 'off' and CrossEncoder available: refine top candidate scores using MiniLM(q, text_d)
6. If mode == 'recommend': stable-partition results by (is_current == True) first; attach supersession_warnings
7. Return top_k ranked SearchResult items with per-retriever found_by attribution
```


### 4.5 Grounded RAG Synthesis & Citation Validation

Retrieved passages pass to RAGPipeline.build_context(), capping prompt context cleanly at 9,000 characters and truncating individual passage blocks at 1,500 characters alongside structured [STANDARD i] headers displaying designation, title, division, currency status, replacement code, chunk_id, and source archive URL. Prompts explicitly instruct generative models to output structured sections (Summary, Product Understanding, Applicable Indian Standards, Related Standards, QCO Notes, and Supersession Warnings) referencing only standards present inside context.

Where no external LLM key is configured (or if an external provider fails after transient network retries), RAGPipeline immediately invokes ExtractiveGenerator, constructing structured markdown deterministically from verbatim retrieved passages and setting mode='extractive'. Crucially, before returning any LLM response, verify_citations(answer_text, retrieved_results) extracts every IS code pattern cited inside the prose via iscode grammars and tests membership against both edition-exact retrieved designations C_exact and yearless retrieved bases C_base:

> `unsupported(t) = True  iff  t not in C_exact   (flagged specifically as 'edition mismatch' when key_without_year(t) in C_base)`   *(Eq. 4.5)*

Any unverified citation or wrong edition triggers explicit warning entries in both API JSON and exported DOCX/PDF reports (Algorithm 4.2).


**Algorithm 4.2 — Grounded Answer Synthesis & Post-Generation Citation Guard**
```text
Input: ProcessedQuery q, SearchResult[] results, Generator G
1. context, citations <- build_context(results, max_chars=9000)
2. If results is empty: return 'No matching standards in indexed partition' (mode='extractive', grounded=True)
3. If G.is_llm: try raw_text <- G.complete(SYSTEM_PROMPT, build_user_prompt(q, context, warnings)) (retry transient HTTP drops <= 3)
   On exception: record degradation note and fall back to raw_text <- build_extractive_report(q, results)
4. text, report <- parse_structured_report(raw_text, results, citations)
5. If mode == 'llm': scan all IS patterns in text; flag unverified tokens/editions in unsupported_citations & warnings
6. Return RAGAnswer(answer=text, citations, mode, grounded=(len(unsupported)==0), unsupported_citations, report)
```


### 4.6 Deterministic Product Specification Compliance Engine

Quantitative procurement compliance cannot depend on language-model intuition. ComplianceChecker extracts structured property assertions (voltage, current, power, frequency, temperature, color temperature, dimensions, mass, force, pressure, sound level, percentage, and ingress protection) from free-text product specifications via extract_product_specs(). Numeric assertions convert cleanly into canonical SI base quantities using linear scaling factors alpha(u) defined inside UNIT_CONVERSIONS (e.g., 1.1 kV -> 1100.0 V, 43 MPa -> 4.3e7 Pa, 2.5 cm -> 25.0 mm):

> `v_base = alpha(u_raw) * v_raw        (converting mV/kV -> V, kW/MW -> W, bar/MPa/kPa -> Pa, m/cm -> mm)`   *(Eq. 4.6)*

For IP enclosures (such as 'IP66' vs. required 'IP65'), compare_ip_ratings() decomposes each code into ordered pairs (d_solid, d_liquid) spanning 0–6 and 0–9 (treating 'X' as unspecified rather than zero or full protection) and evaluates both dimensions independently: passing only when both d_solid >= r_solid and d_liquid >= r_liquid, failing deterministically when either digit falls short, and marking UNKNOWN whenever an expected digit is unspecified. Domain relevance checks (assess_standard_applicability) block out-of-domain false errors (returning NOT_APPLICABLE when checking electrical cable rules against civil cement products).

Aggregate numeric score S_c balances three brief-weighted terms across mandatory QCO coverage M in [0, 1], edition currency ratio C in [0, 1], and absence of conflicting standards F in [0, 1]:

> `S_c = 0.7 * M + 0.2 * C + 0.1 * F`   *(Eq. 4.7)*

While GRADE_BANDS maps S_c into NON-COMPLIANT ([0.00, 0.50)), PARTIALLY COMPLIANT ([0.50, 0.70)), MOSTLY COMPLIANT ([0.70, 0.90)), and FULLY COMPLIANT ([0.90, 1.00]), compliance obeys a strict conjunctive rule rather than simple arithmetic averaging. Explicitly, both ComplianceChecker._grade() and TenderComplianceEngine enforce two hard safety overrides: (1) any missing mandatory QCO or unverified seed QCO tier prevents FULLY COMPLIANT, and (2) if any specification check yields UNKNOWN (unknown_count > 0), FULLY COMPLIANT is unconditionally blocked—capping at PARTIALLY COMPLIANT when zero quantitative checks pass, or MOSTLY COMPLIANT when partial passes exist alongside unresolved UNKNOWN items (Algorithm 4.3).


**Algorithm 4.3 — Deterministic Unit-Normalized Compliance Grader & UNKNOWN Cap**
```text
Input: product_description, declared_standards[], QCODatabase
1. specs <- extract_product_specs(product_description)  # Normalize to base SI units (V, W, A, mm, kg, Pa, N, °C, K, %)
2. Check declared_standards currency & superseded replacements; audit mandatory matches against QCODatabase
3. For each RequirementItem req extracted from applicable standards:
     If standard not applicable to product domain -> status <- NOT_APPLICABLE
     Else if parameter missing in specs -> status <- UNKNOWN
     Else compare normalized values / IP digits against operator ('>=', '<=', 'range', 'exact') -> PASS or FAIL
4. Compute S_c = 0.7 * mandatory_ratio + 0.2 * currency_ratio + 0.1 * conflict_free_ratio; assign initial band grade
5. Conjunctive Overrides: if missing_mandatory > 0 -> grade = 'NON-COMPLIANT'; if qco_source == 'seed' -> cap at 'MOSTLY COMPLIANT'
6. Epistemic Override (UNKNOWN != PASS): if count(UNKNOWN) > 0 and grade in ('FULLY COMPLIANT', 'MOSTLY COMPLIANT'):
     grade <- 'PARTIALLY COMPLIANT' if count(PASS) == 0 else 'MOSTLY COMPLIANT'; record grade_capped_by notice
7. Return ComplianceReport(score, grade, grade_capped_by, specification_checks, qco_results, warnings)
```


### 4.7 Tender Clause Extraction & QCO Evidence States

Multi-page Request for Proposal and Bill of Quantities uploads undergo structured segmentation in tender_extractor.py, parsing PDF/DOCX/TXT paragraphs and tabular schedules into typed TenderClause entries (technical, standards, commercial, scope, eligibility, general), normalized TenderRequirement triples (parameter, operator, numeric_value/numeric_max, unit, mandatory flag), and explicit standard references. When a tender specification omits explicit IS designators—describing products strictly in functional language—TenderComplianceEngine invokes optional HybridSearch over technical/standards clauses to surface top retrieved_candidate records labeled distinctly with applicability='CANDIDATE'. Critically, retrieved candidates remain visually and numerically separated from mandatory_qco_present checks so semantic discovery aids the officer without inflating statutory compliance scores (Algorithm 4.4).

Regulatory auditing across both product and tender workflows resolves each standard against QCODatabase tiers (authoritative mandatory JSON, merged flags, and built-in seed safety fallback) and classifies records in qco_verified_database.json across six typed QCOEvidenceState values: VERIFIED (confirmed compulsory BIS notification with ministry and Gazette metadata, n=33), NOT_APPLICABLE (verified voluntary/outside active QCO, n=6), SUPERSEDED_OR_CHANGED (order amended or underlying standard revised, n=2), NOT_FOUND (absent from authoritative QCO gazette registers, n=2), AMBIGUOUS (multi-part boundary requiring manual Gazette verification, n=1), and SEED_UNVERIFIED (fallback tier that blocks FULLY COMPLIANT verdicts).


**Algorithm 4.4 — Tender Schedule Extraction, Hybrid RAG Candidate Discovery & Matrix Scoring**
```text
Input: Uploaded DocumentContent (PDF/DOCX/TXT) or raw tender_text, optional HybridSearch search, QCODatabase
1. Segment clauses[] and requirements[] via tender_extractor (parse tabular parameters + prose limits)
2. Extract explicit_standards[] via regex IS designators; audit currency & QCOEvidenceState for each
3. Match product category against QCODatabase -> detect mandatory_qco_present & missing_mandatory
4. If search available: query non-trivial technical/standards clauses via HybridSearch(reranker='off', top_k=5)
     Append unseen standards as applicability='CANDIDATE' (status='retrieved_candidate') WITHOUT modifying mandatory counts
5. Evaluate quantitative requirements[] against applicable standard clauses (PASS / FAIL / UNKNOWN / NOT_APPLICABLE)
6. Enforce Conjunctive UNKNOWN Cap and export structured TenderComplianceReport JSON / DOCX / PDF
```


---

## CHAPTER 5 — IMPLEMENTATION & TESTING


### 5.1 Backend Module Implementation

The server-side application is engineered as an installable Python package structured cleanly across two complementary sub-packages: an HTTP orchestration layer (bis_api) built upon FastAPI and Pydantic v2, and a domain-engine core (bis_rag and bis_pipeline) responsible for standard parsing, vector management, hybrid retrieval fusion, citation auditing, compliance verification, tender extraction, and document generation. Keeping retrieval and compliance algorithms strictly independent of FastAPI web decorators enables identical execution across asynchronous REST APIs, command-line diagnostics, and automated test harnesses.

During ASGI initialization, AppServices inspects environment settings via Settings (data_dir, store_dir, embedder specification, reranker policy, warm_indexes flag, and optional LLM selector). Rather than performing brittle module-level imports or exiting silently when external services are absent, AppServices hydrates each subsystem sequentially, builds in-memory BM25Okapi and TF-IDF lookups up front when warm_indexes is enabled so first-request search latency stays bounded, mounts persistent ChromaDB collections, and records per-component readiness status strings returned verbatim through /api/v1/health.


**Module Responsibility Specification 5.1 — Core Backend Engines (Purpose, Inputs & Outputs)**
```text
1. BisData & Schema Layer (bis_rag/data.py, schema.py): Ingests merged_standards.json, knowledge_base.json, search_corpus.jsonl, and chunked_documents.jsonl; validates active passages (>= 40 chars); builds supersession lookup graphs.
2. Retrieval & Fusion Engine (bis_rag/hybrid.py, bm25.py, embeddings.py, vectorstore.py): Combines exact IS lookups, BM25Okapi, TF-IDF cosine similarity, and ChromaDB 768-dim BGE dense vectors via RRF (k=60), cross-encoder reranking, and current-edition-first promotion.
3. RAG Pipeline & Citation Guard (bis_rag/rag.py): Synthesizes prose via OpenAICompatibleGenerator (Groq/OpenAI), OllamaGenerator, or offline ExtractiveGenerator; verifies every cited IS pattern against retrieved context chunks.
4. Product Compliance Checker (bis_rag/compliance.py): Extracts quantitative properties, converts units via UNIT_CONVERSIONS, evaluates two-digit IP protection tuples, enforces conjunctive UNKNOWN grade caps, and maps QCOEvidenceState tiers.
5. Tender Clause & Report Engine (tender_extractor.py, tender_compliance.py, document_reader.py, report_builder.py, tender_report_builder.py): Validates PDF/DOCX/TXT uploads, segments clauses and parameter inequalities, surfaces hybrid RAG candidates, and exports OpenXML/ReportLab binaries.
```

At request dispatch time, each router validates inputs cleanly using Pydantic models prior to touching retrieval state. Router modules remain intentionally thin: search routes query parameters directly into HybridSearch; recommendation routes delegate to RAGPipeline and optionally invoke ComplianceChecker when compliance intent is detected; compliance routes execute deterministic unit auditing and render escaped standalone HTML Gap Reports; and tender routes bridge multipart document parsing directly into TenderComplianceEngine without mixing business rules into web controller handlers.


### 5.2 Frontend Institutional Portal Architecture

The user interface is implemented with Next.js 14 App Router, TypeScript, Tailwind CSS, and Recharts following a structured Indian public-sector visual design philosophy. Rather than employing high-glare consumer widgets or unverified badge graphics, pages share a cohesive institutional palette led by deep civic navy (#0F3561) header banners, crisp white structured cards, muted slate typography, high-contrast status badges, and an explicit academic non-affiliation notice visible across top utility ribbons, footer statements, dedicated disclaimer views, and exported documents.

Twelve distinct user workflows operate under shared accessible chrome managed by SiteNav and SiteFooter. A persistent top accessibility utility bar offers keyboard skip-to-main navigation (#main-content), dynamic root font-scale adjustments (A-, A, A+ toggling HTML data attributes cleanly across typography elements), a .high-contrast visual theme override, reduced-motion media compliance, and direct links to Portal Help, Academic Team & Project Attribution, and Institutional Disclaimer pages. Breadcrumb trails and mobile slide-out menus preserve spatial orientation down to 390px viewports without clipping tables or overflow panels.

Each operational route specializes around a focused procurement workflow: (1) Overview Landing Page (/) summarizes live corpus counts fetched at runtime and provides quick product/IS search alongside workflow launch cards; (2) Search & Recommendation Workspace (/search) toggles between natural-language inquiry and Product Specification PDF uploads with cleaned division filtering, superseded inclusion toggles, cross-encoder Auto/Off switches, provenance attribution badges ('Extracted from the standards' vs. 'Generated by LLM'), and one-click DOCX/PDF export; (3) AI Assistant Workspace (/chat) preserves multi-turn question–answer cards during active analysis sessions with inline helpful/not-helpful feedback persistence.

(4) Product Compliance Workspace (/compliance) accepts sector selectors, product technical descriptions, sample preset profiles, and declared IS codes to display deterministic score gauges, Parameter Verification tables, independent QCO Verification tables, supersession alerts, and printable HTML Gap Reports; (5) Tender Analyzer Workspace (/upload) handles PDF/DOCX/TXT uploads and pasted BoQ schedules via TenderMatrixView, styling PASS in emerald, FAIL in destructive red, UNKNOWN in amber warning, and NOT_APPLICABLE in neutral muted slate alongside RAG candidate tags; (6) Standards Browser (/standards & /standards/detail) applies dedupeCanonicalStandards() and HTML sanitizers cleanly across all 1,000 canonical records with sorting, pagination (25/50/100), and filtered CSV export; and (7) Session Reports (/reports) and Corpus Dashboard (/dashboard) surface real session archives and division/decade analytics without synthetic placeholder telemetry.


### 5.3 Document Ingestion, /recommend/pdf & Export Pipelines

Engineering procurement relies heavily on multi-page PDF datasheets and formatted Word tender documents. Within the backend, dual-stage PDF extraction protects ingestion against corrupted streams or scanned images without text layers. In pdf_text.py, uploaded PDF payloads pass first through PyMuPDF (fitz) page-by-page extraction to preserve natural line breaks across narrow specification tables, falling back deterministically to an integrated FlateDecode zlib content-stream parser whenever external native bindings are disabled. For /recommend/pdf workflows, extracted prose is truncated cleanly at 4,000 characters (Preventing long boilerplate schedules from diluting core product tokens), scanned via iscode grammars for detected_designations chips, and dispatched to HybridSearch and RAGPipeline with full extractor provenance preserved.

Full tender ingestion via document_reader.py expands support across .pdf, .docx (reading both body paragraphs and tabular cells via python-docx), and UTF-8/Latin-1 .txt inputs. Extracted DocumentContent objects record page/paragraph positions alongside structural tables before handing control to tender_extractor.py, which classifies clauses and builds parameter constraints including minimum, maximum, exact, and inclusive range bounds (such as correlated color temperatures '4000 K to 5000 K'). After scoring, server-side binary exporters compile self-contained OpenXML (.docx) and ReportLab (%PDF-1.4) reports embedding complete citation lists, unsupported citation warnings, explicit UNKNOWN explanations restricting FULLY COMPLIANT awards, independent QCO tables, and statutory non-affiliation disclaimers.


### 5.4 Testing Strategy (Unit, Integration, E2E)

Software correctness across stochastic RAG components, unit conversions, binary PDF/DOCX generation, and responsive React templates is verified across a three-tier automated validation architecture designed to isolate deterministic software regressions from external cloud availability:

- **Tier 1 — Deterministic & Live Backend Pytest Suites:** Synthesizes lightweight standards corpora and real compressed PDF streams inside isolated temporary test fixtures to validate IS code regex parsing, metadata normalization, BM25/RRF fusion invariants, current-edition promotion, ScriptedGenerator hallucination catching (distinguishing fabricated standards from wrong-edition references), SI unit conversions, IP rating comparisons, UNKNOWN grade capping in both ComplianceChecker and TenderComplianceEngine, hybrid tender RAG candidate discovery, HTTP 413/422/429 boundary enforcement, and binary DOCX/PDF validity across 512 deterministic test cases, complemented by 3 live_llm integration cases verifying end-to-end cloud LLM generation and extractive fallback.
- **Tier 2 — Frontend Unit, Component, Type & Build Verification:** Executes Vitest specs using React Testing Library across three test suites: API client error extraction and FormData uploads including /recommend/pdf (13 tests); presentation formatters covering dedupeCanonicalStandards, cleanDivisionName, cleanSupersededBy, and relative match strength (27 tests); and component rendering assertions validating ScoreGauge, MatchMeter, StandardCard, AnswerPanel citations, and muted NOT_APPLICABLE matrix badges (18 tests). Strict TypeScript compilation (tsc --noEmit), ESLint linting, and full Next.js static production builds run cleanly against all 16 App Router pages.
- **Tier 3 — Isolated End-to-End Live Browser Validation:** Exercises live FastAPI + Next.js instances configured with BAAI/bge-base-en-v1.5 across desktop (1440x900) and mobile (390x844) Chromium viewports, confirming HTTP 200 status, zero console or uncaught runtime exceptions, zero horizontal scroll overflow, interactive A+ accessibility font scaling, end-to-end text and PDF search, deterministic PARTIALLY COMPLIANT capping on 1100 V PVC copper cable samples lacking test criteria, tender clause matrix rendering, /docs OpenAPI proxy forwarding, and live session archive recording.

### 5.5 Error Handling & Defensive Boundaries

Graceful degradation and transparent error contracts prevent silent failure in regulatory environments. Every unhandled validation or system exception passes through standardized JSON exception handlers returning deterministic error codes (bad_request, validation_error, payload_too_large, unprocessable_entity, rate_limit_exceeded, service_unavailable, internal_error) paired with trace request_id strings so users receive clear remediation steps (such as adjusting payload sizes under BIS_MAX_PDF_BYTES or exporting text-layer PDFs) without exposing stack traces or server credentials. If ChromaDB vector indices or dense models fail to load cleanly at boot, the service automatically reports degraded dense status on /api/v1/health while keeping lexical BM25 retrieval and deterministic compliance checking operational.


---

## CHAPTER 6 — RESULTS, ANALYSIS & DISCUSSION


### 6.1 Benchmark Protocol & Coverage Framing

Empirical retrieval evaluation was conducted directly against the production corpus (1,000 canonical standards, 24,353 active text chunks, ChromaDB BAAI/bge-base-en-v1.5 vectors, MiniLM cross-encoder reranker) using the internal evaluation harness without mock retrieval overrides. A curated benchmark suite of 68 procurement evaluation cases assesses system behavior across two primary categories: 56 realistic positive procurement queries segmented into difficulty tiers (easy exact-product specifications, medium trade terminology, and hard zero-keyword semantic intent) across six engineering sectors (Electrical & Electronics, Cement & Concrete, Structural Steel, Water & Sanitation, Masonry, and Plumbing & Sanitation), paired with 12 out-of-scope negative rejection queries (unrelated queries such as corporate registration or culinary recipes) where expected relevant standards equal the empty set.

Methodological transparency requires distinguishing covered subset accuracy from full-catalog end-to-end totals. Inspecting expected target codes across the 56 positive benchmark queries confirms that exactly 33 cases (58.93%) map to standards present inside the curated 1,000-standard corpus, whereas 23 target standards (41.07%—including IS 10322, IS 12269, IS 1239, IS 1489, IS 1554, IS 1893, IS 302, IS 4031, IS 432, IS 7098, and IS 875) lie outside the curated subset boundaries. Rather than filtering or hiding uncovered cases quietly, the evaluation reports both covered answerable metrics (measuring algorithm effectiveness when truth exists inside the store) and strict end-to-end totals across all 56 queries (Hit@1 = 37.50%, Hit@5 = 48.21%, MRR@5 = 0.4048). Furthermore, primary ablation sweeps run with current-only filtering relaxed (check_supersession=True) to verify whether fusion ranking itself promotes current standards.


### 6.2 Live Corpus 6-Way Retrieval Ablation (Table VIII)


**TABLE VIII — Live Corpus Retrieval & 6-Way Ablation Results (bis_rag eval)**

| Configuration | Hit@1 | Hit@5 | MRR@5 | Exact Ed. | Hard Hit@5 | P50 (ms) | Sup-1st |
|---|---|---|---|---|---|---|---|
| tfidf_only | 0.0% | 0.0% | 0.0000 | 0.0% | 0.0% | 1.21 | 3.0% |
| bm25_only | 57.6% | 72.7% | 0.6389 | 78.8% | 75.0% | 120.21 | 0.0% |
| dense_only | 54.5% | 66.7% | 0.5833 | 66.7% | 25.0% | 228.76 | 0.0% |
| bm25_dense | 57.6% | 75.8% | 0.6323 | 72.7% | 50.0% | 363.64 | 3.0% |
| bm25_dense_rrf | 60.6% | 72.7% | 0.6333 | 72.7% | 25.0% | 347.26 | 0.0% |
| bm25_dense_rrf_rerank | 63.6% | 81.8% | 0.6869 | 78.8% | 75.0% | 2225.79 | 0.0% |

Table VIII exposes clear mechanistic distinctions across retrieval architectures over the 33 covered answerable procurement queries. Pure tfidf_only over the compact legacy 197-document search index achieved 0.0% across Hit@1, Hit@5, and MRR@5 despite 1.21 ms median turnaround—validating empirically that shallow summary indices lack the granular technical specifications required for trade-terminology matching. Moving sparse lookup to full chunked BM25Okapi over all 24,353 active passages (bm25_only) elevated covered Hit@1 dramatically to 57.6% and Hit@5 to 72.7% (MRR@5 = 0.6389, Exact Edition = 78.8%, Hard Hit@5 = 75.0%) at 120.21 ms median CPU latency, reflecting BM25's strong preservation of rare technical phrases and compound noun modifiers.

By comparison, standalone semantic search using ChromaDB 768-dimensional BAAI/bge-base-en-v1.5 vectors (dense_only) delivered 54.5% Hit@1 and 66.7% Hit@5 (228.76 ms P50), lagging BM25 on Hard queries (25.0%) and exact-edition alignment (66.7%) because bi-encoder embeddings compress alphanumeric qualifiers densely within similar engineering families. Naive raw score merging (bm25_dense) improved Hit@5 modestly to 75.8% but suffered metric drift in MRR@5 (0.6323) and triggered a 3.0% superseded-first violation rate due to uncalibrated sparse/dense magnitude skew. Replacing linear score summing with scale-invariant Reciprocal Rank Fusion (bm25_dense_rrf, k=60) eliminated superseded-first violations (0.0%), lifted Hit@1 to 60.6%, and preserved 347.26 ms median latency. Adding cross-encoder MiniLM reranking (bm25_dense_rrf_rerank) produced peak ranking accuracy across every relevance metric: 63.6% Hit@1 (+6.0 percentage points over BM25), 81.8% Hit@5 (+9.1 percentage points over BM25), 0.6869 MRR@5, 78.8% exact-edition precision, 75.0% hard-query Hit@5, and 0.0% superseded-first exposure in ablation.

Per-stage profiling across all 68 diagnostic runs clarifies the exact latency–precision trade-off behind this accuracy peak: query parsing (0.68 ms P50) and RRF fusion (0.64 ms P50) contribute negligible overhead, sparse search requires 134.30 ms, and ChromaDB BGE lookup requires 236.74 ms, whereas MiniLM cross-encoder pairwise scoring accounts for 1,905.15 ms (83.6%) of the 2,279.44 ms P50 stage sum (overall mean 2,594.88 ms, P95 4,705.97 ms). Consequently, exposing an interactive reranker=off mode enables buyers requiring rapid triage to operate at 347.26 ms median latency while reserving full cross-encoder accuracy for deep procurement verification.


### 6.3 Citation Grounding & Negative Rejection Diagnostics

Safety measurements evaluate faithfulness and calibration alongside pure ranking metrics. Across 33 covered recommend-mode answers containing 176 total standard citations, deterministic ExtractiveGenerator synthesis recorded 0.0% invalid citations (0 of 176 unresolvable) and 0.0% superseded standard exposure (0 outdated editions recommended ahead of replacements), confirming that strict post-processing gates prevent silent citation errors under offline execution. When unfiltered main-run diagnostic retrieval temporarily suspended edition prioritization across noisy passages, a single case (3.0%) retrieved an older revision first, directly justifying _current_edition_first() promotion in production recommend endpoints.

Crucially, evaluating the 12 out-of-scope negative rejection queries surfaced an explicit calibration finding: raw RRF fusion scores exhibited noticeable distribution overlap between domain-relevant tail queries (min positive RRF score = 0.0177) and unrelated non-engineering prompts (max negative RRF score = 0.0388, observed on an unrelated recipe query partially overlapping food packaging terminology), causing a naive threshold gate to record 0/12 rejections. Rather than tuning fragile arbitrary score cutoffs onto test cases, this finding identifies learned binary out-of-domain classification prior to RRF fusion as a concrete improvement avenue.


### 6.4 Automated Suite & Browser Validation (Table IX)

Multi-layer regression testing validates both individual code invariants and complete full-stack web interactions. Both offline deterministic verification and live cloud LLM generation (configured via local ignored .env using Groq openai/gpt-oss-120b) completed with zero failures across 515 total backend test cases and 58 frontend unit and render specifications. Table IX consolidates observed automated verification counts, followed by stratified retrieval performance (Table X) and SI unit conversion / compliance grading thresholds (Table XI).


**TABLE IX — Verification Suite Test Execution Summary**

| Test Suite & Execution Mode | Target Verification Scope | Observed Execution Outcome |
|---|---|---|
| Backend Deterministic Pytest (-m 'not live_llm') | IS parsing, schema cleaners, BM25/RRF fusion, QCO audit tiers, SI unit normalization, UNKNOWN grade caps, tender RAG candidates, binary DOCX/PDF exports, API boundary errors. | 512 passed, 3 deselected (live_llm), 0 failed (166.64 s). |
| Backend Live Cloud LLM Pytest (-m 'live_llm') | End-to-end /api/v1/recommend Groq synthesis vs. extractive fallback and live model citation guard invariants. | 3 passed, 512 deselected, 0 failed (138.20 s). |
| Frontend Vitest, TypeScript, ESLint & Build | Format/canonical dedupe (27), API & /recommend/pdf FormData upload (13), component rendering & neutral NOT_APPLICABLE badges (18), tsc, lint, Next build. | 58/58 Vitest passed, 0 TypeScript errors, 0 ESLint warnings, 16 static pages built. |
| Headless Chromium E2E Audit (1440x900 & 390x844) | All 12 routes desktop & mobile responsiveness, accessibility A+ font scaling, live /docs proxy, /recommend/pdf flow, UNKNOWN compliance cap, tender matrix. | HTTP 200 across all visited routes, 0 console/page errors, 0 horizontal overflow. |


**TABLE X — Difficulty and Engineering Sector Retrieval Performance Breakdown**

| Benchmark Stratum | Total Queries | Covered Queries | Covered Hit@1 | Covered Hit@5 | Covered MRR@5 | Exact Edition |
|---|---|---|---|---|---|---|
| Difficulty: Easy (Direct Product) | — | 11 | 81.8% | 90.9% | 0.8409 | — |
| Difficulty: Medium (Trade Terms) | — | 18 | 55.6% | 77.8% | 0.6204 | — |
| Difficulty: Hard (Implicit Semantic) | — | 4 | 50.0% | 75.0% | 0.5625 | — |
| Sector: Cement & Concrete | 13 | 10 | 60.0%* | 90.0% | 0.6833* | 90.0% |
| Sector: Structural Steel | 13 | 8 | 75.0%* | 87.5% | 0.7917* | 87.5% |
| Sector: Electrical & Electronics | 14 | 5 | 40.0%* | 80.0% | 0.5000* | 60.0% |
| Sector: Water & Sanitation | 10 | 8 | 62.5%* | 62.5% | 0.6250* | 62.5% |
| Sector: Masonry / Plumbing (Thin) | 6 | 2 / 0 | — | 100.0% / 0.0% | — | 100.0% / 0.0% |

*Note on Table X sector metrics: Overall end-to-end sector rates reported in evaluation telemetry count uncovered queries cleanly in denominators (e.g., Cement & Concrete 46.15% end-to-end Hit@1 across n=13 vs. 90.0% covered Hit@5 across n=10; Plumbing & Sanitation n=3 contained 0 covered target standards within the 1,000-standard partition, highlighting targeted corpus expansion priorities).


**TABLE XI — Representative SI Unit Conversions and Deterministic Compliance Thresholds**

| Domain / Dimension | Parsed Input Examples | Base Unit Scaling Factor alpha(u) | Conjunctive Grading Rule Summary |
|---|---|---|---|
| Electrical Potential & Power | 1.1 kV -> 1100.0 V; 250 mV -> 0.25 V; 5.5 kW -> 5500.0 W | V (x1, kV x1000, mV x0.001); W (x1, kW x1000) | Exact/tolerance comparison; missing parameter -> UNKNOWN. |
| Pressure & Mechanical Force | 43 MPa -> 4.3e7 Pa; 10 bar -> 1.0e6 Pa; 12 kN -> 12000 N | Pa (kPa x1000, bar x1e5, MPa x1e6); N (kN x1000) | Verifies compressive strength, hydrostatic pressure ratings. |
| Linear Dimensions & Mass | 2.5 cm -> 25.0 mm; 1.2 m -> 1200.0 mm; 500 g -> 0.5 kg | mm (cm x10, m x1000); kg (g x0.001, tonne x1000) | Supports pipe diameters, tolerances, and conductor cross-sections. |
| Ingress Protection (IP) | IP66 vs. min IP65 -> Solid 6 >= 6, Liquid 6 >= 5 (PASS); IPX6 -> Sol UNKNOWN | Tuple comparison (d_solid, d_liquid); 'X' = Unspecified | PASS only when both digits satisfy; FAIL if either below; UNKNOWN if 'X'. |
| Grade Bands & Hard Caps | S_c >= 0.90 (FULLY COMPLIANT) down to < 0.50 (NON-COMPLIANT) | S_c = 0.7 M + 0.2 C + 0.1 F | Missing QCO -> NON-COMPLIANT; Seed QCO or any UNKNOWN -> blocks FULLY COMPLIANT. |


### 6.5 UI & Compliance Workflow Case Studies

Figures 6 through 9 present verified desktop captures of the primary portal interfaces under 1440x900 live operation, demonstrating consistent public-sector visual hierarchy, breadcrumb orientation, typography scaling controls, grounded citation badges, explicit UNKNOWN grade-capping warnings, and deduplicated standard metadata tables free of HTML scraping markup.


![Fig. 6. Institutional Portal Overview & Search Landing Page (Desktop 1440px)](../evidence/screenshots_ux4g/home_desktop.png)
*Fig. 6. Institutional Portal Overview & Search Landing Page (Desktop 1440px)*


![Fig. 7. Search, Product PDF Recommendation & Citation Verification View](../evidence/screenshots_ux4g/search_desktop.png)
*Fig. 7. Search, Product PDF Recommendation & Citation Verification View*


![Fig. 8. Deterministic Product Compliance & UNKNOWN Grade Capping View](../evidence/screenshots_ux4g/compliance_desktop.png)
*Fig. 8. Deterministic Product Compliance & UNKNOWN Grade Capping View*


![Fig. 9. Deduplicated Canonical Indian Standards Catalogue](../evidence/screenshots_ux4g/standards_desktop.png)
*Fig. 9. Deduplicated Canonical Indian Standards Catalogue*

To complement qualitative portal walkthroughs, Figures 10 through 14 synthesize quantitative system measurements computed directly from the curated corpus, verified QCO registry, 6-way ablation telemetry, CPU stage timings, and automated regression suites. Figure 10 maps all 1,000 deduplicated standards across the 16 cleaned BIS technical divisions, illustrating that all 180 superseded editions sit inside the historical General partition while domain-specific councils such as Civil Engineering (137), Chemical (102), Mechanical Engineering (94), and Electrotechnical (81) hold exclusively current records.


![Fig. 10. Curated Canonical Standards Distribution Across 16 Engineering Divisions (n = 1,000)](./figures/fig10_corpus_division_distribution.png)
*Fig. 10. Curated Canonical Standards Distribution Across 16 Engineering Divisions (n = 1,000)*


![Fig. 11. Audited Quality Control Order (QCO) Evidence States and Ministry Concentration (n = 44)](./figures/fig11_qco_evidence_distribution.png)
*Fig. 11. Audited Quality Control Order (QCO) Evidence States and Ministry Concentration (n = 44)*

Figure 11 summarizes regulatory evidence dispersion across the 44-entry QCO verification store: 33 records carry verified active Gazette orders (led by 22 entries under DPIIT and 5 under the Ministry of Steel), while 11 explicitly typed boundary records prevent voluntary, superseded, absent, or ambiguous entries from masquerading as verified statutory mandates. Figures 12 and 13 visualize the multi-retriever ablation curve and CPU execution cost trade-offs: full RRF plus MiniLM reranking reaches peak Hit@5 (81.8%) and MRR@5 (0.6869), whereas disabling reranking eliminates 1,905.15 ms of CPU inference overhead for sub-second interactive triage.


![Fig. 12. 6-Way Retrieval Ablation Metrics Comparison Over Covered Queries (n = 33 / 56)](./figures/fig12_ablation_metrics_comparison.png)
*Fig. 12. 6-Way Retrieval Ablation Metrics Comparison Over Covered Queries (n = 33 / 56)*


![Fig. 13. Retrieval Latency vs. Top-5 Recall Trade-Off and Stage Duration Breakdown](./figures/fig13_latency_vs_recall_tradeoff.png)
*Fig. 13. Retrieval Latency vs. Top-5 Recall Trade-Off and Stage Duration Breakdown*


![Fig. 14. Verified Automated Regression Suite Coverage (573 Passing Test Cases)](./figures/fig14_verification_test_coverage.png)
*Fig. 14. Verified Automated Regression Suite Coverage (573 Passing Test Cases)*

Finally, Figures 15 and 16 inspect runtime analytics and tender compliance workflows: Figure 15 displays live division distribution charts alongside transparent reconciliation of 1,000 canonical knowledge-base records versus 1,953 unmerged rows on the system dashboard, while Figure 16 shows structured TenderMatrixView evaluation surfacing clause requirements, semantic RAG candidate standards, neutral muted NOT_APPLICABLE badges, and DOCX/PDF report export actions.


![Fig. 15. Analytics Dashboard Showing Corpus Division Charts and Runtime Service Health](../evidence/screenshots/dashboard_desktop.png)
*Fig. 15. Analytics Dashboard Showing Corpus Division Charts and Runtime Service Health*


![Fig. 16. Tender Document Analyzer Interface and Compliance Matrix Generation View](../evidence/screenshots/upload_desktop.png)
*Fig. 16. Tender Document Analyzer Interface and Compliance Matrix Generation View*


---

## CHAPTER 7 — DEPLOYMENT


### 7.1 Prerequisites & Environment Configuration

Deploying the complete BIS AI Standards Engine requires Python 3.11 or newer (verified under Python 3.14.4), Node.js 18+ with npm, and approximately 2.5 GB of local storage for ChromaDB index files, extracted passage JSONL data, and cached HuggingFace BGE/MiniLM model weights. Configuration templates ship via environment example files specifying data and store locations (BIS_DATA_DIR pointing to the corpus root, BIS_STORE_DIR pointing to vector_store/), dense embedder identifier (BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5 for semantic search or 'hash' for lightweight lexical unit testing), reranker toggle policy (BIS_RERANKER=auto|off), and optional LLM parameters (BIS_RAG_LLM=auto, GROQ_API_KEY, LLM_MODEL, LLM_BASE_URL).

Runtime configuration automatically populates unset environment variables from local version-control-excluded .env files during non-test FastAPI and CLI bootstrapping via load_local_env(), while respecting explicit shell environment overrides cleanly. If external cloud LLM API keys are omitted, no manual code edit is required: SelectGenerator seamlessly routes /recommend and /chat synthesis through deterministic ExtractiveGenerator.


### 7.2 Backend FastAPI Startup & Health Diagnostics

Backend services start via ASGI execution (python -m uvicorn bis_api.main:app --host 127.0.0.1 --port 8000 with source path referencing bis_scraper/src) or through unified platform startup scripts (PowerShell start.ps1 and batch start.bat) which load local .env settings cleanly without hardcoded secrets. During startup lifespan initialization, operators can verify structural corpus integrity offline via the CLI health command (python -m bis_rag doctor), confirming real corpus provenance, 1,000 canonical standards (1,953 merged in-memory rows), 24,353 active chunks, ChromaDB embedding fingerprint 7d4854ea0228b5cf across 25,371 vectors, 44 QCO entries, and active LLM status, mirrored over HTTP at /api/v1/health.


### 7.3 Frontend Build, Proxy & Accessibility Readiness

Inside the frontend workspace (bis_web/), executing npm install, npm run build, and npm run start compiles and serves all 16 App Router routes cleanly on port 3000. Client modules call relative /api/v1/* paths exclusively; Next.js server rewrites forward /api/v1/:path*, /healthz, /docs, /redoc, and /openapi.json dynamically to API_PROXY_TARGET (defaulting to http://127.0.0.1:8000). This proxy layer removes cross-origin CORS failure risks across local workstations, tunneled previews, and containerized reverse proxies alike while guaranteeing zero client-side key leakage.


### 7.4 Hardware Requirements & Scaling Considerations

Runtime resource profiles vary sharply depending on whether dense neural embeddings and cross-encoder reranking run simultaneously in CPU RAM. Table XII contrasts the three validated operational profiles supported natively by the backend configuration flags.


**TABLE XII — Hardware Sizing, Latency Modes, and Deployment Environment Profiles**

| Deployment Mode | Configuration Settings | RAM / CPU Profile | Median Latency & Functional Behavior |
|---|---|---|---|
| Full Production Hybrid Profile | BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5, BIS_RERANKER=auto, BIS_BACKEND=chroma | 4+ CPU cores, 16 GB RAM recommended (~2.5 GB disk for vectors & caches) | ~2,226 ms P50 retrieval; peak accuracy (63.6% Hit@1, 81.8% Hit@5, 0.6869 MRR@5). |
| Low-Latency Hybrid Profile | BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5, BIS_RERANKER=off, BIS_BACKEND=chroma | 4 CPU cores, 8 GB minimum RAM | ~347 ms P50 retrieval; eliminates MiniLM CPU bottleneck while retaining 60.6% Hit@1 & 72.7% Hit@5. |
| Minimal Offline / CI Verification Profile | BIS_RAG_EMBEDDER=hash, BIS_RERANKER=lexical, BIS_RAG_LLM=extractive | 2 CPU cores, 2–4 GB RAM (zero transformer weight downloads) | < 50 ms synthetic test turnaround; preserves 100% of deterministic compliance & parser verification. |


### 7.5 Version Control & Repository Structure

From a software engineering maintainability standpoint, the project cleanly separates application source modules (backend services under bis_scraper/, web frontend under bis_web/), structured seed metadata (merged/, semantic/, data/), high-volume regenerable corpora (rag/chunked_documents.jsonl, vector_store/), and engineering evaluation artifacts. Strict .gitignore exclusion rules prevent sensitive local .env credential files, Node/Python virtual environments, bytecode caches, and gigabyte-scale binary caches from contaminating versioned source history, while deterministic CLI build commands enable complete vector-index reconstruction from text chunks on clean deployments.


---

## CHAPTER 8 — CONCLUSION & FUTURE WORK


### 8.1 Conclusion

This B.Tech. Major Project engineered, evaluated, and hardened the BIS AI Standards Engine—demonstrating that regulatory procurement automation becomes trustworthy only when high-recall semantic retrieval is tightly constrained by deterministic engineering logic and strict provenance rules. Across 1,000 deduplicated canonical Indian Standards, 24,353 active passages, and 44 QCO verification entries, combining BM25Okapi lexical lookup, TF-IDF, exact IS designation parsing, and BAAI/bge-base-en-v1.5 ChromaDB vectors via Reciprocal Rank Fusion (k=60) and cross-encoder reranking resolved trade-terminology mismatches effectively (reaching 81.8% covered Hit@5 and 0.6869 MRR@5) while preserving 0.0% recommend-mode superseded exposure and 0.0% invalid extractive citations.

Crucially, the system establishes a clean neuro-symbolic boundary separating language fluency from regulatory judgment. Quantitative specifications are parsed, scaled to base SI units, evaluated across two-digit ingress protection bounds, and audited via explicit PASS/FAIL/UNKNOWN/NOT_APPLICABLE statuses where any unresolved UNKNOWN requirement prevents issuing a FULLY COMPLIANT verdict. Coupled with direct Product PDF uploads, tender document matrix generation, Word and ReportLab PDF evidence reports, and an accessible institutional Next.js interface verified across 573 combined automated backend and frontend test cases, the prototype establishes a reproducible architectural reference for AI-assisted Indian procurement analysis.


### 8.2 Current Limitations

Honest engineering appraisal requires delineating active prototype boundaries clearly so evaluators and procurement personnel understand when external human review remains mandatory. Table XIII summarizes the core structural, algorithmic, and operational constraints of the current release.


**TABLE XIII — Consolidated System Boundaries, Quantitative Limits, and Mitigation Status**

| Boundary Dimension | Observed Technical Limit | Current Prototype Mitigation & Impact |
|---|---|---|
| Curated Corpus Coverage | 1,000 canonical Indian Standards (~4.5% of the full historical ~22,025 BIS catalog); 23 of 56 benchmark queries fall outside covered subset. | Separates covered metrics (81.8% Hit@5) from end-to-end totals (48.2% Hit@5); notifies buyers cleanly when queries fall outside partition scope. |
| Static QCO Regulatory Registry | 44 curated static audit entries bundled at build time rather than live Ministry Gazette polling feeds. | Separates VERIFIED (33) from NOT_APPLICABLE (6), SUPERSEDED (2), NOT_FOUND (2), AMBIGUOUS (1) & SEED tiers; blocks FULLY COMPLIANT on seed tier. |
| Selectable PDF Text Layer Assumption | Scanned raster tender PDFs without embedded character streams yield zero readable text cleanly without OCR substitution. | Detects blank image-only payloads explicitly and returns descriptive HTTP 422 guidance rather than computing compliance on empty text. |
| Unnormalized RRF Rejection Overlap | Raw RRF scores overlap between long-tail domain queries (min 0.0177) and unrelated queries (max 0.0388), giving 0/12 naive threshold rejections. | Retains out-of-scope diagnostic reporting cleanly inside benchmark evaluation rather than shipping brittle score cutoffs. |
| CPU Cross-Encoder Turnaround | MiniLM cross-encoder reranking requires 1,905.15 ms P50 on CPU (83.6% of total 2,279.44 ms retrieval latency). | Provides one-click reranker=off fast mode reducing median turnaround to 347.26 ms alongside pre-warmed startup indices. |


### 8.3 Future Scope & Roadmap

Building directly on observed empirical diagnostics and system boundaries, four high-impact engineering extensions form the future research roadmap:

- **1. Multi-Division Corpus Scaling & Gazette QCO Synchronization:** Expand canonical standard ingestion systematically beyond the initial 1,000-standard subset—prioritizing high-frequency civil, luminaire, and electrical missing families (such as IS 10322, IS 12269, IS 1554, and IS 7098)—paired with automated differential ingestion pipelines tracking official BIS Gazette Quality Control Order amendments.
- **2. Calibrated Out-of-Scope Query Gate:** Train a lightweight supervised binary domain classifier or calibrated bi-encoder cosine margin detector ahead of RRF fusion to decline unrelated off-domain queries reliably without degrading borderline procurement recall.
- **3. Confidence-Gated Hybrid OCR & Tabular Schedule Recovery:** Integrate table-aware document layout analysis and confidence-gated OCR for legacy scanned Indian municipal tenders, routing low-confidence OCR spans explicitly into UNKNOWN verification slots rather than assuming character fidelity.
- **4. Bilingual Hindi–English Cross-Lingual Retrieval:** Extend query normalization and dense multilingual representations to map Hindi and mixed Hindi–English regional public tender schedules reliably onto canonical English BIS specifications.

---

## REFERENCES

[1] Bureau of Indian Standards Act, 2016, Act No. 11 of 2016, Parliament of India, Gazette of India, Mar. 2016.

[2] G. V. Cormack, C. L. A. Clarke, and S. Büttcher, "Reciprocal rank fusion outperforms condorcet and individual rank learning methods," in Proc. 32nd Int. ACM SIGIR Conf. Res. Develop. Inf. Retr. (SIGIR), Boston, MA, USA, 2009, pp. 758–759.

[3] Y. Gao, Y. Xiong, X. Gao, K. Jia, J. Pan, Y. Bi, Y. Dai, J. Sun, Q. Guo, M. Wang, and H. Wang, "Retrieval-augmented generation for large language models: A survey," arXiv preprint arXiv:2312.10997, 2023.

[4] Z. Ji, N. Lee, R. M. Frieske, T. Yu, D. Su, Y. Xu, E. Ishii, Y. J. Bang, A. Madotto, and P. Fung, "Survey of hallucination in natural language generation," ACM Comput. Surv., vol. 55, no. 12, Art. no. 248, 2023.

[5] V. Karpukhin, B. Oğuz, S. Min, P. Lewis, L. Wu, S. Edunov, D. Chen, and W.-T. Yih, "Dense passage retrieval for open-domain question answering," in Proc. Conf. Empirical Methods Natural Lang. Process. (EMNLP), 2020, pp. 6769–6781.

[6] P. Lewis, E. Perez, A. Piktus, F. Petroni, V. Karpukhin, N. Goyal, H. Küttler, M. Lewis, W.-T. Yih, T. Rocktäschel, S. Riedel, and D. Kiela, "Retrieval-augmented generation for knowledge-intensive NLP tasks," in Adv. Neural Inf. Process. Syst. (NeurIPS), vol. 33, 2020, pp. 9459–9474.

[7] R. Nogueira and K. Cho, "Passage re-ranking with BERT," arXiv preprint arXiv:1901.04085, 2019.

[8] S. Robertson and H. Zaragoza, "The probabilistic relevance framework: BM25 and beyond," Found. Trends Inf. Retr., vol. 3, no. 4, pp. 333–389, 2009.

[9] G. Salton and C. Buckley, "Term-weighting approaches in automatic text retrieval," Inf. Process. Manage., vol. 24, no. 5, pp. 513–523, 1988.

[10] S. Xiao, Z. Liu, P. Zhang, N. Muennighoff, D. Lian, and J.-Y. Nie, "C-Pack: Packaged resources to advance general Chinese embedding," in Proc. 47th Int. ACM SIGIR Conf. Res. Develop. Inf. Retr. (SIGIR), 2024 (arXiv:2309.07597).

[11] J. Zhang and N. M. El-Gohary, "Semantic NLP-based information extraction from construction regulatory documents for automated compliance checking," J. Comput. Civ. Eng., vol. 30, no. 2, Art. no. 04015014, Mar. 2016, doi: 10.1061/(ASCE)CP.1943-5487.0000346.


---

## APPENDICES


### Appendix A: Approved Project Synopsis Summary

Project Title: "AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications". Submitted in the Department of Information Technology, Acropolis Institute of Technology and Research, Indore (affiliated to Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal, Academic Session 2026–2027).

Approved Proposal Synopsis Overview: The approved Major Project synopsis establishes four tightly integrated engineering pillars designed to mitigate manual standard misidentification and generative hallucination risks in Indian procurement workflows: (1) Curated Standards Corpus Engineering uniting 1,000 canonical BIS specifications (820 current, 180 superseded across 16 technical divisions) and 24,353 passage chunks with explicit HTML artifact sanitization; (2) Hybrid Retrieval & Grounded Advisory combining Okapi BM25, TF-IDF, exact IS parsing, and 768-dim BGE dense embeddings under Reciprocal Rank Fusion (k=60), cross-encoder reranking, current-edition prioritization, and offline extractive fallback checked against retrieved chunk IDs; (3) Deterministic Product & Tender Compliance Evaluation performing SI-unit normalization, IP rating tuple checks, conjunctive UNKNOWN grade capping, and six-state QCO verification across 44 audited Gazette entries; and (4) Public-Sector Accessibility Portal & Export Workflows built on Next.js with keyboard navigation, font-scale toggles, high contrast, and DOCX/PDF/HTML/CSV deliverables.


### Appendix B: Research Paper & Review Paper Deliverables

Two standalone scholarly manuscripts prepared alongside software engineering execution document the empirical experiments and theoretical survey foundations of the BIS AI Standards Engine in standard IEEE two-column formatting:

**1. Original Research Paper Summary —** Title: "BIS AI Standards Engine: Hybrid Retrieval Fusion, Citation Grounding, and Deterministic Compliance Evaluation for Indian Procurement Specifications." Abstract & Key Findings: Evaluates four-channel hybrid search over the curated 1,000-standard corpus across a live 6-way ablation protocol (68 procurement and negative rejection queries). Demonstrates empirically that combining sparse BM25 with 768-dimensional BGE dense search via RRF (k=60) and MiniLM cross-encoder reranking improves covered Top-1 precision from 57.6% to 63.6% and Top-5 recall from 72.7% to 81.8% (MRR@5 = 0.6869) while eliminating invalid extractive citations (0/176) and superseded recommendation leaks (0.0%), paired with explicit analysis of cross-encoder CPU latency and raw RRF negative-rejection score overlap.

**2. Literature Review Paper Summary —** Title: "A Comprehensive Review of Hybrid Information Retrieval, Citation-Grounded RAG, and Automated Compliance Checking for Indian Procurement Standards." Survey Scope & Identified Research Gaps: Synthesizes a comparative taxonomy spanning classical sparse term-weighting ([8], [9]), dense bi-encoders and cross-encoders ([5], [7], [10]), scale-invariant RRF fusion ([2]), Retrieval-Augmented Generation and hallucination prevention ([3], [4], [6]), deterministic regulatory NLP rules ([11]), and the Bureau of Indian Standards Act, 2016 ([1]). Identifies five structural research gaps motivating hybrid neuro-symbolic procurement architecture: supersession-blind rankings, alphanumeric code confusion, epistemic collapse between UNKNOWN and PASS, conflation of generative fluency with QCO status, and offline public-sector operational resilience.


### Appendix C: Guide Interaction Log Template (External & Internal Mentors)

The structured evaluation record below documents mandatory departmental review milestones overseen by the External Mentor, Internal Mentor, and Project In-charge during Major Project execution.


**APPENDIX TABLE — Mentor Review & Interaction Sign-Off Log (For Academic Record)**

| Review Milestone | Discussion Focus & Academic Assessment Criteria | Reviewing Faculty / Mentor | Signature & Date |
|---|---|---|---|
| Review 1 — Synopsis Approval | Procurement problem definition, curated corpus boundaries, QCO tier design & measurable objectives. | Miss Anushka Joshi / Prof. Deepak Singh Chouhan | [To be signed on evaluation] |
| Review 2 — System Architecture | Use Case, Class, Sequence, Data Flow & State diagrams, REST API contracts & security boundaries. | Miss Anushka Joshi / Prof. Deepak Singh Chouhan | [To be signed on evaluation] |
| Review 3 — Prototype Demonstration | Hybrid retrieval ablation evaluation, citation grounding checks, UNKNOWN grade cap & accessible UI walkthrough. | Miss Anushka Joshi / Prof. Deepak Singh Chouhan | [To be signed on evaluation] |
| Review 4 — Final Major Project Evaluation | Formatted Major Project report, scholarly papers, presentation decks, test suite validation & viva defense. | Prof. Pawan Kumar Gupta | [To be signed on evaluation] |


### Appendix D: User Manual & Installation Quick Reference

1. System Prerequisites & Environment Initialization: Deployment requires Python 3.11+ (tested on Python 3.14.4), Node.js 18+, and roughly 2.5 GB disk space for persistent ChromaDB collections and cached BAAI/bge-base-en-v1.5 / MiniLM weights. Copy the environment configuration template into a local .env file and configure BIS_DATA_DIR (corpus root), BIS_STORE_DIR (vector_store/), BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5, and optional GROQ_API_KEY / LLM_MODEL settings (omitting cloud keys activates deterministic ExtractiveGenerator fallback cleanly). Launch the FastAPI service on port 8000 (uvicorn bis_api.main:app) and compile/start the Next.js portal inside bis_web/ (npm install && npm run build && npm run start -- -p 3000), or execute the unified startup launcher from the project root. Verify readiness offline via python -m bis_rag doctor.

2. End-User Portal Operating Workflows: (a) Accessibility Toolbar: Use the top utility strip for keyboard Skip-to-Main navigation, A-/A/A+ text sizing, and High Contrast mode. (b) Standards Search & AI Recommendation (/search & /chat): Submit free-text specifications or standard numbers, or upload a selectable-text Product Specification PDF (<= 10 MB) to inspect extracted IS codes, division filters, reranker Auto/Off toggles, citation grounding badges, and Word/PDF advisory downloads; visit /chat for multi-turn verification Q&A and quality feedback. (c) Product Compliance Check (/compliance): Select or auto-detect sector, enter product ratings (voltage, pressure, dimensions, IP rating) and declared IS standards, inspect independent PASS/FAIL/UNKNOWN/NOT_APPLICABLE and QCO tables along with grade-capping banners, and export HTML Gap Reports. (d) Tender Analyzer (/upload): Upload PDF, DOCX, or TXT tenders or paste clauses to review segmented obligations, hybrid RAG candidate standards, neutral NOT_APPLICABLE badges, and formatted Word/PDF compliance matrices. (e) Catalogue, Reports & Dashboard (/standards, /reports, /dashboard): Filter 1,000 canonical standards across 16 cleaned divisions, export CSV datasets, inspect session run archives, and review live division telemetry.

