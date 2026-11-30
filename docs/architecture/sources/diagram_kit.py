"""
Shared Academic Vector Diagram Toolkit for BIS AI Standards Engine.
Exports native SVG, 300 DPI PNG, and vector PDF with zero-overlap orthogonal routing
and high-readability typography for A4/A3 academic reports and 16:9 slides.
"""
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches

OUT_DIR = r"D:\Major\docs\architecture"

# Restrained Academic Palette
NAVY      = "#0F3561"
BLUE      = "#1C418E"
SLATE     = "#334155"
INK       = "#0F172A"
GREY_BG   = "#F4F6F9"
GREY_LINE = "#CBD5E1"
WHITE     = "#FFFFFF"
ORANGE    = "#C25900"
ORANGE_BG = "#FFF7ED"
GREEN     = "#116B2D"
GREEN_BG  = "#ECFDF5"
RED       = "#B91C1C"
RED_BG    = "#FEF2F2"

FONT = "DejaVu Sans"


def new_canvas(w, h, title, subtitle="", title_sz=21.0, sub_sz=13.5):
    fig, ax = plt.subplots(figsize=(w, h), dpi=300)
    ax.set_xlim(0, w)
    ax.set_ylim(0, h)
    ax.axis("off")
    fig.patch.set_facecolor(WHITE)
    ax.text(
        w / 2, h - 0.42, title,
        ha="center", va="center",
        fontsize=title_sz, fontweight="bold", color=NAVY, family=FONT,
    )
    if subtitle:
        ax.text(
            w / 2, h - 0.82, subtitle,
            ha="center", va="center",
            fontsize=sub_sz, color=SLATE, family=FONT,
        )
    return fig, ax


def save_all(fig, stem):
    for ext in ("svg", "png", "pdf"):
        p = os.path.join(OUT_DIR, f"{stem}.{ext}")
        kwargs = {"bbox_inches": "tight", "pad_inches": 0.22}
        if ext == "png":
            kwargs["dpi"] = 300
        fig.savefig(p, **kwargs)
    plt.close(fig)
    print(f"Exported {stem}.{{svg,png,pdf}}")


def rect_box(
    ax, x, y, w, h, title, sub="", fc=WHITE, ec=BLUE, lw=1.6,
    title_col=INK, title_sz=13.5, sub_sz=11.5, radius=0.08, zorder=3,
):
    patch = patches.FancyBboxPatch(
        (x, y), w, h, boxstyle=f"round,pad=0.0,rounding_size={radius}",
        facecolor=fc, edgecolor=ec, linewidth=lw, zorder=zorder,
    )
    ax.add_patch(patch)
    if sub:
        ax.text(
            x + w / 2, y + h * 0.65, title,
            ha="center", va="center",
            fontsize=title_sz, fontweight="bold", color=title_col, family=FONT, zorder=zorder + 1,
        )
        ax.text(
            x + w / 2, y + h * 0.28, sub,
            ha="center", va="center",
            fontsize=sub_sz, color=SLATE, family=FONT, zorder=zorder + 1, linespacing=1.25,
        )
    else:
        ax.text(
            x + w / 2, y + h / 2, title,
            ha="center", va="center",
            fontsize=title_sz, fontweight="bold", color=title_col, family=FONT, zorder=zorder + 1,
        )
    return patch


def group_box(
    ax, x, y, w, h, label, fc=GREY_BG, ec=GREY_LINE, lw=1.4,
    label_col=NAVY, label_sz=14.5, zorder=1,
):
    patch = patches.Rectangle(
        (x, y), w, h, facecolor=fc, edgecolor=ec, linewidth=lw, zorder=zorder,
    )
    ax.add_patch(patch)
    ax.text(
        x + 0.20, y + h - 0.26, label,
        ha="left", va="center",
        fontsize=label_sz, fontweight="bold", color=label_col, family=FONT, zorder=zorder + 1,
    )


def ortho_arrow(
    ax, pts, col=SLATE, lw=1.5, dashed=False, arrow=True,
    label="", label_pos=None, label_bg=WHITE, label_sz=10.8, zorder=2,
):
    """Draw clean orthogonal polyline through pts=[(x0,y0), (x1,y1), ...]."""
    ls = "--" if dashed else "-"
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    if len(pts) >= 2:
        if len(pts) > 2:
            ax.plot(
                xs[:-1], ys[:-1],
                color=col, linewidth=lw, linestyle=ls, zorder=zorder, solid_capstyle="round",
            )
        if arrow:
            ax.annotate(
                "", xy=pts[-1], xytext=pts[-2],
                arrowprops=dict(
                    arrowstyle="-|>,head_width=0.22,head_length=0.34",
                    color=col, lw=lw, linestyle=ls,
                ),
                zorder=zorder,
            )
        else:
            ax.plot(xs[-2:], ys[-2:], color=col, linewidth=lw, linestyle=ls, zorder=zorder)
    if label and label_pos:
        ax.text(
            label_pos[0], label_pos[1], label,
            ha="center", va="center",
            fontsize=label_sz, color=col, family=FONT, zorder=zorder + 5,
            bbox=dict(boxstyle="round,pad=0.18", facecolor=label_bg, edgecolor="none", alpha=0.95),
        )
