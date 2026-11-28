"""Chạy lại ZIP người học trên một runtime. Ví dụ:

python kiem_tra_colab.py --zips /content/goi-do-an --output /content/evidence.zip

Mỗi notebook dùng một kernel mới trên chính Python gọi lệnh. Dùng --project DA03
để kiểm một gói. Mỗi lần chạy trả về một ZIP riêng kể cả khi một đồ án gặp lỗi.
"""
import argparse
import csv
import hashlib
import io
import json
import math
import os
import platform
import shutil
import subprocess
import sys
import tempfile
import traceback
import zlib
from datetime import datetime, timezone
from importlib import metadata
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZipFile

import matplotlib
import matplotlib.ft2font
import nbformat
from nbclient import NotebookClient


ROWS = {"DA01": 8, "DA02": 60, "DA03": 12, "DA04": 30, "DA05": 18}
FIGURES = ("quy-trinh.png", "minh-hoa.png", "do-nhay.png")


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def runtime():
    versions = {}
    for package in ("google-colab", "numpy", "matplotlib", "pillow", "nbclient",
                    "nbformat", "ipykernel", "jupyter_client", "matplotlib-inline"):
        try:
            versions[package] = metadata.version(package)
        except metadata.PackageNotFoundError:
            versions[package] = None
    versions.update(freetype=matplotlib.ft2font.__freetype_version__, zlib=zlib.ZLIB_RUNTIME_VERSION)
    font = Path(matplotlib.get_data_path()) / "fonts/ttf/DejaVuSans.ttf"
    return {"platform": platform.platform(), "python": platform.python_version(),
            "colab_release_tag": os.environ.get("COLAB_RELEASE_TAG"),
            "colab_backend_version": os.environ.get("COLAB_BACKEND_VERSION"),
            "content_directory": Path("/content").is_dir(),
            "versions": versions, "font_sha256": sha256(font)}


def register_python_kernel(temp):
    # Jupyter có thể cài nhiều kernelspec. Buộc notebook dùng môi trường chạy phép kiểm.
    registry = temp / "jupyter"
    spec = registry / "kernels" / "tsh-verify" / "kernel.json"
    spec.parent.mkdir(parents=True)
    spec.write_text(json.dumps({
        "argv": [sys.executable, "-X", "utf8", "-m", "ipykernel_launcher", "-f", "{connection_file}"],
        "display_name": "Python (tái lập ZIP)", "language": "python",
        "env": {"MPLBACKEND": "module://matplotlib_inline.backend_inline", "PYTHONUTF8": "1"},
    }), encoding="utf8")
    old = os.environ.get("JUPYTER_PATH")
    os.environ["JUPYTER_PATH"] = str(registry) + (os.pathsep + old if old else "")


def execute_notebook(source, target, kernel_temp=None):
    original = nbformat.read(source, as_version=4)
    code = [cell for cell in original.cells if cell.cell_type == "code"]
    require(code and all(cell.source.strip() for cell in code), f"{source.name}: ô mã rỗng")
    for cell in code:
        cell.outputs, cell.execution_count = [], None
    client = NotebookClient(original, kernel_name="tsh-verify", timeout=180, allow_errors=False)
    try:
        options = {"cwd": str(source.parent)}
        if kernel_temp is not None:
            kernel_temp.mkdir()
            # tempfile trong kernel vẫn tạo thư mục riêng của notebook. Giữ thư mục ấy dưới
            # work cho tới khi đọc xong TSV thật và dọn được dữ liệu của lượt kiểm.
            options["env"] = dict(os.environ, TMP=str(kernel_temp), TEMP=str(kernel_temp), TMPDIR=str(kernel_temp))
        client.execute(**options)
    finally:
        nbformat.write(original, target)
    require(all(cell.execution_count is not None for cell in code), f"{source.name}: thiếu ô mã")
    images = sum("image/png" in out.get("data", {}) for cell in code for out in cell.outputs)
    require(images > 0, f"{source.name}: thiếu hình trong output")
    return {"source_sha256": sha256(source), "executed_sha256": sha256(target),
            "code_cells": len(code), "inline_pngs": images}


def run_program(path, args=()):
    command = [sys.executable, "-X", "utf8", str(path), *args]
    run = subprocess.run(command, cwd=path.parent, encoding="utf8", capture_output=True, timeout=180)
    if run.returncode:
        raise RuntimeError(f"{path.name} ({run.returncode}): {run.stderr[-3000:]}")
    return run.stdout


def read_rows(path):
    with path.open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file, delimiter="\t"))


def verify_paired_report(folder, target):
    output = run_program(folder / "paired_report.py", ["--pairs"])
    _, divider, detail = output.partition("\n\ngene_id\tcell\t")
    require(divider, "DA04: thiếu bảng ghép cặp chi tiết")
    pairs = list(csv.DictReader(io.StringIO("gene_id\tcell\t" + detail), delimiter="\t"))
    fields = ("gene_id", "cell", "CPM_untrt", "CPM_trt", "delta_CPM")
    expected_fields = ("gene_id", "cell", "control_CPM", "treated_CPM", "delta_CPM")
    expected = read_rows(folder / "expected.tsv")
    actual = sorted(tuple(r[k] for k in fields) for r in pairs)
    require(len(pairs) == 24 and actual == sorted(tuple(r[k] for k in expected_fields) for r in expected),
            "DA04: bảng --pairs lệch 24 hàng tham chiếu")
    path = target / "paired-report.txt"
    path.write_text(output, encoding="utf8", newline="\n")
    return {"rows": len(pairs), "sha256": sha256(path)}


def compare_deseq2(folder, out):
    reference = read_rows(folder / "DESeq2-doi-chieu.tsv")
    ids = {r["gene_id"] for r in reference}
    with (out / "gene-trt-so-voi-untrt.tsv").open(encoding="utf8", newline="") as handle:
        observed = {r["gene_id"]: r for r in csv.DictReader(handle, delimiter="\t") if r["gene_id"] in ids}
    require(len(ids) == len(reference) == 6 and observed.keys() == ids, "DESeq2: thiếu gene đối chiếu")
    # Vi sai lặp số học giữa phiên bản phải nhỏ và được ghi lại. NA phải trùng từng ô.
    relative_tol, absolute_tol = 1e-4, 1e-8
    max_delta, missing, finite = {}, 0, 0
    for record in reference:
        gene_id = record["gene_id"]
        for field, expected in record.items():
            if field == "gene_id":
                continue
            actual = observed[gene_id][field]
            if expected == "NA" or actual == "NA":
                require(actual == expected, f"DESeq2: {gene_id} {field} lệch NA ({actual}, {expected})")
                missing += 1
            else:
                a, b = float(actual), float(expected)
                require(math.isclose(a, b, rel_tol=relative_tol, abs_tol=absolute_tol),
                        f"DESeq2: {gene_id} {field} tính {a}, tham chiếu {b}")
                finite += 1
                max_delta[field] = max(max_delta.get(field, 0.0), abs(a - b))
    samples = {(r["run_id"], r["cell"], r["dex"], int(r["assigned_fragments"])) for r in read_rows(folder / "samples.tsv")}
    generated = read_rows(out / "thu-vien.tsv")
    require(len(generated) == len(samples) == 8 and
            {(r["run_id"], r["cell"], r["dex"], int(r["assigned"])) for r in generated} == samples,
            "DESeq2: nhãn hoặc tổng thư viện lệch với tám mẫu gốc")
    require((out / "MA-plot.pdf").read_bytes().startswith(b"%PDF-"), "DESeq2: thiếu hình MA PDF")
    return {"reference_genes": len(ids), "libraries": len(samples), "finite_cells": finite, "na_cells": missing,
            "relative_tolerance": relative_tol, "absolute_tolerance": absolute_tol, "max_abs_delta": max_delta}


def optional_deseq2(folder, target):
    rscript = shutil.which("Rscript")
    if rscript is None:
        return {"status": "unavailable", "reason": "Rscript is absent from PATH"}
    probe = """cat(R.version.string, "\\n", sep="")
for (p in c("DESeq2","airway","SummarizedExperiment")) {
  v <- if (requireNamespace(p, quietly=TRUE)) as.character(packageVersion(p)) else "MISSING"
  cat(p, v, sep="=", fill=TRUE)
}"""
    result = subprocess.run([rscript, "--vanilla", "-e", probe], capture_output=True, text=True,
                            encoding="utf8", errors="replace", check=True, timeout=120)
    header, *lines = result.stdout.strip().splitlines()
    versions = dict(line.split("=", 1) for line in lines if "=" in line)
    require(set(versions) == {"DESeq2", "airway", "SummarizedExperiment"}, "R: phép dò thiếu kết quả")
    missing = [p for p, version in versions.items() if version == "MISSING"]
    runtime = {"r_version": header, "packages": versions}
    if missing:
        return dict(runtime, status="unavailable", reason="Missing R packages: " + ", ".join(missing))
    out = target / "deseq2"
    command = [rscript, "--vanilla", str(folder / "phan-tich-deseq2.R"), str(out)]
    result = subprocess.run(command, cwd=folder, capture_output=True, encoding="utf8",
                            errors="replace", timeout=900)
    (target / "deseq2-run.txt").write_text(result.stdout + "\n" + result.stderr, encoding="utf8")
    require(result.returncode == 0, "Rscript phan-tich-deseq2.R: " + result.stderr[-2000:])
    return dict(runtime, status="passed", **compare_deseq2(folder, out))


def execute_project_notebooks(project_id, archive, work, target, evidence, startup):
    """Chạy notebook chính trước khi giải nén bản tham chiếu dành cho mã độc lập."""
    evidence["zip_sha256"] = sha256(archive)
    with ZipFile(archive) as package:
        paths = [PurePosixPath(name) for name in package.namelist()]
        require(all(len(p.parts) == 2 and not p.is_absolute() and ".." not in p.parts
                    and ":" not in str(p) and "\\" not in str(p) for p in paths),
                f"{project_id}: cấu trúc gói phải là thu-muc/tep")
        require(len(paths) == len(set(paths)) and len({p.parent for p in paths}) == 1,
                f"{project_id}: trùng tệp hoặc có nhiều thư mục gốc")
        folder_name = paths[0].parts[0]
        primary_name = f"{project_id}-xuong-thuc-hanh.ipynb"
        folder = work / "reference" / folder_name
        if startup == "zip":
            student = work / "student"
            student.mkdir(parents=True)
            primary = student / primary_name
            primary.write_bytes(package.read(f"{folder_name}/{primary_name}"))
            local_zip = student / archive.name
            shutil.copyfile(archive, local_zip)
            require(sha256(local_zip) == evidence["zip_sha256"], "ZIP cạnh notebook bị thay đổi")
            initial = sorted(p.name for p in student.iterdir())
            require(initial == sorted((archive.name, primary_name)), "Thư mục người học có sẵn dữ liệu khác")
            evidence["startup"] = {"mode": "zip", "initial_files": initial}
            evidence["notebooks"][primary_name] = execute_notebook(primary, target / primary_name, work / "kernel-tmp")
            # Bằng chứng là chính tệp phát sinh từ notebook trong work, ở vị trí do bài tự chọn.
            results = list(work.rglob("ket-qua-notebook.tsv"))
            require(len(results) == 1, f"{project_id}: cần đúng một TSV sinh từ notebook, thấy {len(results)}")
            calculated = results[0]
            data_folder = calculated.parent
            for name in ("analyze.py", "do_nhay.py", "ve_hinh.py", "doi-chieu-do-nhay.tsv"):
                require((data_folder / name).read_bytes() == package.read(f"{folder_name}/{name}"),
                        f"{project_id}: {name} nơi notebook chạy khác ZIP")
            evidence["startup"]["result_file"] = calculated.relative_to(work).as_posix()
            package.extractall(folder.parent)
        else:
            package.extractall(folder.parent)
            evidence["notebooks"][primary_name] = execute_notebook(folder / primary_name, target / primary_name)
            calculated = folder / "ket-qua-notebook.tsv"
            evidence["startup"] = {"mode": "extracted", "result_file": calculated.relative_to(work).as_posix()}
    for notebook in sorted(folder.glob("*.ipynb")):
        if notebook.name != primary_name:
            evidence["notebooks"][notebook.name] = execute_notebook(notebook, target / notebook.name)
    return folder, calculated


def check_project(project_id, archive, work, target, evidence, startup):
    folder, calculated = execute_project_notebooks(project_id, archive, work, target, evidence, startup)

    # Notebook viết TSV mới rồi tự đối chiếu. Thu chính tệp sinh ra, giữ tên chuẩn trong ZIP bằng chứng.
    rows = read_rows(calculated)
    require(len(rows) == ROWS[project_id] and rows == read_rows(folder / "doi-chieu-do-nhay.tsv"),
            f"{project_id}: bảng tính lại lệch chuẩn hoặc sai số hàng")
    table = target / "doi-chieu-do-nhay.tsv"
    shutil.copyfile(calculated, table)
    evidence.update(rows=len(rows), table_sha256=sha256(table))
    # Chương trình chính mỗi đồ án có --verify với chuẩn sinh học độc lập của bài.
    analysis = run_program(folder / "analyze.py", ["--verify"])
    (target / "analyze.txt").write_text(analysis, encoding="utf8", newline="\n")
    evidence["assertions"] = "Notebook assertions, toàn bộ TSV và analyze.py --verify đạt."

    reference_hashes = {name: sha256(folder / name) for name in FIGURES}
    for name in FIGURES:
        (folder / name).unlink()  # Chỉ xóa bản sao trong thư mục tạm để buộc vẽ mới cả ba hình.
    run_program(folder / "ve_hinh.py")
    for name in FIGURES:
        figure = folder / name
        shutil.copyfile(figure, target / name)
        evidence["figures"][name] = {"sha256": sha256(figure), "reference_sha256": reference_hashes[name]}
    if project_id == "DA04":
        evidence["paired_report"] = verify_paired_report(folder, target)
        evidence["deseq2"] = optional_deseq2(folder, target)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--zips", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--project", choices=ROWS, action="append")
    parser.add_argument("--startup", choices=("zip", "extracted"), default="zip",
                        help="Mặc định mở từ notebook và ZIP cạnh nhau. Dùng extracted để kiểm cách đã giải nén sẵn.")
    args = parser.parse_args()
    report = {"started_utc": datetime.now(timezone.utc).isoformat(), "runtime": runtime(), "projects": {}}
    passed = True
    with tempfile.TemporaryDirectory(prefix="tsh-colab-") as tmp:
        temp = Path(tmp)
        register_python_kernel(temp)
        results = temp / "evidence"
        for project_id in dict.fromkeys(args.project or ROWS):
            target = results / project_id
            target.mkdir(parents=True)
            evidence = {"notebooks": {}, "figures": {}, "status": "failed"}
            report["projects"][project_id] = evidence
            try:
                check_project(project_id, args.zips / f"{project_id}.zip", temp / project_id,
                              target, evidence, args.startup)
                evidence["status"] = "passed"
                print(project_id, len(evidence["notebooks"]), "notebook(s),", evidence["rows"], "rows, 3 PNG", flush=True)
            except Exception as exc:
                passed = False
                evidence["error"] = str(exc)
                (target / "error.txt").write_text(traceback.format_exc(), encoding="utf8")
                print(project_id, "FAILED", exc, file=sys.stderr, flush=True)
        report["finished_utc"] = datetime.now(timezone.utc).isoformat()
        (results / "manifest.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf8")
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with ZipFile(args.output, "w", compression=ZIP_DEFLATED) as evidence_zip:
            for path in sorted(results.rglob("*")):
                if path.is_file():
                    evidence_zip.write(path, path.relative_to(results).as_posix())
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
