"""Lập bảng theo từng phiên bản transcript từ bản trích RefSeq AP1."""
import argparse
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def read_fasta(path):
    records = {}
    active = None
    for raw in path.read_text(encoding="ascii").splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith(">"):
            active = line[1:].split()[0]
            if active in records:
                raise ValueError(f"ID trùng: {active}")
            records[active] = ""
        elif active is None or set(line.upper()) - set("ACGT"):
            raise ValueError("Snapshot của đồ án cần bản ghi DNA chuẩn, có ID.")
        else:
            records[active] += line.upper()
    if not all(records.values()):
        raise ValueError("Bản ghi thiếu trình tự.")
    return records


def analyze(folder):
    sequences = read_fasta(folder/"transcripts.fasta")
    with (folder/"records.tsv").open(encoding="utf8", newline="") as fh:
        meta = list(csv.DictReader(fh,delimiter="\t"))
    ids = [r["accession"] for r in meta]
    if len(set(ids))!=len(ids) or set(ids)!=set(sequences):
        raise ValueError("FASTA và metadata phải có cùng tập accession.version, mỗi ID đúng một lần.")
    result=[]
    for r in sorted(meta,key=lambda x:x["accession"]):
        k=r["accession"]
        seq=sequences[k]
        start,end=int(r["cds_start_1"]),int(r["cds_end_1"])
        if r["strand"]!="+" or not (1<=start<=end<=len(seq)) or len(seq)!=int(r["record_nt"]):
            raise ValueError(f"{k}: sai hệ tọa độ hoặc sai phiên bản.")
        cds=seq[start-1:end]
        if len(cds)%3 or cds[-3:] not in {"TAA","TAG","TGA"} or len(cds)//3-1!=int(r["protein_aa"]):
            raise ValueError(f"{k}: sai quan hệ CDS–stop–protein.")
        gc=sum(nt in "GC" for nt in seq)
        result.append((k,r["protein_id"],len(seq),start-1,len(cds),len(seq)-end,len(cds)//3-1,gc))
    return result


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data",type=Path,default=ROOT)
    parser.add_argument("--verify",action="store_true")
    options=parser.parse_args()
    result=analyze(options.data)
    if options.verify:
        checks={r[0]:r[2:7] for r in result}
        assert checks=={"NM_105581.3":(1300,247,771,282,256),
                        "NM_001334400.1":(1557,247,705,605,234)}
    print("transcript\tprotein\tlength_nt\tutr5_nt\tcds_nt\tutr3_nt\tprotein_aa\tgc_bases")
    for row in result:print(*row,sep="\t")
