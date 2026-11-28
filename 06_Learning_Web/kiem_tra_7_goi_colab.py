"""Verify the seven extension packages on a fresh Colab CPU using the official CLI."""
import argparse
from datetime import datetime, timezone
from pathlib import Path
import tempfile
from uuid import uuid4
from zipfile import ZipFile
import hashlib
import json

from chay_5_goi_colab import Client, WEB, PREFIX, digest, locate_workspace

GUEST = """
import numpy as np
from PIL import Image
from nbclient import NotebookClient
import nbformat, os, sys, hashlib, io, base64, zipfile, json
from pathlib import Path
from importlib.metadata import version
from datetime import datetime, timezone
from google.colab import drive as colab_drive

def check_package(root, key, expected):
    bundle = root / (key + '.zip')
    assert hashlib.sha256(bundle.read_bytes()).hexdigest() == expected['zip']
    dest = root / key
    dest.mkdir(exist_ok=True)
    with zipfile.ZipFile(bundle) as package:
        assert all(Path(name).name == name for name in package.namelist())
        package.extractall(dest)
    nbpath = dest / (key+'.ipynb')
    assert hashlib.sha256(nbpath.read_bytes()).hexdigest() == expected['notebook']
    nb = nbformat.read(nbpath, as_version=4)
    NotebookClient(nb, timeout=90, kernel_name='python3', resources={'metadata':{'path':str(dest)}}).execute()
    rows = json.loads((dest/'ket-qua'/'ket-qua.json').read_text())
    assert rows == json.loads((dest/'moc-ket-qua.json').read_text())
    cells = [c for c in nb.cells if c.cell_type=='code']
    figures = [base64.b64decode(o.data['image/png']) for c in cells for o in c.outputs if 'image/png' in o.get('data',{})]
    image_file = dest/'ket-qua'/'ket-qua.png'
    assert len(figures)==1 and figures[0]==image_file.read_bytes()
    ref = np.asarray(Image.open(dest/'ket-qua.png').convert('RGB')).astype(np.int16)
    got = np.asarray(Image.open(image_file).convert('RGB')).astype(np.int16)
    assert ref.shape==got.shape
    delta = np.abs(ref-got)
    return {'cells':len(cells), 'zip_sha256':expected['zip'], 'notebook_sha256':expected['notebook'],
            'result':rows, 'pixels_different':int(np.any(delta>0,axis=2).sum()), 'rgb_mae':float(delta.mean()),
            'size_px':[ref.shape[1],ref.shape[0]], 'figure_sha256':hashlib.sha256(figures[0]).hexdigest(),
            'matplotlib':version('matplotlib'), 'python':sys.version.split()[0]}
"""
def run(output, binary):
    if output.exists():
        raise FileExistsError(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    client = Client(str(binary.expanduser()), "adc", "tsh-ext-"+uuid4().hex[:12])
    ids = [f"DA{i:02d}" for i in range(6, 13)]
    files = [WEB/"goi-do-an"/(i+".zip") for i in ids]
    expected = {}
    for key, path in zip(ids, files):
        notebook = (WEB/"colab"/(key+".ipynb")).read_bytes()
        with ZipFile(path) as archive:
            assert archive.read(key+".ipynb") == notebook
        expected[key] = {"zip":digest(path), "notebook":hashlib.sha256(notebook).hexdigest()}
    print("Requesting Colab CPU", flush=True)
    client.call("new", timeout=200)
    records = {}
    try:
        with tempfile.TemporaryDirectory(dir=output.parent) as t:
            physical, contents = locate_workspace(client,t)
            client.execute(GUEST+"\nprint("+repr(PREFIX)+"+'true')")
            for key, path in zip(ids,files):
                client.call("upload", path, contents + path.name)
                statement=f"check_package(Path({physical!r}), {key!r}, {expected[key]!r})"
                payload = client.execute("print("+repr(PREFIX)+"+json.dumps("+statement+",ensure_ascii=True))")
                records[key]=payload
                print(key, payload["cells"], "cells, source and output verified, RGB MAE", round(payload["rgb_mae"],3),flush=True)
    finally:
        client.call("stop", timeout=120)
    output.write_text(json.dumps({"platform":"Google Colab CPU", "finished_utc":datetime.now(timezone.utc).isoformat(), "projects":records},indent=2,ensure_ascii=False)+"\n",encoding="utf-8")

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--colab",type=Path,required=True)
    parser.add_argument("--output",type=Path,required=True)
    args=parser.parse_args()
    run(args.output,args.colab)
