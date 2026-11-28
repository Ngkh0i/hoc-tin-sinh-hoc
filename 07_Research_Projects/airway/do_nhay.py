"""Phân tích độ nhạy từ dữ liệu trong gói; Python 3, chỉ dùng thư viện chuẩn."""
import argparse
import csv
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parent

from statistics import mean
from analyze import read_table


def calculate():
    """Tính chênh CPM theo cặp từ số đếm rồi bỏ từng dòng tế bào một lần."""
    _, genes = read_table(ROOT / "counts.tsv")
    _, samples = read_table(ROOT / "samples.tsv")
    by_cell = {}
    for sample in samples:
        pair = by_cell.setdefault(sample["cell"], {})
        assert sample["dex"] not in pair
        pair[sample["dex"]] = (sample["run_id"], int(sample["assigned_fragments"]))
    rows = []
    for gene in genes:
        delta = {}
        for cell, pair in by_cell.items():
            # Dùng đúng mẫu số toàn thư viện cho từng run, giữ nguyên cặp sinh học.
            nc, nt = pair["untrt"], pair["trt"]
            delta[cell] = 1e6 * (int(gene[nt[0]]) / nt[1] - int(gene[nc[0]]) / nc[1])
        for removed in ["none", *sorted(delta)]:
            kept = [v for cell, v in delta.items() if cell != removed]
            rows.append((gene["gene_id"], removed, len(kept), sum(v > 0 for v in kept),
                         sum(v < 0 for v in kept), sum(v == 0 for v in kept), f"{mean(kept):.6f}"))
    return ["gene_id", "cell_removed", "n_pairs", "positive", "negative", "zero", "mean_delta_CPM"], rows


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
