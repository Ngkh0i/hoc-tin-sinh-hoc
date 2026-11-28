"""Lệnh từ terminal và vị trí ba tệp đầu vào được ghi trong DA04-DESeq2-tren-Colab.md."""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from zipfile import ZipFile, ZIP_DEFLATED


def sha256(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def get_verified(urls, destination, expected):
    for url in urls:
        try:
            with urlopen(Request(url, headers={"User-Agent": "tsh-colab-R/1"}), timeout=120) as src:
                with destination.open("wb") as out:
                    shutil.copyfileobj(src, out)
            if sha256(destination) != expected:
                raise ValueError("Sai SHA256 của " + destination.name)
            return url
        except (OSError, ValueError) as error:
            print(url, error, flush=True)
    raise RuntimeError("Không tải được bản có đúng SHA256: " + destination.name)


def main():
    inputs = ("DA04.zip", "kiem_tra_colab.py", "DA04-R-linux-64-explicit.txt")
    locations = (Path.cwd(), Path("/content"), Path("/"))
    origin = next((p for p in locations if all((p / f).is_file() for f in inputs)), None)
    if origin is None:
        raise FileNotFoundError("Cần tải ba tệp vào cùng thư mục trên runtime: " + ", ".join(inputs))
    output = origin / "DA04-R-moi.zip"
    if output.exists():
        raise FileExistsError("Đã có DA04-R-moi.zip. Tải và đổi tên tệp trước lượt kế tiếp.")
    sys.path.insert(0, str(origin))
    from kiem_tra_colab import compare_deseq2

    with tempfile.TemporaryDirectory(prefix="tsh-deseq2-") as name:
        work = Path(name)
        mamba = work / "micromamba.tar.bz2"
        get_verified(["https://micro.mamba.pm/api/micromamba/linux-64/2.10.0"], mamba,
                     "9a97976244929bbae28fb1fae504e74a3e7e6d1932870e3a03321f01b7fbd07b")
        subprocess.run(["tar", "xjf", str(mamba), "bin/micromamba"], cwd=work, check=True)
        prefix = work / "r-env"
        lock = origin / inputs[2]
        subprocess.run([str(work / "bin/micromamba"), "create", "-y", "--no-rc", "--no-env",
                        "-r", str(work / "cache"), "-p", str(prefix), "-f", str(lock)], check=True)
        data_source = work / "airway_1.30.0.tar.gz"
        mirrors = ["https://bioconductor.posit.co", "https://bioconductor.uib.no",
                   "https://ftp.gwdg.de/pub/misc/bioconductor"]
        suffix = "/packages/3.22/data/experiment/src/contrib/airway_1.30.0.tar.gz"
        src = get_verified([m + suffix for m in mirrors], data_source,
                           "78f2179b25983313d5450876236f92b58c10d0845d62b7a832329e32c871cad1")
        airlib = work / "airway-library"
        airlib.mkdir()
        env = dict(os.environ, PATH=str(prefix / "bin") + os.pathsep + os.environ["PATH"],
                   R_LIBS_USER=str(airlib), LD_LIBRARY_PATH=str(prefix / "lib"),
                   OPENBLAS_NUM_THREADS="1", OMP_NUM_THREADS="1")
        env.pop("R_HOME", None)
        env.pop("R_LIBS_SITE", None)
        subprocess.run([str(prefix / "bin/R"), "CMD", "INSTALL", "--no-docs", "--no-html", "--no-help",
                        "--no-test-load", "-l", str(airlib), str(data_source)], env=env, check=True)
        archive = origin / "DA04.zip"
        with ZipFile(archive) as package:
            if any(not n.startswith("airway/") or len(n.split("/")) != 2 or "\\" in n or ":" in n or
                   n.split("/")[1] in ("", ".", "..") for n in package.namelist()):
                raise ValueError("Cấu trúc DA04.zip sai")
            package.extractall(work)
        project = work / "airway"
        evidence = work / "evidence"
        evidence.mkdir()
        r_output = evidence / "deseq2"
        # Chỉ tiến trình R nhận PATH và thư viện riêng. Python của Colab giữ môi trường đang chạy.
        subprocess.run([str(prefix / "bin/Rscript"), "--vanilla", str(project / "phan-tich-deseq2.R"),
                        str(r_output)], cwd=project, env=env, check=True)
        comparison = compare_deseq2(project, r_output)
        record = {"utc": datetime.now(timezone.utc).isoformat(), "zip_sha256": sha256(archive),
                  "package_lock_sha256": sha256(lock), "colab_release": os.getenv("COLAB_RELEASE_TAG"),
                  "airway_source": src, "airway_sha256": sha256(data_source), "comparison": comparison}
        (evidence / "manifest.json").write_text(json.dumps(record, indent=2, ensure_ascii=False), encoding="utf8")
        with ZipFile(output, "x", compression=ZIP_DEFLATED) as z:
            for p in sorted(evidence.rglob("*")):
                if p.is_file():
                    z.write(p, p.relative_to(evidence).as_posix())
        print("Đã lưu", output, flush=True)


if __name__ == "__main__":
    main()
