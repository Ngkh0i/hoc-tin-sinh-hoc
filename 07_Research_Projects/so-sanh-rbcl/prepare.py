"""Tải bản ghi RefSeq có phiên bản và trích đúng các trường dùng trong đồ án."""
import argparse
import csv
import io
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

IDS = ["NC_000932.1","NC_040849.1","NC_001320.1","NC_001666.2"]


def fetch():
    params = {"db": "nuccore", "id": ",".join(IDS), "rettype": "gb", "retmode": "xml"}
    url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?" + urlencode(params)
    with urlopen(Request(url, headers={"User-Agent":"TinSinhHoc-Learning/1.0"}),timeout=90) as response:
        root = ET.fromstring(response.read())
    records = {node.findtext("GBSeq_accession-version"): node for node in root.findall("GBSeq")}
    if set(records) != set(IDS):
        raise ValueError("Nguồn chưa trả đủ accession.version yêu cầu.")
    return [records[accession] for accession in IDS]


def qualifiers(feature):
    return {q.findtext("GBQualifier_name"): q.findtext("GBQualifier_value","")
            for q in feature.findall("GBFeature_quals/GBQualifier")}


def extract(node):
    accession = node.findtext("GBSeq_accession-version")
    seq = node.findtext("GBSeq_sequence").upper()
    species = node.findtext("GBSeq_organism")
    features = [f for f in node.findall("GBSeq_feature-table/GBFeature")
                if f.findtext("GBFeature_key")=="CDS" and qualifiers(f).get("gene","").upper()=="RBCL"]
    if len(features)!=1:
        raise ValueError(f"{accession}: cần đúng một CDS của gene đã chọn.")
    f = features[0]
    qs = qualifiers(f)
    iv = f.findall("GBFeature_intervals/GBInterval")
    if len(iv)!=1:
        raise ValueError(f"{accession}: tọa độ CDS cần kiểm tra lại.")
    start, end = int(iv[0].findtext("GBInterval_from")), int(iv[0].findtext("GBInterval_to"))
    strand = "+" if start <= end else "-"
    lo, hi = sorted([start,end])
    cds = seq[lo-1:hi]
    if strand=="-":
        cds = cds.translate(str.maketrans("ACGT","TGCA"))[::-1]
    peptide = qs["translation"]
    if len(cds)!=(len(peptide)+1)*3 or cds[-3:] not in {"TAA","TAG","TGA"}:
        raise ValueError(f"{accession}: cần đối chiếu CDS, stop và sản phẩm protein.")
    record = [accession,species,qs["gene"],qs["protein_id"],str(lo),str(hi),strand,str(len(seq)),str(len(peptide))]
    return record, cds[:300]


def main(folder):
    folder.mkdir(parents=True, exist_ok=True)
    result = [extract(n) for n in fetch()]
    columns = ["accession","organism","gene","protein_id","cds_start_1","cds_end_1","strand","record_nt","protein_aa"]
    out = io.StringIO()
    writer = csv.writer(out,delimiter="\t",lineterminator="\n")
    writer.writerow(columns)
    writer.writerows(row for row,sequence in result)
    (folder/"records.tsv").write_bytes(out.getvalue().encode("utf8"))
    fasta = "".join(">"+row[0]+"\n"+"\n".join(seq[i:i+60] for i in range(0,len(seq),60))+"\n" for row,seq in result)
    (folder/"rbcl_300.fasta").write_bytes(fasta.encode("ascii"))


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out",required=True,type=Path,help="Thư mục nhận bản trích mới.")
    main(parser.parse_args().out)
