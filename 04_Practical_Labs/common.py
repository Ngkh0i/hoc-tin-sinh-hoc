"""Đọc FASTA và ghi một trong hai báo cáo TSV của học phần."""

import argparse
import csv
import sys
from pathlib import Path


QC_HEADER = ("id", "length", "canonical", "n_count", "gc_pct")
KMER_HEADER = ("id", "kmer", "count")
ALPHABET = frozenset("ACGTN")


def configure_console():
    # Giữ dấu tiếng Việt khi PowerShell chuyển đầu ra sang pipe hoặc tệp.
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")


def read_records(path):
    """Giữ thứ tự bản ghi. Chấp nhận dòng trống, chuỗi nhiều dòng và chữ thường."""
    records = []
    seen = set()
    record_id = None
    bases = []

    def finish_record():
        if not bases:
            raise ValueError(f"Bản ghi {record_id} thiếu trình tự")
        records.append((record_id, "".join(bases)))

    with path.open(encoding="utf-8-sig") as handle:
        for line_number, raw in enumerate(handle, start=1):
            line = raw.strip()
            if not line:
                continue
            if line.startswith(">"):
                if record_id is not None:
                    finish_record()
                fields = line[1:].split()
                if not fields:
                    raise ValueError(f"Dòng {line_number}: thiếu ID")
                record_id = fields[0]
                if record_id in seen:
                    raise ValueError(f"Dòng {line_number}: ID trùng {record_id}")
                seen.add(record_id)
                bases = []
                continue
            if record_id is None:
                raise ValueError(f"Dòng {line_number}: cần tiêu đề bắt đầu bằng >")
            sequence = line.upper()
            invalid = set(sequence) - ALPHABET
            if invalid:
                raise ValueError(
                    f"Dòng {line_number}, ID {record_id}: ký tự ngoài ACGTN {sorted(invalid)}"
                )
            bases.append(sequence)
    if record_id is None:
        raise ValueError("Tệp thiếu bản ghi FASTA")
    finish_record()
    return records


def run_cli(summarize, count_kmers):
    """I/O dùng chung cho bản học viên và lời giải. Một lần chạy trả một bảng."""
    configure_console()
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["qc", "kmers"], help="Loại bảng xuất")
    parser.add_argument("fasta", type=Path)
    parser.add_argument("--k", type=int, default=3, help="Độ dài k-mer, mặc định 3")
    parser.add_argument("--out", type=Path, help="Đường dẫn TSV mới; mặc định in ra màn hình")
    args = parser.parse_args()
    if args.k < 1:
        parser.error("k phải là số nguyên dương")
    try:
        records = read_records(args.fasta)
        if args.mode == "qc":
            header = QC_HEADER
            rows = [(rec_id, *summarize(sequence)) for rec_id, sequence in records]
        else:
            header = KMER_HEADER
            rows = []
            for rec_id, sequence in records:
                counts = count_kmers(sequence, args.k)
                rows.extend((rec_id, word, n) for word, n in sorted(counts.items()))
        if args.out:
            with args.out.open("x", encoding="utf-8", newline="") as handle:
                write_tsv(handle, header, rows)
        else:
            write_tsv(sys.stdout, header, rows)
    except (OSError, ValueError, NotImplementedError) as error:
        parser.exit(1, f"{error}\n")


def write_tsv(handle, header, rows):
    writer = csv.writer(handle, delimiter="\t", lineterminator="\n")
    writer.writerow(header)
    writer.writerows(rows)
