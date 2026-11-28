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


def rbcl():
    folder = "."
    records = table(folder, "records.tsv")
    seqs = {}
    for line in (ROOT / folder / "rbcl_300.fasta").read_text(encoding="utf8").splitlines():
        if line.startswith(">"):
            key = line[1:].split()[0]
            seqs[key] = ""
        else:
            seqs[key] += line.strip()
    ids = [r["accession"] for r in records]
    labels = ["Arabi.", "Brass.", "Lúa", "Ngô"]
    fig = figure("Đổi đoạn rbcL, thứ hạng khoảng cách cũng đổi",
                 "Số trong mỗi ô là phần trăm vị trí khác nhau. Hai bảng dùng cùng thang màu.")
    for i, n in enumerate([90, 300]):
        matrix = np.array([[100 * sum(a != b for a,b in zip(seqs[x][:n], seqs[y][:n]))/n
                            for y in ids] for x in ids])
        assert len(ids)==4 and min(map(len,seqs.values())) >= n
        assert np.isclose(matrix[0,1], 100*(4 if n == 90 else 6)/n)
        assert np.isclose(matrix[2,3], 100*(0 if n == 90 else 16)/n)
        ax = fig.add_axes([.13 + .405*i,.26,.31,.47])
        im = ax.imshow(matrix, cmap=PALETTE, vmin=0, vmax=14, aspect="equal")
        ax.set_title(f"{n} nt đầu CDS", fontsize=13, fontweight="bold", pad=7)
        ax.set_xticks(range(4), labels)
        ax.set_yticks(range(4), labels)
        ax.tick_params(length=0, labelsize=11, pad=5)
        for spine in ax.spines.values(): spine.set_visible(False)
        for r,c in np.ndindex(matrix.shape):
            value = matrix[r,c]
            ax.text(c,r,f"{value:.1f}".replace(".",","),ha="center",va="center",
                    fontsize=12, fontweight="bold", color="white" if value>=8 else INK)
    cb_ax = fig.add_axes([.367,.139,.27,.020])
    cb = fig.colorbar(im,cax=cb_ax,orientation="horizontal",ticks=[0,7,14])
    cb.ax.tick_params(labelsize=9,pad=1)
    save(fig, folder, "Arabi. = Arabidopsis thaliana, Brass. = Brassica rapa. Khoảng cách p (%) = số cột khác / số cột × 100.")


TITLE = "Từ bản ghi lục lạp đến sáu khoảng cách"
SUB = "Cùng gene và mốc đầu CDS giúp đặt các ký tự lên một trục so sánh."
STEPS = [("Định hướng", "4 CDS rbcL có phiên bản\n4 chuỗi cùng chiều mã hóa"),
         ("Chọn cửa sổ", "Giữ 30–300 nt đầu CDS\nGiữ nguyên ranh codon"),
         ("Đếm từng cặp", "Đếm cột khác / số cột\n4 loài tạo 6 cặp riêng")]
EXAMPLE = "300 nt đầu    •    Arabidopsis – Brassica    →    0 + 1 + 5 khác biệt    →    p = 0,020"
SOURCE = "Bốn lục lạp RefSeq ghi trong records.tsv  ·  rbcl_300.fasta"


def sensitivity(ax, data):
    for a, b, label, color, marker in [
        ("NC_000932.1", "NC_040849.1", "Arabidopsis – Brassica", TEAL, "o"),
        ("NC_001320.1", "NC_001666.2", "Lúa – ngô", "#AD632E", "s")]:
        selected = [r for r in data if r["accession_A"]==a and r["accession_B"]==b]
        ax.plot([int(r["prefix_nt"]) for r in selected], [100*float(r["p"]) for r in selected],
                marker=marker, color=color, lw=2.4, label=label)
    ax.set(xticks=range(30, 301, 30), xlabel="Độ dài tiền tố CDS (nt)", ylabel="Cột khác nhau (%)", ylim=(0,10))
    ax.legend(loc="upper left", ncol=2, bbox_to_anchor=(0,1.21))
    return "Hai cặp gần nhất đổi thứ hạng theo cửa sổ", "Mỗi điểm dùng cùng mốc đầu CDS. TSV đi kèm ghi đủ sáu cặp ở cả mười độ dài."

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
    rbcl()
    draw_workflow()
    draw_sensitivity()
