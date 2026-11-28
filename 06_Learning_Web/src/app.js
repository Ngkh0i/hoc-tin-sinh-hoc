(function makeApp(){
"use strict";
const D=window.Data;
const main=document.getElementById("main");
const screenName={coverage:'Mục lục đối chiếu',drill:'Bài chuyển chương',terms:"Tra khái niệm",lecture:"Bài giảng chuyên sâu",projects:"Năm đồ án lớn",home:"Bàn học",exam:"Tự kiểm tra",course:"Lộ trình",map:"Ngân hàng bài tập",lab:"Phòng thực hành",study:"Sổ học tập",books:"Giáo trình",unit:"Chặng kỹ năng",cases:"Hồ sơ ứng dụng",bridges:"Bài bắc cầu"};
const LKEY="vn-biohub:workspace:2";
let state={notes:"",last:0,answers:{},evidence:{}};
try{const v=JSON.parse(localStorage.getItem(LKEY));if(v&&typeof v==="object")state={...state,...v};}catch{}
let memoryOnly=false;
function save(){try{localStorage.setItem(LKEY,JSON.stringify(state));memoryOnly=false;}catch{memoryOnly=true;}}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function download(n,s,t="text/plain;charset=utf-8"){const u=URL.createObjectURL(new Blob([s],{type:t}));const a=document.createElement("a");a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),2500);}
function answer(k,right){if(!Object.hasOwn(window.HubLab.questions,k))return;window.HubReview.record(k,right?"right":"wrong");state.answers[k]=Boolean(right);save();}
window.HubUI={esc,download,answer};
const ul=xs=>`<ul class="tight">${xs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const page=(t,sub,eye="")=>`<div class="pagehead">${eye?`<div class="eyebrow">${esc(eye)}</div>`:""}<h1>${esc(t)}</h1><p>${esc(sub)}</p></div>`;
const sec=(t,url,link)=>`<div class="section-title"><h2>${esc(t)}</h2>${url?`<a href="${esc(url)}">${esc(link)} →</a>`:""}</div>`;
function colabLink(path, label) {
 const route = path.split("/").map(encodeURIComponent).join("/");
 return `<a class="secondary" target="_blank" rel="noopener noreferrer" href="https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/${route}">${esc(label)}</a>`;
}
const link=(url,name,cl="secondary")=>`<a class="${cl}" href="${esc(url)}">${esc(name)}</a>`;
function inline(s){return esc(s).replace(/\[([^\]]+)\]\((#[a-z0-9/]+)\)/gi,'<a href="$2">$1</a>').replace(/\[([^\]]+)\]\((https?:\/\/[^ )]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1 ↗</a>').replace(/\[\^[A-Za-z0-9]+\]/g,"").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*([^*]+)\*/g,"<em>$1</em>");}
function md(raw){
 const lines=String(raw||"").replace(/\r/g,"").split("\n"),out=[];let i=0;
 while(i<lines.length){
 const l=lines[i++];if(!l.trim())continue;
 if(/^(~~~|```)/.test(l)){let buf=[];while(i<lines.length&&!/^(~~~|```)/.test(lines[i]))buf.push(lines[i++]);i++;out.push(`<pre>${esc(buf.join("\n"))}</pre>`);continue;}
 if(/^\|/.test(l)){let rows=[l];while(i<lines.length&&/^\|/.test(lines[i]))rows.push(lines[i++]);let values=rows.filter(r=>!/^\|[\s|:-]+\|?$/.test(r)).map(r=>r.replace(/^\||\|$/g,"").split("|").map(s=>inline(s.trim())));out.push(`<div class="scroll"><table>${values.map((r,j)=>`<tr>${r.map(c=>j?`<td>${c}</td>`:`<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>`);continue;}
 if(/^#{1,4} /.test(l)){out.push(`<h3>${inline(l.replace(/^#+ /,""))}</h3>`);continue;}
 if(/^\s*[-*] /.test(l)){let rows=[l];while(i<lines.length&&/^\s*[-*] /.test(lines[i]))rows.push(lines[i++]);out.push("<ul>"+rows.map(r=>"<li>"+inline(r.replace(/^\s*[-*] /,""))+"</li>").join("")+"</ul>");continue;}
 out.push(`<p>${inline(l)}</p>`);
 }return out.join("");
}
const workshops=new Map(D.workshops.map(work=>[work.id,work]));
const titles=new Map(D.program.map(course=>[course.id,course.title]));
const stages=[
 {name:"Nền tảng",range:"HP01–HP05",start:"HP01",goal:"Theo dấu một bản ghi từ câu hỏi sinh học đến một tệp có nguồn và phiên bản."},
 {name:"Trình tự và hệ gene",range:"HP06–HP12",start:"HP06",goal:"Từ cửa sổ k-mer đến căn chỉnh, cây, chất lượng đọc và tọa độ biến thể."},
 {name:"Omics và nghiên cứu",range:"HP13–HP18",start:"HP13",goal:"Đọc dữ liệu theo thiết kế lấy mẫu, đánh giá mô hình và tái lập một kết quả."}
];
function plate(){
 const strand=(seq)=>`<div class="strand" aria-label="${seq}">${Array.from(seq,b=>`<span class="nt-${b}">${b}</span>`).join("")}</div>`;
 return `<figure class="plate"><figcaption><b>HÌNH 01</b><span>DNA · RNA</span></figcaption><h3>Đọc theo chiều nào?</h3><div class="direction">Mạch khuôn DNA &nbsp; 3′ → 5′</div>${strand("TACCGT")}<div class="direction">RNA được tổng hợp &nbsp; 5′ → 3′</div>${strand("AUGGCA")}<div class="plate-foot"><span>Bắt cặp bổ sung</span><a href="#course/HP02">Xem HP02 →</a></div></figure>`;
}
function desk(){
 const previous=titles.has(state.lastCourse)?state.lastCourse:"HP01";
 const ready=c=>c.prereq.every(k=>state.evidence[k])&&(!c.prerequisiteOptions||c.prerequisiteOptions.some(g=>g.every(k=>state.evidence[k])));
 const nextOpen=D.program.find(c=>!state.evidence[c.id]&&ready(c));
 const last=state.evidence[previous]&&nextOpen?nextOpen.id:previous,current=titles.get(last);
 const done=D.program.filter(x=>state.evidence[x.id]).length;
 return `<section class="hero"><div class="hero-copy"><p class="eyebrow">Bioinformatics Learning Hub</p><h1>Bàn học <span class="keep">Tin sinh học</span></h1><p>Đi từ một bản ghi DNA đến một kết luận có thể kiểm tra. Mỗi học phần có một phép tính tay, một bài đổi dữ liệu và mã để chạy lại.</p><div class="row">${link("#course/"+last,(state.evidence[previous]&&nextOpen?"Học phần kế · ":state.lastCourse?"Học tiếp ":"Bắt đầu ")+last+" →","btn")}${link("#course","Xem lộ trình")}${link("#lecture/HP03","Đọc từ HP03")}</div></div>${plate()}</section>
 <div class="strip"><span><b>${D.program.length}</b> học phần</span><span><b>24</b> bài ứng dụng</span><span><a href="#projects">5 đồ án lớn</a></span><span><b>${done}/18</b> học phần đã ghi minh chứng</span></div>
 <section class="desk-tools"><a href="#drill/${last}/1"><b>Luyện theo bước</b><span>Đối chiếu dự đoán và dữ kiện của ${last} →</span></a><a href="#projects"><b>Xưởng đồ án</b><span>Từ câu hỏi đến báo cáo tái lập →</span></a><a href="#coverage"><b>Tra theo mục lục sách</b><span>Tìm chương và điểm đọc ở từng giáo trình →</span></a></section>
 ${sec("Ba chặng của lộ trình","#course","Xem các học phần")}<div class="cards">${stages.map(s=>`<a class="card" href="#course/${s.start}"><b class="tag">${s.range}</b><h3>${esc(s.name)}</h3><p>${esc(s.goal)}</p><span class="more">Vào ${s.start} →</span></a>`).join("")}</div>
 ${sec("Hôm nay học gì?","#study","Mở sổ câu sai")}<div class="grid2"><section class="panel"><span class="tag">${last} · ${workshops.get(last).minutes} phút gợi ý</span><h3>${esc(current)}</h3><p>${esc(workshops.get(last).question)}</p>${link("#course/"+last,"Vào bài học","btn")}</section><section class="panel"><span class="tag">Dữ liệu thực · GSE52778</span><h3>Khi số đếm giảm mà CPM tăng</h3><p>Ghép mẫu theo dòng tế bào. Tìm một gene đảo chiều sau khi tính lại theo độ sâu thư viện.</p>${link("#cases/airway","Xem dữ liệu và mã")}</section></div>
 ${sec("Tự kiểm tra theo chặng")}<div class="row">${D.exams.map((e,i)=>link("#exam/"+(i+1),e.title)).join("")}</div>`;
}
function prerequisites(c){
 const jump=id=>link("#course/"+id,id+" · "+titles.get(id),"pill");
 return `<section class="note"><b>Trước khi bắt đầu</b><div class="row">${c.prereq.length?c.prereq.map(jump).join(""):"Có thể vào bài ngay. Chuẩn bị một tờ giấy để ghi dự đoán trước khi xem mã."}</div>${c.prerequisiteOptions?.length?`<p>Hoàn thành thêm một nhánh</p>${c.prerequisiteOptions.map(track=>track.map(jump).join(" + ")).join(" hoặc ")}`:""}</section>`;
}
function transferForm(id){
 const q=D.transferChecks[id];
 return `<form data-transfer="${id}" style="margin:.9rem 0"><label for="estimate"><b>${esc(q.prompt)}</b></label><div class="row" style="margin-top:.4rem"><input type="text" id="estimate" autocomplete="off" spellcheck="false" required ${typeof q.answer==="number"?'inputmode="decimal"':""}><button class="btn">Kiểm tra kết quả</button></div><span class="feedback" role="status"></span></form>`;
}
function practiceQuiz(q,key){
 return `<form data-quiz="${esc(key)}"><fieldset class="quizbox"><legend>${esc(q.prompt)}</legend><div class="answer-choices">${q.options.map((value,i)=>`<label><input type="radio" value="${i}" name="choice" required> ${esc(value)}</label>`).join("")}</div></fieldset><button class="btn">Kiểm tra lựa chọn</button><span class="feedback" role="status"></span></form>`;
}
function modelFigure(){
 return `<figure class="plate" style="max-width:100%;margin:1rem 0"><figcaption><b>MÔ HÌNH HP02</b><span>21 bp · mạch thuận</span></figcaption><h3>Theo một codon qua mối nối</h3><div class="row" role="group" aria-label="Chọn dạng phân tử">${["DNA của gene","mRNA trưởng thành","CDS chia bộ ba"].map((v,i)=>`<button type="button" data-layer="${i}" aria-pressed="${i===0}">${v}</button>`).join("")}</div><div id="model-layer" aria-live="polite" style="margin-top:.85rem"></div></figure>`;
}
function updateModel(step){
 const layers=[
 {bits:[["CC","utr"],["ATGG","cds"],["GTAAG","intron"],["CTTACTAA","cds"],["GG","utr"]],note:"Mạch mã hóa 5′→3′. Từ trái qua phải là UTR, CDS, intron, CDS, UTR. Viền đứt đánh dấu intron g.7–11."},
 {bits:[["CC","utr"],["AUGG","cds"],["CUUACUAA","cds"],["GG","utr"]],note:"Sau cắt nối, mRNA dài 16 nt. Hai exon tiếp giáp nhau. Hai đoạn CC và GG ở hai đầu vẫn thuộc bản phiên mã."},
 {bits:[["AUG","cds"],["GCU","cds"],["UAC","cds"],["UAA","cds"]],note:"Met · Ala · Tyr · dừng. Codon GCU có G ở cuối exon thứ nhất và CU ở đầu exon thứ hai."}
 ];
 const selected=layers[step];document.getElementById("model-layer").innerHTML=`<div class="segrow">${selected.bits.map(([s,kind])=>`<span class="segment ${kind}">${s}</span>`).join("")}</div><p class="legend">${selected.note}</p>`;
 document.querySelectorAll("[data-layer]").forEach(btn=>{const on=Number(btn.dataset.layer)===step;btn.setAttribute("aria-pressed",String(on));btn.className=on?"btn":"secondary";});
}
function coverageFigure(){
 return `<figure class="plate" style="max-width:100%;margin:1rem 0"><figcaption><b>QC → CĂN CHỈNH</b><span>Truy vấn DNA giả lập</span></figcaption><h3>Độ phủ tăng dù đoạn khớp giữ nguyên?</h3><p>Trong ví dụ này, 16 base đầu tạo một đoạn căn chỉnh không gap, 15 vị trí khớp. Bốn base cuối có chất lượng thấp và nằm ngoài đoạn căn chỉnh. Dự đoán hai tỷ lệ trước khi thử cắt đuôi.</p><div class="row"><button type="button" data-trim="0">Giữ 20 base</button><button type="button" data-trim="4">Bỏ 4 base cuối</button></div><div id="coverage-readout" aria-live="polite"></div></figure>`;
}
function setTrim(count){
 const length=20-count, identity=100*15/16, coverage=100*16/length;
 const positions=Array.from({length:20},(_,i)=>`<i class="${i>=length?"removed":i<16?"aligned":"outside"}"></i>`).join("");
 document.getElementById("coverage-readout").innerHTML=`<div class="coverage-bar" aria-hidden="true">${positions}</div><p><b>Query coverage</b> = 16/${length} = ${coverage}%　<b>Identity</b> = 15/16 = ${identity.toLocaleString("vi-VN")}%.</p><p class="legend">${count?"Độ phủ lên 100% vì mẫu số giảm. Không có thêm vị trí khớp.":"Thanh đậm là 16 vị trí được căn chỉnh; bốn vị trí nhạt là đuôi chưa căn chỉnh."} Khi so kết quả tìm kiếm, ghi chiều dài truy vấn, cơ sở dữ liệu, ngày và hệ điểm. E-value của lần chạy mới cần đọc từ báo cáo mới.</p>`;
 document.querySelectorAll("[data-trim]").forEach(b=>{const on=Number(b.dataset.trim)===count;b.setAttribute("aria-pressed",String(on));b.className=on?"btn":"secondary";});
}
function rcForm(){
 return `<div class="section-rule"><h3>Thử trên một mạch khuôn mới</h3><p>Mạch khuôn được viết sẵn theo chiều 3′–TAC GGT ACT–5′. Viết chuỗi RNA theo chiều 5′→3′, gồm cả codon dừng.</p><form id="strand-transfer"><label for="transfer-input">mRNA, nhập chữ A/U/G/C</label> <input id="transfer-input" autocomplete="off" spellcheck="false" required> <button class="btn">Chấm chuỗi</button><span class="feedback" role="status"></span></form></div>`;
}
function coursePage(id){
 const c=D.program.find(row=>row.id===id);
 if(!c)return courseIndex();
 const w=workshops.get(id),e=w.example,idx=D.program.indexOf(c),later=D.program.filter(row=>row.prereq.includes(id)||row.prerequisiteOptions?.flat().includes(id));
 const exerciseLinks=c.exercises.map(k=>{const group=D.modules.find(g=>g.exercises.some(x=>x.id===k));return link("#map/"+group.id,k,"pill");}).join("");
 const notebooks=id==="HP02"?"HP02-mach-va-khung-doc.ipynb":id+"-thuc-hanh.ipynb";
 return page(c.title,w.question,id+" · "+c.english+" · "+w.minutes+" phút gợi ý")+
 `<div class="row">${link("#course","← Lộ trình")}${link("#lecture/"+id,"Đọc bài giảng chuyên sâu","btn")}${link("#study/"+id,"Sổ minh chứng")}</div>${prerequisites(c)}
 <section class="section-rule"><p class="eyebrow">Hiểu trước khi tính</p><h2>${esc(e.title)}</h2>${w.concept.split(/\n+/).filter(Boolean).map(s=>`<p>${inline(s)}</p>`).join("")}${id==="HP02"?modelFigure():id==="HP08"?coverageFigure():""}
 <div class="scroll"><table><thead><tr>${e.columns.map(x=>`<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${e.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
 <details><summary>Xem từng bước giải và cách diễn giải</summary><ol>${e.steps.map(s=>`<li>${inline(s)}</li>`).join("")}</ol></details></section>
 ${id==="HP01"||id==="HP02"?`<details class="sheet"><summary><strong>Đọc bài giảng chi tiết ${id}</strong></summary><div>${md((id==="HP01"?D.intro:D.hp02).replace(/\[HP03 và toàn bộ lộ trình\]\(MASTER_CURRICULUM\.md\)/g,'[HP03 và toàn bộ lộ trình](#course/HP03)').replace(/\[Notebook thực hành\]\(\.\.\/04_Practical_Labs\/HP02-mach-va-khung-doc\.ipynb\)/g,'Tải notebook ở mục Thực hành có mã của bài.').replace(/^# [^\n]+\n/,""))}</div></details>`:""}
 <section class="panel"><p class="eyebrow">Đổi dữ liệu</p><h2>Tự giải một trường hợp mới</h2><p>${inline(w.practice.prompt)}</p>${transferForm(id)}<details><summary>Gợi ý khi mắc kẹt</summary><p>${inline(w.practice.hint)}</p></details><details><summary>Đối chiếu lời giải</summary><p>${inline(w.practice.answer)}</p></details></section>
 <section class="panel"><h2>Kiểm tra cách hiểu</h2>${practiceQuiz(w.quiz,"studio-"+id)}${id==="HP02"?rcForm():""}</section>
 <section class="panel"><p class="eyebrow">Thực hành có mã</p><h2>Chạy và kiểm lại kết quả</h2><p>Ghi dự đoán trước khi chạy. Đổi một đầu vào, giữ lại ô kiểm tra của ví dụ gốc và thêm một phép kiểm cho kết quả mới.</p><details class="lesson-code"><summary>Xem mã Python của ví dụ</summary><pre><code>${esc(w.code)}</code></pre></details><div class="row"><button class="btn" data-notebook="${id}">Tải notebook ${id} ↓</button><button data-python="${id}">Tải mã .py</button>${colabLink("04_Practical_Labs/"+notebooks,"Chạy "+id+" trên Colab ↗")}${id==="HP10"?`<button data-r-script>Tải bài R ↓</button>`:""}</div><p class="legend">Trên Colab, chọn Runtime → Run all để chạy từ đầu. Tệp <code>${notebooks}</code> cũng mở được bằng Jupyter trên máy.</p></section>
 <section class="panel"><h2>Điều kiện đi tiếp</h2><p><b>Sản phẩm cần nộp.</b> ${esc(c.task)}</p><div class="note"><b>Tự đối chiếu</b><p>${esc(c.gate)}</p></div><p><b>Nếu còn vướng.</b> ${esc(c.repair)}</p><p>${esc(w.next)}</p><div class="row">${link("#study/"+id,"Ghi minh chứng","btn")}${id==="HP01"?link("#lab/0","Mở lab FASTA"):id==="HP13"||id==="HP18"||id==="HP15"||id==="HP16"?link((id==="HP15"||id==="HP16")?"#cases/protein":id==="HP13"?"#cases/airway":"#cases","Mở dữ liệu thật"):""}</div></section>
 <details class="sheet"><summary>Bài luyện, nguồn đọc và học phần dùng kết quả này</summary><div><p><b>Bài luyện</b></p><div class="row">${exerciseLinks}${c.units.map(k=>link("#unit/"+k,k,"pill")).join("")}</div><p><b>Nguồn học</b></p><p>${inline(w.reading)}</p><div class="row">${c.sources.map(k=>link("#books/"+k,k,"pill")).join("")}</div><p><b>Học phần dùng kết quả</b></p><div class="row">${later.length?later.map(x=>link("#course/"+x.id,x.id,"pill")).join(""):"Dùng bộ hồ sơ để tái lập dự án tổng hợp."}</div></div></details>
 <div class="next"><div class="row">${link("#course","← Lộ trình")}${idx<17?link("#course/"+D.program[idx+1].id,"Tiếp theo · "+D.program[idx+1].id+" →"):link("#study/HP18","Hoàn tất hồ sơ")}</div></div>`;
}
function courseIndex(){
 return page("Lộ trình 18 học phần","Đi theo thứ tự gợi ý hoặc mở một học phần để xem kiến thức đầu vào, bài chuyển giao và tiêu chí đạt.","Chương trình Tin sinh học")+`<div class="tabs">${link("#coverage","Mục lục đối chiếu")}${link("#terms","Tra khái niệm")}${link("#projects","Năm đồ án lớn")}${link("#map","24 bài ứng dụng")}${link("#unit","14 chặng kỹ năng")}${link("#bridges","6 bài bắc cầu")}</div><details class="sheet"><summary>Chọn đường đi đến đồ án cuối khóa</summary><div><p><b>Điểm gặp nhau.</b> Cả hai nhánh cần HP10 để nhận ra đơn vị lặp và HP17 để một người khác chạy lại kết quả.</p><p><b>Nhánh RNA-seq.</b> Đi qua HP07–HP08 rồi HP10–HP11. Sau HP13, mang bảng đếm cùng metadata bốn cặp mẫu sang HP17 và HP18. Đầu ra gồm bảng kết quả theo contrast, đồ thị và một giới hạn do thiết kế lấy mẫu.</p><p><b>Nhánh protein.</b> Từ HP05 và HP08 đi đến HP09 và HP15. Kết hợp với thống kê HP10 để làm HP16. Bàn giao phép chia theo họ, dự đoán từng trường hợp và hai lỗi giải thích được ở HP18.</p><div class="row">${link("#course/HP13","HP13 · RNA-seq")}${link("#course/HP16","HP16 · Mô hình protein")}${link("#course/HP18","Rubric HP18")}</div></div></details>`+
 stages.map((s,i)=>`<section>${sec(s.name,"#exam/"+(i+1),"Tự kiểm tra chặng")}<p class="muted">${s.goal}</p>${D.program.slice([0,5,12][i],[5,12,18][i]).map(c=>`<a class="course-row" href="#course/${c.id}"><span class="tag">${c.id}</span><strong>${esc(c.title)}</strong><small>${state.evidence[c.id]?"Đã có minh chứng":workshops.get(c.id).minutes+" phút"} →</small></a>`).join("")}</section>`).join("");
}
 function fileMarkdown(source,files,set){
  return md(source||"").replace(/\[([^\]\n]+)\]\(([\w. /-]+\.(?:md|py|R|csv|tsv|json))\)/gi,(full,label,path)=>{
    if(!Object.hasOwn(files,path))return label;
    return `<button class="pill" data-file="${esc(set+"|"+path)}">${label} ↓</button>`;
  });
 }
 function casePage(id){
  const back=`<div class="row">${link("#cases","← Hồ sơ dữ liệu")}${link("#course/HP18","Yêu cầu đồ án HP18")}</div>`;
  if(id==="airway"){
    const figure=D.airwayNotebook.cells.flatMap(c=>c.outputs||[]).find(o=>o.data?.["image/png"])?.data["image/png"];
    return page("Tín hiệu RNA trong bốn cặp mẫu","Số đếm thô của một gene có thể giảm ở cả bốn dòng tế bào, nhưng kết luận theo CPM đổi chiều ở hai dòng. Hãy lần theo một cặp trước khi xem cả bảng.","GSE52778 · HP13 / HP17 / HP18")+back+
    `<section class="panel"><h2>So hai cách đọc cùng dữ liệu</h2>${figure?`<figure class="research-figure"><img alt="Gene ENSG00000000460. Số đếm giảm trong cả bốn cặp; sau chuẩn hóa CPM hai cặp tăng và hai cặp giảm." src="data:image/png;base64,${figure}"><figcaption>Hai điểm nối bởi một đường thuộc cùng một dòng tế bào. Chọn từng cặp trong notebook để kiểm con số trên trục.</figcaption></figure>`:""}
    <div class="row"><button class="btn" data-airway-notebook>Tải notebook bốn cặp mẫu ↓</button>${colabLink("07_Research_Projects/airway/airway-4-cap-mau.ipynb","Chạy bài bốn cặp mẫu trên Colab ↗")}</div><p class="legend">Notebook nhúng bảng đếm, metadata và bảng đối chiếu. Dùng File → Upload notebook trong Colab hoặc mở bằng Jupyter có matplotlib.</p></section>
    <section class="panel"><h2>Đọc kết quả và giới hạn</h2>${fileMarkdown(D.caseFiles["Ket-qua-ghep-cap.md"]?.replace(/^# [^\n]+\n/,""),D.caseFiles,"case")}</section>
    <details class="sheet"><summary>Phiếu tự làm và cách tái lập bằng Python</summary><div>${fileMarkdown(D.caseFiles["README.md"],D.caseFiles,"case")}</div></details>
    <details class="sheet"><summary>Phân tích khác biệt với R và DESeq2</summary><div>${fileMarkdown(D.caseFiles["RNAseq-DESeq2.md"],D.caseFiles,"case")}</div></details>
    <section class="panel"><h2>Tệp dữ liệu, mã và nguồn</h2>${listingFiles(D.caseFiles,"case")}</section>`;
  }
  if(id==="protein"){
    return page("Từ cấu trúc thực nghiệm đến dự đoán bề mặt","Đọc một bảng residue có nguồn, theo dấu protein và họ trong hai tập, rồi tính lại hai trường hợp phân loại sai.","Protein thực vật · HP15 / HP16 / HP18")+back+
    `<section class="panel">${fileMarkdown(D.proteinFiles["README.md"]?.replace(/^# [^\n]+\n/,""),D.proteinFiles,"protein")}</section><section class="panel"><h2>Tệp thực hành</h2>${listingFiles(D.proteinFiles,"protein")}</section>`;
  }
  return page("Hồ sơ dữ liệu thật","Chọn một hồ sơ, ghi dự đoán, chạy phép kiểm và giữ lại bảng hoặc hình làm minh chứng.")+
  `<div class="cards"><section class="card"><span class="tag">NC_000932.1 · HP01</span><h3>Lục lạp Arabidopsis</h3><p>Kiểm accession và tính GC% trên đúng phân tử.</p>${link("#lab/1","Tính GC bằng tay")}${link("https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1","Bản ghi NCBI ↗")}</section>
  <section class="card"><span class="tag">GSE52778 · HP13</span><h3>Bốn cặp mẫu airway</h3><p>Từ sáu gene trên tám thư viện đến bảng chênh lệch ghép cặp và biểu đồ.</p>${link("#cases/airway","Vào hồ sơ RNA-seq")}</section>
  <section class="card"><span class="tag">PDB · HP15–HP16</span><h3>Bề mặt protein thực vật</h3><p>Theo nguyên tử và residue trong các cấu trúc thực nghiệm. Đánh giá dự đoán trên họ giữ riêng.</p>${link("#cases/protein","Vào hồ sơ protein")}</section></div>`;
 }
function reviewTarget(key){
 const drill=/^drill-(HP\d{2})-([123])$/.exec(key);
 if(drill && D.drills[drill[1]])return {label:drill[1]+" · "+D.drills[drill[1]].steps[Number(drill[2])-1].title,url:"#drill/"+drill[1]+"/"+drill[2]};
 const old=window.HubLab.questions[key];if(old)return {label:old.label,url:"#lab/"+old.lab};
 if(key==="strand-hp02")return {label:"Chiều mạch khuôn · HP02",url:"#course/HP02"};
 if(key.startsWith("transfer-")&&titles.has(key.slice(9)))return {label:"Bài đổi dữ liệu · "+key.slice(9),url:"#course/"+key.slice(9)};
 if(key.startsWith("studio-")&&titles.has(key.slice(7))){const id=key.slice(7);return {label:id+" · "+titles.get(id),url:"#course/"+id};}
 for(const [i,e] of D.exams.entries()){const q=e.questions.find(x=>x.key===key);if(q)return {label:q.id+" · "+q.prompt,url:"#exam/"+(i+1)};}
 return {label:key,url:"#course"};
}
function examPage(arg){
 const slot=Number(arg);const idx=[1,2,3].includes(slot)?slot:1;
 const e=D.exams[idx-1];
 return page(e.title,e.instruction,"Tự kiểm tra · chặng "+idx+"/3")+`<div class="tabs">${D.exams.map((v,i)=>link("#exam/"+(i+1),v.title,i+1===idx?"pill active":"pill")).join("")}</div><form id="exam-form" data-exam="${idx}">${e.questions.map((q,j)=>`<section class="panel"><fieldset class="quizbox"><legend>${j+1}. ${esc(q.prompt)}</legend><div class="answer-choices">${q.options.map((s,k)=>`<label><input type="radio" name="${q.key}" value="${k}" required>${esc(s)}</label>`).join("")}</div><p class="exam-result" data-result="${q.key}"></p></fieldset></section>`).join("")}<button class="btn">Chấm đề</button> <span role="status" id="exam-score"></span></form>`;
}
function attachStudio(){
 const airwayDownload=main.querySelector("[data-airway-notebook]");if(airwayDownload)airwayDownload.onclick=()=>download("airway-4-cap-mau.ipynb",JSON.stringify(D.airwayNotebook,null,1),"application/x-ipynb+json");
 const form=main.querySelector("[data-quiz]");
 if(form)form.onsubmit=event=>{event.preventDefault();const key=form.dataset.quiz,q=workshops.get(key.slice(7)).quiz,index=Number(new FormData(form).get("choice")),ok=index===q.correct;window.HubReview.record(key,ok?"right":"wrong");const output=form.querySelector(".feedback");output.textContent=q.feedback[index];output.className=ok?"feedback":"feedback bad";};
 const numberForm=main.querySelector("[data-transfer]");
 if(numberForm)numberForm.onsubmit=ev=>{ev.preventDefault();const id=numberForm.dataset.transfer,q=D.transferChecks[id];
 const entered=numberForm.querySelector("input").value.trim(),raw=entered.replace("−","-").replace(",",".");
 if(!entered){numberForm.querySelector("input").focus();return;}
 const ok=typeof q.answer==="number"?/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Math.abs(Number(raw)-q.answer)<=q.tolerance:entered.replace(/\s/g,"").toUpperCase()===q.answer;
 window.HubReview.record("transfer-"+id,ok?"right":"wrong");const box=numberForm.querySelector(".feedback");box.textContent=(ok?"Đúng. ":"Chưa khớp. ")+q.reason;box.className=ok?"feedback":"feedback bad";};
 const layerButtons=main.querySelectorAll("[data-layer]");if(layerButtons.length){updateModel(0);layerButtons.forEach(b=>b.onclick=()=>updateModel(Number(b.dataset.layer)));}
 const trim=main.querySelectorAll("[data-trim]");if(trim.length){setTrim(0);trim.forEach(b=>b.onclick=()=>setTrim(Number(b.dataset.trim)));}
 const transfer=document.getElementById("strand-transfer");
 if(transfer)transfer.onsubmit=ev=>{ev.preventDefault();const value=document.getElementById("transfer-input").value.toUpperCase().replace(/\s/g,"");const ok=value==="AUGCCAUGA";window.HubReview.record("strand-hp02",ok?"right":"wrong");const out=transfer.querySelector(".feedback");out.textContent=ok?"Đúng. AUG | CCA | UGA cho Met–Pro rồi dừng.":value.includes("T")?"RNA dùng U tại vị trí tương ứng với T trên mạch mã hóa.":"Đặt 5′ RNA ngay bên dưới đầu 3′ của mạch khuôn. Ghép T với A, A với U, C với G và G với C.";out.className=ok?"feedback":"feedback bad";};
 main.querySelectorAll("[data-notebook]").forEach(b=>{
 const n=D.notebooks[b.dataset.notebook], a=document.createElement("a");
 a.href="../04_Practical_Labs/"+encodeURIComponent(n.name);a.className=b.className;
 if(location.protocol==="file:"){a.textContent="Mở tệp notebook "+b.dataset.notebook;a.target="_blank";a.rel="noopener";}
 else {a.download=n.name;a.textContent=b.textContent;}
 a.dataset.notebookFile=b.dataset.notebook;b.replaceWith(a);
});
 main.querySelectorAll("[data-python]").forEach(b=>b.onclick=()=>{const id=b.dataset.python;download(({HP03:"dem_kmer.py",HP04:"filter.py"})[id]||id+"-vi-du.py",workshops.get(id).code+"\n","text/x-python;charset=utf-8");});
 main.querySelectorAll("[data-r-script]").forEach(b=>b.onclick=()=>download("HP10-thong-ke.R",D.rLab));
 const exam=document.getElementById("exam-form");
 if(exam)exam.onsubmit=ev=>{ev.preventDefault();const e=D.exams[Number(exam.dataset.exam)-1],answers=new FormData(exam);let correct=0;e.questions.forEach(q=>{const index=Number(answers.get(q.key));const ok=index===q.correct;if(ok)correct++;window.HubReview.record(q.key,ok?"right":"wrong");const cell=exam.querySelector('[data-result="'+q.key+'"]');cell.className=ok?"feedback":"feedback bad";cell.innerHTML=esc((ok?"Đúng. ":"Cần xem lại. ")+q.reason)+" "+link("#course/"+q.id,"Ôn "+q.id,"pill");});document.getElementById("exam-score").textContent=`${correct}/${e.questions.length} câu đúng. ${correct===e.questions.length?"Hãy thử lại trên dữ liệu mới của học phần.":"Các câu sai đã vào sổ ôn."}`;};
}
function sourcePopup(){ return ''; }
function richInline(raw,ctx){
 const pattern=/`([^`\n]+)`|\[([^\[\]\n]+)\]\((book:([A-Z0-9]+):(\d+)|#[a-zA-Z0-9/-]+|https?:\/\/[^ )]+|[^ ()\n]+\.(?:md|py|tsv|ipynb))\)|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
 let out="",end=0;
 for(const m of raw.matchAll(pattern)){
  out+=esc(raw.slice(end,m.index));end=m.index+m[0].length;
  if(m[1]!==undefined){out+=`<code>${esc(m[1])}</code>`;continue;}
  if(m[2]){
   const label=esc(m[2]),url=m[3],code=m[4],num=m[5];
   if(code&&D.shelf[code]){
    out+=`<span class="source-citation"><a href="${esc(D.shelf[code])}" target="_blank" rel="noopener">${label} ↗</a> ${sourcePopup(code,num)}</span>`;
   }else if(url.startsWith("#")){out+=link(url,m[2],"");}
   else if(/^https?:/.test(url)){out+=`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;}
   else if(ctx?.folder){out+=`<a href="../07_Research_Projects/${encodeURIComponent(ctx.folder)}/${esc(url)}">${label}</a>`;}
   else if(url.includes("MASTER_CURRICULUM")){out+=link("#course",m[2],"");}
   else if(url.endsWith(".ipynb")&&ctx?.id){out+=`<button type="button" data-notebook="${ctx.id}">${label} ↓</button>`;}
   else{out+=label;}
   continue;
  }
  out+=m[6]?`<strong>${esc(m[6])}</strong>`:`<em>${esc(m[7])}</em>`;
 }
 return out+esc(raw.slice(end));
}
function richBody(raw,ctx){
 const lines=raw.replace(/\r/g,"").split("\n");let i=0;const out=[];
 const format=s=>richInline(s,ctx);
 while(i<lines.length){
  const line=lines[i++].trimEnd();
  if(!line.trim())continue;
  if(/^(```|~~~)/.test(line)){
   const marker=line.slice(0,3),lang=line.slice(3).trim(),code=[];
   while(i<lines.length&&!lines[i].startsWith(marker))code.push(lines[i++]);
   i++;
   out.push(`<div class="code-block">${lang?`<span class="tag">${esc(lang)}</span>`:""}<pre><code>${esc(code.join("\n"))}</code></pre></div>`);
  }else if(line.startsWith("|")){
   const rows=[line];while(i<lines.length&&lines[i].startsWith("|"))rows.push(lines[i++]);
   const values=rows.filter(row=>!/^\|[|:\s-]+\|?$/.test(row)).map(row=>row.replace(/^\||\|$/g,"").split(/(?<!\\)\|/).map(val=>format(val.trim().replace(/\\\|/g,"|"))));
   out.push(`<div class="scroll"><table>${values.map((row,j)=>`<tr>${row.map(value=>j?`<td>${value}</td>`:`<th scope="col">${value}</th>`).join("")}</tr>`).join("")}</table></div>`);
  }else if(/^#{1,5} /.test(line)){out.push(`<h3>${format(line.replace(/^#+ /,""))}</h3>`);}
  else if(/^!\[/.test(line)&&ctx?.folder){
   const im=/^!\[([^\]]*)\]\(([\w.-]+\.png)\)/i.exec(line);
   if(im&&ctx.files.includes(im[2])){
    const uri="../07_Research_Projects/"+encodeURIComponent(ctx.folder)+"/"+encodeURIComponent(im[2]);
    out.push(`<figure class="study-image"><a href="${uri}" target="_blank" rel="noopener"><img src="${uri}" alt="${esc(im[1])}" loading="lazy"></a><figcaption>${esc(im[1])}</figcaption></figure>`);
   }
  }
  else if(/^\d+\.\s|^[-*]\s/.test(line)){
   const numbered=/^\d+\.\s/.test(line),re=numbered?/^\d+\.\s/:/^[-*]\s/;
   const items=[line];while(i<lines.length&&re.test(lines[i]))items.push(lines[i++]);
   const tag=numbered?"ol":"ul";out.push(`<${tag}>${items.map(s=>`<li>${format(s.replace(re,""))}</li>`).join("")}</${tag}>`);
  }else if(line.startsWith("> ")){out.push(`<blockquote>${format(line.slice(2))}</blockquote>`);}
  else{out.push(`<p>${format(line)}</p>`);}
 }return out.join("");
}
function splitChapter(raw){
 const parts=[{title:"",body:[]}];let fence="";
 for(const ln of raw.replace(/\r/g,"").split("\n")){
  const marker=/^(```|~~~)/.exec(ln);
  if(marker){if(!fence)fence=marker[1];else if(marker[1]===fence)fence="";}
  if(!fence&&ln.startsWith("## ")){parts.push({title:ln.slice(3).trim(),body:[]});continue;}
  if(!fence&&ln.startsWith("# "))continue;
  parts.at(-1).body.push(ln);
 }
 return parts.map(x=>({title:x.title,body:x.body.join("\n")}));
}
function bookFigure(id){
 const f=D.illustrations[id];
 return `<aside class="panel"><h3>Đọc đối chiếu trong giáo trình</h3><p><b>${esc(f.source)}.</b> ${esc(f.prompt)}</p><a href="${esc(f.sourceUrl)}" target="_blank" rel="noopener">Trang tác giả hoặc nhà xuất bản ↗</a></aside>`;
}
function conceptCard(id){
 const a=D.illustrations[id];if(!a.card)return "";
 return `<section class="panel"><h2>Đọc hình và thử dự đoán</h2><figure class="study-image"><a href="${esc(a.cardImage)}" target="_blank" rel="noopener"><img src="${esc(a.cardImage)}" alt="${esc(a.card.caption)}" loading="lazy"></a><figcaption>${esc(a.card.caption)}</figcaption></figure><p><b>Tự kiểm tra.</b> ${esc(a.card.question)}</p><details><summary>Đối chiếu cách đọc hình</summary><p>${esc(a.card.answer)}</p></details></section>`;
}
function lecturePage(arg){
 const id=titles.has(arg)?arg:"HP03";
 const parts=splitChapter(D.lectures[id]),ctx={id};
 const project=D.majorProjects.filter(p=>p.units.includes(id));
 const f=D.illustrations[id],bookTag="(book:"+f.book+":"+f.page+")";
 let figPos=parts.findIndex(s=>s.body.includes(bookTag));if(figPos<=0)figPos=1;
 const next=D.program[D.program.findIndex(c=>c.id===id)+1];
 const toc=parts.slice(1).map((part,i)=>`<button type="button" data-section="reading-${i+1}">${esc(part.title)}</button>`).join("");
 return page(titles.get(id),workshops.get(id).question,id+" · Bài giảng chuyên sâu")+
 `<div class="row">${link("#course/"+id,"Phiếu luyện và chấm bài")}<button class="btn" data-notebook="${id}">Tải notebook ${id} ↓</button>${colabLink("04_Practical_Labs/"+D.notebooks[id].name,"Chạy "+id+" trên Colab ↗")}${link("#study/"+id,"Ghi minh chứng")}</div>
 <div class="lecture-entry"><div><strong>Điểm dừng của buổi học</strong><p>${esc(D.drills[id]?.handoff||workshops.get(id).next)}</p></div>${link("#drill/"+id+"/1","Mở bài chuyển chương →")}</div>
 <div class="reader-grid"><aside class="reader-rail"><h2>Trong bài giảng</h2><nav aria-label="Mục lục học phần">${toc}<button data-section="chapter-checkpoint">Tự kiểm cuối bài</button></nav></aside><div class="reader-body"><div class="reading-intro">${richBody(parts[0].body,ctx)}</div>
 <details class="sheet"><summary>Tra từ khóa ngay trong bài</summary><div class="toc" id="terms-list"></div><div>${link("#terms","Tra thuật ngữ của toàn khóa")}</div></details>
 ${parts.slice(1).map((part,i)=>{const n=i+1,html=richBody(part.body,ctx),figure=figPos===n?bookFigure(id):"";
 return /^(Lời giải|Đáp án|Gợi ý giải)/i.test(part.title)?`<details class="sheet" id="reading-${n}"><summary>${esc(part.title)} · mở sau khi tự làm</summary><div>${html}</div></details>`:`<section id="reading-${n}" class="reading-section"><h2>${esc(part.title)}</h2>${html}${figure}</section>`;}).join("")}
 ${conceptCard(id)}${additionalFigure(id)}${lessonSources(id)}<div id="chapter-checkpoint">${chapterDoor(id)}</div><div class="panel"><h2>Dùng kết quả ở đồ án lớn</h2><div class="row">${project.map(p=>link("#projects/"+p.id,p.id+" · "+p.title)).join("")}</div></div>
 <div class="next"><div class="row">${link("#course/"+id,"Làm bài và chấm kết quả","btn")}${next?link("#lecture/"+next.id,"Đọc tiếp "+next.id+" →"):link("#projects","Xem năm đồ án lớn")}</div></div>
 </div></div>`;
}
function projectsPage(id){
 const project=D.majorProjects.find(p=>p.id===id);
 return project?projectReader(project):projectShelf();
}
function attachLecture(){
 setupReadingRail();
 function showSection(id){
  const el=document.getElementById(id);if(!el)return;
  const enclosing=el.closest("details");if(enclosing)enclosing.open=true;
  el.setAttribute("tabindex","-1");el.focus({preventScroll:true});el.scrollIntoView({block:"start",behavior:"instant"});
 }
 const unit=location.hash.split("/")[1]||"HP03";
 const groups=D.concepts[unit]||[];
 const definitions=new Map();
 for(const strong of main.querySelectorAll(".reading-section :is(p,li,td,th,h3) strong")){
  if(!definitions.has(strong.textContent.trim())) definitions.set(strong.textContent.trim(),strong);
 }
 const terms=document.getElementById("terms-list");
 if(terms&&groups.length){
  const items=[];
  groups.forEach((group,g)=>{
   const panel=document.createElement("details");panel.className="term-example";panel.id="visual-"+g;
   const source=richInline("["+group.locator+"]("+group.source+")",{});
   panel.innerHTML=`<summary>Minh họa · ${esc(group.terms.join(" · "))}</summary><div><pre>${esc(group.visual)}</pre><p>${esc(group.read)}</p><p class="term-ref">Đối chiếu · ${source}</p></div>`;
   const here=group.terms.map(term=>definitions.get(term)).find(Boolean);
   if(here)(here.closest("table")?.closest(".scroll")||here.closest("p,li,h3")||here).after(panel);else terms.closest("details").after(panel);
   group.terms.forEach((term,i)=>{
    const strong=definitions.get(term);let target=panel.id;
    if(strong){
     strong.id="definition-"+g+"-"+i;
     const b=document.createElement("button");b.type="button";b.className="term-word";b.dataset.section=panel.id;b.textContent=strong.textContent;
     b.setAttribute("aria-label",term+" · xem minh họa");strong.replaceChildren(b);target=strong.id;
    }
    items.push({term,target});
   });
  });
  terms.innerHTML=items.sort((a,b)=>a.term.localeCompare(b.term,"vi")).map(x=>`<button type="button" data-section="${x.target}">${esc(x.term)}</button>`).join("");
 }else if(terms){const seen=new Set();const links=[];
  for(const [i,strong] of Array.from(main.querySelectorAll(".reading-section :is(p,li,td,th,h3) strong")).entries()){
   const word=strong.textContent.trim();if(!word||word.length>85||seen.has(word)||word.endsWith(".")||/^(Bước|Đầu vào|Sản phẩm|Minh chứng|Chuẩn đạt|Tự chấm|Bàn giao|Thời lượng|Đầu ra|Dữ kiện|Câu hỏi)/.test(word))continue;
   const elem=strong.closest("p,li,td,th,h3")||strong;if(!elem.id)elem.id="term-"+i;seen.add(word);links.push(`<button type="button" data-section="${elem.id}">${esc(word)}</button>`);
  }terms.innerHTML=links.join("")||"<p>Xem định nghĩa trong các mục của bài.</p>";
 }
 main.querySelectorAll("[data-section]").forEach(b=>b.onclick=()=>showSection(b.dataset.section));

}
function glossaryPage(){
 return page("Tra khái niệm","Tìm một thuật ngữ bằng tên tiếng Việt, tiếng Anh hoặc mã học phần. Mỗi kết quả mở đúng định nghĩa trong bài và có ví dụ để tự kiểm.")+`<section class="panel"><label for="term-search"><b>Tìm thuật ngữ</b></label><div class="row"><input id="term-search" type="search" placeholder="Ví dụ: độ phủ, CpG, HP08" size="44" autocomplete="off"></div><p id="term-count" class="muted" role="status"></p><div id="term-results"></div></section>`;
}
function attachGlossary(){
 const search=document.getElementById("term-search"),results=document.getElementById("term-results");
 const fold=s=>s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/đ/g,"d");
 function display(){
  const query=fold(search.value.trim());let count=0;const chapters=[];
  for(const [id,groups] of Object.entries(D.concepts).sort(([a],[b])=>a.localeCompare(b))){
   const hits=[];
   groups.forEach((group,g)=>group.terms.forEach((term,i)=>{
    if(!fold(id+" "+term).includes(query))return;
    hits.push(link("#lecture/"+id+"/definition-"+g+"-"+i,term,"pill"));count++;
   }));
   if(hits.length)chapters.push(`<div class="section-rule"><h3>${id} · ${esc(titles.get(id))}</h3><div class="row">${hits.join("")}</div></div>`);
  }
  document.getElementById("term-count").textContent=count?count+" mục trong "+chapters.length+" học phần.":"Chưa tìm thấy. Hãy thử một từ ngắn hơn hoặc nhập mã học phần.";
  results.innerHTML=chapters.join("");
 }
 search.oninput=display;display();
}

function chapterDoor(id){
 const brief=D.drills[id];if(!brief)return "";
 return `<section class="checkpoint paper-accent"><div><p class="eyebrow">Trạm chuyển chương · ${id}</p><h2>Tự giải trước khi đi tiếp</h2><p>${esc(brief.handoff)}</p></div>${link("#drill/"+id+"/1","Làm bài ba bước →","btn")}</section>`;
}
function additionalFigure(id){
 const a=D.newFigures?.[id];if(!a)return "";
 return `<section class="panel"><h2>Đọc hình chuyên đề</h2><figure class="study-image"><a href="${esc(a.url)}" target="_blank" rel="noopener"><img src="${esc(a.url)}" alt="${esc(a.caption)}" loading="lazy"></a><figcaption>${esc(a.caption)}</figcaption></figure><p>${esc(a.question)}</p><details><summary>Đối chiếu lời giải hình</summary><p>${esc(a.answer)}</p></details></section>`;
}
function lessonSources(id){
 const books=Object.entries(D.bookChapters).map(([code,entries])=>({code,chapters:entries.filter(r=>r.cited.includes(id))})).filter(x=>x.chapters.length);
 return `<details class="sheet chapter-sources"><summary>Đối chiếu bài này với mục lục sách</summary><div>${books.map(b=>`<p>${link("#coverage/"+b.code,b.code,"pill")} ${b.chapters.map(ch=>esc("Ch. "+ch.chapter+" · "+ch.title)).join(" / ")}</p>`).join("")}${link("#coverage","Mở bản đồ toàn bộ sách")}</div></details>`;
}
function drillPage(arg){
 const id=D.drills[arg]?arg:"HP01",packet=D.drills[id];
 if(!packet)return page("Bài chuyển chương","Mở học phần có bài chuyển chương từ Lộ trình.");
 const i=Math.max(0,Math.min(packet.steps.length-1,(Number(location.hash.split("/")[2])||1)-1)),step=packet.steps[i];
 const answers=state.drills?.[id]||{},latest=answers[i],last=Number.isInteger(latest)?latest:null;
 const correctCount=packet.steps.filter((s,i)=>answers[i]===s.correct).length;
 const datum=`<details class="sheet source-data" open><summary>Dữ kiện của bước ${i+1}</summary><div><p>${esc(step.datum).replace(/\n/g,"<br>")}</p></div></details>`;
 return page(titles.get(id),"Đọc dữ kiện, ghi dự đoán rồi chấm từng bước. Câu cần ôn sẽ trở lại trong Sổ học tập.",id+" · Bài chuyển chương")+
 `<div class="row">${link("#lecture/"+id,"← Bài giảng")}${link("#study/"+id,"Sổ học tập")}</div><div class="reader-grid drill-grid"><aside class="reader-rail"><h2>Ba bước tự kiểm</h2><nav aria-label="Các bước bài tập">${packet.steps.map((s,n)=>`<a href="#drill/${id}/${n+1}" ${n===i?'aria-current="step"':""}><span>${n+1}</span>${esc(s.title)}${answers[n]===s.correct?' <b aria-label="đã đúng">✓</b>':""}</a>`).join("")}</nav><p class="muted">${correctCount}/${packet.steps.length} bước đúng ở lần chấm gần nhất.</p></aside>
 <section class="drill-main paper-card"><p class="eyebrow">Bước ${i+1} / ${packet.steps.length}</p><h2>${esc(step.title)}</h2>${datum}<form id="chapter-drill"><fieldset class="quizbox"><legend>${esc(step.question)}</legend><div class="answer-choices">${step.options.map((option,n)=>`<label><input type="radio" name="choice" value="${n}" ${last===n?"checked":""} required> ${esc(option)}</label>`).join("")}</div></fieldset><button class="btn">Chấm bước này</button></form>
 <details class="sheet"><summary>Gợi ý khi còn vướng</summary><div><p>${esc(step.hint)}</p></div></details><div id="drill-response" role="status" aria-live="polite"></div>
 <dialog id="drill-datum"><h3>Dữ kiện · ${esc(step.title)}</h3><p>${esc(step.datum)}</p><button id="back-to-work">Trở lại lời giải</button></dialog>
 <div class="row page-turn">${i>0?link("#drill/"+id+"/"+i,"← Bước trước"):""}${i+1<packet.steps.length?link("#drill/"+id+"/"+(i+2),"Bước kế →"):link("#study/"+id,"Ghi minh chứng chuyển chương →")}</div>
 <p class="muted">Minh chứng cần lưu · ${esc(packet.handoff)}</p></section></div>`;
}
function attachDrill(id){
 if(!D.drills[id])id="HP01";
 const packet=D.drills[id];if(!packet)return;
 const i=Math.max(0,Math.min(packet.steps.length-1,(Number(location.hash.split("/")[2])||1)-1));
 const step=packet.steps[i],form=document.getElementById("chapter-drill"),msg=document.getElementById("drill-response");
 const display=choice=>{const ok=choice===step.correct;
  msg.innerHTML=`<div class="drill-feedback ${ok?"is-right":"is-wrong"}"><strong>${ok?"Đúng.":"Cần xem lại."}</strong><p>${esc(ok?step.why:step.hint)}</p>${ok?"":`<details><summary>Xem cách giải và tự làm lại</summary><p>${esc(step.why)}</p></details>`}<button type="button" id="reopen-datum">Đối chiếu lại dữ kiện</button></div>`;
  const dialog=document.getElementById("drill-datum"),trigger=document.getElementById("reopen-datum");
  trigger.onclick=()=>dialog.showModal();document.getElementById("back-to-work").onclick=()=>dialog.close();dialog.onclose=()=>trigger.focus();
 };
 const selected=state.drills?.[id]?.[i];
 if(Number.isInteger(selected))display(selected);
 form.onsubmit=e=>{e.preventDefault();const value=new FormData(form).get("choice");if(value===null)return;
  const choice=Number(value);
  state.drills??={};state.drills[id]??={};state.drills[id][i]=choice;
  window.HubReview.record("drill-"+id+"-"+(i+1),choice===step.correct?"right":"wrong");save();display(choice);
  const side=main.querySelector(".reader-rail");side.querySelector(".muted").textContent=packet.steps.filter((s,n)=>state.drills[id][n]===s.correct).length+"/"+packet.steps.length+" bước đúng ở lần chấm gần nhất.";
  const active=side.querySelector('[aria-current="step"]');active.querySelector("b")?.remove();if(choice===step.correct)active.insertAdjacentHTML("beforeend",' <b aria-label="đã đúng">✓</b>');
 };
}
function catalogPage(code){
 const keys=Object.keys(D.bookChapters);const chosen=keys.includes(code)?code:"BA1";
 const book=D.books.find(b=>b.id===chosen);
 return page("Mục lục đối chiếu","Chọn một cuốn sách để thấy chương nào đã có dẫn trang trong bài giảng, chương nào dùng để đọc thêm.","Thư viện giáo trình")+
 `<div class="row">${link("#books","Thông tin ấn bản")}${link("#terms","Tra thuật ngữ")}</div><div class="reader-grid"><aside class="reader-rail"><h2>Chọn giáo trình</h2><nav aria-label="Giáo trình đối chiếu">${keys.map(k=>{const names={BA1:"Thuật toán · tập I",BA2:"Thuật toán · tập II",PFG:"Genomics chức năng",BDS:"Kỹ năng dữ liệu",CGR:"Genomics với R",GE:"Nghiên cứu CRISPR",PLANT:"CRISPR ở thực vật",APPLIED:"Tin sinh ứng dụng",MSMB:"Thống kê sinh học"};return `<a href="#coverage/${k}" ${k===chosen?'aria-current="page"':""}>${esc(names[k])}</a>`}).join("")}</nav></aside>
 <section class="catalog paper-card"><p class="eyebrow">${chosen}</p><h2>${esc(book.title)}</h2><p>${esc(book.authors)} · ${esc(book.edition)}</p><label for="catalog-mode">Phạm vi</label> <select id="catalog-mode"><option>Tất cả</option><option>Có dẫn trong bài</option><option>Đọc mở rộng</option><option>Ngoài trục</option></select><p class="muted" id="catalog-count" role="status"></p>
 ${D.bookChapters[chosen].map(ch=>`<section class="catalog-row" data-status="${esc(ch.status)}"><div class="chapter-loc">${esc(chosen==="MSMB"&&ch.chapter===0?"Mở đầu":"Ch. "+ch.chapter)}${ch.page&&ch.units.length?`<a href="${esc(D.shelf[chosen])}" target="_blank" rel="noopener">Ấn bản · tr. ${ch.page} ↗</a>`:ch.url?`<a href="${esc(ch.url)}" target="_blank" rel="noopener">Bản tác giả ↗</a>`:""}</div><div><h3>${esc(ch.title)}</h3><p>${esc(ch.question)}</p><p class="muted">${esc(ch.status)}${ch.cited.length?" · "+ch.cited.join(", "):""}</p><div class="row">${ch.units.map(id=>link("#lecture/"+id,id,"pill")).join("")}</div></div></section>`).join("")}</section></div>`;
}
function attachCatalog(){
 const sel=document.getElementById("catalog-mode");if(!sel)return;
 function filter(){let count=0;for(const row of main.querySelectorAll("[data-status]")){row.hidden=sel.value!=="Tất cả"&&sel.value!==row.dataset.status;if(!row.hidden)count++;}document.getElementById("catalog-count").textContent=count+" mục đang hiển thị.";}
 sel.onchange=filter;filter();
}
function projectShelf(){
 return page("Năm đồ án lớn","Chọn câu hỏi nghiên cứu, mở dữ kiện và chạy lại kết quả. Mỗi gói tải về có đề, dữ liệu, mã nguồn, notebook và hình.","Thực hành nghiên cứu")+
 `<div class="project-shelf">${D.majorProjects.map(p=>`<a class="project-tile" href="#projects/${p.id}"><figure><img src="${esc(p.figure)}" alt="${esc(p.title)}" loading="lazy"></figure><div><p class="eyebrow">${p.id}</p><h2>${esc(p.title)}</h2><p>${esc(p.question)}</p><span class="project-read">Đọc đề và xem dữ liệu →</span></div></a>`).join("")}</div>`;
}
function projectReader(p){
 const parts=splitChapter(p.brief),nb=p.files.find(n=>n.startsWith(p.id)&&n.endsWith(".ipynb"));
 const path="../07_Research_Projects/"+encodeURIComponent(p.folder)+"/";
 const files=p.files.filter(x=>!x.endsWith(".png")&&x!=="DE-BAI.md");
 return page(p.title,p.question,p.id+" · Đồ án nghiên cứu")+
 `<div class="row">${link("#projects","← Năm đồ án")}${colabLink("colab/"+p.id+".ipynb","Chạy "+p.id+" trên Colab ↗")}<a class="btn" href="${esc(p.zip)}" download>Tải dữ liệu và mã (.zip) ↓</a>${nb?`<a class="secondary" href="${path+encodeURIComponent(nb)}" download>Tải notebook ↓</a>`:""}</div>
 <div class="project-cover"><div><p class="eyebrow">Sản phẩm bàn giao</p><h2>${esc(p.product)}</h2><div class="row">${p.units.map(id=>link("#lecture/"+id,id,"pill")).join("")}</div></div><img src="${path}quy-trinh.png" alt="Sơ đồ phương pháp của ${esc(p.title)}"></div>
 <div class="reader-grid"><aside class="reader-rail"><h2>Trong đồ án</h2><nav aria-label="Các phần đồ án">${parts.slice(1).map((s,i)=>`<button type="button" data-section="project-part-${i}">${esc(s.title)}</button>`).join("")}<button data-section="project-experiment">Đổi điều kiện và kiểm lại</button><button data-section="project-files">Tệp và notebook</button></nav></aside><article class="reader-body"><div class="reading-intro">${richBody(parts[0].body,p)}</div>${parts.slice(1).map((s,i)=>`<section class="reading-section" id="project-part-${i}"><h2>${esc(s.title)}</h2>${richBody(s.body,p)}</section>`).join("")}${sensitivityPanel(p)}<section class="panel" id="project-files"><h2>Tệp và notebook</h2><p>Tải và giải nén cả gói khi chạy trên máy. Nút chạy trên Colab mở đúng notebook. Chọn Runtime → Run all để tải dữ liệu và kiểm mã SHA256 của gói.</p><div class="row">${files.map(n=>`<a class="pill" href="${path+encodeURIComponent(n)}" download>${esc(n)} ↓</a>`).join("")}</div></section></article></div>`;
}

let sectionWatcher=null;
function setupReadingRail(){
 attachFigureReader();
 sectionWatcher?.disconnect();sectionWatcher=null;
 const rail=main.querySelector(".reader-rail"),nav=rail?.querySelector("nav");
 if(!rail||!nav)return;
 if(matchMedia("(max-width:800px)").matches){
  const list=document.createElement("details"),summary=document.createElement("summary");
  summary.textContent=rail.querySelector("h2").textContent;list.className="rail-fold";list.append(summary);
  rail.querySelector("h2").replaceWith(list);list.append(nav);
  list.open=Boolean(main.querySelector(".drill-grid"));
  nav.addEventListener("click",e=>{if(e.target.closest("button[data-section]"))list.open=false;});
 }
 const buttons=[...nav.querySelectorAll("[data-section]")];
 if(!buttons.length||!window.IntersectionObserver)return;
 sectionWatcher=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   for(const b of buttons){if(b.dataset.section===entry.target.id)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current");}
  }
 },{rootMargin:"0px 0px -55% 0px"});
 for(const b of buttons){const el=document.getElementById(b.dataset.section);if(el)sectionWatcher.observe(el);}
}

const sensitivityLessons={
 DA01:{parameters:[["accession","Transcript","NM_105581.3"]],columns:[["region","Phạm vi"],["nt","Độ dài (nt)"],["GC_nt","Base G hoặc C"],["GC_percent","GC (%)"]],question:"Dự đoán miền nào có tỷ phần GC cao nhất trong transcript đã chọn.",interpret:rows=>{const top=rows.reduce((a,b)=>+a.GC_percent>+b.GC_percent?a:b);return `${top.region} cho tỷ phần lớn nhất trong các hàng hiển thị. Đối chiếu ${top.GC_nt} / ${top.nt} × 100 = ${top.GC_percent}%. Hàng toàn mRNA chứa cả ba miền, vì vậy đừng cộng cả bốn hàng.`;}},
 DA02:{parameters:[["prefix_nt","Độ dài đoạn so sánh (nt)","300"]],columns:[["accession_A","Lục lạp A"],["accession_B","Lục lạp B"],["differences","Số cột khác"],["p","Tỷ phần cột khác"]],question:"Khi đổi độ dài đoạn rbcL, cặp có ít cột khác nhất còn giữ vị trí hay đồng hạng?",interpret:rows=>{const min=Math.min(...rows.map(x=>+x.differences)),closest=rows.filter(x=>+x.differences===min);return `${closest.length} cặp đạt mức nhỏ nhất ${min}/${rows[0].prefix_nt} cột. ${closest.map(x=>x.accession_A+" ↔ "+x.accession_B).join(" · ")}. Hãy thử lần lượt 150, 180 và 240 nt.`;}},
 DA03:{parameters:[["min_DP","Độ phủ tối thiểu","6"],["min_ALT_percent","Ngưỡng ALT (%)","25"]],columns:[["TP","TP"],["FP","FP"],["FN","FN"],["TN","TN"],["NC_pos","No-call dương"],["NC_neg","No-call âm"]],question:"Giữ ngưỡng Q30 rồi thay điều kiện gọi. Tỷ lệ gọi được và tỷ lệ phát hiện trên mọi vị trí dương thay đổi thế nào?",interpret:rows=>{const x=rows[0],tp=+x.TP,called=tp+(+x.FP)+(+x.FN)+(+x.TN),pos=tp+(+x.FN)+(+x.NC_pos),all=called+(+x.NC_pos)+(+x.NC_neg);return `Gọi được ${called}/${all} vị trí. Recall trong các vị trí gọi được là ${tp}/${tp+(+x.FN)}. Trên tất cả vị trí dương, phép phân tích phát hiện ${tp}/${pos}. Với mẫu số bằng 0, tỷ lệ tương ứng không xác định.`;}},
 DA04:{parameters:[["gene_id","Gene","ENSG00000000003"]],columns:[["cell_removed","Dòng bị bỏ"],["n_pairs","Số cặp còn"],["positive","Cặp tăng"],["negative","Cặp giảm"],["mean_delta_CPM","Trung bình ΔCPM"]],question:"Bỏ lần lượt từng dòng tế bào. Có lần nào chiều chênh lệch trung bình đảo dấu?",interpret:rows=>{const ref=rows.find(x=>x.cell_removed==="none"),sub=rows.filter(x=>x!==ref).map(x=>+x.mean_delta_CPM);return `Dùng đủ bốn cặp, ΔCPM trung bình là ${ref.mean_delta_CPM}. Với ba cặp, giá trị trải từ ${Math.min(...sub)} đến ${Math.max(...sub)}. Đây là chênh lệch CPM mô tả, khác đại lượng log₂FC của mô hình ghép cặp.`;}},
 DA05:{parameters:[["heldout_pfam","Họ giữ riêng","PF00127"],["SASA_cutoff_A2","Ngưỡng SASA (Å²)","30"]],columns:[["model","Quy tắc dự đoán"],["test_n","Số residue"],["TP","TP"],["FP","FP"],["FN","FN"],["TN","TN"],["accuracy","Accuracy"]],question:"Khi đổi họ giữ riêng hoặc ngưỡng tạo nhãn SASA, quy tắc hydropathy có còn tốt hơn lớp đa số?",interpret:rows=>{const m=rows.find(x=>x.model==="majority"),h=rows.find(x=>x.model==="hydropathy");return `Trên ${h.test_n} residue của họ này, quy tắc hydropathy đoán đúng ${+h.TP+(+h.TN)} vị trí, baseline đoán đúng ${+m.TP+(+m.TN)}. Các residue cùng một chain chia sẻ bối cảnh cấu trúc.`;}}
};
function sensitivityPanel(p){
 const x=sensitivityLessons[p.id],records=p.sensitivity;
 if(!x||!records?.length)return "";
 return `<section id="project-experiment" class="experiment paper-card"><p class="eyebrow">Thử với dữ liệu của đồ án</p><h2>Đổi điều kiện và kiểm lại</h2><p>${esc(x.question)}</p><form id="experiment-form"><div class="parameter-grid">${x.parameters.map(([column,label,start])=>`<label>${esc(label)}<select name="${column}">${[...new Set(records.map(r=>r[column]))].map(v=>`<option ${v===start?"selected":""}>${esc(v)}</option>`).join("")}</select></label>`).join("")}</div><button class="btn">Đối chiếu kết quả</button></form><div id="experiment-result" role="status" aria-live="polite"></div></section>`;
}
function attachExperiment(id){
 const form=document.getElementById("experiment-form");if(!form)return;
 const p=D.majorProjects.find(x=>x.id===id),x=sensitivityLessons[id],target=document.getElementById("experiment-result");
 form.onchange=()=>{target.textContent="Điều kiện đã đổi. Hãy dự đoán rồi đối chiếu lại.";};
 form.onsubmit=e=>{e.preventDefault();const values=new FormData(form);
 const subset=p.sensitivity.filter(row=>x.parameters.every(([c])=>row[c]===values.get(c)));
 if(!subset.length){target.textContent="Bảng đối chiếu chưa có tổ hợp này.";return;}
 target.innerHTML=`<div class="scroll"><table><thead><tr>${x.columns.map(([,label])=>`<th scope="col">${esc(label)}</th>`).join("")}</tr></thead><tbody>${subset.map(row=>`<tr>${x.columns.map(([c])=>`<td>${esc(row[c])}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>${esc(x.interpret(subset))}</p><p><a href="../07_Research_Projects/${p.folder}/doi-chieu-do-nhay.tsv" download>Tải bảng đầy đủ</a> · <a href="../07_Research_Projects/${p.folder}/do_nhay.py" download>Tải mã tính lại</a></p>`;
 };
}

// Numerical counterparts to the original two-panel diagrams drawn by Hinh-bo-sung/ve_phieu.py.
// The table stays in the reading flow so people using a keyboard or a screen reader can use it directly.
const chapterFigureTables = {
 HP01: ["Tỷ lệ đạt theo nhóm và tầng tuổi", ["Nhóm","Tầng 1","Tầng 2","Gộp hai tầng","Mỗi tầng 50%"], [["A","9/10","27/90","36%","60%"],["B","72/90","2/10","74%","50%"]]],
 HP02: ["Cùng một base trên genome và transcript mạch âm", ["Vị trí RNA","Vị trí genome, theo thứ tự đọc","Codon RNA","Kết quả"], [["1–3","115, 114, 113","AUG","Met"],["4–6","112, 111, 104","GCG","Ala"],["7–9","103, 102, 101","UAA","Kết thúc"]]],
 HP03: ["Cửa sổ 2 nt trong hai bản ghi riêng", ["Cặp base","ATATA","AA","Tổng số cửa sổ"], [["AT",2,0,2],["TA",2,0,2],["AA",0,1,1]]],
 HP04: ["Khóa thư viện quyết định tổng sau khi ghép", ["Khóa trong metadata","Số hàng sau ghép","Số đếm sau ghép"], [["L1, L2",2,"12 + 7 = 19"],["L1, L1, L2",3,"12 + 12 + 7 = 31"]]],
 HP05: ["Phân 30 fragment chung giữa hai transcript", ["Số fragment chung gán T1","T1 (8 + x)","T2 (32 − x)","Tổng"], [[0,8,32,40],[12,20,20,40],[30,38,2,40]]],
 HP06: ["Số đếm từng vị trí sau cộng một đơn vị giả", ["Base","Vị trí 1","Vị trí 2","Vị trí 3"], [["A",4,1,1],["C",1,4,1],["G",2,2,1],["T",1,1,5]]],
 HP07: ["Số đồng ít nhất khi dùng bộ 1, 3, 4", ["Tổng cần đổi",0,1,2,3,4,5,6], [["Ít đồng nhất",0,1,2,1,1,2,2]]],
 HP08: ["Phần đóng góp của từng HSP trên query 100 aa", ["HSP","Khoảng nửa mở","Độ dài (aa)","Vị trí mới khi gộp (aa)"], [[1,"[0, 40)",40,40],[2,"[30, 65)",35,25],[3,"[80, 90)",10,10]]],
 HP09: ["Đọc cột căn chỉnh theo thứ tự A, B, C, D", ["Cột","Ký tự theo bốn đầu mút","Cách tách được ủng hộ"], [[1,"A A G G","AB | CD"],[2,"C C A A","AB | CD"],[3,"G G T T","AB | CD"],[4,"T C T C","AC | BD"]]],
 HP10: ["Đếm hai đuôi của phép thử đổi dấu", ["Hiệu của các cặp","Trung bình","Cấu hình có |tổng| ≥ 10","p hai phía"], [["3, 1, 4, 2","2,5","2 trên 16","0,125"],["3, 1, 4, 2, 0","2","4 trên 32","0,125"]]],
 HP11: ["Đơn vị đếm trong hai khung của hình", ["Phép đo","Tử số","Mẫu số","Kết quả"], [["Read giữ lại","2 read","4 read","50%"],["Base giữ lại","11 base","24 base ban đầu","45,8%"],["Độ sâu trung bình","8 lượt phủ","8 vị trí","1 lượt/vị trí"],["Bề rộng phủ","6 vị trí có read","8 vị trí","75%"]]],
 HP12: ["Hai ngưỡng lọc đồng thời và mẫu số của AF", ["Mẫu","DP","GQ","Đạt DP ≥ 8 và GQ ≥ 20","Đạt DP ≥ 8 và GQ ≥ 15"], [["M1",20,60,"Có","Có"],["M2",3,12,"Không","Không"],["M3",18,45,"Có","Có"],["M4",9,19,"Không","Có"]]],
 HP13: ["Hiệu ứng ước lượng và p hiệu chỉnh trong ví dụ airway", ["Gene","log₂FC","Sai số chuẩn","p hiệu chỉnh"], [["ENSG00000000003","−0,3813","0,1007","0,001197"],["ENSG00000000457","+0,0379","0,1434","0,9037"]]],
 HP14: ["Giữ methyl hóa U ở 80%, V ở 20%", ["Thành phần tế bào","Tỷ phần U","Tỷ phần V","Methyl hóa hỗn hợp"], [["Nhóm A","25%","75%","35%"],["Nhóm B","75%","25%","65%"],["Hai nhóm sau chuẩn hóa","50%","50%","50%"]]],
 HP15: ["Phân biệt số liệu cấu trúc với ví dụ hình học", ["Trường hợp","Dữ kiện","Giá trị đọc được"], [["8RUC:A thực","475 vị trí ánh xạ; 467 có tọa độ","8 vị trí đầu thiếu tọa độ"],["Hai điểm giả định","(1, 1, 1) và (4, 5, 1) Å","Khoảng cách 5 Å"],["Hai mô hình giả định","Khoảng cách lần lượt 5 và 7 Å","Mô hình 2 dài hơn 2 Å"]]],
 HP16: ["Chi phí đổi theo trọng số w của một âm giả", ["Quy tắc","Dương giả","Âm giả","Chi phí khi w = 1","Chi phí khi w = 4"], [["Hydropathy",11,13,24,63],["Luôn gọi bề mặt",36,0,36,36]]],
 HP17: ["Kiểm số lần xuất hiện của mã thư viện trước khi nối", ["Run","Số cột counts","Số hàng metadata","Diễn giải"], [["r1",1,2,"Trùng khóa metadata"],["r2",1,0,"Thiếu khóa metadata"]]],
 HP18: ["Chọn mẫu số theo vụ trong ví dụ giả định", ["Vụ","Đối chứng (g/cây)","Nhóm khảo sát (g/cây)","Mức tăng","Mức tăng tương đối"], [[1,20,24,"4 g/cây","20%"],[2,30,33,"3 g/cây","10%"]]]
};


const projectWorkflow = {
 DA01:["Đọc ba vùng của transcript AP1",[
  ["Ghép bản ghi","Ghép FASTA với đúng accession.version của chú giải."],
  ["Tách vùng","NM_105581.3 có CDS từ nt 248 đến nt 1018, lấy cả hai đầu."],
  ["Đếm","1018 − 248 + 1 = 771 nt, tương ứng 256 amino acid và một codon kết thúc."]]],
 DA02:["So sáu cặp rbcL",[
  ["Định hướng","Bốn chuỗi cùng chiều mã hóa, cùng mốc bắt đầu CDS."],
  ["Chọn đoạn","Giữ tiền tố 30 đến 300 nt, mỗi lần tăng 30 nt."],
  ["Tính khoảng cách","Ở 300 nt, Arabidopsis và Brassica khác 0, 1 và 5 cột theo ba vị trí codon. Tổng 6/300 = 2%."]]],
 DA03:["Từ số read tới kết luận cho vị trí V4",[
  ["Lọc chất lượng","Ở Q ≥ 30, V4 còn 3 REF và 2 ALT."],
  ["Tính độ phủ","DP = 3 + 2 = 5. Ngưỡng cần ít nhất 6 read."],
  ["Đối chiếu","V4 được ghi no-call. Tỷ lệ ALT là 2/5, nhưng bằng chứng chưa đủ độ phủ."]]],
 DA04:["So hai thư viện của cùng dòng tế bào",[
  ["Ghép theo SRR","Mỗi cột counts ghép với đúng một dòng metadata."],
  ["Tính CPM","Với ENSG00000000003, dòng N61311 có 32,9005 CPM ở đối chứng và 23,8178 ở mẫu dex."],
  ["So trong cặp","Hiệu xử lý trừ đối chứng là −9,0827 CPM. Bỏ lần lượt cả cặp khi thử độ nhạy."]]],
 DA05:["Tạo nhãn và đánh giá ngoài họ protein",[
  ["Tạo nhãn","242 gốc amino acid thuộc ba chain. Diện tích tiếp xúc dung môi (SASA) tính trên từng chain cô lập."],
  ["Tách tập","Giữ một họ để kiểm. Hai họ kia xác định lớp đa số dùng làm mốc."],
  ["Kiểm ví dụ","Gly ở 1PLC:A:6 được đoán bề mặt. SASA bằng 0 Å² cho nhãn tham chiếu lõi, nên đây là một dương giả."]]]
};


const plastidLabels = {"NC_000932.1":"Arabidopsis","NC_040849.1":"Brassica","NC_001320.1":"Lúa","NC_001666.2":"Ngô"};
const figNum = (n, maximumFractionDigits=2) => Number(n).toLocaleString("vi-VN",{maximumFractionDigits});
function figTsv(text) {
 const [header,...lines] = text.trim().split(/\r?\n/);
 const fields=header.split("\t");
 return lines.map(line=>Object.fromEntries(line.split("\t").map((value,i)=>[fields[i],value])));
}
function projectFigureTable(p, file) {
 const rows=p.sensitivity;
 if (file==="quy-trinh.png") {
  const [title,steps]=projectWorkflow[p.id];
  return [title,["Bước","Dữ kiện và phép tính"],steps];
 }
 if (p.id==="DA01") {
  if (file==="do-nhay.png") return ["GC theo vùng và phiên bản transcript",["Bản ghi","Vùng","G+C (nt)","Độ dài (nt)","GC (%)"],rows.map(r=>[r.accession,({"toan_mRNA":"Toàn mRNA","UTR5":"UTR 5′","UTR3":"UTR 3′"})[r.region]||r.region,r.GC_nt,r.nt,figNum(r.GC_percent)])];
  const ids=[...new Set(rows.map(r=>r.accession))];
  return ["Các đoạn ghép thành hai thanh mRNA",["Bản ghi","UTR 5′ (nt)","CDS kể cả stop (nt)","UTR 3′ (nt)","Toàn mRNA (nt)","Protein (aa)"],ids.map(id=>{
   const region=Object.fromEntries(rows.filter(r=>r.accession===id).map(r=>[r.region,Number(r.nt)]));
   return [id,region.UTR5,region.CDS,region.UTR3,region.toan_mRNA,region.CDS/3-1];
  })];
 }
 if (p.id==="DA02") {
  const pair = r => plastidLabels[r.accession_A]+" – "+plastidLabels[r.accession_B];
  if (file==="minh-hoa.png") {
   return ["Sáu cặp riêng trong hai ma trận đối xứng",["Cặp loài","Cột khác / 90 nt","Cột khác / 300 nt"],rows.filter(r=>+r.prefix_nt===90).map(r=>{
    const mate=rows.find(q=>q.prefix_nt==="300"&&q.accession_A===r.accession_A&&q.accession_B===r.accession_B);
    return [pair(r),r.differences+"/90 ("+figNum(100*r.differences/90)+"%)",mate.differences+"/300 ("+figNum(100*mate.differences/300)+"%)"];
   })];
  }
  const shown=rows.filter(r=>(r.accession_A==="NC_000932.1"&&r.accession_B==="NC_040849.1")||(r.accession_A==="NC_001320.1"&&r.accession_B==="NC_001666.2"));
  return ["Hai đường khoảng cách theo độ dài tiền tố",["Tiền tố (nt)","Cặp loài","Cột khác","Khoảng cách p (%)"],shown.map(r=>[r.prefix_nt,pair(r),r.differences,figNum(100*r.differences/r.prefix_nt)])];
 }
 if (p.id==="DA03") {
  if (file==="minh-hoa.png") return ["Phân loại tám vị trí trước và sau lọc Q30",["Ngưỡng chất lượng","TP","FP","TN","FN","NC dương","NC âm"],[["Q ≥ 0",3,3,1,1,0,0],["Q ≥ 30",2,1,2,1,1,1]]];
  return ["Ba mẫu số của đường độ nhạy, ALT/DP ≥ 25%",["DP tối thiểu","Trong các gọi ALT, đúng","Dương tìm được trên 4","Có kết luận trên 8"],rows.filter(r=>+r.min_ALT_percent===25).map(r=>{
   const tp=+r.TP, fp=+r.FP, called=tp+fp+(+r.FN)+(+r.TN);
   return [r.min_DP,tp+"/"+(tp+fp),tp+"/4",called+"/8"];
  })];
 }
 if (p.id==="DA04") {
  if (file==="do-nhay.png") return ["ENSG00000000003 khi bỏ từng cặp",["Dòng bị bỏ","Số cặp","ΔCPM trung bình (dex − đối chứng)"],rows.filter(r=>r.gene_id==="ENSG00000000003").map(r=>[r.cell_removed==="none"?"Giữ đủ":r.cell_removed,r.n_pairs,figNum(r.mean_delta_CPM,6)])];
  const samples=figTsv(D.caseFiles["samples.tsv"]);
  const gene=figTsv(D.caseFiles["counts.tsv"]).find(r=>r.gene_id==="ENSG00000000460");
  const chart=[...new Set(samples.map(r=>r.cell))].sort().map(cell=>{
   const pair=samples.filter(r=>r.cell===cell), control=pair.find(r=>r.dex==="untrt"),treated=pair.find(r=>r.dex==="trt");
   const c=+gene[control.run_id],t=+gene[treated.run_id];
   return [cell,c,t,figNum(1e6*c/control.assigned_fragments,4),figNum(1e6*t/treated.assigned_fragments,4)];
  });
  return ["ENSG00000000460 trong bốn cặp thư viện",["Dòng tế bào","Đối chứng (fragment)","Dex (fragment)","Đối chứng (CPM)","Dex (CPM)"],chart];
 }
 if (p.id==="DA05") {
  if (file==="minh-hoa.png") return ["Nhãn tham chiếu bề mặt là lớp dương",["Quy tắc","TP","FN","FP","TN","Đoán đúng / 99"],rows.filter(r=>r.heldout_pfam==="PF00127"&&+r.SASA_cutoff_A2===30).map(r=>[r.model==="majority"?"Mốc đa số":"Hydropathy",r.TP,r.FN,r.FP,r.TN,(+r.TP+(+r.TN))+"/99"])];
  return ["Chênh accuracy = hydropathy trừ mốc đa số",["Họ giữ riêng","Ngưỡng (Å²)","Hydropathy đúng","Mốc đa số đúng","Chênh (điểm %)"],rows.filter(r=>r.model==="hydropathy").map(r=>{
   const base=rows.find(k=>k.model==="majority"&&k.heldout_pfam===r.heldout_pfam&&k.SASA_cutoff_A2===r.SASA_cutoff_A2);
   const correct=+r.TP+(+r.TN),other=+base.TP+(+base.TN);
   return [r.heldout_pfam,r.SASA_cutoff_A2,correct+"/"+r.test_n,other+"/"+r.test_n,figNum(100*(correct-other)/r.test_n)];
  })];
 }
}


function figureTableElement([title, columns, rows],sourceUrl) {
 const details=document.createElement("details");
 details.className="figure-data";
 details.innerHTML=`<summary>Đọc dữ liệu của hình</summary><div class="figure-table-scroll" role="region" tabindex="0" aria-label="${esc(title)}"><table><caption>${esc(title)}</caption><thead><tr>${columns.map(name=>"<th scope='col'>"+esc(name)+"</th>").join("")}</tr></thead><tbody>${rows.map(row=>"<tr>"+row.map((v,i)=>i===0?"<th scope='row'>"+esc(v)+"</th>":"<td>"+esc(v)+"</td>").join("")+"</tr>").join("")}</tbody></table></div>`;
 if (sourceUrl) {
  const a=document.createElement("a");
  a.href=sourceUrl;
  a.textContent="Xem mã dựng hình";
  details.append(a);
 }
 return details;
}

function openStudyFigure(trigger,img,title,caption) {
 const dialog=document.createElement("dialog");
 dialog.className="figure-dialog";
 dialog.setAttribute("aria-labelledby","expanded-figure-title");
 dialog.innerHTML=`<header><h2 id="expanded-figure-title">${esc(title)}</h2><button type="button" data-close>Đóng</button></header><div class="figure-view-tools"><button type="button" aria-pressed="false" data-native>Kích thước gốc</button><span>Cuộn để xem các phần của hình khi phóng.</span></div><div class="figure-canvas" tabindex="0" role="region" aria-label="Khung xem hình"></div><p class="figure-expanded-caption"></p>`;
 const canvas=dialog.querySelector(".figure-canvas");
 const enlarged=document.createElement("img");
 enlarged.src=img.currentSrc||img.src;
 enlarged.alt=img.alt;
 canvas.append(enlarged);
 dialog.querySelector(".figure-expanded-caption").textContent=caption;
 const close=dialog.querySelector("[data-close]");
 dialog.querySelector("[data-native]").onclick=e=>{
  const native=canvas.classList.toggle("actual-size");
  e.currentTarget.setAttribute("aria-pressed",String(native));
  if (native) canvas.focus();
  else canvas.scrollTo(0,0);
 };
 close.onclick=()=>dialog.close();
 dialog.addEventListener("close",()=>{dialog.remove();if(trigger.isConnected) trigger.focus({preventScroll:true});},{once:true});
 main.append(dialog);
 dialog.showModal();
 close.focus({preventScroll:true});
}

function attachFigureReader() {
 const [screen,requested]=location.hash.slice(1).split("/");
 const id=screen==="lecture" && !D.newFigures?.[requested] ? "HP03" : requested;
 const project=D.majorProjects.find(p=>p.id===id);
 for(const fig of main.querySelectorAll("figure.study-image:not(.book-figure)")) {
  if(fig.querySelector(".figure-read-tools")) continue;
  const img=fig.querySelector("img"), caption=fig.querySelector("figcaption");
  if(!img||!caption) continue;
  const url=img.getAttribute("src"), file=url.split("/").pop();
  let table,sourceUrl;
  if(project&&["minh-hoa.png","quy-trinh.png","do-nhay.png"].includes(file)) {
   table=projectFigureTable(project,file);
   sourceUrl=url.slice(0,url.lastIndexOf("/")+1)+"ve_hinh.py";
  } else if(id&&D.newFigures?.[id]?.url===url) {
   table=chapterFigureTables[id];
  }
  const title=table?.[0]||caption.textContent;
  if (table) img.alt=title+". "+caption.textContent;
  const bar=document.createElement("div");
  bar.className="figure-read-tools";
  const trigger=document.createElement("button");
  trigger.type="button"; trigger.className="figure-zoom"; trigger.textContent="Phóng hình";
  trigger.setAttribute("aria-haspopup","dialog");
  trigger.setAttribute("aria-label","Phóng hình · "+title);
  trigger.onclick=()=>openStudyFigure(trigger,img,title,caption.textContent);
  const original=img.closest("a");
  if (original) {
   original.title="Xem hình trong bài";
   original.addEventListener("click",e=>{
    if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    openStudyFigure(original,img,title,caption.textContent);
   });
  }
  bar.append(trigger);
  if (table) bar.append(figureTableElement(table,sourceUrl));
  fig.append(bar);
 }
}


function modRow(m,open){
 const unitLinks=m.units.map(id=>{const u=D.units.find(u=>u.id===id);return `<a href="#unit/${id}">${id} · ${esc(u.title)}</a>`;}).join("<br>");
 return `<details class="sheet" id="mod-${m.id}" ${open?"open":""}><summary><span class="level">${m.id}</span><strong>${esc(m.title)}</strong></summary><div><p><b>Chặng kỹ năng hỗ trợ</b><br>${unitLinks}</p>${m.exercises.map(ex=>`<article class="panel"><span class="tag">${esc(ex.id)}</span><h3>${esc(ex.title)}</h3><div>${md(ex.body)}</div>${ex.input?`<div class="note"><b>Dữ kiện</b>${md(ex.input)}</div>`:""}${ex.answer?`<details><summary>Đối chiếu sau khi tự làm</summary><div>${md(ex.answer)}</div></details>`:""}</article>`).join("")}<div class="row">${link("#study","Ghi nhật ký hoặc minh chứng")}${m.online!==null?link("#lab/"+m.online,"Vào buổi tương tác"):""}</div></div></details>`;
}
function map(id){return page("Ngân hàng bài ứng dụng","Bản v1.1 gom 24 bài thành 12 cụm M00–M11. Mỗi cụm có hai đề gốc, sản phẩm nộp và tiêu chí đạt. Tên HP dành cho 18 học phần của lộ trình hiện hành.","24 bài · B01–B24")+`<div class="tabs">${link("#course","18 học phần","pill")}${link("#map","24 bài ứng dụng","pill active")}${link("#unit","14 chặng kỹ năng","pill")}${link("#bridges","Bài bắc cầu","pill")}</div>`+D.modules.map(m=>modRow(m,id===m.id)).join("");}
function units(id){
 const u=D.units.find(x=>x.id===id);
 if(!u)return page("Các chặng kỹ năng","Cụm M của bản v1.1 tổ chức bài nộp. Chặng U cho biết cần biết gì trước và cách tự kiểm tra khi một bài còn khó.")+`<div class="tabs">${link("#course","18 học phần","pill")}${link("#map","24 bài ứng dụng","pill")}${link("#unit","14 chặng kỹ năng","pill active")}${link("#bridges","Bài bắc cầu","pill")}</div>`+D.units.map(x=>`<a class="card" style="margin:8px 0" href="#unit/${x.id}"><div class="row"><span class="tag">${x.id}</span><strong>${esc(x.title)}</strong></div><span class="muted">${esc(x.stage)} · ${x.hours} giờ ước tính · ${x.prereq.join(" + ")||"Bắt đầu tại đây"}</span></a>`).join("");
 const ulinks=ids=>ids.map(k=>link("#unit/"+k,k,"pill")).join(" ");
 return page(u.title,u.stage+" · "+u.hours+" giờ ước tính",u.id)+`<div class="row">${link("#unit","← Tất cả chặng")}${link("#map","Bài B01–B24")}</div><section class="panel"><b>Kiến thức đi trước</b><div class="tabs">${u.prereq.length?ulinks(u.prereq):"Có thể bắt đầu ngay."}</div>${u.prerequisiteOptions?`<p>Thêm một trong hai nhánh ${u.prerequisiteOptions.map(ids=>ulinks(ids)).join(" hoặc ")}.</p>`:""}<h3>Mục tiêu</h3>${ul(u.goals)}<h3>Ba bài học</h3>${ul(u.lessons)}<h3>Việc cần làm</h3><p>${esc(u.task)}</p><div class="note"><b>Điều kiện để đi tiếp</b><p>${esc(u.gate)}</p></div><h3>Khi còn vướng</h3><p>${esc(u.repair)}</p><h3>Kết quả dùng ở đâu?</h3><p>${esc(u.bridge)}</p><h3>Đọc có chọn lọc</h3>${ul(u.reading||[])}<div class="row">${u.sources.map(k=>link("#books/"+k,k,"pill")).join("")}${u.dataUrl?link(u.dataUrl,"Dữ liệu công khai ↗"):""}${u.methodUrl?link(u.methodUrl,"Phương pháp ↗"):""}</div></section>`;
}
function books(id){return page("Giáo trình và điểm đọc","Danh mục dùng tám nhan đề, gồm hai tập của bộ Bioinformatics Algorithms. Tra theo chương, trang in hoặc mục trực tuyến. Các bộ số liệu thực tế ghi xuất xứ trong hồ sơ ứng dụng.","Thư mục học tập")+
 `<div class="panel"><h2>Đọc theo mục lục từng sách</h2><p>Tra chương, trang PDF và học phần dùng nguồn đó.</p>${link("#coverage","Mở mục lục đối chiếu","btn")}</div>`+D.books.map(b=>`<details id="book-${b.id}" class="book" ${id===b.id?"open":""}><summary><span class="sourceid">${esc(b.id)}</span><span><b>${esc(b.title)}</b><small>${esc(b.authors)} · ${esc(b.edition)}</small></span></summary><div>${b.topics.map(row=>`<p><b>${esc(row[0])}.</b> ${esc(row[1])}</p>`).join("")}<p class="muted">${esc(b.pdf)} ${b.url?link(b.url,"Mở nguồn chính thức ↗"):""}</p></div></details>`).join("");
}
function listingFiles(files,prefix){return `<div class="row">${Object.keys(files).filter(x=>!x.startsWith(".")&&!x.includes("__pycache__")).map(x=>`<button class="secondary" data-file="${esc(prefix+"|"+x)}">${esc(x)}</button>`).join("")}</div>`;}
function study(selected){
 const pending=window.HubReview.rows(),m=D.program.find(m=>m.id===selected)||D.program[0],e=state.evidence[m.id]||{};
 return page("Sổ học tập","Lưu điều đã tự làm, lỗi gặp phải và bằng chứng cho từng học phần. Có thể xuất ghi chú Markdown để mở trong Obsidian.")+
 `<div class="panel"><h2>Câu cần ôn</h2>${pending.length?pending.map(p=>{const q=reviewTarget(p.key);return `<p>${link(q.url,q.label)} <small>${p.correctDays?"Đã đúng một ngày. Ôn tiếp vào ngày khác.":"Đã trả lời sai. Hãy thử lại."}</small></p>`;}).join(""):"<p>Chưa có câu nào trong hàng ôn. Câu trả lời sai sẽ quay lại cho đến khi bạn làm đúng vào hai ngày khác nhau.</p>"}</div>
 <section class="panel"><h2>Nhật ký thực hành</h2><label for="notes">Dự đoán, kết quả, nguyên nhân sai và lần thử kế tiếp</label><textarea id="notes" rows="5" placeholder="Tôi dự đoán… Sau khi đổi mẫu số, tôi thấy…">${esc(state.notes)}</textarea><div class="row"><button id="notes-save" class="btn">Lưu ghi chú</button><button id="notes-export" class="secondary">Xuất Markdown ↓</button><span id="note-status" role="status" class="muted"></span></div></section>
 <section class="panel"><h2>Minh chứng hoàn thành</h2><label for="mchoose">Học phần</label> <select id="mchoose">${D.program.map(x=>`<option value="${x.id}" ${m.id===x.id?"selected":""}>${esc(x.id+" · "+x.title)}</option>`).join("")}</select><p>Chấm mỗi tiêu chí từ 0 đến 2. Mức 2 nghĩa là bạn có thể giải thích và lặp lại trên dữ liệu mới. Cần tổng ít nhất 8/10, hai mục đầu đều từ 1 trở lên.</p>
 <form id="rubric"><div class="scroll"><table><tr><th>Tiêu chí</th><th>Tự chấm</th></tr>${D.rubric.map((c,i)=>`<tr><td><label for="r${i}">${esc(c)}</label></td><td><select id="r${i}" name="r${i}" required><option value="">—</option>${[0,1,2].map(v=>`<option value="${v}" ${e.scores?.[i]===v?"selected":""}>${v}</option>`).join("")}</select></td></tr>`).join("")}</table></div>
 <label for="proof">Minh chứng và kết quả khi thay đầu vào</label><textarea id="proof" required rows="2" placeholder="Tên tệp hoặc liên kết, dữ liệu đã đổi và kết quả quan sát">${esc(e.proof||"")}</textarea><button class="btn">Ghi nhận minh chứng</button> <span class="feedback" id="rubric-msg" role="status"></span></form></section>`;
}
function asNote(){const items=Object.entries(state.evidence).map(([id,e])=>`## ${id}\n\n${e.proof}\n\nĐiểm tự chấm: ${e.scores.join(" + ")} / 10.`);const r=window.HubReview.rows().map(p=>"- "+reviewTarget(p.key).label);return "# Nhật ký Bioinformatics Learning Hub\n\n"+state.notes+"\n\n"+items.join("\n\n")+"\n\n## Câu cần ôn\n\n"+(r.join("\n")||"Chưa có.")+"\n";}
function attachStudy(){
 const notes=document.getElementById("notes"),status=document.getElementById("note-status");
 notes.oninput=()=>{state.notes=notes.value;save();status.textContent=memoryOnly?"Đang giữ trong phiên. Xuất Markdown để lưu.":"Đã lưu trên trình duyệt này.";};
 document.getElementById("notes-save").onclick=()=>notes.oninput();document.getElementById("notes-export").onclick=()=>{state.notes=notes.value;save();download("Nhat-ky-tin-sinh.md",asNote(),"text/markdown;charset=utf-8");};
 const sel=document.getElementById("mchoose");sel.onchange=()=>location.hash="#study/"+sel.value;
 document.getElementById("rubric").onsubmit=ev=>{ev.preventDefault();const scores=D.rubric.map((x,i)=>+document.getElementById("r"+i).value),proof=document.getElementById("proof").value.trim(),msg=document.getElementById("rubric-msg");if(!proof){msg.textContent="Bổ sung tên sản phẩm và một kết quả trên đầu vào mới.";return;}if(scores[0]===0||scores[1]===0||scores.reduce((a,b)=>a+b,0)<8){delete state.evidence[sel.value];save();msg.textContent="Chưa đạt ngưỡng. Mở chặng liên quan và làm bài đổi dữ liệu trước khi chấm lại.";return;}state.evidence[sel.value]={scores,proof};save();msg.textContent=memoryOnly?"Đã ghi trong phiên. Hãy xuất Markdown để lưu.":"Đã lưu minh chứng tự đánh giá.";};
}
function render(initial=false){
 const [raw,arg]=(location.hash.slice(1)||"home").split("/"),screen=screenName[raw]?raw:"home";
 document.title=screenName[screen]+" · Bioinformatics Learning Hub";
 document.querySelectorAll("nav a").forEach(n=>{if(n.dataset.screen===({coverage:"books",drill:"course",terms:"course",lecture:"course",map:"course",exam:"course",unit:"course",bridges:"course",cases:"lab"}[screen]||screen))n.setAttribute("aria-current","page");else n.removeAttribute("aria-current");});
 const idx=/^[012]$/.test(arg||"")?+arg:0;
 const view={coverage:()=>catalogPage(arg),drill:()=>drillPage(arg),home:desk,terms:glossaryPage,lecture:()=>lecturePage(arg),projects:()=>projectsPage(arg),exam:()=>examPage(arg),course:()=>coursePage(arg),map:()=>map(arg),unit:()=>units(arg),books:()=>books(arg),study:()=>study(arg),lab:()=>`<div class="row" style="margin-bottom:1rem">${link("#cases","Hồ sơ dữ liệu thật →")}</div>`+window.HubLab.render(idx),cases:()=>casePage(arg),bridges:()=>page("Bài bắc cầu","Sáu bài ngắn để sửa một khoảng trống trước khi quay lại học phần đang học.")+`<div class="panel">${md(D.bridges)}</div>`};
 if((screen==="course"||screen==="lecture")&&titles.has(arg)){state.lastCourse=arg;save();}
 main.innerHTML=view[screen]();
 attachStudio();
 attachLecture();
 if(screen==="drill")attachDrill(arg);
 if(screen==="projects")attachExperiment(arg);
 if(screen==="coverage")attachCatalog();
 if(screen==="terms")attachGlossary();
 if(screen==="lab"){state.last=idx;save();window.HubLab.attach(idx);}
 if(screen==="study")attachStudy();
 main.querySelectorAll("[data-file]").forEach(b=>b.onclick=()=>{const [set,...rest]=b.dataset.file.split("|");const path=rest.join("|"),file=(set==="case"?D.caseFiles:set==="protein"?D.proteinFiles:D.labFiles)[path];if(file!==undefined)download(path.split("/").pop(),file);});
 if(!initial){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"});}
 if(screen==="map"&&arg?.match(/^M\d{2}$/))document.getElementById("mod-"+arg)?.scrollIntoView();
 if(screen==="lecture" && /^definition-\d+-\d+$/.test(location.hash.split("/")[2]||"")){
  requestAnimationFrame(()=>{const term=document.getElementById(location.hash.split("/")[2]);if(term){(term.closest("p,li,td,th,h3")||term).scrollIntoView({block:"center"});term.querySelector("button")?.focus({preventScroll:true});}});
 }
 if(screen==="books"&&arg)document.getElementById("book-"+arg)?.scrollIntoView();
}
document.querySelector(".skip").addEventListener("click",event=>{event.preventDefault();main.focus();});
window.addEventListener("hashchange",()=>render());render(true);
})();
