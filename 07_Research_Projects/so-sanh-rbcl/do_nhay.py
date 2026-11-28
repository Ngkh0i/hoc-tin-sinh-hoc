"""Phân tích độ nhạy từ dữ liệu trong gói; Python 3, chỉ dùng thư viện chuẩn."""
import argparse
import csv
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parent

from analyze import distances, read_fasta


def calculate():
    """Đổi chiều dài tiền tố CDS trong khi giữ nguyên bốn bản ghi và quy tắc so."""
    seqs = read_fasta(ROOT / "rbcl_300.fasta")
    rows = []
    for length in (30, 60, 90, 120, 150, 180, 210, 240, 270, 300):
        for first, second, n, d1, d2, d3, diff, p in distances(seqs, length):
            # Đếm lại theo cách độc lập trên mọi cột, rồi đối chiếu ba vị trí codon.
            explicit = sum(a != b for a, b in zip(seqs[first][:n], seqs[second][:n]))
            assert explicit == diff == d1 + d2 + d3
            rows.append((length, first, second, diff, f"{p:.6f}", d1 + d2, 2 * n // 3))
    return ["prefix_nt", "accession_A", "accession_B", "differences", "p", "diff_pos12", "columns_pos12"], rows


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
