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


def protein():
    folder = "."
    rows = table(folder,"residues.tsv")
    training = Counter(r["label"] for r in rows if r["split"]=="train")
    test = [r for r in rows if r["split"]=="test"]
    assert training == {"surface":101,"core":42} and len(test)==99
    fig = figure("Dự đoán vị trí lộ dung môi trên họ plastocyanin",
                 "Họ giữ riêng PF00127, chain 1PLC:A. Mỗi ô đếm số residue. Hàng là nhãn tham chiếu.")
    for i,title in enumerate(["Mốc đa số train", "Quy tắc hydropathy"]):
        matrix = np.zeros((2,2),dtype=int)
        for r in test:
            prediction = training.most_common(1)[0][0] if not i else ("core" if r["aa"] in "ACFILMV" else "surface")
            matrix[int(r["label"]=="core"), int(prediction=="core")] += 1
        assert matrix.tolist()==([ [63,0],[36,0] ] if i==0 else [[50,13],[11,25]])
        ax = fig.add_axes([.125 + .42*i,.24,.31,.45])
        ax.imshow(matrix,cmap=PALETTE,norm=Normalize(0,63),aspect="equal")
        ax.set_title(title,fontsize=13,fontweight="bold",pad=7)
        ax.set_xticks([0,1],["Bề mặt","Lõi"])
        ax.set_yticks([0,1],["Bề mặt","Lõi"])
        ax.set_xlabel("Dự đoán",fontsize=11)
        if not i: ax.set_ylabel("Nhãn tham chiếu",fontsize=11)
        ax.tick_params(length=0,labelsize=11)
        for spine in ax.spines.values(): spine.set_visible(False)
        for r,c in np.ndindex((2,2)):
            ax.text(c,r,str(matrix[r,c]),ha="center",va="center",fontsize=21,fontweight="bold",
                    color="white" if matrix[r,c]>=34 else INK)
    fig.text(.085,.12,"Lớp dương = bề mặt.  Với quy tắc hydropathy, precision 50/61 = 0,820  ·  recall 50/63 = 0,794.",fontsize=11)
    save(fig,folder,"Dữ liệu từ residues.tsv. Bề mặt khi SASA ≥ 30 Å², tính trên các nguyên tử nặng của chain protein cô lập.")


TITLE = "Đi từ tọa độ đến đánh giá ngoài họ"
SUB = "Định nghĩa nhãn từ cấu trúc và giới hạn đầu vào dự đoán trong trình tự."
STEPS = [("Chuẩn bị nhãn", "3 chain tia X, 242 residue\nSASA trên chain cô lập"),
         ("Giữ riêng họ", "1 họ cho toàn bộ test\n2 họ tạo mốc lớp đa số"),
         ("Chấm dự đoán", "Loại amino acid → dự đoán\nSo với nhãn bằng SASA")]
EXAMPLE = "1PLC:A:6    •    Gly    →    gọi bề mặt    |    SASA = 0 Å² → lõi    |    một dương giả"
SOURCE = "PDB 1CRN, 1A70, 1PLC  ·  residues.tsv  ·  ngưỡng diện tích được đặt trong bài"


def sensitivity(ax, data):
    for key,label,color,mark in [
        ("PF00111","Ferredoxin (97)",TEAL,"o"),("PF00127","Plastocyanin (99)","#A25A2F","s"),
        ("PF00321","Crambin (46)","#665488","^")]:
        points=[]
        for cutoff in (20,30,40):
            sub = {r["model"]:float(r["accuracy"]) for r in data if r["heldout_pfam"]==key and int(r["SASA_cutoff_A2"])==cutoff}
            points.append(100*(sub["hydropathy"]-sub["majority"]))
        ax.plot([20,30,40], points, color=color, marker=mark, label=label, lw=2.3)
    ax.axhline(0,color=INK,lw=1)
    ax.set(xticks=[20,30,40], xlabel="Ngưỡng gán nhãn bề mặt (Å²)", ylabel="Chênh accuracy (điểm %)", ylim=(-18,21))
    ax.legend(loc="upper left", ncol=3, bbox_to_anchor=(0,1.21),fontsize=10)
    return "Quy tắc hydropathy vượt mốc ở những họ nào?", "Mỗi điểm bằng accuracy hydropathy trừ accuracy của lớp đa số train. Nhãn đổi theo ngưỡng SASA."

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
    protein()
    draw_workflow()
    draw_sensitivity()
