"""Rebuild the 16 concept plates and their reading prompts: python tao_phieu.py."""
from pathlib import Path
from itertools import combinations
from collections import Counter
from math import sqrt
import json

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, FancyBboxPatch
from matplotlib.ticker import MaxNLocator

OUT = Path(__file__).resolve().parent
plt.rcParams.update({"font.family": "DejaVu Sans", "axes.unicode_minus": True,
                     "svg.fonttype": "none", "font.size": 12})
INK, SUB, TEAL, GOLD, ROSE = "#183940", "#465f64", "#006f70", "#8f550c", "#ad4348"
BG, PALE, PEACH, NEUTRAL, WHITE = "#f3f4ed", "#d7eeea", "#f8e5ca", "#eaf0ef", "#ffffff"
meta = {}


def sheet(n, title, source, panel_titles):
    f = plt.figure(figsize=(13.2, 8.1), facecolor=BG)
    f.text(.043, .935, f"HP{n:02}   /", color=TEAL, fontsize=22, weight="bold")
    f.text(.166, .935, title, color=INK, fontsize=23, weight="bold")
    f.text(.045, .035, source, color=SUB, fontsize=10.5)
    axes = []
    for (x,y), header in zip([(.043,.49),(.51,.49),(.043,.094),(.51,.094)],panel_titles):
        ax=f.add_axes([x,y,.447,.359])
        ax.set_facecolor(WHITE)
        for spine in ax.spines.values():
            spine.set_color("#ccdad5")
        ax.set(xticks=[],yticks=[],xlim=(0,1),ylim=(0,1))
        ax.text(.045,.886,header,color=TEAL,fontsize=15,weight="bold",va="center")
        axes.append(ax)
    return f,axes


def text(ax,x,y,s,fs=13,col=INK,bold=False,ha="left",family=None):
    return ax.text(x,y,s,va="center",ha=ha,fontsize=fs,color=col,
                   weight="bold" if bold else "normal",family=family,linespacing=1.32)


def note(ax,s):
    text(ax,.045,.113,s,11.3,SUB)


def table(ax, headers, rows, highlight=None, widths=None, y=.22, height=.52, size=12):
    tab=ax.table(cellText=rows,colLabels=headers,cellLoc="center",
                 bbox=[.045,y,.91,height],colWidths=widths)
    tab.auto_set_font_size(False)
    tab.set_fontsize(size)
    for (r,c),cell in tab.get_celld().items():
        cell.set_edgecolor(WHITE);cell.set_linewidth(2)
        color=PALE if r==0 else (WHITE if r%2==0 else NEUTRAL)
        if highlight and (r,c) in highlight:
            color=highlight[r,c]
        cell.set_facecolor(color);cell.set_text_props(color=INK,weight="bold" if r==0 else "normal")
    return tab


def flow(ax,nodes,colors=None,y=.51):
    gap=.048
    width=(.9-gap*(len(nodes)-1))/len(nodes)
    for i,label in enumerate(nodes):
        x=.05+i*(width+gap)
        patch=FancyBboxPatch((x,y-.115),width,.23,boxstyle="round,pad=.005,rounding_size=.019",
                             facecolor=(colors or [PALE]*len(nodes))[i],edgecolor="none")
        ax.add_patch(patch);text(ax,x+width/2,y,label,13,INK,True,"center")
        if i+1<len(nodes):
            ax.annotate("",xy=(x+width+gap*.9,y),xytext=(x+width+gap*.1,y),
                        arrowprops={"arrowstyle":"->","color":SUB,"lw":1.5})


def bar_rows(ax,labels,values,maxval,display,color=TEAL):
    for i,(label,v,val) in enumerate(zip(labels,values,display)):
        y=.67-i*.144
        text(ax,.05,y,label,12,INK)
        ax.add_patch(Rectangle((.265,y-.028),.49,.056,color=NEUTRAL))
        if v:
            ax.add_patch(Rectangle((.265,y-.028),.49*v/maxval,.056,color=color))
        text(ax,.79,y,val,12,INK,True)


def tree(ax):
    for (x,y),(x2,y2),lab,tx,ty in [
        ((.46,.48),(.14,.47),"¼",.30,.55),((.46,.48),(.80,.65),"½",.62,.64)]:
        ax.plot([x,x2],[y,y2],color=TEAL,lw=3);text(ax,tx,ty,lab,16,INK,True)
    for x,y,lab in [(.14,.47,"A"),(.46,.48,"B"),(.8,.65,"C")]:
        ax.plot(x,y,"o",color=TEAL,markersize=7)
        text(ax,x,y-.115,lab,15,INK,True,"center")
    text(ax,.47,.245,"O trùng B: OB = 0",12,SUB,False,"center")


def chart(ax, bounds=(.13,.24,.80,.51)):
    inner=ax.inset_axes(bounds)
    inner.set_facecolor(WHITE)
    inner.spines[["top","right"]].set_visible(False)
    inner.tick_params(labelsize=10,colors=SUB)
    for direction in ("left","bottom"):
        inner.spines[direction].set_color("#97aaa8")
    return inner


def save(n,f,caption,question,answer):
    f.savefig(OUT/f"HP{n:02}.png",dpi=125,facecolor=BG)
    plt.close(f)
    meta[f"HP{n:02}"]={"caption":caption,"question":question,"answer":answer}


def hp03():
    f,(a,b,c,d)=sheet(3,"Đọc FASTA mà không ghép nhầm mẫu",
      "Nguồn khái niệm: Hendrix, tr. 7–9; Compeau & Pevzner I, Hình 1.2, tr. 8. Ví dụ tự biên soạn.",
      ["Từ dòng tệp đến bản ghi","Cửa sổ chồng lấp ở L1","Chính sách N ở L2","Phân biệt hai phép đếm"])
    text(a,.09,.52,">L1 la non\nat\nata\n>L2 la gia\nccn",13,INK,False,family="DejaVu Sans Mono")
    text(a,.48,.64,"L1 → ATATA",16,TEAL,True);text(a,.48,.39,"L2 → CCN",16,GOLD,True)
    note(a,"Dòng tiêu đề mới kết thúc bản ghi trước.")
    table(b,["Chỉ số i","0","1","2","3"],[["s[i:i+2]","AT","TA","AT","TA"]])
    note(b,"L = 5, k = 2. Có 5 − 2 + 1 = 4 vị trí.")
    flow(c,["CC\ngiữ","CN\nbỏ"],[PALE,PEACH]);note(c,"2 vị trí tiềm năng → 1 từ xác định.")
    table(d,["AAAA, k = 2","Vị trí đầu (từ 0)","Số lần"],[["Trượt từng ô","0, 1, 2","3"],["Bỏ chồng lấp","0, 2","2"]])
    note(d,"Chọn quy tắc trước khi chọn hàm Python.")
    save(3,f,"Các dòng AT và ATA thuộc cùng L1. Kết quả k = 2 được kiểm lại theo từng vị trí.",
         "Vì sao bộ đếm đúng có AT × 2 nhưng không có AC ở bất kỳ mẫu nào?",
         "Hai từ AT bắt đầu tại vị trí 0 và 2 của L1. AC sẽ chỉ xuất hiện khi nối sai cuối L1 với đầu L2.")


def hp04():
    f,(a,b,c,d)=sheet(4,"Theo dấu một phép lọc mẫu",
      "Nguồn khái niệm: Buffalo, tr. 21–24, 72, 78–79, 115–116. Dữ liệu S01–S04 do Hub biên soạn.",
      ["Đầu vào: một hàng cho một mẫu","So tên cột trước khi lọc","Vai trò từng tệp trong dự án","Hai cách so hai lần chạy"])
    table(a,["ID","tissue","condition"],[["S01","leaf","light"],["S02","root","light"],["S03","leaf","dark"],["S04","root","dark"]],
          highlight={(2,1):PEACH,(4,1):PEACH},height=.60,y=.16)
    flow(b,["tissue\n= root","S02\nS04"],[PEACH,PALE])
    note(b,"Nếu lọc condition = light sẽ nhận S01, S02.")
    flow(c,["data/\nsamples.tsv","scripts/\nfilter…py","results/\nroot.tsv"])
    note(c,"README giữ lệnh, tham số và thư mục gốc.")
    table(d,["Đối chiếu","Nhận biết"],[["SHA-256","Nội dung byte của TSV"],["git diff","Tham số hoặc dòng mã đã đổi"],["Tập ID","Mẫu nào được chọn"]],widths=[.31,.69])
    note(d,"Đảo dòng có thể đổi hash, vẫn giữ tập ID.")
    save(4,f,"Một tham số lọc dẫn từ bốn hàng đầu vào tới hai ID. Ba cách đối chiếu kiểm ba loại sai lệch.",
         "Hai tệp cùng chứa S02 và S04 nhưng hash khác. Kiểm tra nào giúp phân biệt đổi thứ tự với đổi nội dung?",
         "Nối theo sample_id rồi so từng cột của hai bảng. Nếu mỗi hàng khớp, xem tiếp thứ tự, mã hóa và ký tự xuống dòng.")


def hp05():
    f,(a,b,c,d)=sheet(5,"Một gene, hai transcript, hai sản phẩm",
      "Nguồn: NCBI Gene 843244; RefSeq NM_105581.3, NM_001334400.1, NP_177074.1, NP_001320362.1. Đối chiếu 28/11/2026.",
      ["Nhận diện đúng thực thể","Theo protein_id ghi trong CDS","So độ dài: phải giữ đơn vị","Khóa nối tránh tích chéo"])
    flow(a,["taxid\n3702","GeneID\n843244","locus\nAT1G69120"])
    note(a,"AP1 của cây Arabidopsis thaliana.")
    table(b,["mRNA","protein_id ở CDS"],[["NM_105581.3","NP_177074.1"],["NM_001334400.1","NP_001320362.1"]],size=11.5)
    note(b,"Giữ cả hậu tố phiên bản trong bảng truy vết.")
    table(c,["Bản ghi","mRNA (nt)","Protein (aa)"],[["Dòng 1","1.300","256"],["Dòng 2","1.557","234"],["Dòng 2 − 1","+257 nt","−22 aa"]],highlight={(3,1):PALE,(3,2):PEACH})
    note(c,"Toàn mRNA có thể gồm cả các UTR.")
    flow(d,["2 mRNA\n× 2 protein","4 tổ hợp\nnếu nối gene"],[PEACH,PEACH])
    note(d,"Nối theo protein_id thu đúng 2 quan hệ.")
    save(5,f,"Hai bản ghi AP1 được ghép với sản phẩm bằng protein_id ghi ở CDS. GeneID chung cho biết chúng cùng locus.",
         "Vì sao mRNA dài thêm 257 nt nhưng sản phẩm lại ngắn đi 22 aa?",
         "Độ dài toàn transcript gồm cả phần ngoài CDS. Hai số đo thuộc hai thực thể; cần kiểm riêng từng CDS và sản phẩm.")


def hp06():
    f,(a,b,c,d)=sheet(6,"Một chuỗi, bốn phép kiểm",
      "Nguồn khái niệm: Hendrix, tr. 4, 7, 27; Compeau & Pevzner I, bài Hamming Distance, tr. 27. Chuỗi minh họa của HP06.",
      ["Mặt nạ cột xác định","GC phụ thuộc mẫu số","Chiều 5′→3′ của hai mạch","Giữ khoảng cách khi cắt 2-mer"])
    table(a,["Cột","1","2","3","4","5"],[["A","G","N","N","C","T"],["B","G","A","N","C","A"],["So?","✓","×","×","✓","✓"]],highlight={(1,2):PEACH,(1,3):PEACH,(2,3):PEACH,(1,5):PALE,(2,5):PALE})
    note(a,"1 khác biệt ở cột 5 / 3 cột chung.")
    table(b,["Đại lượng của GNNCT","Giá trị"],[["GC trên base xác định","2/3 = 66,7%"],["G/C đã gọi trên cả đoạn","2/5 = 40%"],["Vị trí có base xác định","3/5 = 60%"]],widths=[.65,.35],size=11.7)
    note(b,"GC của toàn đoạn có thể nằm từ 40% đến 80%.")
    text(c,.08,.64,"5′   G  N  N  C  T   3′",15,INK,True);text(c,.08,.51,"3′   C  N  N  G  A   5′",15,SUB);text(c,.08,.32,"Đọc mạch kia 5′→3′:  AGNNC",14,TEAL,True)
    note(c,"Đảo bổ sung lần hai trả lại chuỗi ban đầu.")
    flow(d,["GN","NN","NC","CT"],[PEACH,PEACH,PEACH,PALE])
    note(d,"Bỏ 3 cửa sổ chứa N; chỉ quan sát được CT.")
    save(6,f,"Vị trí chưa xác định vẫn nằm trên trục trình tự. Bốn phép kiểm dùng cùng GNNCT và GANCA.",
         "Nếu xóa N trước khi phân tích, số GC và danh sách 2-mer bị hiểu sai thế nào?",
         "Tỷ phần 2/3 chỉ mô tả phần đã gọi. Xóa N trước khi cắt làm G và C trở thành hàng xóm giả, sinh thêm GC.")


def hp07():
    f,(a,b,c,d)=sheet(7,"Đếm, đi qua cạnh và tính khoảng cách",
      "Nguồn khái niệm: Compeau & Pevzner I, Hình 1.2, 3.12–3.14 và 5.18. Bộ cạnh và ma trận minh họa do Hub biên soạn.",
      ["Hai thuật toán, cùng đầu ra","Mỗi 3-mer là một cạnh","Ngã rẽ AT có thể làm đường cụt","Khoảng cách sửa AT → AGT"])
    table(a,["Số cửa sổ w","So từng cặp","Cập nhật bảng"],[["3","9","3"],["20","400","20"],["40","1.600","40"]])
    note(a,"Đơn vị: phép so từ và lượt cập nhật, k cố định.")
    flow(b,["CT","TA","AT","TC"]);text(b,.5,.28,"CTA  +  T  +  C  →  CTATC",15,TEAL,True,"center")
    note(b,"Cạnh theo thứ tự: CTA, TAT, ATC.")
    flow(c,["AT","TG","GA","AT","TC"],y=.57);text(c,.5,.32,"AT → TC ngay: còn 3 cạnh chưa dùng",12.5,ROSE,True,"center")
    note(c,"Đi đủ bốn cạnh → ATGATC.")
    table(d,["D[i,j]","∅","A","AG","AGT"],[["∅","0","1","2","3"],["A","1","0","1","2"],["AT","2","1","1","1"]],highlight={(1,1):PALE,(2,2):PALE,(2,3):PALE,(3,4):PEACH})
    note(d,"AT → AGT cần chèn G: chi phí 1.")
    save(7,f,"Bảng đếm, đường Euler và quy hoạch động trả lời ba câu hỏi riêng. Cùng một đường chỉ hợp lệ khi dùng đủ số lần cạnh.",
         "Tại sao chọn AT → TC đầu tiên không thu được một lời giải, dù cạnh đó có thật?",
         "TC không có cạnh ra, trong khi ATG, TGA và GAT còn chưa dùng. Đi vòng AT → TG → GA → AT trước rồi tới TC.")


def hp08():
    f,(a,b,c,d)=sheet(8,"Từ điểm căn chỉnh đến độ phủ truy vấn",
      "Nguồn khái niệm: Compeau & Pevzner I, ch. 5; Pevsner, ch. 3–4. Ba hit A/B/C được tạo cho HP08, cùng query 200 aa.",
      ["Cộng điểm theo cột","Ma trận global và đường traceback","Vùng khớp trên query 200 aa","Hai mẫu số của hit B"])
    table(a,["Cột","1","2","3","4"],[["DNA 1","A","C","G","T"],["DNA 2","A","–","G","T"],["Điểm","+2","−2","+2","+2"]],highlight={(2,2):PEACH})
    note(a,"Điểm căn chỉnh toàn cục: 2 − 2 + 2 + 2 = 4.")
    table(b,["","∅","A","G","T"],[["∅","0","−2","−4","−6"],["A","−2","2","0","−2"],["C","−4","0","1","−1"],["G","−6","−2","2","0"],["T","−8","−4","0","4"]],highlight={(1,1):PEACH,(2,2):PEACH,(3,2):PEACH,(4,3):PEACH,(5,4):PEACH},height=.59,y=.18,size=11.3)
    note(b,"Lần từ số 4 về ô (0,0) theo các ô tô màu.")
    inner=chart(c,(.135,.32,.78,.41))
    for i,(label,l,r) in enumerate([("A",41,58),("B",6,185),("C",71,150)]):
        inner.plot([l,r],[i,i],lw=8,solid_capstyle="butt",color=[GOLD,TEAL,ROSE][i])
    inner.set(xlim=(1,200),ylim=(2.45,-.45),yticks=[0,1,2],yticklabels=["A","B","C"],xticks=[1,50,100,150,200])
    note(c,"A phủ 9%; B phủ 90%; C phủ 40%.")
    table(d,["Đại lượng","Phép tính","Giá trị"],[["Identity","144 / 180 cột","80%"],["Coverage","180 / 200 aa","90%"],["E-value","cùng lượt tìm","10⁻⁵⁶"]])
    note(d,"A trùng 18/18 nhưng chỉ khớp một vùng ngắn.")
    save(8,f,"Cộng điểm trên các cột căn chỉnh, rồi kiểm kích thước vùng BLAST so với toàn truy vấn.",
         "Hit A có identity 100%, B chỉ 80%. Vì sao B phù hợp hơn khi câu hỏi đòi hỏi gần toàn bộ query?",
         "A chỉ phủ 18/200 aa; B phủ 180/200 aa. Cần đọc thêm miền và chú giải trước khi gán chức năng.")


def hp09():
    f,(a,b,c,d)=sheet(9,"Từ bốn cột căn chỉnh đến cây khoảng cách",
      "Nguồn khái niệm: Compeau & Pevzner II, Hình 7.3 và 7.7. Căn chỉnh ba chuỗi và phép bỏ cột theo HP09.",
      ["Căn chỉnh: mỗi cột cùng một vị trí","Ma trận trên cả bốn cột","Cây ba đầu mút (đường không gốc)","Bỏ cột 1: cặp gần nhất thay đổi"])
    table(a,["Mẫu","1","2","3","4"],[["A","A","C","G","T"],["B","A","C","G","A"],["C","T","T","G","A"]],highlight={(1,1):PEACH,(2,1):PEACH,(3,1):PEACH})
    note(a,"Màu vàng là cột bỏ trong phép thử độ nhạy.")
    table(b,["p","A","B","C"],[["A","0","¼","¾"],["B","¼","0","½"],["C","¾","½","0"]],highlight={(1,2):PALE,(2,1):PALE})
    note(b,"p-distance = số cột khác / số cột được so.")
    tree(c);note(c,"OA + OC = ¼ + ½ = ¾; hình chỉ sơ đồ.")
    table(d,["Cặp","Trên 4 cột","Còn 3 cột"],[["AB","1/4","1/3"],["AC","3/4","2/3"],["BC","2/4","1/3"]],highlight={(1,2):PEACH,(3,2):PEACH})
    note(d,"AB và BC cùng có giá trị nhỏ nhất sau lọc.")
    save(9,f,"Ma trận, độ dài đường trên cây và mặt nạ cột đều xuất phát từ cùng ba chuỗi A, B, C.",
         "Tại sao nhánh quan sát OB bằng 0 chưa chứng minh B là tổ tiên của A hay C?",
         "Nút O chỉ tái tạo tổng khoảng cách giữa đầu mút của cây không gốc. Dữ liệu bốn vị trí và cách vẽ không đặt được gốc.")


def hp10():
    f,(a,b,c,d)=sheet(10,"Sáu cây, hai nhóm, hai cách phân lô",
      "Nguồn khái niệm: Akalin, Hình 3.1 và 3.9. Sáu số đo và cách phân nhóm là ví dụ của HP10.",
      ["Mỗi chấm là một cây độc lập","20 cách phân bổ nhãn","Nếu nhóm trùng hoàn toàn với lô","Thiết kế cân bằng để so trong lô"])
    ax=chart(a,(.11,.31,.79,.43))
    for y,(label,vals,clr) in enumerate([("A",[2,3,4],TEAL),("B",[4,5,6],GOLD)]):
        ax.scatter(vals,[y]*3,c=clr,s=64,marker="o" if y==0 else "s")
    ax.set(xlim=(1.5,6.5),ylim=(-.48,1.48),xticks=range(2,7),yticks=[0,1],yticklabels=["A","B"])
    note(a,"Đơn vị tín hiệu quy ước. Trung bình A = 3, B = 5.")
    data=[2,3,4,4,5,6]
    histogram=Counter(round(sum(data[i] for i in range(6) if i not in ks)/3-
                            sum(data[i] for i in ks)/3,3) for ks in combinations(range(6),3))
    inner=chart(b,(.12,.29,.81,.47));xx=sorted(histogram)
    inner.bar(xx,[histogram[v] for v in xx],width=.32,color=[ROSE if abs(v)>=2 else TEAL for v in xx])
    inner.set(xticks=[-2,0,2],yticks=[0,2,4,6]);inner.set_ylabel("Số cách",fontsize=10)
    note(b,"Trục ngang B−A. Có 4/20 cách cho |B−A| ≥ 2.")
    table(c,["","Lô 1","Lô 2"],[["A","A1, A2, A3","–"],["B","–","B1, B2, B3"]],highlight={(1,1):PEACH,(2,2):PEACH})
    note(c,"Ảnh hưởng nhóm và lô chưa thể tách riêng.")
    table(d,["","Lô 1","Lô 2"],[["A","A1","A2"],["B","B2","B1"]],highlight={(1,1):PALE,(2,1):PALE})
    note(d,"Ví dụ mới dùng 4 cây, một cây mỗi nhóm/lô.")
    save(10,f,"Các chấm là đơn vị sinh học. Phân bố hoán vị dùng thiết kế có thể đổi nhãn, còn bảng lô cho thấy khi giả định này hỏng.",
         "Vì sao không thể dùng p = 4/20 để tách riêng ảnh hưởng nhóm trong bố cục phía dưới bên trái?",
         "Tất cả A thuộc lô 1 và tất cả B thuộc lô 2. Đổi nhãn giữa mọi cây không phản ánh phép phân bổ phù hợp trong thiết kế ấy.")


def hp11():
    f,(a,b,c,d)=sheet(11,"Chất lượng base, lắp ráp và mapping",
      "Nguồn khái niệm: Akalin, Hình 7.2; Buffalo, Bảng 10-2; Compeau & Pevzner I, ch. 3. Các read ngắn theo HP11.",
      ["Chất lượng gắn với vị trí","Lắp ráp bằng ba cạnh","Một cạnh thêm tạo vòng","Mapping lên một tham chiếu"])
    table(a,["Vị trí read","1","2","3"],[["Base","A","G","T"],["Phred+33","I","I","!"],["Q","40","40","0"]],highlight={(2,3):PEACH,(3,3):PEACH})
    note(a,"Ở Q20, p(sai) = 0,01; Q0 cần xem lại.")
    flow(b,["AT","TG","GC","CA"])
    note(b,"Cạnh ATG, TGC, GCA sinh ATGCA.")
    text(c,.07,.65,"AT  →  TG  →  GC  →  CA",15,TEAL,True);text(c,.07,.48,"↑                                     ↓",14,TEAL,True)
    text(c,.07,.32,"└───────── CAT ─────────┘",13,INK,False,family="DejaVu Sans Mono")
    note(c,"Có thể đọc vòng thành ATGCAT hoặc TGCATG.")
    table(d,["Vị trí","1","2","3","4","5","6","7"],[["Ref","A","T","G","C","A","T","G"]],highlight={(1,i):(PALE if i<=3 else PEACH) for i in [1,2,3,5,6,7]},size=12.5)
    note(d,"Read ATG khớp ở 1–3 và 5–7 (1-based).")
    save(11,f,"Từ read AGT, điểm Phred được đọc theo từng base; các đường cạnh và vị trí trên tham chiếu trả lời hai bài toán tiếp theo.",
         "Nếu read ATG có ba Q40, bạn có thể chọn chắc vị trí 1–3 thay vì 5–7 của ATGCATG không?",
         "Chưa. Phred đánh giá độ tin cậy gọi base. Hai vị trí cùng khớp với read nên cần thêm thông tin để loại mơ hồ mapping.")


def hp12():
    f,(a,b,c,d)=sheet(12,"Tọa độ một SNV và hai mẫu số",
      "Nguồn khái niệm: Pevsner, ch. 9; Buffalo, ch. 9. Dữ liệu chrT:v1, ann1 và kiểu gene được tạo cho HP12.",
      ["POS bắt đầu từ 1 trên chrT:v1","BED đánh dấu ranh giới, bỏ đầu phải","Đếm allele qua ba mẫu","Phân biệt allele và lượt đọc"])
    table(a,["POS","4","5","6","7","8","9"],[["REF","T","A","C","G","T","A"]],highlight={(1,3):PEACH},size=13)
    note(a,"Ở POS 6: đối chiếu REF C, ALT T.")
    ax=chart(b,(.11,.29,.79,.45));ax.set(xlim=(3.8,9.2),ylim=(-.5,2.4),xticks=[4,5,6,7,8,9],yticks=[0,1,2],yticklabels=["E2","E1","SNV"])
    for y,l,r,co in [(0,6,9,SUB),(1,4,6,TEAL),(2,5,6,GOLD)]:
        ax.plot([l,r],[y,y],lw=6,color=co,solid_capstyle="butt")
        ax.plot(r,y,"o",mfc=WHITE,mec=co,ms=7);ax.plot(l,y,"o",color=co,ms=6)
    note(b,"[5,6) giao E1 = [4,6); E2 bắt đầu tại 6.")
    table(c,["Mẫu","GT","AC","AN"],[["cay1","0/1","1","2"],["cay2","1/1","2","2"],["cay3","./.","0","0"]])
    note(c,"Tổng AC = 3, AN = 4 → AF = 0,75.")
    table(d,["Phép tính","Tử / mẫu","Tỷ lệ"],[["Allele qua mẫu","3 / 4","75%"],["Read ALT ở cay1","8 / 20","40%"]],widths=[.48,.29,.23],size=11.7)
    note(d,"Kiểu gene cay1 là 0/1: đóng góp 1 ALT / 2 allele.")
    save(12,f,"Mã bản dựng, trục VCF, các ranh BED và mẫu số allele được kiểm trước khi diễn giải biến thể.",
         "Vì sao AF của nhóm bằng 75% trong khi read ALT ở cay1 chỉ chiếm 40%?",
         "Trường hợp đầu đếm ba bản sao ALT trong bốn allele đã gọi. Trường hợp sau đếm tám read ALT trong 20 read của riêng cây 1.")


def hp13():
    f,(a,b,c,d)=sheet(13,"RNA-seq: giữ từng cặp trước khi so",
      "Nguồn số liệu: GSE52778, Bioconductor airway / OMRF 2017, B.3. Gene ENSG00000000457; tổng thư viện là toàn ma trận.",
      ["Hai thư viện của N052611","Hai phép chia cho một triệu fragment","Bốn chênh lệch có dấu","Muốn ước lượng hiệu ứng chung"])
    table(a,["Điều kiện","Run","Count gene"],[["untrt","SRR1039512","263"],["trt","SRR1039513","164"]],widths=[.27,.44,.29])
    note(a,"Cùng một dòng tế bào, hai run khác nhau.")
    table(b,["Count / độ sâu toàn thư viện","CPM"],[["263 / 25.348.649 × 10⁶","10,3753"],["164 / 15.163.415 × 10⁶","10,8155"]],widths=[.69,.31])
    note(b,"N052611: Δ = +0,4402 CPM dù count giảm.")
    ax=chart(c,(.24,.29,.68,.48));values=[.4402,-1.3621,.7193,-1.3804]
    ids=["N052611","N061011","N080611","N61311"];ax.barh(range(4),values,color=[TEAL if y>0 else ROSE for y in values],height=.58)
    ax.axvline(0,color=INK,lw=1);ax.set(xlim=(-1.6,1.1),yticks=range(4),yticklabels=ids,xticks=[-1.5,-1,-.5,0,.5,1]);ax.invert_yaxis()
    note(c,"ΔCPM = xử lý − đối chứng; 2 tăng, 2 giảm.")
    flow(d,["Ma trận\ncount đủ","Thiết kế\ncell + dex","log₂FC\nSE, padj"])
    note(d,"Sáu gene trích dùng để kiểm phép tính mô tả.")
    save(13,f,"Bốn dòng tế bào được ghép theo cell. Bảng N052611 cho thấy phép đổi đơn vị có thể đổi dấu chênh lệch.",
         "Đếm thô giảm 263 → 164. Tại sao chênh lệch CPM cùng cặp bằng +0,4402?",
         "Tổng fragment thư viện xử lý giảm từ 25.348.649 xuống 15.163.415; tỷ phần của gene tăng từ 10,3753 thành 10,8155 CPM.")


def hp14():
    f,(a,b,c,d)=sheet(14,"Methyl hóa: trọng số có thể đổi dấu",
      "Nguồn khái niệm: Akalin, ch. 10, tr. 367–374. Bảng đếm tại một CpG và các phép tính được biên soạn cho HP14.",
      ["Quan sát tại một CpG","Cho mỗi mẫu sinh học trọng số bằng nhau","Gộp lượt đọc trước khi chia","Độ phủ bằng 0 làm đổi điều gì?"])
    table(a,["Mẫu","Methyl / tổng","Tỷ lệ"],[["A1","9 / 10","90%"],["A2","20 / 100","20%"],["B1","56 / 100","56%"],["B2","1 / 10","10%"]],height=.61,y=.19,size=11.8)
    note(a,"Mỗi nhóm có hai mẫu sinh học.")
    bar_rows(b,["A","B"],[55,33],100,["55%","33%"]);text(b,.09,.31,"B − A = −22 điểm phần trăm",14,ROSE,True)
    note(b,"A = (90 + 20)/2; B = (56 + 10)/2.")
    bar_rows(c,["A","B"],[100*29/110,100*57/110],100,["26,36%","51,82%"])
    text(c,.09,.31,"B − A = +25,45 điểm phần trăm",14,TEAL,True)
    note(c,"A = 29/110; B = 57/110. Mẫu sâu có trọng số lớn.")
    table(d,["m/n","Cách báo","Ý nghĩa"],[["0/12","0%","Có 12 lượt đọc"],["0/0","NA","Thiếu dữ liệu"]],widths=[.19,.31,.50])
    note(d,"A2 thành 0/0 → A còn 1/2 mẫu có số đo.")
    save(14,f,"Hai phép tóm tắt dùng đúng bốn mẫu tại một CpG nhưng chọn đơn vị có trọng số khác nhau.",
         "Vì sao A cao hơn B khi lấy trung bình theo mẫu, nhưng B cao hơn A khi gộp lượt đọc?",
         "A2 có độ phủ lớn và tỷ lệ thấp, B1 có độ phủ lớn và tỷ lệ cao. Gộp read làm hai mẫu này có trọng số 100/110 trong nhóm.")


def hp15():
    f,(a,b,c,d)=sheet(15,"Từ vị trí trên chuỗi đến tọa độ thật",
      "Nguồn: P00875, PDB 8RUC và SIFTS/PDBe chain A; PDB 1PLC:A và bảng SASA của dự án protein. Độ dài tính theo residue.",
      ["Độ phủ ánh xạ và độ phủ tọa độ","Ba residue trong 8RUC:A","Khoảng cách cần chỉ định nguyên tử","Hai Leu kề nhau trong 1PLC:A"])
    table(a,["Phép đếm","Tử / mẫu","Độ phủ"],[["Vị trí ánh xạ","475 / 475","100%"],["Có tọa độ","467 / 475","98,32%"]],widths=[.39,.34,.27])
    note(a,"Tám vị trí đầu có ánh xạ nhưng vắng tọa độ.")
    table(b,["UniProt","PDB A","Tọa độ"],[["Met1","MET 1","Vắng"],["Ala9","ALA 9","Có"],["Lys201","KCX 201","Có"]],highlight={(1,2):PEACH,(3,1):PALE})
    note(b,"KCX là lysine đã carbamyl hóa.")
    for x,y,lab in [(.16,.55,"Cα A9"),(.80,.55,"Cα A201")]:
        c.plot(x,y,"o",color=TEAL,ms=10);text(c,x,y-.14,lab,13,INK,True,"center")
    c.plot([.16,.8],[.55,.55],color=TEAL,lw=2,ls="--")
    text(c,.48,.65,"62,10 Å",16,TEAL,True,"center")
    note(c,"Cα A1 → Cα A201: không đo được vì A1 vắng.")
    table(d,["Residue","SASA (Å²)","Nhãn"],[["Leu4","46,041","surface"],["Leu5","0,000","core"]],highlight={(1,2):PALE,(2,2):PEACH})
    note(d,"Ngưỡng 30 Å², đầu dò 1,4 Å; tính trên chain đơn.")
    save(15,f,"Hai loại độ phủ ở Rubisco và hai diện tích của cùng loại amino acid trong plastocyanin minh họa các cấp mô tả khác nhau.",
         "SIFTS ánh xạ được A1 nhưng vì sao không thể đo khoảng cách Cα A1–A201?",
         "Ánh xạ nhận diện residue, còn phép đo đòi tọa độ nguyên tử. 8RUC:A thiếu tọa độ residue 1; A9 và A201 có tọa độ.")


def hp16():
    f,(a,b,c,d)=sheet(16,"Phân loại bề mặt trên một họ giữ riêng",
      "Nguồn: nhánh protein của Hub, dữ liệu PDB 1CRN:A, 1A70:A và 1PLC:A. Nhãn surface nếu SASA ≥ 30 Å² trên chain đơn.",
      ["Chia theo họ trước khi chọn mô hình","Ma trận nhầm lẫn trên 1PLC:A","Đổi mẫu số, đổi ý nghĩa","Hai sai số có thể lần về residue"])
    table(a,["Vai trò","Họ / cấu trúc","Số residue"],[["Train","PF00321 / 1CRN","46"],["Train","PF00111 / 1A70","97"],["Test","PF00127 / 1PLC","99"]],widths=[.21,.52,.27],size=11.8)
    note(a,"Train 143 residue, test 99; không trùng họ.")
    table(b,["Dự đoán ↓ / Thật →","surface","core"],[["surface","TP 50","FP 11"],["core","FN 13","TN 25"]],highlight={(1,1):PALE,(2,2):PALE,(1,2):PEACH,(2,1):PEACH},widths=[.47,.265,.265],size=11.5)
    note(b,"63 residue surface thật; 61 vị trí được gọi surface.")
    table(c,["","Hydropathy","Luôn surface"],[["Precision","50/61 ≈ 0,820","63/99"],["Recall","50/63 ≈ 0,794","63/63"],["Accuracy","75/99 ≈ 0,758","63/99"]],widths=[.29,.41,.30],size=11.5)
    note(c,"Baseline chọn lớp đa số của train (101/143).")
    table(d,["1PLC:A","SASA (Å²)","Thật","Gọi"],[["Gly6","0,000","core","surface"],["Ile1","62,979","surface","core"]],highlight={(1,3):PEACH,(2,3):PEACH},size=11.6)
    note(d,"Một đặc trưng trình tự không nắm hết môi trường 3D.")
    save(16,f,"Bốn ô nhầm lẫn từ 99 residue plastocyanin cho phép tính lại các chỉ số; Gly6 và Ile1 minh họa hai hướng sai.",
         "Vì sao mô hình luôn gọi surface có recall bằng 1 nhưng dự đoán đúng ít residue hơn quy tắc hydropathy?",
         "Gọi tất cả là surface tìm đủ 63 surface nhưng gọi sai cả 36 core. Hydropathy trả đúng thêm 25 core và bỏ sót 13 surface.")


def hp17():
    f,(a,b,c,d)=sheet(17,"Kiểm một workflow cả khi nó chạy xong",
      "Nguồn số liệu: GSE52778, airway OMRF 2017; ENSG00000000457, dòng N052611. Khái niệm checksum: Buffalo, ch. 6.",
      ["Truy vết hai khóa run","Đảo hàng là phép kiểm bất biến","Đảo nhãn là phép thử ngữ nghĩa","Những lỗi cần bị chặn"])
    table(a,["Run ID","Điều kiện","Fragment gene"],[["SRR1039512","untrt","263"],["SRR1039513","trt","164"]],widths=[.39,.31,.30],size=11.8)
    note(a,"Mỗi khóa liên kết đúng tổng thư viện với count.")
    flow(b,["512, 513\nđầu vào","513, 512\nđảo hàng"],[NEUTRAL,NEUTRAL])
    note(b,"SHA-256 đổi; số liệu theo khóa vẫn +0,4402 CPM.")
    table(c,["Gán nhãn","Δ = trt − untrt"],[["Đúng theo nguồn","+0,4402 CPM"],["Đổi chỗ trt ↔ untrt","−0,4402 CPM"]],highlight={(1,1):PALE,(2,1):PEACH})
    note(c,"Cùng tập ID chưa đủ xác nhận đúng chiều contrast.")
    table(d,["Lỗi","Dấu hiệu","Phép kiểm"],[["Trùng ID","Một run lặp","Tính duy nhất"],["Thiếu ID","Cột thiếu mô tả","Hai tập khóa"],["Sai mẫu số","CPM sai","Ô kiểm tay"]],widths=[.26,.39,.35],size=11.5)
    note(d,"Sáu gene × bốn dòng phải cho đúng 24 cặp.")
    save(17,f,"Một phép biến đổi chỉ thứ tự, một phép đổi nhãn và các lỗi khóa cho phép kiểm những thất bại khác nhau của workflow.",
         "Một phần mềm cho cùng kết quả sau khi đổi chỗ nhãn trt/untrt trong N052611. Bạn kiểm tra điều gì đầu tiên?",
         "Xác nhận mã thật sự đọc cột điều kiện và tính trt trừ untrt. Với gene minh họa, đổi nhãn phải đảo dấu chênh lệch.")


def hp18():
    f,(a,b,c,d)=sheet(18,"Hai con đường đến một báo cáo kiểm được",
      "Nguồn: GSE52778 / airway OMRF 2017; PDB 1PLC:A và bộ nhãn SASA của dự án. Các câu trả lời chỉ áp dụng cho dữ liệu quan sát.",
      ["RNA-seq: một chênh lệch có thể tái tạo","Protein: kiểm đúng mẫu số","Từ phát hiện tới giới hạn kết luận","Hồ sơ cho người đọc độc lập"])
    table(a,["N61311, ENSG00000000003","untrt","trt"],[["Count","679","448"],["CPM","32,9005","23,8178"]],widths=[.55,.225,.225],size=10.9)
    note(a,"Δ = −9,0827 CPM; cả bốn dòng có Δ < 0.")
    table(b,["Họ giữ riêng PF00127","Số đúng / mẫu số"],[["Precision","50 / 61 dự đoán dương"],["Recall","50 / 63 surface thật"]],widths=[.44,.56],size=11.2)
    note(b,"99 residue thuộc 1PLC:A; lỗi gồm 11 FP, 13 FN.")
    table(c,["Nhận định","Đơn vị mang bằng chứng"],[["CPM giảm 4/4","Bốn cặp có đối chứng"],["Recall 50/63","Surface thật ở một họ"],["Suy rộng","Cần quần thể/họ kiểm mới"]],widths=[.37,.63],size=11.5)
    note(c,"Phân biệt chênh mô tả, hiệu ứng và khả năng suy rộng.")
    flow(d,["Khóa ID\n+ dữ liệu","Lệnh chạy\n+ phiên bản","Ô tính tay\n+ giới hạn"])
    note(d,"Giao README, manifest, bảng kết quả và hình.")
    save(18,f,"Hai nhánh nghiên cứu dùng các đơn vị khác nhau nhưng cùng cần một phép kiểm tay và phạm vi kết luận rõ.",
         "Nếu chỉ viết “mô hình đúng 50 vị trí”, chi tiết nào còn thiếu để đồng nghiệp tái lập kết luận protein?",
         "Cần cấu trúc/chain và họ giữ riêng, cách gán surface, bốn ô nhầm lẫn và mẫu số. 50/61 là precision, 50/63 là recall.")


if __name__ == "__main__":
    for render in (hp03,hp04,hp05,hp06,hp07,hp08,hp09,hp10,hp11,hp12,hp13,hp14,hp15,hp16,hp17,hp18):
        render()
    (OUT/"index.json").write_text(json.dumps(meta,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")


