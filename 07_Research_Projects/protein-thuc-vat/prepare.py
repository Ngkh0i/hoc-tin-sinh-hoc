"""Tái tạo bảng SASA của ba chuỗi từ tọa độ PDB đã xác minh SHA-256."""
import argparse
import csv
import hashlib
import io
from pathlib import Path
from urllib.request import urlopen

from Bio.PDB import PDBParser, ShrakeRupley
from Bio.Data.PDBData import protein_letters_3to1


ROOT = Path(__file__).resolve().parent
# pdb, họ Pfam của polymer entity 1, vai trò, SHA-256 của tệp coordinate.
STRUCTURES = (
    ("1CRN", "PF00321", "train", "42199a30a0701864a2a5cc76cd7f35cc544cd0e65fbcf63e03c166543249b811"),
    ("1A70", "PF00111", "train", "181eeca8356aa313bbf28eb2c368b69ab21c4223ca9d84fe57da6bba4596290a"),
    ("1PLC", "PF00127", "test", "0def6a20536c6e2d8117f83e20233d19810ec0d86c1e406b2004320a867bc404"),
)
FIELDS = ["pdb_id", "chain", "residue_id", "aa", "pfam", "split", "sasa_A2", "label"]


def load_coordinates(pdb_id, expected_hash, cache):
    if cache is None:
        with urlopen(f"https://files.rcsb.org/download/{pdb_id}.pdb", timeout=30) as response:
            coordinates = response.read()
    else:
        coordinates = (cache / f"{pdb_id}.pdb").read_bytes()
    if hashlib.sha256(coordinates).hexdigest() != expected_hash:
        raise ValueError(f"{pdb_id}: SHA-256 khác bản đối chiếu. Kiểm tra phiên bản tọa độ.")
    return PDBParser(QUIET=True).get_structure(pdb_id, io.StringIO(coordinates.decode("ascii")))


def residue_rows(structure, pdb_id, family, split):
    chain = structure[0]["A"]
    for residue in list(chain):
        if residue.id[0] != " " or residue.resname not in protein_letters_3to1:
            chain.detach_child(residue.id)
            continue
        for atom in list(residue):
            if atom.element in {"H", "D"}:
                residue.detach_child(atom.id)
    ShrakeRupley(probe_radius=1.4, n_points=960).compute(chain, level="R")
    for residue in chain:
        _, number, insertion = residue.id
        yield {
            "pdb_id": pdb_id,
            "chain": chain.id,
            "residue_id": f"{number}{insertion.strip()}",
            "aa": protein_letters_3to1[residue.resname],
            "pfam": family,
            "split": split,
            "sasa_A2": f"{residue.sasa:.3f}",
            "label": "surface" if residue.sasa >= 30.0 else "core",
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdb-dir", type=Path, help="Thư mục có 1CRN.pdb, 1A70.pdb, 1PLC.pdb.")
    parser.add_argument("--out", type=Path, default=ROOT / "residues.tsv")
    args = parser.parse_args()
    rows = []
    for pdb_id, family, split, checksum in STRUCTURES:
        structure = load_coordinates(pdb_id, checksum, args.pdb_dir)
        rows.extend(residue_rows(structure, pdb_id, family, split))
    with args.out.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS, delimiter="\t", lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    print(f"{len(rows)} hàng → {args.out}")


if __name__ == "__main__":
    main()
