"""
Diagram 5: Level 1 Data Flow Diagram (04_data_flow)
Spacious 4-layer grid (20.0 x 13.8) with wide inter-layer corridors so flow labels never touch headings.
"""
import sys
sys.path.insert(0, r"D:\Major\docs\architecture\sources")
from diagram_kit import *
import matplotlib.patches as patches

fig, ax = new_canvas(
    20.0, 13.8,
    "Level 1 Data Flow Diagram — BIS AI Standards Engine",
    "External Entities, Core Transformation Processes (P1–P5), Data Stores (D1–D4) & Output Sinks",
    title_sz=21.5, sub_sz=13.5,
)

# Layer bands with generous vertical gaps between bands for flow labels!
group_box(ax, 0.35, 10.65, 19.30, 1.95, "External Entities", fc="#F8FAFC", ec=GREY_LINE, label_col=NAVY, label_sz=14.8)
group_box(ax, 0.35, 6.45, 19.30, 3.30, "Core Processes (P1 – P5)", fc="#EFF6FF", ec="#BFDBFE", label_col=BLUE, label_sz=14.8)
group_box(ax, 0.35, 2.75, 19.30, 2.85, "Data Stores (D1 – D4)", fc=ORANGE_BG, ec="#FED7AA", label_col=ORANGE, label_sz=14.8)
group_box(ax, 0.35, 0.35, 19.30, 1.75, "Outputs & Portal Views", fc=GREEN_BG, ec="#BBF7D0", label_col=GREEN, label_sz=14.8)


def ext_box(x, y, w, h, title, sub):
    patch = patches.Rectangle((x, y), w, h, facecolor=NAVY, edgecolor="#09213E", linewidth=1.6, zorder=3)
    ax.add_patch(patch)
    ax.text(x + w / 2, y + h * 0.64, title, ha="center", va="center", fontsize=12.8, fontweight="bold", color=WHITE, family=FONT, zorder=4)
    ax.text(x + w / 2, y + h * 0.26, sub, ha="center", va="center", fontsize=10.5, color="#CBD5E1", family=FONT, zorder=4)


def store_box(x, y, w, h, title, sub):
    ax.add_patch(patches.Rectangle((x, y), w, h, facecolor=WHITE, edgecolor=ORANGE, linewidth=1.6, zorder=3))
    ax.add_patch(patches.Rectangle((x, y), 0.20, h, facecolor=ORANGE, edgecolor=ORANGE, zorder=4))
    ax.text(x + 0.26 + (w - 0.26) / 2, y + h * 0.68, title, ha="center", va="center", fontsize=12.5, fontweight="bold", color=ORANGE, family=FONT, zorder=4)
    ax.text(x + 0.26 + (w - 0.26) / 2, y + h * 0.28, sub, ha="center", va="center", fontsize=10.5, color=SLATE, family=FONT, zorder=4, linespacing=1.25)


# Top: External Entities
ext_box(0.65, 10.90, 4.25, 1.15, "External Source Data", "Curated BIS Records + Standards Texts")
ext_box(5.45, 10.90, 4.35, 1.15, "Procurement Officer", "Query / Tender Document (PDF/DOCX/TXT)")
ext_box(10.35, 10.90, 4.10, 1.15, "External QCO Table", "qco_verified_database.json")
ext_box(15.00, 10.90, 4.35, 1.15, "Optional LLM API", "(Groq / OpenAI-compatible)")

# Middle: Processes P1-P5
rect_box(ax, 0.55, 7.05, 3.45, 1.85, "P1: Ingestion & Loader", "BisData + BM25Index +\nChromaVectorStore", fc=WHITE, ec=BLUE, title_sz=12.5, sub_sz=10.8, radius=0.16)
rect_box(ax, 4.35, 7.05, 3.45, 1.85, "P2: Query & Doc Parser", "QueryProcessor + doc_reader\n+ tender_extractor", fc=WHITE, ec=BLUE, title_sz=12.5, sub_sz=10.8, radius=0.16)
rect_box(ax, 8.15, 7.05, 3.55, 1.85, "P3: Hybrid Search & RRF", "BM25 + TF-IDF + BGE Dense\n+ Cross-Encoder Reranker", fc=WHITE, ec=BLUE, title_sz=12.5, sub_sz=10.8, radius=0.16)
rect_box(ax, 12.05, 7.05, 3.60, 1.85, "P4: Compliance Engine", "Unit Normalizer + Supersession\n+ QCO State Check", fc=WHITE, ec=BLUE, title_sz=12.5, sub_sz=10.8, radius=0.16)
rect_box(ax, 16.00, 7.05, 3.40, 1.85, "P5: Advisory & Exporter", "RAGPipeline + report_builder\n+ tender_report_builder", fc=WHITE, ec=BLUE, title_sz=12.5, sub_sz=10.8, radius=0.16)

# Data Stores D1-D4
store_box(0.55, 3.05, 4.85, 1.85, "D1: Standards Metadata", "merged_standards.json & knowledge_base.json\n(1,000 canonical IS / 16 divisions)")
store_box(5.75, 3.05, 5.15, 1.85, "D2: Retrieval Indexes", "chunked_documents.jsonl & ChromaDB\n(24,353 active chunks / 24,371 BGE vec)")
store_box(11.25, 3.05, 4.45, 1.85, "D3: Verified QCO Store", "44 audited QCO entries\n(VERIFIED / N_A / SEED / etc.)")
store_box(16.05, 3.05, 3.35, 1.85, "D4: Feedback Log", "feedback.jsonl\n(Citation relevance)")

# Bottom: Output Sinks
rect_box(ax, 1.60, 0.55, 7.60, 1.05, "Next.js Web Portal Views", "(/search, /compliance, /upload, /standards, /dashboard)", fc=WHITE, ec=GREEN, title_col=GREEN, title_sz=13.0, sub_sz=11.0, radius=0.12)
rect_box(ax, 10.60, 0.55, 7.60, 1.05, "Formatted Reports", "(DOCX / PDF / CSV / HTML Gap Report)", fc=WHITE, ec=GREEN, title_col=GREEN, title_sz=13.0, sub_sz=11.0, radius=0.12)

# Clean Orthogonal Flows in open inter-layer corridors (y=10.22, y=6.05, y=2.42)
ortho_arrow(ax, [(2.28, 10.90), (2.28, 8.90)], col=NAVY, label="Schema validation", label_pos=(2.28, 10.22), label_sz=10.5)
ortho_arrow(ax, [(6.85, 10.90), (6.85, 9.98), (6.08, 9.98), (6.08, 8.90)], col=NAVY, label="Query / File upload", label_pos=(6.55, 10.25), label_sz=10.5)
ortho_arrow(ax, [(12.40, 10.90), (12.40, 9.65), (11.88, 9.65), (11.88, 4.90)], col=ORANGE, label="Audit state load", label_pos=(11.88, 6.02), label_sz=10.2)
ortho_arrow(ax, [(17.18, 10.90), (17.18, 8.90)], col=NAVY, dashed=True, label="Optional grounded text", label_pos=(17.18, 10.22), label_sz=10.5)

# User feedback -> D4 (far right lane x=19.50)
ortho_arrow(
    ax, [(8.95, 10.90), (8.95, 10.48), (19.50, 10.48), (19.50, 3.98), (19.40, 3.98)],
    col=SLATE, dashed=True,
    label="Helpful / unverified feedback", label_pos=(14.20, 10.48), label_sz=10.2,
)

# P1 -> D1, D2
ortho_arrow(ax, [(1.85, 7.05), (1.85, 4.90)], col=BLUE, label="Canonical IS", label_pos=(1.85, 6.02), label_sz=10.4)
ortho_arrow(ax, [(3.15, 7.05), (3.15, 6.02), (6.95, 6.02), (6.95, 4.90)], col=BLUE, label="Chunks & vectors", label_pos=(5.05, 6.02), label_sz=10.4)

# P2 -> P3, P4
ortho_arrow(ax, [(7.80, 8.05), (8.15, 8.05)], col=BLUE, label="Parsed\nquery", label_pos=(7.97, 8.58), label_sz=9.8)
ortho_arrow(ax, [(6.08, 7.05), (6.08, 6.68), (13.30, 6.68), (13.30, 7.05)], col=BLUE, label="Clauses & numeric requirements", label_pos=(9.85, 6.68), label_sz=10.4)

# D1 -> P3, OUT_UI
ortho_arrow(ax, [(4.20, 4.90), (4.20, 5.42), (9.45, 5.42), (9.45, 7.05)], col=ORANGE, label="Metadata & supersessions", label_pos=(6.85, 5.42), label_sz=10.2)
ortho_arrow(ax, [(4.10, 3.05), (4.10, 1.60)], col=GREEN, label="Deduplicated standards feed", label_pos=(4.10, 2.42), label_sz=10.4)

# D2 -> P3
ortho_arrow(ax, [(10.05, 4.90), (10.05, 7.05)], col=ORANGE, label="Lexical & vector\ncandidates", label_pos=(10.05, 6.02), label_sz=10.2)

# D3 -> P4
ortho_arrow(ax, [(13.85, 4.90), (13.85, 7.05)], col=ORANGE, label="QCO evidence state", label_pos=(13.85, 6.02), label_sz=10.2)

# P3 -> P5 (top lane above P4)
ortho_arrow(ax, [(9.92, 8.90), (9.92, 9.35), (16.70, 9.35), (16.70, 8.90)], col=BLUE, label="Ranked evidence passages", label_pos=(13.35, 9.35), label_sz=10.4)

# P4 -> P5 & OUT_UI
ortho_arrow(ax, [(15.65, 7.98), (16.00, 7.98)], col=BLUE)
ortho_arrow(ax, [(15.05, 7.05), (15.05, 5.32), (8.05, 5.32), (8.05, 1.60)], col=GREEN, label="ComplianceReport / Matrix", label_pos=(8.05, 2.42), label_sz=10.4)

# P5 -> OUT_UI & OUT_REP
ortho_arrow(ax, [(16.65, 7.05), (16.65, 2.42), (8.70, 2.42), (8.70, 1.60)], col=GREEN, label="Verified citations & summary", label_pos=(12.60, 2.42), label_sz=10.4)
ortho_arrow(ax, [(17.90, 7.05), (17.90, 1.60)], col=GREEN, label="DOCX / PDF streams", label_pos=(17.90, 2.42), label_sz=10.4)

save_all(fig, "04_data_flow")
