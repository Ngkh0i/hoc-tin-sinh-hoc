"""Lời giải tham khảo cho M01 và M02. Dùng Python 3, thư viện chuẩn."""

from collections import Counter

from common import run_cli


def summarize(sequence):
    n_count = sequence.count("N")
    canonical = len(sequence) - n_count
    gc = sequence.count("G") + sequence.count("C")
    gc_pct = f"{100 * gc / canonical:.2f}" if canonical else "NA"
    return len(sequence), canonical, n_count, gc_pct


def count_kmers(sequence, k):
    counts = Counter()
    for start in range(len(sequence) - k + 1):
        word = sequence[start:start + k]
        if "N" not in word:
            counts[word] += 1
    return counts


if __name__ == "__main__":
    run_cli(summarize, count_kmers)
