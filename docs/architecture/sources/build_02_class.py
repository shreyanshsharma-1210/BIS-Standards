"""
Diagram 2: UML Class Diagram (02_class_diagram)
A3-scale landscape canvas (23.0 x 15.8), large readable class boxes, attributes & methods,
and dedicated routing corridors so zero lines cross group headings or text.
"""
import sys
sys.path.insert(0, r"D:\Major\docs\architecture\sources")
from diagram_kit import *
import matplotlib.patches as patches

fig, ax = new_canvas(
    23.0, 17.2,
    "UML Class Diagram — BIS AI Standards Engine",
    "Grouped by Orchestration, Retrieval, RAG & Generation, Compliance & Tender Analysis, Data Models & Regulatory QCO",
    title_sz=22.0, sub_sz=13.5,
)

# Group boxes with generous top padding for headings and routing corridors between rows
group_box(ax, 0.35, 11.95, 5.85, 4.15, "A. Application & Orchestration", fc="#EFF6FF", ec="#BFDBFE", label_col=NAVY, label_sz=14.8)
group_box(ax, 6.60, 11.95, 7.20, 4.15, "B. Hybrid Retrieval", fc="#EFF6FF", ec="#BFDBFE", label_col=BLUE, label_sz=14.8)
group_box(ax, 14.20, 7.65, 8.45, 8.45, "C. RAG & Generation", fc="#F0FDF4", ec="#BBF7D0", label_col=GREEN, label_sz=14.8)
group_box(ax, 0.35, 0.45, 7.65, 10.95, "E. Data & Domain Models", fc=GREY_BG, ec=GREY_LINE, label_col=NAVY, label_sz=14.8)
group_box(ax, 8.40, 0.45, 5.45, 6.65, "F. Regulatory / QCO Data", fc=ORANGE_BG, ec="#FED7AA", label_col=ORANGE, label_sz=14.8)
group_box(ax, 14.25, 0.45, 8.40, 6.65, "D. Compliance & Tender Analysis", fc="#F0FDF4", ec="#BBF7D0", label_col=GREEN, label_sz=14.8)


def uml_class(x, y, w, h, name, attrs, methods, stereo="", ec=BLUE, hdr_bg=NAVY):
    ax.add_patch(patches.Rectangle((x, y), w, h, facecolor=WHITE, edgecolor=ec, linewidth=1.6, zorder=3))
    hdr_h = 0.66 if stereo else 0.48
    ax.add_patch(patches.Rectangle((x, y + h - hdr_h), w, hdr_h, facecolor=hdr_bg, edgecolor=ec, linewidth=1.6, zorder=4))
    if stereo:
        ax.text(
            x + w / 2, y + h - 0.19, f"<<{stereo}>>",
            ha="center", va="center", fontsize=10.5, fontstyle="italic", color="#E2E8F0", family=FONT, zorder=5,
        )
        ax.text(
            x + w / 2, y + h - 0.46, name,
            ha="center", va="center", fontsize=13.2, fontweight="bold", color=WHITE, family=FONT, zorder=5,
        )
    else:
        ax.text(
            x + w / 2, y + h - hdr_h / 2, name,
            ha="center", va="center", fontsize=13.2, fontweight="bold", color=WHITE, family=FONT, zorder=5,
        )

    body_h = h - hdr_h
    total_lines = max(1, len(attrs) + len(methods))
    attr_h = (body_h * (len(attrs) / total_lines) + 0.14) if (attrs and methods) else (body_h if attrs else 0.0)
    if attrs and methods:
        ax.plot([x, x + w], [y + h - hdr_h - attr_h, y + h - hdr_h - attr_h], color=ec, lw=1.1, zorder=4)
    if attrs:
        ax.text(
            x + 0.14, y + h - hdr_h - 0.10, "\n".join(attrs),
            ha="left", va="top", fontsize=11.0, color=INK, family=FONT, zorder=5, linespacing=1.28,
        )
    if methods:
        top_m = y + h - hdr_h - attr_h - 0.10
        ax.text(
            x + 0.14, top_m, "\n".join(methods),
            ha="left", va="top", fontsize=11.0, color=SLATE, family=FONT, zorder=5, linespacing=1.28,
        )


# A. AppServices
uml_class(
    0.60, 12.10, 5.35, 3.45, "AppServices",
    ["+settings: Settings", "+data: BisData", "+search: HybridSearch", "+pipeline: RAGPipeline", "+checker: ComplianceChecker"],
    ["+load() -> None", "+require_data() -> BisData", "+require_search() -> HybridSearch", "+require_pipeline() -> RAGPipeline", "+health() -> dict"],
    ec=NAVY, hdr_bg=NAVY,
)

# B. HybridSearch
uml_class(
    6.85, 12.10, 6.70, 3.45, "HybridSearch",
    ["+config: RetrievalConfig", "+chunk_index: BM25Index", "+standard_index: BM25Index"],
    ["+search(query, top_k, domain) -> SearchResponse", "+_bm25(level, q, k) -> list[Candidate]", "+_tfidf(q, k) -> list[Candidate]", "+_dense(level, q, k) -> list[Candidate]", "+_fuse(lists) -> list[SearchResult]", "+_current_edition_first(res) -> list[SearchResult]"],
    ec=BLUE, hdr_bg=BLUE,
)

# C. RAG & Generation
uml_class(
    14.50, 12.60, 7.85, 2.95, "RAGPipeline",
    ["+data: BisData", "+search: HybridSearch", "+generator: Generator", "+compliance: ComplianceChecker"],
    ["+build_context(results) -> tuple", "+build_user_prompt(q, ctx) -> str", "+answer(question, top_k) -> RAGAnswer"],
    ec=GREEN, hdr_bg=GREEN,
)
uml_class(
    15.70, 10.45, 5.55, 1.55, "Generator",
    [], ["+complete(system, user, max_tokens) -> str"],
    stereo="interface", ec=GREEN, hdr_bg="#166534",
)
uml_class(
    14.40, 7.85, 3.95, 2.05, "OpenAICompatibleGenerator",
    ["+model: str", "+base_url: str"],
    ["+complete(sys, usr, max_tok) -> str"],
    ec=GREEN, hdr_bg=BLUE,
)
uml_class(
    18.55, 7.85, 3.95, 2.05, "ExtractiveGenerator",
    [], ["+complete(sys, usr, max_tok) -> str"],
    ec=GREEN, hdr_bg=SLATE,
)

# E. Data & Domain Models
uml_class(
    0.60, 7.65, 7.15, 3.20, "BisData",
    ["+root: Path"],
    ["+standards() -> list[Standard]", "+chunks() -> list[Chunk]", "+resolve_designation(txt) -> Optional[Standard]", "+supersession(can) -> Optional[Supersession]", "+tfidf_index() -> Optional[SearchIndex]", "+divisions() -> list[str]", "+summary() -> dict"],
    ec=NAVY, hdr_bg=NAVY,
)
uml_class(
    0.60, 3.30, 3.45, 3.65, "Standard",
    ["+designation: str", "+canonical: str", "+title: str", "+division: str", "+committee: str", "+year: int", "+is_current: bool", "+superseded_by: str", "+is_compulsory: bool"],
    [], ec=BLUE, hdr_bg=BLUE,
)
uml_class(
    4.30, 3.75, 3.45, 3.20, "Chunk",
    ["+chunk_id: str", "+standard_id: str", "+designation: str", "+text: str", "+year: int", "+is_current: bool"],
    [], ec=BLUE, hdr_bg=BLUE,
)

# F. Regulatory / QCO Data
uml_class(
    8.65, 4.10, 4.95, 2.45, "QCODatabase",
    ["+source: str", "+verified: bool"],
    ["+lookup(desig) -> Optional[QCOEntry]", "+is_mandatory(desig) -> bool", "+for_sector(sec) -> list[QCOEntry]"],
    ec=ORANGE, hdr_bg=ORANGE,
)
uml_class(
    8.65, 0.80, 4.95, 2.45, "QCOEntry",
    ["+is_number: str", "+evidence_state: QCOEvidenceState", "+ministry: str", "+notification: str"],
    [], ec=ORANGE, hdr_bg=ORANGE,
)

# D. Compliance & Tender Analysis
uml_class(
    14.50, 4.10, 3.80, 2.45, "ComplianceChecker",
    ["+data: BisData", "+qco: QCODatabase"],
    ["+analyze(desc, stds, sec)", "+resolve(item)", "+_score(rep) / _grade(rep)"],
    ec=GREEN, hdr_bg=GREEN,
)
uml_class(
    18.60, 4.10, 3.80, 2.45, "TenderComplianceEngine",
    ["+data: BisData", "+qco: QCODatabase"],
    ["+analyze(tender, desc, sec)", "+_evaluate_requirement()", "+_compute_score_and_grade()"],
    ec=GREEN, hdr_bg=GREEN,
)
uml_class(
    14.50, 0.80, 3.80, 2.35, "TenderExtractionResult",
    ["+clauses: list[TenderClause]", "+requirements: list[TenderReq]", "+detected_standards: list[str]"],
    [], ec=SLATE, hdr_bg=SLATE,
)
uml_class(
    18.60, 0.80, 3.80, 2.35, "TenderComplianceMatrix",
    ["+compliance_score: float", "+overall_grade: str", "+evaluations: list[Eval]", "+standards_assessed: list"],
    [], ec=SLATE, hdr_bg=SLATE,
)

# Clean Orthogonal Relationships routed in dedicated corridors (y=7.30..7.48, y=11.55..11.75, x=8.15, x=14.00)
# AppServices -> BisData, HybridSearch, RAGPipeline, ComplianceChecker
ortho_arrow(ax, [(3.25, 12.10), (3.25, 10.85)], col=NAVY, lw=1.6)
ortho_arrow(ax, [(5.95, 13.80), (6.85, 13.80)], col=NAVY, lw=1.6)
ortho_arrow(ax, [(5.95, 14.65), (6.35, 14.65), (6.35, 11.70), (13.95, 11.70), (13.95, 14.10), (14.50, 14.10)], col=NAVY, lw=1.4)
ortho_arrow(ax, [(5.95, 12.75), (6.45, 12.75), (6.45, 11.55), (13.85, 11.55), (13.85, 7.45), (15.65, 7.45), (15.65, 6.55)], col=NAVY, lw=1.4)

# BisData -> Standard & Chunk
ortho_arrow(ax, [(2.32, 7.65), (2.32, 6.95)], col=BLUE, lw=1.5)
ortho_arrow(ax, [(6.02, 7.65), (6.02, 6.95)], col=BLUE, lw=1.5)

# RAGPipeline -> HybridSearch, Generator, ComplianceChecker
ortho_arrow(ax, [(14.50, 13.65), (13.55, 13.65)], col=GREEN, lw=1.6)
ortho_arrow(ax, [(18.45, 12.60), (18.45, 12.00)], col=GREEN, lw=1.6)
ortho_arrow(ax, [(14.50, 13.05), (14.05, 13.05), (14.05, 5.45), (14.50, 5.45)], col=GREEN, lw=1.4)

# Generators implement <<interface>> Generator
ortho_arrow(ax, [(16.38, 9.90), (16.38, 10.18), (17.85, 10.18), (17.85, 10.45)], col=GREEN, lw=1.5, dashed=True)
ortho_arrow(ax, [(20.52, 9.90), (20.52, 10.18), (19.05, 10.18), (19.05, 10.45)], col=GREEN, lw=1.5, dashed=True)

# QCODatabase -> QCOEntry
ortho_arrow(ax, [(11.12, 4.10), (11.12, 3.25)], col=ORANGE, lw=1.6)

# ComplianceChecker & TenderComplianceEngine -> QCODatabase & BisData (routed cleanly outside group headings!)
ortho_arrow(ax, [(14.50, 5.20), (13.60, 5.20)], col=ORANGE, lw=1.5)
ortho_arrow(ax, [(20.50, 6.55), (20.50, 7.28), (13.40, 7.28), (13.40, 6.55)], col=ORANGE, lw=1.4)
ortho_arrow(ax, [(7.75, 9.00), (8.15, 9.00), (8.15, 7.48), (16.50, 7.48), (16.50, 6.55)], col=NAVY, lw=1.4)

# TenderComplianceEngine ..> TenderExtractionResult & TenderComplianceMatrix
ortho_arrow(
    ax, [(19.50, 4.10), (19.50, 3.62), (16.40, 3.62), (16.40, 3.15)],
    col=SLATE, lw=1.4, dashed=True,
    label="consumes", label_pos=(17.95, 3.78), label_bg="#F0FDF4", label_sz=10.5,
)
ortho_arrow(
    ax, [(20.70, 4.10), (20.70, 3.15)],
    col=SLATE, lw=1.4, dashed=True,
    label="produces", label_pos=(21.45, 3.62), label_bg="#F0FDF4", label_sz=10.5,
)

save_all(fig, "02_class_diagram")
