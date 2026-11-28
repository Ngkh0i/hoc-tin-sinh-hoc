"""Phân tích độ nhạy từ dữ liệu trong gói; Python 3, chỉ dùng thư viện chuẩn."""
import argparse
import csv
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parent

from fractions import Fraction
from analyze import read_tsv, score


def calculate():
    """Quét hai tham số trên cùng tám ca khi giữ Q ≥ 30; giữ cả hai loại NC."""
    pileup, truth = read_tsv(ROOT / "pileup.tsv"), read_tsv(ROOT / "truth.tsv")
    rows = []
    for minimum_depth in (4, 6, 8, 10):
        for numerator in (20, 25, 35):
            fraction = Fraction(numerator, 100)
            # Phân số chính xác khiến ALT/DP bằng ngưỡng vẫn được gọi dương.
            _, c = score(pileup, truth, 30, fraction, minimum_depth)
            tp, fp, tn, fn, ncp, ncn = (c[k] for k in ("TP", "FP", "TN", "FN", "NC_pos", "NC_neg"))
            assert tp + fn + ncp == 4 and tn + fp + ncn == 4
            rows.append((minimum_depth, numerator, tp, fp, tn, fn, ncp, ncn,
                         f"{tp / (tp + fp):.4f}" if tp + fp else "NA", f"{tp / 4:.4f}",
                         f"{(8 - ncp - ncn) / 8:.4f}"))
    return ["min_DP", "min_ALT_percent", "TP", "FP", "TN", "FN", "NC_pos", "NC_neg",
            "precision", "detection_all_positive", "call_rate"], rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, help="Xuất bảng TSV để phân tích tiếp.")
    parser.add_argument("--verify", action="store_true", help="So toàn bộ bảng với snapshot đóng gói.")
    args = parser.parse_args()
    fields, rows = calculate()
    buffer = io.StringIO()
    writer = csv.writer(buffer, delimiter="\t", lineterminator="\n")
    writer.writerow(fields)
    writer.writerows(rows)
    table = buffer.getvalue()
    if args.verify and table.splitlines() != (ROOT / "doi-chieu-do-nhay.tsv").read_text(encoding="utf8").splitlines():
        raise SystemExit("Bảng tính lại khác bảng đối chiếu. Kiểm dữ liệu và tham số.")
    if args.out:
        with args.out.open("w", encoding="utf8", newline="") as target:
            target.write(table)
    else:
        print(table, end="")


if __name__ == "__main__":
    main()
