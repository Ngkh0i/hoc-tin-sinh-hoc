"""Đánh giá trên một họ giữ riêng. Chạy ngoại tuyến bằng Python 3."""
import argparse
import csv
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parent
# Các amino acid có giá trị Kyte–Doolittle > 0 (bảng ProtScale).
HYDROPHOBIC = frozenset("ACFILMV")
# I, V, L, F, C, M, A đều thuộc nhóm dương.
HOLDOUT = "PF00127"


def predict(aa):
    return "core" if aa in HYDROPHOBIC else "surface"


def metrics(rows, predictions):
    pairs = Counter((row["label"], pred) for row, pred in zip(rows, predictions))
    tp = pairs["surface", "surface"]
    fp = pairs["core", "surface"]
    fn = pairs["surface", "core"]
    tn = pairs["core", "core"]
    return tp, fp, fn, tn


def ratio(numerator, denominator):
    return f"{numerator / denominator:.3f}" if denominator else "NA"


def run(path, holdout, verify, output=None):
    with path.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle, delimiter="\t"))
    keys = {(r["pdb_id"], r["chain"], r["residue_id"]) for r in rows}
    if len(keys) != len(rows) or not rows:
        raise ValueError("Cần bảng có dữ liệu và mỗi residue xuất hiện đúng một lần.")
    for row in rows:
        expected_label = "surface" if float(row["sasa_A2"]) >= 30 else "core"
        if row["label"] != expected_label or row["aa"] not in set("ACDEFGHIKLMNPQRSTVWY") or len(row["aa"]) != 1:
            raise ValueError(f"Nhãn hoặc amino acid không hợp lệ tại {row}.")
    train = [r for r in rows if r["pfam"] != holdout]
    test = [r for r in rows if r["pfam"] == holdout]
    if not train or not test:
        raise ValueError("Họ giữ lại phải có trong bảng, và cần ít nhất một họ khác để train.")
    if any(r["split"] != ("test" if r["pfam"] == HOLDOUT else "train") for r in rows):
        raise ValueError("Cột split không khớp phân hoạch chính thức trong bảng nguồn.")
    train_counts = Counter(row["label"] for row in train)
    majority = "surface" if train_counts["surface"] >= train_counts["core"] else "core"
    print(f"Train: {len(train)} residue, {dict(train_counts)}. Họ test: {holdout}, {len(test)} residue.")
    print("Mô hình             TP  FP  FN  TN  precision  recall  accuracy")
    observed = []
    for name, predictions in [
        ("Đa số train", [majority] * len(test)),
        ("Kyte–Doolittle", [predict(row["aa"]) for row in test]),
    ]:
        tp, fp, fn, tn = metrics(test, predictions)
        observed.append((tp, fp, fn, tn))
        print(f"{name:17} {tp:3} {fp:3} {fn:3} {tn:3}    {ratio(tp,tp+fp):>5}   {ratio(tp,tp+fn):>5}     {ratio(tp+tn,len(test)):>5}")
    if verify:
        if holdout != HOLDOUT or (len(train), len(test)) != (143, 99):
            raise ValueError("Dùng dữ liệu và họ mặc định khi chạy --verify.")
        if observed != [(63, 36, 0, 0), (50, 11, 13, 25)]:
            raise ValueError("Ma trận nhầm lẫn khác kết quả tham chiếu.")
        print("Đạt đối chiếu cho hai ma trận của bộ dữ liệu gốc.")
    if output is not None:
        if output.resolve() == path.resolve():
            raise ValueError("Chọn tên tệp dự đoán khác với tệp dữ liệu đầu vào.")
        fields = ["pdb_id", "chain", "residue_id", "aa", "pfam", "sasa_A2", "label"]
        with output.open("w", encoding="utf-8", newline="") as handle:
            writer = csv.DictWriter(handle, fieldnames=fields + ["majority", "hydropathy"], delimiter="\t", lineterminator="\n")
            writer.writeheader()
            for row in test:
                prediction = {field: row[field] for field in fields}
                prediction.update(majority=majority, hydropathy=predict(row["aa"]))
                writer.writerow(prediction)
    print("\nHai ca sai đầu tiên theo thứ tự tọa độ, mỗi loại một ca:")
    for truth, pred in [("core", "surface"), ("surface", "core")]:
        candidates = [r for r in test if r["label"] == truth and predict(r["aa"]) == pred]
        if candidates:
            row = candidates[0]
            print(f'{row["pdb_id"]}:{row["chain"]}:{row["residue_id"]} {row["aa"]} | SASA {row["sasa_A2"]} Å² | {truth} → dự đoán {pred}')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=ROOT / "residues.tsv")
    parser.add_argument("--holdout", default=HOLDOUT, help="Mã Pfam giữ lại để đánh giá.")
    parser.add_argument("--verify", action="store_true", help="Đối chiếu bảng gốc và ma trận tham chiếu.")
    parser.add_argument("--predictions", type=Path, help="Xuất TSV theo từng residue của họ giữ riêng.")
    args = parser.parse_args()
    run(args.data, args.holdout, args.verify, args.predictions)
