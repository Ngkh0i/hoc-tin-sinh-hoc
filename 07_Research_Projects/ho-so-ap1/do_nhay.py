"""Phân tích độ nhạy từ dữ liệu trong gói; Python 3, chỉ dùng thư viện chuẩn."""
import argparse
import csv
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parent

from analyze import analyze, read_fasta


def calculate():
    """Đo thành phần GC trong các cửa sổ xác định bởi ranh CDS đã chú giải."""
    sequences = read_fasta(ROOT / "transcripts.fasta")
    result = []
    for accession, protein, n, utr5, cds, utr3, aa, whole_gc in analyze(ROOT):
        seq = sequences[accession]
        # Tách ba miền trên transcript trưởng thành; stop nằm trong miền CDS.
        regions = {"toan_mRNA": seq, "UTR5": seq[:utr5],
                   "CDS": seq[utr5:utr5 + cds], "UTR3": seq[utr5 + cds:]}
        assert regions["UTR5"] + regions["CDS"] + regions["UTR3"] == seq
        assert sum(base in "GC" for base in seq) == whole_gc
        for region, window in regions.items():
            gc = window.count("G") + window.count("C")
            result.append((accession, region, len(window), gc, f"{100 * gc / len(window):.4f}"))
    return ["accession", "region", "nt", "GC_nt", "GC_percent"], result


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
