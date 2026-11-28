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


def airway():
    folder = "."
    rows = table(folder, "samples.tsv")
    counts = next(r for r in table(folder, "counts.tsv") if r["gene_id"]=="ENSG00000000460")
    cells = sorted({r["cell"] for r in rows})
    styles = [(TEAL, "o","-"), ("#923F35","s","--"), ("#315488","^","-."), ("#715078","D",":")]
    fig = figure("Số đếm giảm ở bốn cặp, CPM tăng ở hai cặp",
                 "Gene ENSG00000000460. Mỗi đường nối hai thư viện của cùng một dòng tế bào.")
    groups = {cell:sorted([r for r in rows if r["cell"]==cell],key=lambda r:r["dex"]=="trt") for cell in cells}
    changed = [0,0]
    handles = []
    for panel in range(2):
        ax = fig.add_axes([.115+.464*panel,.285,.36,.425])
        for cell, (color,marker,line) in zip(cells,styles):
            pair = groups[cell]
            assert [r["dex"] for r in pair] == ["untrt","trt"]
            values = [int(counts[r["run_id"]]) for r in pair]
            if panel:
                values = [1e6*v/int(r["assigned_fragments"]) for v,r in zip(values,pair)]
            changed[panel] += int(values[1]>values[0])
            handle,=ax.plot([0,1],values,color=color,marker=marker,linestyle=line,lw=2.4,ms=7,label=cell)
            if panel==0: handles.append(handle)
        ax.set(xlim=(-.17,1.17),ylim=((0,85) if not panel else (0,4.5)),
               ylabel=("Fragment" if not panel else "Fragment / triệu"))
        ax.set_xticks([0,1], ["Đối chứng", "Xử lý dex"])
        ax.set_title(["Số đếm thô","CPM theo từng thư viện"][panel],loc="left",fontsize=13,fontweight="bold")
        ax.grid(axis="y",color="#DCE3DE",linewidth=.7)
    assert changed == [0,2]
    fig.legend(handles,cells,loc="center",bbox_to_anchor=(.51,.15),ncol=4,fontsize=11)
    save(fig,folder,"Dữ liệu airway từ counts.tsv và samples.tsv. CPM lấy tổng fragment được gán của từng thư viện làm mẫu số.")


TITLE = "Từ tám thư viện đến một phép so theo cặp"
SUB = "Dòng tế bào là đơn vị ghép khi kiểm tra ảnh hưởng của xử lý dex."
STEPS = [("Ghép ID", "Mã SRR trong counts.tsv\n↔ đúng dòng ở samples.tsv"),
         ("Chuẩn hóa", "CPM = số đếm × 10⁶\n/ tổng fragment gán của run"),
         ("So theo cặp", "Δ = CPM xử lý − đối chứng\nBỏ cả cặp để thử độ nhạy")]
EXAMPLE = "N61311    •    ENSG00000000003    →    32,9005 và 23,8178 CPM    →    Δ = −9,0827"
SOURCE = "Bioconductor airway, snapshot OMRF 2017  ·  counts.tsv và samples.tsv"


def sensitivity(ax, data):
    selected = [r for r in data if r["gene_id"]=="ENSG00000000003"]
    labels = ["Giữ đủ" if r["cell_removed"]=="none" else r["cell_removed"] for r in selected]
    yy = [float(r["mean_delta_CPM"]) for r in selected]
    ax.bar(range(len(yy)), yy, color=[TEAL]+["#A6C9BF"]*4, width=.58)
    for x,y in enumerate(yy):
        ax.text(x,y-.32, f"{y:.2f}", ha="center", va="top", fontsize=11)
    ax.axhline(0, color=INK, lw=1)
    ax.set(xticks=range(5), xticklabels=labels, xlabel="Dòng tế bào bỏ ra khỏi phép tính",
           ylabel="Trung bình Δ (CPM)", ylim=(-14,1))
    return "Bỏ lần lượt từng cặp, mức giảm còn bao nhiêu?", "ENSG00000000003. Cột đầu dùng bốn cặp, bốn cột tiếp theo chỉ dùng ba cặp."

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
    airway()
    draw_workflow()
    draw_sensitivity()
