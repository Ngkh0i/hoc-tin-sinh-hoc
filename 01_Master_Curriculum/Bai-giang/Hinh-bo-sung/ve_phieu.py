"""Dựng 18 phiếu minh họa bài chuyển chương và mục lục. Chạy: python -X utf8 ve_phieu.py."""
import hashlib
import json
from collections import Counter
from itertools import product
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Rectangle

ROOT = Path(__file__).resolve().parent
TEAL, GOLD, BLUE, PALE, DARK = "#116561", "#A45A22", "#485F95", "#CCE2D8", "#17363C"
GREY, PAPER, LIGHT, RED = "#4E6264", "#FAFBF8", "#E5EDE9", "#9C4A4E"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 13, "figure.facecolor": PAPER,
                     "axes.facecolor": PAPER, "text.color": DARK, "axes.labelcolor": DARK,
                     "xtick.color": GREY, "ytick.color": GREY, "axes.spines.top":False,
                     "axes.spines.right": False, "axes.edgecolor":"#9EAFA8","legend.frameon":False})


def panel(ax, title):
    ax.set_title(title, loc="left", fontsize=15, weight="bold", pad=9)
    ax.set_axisbelow(True)


def numbers(ax, x, y, colors, fmt="{:g}", ceiling=None, unit=None):
    bars = ax.bar(x, y, color=colors, width=.58)
    ax.bar_label(bars, labels=[fmt.format(v) for v in y], padding=2, fontsize=12, weight="bold")
    if ceiling:
        ax.set_ylim(0, ceiling)
    if unit:
        ax.set_ylabel(unit)
    ax.grid(axis="y", color=LIGHT)


def gridtext(ax, cols, rows, widths=None):
    """Bảng căn giữa. Tọa độ của bảng được tính trong hệ trục riêng của panel."""
    ax.axis("off")
    tab = ax.table(cellText=rows, colLabels=cols, cellLoc="center",
                   colWidths=widths, loc="center", bbox=[.00,.04,1,.85])
    tab.auto_set_font_size(False)
    tab.set_fontsize(12)
    for (i,j), cell in tab.get_celld().items():
        cell.set_edgecolor(PAPER)
        cell.set_linewidth(2)
        cell.set_facecolor(TEAL if i == 0 else (LIGHT if i % 2 == 1 else "#F1F5EF"))
        cell.set_text_props(color="white" if i==0 else DARK, weight="bold" if i==0 else "normal")


def stripes(ax, text_rows, column_labels, highlights=()):
    """Mỗi ô là một ký tự hoặc một số; tên hàng và cột giữ nguyên mẫu số."""
    ax.set_xlim(-.52,len(column_labels)-.48)
    ax.set_ylim(len(text_rows)-.5,-.54)
    ax.set_xticks(range(len(column_labels)),column_labels)
    ax.set_yticks(range(len(text_rows)),[k for k,v in text_rows])
    ax.tick_params(length=0,pad=5)
    for s in ax.spines.values(): s.set_visible(False)
    for y,(_, values) in enumerate(text_rows):
        for x,value in enumerate(values):
            color = "#E4EDE8" if (x,y) not in highlights else "#E9CE9D"
            ax.add_patch(Rectangle((x-.48,y-.35), .96,.70,facecolor=color,edgecolor="none"))
            ax.text(x,y,value,ha="center",va="center",fontsize=13,weight="bold")


def render(key, meta, drawer):
    title, sub, first, second, source, caption, question, answer = meta
    fig = plt.figure(figsize=(8.2,8.2),dpi=130)
    fig.text(.06,.966,key+"  /  Ôn chuyển tiếp",fontsize=11.8,weight="bold",color=TEAL,va="top")
    fig.text(.06,.917,title,fontsize=21,weight="bold",va="top")
    fig.text(.061,.863,sub,fontsize=12.0,color=GREY,va="top")
    top = fig.add_axes([.145,.55,.78,.21])
    lower = fig.add_axes([.145,.185,.78,.21])
    panel(top,first); panel(lower,second)
    drawer(top,lower)
    fig.text(.06,.035,source,fontsize=10.0,color=GREY,va="bottom")
    fig.savefig(ROOT / (key+".png"), dpi=130, metadata={"Software":"Hoc-Tin-Sinh-Hoc"})
    plt.close(fig)
    return {"caption":caption,"question":question,"answer":answer}


def hp01(a,b):
    groups=[[9,10,27,90],[72,90,2,10]]
    x=np.arange(2)
    for i,(n1,d1,n2,d2) in enumerate(groups):
        bars=a.bar(x+(i-.5)*.34,[100*n1/d1,100*n2/d2],.32,label=["A","B"][i],color=[TEAL,GOLD][i])
        a.bar_label(bars,labels=[f"{n1}/{d1}",f"{n2}/{d2}"],padding=2,fontsize=10)
    a.set(xticks=x,xticklabels=["Tầng tuổi 1","Tầng tuổi 2"],ylabel="Tỷ lệ đạt (%)",ylim=(0,110))
    a.legend(loc="upper right",ncol=2,fontsize=10)
    for i,(n1,d1,n2,d2) in enumerate(groups):
        w=(n1+n2)/(d1+d2)*100;std=(n1/d1+n2/d2)*50
        b.plot([0,1],[w,std],marker=["o","s"][i],lw=2.5,color=[TEAL,GOLD][i],label=["A","B"][i])
        b.text(-.045,w,f"{w:g}%",ha="right",va="center");b.text(1.04,std,f"{std:g}%",va="center")
    b.set(xticks=[0,1],xticklabels=["Gộp theo số quan sát","Hai tầng có trọng số ½"],xlim=(-.24,1.24),ylim=(20,90),ylabel="Tỷ lệ đạt (%)")
    b.legend(loc="lower left",ncol=2,fontsize=10)
    assert sum([9,27])==36 and sum([72,2])==74


def hp02(a,b):
    for start,end,lab,seq in [(101,104,"Exon 2","TTAC"),(111,115,"Exon 1","GCCAT")]:
        a.barh([0],[end-start+1],left=start-.5,height=.34,color=TEAL)
        for i,nt in enumerate(seq):a.text(start+i,0,nt,ha="center",va="center",color="white",weight="bold")
        a.text((start+end)/2,.26,lab,ha="center",fontsize=11)
    a.plot([104.5,110.5],[0,0],color=GREY,ls=":",lw=2);a.annotate("RNA 5′ → 3′",xy=(101,-.28),xytext=(115,-.28),
        arrowprops={"arrowstyle":"-|>","color":GOLD},ha="right",color=GOLD,va="center")
    a.set(xlim=(100,116),ylim=(-.58,.58),yticks=[],xticks=[101,104,111,115],xlabel="Tọa độ genomic g. (tăng sang phải)")
    stripes(b,[("g.",[115,114,113,112,111,104,103,102,101]),("RNA",list("AUGGCGUAA"))],list(range(1,10)),
            [(i,1) for i in range(3,6)])
    b.set_xlabel("Tọa độ transcript t. (nt)    •    AUG | GCG | UAA → Met | Ala | stop")
    assert "GCCAT"[::-1].translate(str.maketrans("ATGC","UACG"))=="AUGGC"


def hp03(a,b):
    stripes(a,[("Mẫu 1",list("ATATA")),("Khối đọc",["1","1","2","2","2"])],list(range(1,6)),[(i,0) for i in (1,2)])
    a.set_xlabel("Vị trí nt trên một bản ghi; cặp TA tại 2–3 đi qua ranh khối")
    labels=["AT","TA","AA"]; counted=Counter()
    for seq in ["ATATA","AA"]: counted.update(seq[i:i+2] for i in range(len(seq)-1))
    numbers(b,labels,[counted[x] for x in labels],[TEAL,BLUE,GOLD],ceiling=2.75,unit="Số cửa sổ 2 nt")
    b.set_xlabel("Hai bản ghi độc lập: ATATA và AA")
    assert counted=={"AT":2,"TA":2,"AA":1}


def hp04(a,b):
    numbers(a,["L1","L2"],[12,7],[TEAL,BLUE],ceiling=15,unit="Số đếm trước ghép")
    gridtext(b,["Metadata theo ID","Số hàng sau nối","Tổng kết quả"],
             [["L1, L2","2","12 + 7 = 19"],["L1, L1, L2","3","12 + 12 + 7 = 31"]],[.32,.32,.36])
    assert 12+7==19 and 2*12+7==31


def hp05(a,b):
    numbers(a,["Chỉ T1","Chung T1/T2","Chỉ T2"],[8,30,2],[TEAL,PALE,GOLD],ceiling=38,unit="Số fragment")
    x=np.arange(31);b.plot(x,8+x,lw=2.5,color=TEAL,label="T1 = 8 + x")
    b.plot(x,2+30-x,lw=2.5,color=GOLD,label="T2 = 32 − x")
    b.scatter([12],[20],color=BLUE,s=50,zorder=3);b.axvline(12,ls=":",color=GREY)
    b.annotate("12 → 20 / 20",(12,20),xytext=(15,11),arrowprops=dict(arrowstyle="->",color=GREY),fontsize=10)
    b.set(xlabel="x fragment chung được phân cho T1",ylabel="Số fragment phân bổ",xlim=(0,30),ylim=(0,42));b.legend(loc="upper center",ncol=2,fontsize=10)
    assert 8+12==2+30-12==20


def hp06(a,b):
    seqs=["ACT","ACT","AGT","GCT"]; alpha="ACGT"
    counts=np.array([[sum(s[i]==base for s in seqs) for i in range(3)] for base in alpha]); smooth=counts+1
    a.imshow(smooth,cmap="GnBu",vmin=0,vmax=6,aspect="auto")
    # Only the darkest cell needs white lettering; the medium blue (count 4) takes dark ink.
    for (i,j),val in np.ndenumerate(smooth): a.text(j,i,str(val),ha="center",va="center",color="white" if val>=5 else "#102A31",weight="bold")
    a.set(xticks=[0,1,2],xticklabels=["Vị trí 1","Vị trí 2","Vị trí 3"],yticks=range(4),yticklabels=list(alpha),ylabel="Base")
    labels=["ACT","AGT"];scores=[np.prod([smooth[alpha.index(nt),i] for i,nt in enumerate(seq)]) for seq in labels]
    bars=b.barh(labels,scores,color=[TEAL,GOLD],height=.55);b.bar_label(bars,labels=[f"{v}/512" for v in scores],padding=4)
    b.set(xlabel="Tử số của điểm xác suất chung mẫu số 8³ = 512",xlim=(0,105));b.invert_yaxis()
    assert smooth.sum(axis=0).tolist()==[8,8,8] and scores==[80,40]


def hp07(a,b):
    coins=[1,3,4];goal=6;dp=[0]
    for n in range(1,goal+1):dp.append(1+min(dp[n-c] for c in coins if c<=n))
    a.step(range(goal+1),dp,where="mid",color=TEAL,lw=2.2)
    a.scatter(range(goal+1),dp,color=TEAL);a.set(xticks=range(goal+1),yticks=[0,1,2],ylim=(-.18,2.55),xlabel="Giá trị cần đổi",ylabel="Ít đồng nhất")
    for j,(name,vals) in enumerate([("Tham lam",[4,1,1]),("Tối ưu",[3,3])]):
        left=0
        for n in vals:
            b.barh(j,n,left=left,height=.5,color={1:"#D6AA70",3:TEAL,4:BLUE}[n],edgecolor=PAPER,linewidth=2)
            b.text(left+n/2,j,str(n),ha="center",va="center",color=("white" if n!=1 else DARK),weight="bold");left+=n
        b.text(6.1,j,f"{len(vals)} đồng",va="center",fontsize=10)
    b.set(yticks=[0,1],yticklabels=["Tham lam","Tối ưu"],xlabel="Tổng giá trị",xlim=(0,7.15));b.invert_yaxis()
    assert dp==[0,1,2,1,1,2,2]


def hp08(a,b):
    spans=[(0,40),(30,65),(80,90)]
    for i,(l,r) in enumerate(spans):
        a.barh(i,r-l,left=l,height=.52,color=[TEAL,GOLD,BLUE][i]);a.text((l+r)/2,i,f"[{l}, {r})",ha="center",va="center",color="white",fontsize=10)
    a.axvspan(30,40,color=GOLD,alpha=.14);a.set(yticks=range(3),yticklabels=["HSP 1","HSP 2","HSP 3"],xlim=(0,100),xlabel="Tọa độ trên query (aa), khoảng nửa mở");a.invert_yaxis()
    b.barh(0,100,color=LIGHT,height=.4)
    for l,r in [(0,65),(80,90)]:b.barh(0,r-l,left=l,height=.4,color=TEAL);b.text((l+r)/2,0,f"{r-l}",ha="center",va="center",color="white",weight="bold")
    b.set(yticks=[],xlim=(0,100),ylim=(-.45,.55),xlabel="Query 100 aa   •   hợp các khoảng = 65 + 10 = 75 aa")
    assert len(set().union(*(set(range(i,j)) for i,j in spans)))==75


def hp09(a,b):
    seqs=["ACGT","ACGC","GATT","GATC"]
    stripes(a,list(zip(list("ABCD"),map(list,seqs))),[1,2,3,4],[(3,i) for i in range(4)])
    a.set_xlabel("Cột thông tin của căn chỉnh minh họa")
    numbers(b,["AB | CD","AC | BD","AD | BC"],[3,1,0],[TEAL,GOLD,PALE],ceiling=4.1,unit="Số cột ủng hộ")
    b.set_xlabel("Ba cách tách bốn đầu mút thành hai cặp")
    assert all(seqs[0][i]==seqs[1][i]!=seqs[2][i]==seqs[3][i] for i in range(3))
    assert seqs[0][3]==seqs[2][3]!=seqs[1][3]==seqs[3][3]


def hp10(a,b):
    d = [3,1,4,2,0]
    numbers(a,["Cây 1","Cây 2","Cây 3","Cây 4","+ cây 5"],d,[TEAL]*4+[GOLD],ceiling=5,unit="Hiệu B − A")
    a.axhline(sum(d[:4])/4,color=BLUE,ls="--",label="Trung bình 4 cây = 2,5")
    a.axhline(sum(d)/5,color=GOLD,ls=":",label="Trung bình 5 cây = 2")
    a.legend(loc="upper left",ncol=2,fontsize=9.5)
    hist=Counter(sum(x*s for x,s in zip(d[:4],signs)) for signs in product([-1,1],repeat=4))
    x=sorted(hist)
    bars=b.bar(x,[hist[i] for i in x],width=1.45,color=[GOLD if abs(i)==10 else PALE for i in x])
    for total, bar in zip(x,bars):
        if abs(total)==10:
            bar.set_hatch("///")
            bar.set_edgecolor(DARK)
            b.text(total,bar.get_height()+.10,"1",ha="center",va="bottom",weight="bold")
    b.text(.5,.92,"Hai đuôi: 1 + 1 trên 16 cấu hình",transform=b.transAxes,
           ha="center",va="top",fontsize=10.5,color=DARK)
    b.set(xticks=x,xlabel="Tổng bốn hiệu sau đổi dấu",ylabel="Số cấu hình",ylim=(0,3))
    assert sum(hist.values())==16 and sum(v for k,v in hist.items() if abs(k)>=10)==2


def hp11(a,b):
    lens=[6,4,5,4]
    numbers(a,["Read 1","Read 2","Read 3","Read 4"],lens,[TEAL if v>=5 else PALE for v in lens],
            ceiling=7.4,unit="Base sau cắt")
    a.axhline(5,ls="--",color=GOLD,lw=1.5,label="Ngưỡng giữ read = 5 base")
    a.legend(loc="upper right",fontsize=10)
    depth=[2,2,1,1,1,1,0,0]
    b.bar(range(1,9),depth,color=[BLUE if v else PALE for v in depth],width=.76)
    b.axhline(1,color=GOLD,ls=":",label="Độ sâu trung bình = 1")
    b.set(xticks=range(1,9),yticks=[0,1,2],ylim=(0,2.6),xlabel="Vị trí trong vùng 8 base",ylabel="Read phủ vị trí")
    for x in (7,8): b.text(x,.055,"0",ha="center")
    b.legend(loc="upper right",fontsize=10)
    assert sum(x for x in lens if x>=5)==11 and sum(depth)==8 and sum(d>0 for d in depth)==6


def hp12(a,b):
    dp=[20,3,18,9];gq=[60,12,45,19]
    a.axvspan(8,22,color="#EAF2EB");a.axhline(20,ls="--",color=BLUE,label="GQ ≥ 20")
    a.axhline(15,ls=":",color=GOLD,label="GQ ≥ 15");a.axvline(8,ls="--",color=GREY)
    for i,(x,y) in enumerate(zip(dp,gq)):
        a.scatter(x,y,s=65,color=TEAL if i in (0,2) else GOLD,zorder=3)
        a.annotate("M"+str(i+1),(x,y),xytext=(5,5),textcoords="offset points",fontsize=11)
    a.set(xlabel="DP (read)",ylabel="GQ (điểm)",xlim=(0,23),ylim=(0,72));a.legend(loc="upper left",fontsize=9)
    gridtext(b,["Lọc đồng thời","GT được giữ","AC / AN","AF"],
             [["DP ≥ 8, GQ ≥ 20","0/1, 0/0","1/4","25%"],
              ["DP ≥ 8, GQ ≥ 15","0/1, 0/0, 0/1","2/6","33,3%"]],
             [.26,.36,.17,.21])
    assert [i for i in range(4) if dp[i]>=8 and gq[i]>=15]==[0,2,3]


def hp13(a,b):
    # Hiệu ứng và sai số chuẩn hai gene, phiên đối chiếu DESeq2 trong đồ án airway.
    vals=[-.381253887429336,.0379205923946145]; ses=[.100654430181804,.143444716338611]
    for i,(v,se) in enumerate(zip(vals,ses)):
        a.errorbar(v,i,xerr=1.96*se,fmt="o",capsize=5,color=[TEAL,BLUE][i],lw=2)
        a.annotate(f"{v:+.3f}",(v,i),xytext=(3,10),textcoords="offset points")
    a.axvline(0,color=GOLD,ls="--");a.set(yticks=[0,1],yticklabels=["…00003","…00457"],
        xlabel="log₂FC (trt / untrt), khoảng Wald xấp xỉ 95%",xlim=(-.70,.51),ylim=(-.5,1.65))
    gridtext(b,["Gene ENSG…","baseMean","p","padj"],
             [["00000000003","708,602","0,000152","0,001197"],
              ["00000000457","237,163","0,7915","0,9037"],["00000000938","0,318","0,6937","NA"]],
             [.31,.23,.23,.23])
    assert abs(2**vals[0]-.768)<.001


def hp14(a,b):
    u=[.25,.75,.5]; v=[1-x for x in u];names=["Nhóm A","Nhóm B","Chuẩn hóa"]
    a.barh(names,np.array(u)*100,color=TEAL,label="Loại U")
    a.barh(names,np.array(v)*100,left=np.array(u)*100,color="#D4AA70",label="Loại V")
    for i,(x,y) in enumerate(zip(u,v)):
        a.text(x*50,i,f"U {x:.0%}",ha="center",va="center",color="white",weight="bold")
        a.text(100*x+50*y,i,f"V {y:.0%}",ha="center",va="center",weight="bold")
    a.invert_yaxis();a.set(xlabel="Tỷ trọng tế bào trong hỗn hợp (%)",xlim=(0,100))
    f=[.8*x+.2*y for x,y in zip(u,v)]
    for i,(v1,xlabel) in enumerate([(f[0],"A"),(f[1],"B")]):
        b.plot([0,1],[v1*100,50],color=[TEAL,GOLD][i],marker=["o","s"][i],lw=2.6)
        b.text(-.04,v1*100,xlabel+f"  {v1:.0%}",ha="right",va="center")
    b.text(1.03,50,"A = B = 50%",va="center")
    b.set(xticks=[0,1],xticklabels=["Ban đầu","Cùng 50% U + 50% V"],xlim=(-.35,1.40),
          ylabel="Methyl hóa dự kiến (%)",ylim=(25,72))
    assert np.allclose(f,[.35,.65,.5])


def hp15(a,b):
    a.barh(["Ánh xạ","Có tọa độ"],[475,467],color=[PALE,TEAL],height=.49)
    a.set(xlim=(0,500),xlabel="Số residue thuộc entity 1, chain A"); a.invert_yaxis()
    for i,n in enumerate([475,467]): a.text(n-9,i,str(n),va="center",ha="right",weight="bold",color=[DARK,"white"][i])
    a.text(15,1,"8 vị trí đầu thiếu tọa độ",color="white",va="center",fontsize=10)
    b.plot([1,4,4],[1,1,5],"--",color=GOLD); b.plot([1,4],[1,5],color=TEAL,lw=3,marker="o")
    b.text(2.35,.55,"3 Å"); b.text(4.12,2.7,"4 Å");b.text(2.05,3.0,"5 Å",weight="bold")
    b.set(xlabel="x (Å), cùng z = 1 Å",ylabel="y (Å)",xlim=(0,19),ylim=(0,5.8),xticks=[1,4],yticks=[1,5])
    b.set_aspect("equal",anchor="W")
    b.text(8.5,4.6,"Cùng cặp Cα giả định\nMô hình 1: 5 Å\nMô hình 2: 7 Å\nChênh: +2 Å",va="top",fontsize=12)
    assert 475-467==8 and np.linalg.norm(np.array([4,5,1])-np.array([1,1,1]))==5


def hp16(a,b):
    gridtext(a,["Nhãn thật của 1PLC:A","Gọi bề mặt","Gọi lõi","Tổng thật"],
             [["Bề mặt","50 TP","13 FN","63"],["Lõi","11 FP","25 TN","36"]],[.34,.24,.22,.20])
    w=np.linspace(0,4,40);b.plot(w,11+13*w,color=TEAL,lw=2.5,label="Hydropathy: 11 + 13w")
    b.plot(w,36+0*w,color=GOLD,lw=2.5,label="Luôn bề mặt: 36")
    b.scatter([4,4],[63,36],color=[TEAL,GOLD],s=35)
    b.text(3.88,61,"63",ha="right",weight="bold");b.text(3.9,30,"36",ha="right",weight="bold")
    b.set(xlabel="Chi phí w của một FN (một FP = 1)",ylabel="Tổng chi phí",xticks=range(5),xlim=(0,4.15),ylim=(0,72))
    b.legend(loc="upper left",fontsize=10)
    tie=(36-11)/13
    b.vlines(tie,0,36,lw=1.25,linestyles=":",color=GREY)
    b.scatter([tie],[36],s=55,marker="D",facecolor=PAPER,edgecolor=DARK,zorder=4)
    b.annotate("Ngang chi phí tại w ≈ 1,92",xy=(tie,36),xytext=(2.13,11),
               fontsize=10.5,arrowprops={"arrowstyle":"->","color":GREY},color=DARK)
    assert 11+13*4==63 and 11+25==36 and np.isclose(11+13*tie,36)


def hp17(a,b):
    a.axis("off")
    nodes={"Bảng mẫu":(.10,.82),"Số đếm":(.10,.22),"Ghép ID":(.40,.50),"Tổng hợp":(.67,.50),"Hình":(.91,.50)}
    for start,end in [("Bảng mẫu","Ghép ID"),("Số đếm","Ghép ID"),("Ghép ID","Tổng hợp"),("Tổng hợp","Hình")]:
        a.annotate("",xy=nodes[end],xytext=nodes[start],xycoords="axes fraction",
                   arrowprops=dict(arrowstyle="-|>",shrinkA=24,shrinkB=26,color=GREY,lw=1.5))
    for name,(x,y) in nodes.items():
        a.text(x,y,name,transform=a.transAxes,ha="center",va="center",fontsize=11,weight="bold",
               bbox=dict(boxstyle="round,pad=.45",facecolor=PALE if name=="Số đếm" else "#EAD1A7",edgecolor="none"))
    gridtext(b,["Khóa run","Số cột ở counts","Số hàng metadata","Kết quả"],
             [["r1","1","2","Trùng khóa"],["r2","1","0","Thiếu khóa"]],[.20,.24,.30,.26])
    assert Counter(["r1","r1"])["r1"]==2


def hp18(a,b):
    levels=[[20,24],[30,33]]
    for i,(before,after) in enumerate(levels):
        a.plot([0,1],[before,after],marker=["o","s"][i],lw=2.5,color=[TEAL,GOLD][i],label=f"Vụ {i+1}")
        for x,y in enumerate([before,after]): a.text(x+.025,y+.7,str(y),va="bottom",fontsize=11)
    a.set(xticks=[0,1],xticklabels=["Đối chứng","Nhóm khảo sát"],ylabel="Giá trị (g/cây)",xlim=(-.15,1.20),ylim=(16,37))
    a.legend(loc="upper left",ncol=2,fontsize=10)
    gridtext(b,["Vụ","Chênh tuyệt đối","Đối chứng","Chênh tương đối"],
             [["1","+4 g/cây","20 g/cây","+20%"],["2","+3 g/cây","30 g/cây","+10%"]],[.10,.32,.26,.32])
    assert all(np.isclose((after-before)/before, r) for (before,after),r in zip(levels,[.2,.1]))



METADATA = [
  [
    "Cùng bảng, hai cách gộp",
    "Tỷ lệ theo tầng và tỷ lệ toàn nhóm trả lời hai câu hỏi khác nhau.",
    "1   So A với B trong từng tầng tuổi",
    "2   Giữ mẫu gốc hoặc chuẩn hóa tỷ trọng",
    "Dữ liệu giả định của HP01. Tử số là số quan sát đạt điều kiện; mẫu số là tổng quan sát trong tầng.",
    "Trong từng tầng tuổi, A cao hơn B. Cơ cấu tuổi khác nhau làm tỷ lệ gộp ban đầu thành 36% ở A và 74% ở B.",
    "Nếu chủ động đặt mỗi tầng tuổi chiếm 50% ở cả hai nhóm, kết quả đổi thành bao nhiêu?",
    "A = (90% + 30%)/2 = 60%. B = (80% + 20%)/2 = 50%. Chuẩn hóa trọng số đảo chiều của phép so gộp."
  ],
  [
    "Nối exon trên mạch âm",
    "Cùng một base có số thứ tự khác nhau trên genome và RNA trưởng thành.",
    "1   Hai exon trên mạch tham chiếu, chiều tọa độ tăng",
    "2   Ghép theo chiều transcript và đọc codon",
    "Mô hình chuỗi do bài học tạo. g. và t. đếm từ 1; các đầu exon đều được lấy.",
    "Exon có tọa độ cao được đọc trước trên transcript âm. Mỗi cột dưới cho thấy cặp tọa độ g. và t. sau khi nối exon.",
    "Tại sao codon GCG trải ra hai exon, và base cuối của nó có tọa độ g. nào?",
    "Codon thứ hai gồm t.4–6, tương ứng g.112,111,104. Hai base đầu ở exon 1 và base cuối ở g.104 thuộc exon 2."
  ],
  [
    "Một cửa sổ qua ranh khối đọc",
    "Giữ một ký tự cuối khi tiếp tục cùng mẫu và đặt lại bộ nhớ khi đổi bản ghi.",
    "1   Bản ghi ATATA đến dưới dạng AT rồi ATA",
    "2   Đếm tất cả cửa sổ của mẫu 1 và mẫu AA",
    "Hai bản ghi DNA ngắn do bài xây dựng. Khối đọc là cách truyền dữ liệu vào bộ phân tích.",
    "Hai khối trong mẫu 1 tạo thành ATATA. Khi phân tích tiếp mẫu AA, cửa sổ của bản ghi trước đã kết thúc.",
    "Nếu làm mất ký tự cuối ở mỗi ranh khối thì k-mer nào bị thiếu một lần?",
    "TA ở vị trí 2–3 của ATATA đi qua ranh khối. Bỏ vị trí này khiến TA chỉ còn một lần; kết quả đúng là AT × 2, TA × 2, AA × 1."
  ],
  [
    "Tổng tăng do ghép trùng khóa",
    "Một lượt nối có thể nhân bản một phép đo dù tệp số đếm vẫn như cũ.",
    "1   Hai thư viện nguồn cho tổng 19",
    "2   Một khóa metadata lặp tạo thêm một hàng",
    "Số liệu tự tạo của HP04. L1, L2 là hai mã thư viện; tổng tính sau khi nối theo ID.",
    "Cột số đếm của L1 là 12. Khi khóa L1 có hai hàng metadata, giá trị 12 được lặp lại trong kết quả ghép.",
    "Tổng sau ghép là 31. Chỉ kiểm đủ hai giá trị ID duy nhất có phát hiện được lỗi không?",
    "Không. Hai tập ID đều chứa L1 và L2. Phải kiểm số lần mỗi khóa xuất hiện trước khi nối hoặc kiểm số hàng sau nối."
  ],
  [
    "Một fragment chung thuộc isoform nào?",
    "Thay cách phân bổ phần chưa xác định để thấy nhiều đáp án cùng phù hợp số đếm.",
    "1   Số fragment bằng chứng của từng lớp",
    "2   Phân x trong 30 fragment chung cho T1",
    "Bộ fragment giả định của HP05. Một fragment được phân đúng một lần trong mô hình.",
    "Tổng số fragment luôn là 40. Hai đường cắt nhau tại x = 12 khi cả T1 và T2 đều nhận 20.",
    "Nếu có 8 fragment chỉ thuộc T1 và 2 chỉ thuộc T2, vì sao chưa thể xếp T1 cao hơn?",
    "Có 30 fragment chung. Khi x < 12, 8 + x nhỏ hơn 32 − x và T2 cao hơn. Khi x > 12 thì T1 cao hơn."
  ],
  [
    "Đọc điểm motif từ ba cột",
    "Bốn đoạn DNA tạo bảng tần số vị trí. Thêm một đơn vị giả vào mỗi ô trước khi chuẩn hóa.",
    "1   Số đếm đã cộng 1 ở mỗi base và mỗi vị trí",
    "2   Nhân ba xác suất theo vị trí",
    "Ví dụ tự tạo: ACT, ACT, AGT, GCT. Mẫu số mỗi cột sau cộng giả là 4 + 4 = 8.",
    "Sau cộng giả, A ở cột 1 có 4, C ở cột 2 có 4 còn G có 2, T ở cột 3 có 5. Mỗi cột có tổng 8.",
    "Vì sao điểm ACT gấp đôi AGT dù hai motif có hai base giống nhau?",
    "Chỉ cột thứ hai đổi. Điểm nhân theo vị trí là 4×4×5/512 so với 4×2×5/512. Tỷ số bằng 2."
  ],
  [
    "Đổi 6 bằng bộ đồng 1, 3 và 4",
    "So lựa chọn cục bộ với nghiệm tốt nhất đã tính cho từng giá trị nhỏ hơn.",
    "1   Bảng quy hoạch động từ tổng 0 đến tổng 6",
    "2   Giá trị sáu có hai cách phân rã",
    "Ví dụ tự tạo của HP07. Mỗi mệnh giá có thể dùng nhiều lần; mục tiêu là số đồng nhỏ nhất.",
    "Tại tổng 6, lấy đồng lớn nhất trước dẫn tới 4 + 1 + 1. Quy hoạch động tìm được 3 + 3 bằng hai đồng.",
    "Truy ngược từ dp[6] = 2 thì đồng đầu tiên nào giữ được nghiệm tối ưu?",
    "Chọn đồng 3 dẫn về dp[3] = 1 nên cần thêm đúng một đồng 3. Chọn 4 dẫn về dp[2] = 2 và tổng cộng ba đồng."
  ],
  [
    "Một query có ba đoạn khớp",
    "Khoảng nửa mở [a,b) chứa b−a vị trí; các điểm chồng chỉ đóng góp một lần.",
    "1   Các HSP đặt lên cùng một trục query",
    "2   Độ phủ bằng hợp khoảng trên query",
    "Ba HSP giả định; query dài 100 amino acid. Khoảng và màu mô tả phạm vi cột, không mô tả identity.",
    "Hai đoạn đầu chồng nhau 10 aa ở [30,40). Hợp là [0,65) và [80,90), tổng 75 aa.",
    "Vì sao tổng độ dài ba HSP là 85 aa còn query coverage là 75%?",
    "Tổng riêng 40+35+10=85 đã đếm [30,40) hai lần. Hợp chỉ có 75 trên 100 aa của query."
  ],
  [
    "Bốn cột ủng hộ cách tách nào?",
    "Đọc mẫu ký tự theo cột trước khi đếm phiếu cho các cách tách đầu mút.",
    "1   Bốn chuỗi ngắn làm rõ từng kiểu cột",
    "2   Số cột phù hợp từng cách tách",
    "Căn chỉnh minh họa tự dựng với đúng ba cột AB|CD và một cột AC|BD của hoạt động HP09.",
    "Ba cột đầu chia A/B với C/D, còn cột 4 chia A/C với B/D. Các phiếu nguồn nằm trên cùng căn chỉnh.",
    "Nếu chỉ giữ cột 4, cách tách nào còn bằng chứng và có đặt được gốc cây không?",
    "Chỉ AC|BD có một cột phù hợp. Cột ký tự này hỗ trợ một cách tách, còn việc đặt gốc cần bằng chứng bổ sung."
  ],
  [
    "Đổi dấu trong bốn cặp",
    "Mỗi cây đóng góp một hiệu. Hai đuôi của phân bố quyết định p hai phía.",
    "1   Mức chênh quan sát trên từng cây",
    "2   Tần số ở tất cả 16 cách gán dấu của bốn hiệu",
    "Dữ liệu và giả thiết hoán đổi trong cặp do HP10 xây dựng. Mỗi cách gán dấu có cùng trọng số.",
    "Hiệu bốn cây là 3,1,4,2. Hai cấu hình ở hai đầu cho |tổng| = 10; khi thêm hiệu 0, mỗi cấu hình có hai bản sao.",
    "Thêm một hiệu bằng 0 làm p hai phía và hiệu trung bình đổi như thế nào?",
    "Trung bình giảm từ 10/4 = 2,5 xuống 10/5 = 2. Số cấu hình và số cực trị cùng gấp đôi nên p = 2/16 = 4/32."
  ],
  [
    "Đếm read, base hay vị trí?",
    "Cắt và lọc read, rồi xem độ phủ vùng đích qua hai mẫu số hoàn toàn khác nhau.",
    "1   Giữ các read còn ít nhất 5 base",
    "2   Độ sâu trên từng base của một vùng đích",
    "Ví dụ tự tạo của HP11. Đầu vào có 4 read, tổng 24 base. Vùng đích minh họa có 8 vị trí.",
    "Hai read còn đủ dài đóng góp 11 base. Vùng đích có tổng độ sâu 8 nhưng chỉ sáu vị trí nhận ít nhất một read.",
    "Mức 50% ở bước lọc và độ sâu trung bình 1 ở vùng đích nói được gì về độ bao phủ?",
    "50% là 2/4 read, còn số base giữ lại là 11/24. Độ sâu trung bình = 8/8 = 1; bề rộng phủ là 6/8."
  ],
  [
    "Lọc kiểu gene rồi mới đếm allele",
    "DP và GQ là hai điều kiện đồng thời; AF sau lọc có mẫu số là các allele đã gọi.",
    "1   Hạ GQ từ 20 xuống 15 trong khi giữ DP ≥ 8",
    "2   Thay mẫu đủ điều kiện làm cả AC và AN thay đổi",
    "Bốn kiểu gene lưỡng bội giả định của HP12. Trục DP đếm read; mẫu số AF đếm allele.",
    "M4 ở DP9, GQ19 chỉ vượt bộ lọc sau khi hạ GQ. M2 còn ở DP3 nên vẫn bị loại.",
    "Tại sao sau khi thêm M4 dị hợp, AF mới là 2/6 thay vì 2/3?",
    "Ba cá thể lưỡng bội đóng góp sáu allele đã gọi. Hai bản sao ALT đến từ M1 và M4, nên AF = 1/3."
  ],
  [
    "Đọc hiệu ứng RNA cùng độ bất định",
    "Chiều xử lý so với đối chứng trên bốn cặp airway; đường dọc là hiệu ứng 0.",
    "1   Ước lượng hệ số và sai số từ mô hình",
    "2   Đối chiếu hiệu ứng với bằng chứng sau hiệu chỉnh",
    "Nguồn số liệu: airway/DESeq2-doi-chieu.tsv. Khoảng Wald = log₂FC ± 1,96 × lfcSE.",
    "Hệ số âm −0,381 của gene 00003 tương ứng 0,768 lần. Gene 00457 có ước lượng hơi dương với khoảng xấp xỉ đi qua 0.",
    "Vì sao gene 00938 có p hữu hạn nhưng chưa thể được gọi là phát hiện ở ngưỡng padj < 0,05?",
    "baseMean dương và p hữu hạn; padj là NA sau lọc độc lập. NA không phải 0. Với gene 00457, padj khoảng 0,904 cũng chưa đủ bằng chứng ở ngưỡng đó."
  ],
  [
    "Thành phần tế bào làm đổi tỷ lệ gộp",
    "Giữ methyl hóa trong U = 80% và V = 20%, chỉ đổi tỷ trọng tế bào.",
    "1   Mỗi thanh là thành phần của một hỗn hợp",
    "2   Kết quả trước và sau khi đặt cùng trọng số",
    "Mô hình hỗn hợp tự tạo. Bài giả thiết mỗi loại đóng góp theo tỷ trọng cho phép đo.",
    "Nhóm A có 25% U và đạt 35% methyl hóa. Nhóm B có 75% U và đạt 65%; khi chuẩn hóa, cả hai về 50%.",
    "Chênh gộp 30 điểm phần trăm có buộc tỷ lệ methyl hóa bên trong từng loại thay đổi không?",
    "Không. Giữ nguyên 80% trong U và 20% trong V, chỉ đổi tỷ trọng U từ 25% lên 75% đã làm 35% thành 65%."
  ],
  [
    "Một vị trí ánh xạ có tọa độ không?",
    "Tách bằng chứng về vị trí chuỗi khỏi phép đo không gian giữa hai nguyên tử.",
    "1   Độ phủ trên polymer thật của 8RUC:A",
    "2   Hình học Euclid của hai Cα minh họa",
    "8RUC:A/P00875 và PDBe residue listing là dữ liệu thật. Tọa độ (1,1,1), (4,5,1) là số tự dựng.",
    "467 trong 475 residue được ánh xạ có tọa độ. Ở cặp điểm minh họa, chênh trục 3,4,0 Å cho khoảng cách 5 Å.",
    "Nếu cùng cặp Cα minh họa có khoảng cách 7 Å trong mô hình thứ hai thì kết luận nào được đo trực tiếp?",
    "Khoảng cách tăng 2 Å giữa hai mô hình cho chính cặp nguyên tử đó. Chưa có phép đo chức năng hay hoạt tính."
  ],
  [
    "Khi bỏ sót đắt hơn gọi nhầm",
    "Giữ nguyên ma trận kiểm tra rồi đổi giá của một âm giả.",
    "1   Phân biệt nhãn thật và dự đoán trên 99 residue",
    "2   Chi phí của hai quy tắc theo giá một FN",
    "1PLC:A, dự đoán hydropathy từ đồ án protein thực vật. Chi phí là giả định của HP16.",
    "Tập test có 36 vị trí thật sự thuộc lõi. Với mỗi FP giá 1, chi phí hydropathy là 11 + 13w còn mốc luôn surface là 36.",
    "Ở w = 4, quy tắc nào ít tốn hơn? Có thể suy nó sẽ luôn thắng theo accuracy không?",
    "Mốc luôn surface có chi phí 36, thấp hơn 63 của hydropathy. Accuracy và chi phí đánh giá hai tiêu chí khác nhau."
  ],
  [
    "Theo dấu bảng mẫu qua các kết quả",
    "Khi metadata đổi, chỉ tái dùng được bước độc lập với đầu vào đã đổi.",
    "1   Màu vàng chỉ input đổi và các sản phẩm phụ thuộc",
    "2   Đếm từng khóa trước khi ghép bảng",
    "Bộ khóa r1, r2 do HP17 tạo. Nhật ký từng lần chạy có thể khác thời điểm.",
    "Chuỗi phụ thuộc cho biết bảng mẫu, kết quả ghép, tổng hợp và hình cần được kiểm. Số đếm thô có thể giữ nguyên.",
    "Nếu counts có r1,r2 còn metadata có r1,r1, cần dừng ở đâu và so gì khi chạy lại?",
    "Dừng trước khi ghi kết quả ghép, xác minh r1 bị trùng và r2 bị thiếu từ nguồn. Sau sửa, so hash dữ liệu và đầu ra xác định; giữ riêng nhật ký của từng lần."
  ],
  [
    "Hai vụ, hai mức đối chứng",
    "Hiệu tuyệt đối giữ đơn vị g/cây; hiệu tương đối chia cho đối chứng của chính vụ.",
    "1   Trung bình được báo ở mỗi vụ giả định",
    "2   Từ hai cặp trung bình sang hai loại hiệu ứng",
    "Dữ liệu ruộng tự tạo của HP18. Chưa cung cấp số ô độc lập hoặc biến thiên nội vụ.",
    "Vụ 1 có mức nền 20 và nhóm khảo sát 24 g/cây; vụ 2 lần lượt 30 và 33. Cùng chiều tăng nhưng hiệu tương đối khác nhau.",
    "Vì sao hai chênh +20% và +10% chưa đủ để vẽ khoảng tin cậy cho từng vụ?",
    "Chỉ có trung bình. Cần số ô thí nghiệm độc lập, thiết kế và độ dao động giữa ô để lượng hóa bất định. Chênh mô tả là +4 và +3 g/cây."
  ]
]


if __name__ == "__main__":
    drawers = [hp01,hp02,hp03,hp04,hp05,hp06,hp07,hp08,hp09,hp10,hp11,hp12,hp13,hp14,hp15,hp16,hp17,hp18]
    entries = {f"HP{i:02d}": render(f"HP{i:02d}", info, draw)
               for i,(info,draw) in enumerate(zip(METADATA,drawers),1)}
    (ROOT/"index.json").write_text(json.dumps(entries,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
