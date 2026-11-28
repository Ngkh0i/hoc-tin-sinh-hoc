"""Summarize six genes in four matched airway cell lines. Requires Python 3."""
import argparse
import csv
import io
import math
from dataclasses import dataclass
from fractions import Fraction
from itertools import product
from pathlib import Path
from statistics import mean

from analyze import FIELDS, paired_table, read_table

ROOT = Path(__file__).resolve().parent


@dataclass(frozen=True)
class Pair:
    gene: str
    cell: str
    raw_before: int
    raw_after: int
    cpm_before: Fraction
    cpm_after: Fraction

    @property
    def delta(self):
        return self.cpm_after - self.cpm_before

    @property
    def raw_delta(self):
        return self.raw_after - self.raw_before

    def four_decimal_row(self):
        ratio = "NA"
        if self.cpm_after and self.cpm_before:
            ratio = f"{math.log2(self.cpm_after / self.cpm_before):.4f}"
        return (self.gene, self.cell, f"{float(self.cpm_before):.4f}",
                f"{float(self.cpm_after):.4f}", f"{float(self.delta):.4f}", ratio)


def load_verified_pairs(folder):
    counts = folder / "counts.tsv"
    samples = folder / "samples.tsv"
    baseline = paired_table(counts, samples)  # Includes input validation.
    _, genes = read_table(counts)
    _, metadata = read_table(samples)
    cell_ids = sorted({sample["cell"] for sample in metadata})
    by_condition = {(row["cell"], row["dex"]): row for row in metadata}
    pairs = []
    for gene in genes:
        for cell in cell_ids:
            control = by_condition[cell, "untrt"]
            treated = by_condition[cell, "trt"]
            before = int(gene[control["run_id"]])
            after = int(gene[treated["run_id"]])
            pairs.append(Pair(gene["gene_id"], cell, before, after,
                              Fraction(1_000_000 * before, int(control["assigned_fragments"])),
                              Fraction(1_000_000 * after, int(treated["assigned_fragments"]))))

    # Compare by gene and cell. Results must survive reordering of the input files.
    expected_header, expected_rows = read_table(folder / "expected.tsv")
    if tuple(expected_header) != FIELDS:
        raise ValueError("expected.tsv does not have the six required columns")
    expected = sorted(tuple(row[key] for key in FIELDS) for row in expected_rows)
    original = sorted(tuple(row[key] for key in FIELDS)
                      for row in csv.DictReader(io.StringIO(baseline), delimiter="\t"))
    independent = sorted(pair.four_decimal_row() for pair in pairs)
    if len(genes) != 6 or len(cell_ids) != 4 or len(expected) != 24:
        raise ValueError("This report requires the bundled six-gene, four-pair snapshot")
    if independent != expected or original != expected:
        raise ValueError("Pairwise CPM, delta, or log2 ratio differs from expected.tsv")
    return pairs


def directions(values):
    return "/".join(str(n) for n in (sum(v > 0 for v in values),
                                     sum(v < 0 for v in values),
                                     sum(v == 0 for v in values)))


def sign_flip_p(deltas):
    """Two-sided example conditional on exchangeable labels within each pair."""
    observed = abs(sum(deltas))
    extreme = 0
    for signs in product((-1, 1), repeat=len(deltas)):
        permuted = sum(sign * delta for sign, delta in zip(signs, deltas))
        extreme += abs(permuted) >= observed
    return Fraction(extreme, 2 ** len(deltas))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pairs", action="store_true", help="also print the 24 underlying comparisons")
    parser.add_argument("--data-dir", type=Path, default=ROOT,
                        help="folder containing counts.tsv, samples.tsv and expected.tsv")
    args = parser.parse_args()
    try:
        pairs = load_verified_pairs(args.data_dir)
    except (OSError, ValueError, KeyError) as error:
        parser.exit(1, f"Verification failed: {error}\n")

    print("Verified 24/24 gene-cell comparisons against expected.tsv and analyze.py.")
    print("gene_id\tmean_delta_CPM\tCPM_up/down/tie\traw_up/down/tie\topposite_direction\tsign_flip_p")
    for gene in sorted({pair.gene for pair in pairs}):
        group = [pair for pair in pairs if pair.gene == gene]
        deltas = [pair.delta for pair in group]
        raw = [pair.raw_delta for pair in group]
        opposite = [pair.cell for pair in group if pair.raw_delta * pair.delta < 0]
        print(gene, f"{float(mean(deltas)):.4f}", directions(deltas), directions(raw),
              ",".join(opposite) or "-", str(sign_flip_p(deltas)), sep="\t")
    if args.pairs:
        print("\ngene_id\tcell\traw_untrt\traw_trt\tCPM_untrt\tCPM_trt\tdelta_CPM")
        for pair in pairs:
            print(pair.gene, pair.cell, pair.raw_before, pair.raw_after,
                  f"{float(pair.cpm_before):.4f}", f"{float(pair.cpm_after):.4f}",
                  f"{float(pair.delta):.4f}", sep="\t")


if __name__ == "__main__":
    main()
