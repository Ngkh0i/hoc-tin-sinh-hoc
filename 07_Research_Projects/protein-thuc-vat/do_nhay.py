"""Phân tích độ nhạy từ dữ liệu trong gói; Python 3, chỉ dùng thư viện chuẩn."""
import argparse
import csv
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parent

from collections import Counter
from analyze import metrics, predict


def calculate():
    """Đổi cả họ giữ riêng và ngưỡng gán nhãn; quy tắc hydropathy luôn cố định."""
    with (ROOT / "residues.tsv").open(encoding="utf8", newline="") as source:
        original = list(csv.DictReader(source, delimiter="\t"))
    rows = []
    for cutoff in (20, 30, 40):
        # Tạo lại nhãn từ SASA cho phân tích độ nhạy, giữ nguyên đặc trưng và tọa độ.
        labeled = [dict(r, label="surface" if float(r["sasa_A2"]) >= cutoff else "core")
                   for r in original]
        for family in sorted({r["pfam"] for r in labeled}):
            train, test = [r for r in labeled if r["pfam"] != family], [r for r in labeled if r["pfam"] == family]
            train_counts = Counter(r["label"] for r in train)
            majority = "surface" if train_counts["surface"] >= train_counts["core"] else "core"
            for model in ("majority", "hydropathy"):
                guessed = [majority if model == "majority" else predict(r["aa"]) for r in test]
                tp, fp, fn, tn = metrics(test, guessed)
                assert tp + fp + fn + tn == len(test)
                rows.append((family, cutoff, model, len(test), tp, fp, fn, tn, f"{(tp + tn) / len(test):.6f}"))
    return ["heldout_pfam", "SASA_cutoff_A2", "model", "test_n", "TP", "FP", "FN", "TN", "accuracy"], rows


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
