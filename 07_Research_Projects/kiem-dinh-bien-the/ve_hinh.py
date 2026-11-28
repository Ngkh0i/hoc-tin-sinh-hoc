"""Vẽ lại cả ba hình của đồ án từ dữ liệu trong gói. Cần matplotlib và numpy."""
import csv
from collections import Counter
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.colors import LinearSegmentedColormap, Normalize
from matplotlib.patches import Patch

ROOT = Path(__file__).resolve().parent
INK, MUTED, TEAL, PAPER = "#182F34", "#40565A", "#126763", "#FAFAF7"
PALETTE = LinearSegmentedColormap.from_list("surface", ["#EDF4ED", "#ABD0BB", "#438A82", "#164E55"])
plt.rcParams.update({
    "font.family": "DejaVu Sans", "font.size": 12, "text.color": INK,
    "axes.labelcolor": INK, "axes.edgecolor": "#829390", "xtick.color": MUTED,
    "ytick.color": MUTED, "axes.facecolor": PAPER, "figure.facecolor": PAPER,
    "legend.frameon": False, "axes.spines.right": False, "axes.spines.top": False,
})


def table(folder, name):
    with (ROOT / folder / name).open(encoding="utf8", newline="") as handle:
        return list(csv.DictReader(handle, delimiter="\t"))


def figure(title, subtitle):
    fig = plt.figure(figsize=(10, 5.8), dpi=108)
    fig.text(.057, .936, title, fontsize=20, fontweight="bold", va="top")
    fig.text(.058, .846, subtitle, fontsize=12, color=MUTED, va="top")
    return fig


def save(fig, folder, caption):
    fig.text(.058, .049, caption, fontsize=10.5, color=MUTED, va="center")
    fig.savefig(ROOT / folder / "minh-hoa.png", dpi=108, metadata={"Software": "Hoc-Tin-Sinh-Hoc"})
    plt.close(fig)


def variants():
    folder = "."
    labels = {r["id"]:int(r["alt_present"]) for r in table(folder, "truth.tsv")}
    pile = table(folder, "pileup.tsv")
    categories = ["TP","FP","TN","FN","NC+","NC−"]
    all_values = []
    for min_q in [0,30]:
        counts = Counter()
        for row in pile:
            ref = sum(int(row[f"Q{q}_REF"]) for q in (10,30) if q>=min_q)
            alt = sum(int(row[f"Q{q}_ALT"]) for q in (10,30) if q>=min_q)
            truth = labels[row["id"]]
            if ref + alt < 6:
                label = "NC+" if truth else "NC−"
            elif 4*alt >= ref+alt:
                label = "TP" if truth else "FP"
            else:
                label = "FN" if truth else "TN"
            counts[label] += 1
        all_values.append([counts[c] for c in categories])
    assert all_values == [[3,3,1,1,0,0],[2,1,2,1,1,1]]
    fig = figure("Lọc Q30 làm hai vị trí thiếu độ phủ",
                 "Số read mô phỏng tại tám vị trí tham chiếu. Gọi ALT khi DP ≥ 6 và tỷ lệ read ALT ≥ 0,25.")
    ax = fig.add_axes([.11,.265,.83,.43])
    x = np.arange(6)
    for i, (values, color, label) in enumerate(zip(all_values,[TEAL,"#BC773C"],["Q ≥ 0","Q ≥ 30"])):
        bars = ax.bar(x+(-.19 if i==0 else .19),values,.33,color=color,label=label,zorder=3)
        ax.bar_label(bars,fontsize=12,fontweight="bold",padding=2)
    ax.set_xticks(x,categories)
    ax.set(ylim=(0,3.7),yticks=range(4),ylabel="Số vị trí")
    ax.grid(axis="y",color="#DCE3DE", zorder=0)
    ax.legend(loc="upper right",ncol=2, bbox_to_anchor=(1,1.24), fontsize=10.5)
    fig.text(.11,.158,"TP, FP = dương thật, dương giả       TN, FN = âm thật, âm giả",fontsize=11)
    fig.text(.11,.110,"NC+ / NC− = không gọi được ở vị trí có nhãn chuẩn dương / âm.",fontsize=11)
    save(fig, folder, "Dữ liệu từ pileup.tsv và truth.tsv. Bản tham chiếu có thật, số read và nhãn chuẩn do khóa học tạo.")


TITLE = "Một vị trí được gọi như thế nào?"
SUB = "Áp quy tắc quyết định trước khi mở bảng nhãn để chấm."
STEPS = [("Giữ base đạt Q", "REF + ALT còn lại → DP\nTính riêng từng vị trí"),
         ("Kiểm độ phủ", "DP dưới ngưỡng → NC\nDP đủ → so ALT / DP"),
         ("Mở nhãn chuẩn", "Ghép theo ID vị trí\nĐếm cả NC dương và âm")]
EXAMPLE = "V4 ở Q30    •    2 ALT + 3 REF    →    DP = 5 < 6    →    NC dù ALT/DP = 0,40"
SOURCE = "Tọa độ/REF của NC_000932.1  ·  ALT, số read và nhãn được mô phỏng trong bộ học"


def sensitivity(ax, data):
    for col, label, color, marker in [
        ("precision","Precision",TEAL,"o"), ("detection_all_positive","Phát hiện / 4 dương","#9E5C2D","s"),
        ("call_rate","Có kết luận / 8","#665488","^")]:
        selected = [r for r in data if int(r["min_ALT_percent"])==25]
        ax.plot([int(r["min_DP"]) for r in selected], [100*float(r[col]) for r in selected],
                marker=marker, color=color, lw=2.3, label=label)
    ax.set(xticks=[4,6,8,10], xlabel="Độ phủ tối thiểu (read)", ylabel="Tỷ lệ (%)", ylim=(0,107))
    ax.legend(loc="upper left", ncol=3, bbox_to_anchor=(0,1.21), fontsize=10)
    return "Độ phủ tối thiểu làm đổi cả ba chỉ số", "Cùng tám vị trí mô phỏng, cùng Q ≥ 30 và ALT/DP ≥ 0,25. Mỗi đường dùng một mẫu số."

def draw_workflow():
    """Vẽ quy trình theo đúng thứ tự xử lý và ghi một hàng có thể truy lại."""
    from matplotlib.patches import FancyBboxPatch
    fig = figure(TITLE, SUB)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set(xlim=(0, 1), ylim=(0, 1))
    ax.axis("off")
    for i, (heading, detail) in enumerate(STEPS):
        left = .051 + .311 * i
        ax.add_patch(FancyBboxPatch((left, .42), .27, .24, boxstyle="round,pad=0.007,rounding_size=.018",
                                    linewidth=1.0, edgecolor="#A5C3B4", facecolor="#EDF4EF"))
        ax.text(left+.015, .607, heading, weight="bold", fontsize=15, color=TEAL)
        ax.text(left+.015, .535, detail, fontsize=11.1, va="center", linespacing=1.55)
        if i < 2:
            ax.annotate("", xy=(left+.308,.545), xytext=(left+.278,.545),
                        arrowprops=dict(arrowstyle="-|>", lw=1.5, color=TEAL))
    ax.text(.054, .265, EXAMPLE, fontsize=12.0, weight="bold", color=INK)
    ax.text(.055, .14, SOURCE, fontsize=10.3, color=MUTED)
    fig.savefig(ROOT / "quy-trinh.png", dpi=108, metadata={"Software":"Hoc-Tin-Sinh-Hoc"})
    plt.close(fig)


def draw_sensitivity():
    """Tính lại dữ liệu hình từ các hàng gốc; TSV đáp án chỉ dùng khi kiểm."""
    from do_nhay import calculate
    fields, rows = calculate()
    data = [dict(zip(fields, r)) for r in rows]
    fig = plt.figure(figsize=(10,5.8), dpi=108)
    ax = fig.add_axes([.115,.205,.82,.475])
    ax.grid(axis="y", color="#DCE3DE", lw=.7)
    ax.set_axisbelow(True)
    title, subtitle = sensitivity(ax, data)
    fig.text(.052,.945,title, fontsize=19, weight="bold",va="top")
    fig.text(.054,.851,subtitle, fontsize=11.6,va="top",color=MUTED)
    fig.text(.054,.048,SOURCE, fontsize=10.0,color=MUTED)
    fig.savefig(ROOT / "do-nhay.png", dpi=108, metadata={"Software":"Hoc-Tin-Sinh-Hoc"})
    plt.close(fig)


if __name__ == "__main__":
    variants()
    draw_workflow()
    draw_sensitivity()
