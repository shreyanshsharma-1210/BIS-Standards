"""
Diagrams 3 & 4: Separated Sequence Diagrams
- 03a_product_spec_recommendation_sequence (19.5 x 13.5)
- 03b_tender_compliance_sequence (20.5 x 13.5)
Spacious lifelines, readable participant boxes, crisp activation bars, non-overlapping UML frames.
"""
import sys
sys.path.insert(0, r"D:\Major\docs\architecture\sources")
from diagram_kit import *
import matplotlib.patches as patches


def draw_lifelines(ax, participants, top_y, bot_y, box_w=2.25):
    xs = []
    h = 0.78
    for x, title, sub in participants:
        rect_box(
            ax, x - box_w / 2, top_y - h, box_w, h, title, sub,
            fc=NAVY, ec="#09213E", title_col=WHITE, title_sz=12.0, sub_sz=9.8,
        )
        ax.texts[-1].set_color("#CBD5E1")
        ax.plot([x, x], [top_y - h, bot_y], color="#94A3B8", lw=1.4, linestyle="--", zorder=1)
        rect_box(
            ax, x - box_w / 2, bot_y - h, box_w, h, title, "",
            fc=NAVY, ec="#09213E", title_col=WHITE, title_sz=11.5,
        )
        xs.append(x)
    return xs


def msg(ax, x1, x2, y, text, num=None, ret=False, col=BLUE, label_offset_y=0.14):
    lbl = f"{num}. {text}" if num is not None else text
    ls = "--" if ret else "-"
    if abs(x1 - x2) < 0.05:
        loop_w = 0.55
        ax.plot([x1, x1 + loop_w, x1 + loop_w], [y, y, y - 0.28], color=col, lw=1.5, zorder=4)
        ax.annotate(
            "", xy=(x1, y - 0.28), xytext=(x1 + loop_w, y - 0.28),
            arrowprops=dict(arrowstyle="-|>,head_width=0.18,head_length=0.28", color=col, lw=1.5),
            zorder=4,
        )
        ax.text(
            x1 + loop_w + 0.12, y - 0.14, lbl, ha="left", va="center",
            fontsize=10.8, color=INK, family=FONT, zorder=5,
            bbox=dict(boxstyle="round,pad=0.15", facecolor=WHITE, edgecolor="none", alpha=0.94),
        )
    else:
        ax.annotate(
            "", xy=(x2, y), xytext=(x1, y),
            arrowprops=dict(arrowstyle="-|>,head_width=0.20,head_length=0.30", color=col, lw=1.6, linestyle=ls),
            zorder=4,
        )
        mx = (x1 + x2) / 2
        ax.text(
            mx, y + label_offset_y, lbl, ha="center", va="bottom",
            fontsize=11.0, color=INK, family=FONT, zorder=5,
            bbox=dict(boxstyle="round,pad=0.14", facecolor=WHITE, edgecolor="none", alpha=0.94),
        )


def act_bar(ax, x, y_top, y_bot, col=BLUE):
    ax.add_patch(
        patches.Rectangle(
            (x - 0.10, y_bot), 0.20, y_top - y_bot,
            facecolor="#DBEAFE", edgecolor=col, linewidth=1.2, zorder=3,
        )
    )


def uml_frame(ax, x, y, w, h, tag, cond, fc="#F8FAFC", ec=SLATE):
    ax.add_patch(patches.Rectangle((x, y), w, h, facecolor=fc, edgecolor=ec, linewidth=1.3, zorder=2))
    ax.add_patch(patches.Rectangle((x, y + h - 0.34), 0.78, 0.34, facecolor=ec, edgecolor=ec, zorder=3))
    ax.text(
        x + 0.39, y + h - 0.17, tag, ha="center", va="center",
        fontsize=11.0, fontweight="bold", color=WHITE, family=FONT, zorder=4,
    )
    ax.text(
        x + 0.90, y + h - 0.17, f"[{cond}]", ha="left", va="center",
        fontsize=11.0, fontweight="bold", color=NAVY, family=FONT, zorder=4,
    )


# ── 03a: PRODUCT SPEC SEARCH & AI RECOMMENDATION ──────────────────────────────
def build_03a():
    fig, ax = new_canvas(
        21.5, 14.2,
        "Sequence Diagram A — Product Specification Search & AI Recommendation",
        "Workflow A: Hybrid Retrieval (BM25 + TF-IDF + BGE + RRF + MiniLM), Conditional LLM/Extractive & Citation Guard",
        title_sz=21.5, sub_sz=13.0,
    )
    parts = [
        (1.55, "Procurement Officer", "Actor"),
        (4.55, "Next.js Web Portal", "/search & /recommend"),
        (7.65, "FastAPI Router", "/api/v1/recommend"),
        (10.75, "QueryProcessor", "Intent & IS Parser"),
        (13.85, "HybridSearch", "BM25+TF-IDF+BGE"),
        (16.95, "RAGPipeline", "Generator & Guard"),
        (19.95, "ReportBuilder", "DOCX / PDF Export"),
    ]
    xs = draw_lifelines(ax, parts, 12.90, 1.05, box_w=2.65)
    u, ui, api, qp, hs, rag, rep = xs

    act_bar(ax, ui, 11.40, 1.65)
    act_bar(ax, api, 10.90, 2.05)
    act_bar(ax, rag, 10.40, 3.60, col=GREEN)

    msg(ax, u, ui, 11.35, "Enter query / upload product PDF", 1, col=NAVY)
    msg(ax, ui, api, 10.82, "POST /api/v1/recommend (query, top_k)", 2, col=BLUE)
    msg(ax, api, rag, 10.30, "answer(question, top_k)", 3, col=BLUE)
    msg(ax, rag, qp, 9.78, "process(question)", 4, col=BLUE)
    msg(ax, qp, rag, 9.26, "ProcessedQuery (intent, IS codes, filters)", 5, ret=True, col=SLATE)
    msg(ax, rag, hs, 8.74, "search(ProcessedQuery)", 6, col=BLUE)

    # par frame around HybridSearch
    uml_frame(ax, 12.40, 6.70, 4.40, 1.75, "par", "Multi-Channel Retrieval", fc="#EFF6FF", ec=BLUE)
    msg(ax, hs, hs, 7.90, "_bm25() & _tfidf() lexical legs", 7, col=BLUE)
    msg(ax, hs, hs, 7.20, "_dense() via ChromaDB (BGE 768-d)", 8, col=BLUE)

    msg(ax, hs, hs, 6.28, "_fuse() RRF (k=60) + MiniLM + edition_first()", 9, col=NAVY)
    msg(ax, hs, rag, 5.55, "SearchResponse (ranked IS + warnings)", 10, ret=True, col=SLATE)

    # alt frame for LLM vs Extractive (wide enough for full condition text!)
    uml_frame(ax, 15.65, 3.85, 5.45, 1.50, "alt", "LLM configured & available", fc=GREEN_BG, ec=GREEN)
    msg(ax, rag, rag, 4.85, "OpenAICompatibleGenerator.complete()", 11, col=GREEN)
    ax.plot([15.65, 21.10], [4.45, 4.45], color=GREEN, lw=1.1, linestyle="--", zorder=3)
    ax.text(15.80, 4.28, "[else: LLM unavailable or offline]", fontsize=10.4, fontweight="bold", color=ORANGE, family=FONT, zorder=4)
    msg(ax, rag, rag, 4.12, "ExtractiveGenerator.complete()", 12, col=ORANGE)

    msg(ax, rag, rag, 3.55, "verify_citations() vs chunk IDs", 13, col=NAVY)
    msg(ax, rag, api, 3.05, "RAGAnswer (citations, unsupported_citations)", 14, ret=True, col=SLATE)
    msg(ax, api, ui, 2.65, "RecommendResponseOut JSON", 15, ret=True, col=SLATE)
    msg(ax, ui, u, 2.25, "Render Answer & StandardCards", 16, ret=True, col=GREEN)

    # opt frame for Report Export (taller so [Export PDF / DOCX] sits cleanly above msg 17)
    uml_frame(ax, 0.35, 1.12, 20.80, 1.02, "opt", "Export PDF / DOCX", fc="#FFF7ED", ec=ORANGE)
    msg(ax, u, ui, 1.62, "Click Download PDF / DOCX", 17, col=ORANGE, label_offset_y=0.06)
    msg(ax, ui, api, 1.40, "POST /api/v1/report/pdf", 18, col=ORANGE, label_offset_y=0.06)
    msg(ax, api, rep, 1.20, "build_report_pdf(data) -> PDF stream", 19, col=ORANGE, label_offset_y=0.06)

    save_all(fig, "03a_product_spec_recommendation_sequence")


# ── 03b: TENDER ANALYSIS & DETERMINISTIC COMPLIANCE ───────────────────────────
def build_03b():
    fig, ax = new_canvas(
        22.8, 14.2,
        "Sequence Diagram B — Tender Analysis & Deterministic Compliance",
        "Workflow B: Document Extraction, QCO Lookup, SI Unit Normalization & Epistemic Rule (UNKNOWN != PASS)",
        title_sz=21.5, sub_sz=13.0,
    )
    parts = [
        (1.50, "Procurement Officer", "Actor"),
        (4.35, "Next.js Web Portal", "/upload & /compliance"),
        (7.25, "FastAPI Router", "/tender/analyze/*"),
        (10.25, "DocumentReader", "& TenderExtractor"),
        (13.30, "TenderCompliance", "Engine / Checker"),
        (16.30, "BisData", "1,000 IS + Supersession"),
        (19.00, "QCODatabase", "44 Audit Entries"),
        (21.45, "ReportBuilder", "DOCX / PDF / CSV"),
    ]
    xs = draw_lifelines(ax, parts, 12.90, 1.05, box_w=2.50)
    u, ui, api, dr, tce, bdata, qco, rep = xs

    act_bar(ax, ui, 11.40, 1.65)
    act_bar(ax, api, 10.90, 2.05)
    act_bar(ax, tce, 8.65, 3.40, col=GREEN)

    msg(ax, u, ui, 11.35, "Upload Tender PDF/DOCX/TXT", 1, col=NAVY)
    msg(ax, ui, api, 10.82, "POST /api/v1/tender/analyze/file", 2, col=BLUE)
    msg(ax, api, dr, 10.30, "validate(MIME, 10MB) & read_document()", 3, col=BLUE)

    uml_frame(ax, 6.25, 8.65, 5.25, 1.55, "alt", "No text layer", fc=RED_BG, ec=RED)
    msg(ax, dr, api, 9.52, "HTTP 422 (Prevent OCR misread)", 4, ret=True, col=RED)
    ax.plot([6.25, 11.50], [9.25, 9.25], color=SLATE, lw=1.0, linestyle="--", zorder=3)
    msg(ax, dr, api, 8.88, "TenderExtractionResult (clauses, reqs)", 5, ret=True, col=SLATE)

    msg(ax, api, tce, 8.28, "analyze(tender, product_desc, sector)", 6, col=GREEN)
    msg(ax, tce, bdata, 7.75, "resolve_designation() & supersession()", 7, col=NAVY)
    msg(ax, bdata, tce, 7.22, "Canonical IS + currency warnings", 8, ret=True, col=SLATE)
    msg(ax, tce, qco, 6.70, "lookup(designation) [44 audit states]", 9, col=ORANGE)
    msg(ax, qco, tce, 6.18, "QCOEvidenceState (VERIFIED/N_A/SEED/...)", 10, ret=True, col=ORANGE)

    msg(ax, tce, tce, 5.65, "SI unit normalization (v_base = a*v_raw) & IP pairs", 11, col=GREEN)

    # Highlighted deterministic rule frame
    uml_frame(ax, 11.95, 3.85, 6.00, 1.48, "rule", "UNKNOWN != PASS (Hard Safety Gate)", fc=ORANGE_BG, ec=ORANGE)
    msg(ax, tce, tce, 4.75, "Classify PASS / FAIL / UNKNOWN / N_A", 12, col=ORANGE)
    msg(ax, tce, tce, 4.20, "S_c=0.7M+0.2C+0.1F; UNKNOWN caps grade", 13, col=RED)

    msg(ax, tce, api, 3.40, "TenderComplianceMatrix (grade, score, risks)", 14, ret=True, col=SLATE)
    msg(ax, api, ui, 2.88, "TenderAnalysisResponseOut JSON", 15, ret=True, col=SLATE)
    msg(ax, ui, u, 2.38, "Render Compliance Matrix & Gap Badges", 16, ret=True, col=GREEN)

    uml_frame(ax, 0.35, 1.12, 22.10, 1.00, "opt", "Export Report", fc="#EFF6FF", ec=BLUE)
    msg(ax, ui, api, 1.60, "POST /api/v1/tender/report/{pdf|docx}", 17, col=BLUE, label_offset_y=0.06)
    msg(ax, api, rep, 1.28, "build_tender_report() -> Binary stream", 18, col=BLUE, label_offset_y=0.06)

    save_all(fig, "03b_tender_compliance_sequence")


if __name__ == "__main__":
    build_03a()
    build_03b()
