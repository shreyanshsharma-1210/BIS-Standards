"""
Diagrams 6-9: Four Focused Lifecycle & State/Activity Diagrams (Spacious High-Readability Scale)
- 05a_engine_startup_runtime_lifecycle (15.0 x 8.8)
- 05b_procurement_request_lifecycle (17.5 x 12.2)
- 05c_deterministic_parameter_evaluation (16.5 x 10.2)
- 05d_qco_evidence_verification (17.0 x 9.6)
"""
import sys
sys.path.insert(0, r"D:\Major\docs\architecture\sources")
from diagram_kit import *
import matplotlib.patches as patches


def start_node(ax, x, y, r=0.18):
    ax.add_patch(patches.Circle((x, y), r, facecolor=NAVY, edgecolor=NAVY, zorder=4))


def end_node(ax, x, y, r=0.21):
    ax.add_patch(patches.Circle((x, y), r, facecolor=WHITE, edgecolor=NAVY, lw=1.8, zorder=4))
    ax.add_patch(patches.Circle((x, y), r * 0.58, facecolor=NAVY, edgecolor=NAVY, zorder=5))


def diamond(ax, x, y, w, h, label, fc=ORANGE_BG, ec=ORANGE):
    pts = [(x, y + h / 2), (x + w / 2, y), (x, y - h / 2), (x - w / 2, y)]
    ax.add_patch(patches.Polygon(pts, facecolor=fc, edgecolor=ec, lw=1.6, zorder=3))
    ax.text(x, y, label, ha="center", va="center", fontsize=11.5, fontweight="bold", color=INK, family=FONT, zorder=4)


# ── 05a: ENGINE STARTUP & RUNTIME LIFECYCLE ───────────────────────────────────
def build_05a():
    fig, ax = new_canvas(
        15.0, 8.8,
        "State Diagram — Engine Startup & Runtime Lifecycle",
        "Corpus Loading, Index Mounting, Normal Full-Hybrid Readiness vs. Degraded Lexical Fallback",
        title_sz=21.0, sub_sz=13.0,
    )
    start_node(ax, 1.10, 4.75)
    rect_box(ax, 1.95, 3.95, 3.45, 1.60, "Loading_Corpus", "Load BisData JSON/JSONL\n& Schema Validation", fc=WHITE, ec=BLUE, title_sz=13.5, sub_sz=11.2, radius=0.14)
    rect_box(ax, 6.45, 3.95, 3.65, 1.60, "Indexing_Stores", "Build BM25Index & Mount\nChromaDB VectorStore", fc=WHITE, ec=BLUE, title_sz=13.5, sub_sz=11.2, radius=0.14)

    rect_box(ax, 10.65, 5.45, 4.10, 1.65, "Ready_Full_Hybrid", "BGE Dense + Cross-Encoder\nActive (FastAPI /api/v1/*)", fc=GREEN_BG, ec=GREEN, title_col=GREEN, title_sz=13.5, sub_sz=11.2, radius=0.14)
    rect_box(ax, 10.65, 2.35, 4.10, 1.65, "Degraded_Lexical_Fallback", "BM25 + TF-IDF + Extractive\n(Dense / LLM Unavailable)", fc=ORANGE_BG, ec=ORANGE, title_col=ORANGE, title_sz=12.8, sub_sz=11.2, radius=0.14)

    ortho_arrow(ax, [(1.28, 4.75), (1.95, 4.75)], col=NAVY)
    ortho_arrow(ax, [(5.40, 4.75), (6.45, 4.75)], col=BLUE, label="1,000 IS /\n24,353 chunks", label_pos=(5.92, 5.35), label_sz=10.5)
    ortho_arrow(
        ax, [(10.10, 5.10), (10.38, 5.10), (10.38, 6.28), (10.65, 6.28)],
        col=GREEN, label="Dense & Reranker OK", label_pos=(10.38, 6.95), label_sz=10.8,
    )
    ortho_arrow(
        ax, [(10.10, 4.40), (10.38, 4.40), (10.38, 3.18), (10.65, 3.18)],
        col=ORANGE, label="Dense / LLM Unavailable", label_pos=(10.38, 1.88), label_sz=10.8,
    )

    rect_box(
        ax, 1.95, 0.55, 9.80, 1.15,
        "Startup Independence Guarantee",
        "Optional Cloud LLM (Groq) is NOT required for FastAPI startup; ExtractiveGenerator serves offline requests.",
        fc=GREY_BG, ec=GREY_LINE, title_col=NAVY, title_sz=12.8, sub_sz=10.8, radius=0.10,
    )

    save_all(fig, "05a_engine_startup_runtime_lifecycle")


# ── 05b: PROCUREMENT REQUEST EXECUTION LIFECYCLE (Activity Diagram) ───────────
def build_05b():
    fig, ax = new_canvas(
        17.5, 12.2,
        "Activity Diagram — Procurement Request Execution Lifecycle",
        "Validation, Document Extraction, Hybrid Retrieval, Advisory vs. Compliance Branches & Report Streaming",
        title_sz=21.0, sub_sz=13.0,
    )
    start_node(ax, 8.75, 10.95)
    rect_box(ax, 6.25, 9.65, 5.00, 0.92, "Input_Received", "Query / Product Spec / PDF, DOCX, TXT", fc=WHITE, ec=NAVY, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 6.25, 8.20, 5.00, 0.92, "Validating", "Pydantic, MIME & 10 MB Limit Check", fc=WHITE, ec=BLUE, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 12.85, 8.20, 4.25, 0.92, "Rejected_HTTP422", "Empty / Executable / Scanned PDF", fc=RED_BG, ec=RED, title_col=RED, title_sz=13.2, sub_sz=11.2, radius=0.12)
    end_node(ax, 14.98, 7.15)

    rect_box(ax, 1.05, 6.60, 4.65, 0.98, "Extracting_Document", "Text Extracted + IS Codes Parsed", fc=WHITE, ec=BLUE, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 6.45, 6.60, 4.60, 0.98, "Preprocessing", "QueryProcessor Intent & Edition", fc=WHITE, ec=BLUE, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 6.45, 5.10, 4.60, 0.98, "Retrieving & Reranking", "BM25+TF-IDF+BGE + RRF(k=60) + MiniLM", fc=WHITE, ec=BLUE, title_sz=13.2, sub_sz=11.0, radius=0.12)

    rect_box(ax, 0.90, 3.40, 4.95, 1.12, "Generating_Advisory", "LLM or Extractive Fallback\n+ Citation Guard Verified", fc=GREEN_BG, ec=GREEN, title_col=GREEN, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 11.65, 3.40, 5.05, 1.12, "Evaluating_Compliance", "SI-Unit Check (UNKNOWN != PASS)\n+ QCO Audit State Lookup", fc=ORANGE_BG, ec=ORANGE, title_col=ORANGE, title_sz=13.2, sub_sz=11.2, radius=0.12)

    rect_box(ax, 6.45, 1.85, 4.60, 0.96, "Results_Ready", "Grounded Citations / Matrix Ready", fc=WHITE, ec=NAVY, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 12.65, 1.85, 4.45, 0.96, "Report_Generating", "Export DOCX / PDF / HTML / CSV", fc=GREY_BG, ec=SLATE, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 6.45, 0.48, 4.60, 0.88, "Completed", "Portal Rendered / Artifact Streamed", fc=GREEN_BG, ec=GREEN, title_col=GREEN, title_sz=13.2, sub_sz=11.2, radius=0.12)
    end_node(ax, 5.05, 0.92)

    ortho_arrow(ax, [(8.75, 10.77), (8.75, 10.57)], col=NAVY)
    ortho_arrow(ax, [(8.75, 9.65), (8.75, 9.12)], col=NAVY)
    ortho_arrow(ax, [(11.25, 8.66), (12.85, 8.66)], col=RED, label="Invalid / No Text", label_pos=(12.05, 9.02), label_sz=10.5)
    ortho_arrow(ax, [(14.98, 8.20), (14.98, 7.36)], col=RED)

    ortho_arrow(ax, [(6.25, 8.66), (3.38, 8.66), (3.38, 7.58)], col=BLUE, label="Uploaded File", label_pos=(4.75, 8.95), label_sz=10.8)
    ortho_arrow(ax, [(8.75, 8.20), (8.75, 7.58)], col=BLUE, label="JSON Query", label_pos=(9.55, 7.88), label_sz=10.8)
    ortho_arrow(ax, [(5.70, 7.09), (6.45, 7.09)], col=BLUE)
    ortho_arrow(ax, [(8.75, 6.60), (8.75, 6.08)], col=BLUE)

    ortho_arrow(ax, [(6.45, 5.59), (3.38, 5.59), (3.38, 4.52)], col=GREEN, label="Search / Recommend", label_pos=(4.85, 5.88), label_sz=10.8)
    ortho_arrow(ax, [(11.05, 5.59), (14.18, 5.59), (14.18, 4.52)], col=ORANGE, label="Compliance / Tender", label_pos=(12.65, 5.88), label_sz=10.8)

    ortho_arrow(ax, [(3.38, 3.40), (3.38, 2.33), (6.45, 2.33)], col=GREEN)
    ortho_arrow(ax, [(14.18, 3.40), (14.18, 3.05), (10.05, 3.05), (10.05, 2.81)], col=ORANGE)

    ortho_arrow(ax, [(11.05, 2.33), (12.65, 2.33)], col=SLATE, label="Export", label_pos=(11.85, 2.62), label_sz=10.8)
    ortho_arrow(ax, [(14.88, 1.85), (14.88, 0.92), (11.05, 0.92)], col=SLATE)
    ortho_arrow(ax, [(8.75, 1.85), (8.75, 1.36)], col=GREEN, label="Portal View", label_pos=(9.55, 1.62), label_sz=10.8)
    ortho_arrow(ax, [(6.45, 0.92), (5.26, 0.92)], col=NAVY)

    save_all(fig, "05b_procurement_request_lifecycle")


# ── 05c: DETERMINISTIC PARAMETER EVALUATION ───────────────────────────────────
def build_05c():
    fig, ax = new_canvas(
        16.5, 10.2,
        "State Diagram — Deterministic Parameter Evaluation",
        "SI Unit Normalization, Scope Filtering, Threshold Comparison & Epistemic Rule (UNKNOWN != PASS)",
        title_sz=21.0, sub_sz=13.0,
    )
    start_node(ax, 1.15, 7.65)
    rect_box(ax, 1.95, 7.00, 3.25, 1.30, "Extracted", "Property, Operator,\nValue, Unit Parsed", fc=WHITE, ec=NAVY, title_sz=13.5, sub_sz=11.2, radius=0.12)
    diamond(ax, 7.15, 7.65, 2.75, 1.55, "In-Domain\nClause?")
    rect_box(ax, 11.45, 7.00, 4.35, 1.30, "Not_Applicable_Scope", "Cross-Domain / Out-of-Scope\n-> NOT_APPLICABLE", fc=GREY_BG, ec=SLATE, title_sz=13.2, sub_sz=11.2, radius=0.12)

    rect_box(ax, 5.40, 4.60, 3.50, 1.25, "Unit_Normalized", "Convert to Base SI\n(v_base = alpha(u)*v_raw)", fc=WHITE, ec=BLUE, title_sz=13.5, sub_sz=11.2, radius=0.12)
    diamond(ax, 7.15, 2.95, 2.75, 1.48, "Limit\nAvailable?")

    rect_box(ax, 0.75, 2.32, 3.70, 1.25, "UNKNOWN", "Missing Limit or Ambiguity\n-> Manual_Review_Cap", fc=ORANGE_BG, ec=ORANGE, title_col=ORANGE, title_sz=13.5, sub_sz=11.2, radius=0.12)
    rect_box(ax, 0.75, 0.55, 3.70, 1.15, "Grade Capped", "NEVER Promoted to PASS\n(Blocks FULLY COMPLIANT)", fc=RED_BG, ec=RED, title_col=RED, title_sz=13.2, sub_sz=11.0, radius=0.12)

    rect_box(ax, 10.25, 2.32, 3.50, 1.25, "Threshold_Compare", "Evaluate Against\nStandard Bound", fc=WHITE, ec=BLUE, title_sz=13.2, sub_sz=11.2, radius=0.12)
    rect_box(ax, 8.30, 0.50, 3.25, 1.15, "PASS", "Within Allowed\nStandard Bound", fc=GREEN_BG, ec=GREEN, title_col=GREEN, title_sz=13.5, sub_sz=11.2, radius=0.12)
    rect_box(ax, 12.25, 0.50, 3.65, 1.15, "FAIL", "Exceeds Limit\n(Caps NON-COMPLIANT)", fc=RED_BG, ec=RED, title_col=RED, title_sz=13.5, sub_sz=11.2, radius=0.12)

    ortho_arrow(ax, [(1.33, 7.65), (1.95, 7.65)], col=NAVY)
    ortho_arrow(ax, [(5.20, 7.65), (5.78, 7.65)], col=NAVY)
    ortho_arrow(ax, [(8.52, 7.65), (11.45, 7.65)], col=SLATE, label="No (Out-of-scope)", label_pos=(9.98, 8.05), label_sz=10.8)
    ortho_arrow(ax, [(7.15, 6.88), (7.15, 5.85)], col=BLUE, label="Yes", label_pos=(7.55, 6.38), label_sz=10.8)
    ortho_arrow(ax, [(7.15, 4.60), (7.15, 3.69)], col=BLUE)

    ortho_arrow(ax, [(5.78, 2.95), (4.45, 2.95)], col=ORANGE, label="Missing /\nAmbiguous", label_pos=(5.12, 3.48), label_sz=10.4)
    ortho_arrow(ax, [(2.60, 2.32), (2.60, 1.70)], col=RED)

    ortho_arrow(ax, [(8.52, 2.95), (10.25, 2.95)], col=BLUE, label="Found", label_pos=(9.38, 3.28), label_sz=10.8)
    ortho_arrow(ax, [(11.25, 2.32), (11.25, 1.98), (9.92, 1.98), (9.92, 1.65)], col=GREEN, label="Within bound", label_pos=(9.92, 2.15), label_sz=10.4)
    ortho_arrow(ax, [(12.75, 2.32), (12.75, 1.98), (14.08, 1.98), (14.08, 1.65)], col=RED, label="Exceeds", label_pos=(14.08, 2.15), label_sz=10.4)

    save_all(fig, "05c_deterministic_parameter_evaluation")


# ── 05d: QCO EVIDENCE VERIFICATION ────────────────────────────────────────────
def build_05d():
    fig, ax = new_canvas(
        17.0, 9.8,
        "State Diagram — QCO Evidence Verification (44-Entry Audited Dataset)",
        "Explicit Six-State Regulatory Classification (Non-Exhaustive Subset; Seed Tier Caps Full Compliance)",
        title_sz=21.0, sub_sz=13.0,
    )
    start_node(ax, 1.05, 4.90)
    rect_box(ax, 1.85, 4.15, 3.75, 1.50, "Standard_Resolved", "Lookup Designation in\nQCODatabase (44 Audited)", fc=WHITE, ec=NAVY, title_sz=13.5, sub_sz=11.2, radius=0.14)

    states = [
        (7.45, "VERIFIED (n = 33)", "Active Official QCO Gazette Mapping", GREEN_BG, GREEN),
        (6.15, "NOT_APPLICABLE_QCO (n = 6)", "Confirmed Voluntary Standard", GREY_BG, SLATE),
        (4.85, "SUPERSEDED_OR_CHANGED (n = 2)", "Superseded QCO / Revised Standard", ORANGE_BG, ORANGE),
        (3.55, "AMBIGUOUS (n = 1)", "Conditional Scope Requiring Review", ORANGE_BG, ORANGE),
        (2.25, "NOT_FOUND (n = 2)", "Absent from 44-Entry Audited QCO Table", GREY_BG, SLATE),
        (0.95, "SEED_UNVERIFIED", "Preliminary Entry (Blocks FULLY COMPLIANT)", RED_BG, RED),
    ]

    ortho_arrow(ax, [(1.23, 4.90), (1.85, 4.90)], col=NAVY)
    ax.plot([5.60, 6.40], [4.90, 4.90], color=NAVY, lw=1.6, zorder=2)
    ax.plot([6.40, 6.40], [1.42, 7.92], color=NAVY, lw=1.6, zorder=2)

    for y, title, cond, fc, ec in states:
        ortho_arrow(
            ax, [(6.40, y + 0.47), (10.45, y + 0.47)],
            col=ec, lw=1.5,
            label=cond, label_pos=(8.52, y + 0.78), label_bg=WHITE, label_sz=10.5,
        )
        rect_box(ax, 10.45, y, 5.95, 0.95, title, "", fc=fc, ec=ec, title_col=ec, title_sz=12.8, radius=0.12)

    save_all(fig, "05d_qco_evidence_verification")


if __name__ == "__main__":
    build_05a()
    build_05b()
    build_05c()
    build_05d()
