"""Hai hàm người học tự viết. Có thể làm QC và chạy thử trước khi học k-mer."""

from common import run_cli


def summarize(sequence):
    """Trả về (length, canonical, n_count, gc_pct dưới dạng chuỗi).

    summarize("ACGTNGC") phải trả về (7, 6, 1, "66.67").
    Dùng "NA" khi mẫu số bằng 0; giữ 2 chữ số thập phân với f"{value:.2f}".
    """
    raise NotImplementedError("M01: điền thân hàm summarize trong starter.py")


def count_kmers(sequence, k):
    """Trả về dict {từ: số lần}; count_kmers("AAAAA", 3) phải trả về {"AAA": 3}."""
    raise NotImplementedError("M02: điền thân hàm count_kmers trong starter.py")


if __name__ == "__main__":
    run_cli(summarize, count_kmers)
