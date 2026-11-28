"""Đối chiếu gói bằng chứng từ kiem_tra_colab.py với ZIP người học và nguồn trên ổ E."""
import argparse
import base64
import csv
import hashlib
import io
import json
import math
import os
from pathlib import Path
import subprocess
import sys
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat


WEB = Path(__file__).resolve().parent
PROJECTS = WEB.parent / "07_Research_Projects"
PNG_NAMES = ("quy-trinh.png", "minh-hoa.png", "do-nhay.png")
TABLE = "doi-chieu-do-nhay.tsv"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def lines(data):
    return data.decode("utf-8-sig").splitlines()


def table(data):
    return list(csv.reader(lines(data), delimiter="\t", strict=True))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_tables(expected, observed):
    a, b = table(expected), table(observed)
    require(len(a) == len(b), f"Số dòng TSV kể cả tiêu đề khác nhau: {len(a)} / {len(b)}")
    for i, (left, right) in enumerate(zip(a, b), 1):
        require(left == right, f"Hàng TSV {i} khác nhau: {left!r} / {right!r}")
    return len(a) - 1


def compare_picture(expected, observed, name, differences):
    """Phân biệt thay đổi do đóng gói PNG với thay đổi raster hoặc kích thước."""
    with Image.open(io.BytesIO(expected)) as src, Image.open(io.BytesIO(observed)) as dst:
        require(src.format == dst.format == "PNG", f"{name} sai định dạng PNG")
        src.load()
        dst.load()
        a, b = src.convert("RGBA"), dst.convert("RGBA")
    item = {"reference_size": a.size, "observed_size": b.size,
            "reference_sha256": sha(expected), "observed_sha256": sha(observed)}
    if expected == observed:
        item["match"] = "bytes"
        return item
    if a.size != b.size:
        item["match"] = "different_size"
    else:
        diff = ImageChops.difference(a, b)
        channels = diff.split()
        maximum = channels[0]
        for channel in channels[1:]:
            maximum = ImageChops.lighter(maximum, channel)
        item["changed_pixels"] = a.width * a.height - maximum.histogram()[0]
        if item["changed_pixels"] == 0:
            item["match"] = "pixels"
            return item
        item["match"] = "different_pixels"
        item["mean_abs_change_per_channel_0_to_255"] = [round(v, 5) for v in ImageStat.Stat(diff).mean]
        item["changed_bbox"] = maximum.getbbox()
    if differences is not None:
        out = differences / name
        out.mkdir(parents=True, exist_ok=True)
        (out / "o-E.png").write_bytes(expected)
        (out / "tai-ve.png").write_bytes(observed)
        if a.size == b.size:
            maximum.point(lambda x: min(255, x * 6)).save(out / "chenh-lech-x6.png")
    return item


def cell_outputs(nb, kind):
    for cell in nb["cells"]:
        for out in cell.get("outputs", []):
            if kind == "png" and "image/png" in out.get("data", {}):
                yield base64.b64decode("".join(out["data"]["image/png"]), validate=False)
            if kind == "text" and out.get("name") == "stdout":
                yield "".join(out["text"]).replace("\r\n", "\n")


def check_notebook(source, executed, meta):
    require(sha(source) == meta["source_sha256"], "Notebook nguồn khác SHA256")
    require(sha(executed) == meta["executed_sha256"], "Notebook đã chạy khác SHA256")
    a, b = json.loads(source), json.loads(executed)
    original = [(c["cell_type"], "".join(c["source"])) for c in a["cells"]]
    seen = [(c["cell_type"], "".join(c["source"])) for c in b["cells"]]
    require(original == seen, "Nội dung của ô notebook đã thay đổi")
    code = [c for c in b["cells"] if c["cell_type"] == "code"]
    require(len(code) == meta["code_cells"] and bool(code), "Đếm ô mã khác nhau")
    counts = [c.get("execution_count") for c in code]
    require(all(isinstance(n, int) and n > 0 for n in counts) and counts == sorted(set(counts)),
            "Số thứ tự thực thi không nhất quán")
    for c in code:
        require(all(out["output_type"] != "error" for out in c["outputs"]), "Notebook chứa lỗi thực thi")
    return a, b, len(code)


def readable_result(key, data):
    rows = list(csv.DictReader(lines(data), delimiter="\t"))
    if key == "DA01":
        cds = {r["accession"]: int(r["nt"]) for r in rows if r["region"] == "CDS"}
        return f"CDS AP1 dài {cds['NM_105581.3']} và {cds['NM_001334400.1']} nt."
    if key == "DA02":
        best = min((r for r in rows if r["prefix_nt"] == "300"), key=lambda r: int(r["differences"]))
        return f"Ở 300 nt, cặp gần nhất {best['accession_A']} × {best['accession_B']} lệch {best['differences']} cột."
    if key == "DA03":
        r = next(r for r in rows if r["min_DP"] == "6" and r["min_ALT_percent"] == "25")
        tp, fn, nc = (int(r[k]) for k in ("TP", "FN", "NC_pos"))
        return f"Phát hiện dương {tp}/{tp+fn} trên vị trí gọi được và {tp}/{tp+fn+nc} trên mọi vị trí dương."
    if key == "DA04":
        r = next(r for r in rows if r["gene_id"] == "ENSG00000000003" and r["cell_removed"] == "none")
        return f"ENSG00000000003 giảm ở {r['negative']}/{r['n_pairs']} cặp; chênh lệch trung bình {r['mean_delta_CPM']} CPM."
    r = next(r for r in rows if r["heldout_pfam"] == "PF00127" and r["SASA_cutoff_A2"] == "30" and r["model"] == "hydropathy")
    return f"PF00127 ở 30 Å², quy tắc kỵ nước dự đoán đúng {int(r['TP']) + int(r['TN'])}/{r['test_n']} residue."


def compare_airway_extensions(meta, source, get, env):
    observed = get("DA04/paired-report.txt")
    local = subprocess.run([sys.executable, "-X", "utf8", str(source / "paired_report.py"), "--pairs"],
                           capture_output=True, check=True, env=env)
    require(lines(local.stdout) == lines(observed) and sha(observed) == meta["paired_report"]["sha256"]
            and meta["paired_report"]["rows"] == 24, "24 hàng của báo cáo ghép cặp khác ổ E")
    status = meta["deseq2"]
    if status["status"] == "unavailable":
        require(bool(status.get("reason")), "Chưa ghi nguyên nhân thiếu R/DESeq2")
        return {"paired_rows": 24, "deseq2": status}
    require(status["status"] == "passed", "Mô hình R báo lỗi")
    reference = {r["gene_id"]: r for r in csv.DictReader(lines((source / "DESeq2-doi-chieu.tsv").read_bytes()), delimiter="\t")}
    records = csv.DictReader(lines(get("DA04/deseq2/gene-trt-so-voi-untrt.tsv")), delimiter="\t")
    seen = set()
    for row in records:
        key = row["gene_id"]
        require(key not in seen, "Gene trong kết quả DESeq2 bị trùng")
        seen.add(key)
        if key in reference:
            for field, expected in reference[key].items():
                if field == "gene_id":
                    continue
                actual = row[field]
                if "NA" in (expected, actual):
                    require(actual == expected, f"DESeq2 {key}.{field}: NA sai")
                else:
                    require(math.isclose(float(actual), float(expected), rel_tol=1e-4, abs_tol=1e-8),
                            f"DESeq2 {key}.{field}: kết quả lệch chuẩn")
    require(len(seen) == 63677 and reference.keys() <= seen, "Sai tập gene DESeq2 toàn ma trận")
    require(get("DA04/deseq2/MA-plot.pdf").startswith(b"%PDF-"), "Thiếu hình MA của mô hình trên R")
    return {"paired_rows": 24, "deseq2": status, "deseq2_genes": len(seen)}


def compare_project(project, meta, get, differences):
    key, folder = project["id"], project["folder"]
    source = PROJECTS / folder
    path = WEB / "goi-do-an" / (key + ".zip")
    digest = sha(path.read_bytes())
    require(meta["status"] == "passed", "Bộ chạy báo đồ án lỗi")
    require(digest == meta["zip_sha256"], "ZIP chạy thực tế khác ZIP phát cho người học")
    result = {"zip_sha256": digest, "figures": {}, "notebooks": {}, "rows": 0}
    with ZipFile(path) as archive:
        def reference(name):
            original = (source / name).read_bytes()
            require(original == archive.read(f"{folder}/{name}"), f"Ổ E và ZIP khác nhau tại {name}")
            return original

        for name in project["files"]:
            reference(name)
        tsv = get(f"{key}/{TABLE}")
        require(sha(tsv) == meta["table_sha256"], "SHA256 của bảng tải về khác manifest")
        result["rows"] = check_tables(reference(TABLE), tsv)
        require(result["rows"] == meta["rows"], "Số dòng khác manifest")
        result["scientific_result"] = readable_result(key, tsv)
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1", PYTHONUTF8="1")
        local = subprocess.run([sys.executable, "-X", "utf8", str(source/"analyze.py"), "--verify"],
                               capture_output=True, check=True, env=env)
        require(lines(local.stdout) == lines(get(f"{key}/analyze.txt")), "analyze.py --verify cho stdout khác ổ E")
        if key == "DA04":
            result.update(compare_airway_extensions(meta, source, get, env))
        for name in PNG_NAMES:
            original, actual = reference(name), get(f"{key}/{name}")
            require(sha(actual) == meta["figures"][name]["sha256"] and
                    sha(original) == meta["figures"][name]["reference_sha256"], f"SHA256 của {name} khác manifest")
            result["figures"][name] = compare_picture(original, actual, key + "/" + name, differences)
        notebooks = {n for n in project["files"] if n.endswith(".ipynb")}
        require(notebooks == set(meta["notebooks"]), "Danh sách notebook trong gói chưa khớp")
        for name in sorted(notebooks):
            a, b, n = check_notebook(reference(name), get(f"{key}/{name}"), meta["notebooks"][name])
            result["notebooks"][name] = n
            if name.startswith(key + "-"):
                inline = list(cell_outputs(b, "png"))
                require(len(inline) == 1 and inline[0] == reference("do-nhay.png"),
                        "Hình độ nhạy hiển thị trong notebook khác PNG đi kèm gói học")
            # Notebook airway nguyên bản còn chứa đáp án số và một hình trong chính ô Jupyter.
            if name == "airway-4-cap-mau.ipynb":
                require("".join(cell_outputs(a,"text")) == "".join(cell_outputs(b,"text")),
                        "Dữ liệu stdout trong notebook airway chuyên đề khác nhau")
                orig, rerun = list(cell_outputs(a,"png")), list(cell_outputs(b,"png"))
                require(len(orig) == len(rerun) == 1, "Notebook airway chuyên đề thiếu hình hiển thị")
                name = "airway-inline.png"
                result["figures"][name] = compare_picture(orig[0], rerun[0], key + "/" + name, differences)
    result["status"] = ("passed" if all(r["match"] in {"pixels", "bytes"} for r in result["figures"].values())
                        else "review_figures")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path, help="ZIP hoặc thư mục bằng chứng lấy từ phiên chạy")
    parser.add_argument("--json", type=Path, help="Ghi thêm kết quả chi tiết")
    parser.add_argument("--differences", type=Path, help="Lưu cặp hình và ảnh chênh cho các raster khác nhau")
    parser.add_argument("--require-colab", action="store_true", help="Yêu cầu dấu hiệu môi trường Google Colab Linux của lần chạy")
    args = parser.parse_args()
    pack = ZipFile(args.evidence) if args.evidence.is_file() else None
    get = pack.read if pack else lambda name: (args.evidence / name).read_bytes()
    try:
        manifest = json.loads(get("manifest.json"))
        runtime = manifest["runtime"]
        if args.require_colab:
            require(runtime["platform"].startswith("Linux") and runtime["content_directory"] and
                    (runtime["colab_release_tag"] or runtime["colab_backend_version"] or runtime["versions"].get("google-colab")),
                    "Bằng chứng thiếu dấu hiệu runtime Google Colab trên Linux")
        projects = json.loads((PROJECTS / "do-an-lon.json").read_text(encoding="utf-8-sig"))
        require({p["id"] for p in projects} == set(manifest["projects"]), "Cần bằng chứng đủ năm đồ án")
        report = {"runtime": manifest["runtime"], "projects": {}}
        for p in projects:
            k = p["id"]
            try:
                item = compare_project(p, manifest["projects"][k], get, args.differences)
            except (ValueError, KeyError, OSError, subprocess.SubprocessError) as exc:
                item = {"status": "failed", "error": str(exc)}
            print(k, item["status"], item.get("scientific_result", item.get("error", "")))
            report["projects"][k] = item
        if args.json is not None:
            args.json.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return int(any(p["status"] != "passed" for p in report["projects"].values()))
    finally:
        if pack:
            pack.close()


if __name__ == "__main__":
    sys.exit(main())

