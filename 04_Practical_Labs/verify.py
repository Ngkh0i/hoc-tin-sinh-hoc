"""Chấm báo cáo thực tế của CLI và kiểm tra dấu vân tay dữ liệu."""

import argparse
import csv
import hashlib
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from common import configure_console


ROOT = Path(__file__).resolve().parent


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_manifest():
    with (ROOT / "data/manifest.tsv").open(encoding="utf-8", newline="") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            path = ROOT / "data" / row["file"]
            digest = hashlib.sha256(path.read_bytes()).hexdigest()
            require(digest == row["sha256"], f"Sai SHA-256: {path.name}")
            with path.open(encoding="utf-8") as data:
                if row["format"] == "FASTA":
                    count = sum(line.startswith(">") for line in data)
                else:
                    count = sum(1 for _ in csv.DictReader(data, delimiter="\t"))
            require(count == int(row["records"]), f"Sai số bản ghi: {path.name}")
            print(f"OK {path.name}: {count} bản ghi, đúng SHA-256")


def run(script, *arguments):
    return subprocess.run(
        [sys.executable, "-B", str(ROOT / script), *map(str, arguments)],
        capture_output=True, text=True, encoding="utf-8",
        env={**os.environ, "PYTHONIOENCODING": "utf-8"},
    )


def check_fixture(script, data_name, mode):
    suffix = "qc" if mode == "qc" else "k3"
    expected = (ROOT / "expected" / f"{data_name}_{suffix}.tsv").read_text(encoding="utf-8")
    result = run(script, mode, ROOT / "data" / f"{data_name}.fasta")
    require(result.returncode == 0, result.stderr.strip() or "CLI không chạy được")
    require(
        result.stdout.splitlines() == expected.splitlines(),
        f"Sai bảng {data_name}/{mode}. So sánh từng dòng với expected/{data_name}_{suffix}.tsv",
    )
    print(f"OK {data_name}/{mode}")


def check_parser(script):
    bad_inputs = {
        "duplicate": ">id a\nA\n>id b\nC\n",
        "symbol": ">id\nAC-X\n",
        "empty": ">one\n>two\nAC\n",
        "no_header": "AAA\n",
        "empty_id": ">\nA\n",
    }
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "example.fasta"
        for name, example in bad_inputs.items():
            path.write_text(example, encoding="utf-8")
            result = run(script, "qc", path)
            require(result.returncode != 0 and not result.stdout, f"Lọt dữ liệu lỗi: {name}")
    print("OK 5 trường hợp FASTA không hợp lệ")


def check_kmer_edges(script):
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "example.fasta"
        path.write_text(">one\nAC\n>two\nGT\n", encoding="utf-8")
        for k, rows in [(1, ["one\tA\t1", "one\tC\t1", "two\tG\t1", "two\tT\t1"]), (3, [])]:
            result = run(script, "kmers", path, "--k", k)
            require(result.returncode == 0, result.stderr.strip())
            require(result.stdout.splitlines()[1:] == rows, f"Sai đoạn ngắn hoặc ranh giới bản ghi (k={k})")
        require(run(script, "kmers", path, "--k", 0).returncode != 0, "k=0 phải báo lỗi")
    print("OK k=1, k lớn hơn từng bản ghi, ranh giới bản ghi và k=0")


def main():
    configure_console()
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--script", choices=["solution.py", "starter.py"], default="solution.py")
    parser.add_argument("--dataset", choices=["all", "practice", "transfer"], default="all")
    parser.add_argument("--mode", choices=["all", "qc", "kmers"], default="all")
    parser.add_argument("--manifest-only", action="store_true")
    args = parser.parse_args()
    try:
        check_manifest()
        if args.manifest_only:
            return
        data_names = ["practice", "transfer"] if args.dataset == "all" else [args.dataset]
        modes = ["qc", "kmers"] if args.mode == "all" else [args.mode]
        for data_name in data_names:
            for mode in modes:
                check_fixture(args.script, data_name, mode)
        check_parser(args.script)
        if "kmers" in modes:
            check_kmer_edges(args.script)
    except (ValueError, OSError) as error:
        raise SystemExit(str(error))


if __name__ == "__main__":
    main()
