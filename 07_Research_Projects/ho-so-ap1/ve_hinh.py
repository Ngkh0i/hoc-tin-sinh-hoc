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


def ap1():
    folder = "."
    records = table(folder, "records.tsv")
    fig = figure("Hai transcript AP1 có chiều dài CDS khác nhau",
                 "Mỗi thanh là một mRNA trưởng thành. Các đoạn dùng chung thang độ dài nucleotide.")
    ax = fig.add_axes([.23, .25, .69, .48])
    labels, colors = ["UTR 5′", "CDS gồm stop", "UTR 3′"], ["#D5E5DC", TEAL, "#D7AD73"]
    for y, row in enumerate(records):
        start, end = int(row["cds_start_1"]), int(row["cds_end_1"])
        total = int(row["record_nt"])
        widths = [start - 1, end - start + 1, total - end]
        assert sum(widths) == total and widths[1] // 3 - 1 == int(row["protein_aa"])
        left = 0
        for i, value in enumerate(widths):
            ax.barh(y, value, left=left, height=.40, color=colors[i], edgecolor=PAPER)
            ax.text(left+value/2, y, str(value), ha="center", va="center",
                    color="white" if i==1 else INK, fontweight="bold", fontsize=13)
            left += value
        ax.text(total+18, y, f"{total} nt", va="center", fontsize=11, fontweight="bold")
    ax.set(yticks=range(len(records)), yticklabels=[r["accession"]+"\n"+r["protein_aa"]+" aa" for r in records],
           xlabel="Độ dài tích lũy trên transcript (nt)", xlim=(0,1780), ylim=(1.55,-.55))
    ax.set_xticks([0, 400, 800, 1200, 1600])
    ax.tick_params(axis="y", length=0, pad=8)
    ax.spines["left"].set_visible(False)
    fig.legend([Patch(facecolor=c) for c in colors], labels, ncol=3, loc="center", bbox_to_anchor=(.52,.13))
    save(fig, folder, "Dữ liệu từ RefSeq APETALA1 (Arabidopsis thaliana). Tọa độ CDS đếm từ 1 và lấy cả hai đầu.")


TITLE = "Bốn cách chọn vùng trên một transcript"
SUB = "Hai khóa RefSeq nối chú giải CDS với chuỗi nucleotide cùng phiên bản."
STEPS = [("Ghép bản ghi", "FASTA × accession.version\n2 transcript của AP1"),
         ("Tách miền", "5′ UTR | CDS | 3′ UTR\nCDS gồm codon kết thúc"),
         ("Đổi mẫu số", "Đếm G + C trong từng miền\nChia cho độ dài đúng miền")]
EXAMPLE = "NM_105581.3    •    CDS 248–1018    →    771 nt    →    256 aa + 1 stop"
SOURCE = "RefSeq NM_105581.3, NM_001334400.1  ·  records.tsv và transcripts.fasta"


def sensitivity(ax, data):
    regions = ["toan_mRNA", "UTR5", "CDS", "UTR3"]
    for i, (key, label, color) in enumerate([
        ("NM_105581.3", "NM_105581.3", TEAL), ("NM_001334400.1", "NM_001334400.1", "#AD632E")]):
        lookup = {r["region"]: float(r["GC_percent"]) for r in data if r["accession"] == key}
        xs = [x + (i - .5) * .35 for x in range(4)]
        values = [lookup[r] for r in regions]
        bars = ax.bar(xs, values, .32, color=color, label=label)
        ax.bar_label(bars, labels=[f"{v:.1f}" for v in values], padding=3, fontsize=10)
    ax.set(xticks=range(4), xticklabels=["Toàn mRNA", "UTR 5′", "CDS", "UTR 3′"],
           ylim=(0, 54), ylabel="G + C (% số base của vùng)")
    ax.legend(loc="upper left", ncol=2, bbox_to_anchor=(0,1.21))
    return "Tỷ lệ GC thay đổi khi chọn vùng khác", "Tám phép đo trên cùng hai bản ghi. Mỗi cột có mẫu số là số nucleotide của vùng đó."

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
    ap1()
    draw_workflow()
    draw_sensitivity()
