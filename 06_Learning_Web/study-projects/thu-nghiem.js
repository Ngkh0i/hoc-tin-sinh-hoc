(() => {
  "use strict";
  const input = window.projectExperimentInputs;
  const node = id => document.getElementById(id);
  const format = (n, digits=2) => n.toLocaleString("vi-VN", {maximumFractionDigits:digits});
  const total = values => values.reduce((a,b)=>a+b,0);
  const field=(label,options,initial)=>({label,options:options.map(v=>Array.isArray(v)?v:[String(v),String(v)]),initial:String(initial)});
  function bars(title, rows, max, decimals=2) {
    const chart = document.createElement("figure");
    const caption=document.createElement("figcaption"); caption.textContent=title; chart.append(caption);
    for(const [label,value] of rows){
      const row=document.createElement("div"); row.className="bar";
      const name=document.createElement("span"), band=document.createElement("i"), number=document.createElement("span");
      name.textContent=label; number.textContent=format(value,decimals); band.style.width=(100*value/max)+"%";
      band.setAttribute("aria-hidden","true"); row.append(name,band,number);chart.append(row);
    }
    return chart;
  }
  function contactMap(pairs){
    const ns="http://www.w3.org/2000/svg";
    const chart=document.createElement("figure"), label=document.createElement("figcaption");
    label.textContent="Các chấm đối xứng trên bản đồ i × j của 46 vị trí"; chart.append(label);
    const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 48 48");svg.setAttribute("aria-label",label.textContent);svg.setAttribute("role","img");
    for(let [a,b] of pairs) for(const [x,y] of [[a,b],[b,a]]){
      const dot=document.createElementNS(ns,"rect");
      for (const [k,v] of Object.entries({x:x-.40,y:47-y-.40,width:.8,height:.8,fill:"#28675c"})) dot.setAttribute(k,v);
      svg.append(dot);
    }
    chart.append(svg);return chart;
  }
  const lab = {
    DA06:{title:"Đặt ngưỡng lọc FASTQ",question:"Khi cho phép nhiều lỗi kỳ vọng hơn, những read nào sẽ được nhận thêm?",prediction:"Dự đoán số read được giữ trong 6 bản ghi. Mỗi read đạt khi tổng xác suất sai từng base không vượt ngưỡng.",fields:[field("Ngưỡng lỗi kỳ vọng/read",[.01,.10,.20,.25,1,2.1],.10)],run([arg]){
      const lim=Number(arg);
      const rows=Object.entries(input.quality).map(([name,q])=>[name,total(q.map(v=>10**(-v/10)))]);
      const accepted=rows.filter(([,n])=>n<=lim).map(([name])=>name);
      return {answer:accepted.length,unit:"read",view:bars("Số lỗi kỳ vọng của từng read",rows,2.1,4),method:"Dùng Q = ASCII − 33 và cộng 10^(−Q/10) qua cùng một read.",note:"Giữ "+accepted.length+"/6 read: "+accepted.join(", ")+". So sát biên: @B có kỳ vọng 0,2004, nên ngưỡng đúng 0,20 vẫn loại read này."};
    }},
    DA07:{title:"Kiểm chứng một bản lắp bằng đoạn đọc nối",question:"Một đoạn 4-mer bổ sung có phân biệt được hai ứng viên hợp lệ?",prediction:"Dự đoán số ứng viên còn phù hợp. Mỗi ứng viên đã dùng đủ đa tập bảy cạnh 3-mer.",fields:[field("Quan sát thêm",[["none","Chưa có"],"GATC","CATG","TGAT","ACGT"],"none")],run([obs]){
      const found=input.assemblies.map(s=>[s, +(obs==="none" || s.includes(obs))]);
      const kept=total(found.map(x=>x[1]));
      return {answer:kept,unit:"ứng viên",view:bars("Khớp quan sát (1 = khớp, 0 = bị loại)",found,1,0),method:"Giữ nguyên hai đường Euler. Tìm đoạn quan sát theo cùng chiều trên từng chuỗi.",note:["Cả hai ứng viên xung đột với quan sát này. Cần xem lại dữ liệu hoặc giả định dùng để dựng phổ.","Còn một ứng viên. Truy chuỗi 4-mer qua đúng điểm nối mà hai đường Euler đi theo thứ tự khác nhau.","Quan sát hiện tại phù hợp với cả hai cách đi, nên chưa phân giải được thứ tự các vòng."][kept]};
    }},
    DA08:{title:"Đếm giao và đếm base duy nhất",question:"Thêm một peak lặp hoặc di chuyển biên sẽ thay đổi ba loại số đếm ra sao?",prediction:"Dự đoán số base duy nhất nằm trong cả vùng đích và ít nhất một peak.",fields:[field("Vùng đích",["A","B","C"],"A"),field("Biến đổi",[["none","Dữ liệu ban đầu"],["double","Thêm bản sao P1"],["extend","Kéo P5 sang phải 1 bp"]],"none")],run([target,change]){
      const [,left,right]=input.targets.find(r=>r[0]===target);
      const peaks=input.peaks.map(r=>r.slice());
      if(change==="double") peaks.push(peaks[0].slice());
      if(change==="extend") peaks.find(r=>r[0]==="P5")[2]++;
      const overlaps=peaks.map(([,a,b])=>[Math.max(left,a),Math.min(right,b)]).filter(([a,b])=>a<b);
      const unique=new Set();for(const [a,b] of overlaps)for(let i=a;i<b;i++)unique.add(i);
      const summed=total(overlaps.map(([a,b])=>b-a));
      return {answer:unique.size,unit:"bp",view:bars("Số bp sau khi giao", [["Cộng từng cặp",summed],["Base duy nhất",unique.size],["Chiều dài vùng",right-left]],Math.max(1,summed,right-left)),method:"Dùng BED [start,end), liệt kê từng vị trí nguyên trong các giao và lấy hợp bằng tập hợp.",note:"Có "+overlaps.length+" cặp giao. Tỷ lệ phủ vùng "+target+" bằng "+unique.size+"/"+(right-left)+" = "+format(100*unique.size/(right-left))+"%. Phần đếm lặp bằng "+(summed-unique.size)+" bp."};
    }},
    DA09:{title:"Rút ngắn cửa sổ rbcL",question:"Có bao nhiêu cột tự chúng cung cấp một phiếu 2–2 trong cửa sổ đang chọn?",prediction:"Dự đoán số cột bỏ phiếu cho AB|CD. A, B là Arabidopsis và Brassica; C, D là lúa và ngô.",fields:[field("Cửa sổ (nt)",[["1,60","1–60"],["61,120","61–120"],["121,180","121–180"],["181,240","181–240"],["241,300","241–300"],["1,300","1–300"]],"1,60")],run([arg]){
      const [left,right]=arg.split(",").map(Number), L=right-left+1;
      const votes=[0,0,0];
      for(let i=left-1;i<right;i++){
        const [a,b,c,d]=input.rbcl.map(s=>s[i]);
        if(a===b && c===d && a!==c)votes[0]++;
        if(a===c && b===d && a!==b)votes[1]++;
        if(a===d && b===c && a!==b)votes[2]++;
      }
      const m=total(votes),p=100*(1-m/L)**L;
      return {answer:votes[0],unit:"cột",view:bars("Số cột 2–2 theo cách tách",["AB|CD","AC|BD","AD|BC"].map((s,i)=>[s,votes[i]]),Math.max(...votes,1),0),method:"Giữ nguyên thứ tự hàng và cho một phiếu khi hai base của mỗi cặp giống nhau, khác cặp kia.",note:"Có "+m+"/"+L+" cột 2–2. Khi rút "+L+" cột có hoàn lại, xác suất lý thuyết bỏ lỡ toàn bộ tín hiệu là (1−"+m+"/"+L+")^"+L+" = "+format(p,4)+"%. Notebook cho tần số quan sát qua 1.000 lần lấy mẫu."};
    }},
    DA10:{title:"Đổi mẫu số của kiểm định làm giàu",question:"Cùng danh sách sáu gene, thay quần thể nền sẽ đổi kỳ vọng bao nhiêu?",prediction:"Dự đoán số gene có nhãn kỳ vọng dưới giả thuyết rút ngẫu nhiên từ nền. Có thể nhập số thập phân.",fields:[field("Tập nền",[["20","20 gene đã đo"],["30","30 gene đầu danh mục"],["40","Cả 40 gene"]],"20")],run([arg]){
      const nTotal=Number(arg),group=input.genes.slice(0,nTotal);
      const K=total(group.map(r=>r[2])),n=total(group.map(r=>r[1])),k=total(group.map(r=>r[1]*r[2]));
      const expected=n*K/nTotal;
      return {answer:expected,tolerance:.01,unit:"gene kỳ vọng",view:bars("Hiệu ứng đổi tập nền",[["Kỳ vọng",expected],["Quan sát",k]],Math.max(k,expected)+1),method:"E[X] = n × K / N. N là số gene nền; K là số gene mang nhãn trong nền; n là số gene được chọn.",note:"Giữ "+k+" gene có nhãn trong "+n+" gene chọn. Với N="+nTotal+", K="+K+", mức làm giàu là "+format(k/expected,3)+" lần. Chỉ 20 gene đầu có cơ hội được đo trong thiết kế mô phỏng."};
    }},
    DA11:{title:"Tách tác động của độ phủ CpG",question:"Giữ tỷ lệ methyl hóa CpG3 của mẫu A ở 90% nhưng tăng độ phủ, tỷ lệ gộp thay đổi ra sao?",prediction:"Dự đoán tỷ lệ gộp của A theo phần trăm, làm tròn tới 0,1. Chỉ dùng CpG1, CpG2, CpG3 vì chúng được đo ở cả hai mẫu.",fields:[field("Độ phủ CpG3, mẫu A",[10,20,50,100],100)],run([arg]){
      const selected=input.cpg.filter(([g,s])=>g==="A" && s!=="CpG4").map(([g,s,m,u])=>s==="CpG3"?[Number(arg)*.9,Number(arg)*.1]:[m,u]);
      const site=100*total(selected.map(([m,u])=>m/(m+u)))/selected.length;
      const pooled=100*total(selected.map(r=>r[0]))/total(selected.map(([m,u])=>m+u));
      return {answer:pooled,tolerance:.056,unit:"%",view:bars("Hai cách tính tỷ lệ vùng (%)",[["Mỗi CpG một phiếu",site],["Mỗi read một phiếu",pooled]],100),method:"So sánh trung bình ba tỷ lệ với tổng m chia tổng (m+u) của ba CpG.",note:"Các tỷ lệ tại ba vị trí luôn là 90%, 10%, 90%. Tỷ lệ bình quân site bằng "+format(site)+"%, còn tỷ lệ gộp bằng "+format(pooled)+"%. Khi thay số read ở CpG3, chỉ trọng số của vị trí này trong phép gộp thay đổi."};
    }},
    DA12:{title:"Dò ngưỡng tiếp xúc trên cấu trúc 1CRN",question:"Còn bao nhiêu cặp Cα gần nhau nếu thay ngưỡng trong không gian hoặc trên chuỗi?",prediction:"Dự đoán số cặp duy nhất trước khi mở bảng. Chỉ đếm (i,j) một lần với i<j.",fields:[field("Khoảng cách tối đa (Å)",[6,8,10],8),field("Độ cách xa tối thiểu trên chuỗi",[5,10,20],5)],run([cut,sep]){
      const kept=[]; let eligible=0;
      for(let i=0;i<input.ca.length;i++) for(let j=i+1;j<input.ca.length;j++){
        const a=input.ca[i],b=input.ca[j]; if(b[0]-a[0]<Number(sep))continue;eligible++;
        if(Math.hypot(a[1]-b[1],a[2]-b[2],a[3]-b[3])<=Number(cut))kept.push([a[0],b[0]]);
      }
      return {answer:kept.length,unit:"cặp",view:contactMap(kept),method:"Tính khoảng cách Euclid từ 46 tọa độ Cα chuỗi A. Trên hình, hai điểm đối xứng đại diện cho cùng một cặp.",note:"Có "+kept.length+" cặp đạt trên "+eligible+" cặp đủ xa dọc chuỗi ("+format(100*kept.length/eligible)+"%). So cả tỷ lệ và số tuyệt đối khi đổi điều kiện, vì mẫu số cũng thay đổi."};
    }}
  };
  let current, result;
  function reveal(show){node("outcome").hidden=!show;node("reveal").setAttribute("aria-expanded",String(show));node("reveal").textContent=show?"Ẩn kết quả tính":"Xem kết quả tính";}
  node("reveal").addEventListener("click",()=>reveal(node("outcome").hidden));
  function calculate(){
    reveal(false);
    const args=[...node("controls").querySelectorAll("select")].map(el=>el.value);
    result=lab[current].run(args);
    node("explain").textContent=result.method;
    node("visual").replaceChildren(result.view);
    node("interpret").textContent=result.note;
    node("feedback").textContent="";
    node("guess").value="";
  }
  function route(){
    current=Object.hasOwn(lab,location.hash.slice(1))?location.hash.slice(1):"DA06";
    node("project").value=current;const item=lab[current];
    node("tag").textContent=current+"  /  Thử trên dữ liệu";
    node("title").textContent=item.title;document.title=current+" · "+item.title;
    node("question").textContent=item.question;node("prediction").textContent=item.prediction;
    node("report").href=current+"/BAO-CAO.md"; node("pack").href="../goi-do-an/"+current+".zip";node("back").href="../index.html#projects/"+current;
    const controls=item.fields.map(f=>{
      const label=document.createElement("label");label.textContent=f.label;
      const select=document.createElement("select");
      for(const [value,text] of f.options)select.add(new Option(text,value));
      select.value=f.initial;select.addEventListener("change",calculate);label.append(select);return label;
    });
    node("controls").replaceChildren(...controls);calculate();
  }
  for(const [id,p] of Object.entries(lab))node("project").add(new Option(id+" · "+p.title,id));
  node("project").addEventListener("change",()=>location.hash=node("project").value);
  node("check").addEventListener("click",()=>{
    const val=node("guess").valueAsNumber;
    if(!Number.isFinite(val)){node("feedback").textContent="Nhập một dự đoán bằng số trước khi đối chiếu.";return}
    reveal(true);
    const pass=Math.abs(val-result.answer)<=(result.tolerance??0);
    node("feedback").textContent=(pass?"Khớp dữ liệu. ":"Tính lại theo điều kiện đang chọn. ")+"Kết quả là "+format(result.answer)+" "+result.unit+".";
  });
  window.addEventListener("hashchange",route);route();
})();