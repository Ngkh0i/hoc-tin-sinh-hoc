"""So sánh các cột cùng vị trí trên đoạn đầu CDS rbcL ở bốn lục lạp."""
import argparse
from itertools import combinations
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


def distances(records, length=300):
    if length <= 0 or length%3 or any(len(seq)<length for seq in records.values()):
        raise ValueError("Chọn số nt dương, chia hết cho ba và có đủ ở mọi mẫu.")
    for first,second in combinations(sorted(records),2):
        a,b=records[first][:length],records[second][:length]
        counts=[sum(x!=y for x,y in zip(a[offset::3],b[offset::3])) for offset in range(3)]
        yield (first,second,length,*counts,sum(counts),sum(counts)/length)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data",type=Path,default=ROOT/"rbcl_300.fasta")
    parser.add_argument("--length",type=int,default=300)
    parser.add_argument("--verify",action="store_true",help="Kiểm snapshot gốc đủ 300 nt.")
    args=parser.parse_args()
    rows=list(distances(read_fasta(args.data),args.length))
    if args.verify:
        expected=(ROOT/"expected.tsv").read_text(encoding="utf8").splitlines()[1:]
        observed=["\t".join(map(str,row[:-1]))+f"\t{row[-1]:.6f}" for row in rows]
        if observed!=expected:raise ValueError("Khác sáu cặp tham chiếu của bộ 300 nt gốc.")
    print("id_A\tid_B\tn\tdiff_pos1\tdiff_pos2\tdiff_pos3\tdiff_total\tp")
    for row in rows:print(*row[:-1],f"{row[-1]:.6f}",sep="\t")
