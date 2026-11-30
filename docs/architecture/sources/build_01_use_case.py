"""
Diagram 1: UML Use Case Diagram (01_use_case)
Spacious UML system boundary, grouped use cases, actors outside, orthogonal routing.
"""
import sys
sys.path.insert(0, r"D:\Major\docs\architecture\sources")
from diagram_kit import *
import matplotlib.patches as patches

fig, ax = new_canvas(
    21.5, 13.4,
    "UML Use Case Diagram — BIS AI Standards Engine",
    "Actors, Functional Use Cases, Supporting Verifiers & Optional External LLM Boundary",
    title_sz=21.5, sub_sz=13.5,
)

# System Boundary
ax.add_patch(
    patches.Rectangle(
        (4.15, 0.55), 12.80, 11.50,
        facecolor="#F8FAFC", edgecolor=NAVY, linewidth=2.2, zorder=1,
    )
)
ax.text(
    10.55, 11.72,
    "BIS AI Standards Engine (FastAPI + Next.js Decision-Support System)",
    ha="center", va="center", fontsize=15.5, fontweight="bold", color=NAVY, family=FONT, zorder=2,
)

# Group backdrops inside boundary
group_box(ax, 4.45, 7.60, 6.60, 3.70, "Search & Grounded Recommendation", fc="#EFF6FF", ec="#BFDBFE", label_col=BLUE, label_sz=14.5)
group_box(ax, 4.45, 3.75, 6.60, 3.55, "Deterministic Compliance & Reporting", fc="#F0FDF4", ec="#BBF7D0", label_col=GREEN, label_sz=14.5)
group_box(ax, 4.45, 0.80, 6.60, 2.65, "Catalogue, Diagnostics & Feedback", fc=GREY_BG, ec=GREY_LINE, label_col=NAVY, label_sz=14.5)
group_box(ax, 12.15, 1.50, 4.50, 8.40, "Supporting Internal Verifiers", fc=ORANGE_BG, ec="#FED7AA", label_col=ORANGE, label_sz=14.5)


def uc_node(x, y, w, h, code, text, ec=BLUE, fc=WHITE, dashed=False):
    ls = "--" if dashed else "-"
    p = patches.FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.0,rounding_size=0.26",
        facecolor=fc, edgecolor=ec, linewidth=1.6, linestyle=ls, zorder=3,
    )
    ax.add_patch(p)
    ax.text(
        x + w / 2, y + h / 2, f"{code}: {text}",
        ha="center", va="center",
        fontsize=11.8, color=INK, fontweight="bold" if dashed else "normal",
        family=FONT, zorder=4, linespacing=1.25,
    )
    return (x, y, w, h)


# Left column use cases
uc3 = uc_node(4.70, 9.90, 6.10, 0.85, "UC-03", "Upload Product PDF for Recommendation\n(/recommend/pdf)")
uc2 = uc_node(4.70, 8.80, 6.10, 0.85, "UC-02", "Request Grounded AI Recommendation\n(/recommend)")
uc1 = uc_node(4.70, 7.75, 6.10, 0.82, "UC-01", "Search Indian Standards\n(BM25 + TF-IDF + Dense RRF)")

uc4 = uc_node(4.70, 5.85, 6.10, 0.85, "UC-04", "Evaluate Deterministic Product Compliance\n(/compliance/check)", ec=GREEN)
uc5 = uc_node(4.70, 4.78, 6.10, 0.85, "UC-05", "Analyse Tender PDF/DOCX/TXT Matrix\n(/tender/analyze/*)", ec=GREEN)
uc6 = uc_node(4.70, 3.92, 6.10, 0.65, "UC-06", "Export DOCX, PDF, CSV & HTML Gap Reports", ec=GREEN)

uc7 = uc_node(4.70, 2.32, 6.10, 0.68, "UC-07", "Browse & Filter Standards Catalogue (/standards)", ec=SLATE)
uc9 = uc_node(4.70, 1.60, 6.10, 0.56, "UC-09", "Submit Citation Relevance Feedback (/feedback)", ec=SLATE)
uc8 = uc_node(4.70, 0.94, 6.10, 0.52, "UC-08", "View Corpus Coverage & Health (/dashboard)", ec=SLATE)

# Supporting internal use cases (wide right column inside boundary)
uc10 = uc_node(12.40, 8.15, 4.00, 1.15, "UC-10", "Verify Citations Against\nIndexed Corpus", ec=ORANGE, fc=WHITE, dashed=True)
uc11 = uc_node(12.40, 5.10, 4.00, 1.15, "UC-11", "Check QCO Regulatory\nEvidence State (44 Entries)", ec=ORANGE, fc=WHITE, dashed=True)
uc12 = uc_node(12.40, 2.15, 4.00, 1.15, "UC-12", "Normalize Engineering Units\n& Flag Supersessions", ec=ORANGE, fc=WHITE, dashed=True)


def actor_node(x, y, w, h, title, sub):
    patch = patches.FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.0,rounding_size=0.10",
        facecolor=NAVY, edgecolor="#09213E", linewidth=1.6, zorder=3,
    )
    ax.add_patch(patch)
    ax.text(
        x + w / 2, y + h * 0.64, title,
        ha="center", va="center",
        fontsize=13.2, fontweight="bold", color=WHITE, family=FONT, zorder=4,
    )
    ax.text(
        x + w / 2, y + h * 0.28, sub,
        ha="center", va="center",
        fontsize=11.0, color="#CBD5E1", family=FONT, zorder=4,
    )


actor_node(0.35, 7.65, 3.05, 1.35, "Procurement Officer", "(Buyer / Tender Issuer)")
actor_node(0.35, 3.85, 3.05, 1.35, "Quality Assurance /", "Standards Engineer")
actor_node(0.35, 1.00, 3.05, 1.25, "Project Evaluator /", "System Maintainer")
actor_node(17.55, 8.15, 3.45, 1.35, "External LLM Provider", "(Optional: Groq / Ollama)")

# Clean orthogonal Actor -> Use Case associations (bus lanes x=3.60, 3.80, 3.98)
for idx, target_y in enumerate([10.32, 9.22, 8.16, 6.28, 5.20, 4.24]):
    ortho_arrow(
        ax,
        [(3.40, 8.42 - idx * 0.05), (3.60, 8.42 - idx * 0.05), (3.60, target_y), (4.70, target_y)],
        col=NAVY, lw=1.4, arrow=False,
    )

for idx, target_y in enumerate([8.00, 6.10, 4.10, 2.66, 1.88]):
    ortho_arrow(
        ax,
        [(3.40, 4.62 - idx * 0.06), (3.80, 4.62 - idx * 0.06), (3.80, target_y), (4.70, target_y)],
        col=BLUE, lw=1.3, arrow=False,
    )

for idx, target_y in enumerate([2.50, 1.20]):
    ortho_arrow(
        ax,
        [(3.40, 1.68 - idx * 0.12), (3.98, 1.68 - idx * 0.12), (3.98, target_y), (4.70, target_y)],
        col=SLATE, lw=1.3, arrow=False,
    )

# <<include>> & <<extend>> inside boundary
ortho_arrow(
    ax, [(7.75, 9.90), (7.75, 9.65)],
    col=BLUE, lw=1.3, dashed=True,
    label="<<include>>", label_pos=(8.65, 9.77), label_bg="#EFF6FF", label_sz=10.5,
)
ortho_arrow(
    ax, [(7.75, 8.80), (7.75, 8.57)],
    col=BLUE, lw=1.3, dashed=True,
    label="<<include>>", label_pos=(8.65, 8.68), label_bg="#EFF6FF", label_sz=10.5,
)

# UC-02 -> UC-10
ortho_arrow(
    ax, [(10.80, 9.05), (12.40, 9.05)],
    col=ORANGE, lw=1.4, dashed=True,
    label="<<include>>", label_pos=(11.60, 9.32), label_bg=WHITE, label_sz=10.5,
)

# UC-04 -> UC-11
ortho_arrow(
    ax, [(10.80, 6.28), (11.60, 6.28), (11.60, 5.90), (12.40, 5.90)],
    col=ORANGE, lw=1.4, dashed=True,
    label="<<include>>", label_pos=(11.60, 6.52), label_bg=WHITE, label_sz=10.5,
)

# UC-05 -> UC-11
ortho_arrow(
    ax, [(10.80, 5.32), (11.60, 5.32), (11.60, 5.50), (12.40, 5.50)],
    col=ORANGE, lw=1.4, dashed=True,
    label="<<include>>", label_pos=(11.60, 5.02), label_bg=WHITE, label_sz=10.5,
)

# UC-04 -> UC-12
ortho_arrow(
    ax, [(10.80, 5.95), (11.35, 5.95), (11.35, 3.05), (12.40, 3.05)],
    col=ORANGE, lw=1.4, dashed=True,
)
# UC-05 -> UC-12
ortho_arrow(
    ax, [(10.80, 4.92), (11.70, 4.92), (11.70, 2.75), (12.40, 2.75)],
    col=ORANGE, lw=1.4, dashed=True,
    label="<<include>>", label_pos=(11.60, 3.88), label_bg=WHITE, label_sz=10.5,
)

# UC-07 -> UC-12 (<<extend>> Inspect Replacement)
ortho_arrow(
    ax, [(10.80, 2.66), (11.65, 2.66), (11.65, 2.45), (12.40, 2.45)],
    col=SLATE, lw=1.4, dashed=True,
    label="<<extend>>\nInspect Replacement", label_pos=(11.65, 1.85), label_bg=WHITE, label_sz=10.2,
)

# Optional External LLM Provider -> UC-02 (clean top-right route above Verifiers)
ortho_arrow(
    ax, [(10.80, 9.35), (11.45, 9.35), (11.45, 10.75), (19.25, 10.75), (19.25, 9.50)],
    col=NAVY, lw=1.5, dashed=True,
    label="<<extend>> Optional Synthesis (Extractive fallback if offline)",
    label_pos=(15.30, 11.05), label_bg="#F8FAFC", label_sz=10.8,
)

save_all(fig, "01_use_case")
