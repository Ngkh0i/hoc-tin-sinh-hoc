"""Chạy trên Linux/WSL với Google Colab CLI. Chỉ cấp một phiên CPU mới cho lượt kiểm này.

python3 chay_5_goi_colab.py --colab /duong/dan/colab --auth adc --output /duong/dan/bang-chung.zip
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import time
import uuid
from zipfile import ZipFile


WEB = Path(__file__).resolve().parent
IDS = [f"DA{i:02d}" for i in range(1, 6)]
PREFIX = "TSH-COLAB-JSON="
# Heartbeat uses a new short-lived CLI connection. The guest subprocess remains alive if a poll fails.
POLL_SECONDS = 15
RUN_LIMIT = 35 * 60
URL = re.compile(r"https?://[^\s'\"<>]+")
SECRET = re.compile(r"(?i)((?:access_token|refresh_token|proxy-token|id_token|authorization|code)[=:\s]+)[^\s,;]+")
BEARER = re.compile(r"\b(?:ya29\.|1//|eyJ)[A-Za-z0-9._~-]{12,}")
ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def clean(message):
    message = ANSI.sub("", message)
    message = URL.sub("[URL]", message)
    message = SECRET.sub(r"\1[redacted]", message)
    return BEARER.sub("[redacted]", message)


class Client:
    def __init__(self, binary, auth, session):
        self.command = [binary, "--auth", auth]
        self.session = session

    def call(self, action, *args, code=None, timeout=120):
        command = [*self.command, action, "-s", self.session, *map(str, args)]
        try:
            proc = subprocess.run(command, input=code if code is not None else "", capture_output=True,
                                  encoding="utf8", errors="replace", timeout=timeout)
        except subprocess.TimeoutExpired:
            raise RuntimeError(f"Colab {action} quá {timeout} giây.") from None
        if proc.returncode:
            detail = clean(proc.stdout + "\n" + proc.stderr).strip().splitlines()
            raise RuntimeError(f"Colab {action} trả mã {proc.returncode}. " + "\n".join(detail[-4:])[:900])
        return proc.stdout

    def execute(self, body):
        result = self.call("exec", "--timeout", "50", code=body, timeout=110)
        for line in reversed(result.splitlines()):
            if line.startswith(PREFIX):
                return json.loads(line[len(PREFIX):])
        raise RuntimeError("Colab exec chưa trả thông điệp xác nhận của bộ chạy. " + clean(result)[-350:])


def locate_workspace(client, tmp):
    # Jupyter Contents có thể đặt thư mục gốc tại / hoặc /content.
    marker = Path(tmp) / (client.session + ".txt")
    marker.write_text(client.session, encoding="ascii")
    error = None
    for prefix in ("", "content/"):
        try:
            client.call("upload", marker, prefix + marker.name)
            reply = client.execute(f"""
from pathlib import Path
import json
name = {marker.name!r}
places = [p / name for p in (Path.cwd(), Path('/content'), Path('/'))]
if {prefix!r}:
    places.insert(0, Path('/') / {prefix!r} / name)
marker = next((p for p in places if p.is_file() and p.read_text() == {client.session!r}), None)
assert marker is not None, 'Không tìm thấy tệp thăm dò Jupyter Contents'
job = marker.parent / {client.session!r}
job.mkdir(exist_ok=True)
print({PREFIX!r} + json.dumps({{'directory': str(job.resolve())}}))
""")
            return reply["directory"], prefix + client.session + "/"
        except RuntimeError as exc:
            error = exc
    raise RuntimeError(f"Không tìm thấy gốc tệp trên VM. {error}")


# The child writes a completion receipt even if a project fails. Only its ZIP is downloaded as evidence.
WORKER = """
import hashlib, json, os, subprocess, sys, traceback
from pathlib import Path
job = Path(sys.argv[1])
report = job / 'evidence.zip'
state = {}
try:
    command = [sys.executable, '-u', str(job/'kiem_tra_colab.py'), '--zips', str(job), '--output', str(report)]
    state['exit'] = subprocess.call(command, cwd=job)
    if report.is_file():
        state['sha256'] = hashlib.sha256(report.read_bytes()).hexdigest()
except Exception:
    state['exit'] = 2
    traceback.print_exc()
finally:
    temp = job / 'finished.tmp'
    temp.write_text(json.dumps(state), encoding='utf8')
    temp.replace(job / 'finished.json')
"""


def launch(client, physical, hashes):
    code = f"""
import hashlib, json, os, subprocess, sys
from pathlib import Path
job = Path({physical!r})
for name, wanted in {hashes!r}.items():
    assert hashlib.sha256((job / name).read_bytes()).hexdigest() == wanted, 'SHA256 upload: ' + name
with (job / 'worker.log').open('w') as log:
    task = subprocess.Popen([sys.executable, '-u', '-c', {WORKER!r}, str(job)], cwd=job, stdout=log,
                            stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, start_new_session=True)
print({PREFIX!r} + json.dumps({{'started': True}}))
"""
    if client.execute(code).get("started") is not True:
        raise RuntimeError("Không nhận được xác nhận khởi chạy bộ kiểm.")


def monitor(client, physical):
    code = f"""
import json
from pathlib import Path
job = Path({physical!r})
done = job / 'finished.json'
lines = (job / 'worker.log').read_text(encoding='utf8', errors='replace').splitlines()
state = json.loads(done.read_text()) if done.is_file() else {{}}
state['progress'] = [s[:250] for s in lines if s.startswith(('DA01 ', 'DA02 ', 'DA03 ', 'DA04 ', 'DA05 '))]
if 'exit' in state and 'sha256' not in state:
    state['error'] = lines[-3:]
print({PREFIX!r} + json.dumps(state))
"""
    deadline = time.monotonic() + RUN_LIMIT
    emitted, attempts = set(), 0
    while time.monotonic() < deadline:
        try:
            result = client.execute(code)
            attempts = 0
        except RuntimeError:
            attempts += 1
            if attempts >= 3:
                raise
        else:
            for entry in result["progress"]:
                if entry not in emitted:
                    emitted.add(entry)
                    print(clean(entry), flush=True)
            if "exit" in result:
                return result
        time.sleep(POLL_SECONDS)
    raise RuntimeError(f"Vượt giới hạn kiểm {RUN_LIMIT // 60} phút trên Colab.")


def run(args):
    output = args.output.resolve()
    if output.exists():
        raise ValueError(f"Tệp bằng chứng đã tồn tại: {output}")
    files = [WEB / "goi-do-an" / (key + ".zip") for key in IDS] + [WEB / "kiem_tra_colab.py"]
    hashes = {p.name: digest(p) for p in files}
    output.parent.mkdir(parents=True, exist_ok=True)
    session = "tsh-" + uuid.uuid4().hex[:16]
    client = Client(os.path.expanduser(args.colab), args.auth, session)
    print("Đang cấp phiên CPU", session, flush=True)
    # Every CLI operation names this freshly generated session explicitly, including cleanup.
    created = False
    try:
        client.call("new", timeout=240)
        created = True
        with tempfile.TemporaryDirectory(prefix=".tsh-colab-", dir=output.parent) as tmp:
            physical, contents = locate_workspace(client, tmp)
            for p in files:
                client.call("upload", p, contents + p.name, timeout=150)
            launch(client, physical, hashes)
            print("VM đã đối chiếu SHA256 của 5 ZIP và bắt đầu chạy.", flush=True)
            state = monitor(client, physical)
            if not state.get("sha256"):
                raise RuntimeError("Bộ chạy chưa tạo ZIP bằng chứng. " + clean("\n".join(state.get("error", [])))[:600])
            local = Path(tmp) / "result.zip"
            for i in range(3):
                try:
                    client.call("download", contents + "evidence.zip", local, timeout=300)
                    if digest(local) != state["sha256"]:
                        raise RuntimeError("SHA256 của tệp tải về khác tệp trên Colab.")
                    break
                except RuntimeError:
                    if i == 2:
                        raise
                    time.sleep(2)
            with ZipFile(local) as archive:
                if archive.testzip():
                    raise RuntimeError("Lỗi CRC trong bằng chứng tải về.")
                manifest = json.loads(archive.read("manifest.json"))
                if set(manifest["projects"]) != set(IDS):
                    raise RuntimeError("Manifest không chứa đúng năm đồ án.")
                for key, item in manifest["projects"].items():
                    if item.get("zip_sha256") != hashes[key + ".zip"]:
                        raise RuntimeError(f"SHA256 trong bằng chứng {key} khác ZIP người học.")
            try:
                os.link(local, output)
            except FileExistsError:
                raise
            except OSError:
                # Some Windows-mounted paths do not support hard links from WSL.
                with output.open("xb") as target, local.open("rb") as downloaded:
                    try:
                        shutil.copyfileobj(downloaded, target)
                    except OSError:
                        target.close()
                        output.unlink()
                        raise
            print("Đã tải và kiểm SHA256 của", output, flush=True)
            return int(state["exit"])
    finally:
        if created:
            for attempt in range(2):
                try:
                    client.call("stop", timeout=150)
                    print("Đã dừng phiên CPU", session, flush=True)
                    break
                except RuntimeError as exc:
                    if attempt:
                        raise RuntimeError(f"Chưa xác nhận đã dừng phiên {session}. {exc}") from exc
                    time.sleep(2)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--colab", default="colab", help="Chương trình Google Colab CLI trên Linux/macOS")
    parser.add_argument("--auth", choices=["adc", "oauth2"], default="adc")
    parser.add_argument("--output", required=True, type=Path, help="ZIP bằng chứng mới trên ổ đĩa của bạn")
    args = parser.parse_args()
    try:
        return run(args)
    except (OSError, ValueError, RuntimeError) as exc:
        print(clean(str(exc)), file=sys.stderr)
        return 1


if __name__ == "__main__":
    # Job supervisors on WSL send SIGTERM. Raise here so the named CPU reaches finally.
    signal.signal(signal.SIGTERM, signal.default_int_handler)
    sys.exit(main())

