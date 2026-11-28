"""Compute descriptive paired CPM from the bundled airway snapshot (Python 3)."""
import csv
import io
import math
from argparse import ArgumentParser
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FIELDS = ("gene_id", "cell", "control_CPM", "treated_CPM", "delta_CPM", "log2_ratio")


def read_table(path):
    with path.open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source, delimiter="\t")
        header = reader.fieldnames or []
        if len(header) != len(set(header)):
            raise ValueError(f"Duplicate column: {path.name}")
        rows = list(reader)
        if any(None in row or None in row.values() for row in rows):
            raise ValueError(f"Malformed row: {path.name}")
        return header, rows


def paired_table(counts_path, samples_path):
    header, genes = read_table(counts_path)
    _, samples = read_table(samples_path)
    totals = {}
    pairs = defaultdict(dict)
    for sample in samples:
        run = sample["run_id"]
        cell = sample["cell"]
        condition = sample["dex"]
        total = int(sample["assigned_fragments"])
        if not run or not cell or run in totals or condition in pairs[cell]:
            raise ValueError("Missing or duplicate run/cell-condition")
        if total <= 0 or condition not in {"trt", "untrt"}:
            raise ValueError("Invalid library size or condition")
        totals[run] = total
        pairs[cell][condition] = run
    if not pairs or any(set(pair) != {"trt", "untrt"} for pair in pairs.values()):
        raise ValueError("Each cell line must have one untreated and one treated sample")
    if "gene_id" not in header or set(header) - {"gene_id"} != set(totals):
        raise ValueError("Count columns and metadata run IDs differ")

    result = io.StringIO()
    writer = csv.writer(result, delimiter="\t", lineterminator="\n")
    writer.writerow(FIELDS)
    seen = set()
    for gene in genes:
        gene_id = gene["gene_id"]
        if not gene_id or gene_id in seen:
            raise ValueError("Missing or duplicate gene ID")
        seen.add(gene_id)
        raw = {run: int(gene[run]) for run in totals}
        if any(n < 0 or n > totals[run] for run, n in raw.items()):
            raise ValueError(f"Invalid raw count for {gene_id}")
        for cell, pair in sorted(pairs.items()):
            ctrl, treated = pair["untrt"], pair["trt"]
            before = raw[ctrl] / totals[ctrl] * 1e6
            after = raw[treated] / totals[treated] * 1e6
            ratio = f"{math.log2(after / before):.4f}" if before and after else "NA"
            writer.writerow((gene_id, cell, f"{before:.4f}", f"{after:.4f}",
                             f"{after-before:.4f}", ratio))
    return result.getvalue()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--counts", type=Path, default=ROOT / "counts.tsv")
    parser.add_argument("--samples", type=Path, default=ROOT / "samples.tsv")
    parser.add_argument("--out", type=Path, help="Write TSV; by default print to stdout")
    parser.add_argument("--verify", action="store_true", help="Compare with expected.tsv")
    args = parser.parse_args()
    table = paired_table(args.counts, args.samples)
    if args.verify and table.splitlines() != (ROOT / "expected.tsv").read_text(encoding="utf-8").splitlines():
        parser.exit(1, "Results differ from expected.tsv\n")
    if args.out:
        with args.out.open("w", encoding="utf-8", newline="") as output:
            output.write(table)
    else:
        print(table, end="")


if __name__ == "__main__":
    main()
