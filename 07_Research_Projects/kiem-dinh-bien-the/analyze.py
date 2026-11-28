"""Đánh giá chất lượng base, độ phủ và các vị trí không thể gọi."""
import argparse
import csv
from collections import Counter
from fractions import Fraction
from pathlib import Path

ROOT=Path(__file__).resolve().parent


def read_tsv(path):
    with path.open(encoding="utf8",newline="") as fh:
        return list(csv.DictReader(fh,delimiter="\t"))


def score(pileup, truth, minq, min_fraction, min_depth):
    labels={row["id"]:int(row["alt_present"]) for row in truth}
    ids={r["id"] for r in pileup}
    if len(ids)!=len(pileup) or len(labels)!=len(truth) or ids!=set(labels):
        raise ValueError("Truth và pileup phải cùng khóa duy nhất.")
    counts=Counter()
    output=[]
    for r in pileup:
        ref=alt=0
        for q in (10,30):
            if q>=minq:
                ref+=int(r[f"Q{q}_REF"])
                alt+=int(r[f"Q{q}_ALT"])
        depth=alt+ref
        y=labels[r["id"]]
        if depth<min_depth:
            decision="NC_pos" if y else "NC_neg"
        elif Fraction(alt,depth)>=min_fraction:
            decision="TP" if y else "FP"
        else:
            decision="FN" if y else "TN"
        output.append((r["id"],r["genome_pos_1"],depth,alt,decision))
        counts[decision]+=1
    return output,counts


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--q",type=int,default=30)
    parser.add_argument("--min-af",type=Fraction,default=Fraction(1,4))
    parser.add_argument("--min-depth",type=int,default=6)
    parser.add_argument("--verify",action="store_true")
    args=parser.parse_args()
    if not 0<args.min_af<=1 or args.min_depth<1:parser.error("Ngưỡng tỷ lệ hoặc độ phủ không hợp lệ.")
    pileup,truth=read_tsv(ROOT/"pileup.tsv"),read_tsv(ROOT/"truth.tsv")
    config=(args.q,args.min_af,args.min_depth)
    output,c=score(pileup,truth,*config)
    if args.verify:
        baseline=score(pileup,truth,0,Fraction(1,4),6)[1]
        filtered=score(pileup,list(reversed(truth)),30,Fraction(1,4),6)[1]
        assert baseline=={"TP":3,"FP":3,"TN":1,"FN":1}
        assert filtered=={"TP":2,"FP":1,"TN":2,"FN":1,"NC_pos":1,"NC_neg":1}
    print("id\tg_pos\tDP\tALT_reads\tdecision")
    for row in output:print(*row,sep="\t")
    def ratio(a,b):return f"{a}/{b} = {a/b:.3f}" if b else "NA"
    print("Precision:",ratio(c["TP"],c["TP"]+c["FP"]))
    print("Recall (đã gọi):",ratio(c["TP"],c["TP"]+c["FN"]))
    print("Tỷ lệ phát hiện trên toàn bộ vị trí dương:",ratio(c["TP"],c["TP"]+c["FN"]+c["NC_pos"]))
    print("Tỷ lệ gọi:",ratio(len(output)-c["NC_pos"]-c["NC_neg"],len(output)))
