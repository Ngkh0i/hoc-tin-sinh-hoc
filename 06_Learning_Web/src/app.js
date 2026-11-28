(function makeApp(){
"use strict";
const D=window.Data, expansion=window.courseExpansion;
D.exams.push(...expansion.exams);
const expandedById=new Map(expansion.chapters.map(c=>[c.id,c]));
for(const chapter of expansion.chapters){
 D.program.push(chapter);D.concepts[chapter.id]=[];
 D.workshops.push({id:chapter.id,question:chapter.question});
}
const rById=new Map(expansion.rUnits.map(u=>[u.id,u]));
function loadedChapter(id){return expandedById.has(id)||rById.has(id)?Boolean(window.courseChapters[id]):typeof D.lectures[id]==="string";}
for(const [book,rows] of Object.entries(expansion.citations)){
 for(const row of D.bookChapters[book]){
  const added=rows[row.chapter]||[];
  if(added.length){
   row.cited=[...new Set([...row.cited,...added])].sort();
   row.units=[...new Set([...row.units,...added])].sort();row.status="Có dẫn trong bài";
  }
 }
}
const main=document.getElementById("main");
const screenName={"chuong-trinh":"Chương trình theo sách","sach-r":"Thực hành R","doc-sau":"Đọc sâu từ sách","hoc-thu":"Học thử chuyên sâu",workshop:"Phiếu luyện",calendar:"Lịch học",coverage:'Mục lục đối chiếu',drill:'Bài chuyển chương',terms:"Tra khái niệm",lecture:"Bài giảng chuyên sâu",projects:"Xưởng đồ án",home:"Bàn học",exam:"Tự kiểm tra",course:"Lộ trình",map:"Ngân hàng bài tập",lab:"Phòng thực hành",study:"Sổ học tập",books:"Giáo trình",unit:"Chặng kỹ năng",cases:"Hồ sơ ứng dụng",bridges:"Bài bắc cầu"};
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
function colabLink(path, label, cell="") {
 const route = path.split("/").map(encodeURIComponent).join("/");
 return `<a class="secondary" target="_blank" rel="noopener noreferrer" href="https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/${route}${cell?"#scrollTo="+encodeURIComponent(cell):""}">${esc(label)}</a>`;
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
const stages=expansion.parts.map(p=>({...p,first:p.start,start:"HP"+String(p.start).padStart(2,"0"),range:"HP"+String(p.start).padStart(2,"0")+"–HP"+String(p.end).padStart(2,"0"),name:"Phần "+p.numeral+" · "+p.level+" · "+p.name}));
function plate(){
 const strand=(seq)=>`<div class="strand" aria-label="${seq}">${Array.from(seq,b=>`<span class="nt-${b}">${b}</span>`).join("")}</div>`;
 return `<figure class="plate"><figcaption><b>HÌNH 01</b><span>DNA · RNA</span></figcaption><h3>Đọc theo chiều nào?</h3><div class="direction">Mạch khuôn DNA &nbsp; 3′ → 5′</div>${strand("TACCGT")}<div class="direction">RNA được tổng hợp &nbsp; 5′ → 3′</div>${strand("AUGGCA")}<div class="plate-foot"><span>Bắt cặp bổ sung</span><a href="#lecture/HP02">Xem HP02 →</a></div></figure>`;
}
function desk(){
 const previous=titles.has(state.lastCourse)?state.lastCourse:"HP01";
 const ready=c=>c.prereq.every(k=>state.evidence[k])&&(!c.prerequisiteOptions||c.prerequisiteOptions.some(g=>g.every(k=>state.evidence[k])));
 const nextOpen=D.program.find(c=>!state.evidence[c.id]&&ready(c));
 const last=state.evidence[previous]&&nextOpen?nextOpen.id:previous,current=titles.get(last);
 const done=D.program.filter(x=>state.evidence[x.id]).length;
 return `<section class="hero"><div class="hero-copy"><p class="eyebrow">Bioinformatics Learning Hub</p><h1>Bàn học <span class="keep">Tin sinh học</span></h1><p>Đi từ một bản ghi DNA đến một kết luận có thể kiểm tra. Mỗi học phần có một phép tính tay, một bài đổi dữ liệu và mã để chạy lại.</p><div class="row">${link("#lecture/"+last,(state.evidence[previous]&&nextOpen?"Học phần kế · ":state.lastCourse?"Học tiếp ":"Bắt đầu ")+last+" →","btn")}${link("#course","Xem lộ trình")}${link("#calendar","Lịch học 12 / 24 tuần")}</div></div>${plate()}</section>
 <div class="strip"><span><b>${D.program.length}</b> học phần</span><span><b>24</b> bài ứng dụng</span><span><a href="#projects">24 đồ án lớn</a></span><span><b>${done}/${D.program.length}</b> học phần đã ghi minh chứng</span></div>
 <section class="desk-tools"><a href="#chuong-trinh"><b>Chương trình 24 chương</b><span>Học từng bài theo sách, từ TS001 đến TS240 →</span></a><a href="#drill/${last}/1"><b>Luyện theo bước</b><span>Đối chiếu dự đoán và dữ kiện của ${last} →</span></a><a href="#projects"><b>Xưởng đồ án</b><span>Từ câu hỏi đến báo cáo tái lập →</span></a><a href="#coverage"><b>Tra theo mục lục sách</b><span>Tìm chương và điểm đọc ở từng giáo trình →</span></a></section>
 ${sec("Sáu phần của lộ trình","#course","Xem các học phần")}<div class="cards">${stages.map(s=>`<a class="card" href="#lecture/${s.start}"><b class="tag">${s.range}</b><h3>${esc(s.name)}</h3><p>${esc(s.goal)}</p><span class="more">Vào ${s.start} →</span></a>`).join("")}</div>
 ${sec("Hôm nay học gì?","#study","Mở sổ câu sai")}<div class="grid2"><section class="panel"><span class="tag">${last} · ${workshops.get(last).minutes?workshops.get(last).minutes+" phút gợi ý":"Chuyên đề thực hành"}</span><h3>${esc(current)}</h3><p>${esc(workshops.get(last).question)}</p>${link("#lecture/"+last,"Vào bài học","btn")}</section><section class="panel"><span class="tag">Dữ liệu thực · GSE52778</span><h3>Khi số đếm giảm mà CPM tăng</h3><p>Ghép mẫu theo dòng tế bào. Tìm một gene đảo chiều sau khi tính lại theo độ sâu thư viện.</p>${link("#cases/airway","Xem dữ liệu và mã")}</section></div>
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
 <section class="panel" id="workshop-practice"><p class="eyebrow">Đổi dữ liệu</p><h2>Tự giải một trường hợp mới</h2><p>${inline(w.practice.prompt)}</p>${transferForm(id)}<details><summary>Gợi ý khi mắc kẹt</summary><p>${inline(w.practice.hint)}</p></details><details><summary>Đối chiếu lời giải</summary><p>${inline(w.practice.answer)}</p></details></section>
 <section class="panel" id="workshop-quiz"><h2>Kiểm tra cách hiểu</h2>${practiceQuiz(w.quiz,"studio-"+id)}${id==="HP02"?rcForm():""}</section>
 <section class="panel"><p class="eyebrow">Thực hành có mã</p><h2>Chạy và kiểm lại kết quả</h2><p>Ghi dự đoán trước khi chạy. Đổi một đầu vào, giữ lại ô kiểm tra của ví dụ gốc và thêm một phép kiểm cho kết quả mới.</p><details class="lesson-code"><summary>Xem mã Python của ví dụ</summary><pre><code>${esc(w.code)}</code></pre></details><div class="row"><button class="btn" data-notebook="${id}">Tải notebook ${id} ↓</button><button data-python="${id}">Tải mã .py</button>${colabLink("04_Practical_Labs/"+notebooks,"Chạy "+id+" trên Colab ↗")}${id==="HP10"?`<button data-r-script>Tải bài R ↓</button>`:""}</div><p class="legend">Trên Colab, chọn Runtime → Run all để chạy từ đầu. Tệp <code>${notebooks}</code> cũng mở được bằng Jupyter trên máy.</p></section>
 <section class="panel"><h2>Điều kiện đi tiếp</h2><p><b>Sản phẩm cần nộp.</b> ${esc(c.task)}</p><div class="note"><b>Tự đối chiếu</b><p>${esc(c.gate)}</p></div><p><b>Nếu còn vướng.</b> ${esc(c.repair)}</p><p>${esc(w.next)}</p><div class="row">${link("#study/"+id,"Ghi minh chứng","btn")}${id==="HP01"?link("#lab/0","Mở lab FASTA"):id==="HP13"||id==="HP18"||id==="HP15"||id==="HP16"?link((id==="HP15"||id==="HP16")?"#cases/protein":id==="HP13"?"#cases/airway":"#cases","Mở dữ liệu thật"):""}</div></section>
 <details class="sheet"><summary>Bài luyện, nguồn đọc và học phần dùng kết quả này</summary><div><p><b>Bài luyện</b></p><div class="row">${exerciseLinks}${c.units.map(k=>link("#unit/"+k,k,"pill")).join("")}</div><p><b>Nguồn học</b></p><p>${inline(w.reading)}</p><div class="row">${c.sources.map(k=>link("#books/"+k,k,"pill")).join("")}</div><p><b>Học phần dùng kết quả</b></p><div class="row">${later.length?later.map(x=>link("#course/"+x.id,x.id,"pill")).join(""):"Dùng bộ hồ sơ để tái lập dự án tổng hợp."}</div></div></details>
 <div class="next"><div class="row">${link("#course","← Lộ trình")}${idx<D.program.length-1?link("#course/"+D.program[idx+1].id,"Tiếp theo · "+D.program[idx+1].id+" →"):link("#study/HP18","Hoàn tất hồ sơ")}</div></div>`;
}
function courseIndex(){
 return page("Lộ trình 45 học phần","Đi theo thứ tự gợi ý hoặc mở một học phần để xem kiến thức đầu vào, bài chuyển giao và tiêu chí đạt.","Chương trình Tin sinh học")+`<div class="tabs">${link("#calendar","Lịch 12 hoặc 24 tuần","btn")}${link("#coverage","Mục lục đối chiếu")}${link("#terms","Tra khái niệm")}${link("#projects","24 đồ án lớn")}${link("#map","24 bài ứng dụng")}${link("#unit","14 chặng kỹ năng")}${link("#bridges","6 bài bắc cầu")}</div><details class="sheet"><summary>Chọn nhánh cho báo cáo tổng hợp HP18</summary><div><p><b>Điểm gặp nhau.</b> Cả hai nhánh cần HP10 để nhận ra đơn vị lặp và HP17 để một người khác chạy lại kết quả.</p><p><b>Nhánh RNA-seq.</b> Đi qua HP07–HP08 rồi HP10–HP11. Sau HP13, mang bảng đếm cùng metadata bốn cặp mẫu sang HP17 và HP18. Đầu ra gồm bảng kết quả theo contrast, đồ thị và một giới hạn do thiết kế lấy mẫu.</p><p><b>Nhánh protein.</b> Từ HP05 và HP08 đi đến HP09 và HP15. Kết hợp với thống kê HP10 để làm HP16. Bàn giao phép chia theo họ, dự đoán từng trường hợp và hai lỗi giải thích được ở HP18.</p><div class="row">${link("#course/HP13","HP13 · RNA-seq")}${link("#course/HP16","HP16 · Mô hình protein")}${link("#course/HP18","Rubric HP18")}</div></div></details>`+
 stages.map((s,i)=>`<section>${sec(s.name,"#exam/"+(i+1),"Tự kiểm tra phần "+s.numeral)}<p class="muted">${s.goal}</p>${D.program.slice(s.first-1,s.end).map(c=>`<a class="course-row" href="#lecture/${c.id}"><span class="tag">${c.id}</span><strong>${esc(c.title)}</strong><small>${state.evidence[c.id]?"Đã có minh chứng":workshops.get(c.id).minutes?workshops.get(c.id).minutes+" phút":"Mở chuyên đề"} →</small></a>`).join("")}</section>`).join("");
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
 const numeric=/^numeric-(HP\d{2})$/.exec(key);
 if(numeric&&expandedById.has(numeric[1]))return {label:numeric[1]+" · Phép tính chuyển bài",url:"#lecture/"+numeric[1]+"/chapter-checkpoint"};
 const recall=/^recall-(HP\d{2})-(\d+)$/.exec(key);
 if(recall)return {label:recall[1]+" · "+(recallItems(recall[1])[Number(recall[2])]?.q||"Ôn lại dữ kiện"),url:"#lecture/"+recall[1]+"/"+key};
 const drill=/^drill-(HP\d{2})-([123])$/.exec(key);
 if(drill && D.drills[drill[1]])return {label:drill[1]+" · "+D.drills[drill[1]].steps[Number(drill[2])-1].title,url:"#drill/"+drill[1]+"/"+drill[2]};
 const old=window.HubLab.questions[key];if(old)return {label:old.label,url:"#lab/"+old.lab};
 if(key==="strand-hp02")return {label:"Chiều mạch khuôn · HP02",url:"#workshop/HP02"};
 if(key.startsWith("transfer-")&&titles.has(key.slice(9)))return {label:"Bài đổi dữ liệu · "+key.slice(9),url:"#workshop/"+key.slice(9)};
 if(key.startsWith("studio-")&&titles.has(key.slice(7))){const id=key.slice(7);return {label:id+" · "+titles.get(id),url:"#workshop/"+id};}
 for(const [i,e] of D.exams.entries()){const q=e.questions.find(x=>x.key===key);if(q)return {label:q.id+" · "+q.prompt,url:"#exam/"+(i+1)};}
 return {label:key,url:"#course"};
}
function examPage(arg){
 const slot=Number(arg);const idx=Number.isInteger(slot)&&slot>=1&&slot<=D.exams.length?slot:1;
 const e=D.exams[idx-1];
 return page(e.title,e.instruction,"Tự kiểm tra · phần "+idx+"/"+D.exams.length)+`<div class="tabs">${D.exams.map((v,i)=>link("#exam/"+(i+1),v.title,i+1===idx?"pill active":"pill")).join("")}</div><form id="exam-form" data-exam="${idx}">${e.questions.map((q,j)=>`<section class="panel"><fieldset class="quizbox"><legend>${j+1}. ${esc(q.prompt)}</legend><div class="answer-choices">${q.options.map((s,k)=>`<label><input type="radio" name="${q.key}" value="${k}" required>${esc(s)}</label>`).join("")}</div><p class="exam-result" data-result="${q.key}"></p></fieldset></section>`).join("")}<button class="btn">Chấm đề</button> <span role="status" id="exam-score"></span></form>`;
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
 main.querySelectorAll("[data-notebook]").forEach(button=>{
  const name=D.notebooks[button.dataset.notebook].name, anchor=document.createElement("a");
  anchor.href="../04_Practical_Labs/"+encodeURIComponent(name);anchor.download=name;anchor.className=button.className;
  anchor.dataset.notebookFile=button.dataset.notebook;anchor.textContent=button.textContent;button.replaceWith(anchor);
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
  const disclosure=/^<details><summary>([^<>]+)<\/summary>\s*$/.exec(line);
  if(disclosure){
   const body=[];let depth=1;
   while(i<lines.length&&depth){const value=lines[i++];if(/^<details><summary>/.test(value))depth++;if(/^<\/details>\s*$/.test(value))depth--;if(depth)body.push(value);}
   out.push('<details class="sheet"><summary>'+format(disclosure[1])+'</summary><div>'+richBody(body.join("\n"),ctx)+'</div></details>');
   continue;
  }
  if(/^(```|~~~)/.test(line)){
   const marker=line.slice(0,3),lang=line.slice(3).trim(),code=[];
   while(i<lines.length&&!lines[i].startsWith(marker))code.push(lines[i++]);
   i++;
   out.push(`<div class="code-block">${lang?`<span class="tag">${esc(lang)}</span>`:""}<pre><code>${esc(code.join("\n"))}</code></pre>${ctx && "pythonIndex" in ctx && lang==="python" ? codeCellLink(ctx.id,ctx.pythonIndex++):""}</div>`);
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
 const id=titles.has(arg)?arg:"HP01";
 if(expandedById.has(id))return expandedLecture(window.courseChapters[id]);
 const parts=splitChapter(D.lectures[id]),ctx={id,pythonIndex:0};
 const project=allProjects().filter(p=>p.units.includes(id));
 const f=D.illustrations[id],bookTag="(book:"+f.book+":"+f.page+")";
 let figPos=parts.findIndex(s=>s.body.includes(bookTag));if(figPos<=0)figPos=1;
 const next=D.program[D.program.findIndex(c=>c.id===id)+1];
 const toc=parts.slice(1).map((part,i)=>`<button type="button" data-section="reading-${i+1}">${esc(part.title)}</button>`).join("");
 return lectureHeading(id)+
 `<div class="lesson-actions"><button class="btn" data-section="lab-companion">Thực hành có hướng dẫn</button>${link("#workshop/"+id,"Phiếu luyện và chấm bài")}${link("#calendar","Lịch học")}<details class="how-to"><summary>Cách học bài này</summary><div><ol><li>Đọc hình dẫn nhập, rồi chọn một mục bên trái. Tra thuật ngữ và mở chương nền ở lề bài.</li><li>Dự đoán bằng tay trước khi mở ô mã. Chạy ô đó trên Colab, đổi một đầu vào và giải thích kết quả mới.</li><li>Ôn lại dữ kiện, hoàn thành bài chuyển chương và lưu một minh chứng. Quay lại câu còn vướng vào ngày hôm sau.</li></ol></div></details></div>
 <div class="reader-grid lecture-layout"><aside class="reader-rail"><h2>Mục lục</h2>${chapterChooser(id)}<nav aria-label="Mục lục học phần"><button data-section="bridge-lesson">Kiến thức nền và hình dẫn nhập</button><button data-section="sources-guide">Dữ liệu và công cụ</button>${toc}<button data-section="lab-companion">Thực hành cùng code</button><button data-section="recall-deck">Ôn lại dữ kiện</button><button data-section="chapter-checkpoint">Tự kiểm cuối bài</button></nav></aside>${referenceRail(id)}<div class="reader-body">${bridgeLesson(id)}${learnerBridge(id)}${sourceGuide(id)}<div class="reading-intro">${richBody(parts[0].body,ctx)}</div>
 <details class="sheet"><summary>Tra từ khóa ngay trong bài</summary><div class="toc" id="terms-list"></div><div>${link("#terms","Tra thuật ngữ của toàn khóa")}</div></details>
 ${parts.slice(1).map((part,i)=>{const n=i+1,html=richBody(part.body,ctx),figure=figPos===n?bookFigure(id):"";
 return /^(Lời giải|Đáp án|Gợi ý giải)/i.test(part.title)?`<details class="sheet" id="reading-${n}"><summary>${esc(part.title)} · mở sau khi tự làm</summary><div>${html}</div></details>`:`<section id="reading-${n}" class="reading-section"><h2>${esc(part.title)}</h2>${html}${figure}</section>`;}).join("")}
 ${conceptCard(id)}${additionalFigure(id)}${lessonSources(id)}${labCompanion(id)}${recallDeck(id)}<div id="chapter-checkpoint">${chapterDoor(id)}</div><div class="panel"><h2>Dùng kết quả ở đồ án lớn</h2><div class="row">${project.map(p=>link("#projects/"+p.id,p.id+" · "+p.title)).join("")}</div></div>
 <div class="next"><div class="row">${link("#workshop/"+id,"Làm bài và chấm kết quả","btn")}${next?link("#lecture/"+next.id,"Đọc tiếp "+next.id+" →"):link("#projects","Xem 24 đồ án lớn")}</div></div>
 </div></div>`;
}
function projectsPage(id){
 const project=D.majorProjects.find(p=>p.id===id);
 const extension=allProjects().find(p=>p.id===id);
 return project?projectReader(project):extension?extensionProjectPage(extension):projectShelf();
}
function attachLecture(){
 setupReadingRail();
 function showSection(id){
  const el=document.getElementById(id);if(!el)return;
  const enclosing=el.closest("details");if(enclosing)enclosing.open=true;
  el.setAttribute("tabindex","-1");el.focus({preventScroll:true});el.scrollIntoView({block:"start",behavior:"instant"});
 }
 const unit=location.hash.split("/")[1]||"HP01";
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
   (sourceChapter(id)?.terms||[]).forEach((t,i)=>{if(fold(id+" "+t.term).includes(query)){hits.push(link("#lecture/"+id+"/concept-new-"+i,t.term+" · ví dụ","pill"));count++;}});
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
 ${learnerBridge(id)}<details class="sheet"><summary>Gợi ý khi còn vướng</summary><div><p>${esc(step.hint)}</p></div></details><div id="drill-response" role="status" aria-live="polite"></div>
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
 ${chosen==="CGR"?rShelfLink():""}${bookLens(chosen)}${expandedBookIndex(chosen)}${D.bookChapters[chosen].map(ch=>`<section class="catalog-row" data-status="${esc(ch.status)}"><div class="chapter-loc">${esc(chosen==="MSMB"&&ch.chapter===0?"Mở đầu":"Ch. "+ch.chapter)}${ch.page&&ch.units.length?`<a href="${esc(D.shelf[chosen])}" target="_blank" rel="noopener">Ấn bản · tr. ${ch.page} ↗</a>`:ch.url?`<a href="${esc(ch.url)}" target="_blank" rel="noopener">Bản tác giả ↗</a>`:""}</div><div><h3>${esc(ch.title)}</h3><p>${esc(ch.question)}</p><p class="muted">${esc(ch.status)}${ch.cited.length?" · "+ch.cited.join(", "):""}</p><div class="row">${ch.units.map(id=>link("#lecture/"+id,id,"pill")).join("")}</div></div></section>`).join("")}</section></div>`;
}
function attachCatalog(){
 const sel=document.getElementById("catalog-mode");if(!sel)return;
 function filter(){let count=0;for(const row of main.querySelectorAll("[data-status]")){row.hidden=sel.value!=="Tất cả"&&sel.value!==row.dataset.status;if(!row.hidden)count++;}document.getElementById("catalog-count").textContent=count+" mục đang hiển thị.";}
 sel.onchange=filter;filter();
}
function projectShelf(){
 return page("Xưởng đồ án","Ở đây, bạn dùng dữ liệu để trả lời một câu hỏi sinh học. Mỗi đồ án luyện một quyết định: nên đếm gì, so với cái gì, hoặc kết luận được đến đâu.","24 đồ án nghiên cứu")+workshopExample()+
 `<div class="shelf-search"><label>Tìm theo câu hỏi hoặc mã đồ án<input type="search" id="project-query" placeholder="Ví dụ: FASTQ, rbcL, DA09"></label><label>Kiến thức liên quan<select id="project-hp"><option value="">Tất cả học phần</option>${D.program.map(c=>`<option value="${c.id}">${c.id} · ${esc(c.title)}</option>`).join("")}</select></label><span id="project-count" role="status"></span></div><div class="project-shelf">${allProjects().map(p=>`<a class="project-tile" data-project-card="${p.id}" href="#projects/${p.id}${expansion.practice[p.id]?"/tu-lam":""}"><figure><img src="${esc(expansion.practice[p.id]?"expanded/de-"+p.id+".svg":p.figure)}" alt="${esc(expansion.practice[p.id]?.title||p.title)}" loading="lazy"></figure><div><p class="eyebrow">${p.id}</p><h2>${esc(expansion.projectCards[p.id][1])}</h2><p>${esc(expansion.practice[p.id]?.title||p.title)}</p><span class="project-read">Hiểu ý nghĩa và mở đề →</span></div></a>`).join("")}</div>`;
}
function projectReader(p){
 const parts=splitChapter(p.brief),nb=p.files.find(n=>n.startsWith(p.id)&&n.endsWith(".ipynb"));
 const path="../07_Research_Projects/"+encodeURIComponent(p.folder)+"/";
 const files=p.files.filter(x=>!x.endsWith(".png")&&x!=="DE-BAI.md");
 return projectOpening(p,p.title,p.question)+projectUnderstanding(p.id)+
 `<div class="row">${colabLink("colab/"+p.id+".ipynb","Chạy "+p.id+" trên Colab ↗")}<a class="btn" href="${esc(p.zip)}" download>Tải dữ liệu và mã (.zip) ↓</a>${nb?`<a class="secondary" href="${path+encodeURIComponent(nb)}" download>Tải notebook ↓</a>`:""}</div>
 <div class="project-cover"><div><p class="eyebrow">Sản phẩm bàn giao</p><h2>${esc(p.product)}</h2><div class="row">${p.units.map(id=>link("#lecture/"+id,id,"pill")).join("")}</div></div><img src="${path}quy-trinh.png" alt="Sơ đồ phương pháp của ${esc(p.title)}"></div>
 <div class="reader-grid"><aside class="reader-rail"><h2>Trong đồ án</h2><nav aria-label="Các phần đồ án"><button data-section="project-opening">Ý nghĩa đồ án</button><button data-section="project-understanding">Tự giải thích</button>${parts.slice(1).map((s,i)=>`<button type="button" data-section="project-part-${i}">${esc(s.title)}</button>`).join("")}<button data-section="guided-project">Thực hiện từng công đoạn</button><button data-section="project-experiment">Đổi điều kiện và kiểm lại</button><button data-section="project-files">Tệp và notebook</button></nav></aside><article class="reader-body">${learnerBridge(p.id)}${guidedProject(p.id)}<div class="reading-intro">${richBody(parts[0].body,p)}</div>${parts.slice(1).map((s,i)=>`<section class="reading-section" id="project-part-${i}"><h2>${esc(s.title)}</h2>${richBody(s.body,p)}</section>`).join("")}${sensitivityPanel(p)}<section class="panel" id="project-files"><h2>Tệp và notebook</h2><p>Tải và giải nén cả gói khi chạy trên máy. Nút chạy trên Colab mở đúng notebook. Chọn Runtime → Run all để tải dữ liệu và kiểm mã SHA256 của gói.</p><div class="row">${files.map(n=>`<a class="pill" href="${path+encodeURIComponent(n)}" download>${esc(n)} ↓</a>`).join("")}</div></section></article></div>`;
}

matchMedia("(max-width:800px)").addEventListener("change",event=>{
 const list=main.querySelector(".lecture-layout .rail-fold");
 if(list)list.open=!event.matches;
});
matchMedia("(max-width:1050px)").addEventListener("change",event=>{
 const side=main.querySelector(".lecture-layout .margin-fold");
 if(side)side.open=!event.matches;
});
let sectionWatcher=null;
function setupReadingRail(){
 attachFigureReader();
 sectionWatcher?.disconnect();sectionWatcher=null;
 const rail=main.querySelector(".reader-rail"),nav=rail?.querySelector("nav");
 if(!rail||!nav)return;
 if(rail.closest(".lecture-layout")||matchMedia("(max-width:800px)").matches){
  const list=document.createElement("details"),summary=document.createElement("summary");
  summary.textContent=rail.querySelector("h2").textContent;list.className="rail-fold";list.append(summary);
  const heading=rail.querySelector("h2");heading.remove();rail.append(list);list.append(nav);
  list.open=!matchMedia("(max-width:800px)").matches||Boolean(main.querySelector(".drill-grid"));
  nav.addEventListener("click",e=>{if(matchMedia("(max-width:800px)").matches&&e.target.closest("button[data-section]"))list.open=false;});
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


const notebookRoot="../";
function allProjects(){
 return [...D.majorProjects,...(window.studyProjects||[]),...expansion.projects];
}
function lectureHeading(id){
 const n=Number(id.slice(2));
 return `<header class="lesson-heading"><div><div class="breadcrumbs"><a href="#course">Lộ trình</a><span aria-hidden="true">/</span>${esc(stages.find(s=>s.first<=n&&n<=s.end).name)}</div>
 <p class="eyebrow">${id} · Bài giảng chuyên sâu</p><h1>${esc(titles.get(id))}</h1><p class="opening-question">${esc(workshops.get(id).question)}</p></div><div class="lesson-sequence"><span>Học phần</span><b>${id.slice(2)}<small> / ${D.program.length}</small></b></div></header>`;
}
function chapterChooser(id){
 return readingDirectory(id)+`<label class="chapter-select">Chuyển học phần<select data-switch-hp>${D.program.map(x=>`<option value="${x.id}" ${x.id===id?"selected":""}>${x.id} · ${esc(x.title)}</option>`).join("")}</select></label>`;
}
function hpPills(ids){return (ids||[]).map(k=>link("#lecture/"+k,k+" · "+titles.get(k),"prereq-link")).join("");}
function sourceChapter(id){
 const c=expandedById.get(id);return c?{terms:c.concepts,recall:c.recall.map(x=>({question:x.q,answer:x.a})),diagram:{image:"expanded/"+id+".svg",alt:c.figure.alt||c.figure.caption}}:window.studySources?.chapters?.[id];
}
function chapterNoteIndex(){
 const notes=Object.entries(state.chapterNotes||{}).filter(([k,v])=>titles.has(k)&&v.trim()).sort(([a],[b])=>a.localeCompare(b));
 if(!notes.length)return "";
 return '<section class="panel"><h2>Ghi chú bên lề bài giảng</h2>'+notes.map(([k,v])=>'<article><h3>'+link("#lecture/"+k+"/chapter-note",k+" · "+titles.get(k),"")+'</h3><p style="white-space:pre-wrap">'+esc(v)+'</p></article>').join("")+'</section>';
}
function referenceRail(id){
 const course=D.program.find(c=>c.id===id),current=sourceChapter(id);
 return `<aside class="margin-rail" aria-label="Tra cứu và ghi chú theo học phần"><details class="margin-fold" open><summary>Tra cứu bên bài</summary>
 <div class="margin-body"><label for="lookup-word">Khái niệm trong bài</label><select id="lookup-word">${(current?.terms||[]).map((t,i)=>`<option value="${i}">${esc(t.term)}</option>`).join("")}</select>
 <div class="term-slip" id="lookup-explain" aria-live="polite"></div>
 ${current?.diagram?`<details class="side-figure"><summary>Minh họa của bài</summary><img src="${esc(current.diagram.image)}" alt="${esc(current.diagram.alt)}" loading="lazy"><button data-section="bridge-lesson">Đọc chú giải dưới hình</button></details>`:""}
 ${rForCourse(id)}<h3>Nền cần gọi lại</h3>${hpPills(course.prereq)||'<button class="prereq-link" data-section="bridge-lesson">Bản ghi, trình tự và nguồn</button>'}
 ${(course.prerequisiteOptions||[]).map(ids=>`<div class="option-track">Nhánh tự chọn ${hpPills(ids)}</div>`).join("")}
 <details class="side-note"><summary>Ghi chú ${id}</summary><label for="chapter-note">Điều tôi muốn nhớ</label><textarea id="chapter-note" rows="4" placeholder="Ghi một ví dụ hoặc chỗ còn vướng…">${esc(state.chapterNotes?.[id]||"")}</textarea><small id="chapter-save" role="status">Lưu tại trình duyệt này.</small><a href="#study/${id}">Mở sổ và xuất Markdown →</a></details></div></details></aside>`;
}
function bridgeLesson(id){
 const info=sourceChapter(id);
 if(!info)return "";
 const {bridge,diagram}=info;
 return `<section class="bridge-intro" id="bridge-lesson"><p class="eyebrow">${esc(bridge.field)}</p><h2>Từ nền tảng đến câu hỏi của bài</h2><p>${esc(bridge.why)}</p>
 <figure class="bridge-figure"><img src="${esc(diagram.image)}" alt="${esc(diagram.alt||diagram.title)}" decoding="async"><figcaption><b>${esc(diagram.title)}.</b> ${esc(diagram.caption)}</figcaption></figure>
 <details class="concept-list"><summary>Giải thích ${info.terms.length} khái niệm qua ví dụ</summary><dl>${info.terms.map((t,i)=>`<dt id="concept-new-${i}">${esc(t.term)}</dt><dd>${esc(t.meaning)}<p>${esc(t.example)}</p></dd>`).join("")}</dl></details></section>`;
}
function sourceGuide(id){
 const info=sourceChapter(id);
 if(!info)return "";
 const tools=info.resourceIds.map(k=>window.studySources.resources[k]).filter(Boolean);
 return `<section id="sources-guide" class="source-guide"><h2>Dữ liệu và công cụ của bài</h2>${tools.map((r,i)=>`<details ${i===0&&Number(id.slice(2))<=5?"open":""}><summary>${esc(r.name)}</summary><div><p>${esc(r.what)}</p><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><p><b>Ghi vào sổ nguồn.</b> ${esc(r.record)}</p><p><b>Chỗ dễ nhầm.</b> ${esc(r.trap)}</p><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Mở ${esc(r.name)} ↗</a></div></details>`).join("")}
 ${["HP01","HP03","HP11"].includes(id)?formatBench(id):""}${bookPeerCase(id)}
 <details><summary>Đọc cùng giáo trình</summary><div>${ul(info.reading)}<div class="row">${info.bookIds.map(b=>link("#coverage/"+b,b,"pill")).join("")}</div></div></details></section>`;
}
const peerCases={
 HP04:{name:"Phân biệt tên nội bộ với nguồn truy xuất",datum:"Tệp mô phỏng có tiêu đề >A, theo sau bởi hai dòng AT và GC. Tệp FASTQ đi kèm có bốn base ACTG và chuỗi I5I+ theo Phred+33.",q:"Có bao nhiêu bản ghi FASTA? Chất lượng base cuối là bao nhiêu? Nên ghi gì ở cột accession của dữ liệu mô phỏng?",a:"Một bản ghi, bốn nucleotide. Ký tự cuối có mã ASCII 43 nên Q = 43 − 33 = 10. Ghi mã nội bộ A và ghi nguồn mô phỏng; để trường accession kho công khai trống. Nếu phân tích lại bản ghi công khai, lưu accession và phiên bản nếu nguồn có cung cấp, ngày truy xuất và dấu kiểm của tệp."},
 HP07:{name:"Một cạnh xuất hiện hai lần",datum:"Với chuỗi minh họa AATATA và k = 3, hãy trượt khung sang phải từng base và ghi từng 3-mer theo đúng vị trí.",q:"Cặp đỉnh nào phải nối bằng hai cạnh? Việc gộp chúng sẽ làm sai điều gì?",a:"Bốn cửa sổ là AAT, ATA, TAT, ATA. Từ tiền tố đến hậu tố dài hai base, ta có AA → AT, AT → TA, TA → AT và AT → TA. Hai lần đi AT → TA đại diện hai quan sát. Gộp thành một cạnh đơn mà bỏ số lần sẽ làm mất một cửa sổ trong phép dựng lại."},
 HP09:{name:"Một cột xuất hiện trong bao nhiêu mẫu bootstrap?",datum:"Bốn cột căn chỉnh có đúng một cột X đang quan tâm. Mỗi mẫu lặp lấy độc lập bốn cột, có hoàn lại, từ cùng bốn cột gốc.",q:"Tính xác suất ít nhất một lần lấy được X. Có thể ghi đó là độ hỗ trợ của một nhánh cây không?",a:"Mỗi lần tránh X có xác suất 3/4. Bốn lần đều tránh được có xác suất 81/256. Vậy ít nhất một lần có X là 175/256, xấp xỉ 68,36%. Muốn đo hỗ trợ nhánh phải dựng hoặc chấm cây trên từng mẫu và đếm số lần khôi phục phân hoạch. Các cột xung đột và cách xử lý hòa có thể đổi kết quả."},
 HP18:{name:"Đọc thanh sai số trong nghiên cứu trên cây",datum:"Hai nhóm có ba cây mỗi nhóm, ba lá mỗi cây. Người báo cáo chỉ đưa trung bình và SD. Các phép đo mô đã gộp, và bảng kết quả không lưu mã cây.",q:"Ở cấp cây có bao nhiêu đơn vị mỗi nhóm? Từ bảng gộp có tính lại được biến thiên giữa cây không?",a:"Nếu phân nhóm được thực hiện độc lập theo cây, mỗi nhóm có ba đơn vị thực nghiệm. Chín lá là chín mẫu con. Khi mất liên kết cây–lá, thường không thể khôi phục số đo của từng cây. Hãy yêu cầu sơ đồ phân nhóm, trường định danh, đơn vị của thanh sai số, số mẫu gộp và cách gộp. Trọng số khi gộp quyết định đại lượng mà giá trị của mẫu gộp đại diện."}
};
function bookPeerCase(id){
 const c=peerCases[id];if(!c)return "";
 return '<section class="paper-card"><p class="eyebrow">Bài phản biện liên ngành</p><h3>'+esc(c.name)+'</h3><p>'+esc(c.datum)+'</p><p><strong>'+esc(c.q)+'</strong></p><details><summary>Đối chiếu từng bước</summary><p>'+esc(c.a)+'</p></details></section>';
}
function bookLens(id){
 const b=window.studySources?.books?.find(b=>b.id===id);
 if(!b)return "";
 return `<section class="source-guide book-lens"><h3>Đọc sách này để làm gì?</h3><p>${esc(b.focus)}</p><p><b>Điểm đọc.</b> ${esc(b.locator)}</p><p>${esc(b.question)}</p><p>${esc(b.application)}</p><details><summary>Đọc hình và tự phản biện</summary><div><p>${esc(b.figurePrompt)}</p><details><summary>Đối chiếu cách đọc</summary><p>${esc(b.figureAnswer)}</p></details><p><b>Giới hạn.</b> ${esc(b.limitation)}</p><p><b>Đổi dữ liệu.</b> ${esc(b.transfer)}</p></div></details></section>`;
}
function codeCellLink(id,index){
 if(expandedById.has(id)){
  const cell=window.courseChapters[id]?.codeAnchors?.[index];
  return '<div class="code-action">'+colabLink("colab/"+id+".ipynb",cell?"Mở Colab tại ô đầu của ví dụ ↗":"Mở notebook và lời giải thích trên Colab ↗",cell)+'</div>';
 }
 const cell=D.notebooks[id].codeCells?.[index];
 return '<div class="code-action">'+colabLink("04_Practical_Labs/"+D.notebooks[id].name,"Mở ô mã này và phần giải thích trên Colab ↗",cell)+'</div>';
}
function labCompanion(id){
 const lab=window.studyPractice?.lessons[id],w=workshops.get(id);
 if(!lab)return "";
 return `<section id="lab-companion" class="lab-companion"><p class="eyebrow">${id} · Python / Colab</p><h2>${esc(lab.title)}</h2><p>${esc(lab.aim)}</p><ol class="lab-sequence"><li><b>Dự đoán trước khi chạy</b><p>${esc(lab.prediction)}</p></li><li><b>Đổi đầu vào</b><p>${esc(lab.intervention)}</p></li></ol><div class="row">${colabLink(lab.notebook,"Mở notebook tương tác ↗",lab.codeAnchor)}<a href="${notebookRoot}${esc(lab.notebook)}" download>Tải .ipynb ↓</a></div><details><summary>Đọc từng bước trong ô mã</summary>${ul(lab.trace||[])}</details><details><summary>Kết quả mẫu và cách giải thích</summary><p>${esc(lab.result)}</p><p>${esc(lab.explanation)}</p></details><details><summary>Xem thêm mã của ví dụ trong bài giảng</summary><pre><code>${esc(w.code)}</code></pre><div class="row">${colabLink("04_Practical_Labs/"+D.notebooks[id].name,"Chạy ví dụ bài giảng ↗")}<button data-notebook="${id}">Tải notebook đầy đủ</button></div></details></section>`;
}
function ownRecall(id){
 return [...(sourceChapter(id)?.recall||[]).map(x=>({q:x.question,a:x.answer})),...(window.studyPractice?.lessons[id]?.recall||[])];
}
function recallItems(id){
 const course=D.program.find(c=>c.id===id);
 const own=ownRecall(id).map(x=>({...x,origin:id}));
 const earlier=course?.prereq||[];
 const review=earlier.slice(-2).flatMap(k=>ownRecall(k).slice(0,1).map(x=>({...x,origin:k})));
 return [...own,...review];
}
function recallDeck(id){
 return `<section id="recall-deck" class="recall-deck"><h2>Nhớ lại trước khi nhìn đáp án</h2><p>Trả lời thành lời hoặc ghi phép tính. Sau khi đối chiếu, đánh dấu câu cần ôn. Sổ học tập giữ câu đó đến khi bạn nhớ đúng vào hai ngày khác nhau.</p>
 ${recallItems(id).map((x,i)=>`<details class="recall-card" id="recall-${id}-${i}"><summary><span>${esc(x.origin===id?"Bài này":"Ôn "+x.origin)}</span> ${esc(x.q)}</summary><div><p>${esc(x.a)}</p>${recallCode(x.origin,x.origin===id?i+1:1)}${x.origin!==id?link("#lecture/"+x.origin,"Đọc lại "+x.origin,""):""}<div class="row"><button data-recall="wrong">Cần ôn lại</button><button data-recall="right">Đã nhớ đúng</button><small role="status"></small></div></div></details>`).join("")}</section>`;
}
function guidedProject(id){
 const p=window.studyPractice?.projects?.[id];if(!p)return "";
 return `<section id="guided-project" class="guided-project"><p class="eyebrow">Thực hành có hướng dẫn</p><h2>Kiểm tra giả thuyết từng bước</h2><p>${esc(p.hypothesis)}</p><div class="project-priors">${hpPills(p.prior)}</div>
 ${p.guideNotebook?`<div class="row">${colabLink(p.guideNotebook,"Chạy bốn bước có giải thích trên Colab ↗")}<a href="${notebookRoot}${esc(p.guideNotebook)}" download>Tải hướng dẫn .ipynb ↓</a></div>`:""}${projectImage(p.figure.src,p.figure.alt,p.figure.caption)}<h3>Xuất xứ dữ liệu</h3>${p.sources.map(s=>`<p><b>${esc(s.name)}.</b> ${esc(s.use)} ${externalLink(s.url,"Mở nguồn")}</p>`).join("")}
 ${p.steps.map((s,i)=>`<details ${i===0?"open":""}><summary>${i+1}. ${esc(s.title)}</summary><div><p>${esc(s.action)}</p><pre><code>${esc(s.code)}</code></pre><p><b>Kết quả cần thấy.</b> ${esc(s.expected)}</p><p>${esc(s.why)}</p></div></details>`).join("")}
 <h3>Phản biện và bàn giao</h3><p>${esc(p.critique)}</p><p>${esc(p.deliverable)}</p>${(p.recall||[]).map(x=>`<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join("")}</section>`;
}
function externalLink(url,title){return /^https?:\/\//.test(url)?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`:"";}
function projectImage(src,alt,caption){return `<figure class="study-image"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(caption)}</figcaption></figure>`;}
function extensionProjectPage(p){
 const sections=[
 ["Câu hỏi và giả thuyết",`<p>${esc(p.abstract)}</p><blockquote>${esc(p.hypothesis)}</blockquote>`],
 ["Kiến thức nền",`<dl>${p.background.map(b=>`<dt><strong>${esc(b.term)}</strong></dt><dd>${esc(b.text)} ${link("#lecture/"+b.hp,b.hp,"")}</dd>`).join("")}</dl>`],
 ["Dữ liệu và nguồn",`<h3>${esc(p.source.name)}</h3><p>${esc(p.source.description)}</p>${externalLink(p.source.url,"Tra nguồn và phương pháp")}${(p.source.extra||[]).map(s=>externalLink(s[1],s[0])).join(" ")}`],
 ["Phương pháp",projectImage(p.workflow,"Quy trình của "+p.title,"Lần theo dữ liệu đầu vào, phép biến đổi và bước kiểm tra trước khi đọc kết quả.")+p.steps.map((s,i)=>`<details ${i===0?"open":""}><summary>${i+1}. ${esc(s.title)}</summary><div><p>${esc(s.action)}</p><p><b>Kiểm lại.</b> ${esc(s.check)}</p></div></details>`).join("")],
 ["Đổi điều kiện",`<p>${esc(Number(p.id.slice(2))>=13?p.challenge+" Chạy từ đầu notebook ở lần đầu. Khi đã đổi tham số, chạy lại từ ô đó xuống cuối.":"Dự đoán trước khi đổi tham số, sau đó đối chiếu tử số và mẫu số của kết quả.")}</p>${Number(p.id.slice(2))>=13?colabLink(p.notebook,"Đến ô thay tham số trên Colab ↗",p.id.toLowerCase()+(["DA16","DA22"].includes(p.id)?"-12":"-06")):link(p.lab||"study-projects/thu-nghiem.html#"+p.id,"Mở mô phỏng "+p.id+" →","btn")}`],
 ["Kết quả và cách đọc hình",projectImage(p.figure,"Kết quả tính được của "+p.title,p.results)+`<p>${esc(p.limitation)}</p>`],
 ["Phản biện và tiêu chí chấm",`<p>${esc(p.challenge)}</p><div class="scroll"><table><thead><tr><th>Tiêu chí</th><th>Điểm</th></tr></thead><tbody>${p.rubric.map(r=>`<tr><td>${esc(r.criterion)}</td><td>${esc(r.points)}</td></tr>`).join("")}</tbody></table></div><p><a href="${esc(p.report)}" download>Tải đề và hướng dẫn viết báo cáo ↓</a></p>`]
 ];
 return projectOpening(p,p.title,p.question)+projectUnderstanding(p.id)+`<div class="row">${expansion.practice[p.id]?link("#projects/"+p.id+"/tu-lam","Tự làm từ gói ZIP","btn"):""}${colabLink(p.notebook,"Mở code và giải thích trên Colab ↗")}<a href="${esc(p.zip)}" class="btn" download>Tải gói dữ liệu và mã ↓</a><a href="${notebookRoot}${esc(p.notebook)}" download>Tải notebook ↓</a></div><div class="reader-grid"><aside class="reader-rail"><h2>Trong đồ án</h2><nav aria-label="Mục lục đồ án"><button data-section="project-opening">Ý nghĩa đồ án</button><button data-section="project-understanding">Tự giải thích</button>${sections.map(([t],i)=>`<button data-section="project-ext-${i}">${esc(t)}</button>`).join("")}</nav></aside><article class="reader-body guided-project">${learnerBridge(p.id)}${sections.map(([t,v],i)=>`<section id="project-ext-${i}" class="reading-section"><h2>${esc(t)}</h2>${v}</section>`).join("")}${followOn(p.id)}</article></div>`;
}
function attachStudyDesk(screen,id){
 if(screen==="projects")attachProjectUnderstanding(id);
 const prediction=main.querySelector("#project-prediction");
 if(prediction){
  main.querySelector("#project-scratch").open=!matchMedia("(max-width:1050px)").matches;
  prediction.value=state.projectPredictions?.[id]||"";
  prediction.oninput=()=>{
   state.projectPredictions??={};
   state.projectPredictions[id]=prediction.value;
   save();
   main.querySelector("#project-saved").textContent="Đã lưu bản nháp "+id+" ở trình duyệt này.";
  };
 }
 const check=main.querySelector(".expanded-check");
 if(check)check.onsubmit=event=>{
  event.preventDefault();
  const actual=check.querySelector("input").value.trim().replace("−","-").replace(",",".");
  const target=window.courseChapters[id].check;
  const correct=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(actual)&&Math.abs(Number(actual)-target.value)<0.000001;
  window.HubReview.record("numeric-"+id,correct?"right":"wrong");
  check.querySelector("[role=status]").textContent=correct?"Đúng. "+target.why:"Chưa khớp. Viết lại tử số, mẫu số hoặc các bước tính theo dữ kiện, rồi thử lại.";
 };
 const select=main.querySelector("[data-switch-hp]");if(select)select.onchange=()=>location.hash="#lecture/"+select.value;
 const lookup=document.getElementById("lookup-word"),explain=document.getElementById("lookup-explain");
 if(lookup){
  const terms=sourceChapter(id)?.terms||[];
  function display(i){const term=terms[i];if(term)explain.innerHTML=`<b>${esc(term.term)}</b><p>${esc(term.meaning)}</p><small>${esc(term.example)}</small>`;}
  display(0);lookup.onchange=()=>display(Number(lookup.value));
  const fold=main.querySelector(".margin-fold");fold.open=!matchMedia("(max-width:1050px)").matches;
  main.querySelectorAll(".term-word").forEach(button=>button.addEventListener("click",()=>{
   const panel=document.getElementById(button.dataset.section),body=panel?.querySelector("pre"),read=panel?.querySelector("p");if(!body)return;
   explain.innerHTML=`<b>${esc(button.textContent)}</b><pre>${esc(body.textContent)}</pre><small>${esc(read?.textContent)}</small>`;fold.open=true;
  }));
 }
 const note=document.getElementById("chapter-note");
 if(note)note.oninput=()=>{state.chapterNotes??={};state.chapterNotes[id]=note.value;save();document.getElementById("chapter-save").textContent=memoryOnly?"Đang giữ trong phiên. Xuất sổ để lưu tệp.":"Đã lưu ghi chú "+id+".";};
 main.querySelectorAll("[data-recall]").forEach(b=>b.onclick=()=>{
  const card=b.closest(".recall-card");window.HubReview.record(card.id,b.dataset.recall);
  const pending=window.HubReview.rows().find(x=>x.key===card.id);
  card.querySelector("small").textContent=pending?pending.reason:"Đã ghi nhận lần ôn.";
 });
 const search=document.getElementById("project-query");
 if(search){
  const filter=document.getElementById("project-hp"),count=document.getElementById("project-count");
  const fold=v=>v.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replaceAll("đ","d");
  const catalog=new Map(allProjects().map(p=>[p.id,p]));
  const apply=()=>{let hits=0;const q=fold(search.value.trim());for(const card of main.querySelectorAll("[data-project-card]")){
   const p=catalog.get(card.dataset.projectCard);card.hidden=!(fold([p.id,p.title,p.question,expansion.practice[p.id]?.title,...expansion.projectCards[p.id]].join(" ")).includes(q)&&(!filter.value||p.units.includes(filter.value)));
   if(!card.hidden)hits++;
  }count.textContent=hits+" / "+catalog.size+" đồ án";}
  search.oninput=apply;filter.onchange=apply;apply();
 }
 if(screen==="calendar")attachCalendar();
 attachFormatBench();
}

const intensiveBlocks=[
 {ids:["HP01","HP02"],projects:[],title:"Từ phân tử đến bản ghi",read:"Vẽ mạch khuôn, xác định transcript và thử đọc một bản ghi FASTA. So sánh accession có phiên bản với tên gene.",make:"Nộp sơ đồ phiên mã và một phiếu nguồn có accession, phiên bản, loài, ngày truy xuất."},
 {ids:["HP03","HP04","HP05"],projects:["DA01"],title:"Dữ liệu có thể truy nguyên",read:"Viết hàm đếm có phép kiểm. Đặt đúng đường dẫn tương đối, ghi phiên bản phần mềm và kiểm quan hệ gene–transcript.",make:"Tái tạo bảng độ dài và GC từ gói DA01. Đổi transcript, chỉ ra một số liệu thay đổi."},
 {ids:["HP06","HP07"],projects:["DA07"],title:"Từ cửa sổ trình tự đến đồ thị",read:"Vẽ các k-mer theo vị trí, đếm lần lặp và giải một ví dụ quy hoạch động. Theo dấu cạnh trùng trong đồ thị lắp ráp.",make:"Chuẩn bị DA07 bằng cách vẽ hai đường đi hoặc giải thích tính duy nhất. Giữ tập k-mer để đối chiếu và hoàn thiện ý nghĩa lắp ráp sau HP11."},
 {ids:["HP08","HP09"],projects:["DA02","DA09"],title:"So sánh trình tự và độ vững của cây",read:"Tách độ phủ khỏi identity. Đếm cột có thông tin và so sánh các cách tách bốn đầu mút.",make:"Hoàn tất bảng so sánh rbcL ở DA02; dựng bảng cột ủng hộ cho DA09 và để dành kiểm bootstrap sau HP10."},
 {ids:["HP10"],projects:["DA09"],title:"Đơn vị lặp và độ bất định",read:"Kiểm một phép thử nhỏ bằng liệt kê. Phân biệt lặp cá thể, lấy mẫu lại cột và lặp kỹ thuật.",make:"Hoàn thiện hình hỗ trợ cây của DA09. Ghi rõ đơn vị resampling và giới hạn sinh học của kết quả."},
 {ids:["HP11"],projects:["DA06","DA07"],title:"Chất lượng từng base đến chất lượng lô",read:"Đọc bốn dòng FASTQ, giải mã Phred+33, so dự đoán ở đuôi read với kết quả tổng hợp theo vị trí.",make:"Hoàn thiện DA06 với bảng được và mất khi đổi ngưỡng. Với DA07, dùng nền lắp ráp của HP11 để viết giới hạn suy luận từ một đồ thị."},
 {ids:["HP12"],projects:["DA03","DA08"],title:"Tọa độ, giao khoảng và biến thể",read:"Tự chuyển khoảng đóng sang nửa mở; phân biệt no-call với âm tính. Dò bằng tay một khoảng rỗng.",make:"Hoàn tất DA08 bằng một phép đếm phần giao độc lập. Lập bảng đánh giá sơ bộ DA03, tách no-call, rồi giữ lại dữ kiện để giải thích theo bối cảnh ở HP14."},
 {ids:["HP13"],projects:["DA04"],title:"Giải thích một thay đổi biểu hiện",read:"Ghép đúng mẫu theo dòng tế bào; theo một gene từ số đếm đến biểu đồ từng cặp, ghi rõ đối chứng.",make:"Viết phần kết quả DA04 gồm hình từng cặp, đại lượng đã chuẩn hóa và giới hạn. Lưu bảng để tái lập ở HP17 và hoàn thiện báo cáo ở HP18."},
 {ids:["HP14"],projects:["DA03","DA10","DA11"],title:"Đọc chú giải và hệ biểu sinh",read:"Chọn tập gene nền cho phép thử làm giàu. Với CpG, phân biệt trung bình theo site và tỷ lệ trên toàn số read.",make:"Hoàn thiện diễn giải DA03. Tạo hình DA10 khi đổi tập nền và DA11 khi đổi trọng số. Lưu tham số và mẫu số để tái lập cả hai ở HP17."},
 {ids:["HP15","HP16"],projects:["DA05","DA12"],title:"Protein từ cấu trúc đến dự đoán",read:"Đặt tên đơn vị residue, chain và họ protein. So cách chia tập kiểm tra theo họ; phân tích tiếp xúc trong cấu trúc.",make:"Tạo ma trận nhầm lẫn DA05 và bản đồ tiếp xúc DA12. Viết chú thích sử dụng đúng đơn vị và ghi một giới hạn để bảo vệ kết luận ở HP18."},
 {ids:["HP17"],projects:["DA04","DA05","DA10","DA11"],title:"Tái lập từ một thư mục sạch",read:"Lập manifest cho phân tích cần tái lập. Với RNA-seq giữ mã cặp, với protein giữ phép chia theo họ, với làm giàu và CpG giữ mẫu số.",make:"Đóng hồ sơ DA10–DA11 sau khi dựng lại kết quả từ ZIP sạch. Kiểm đầu vào và kết quả dùng trong bản thảo DA04–DA05. Ghi lại phiên bản và sai khác."},
 {ids:["HP18"],projects:["DA04","DA05","DA12"],title:"Viết và bảo vệ kết luận",read:"Chọn một câu hỏi liên kết hai đồ án đã làm. Phân biệt kết quả quan sát, giả thuyết thay thế và kiểm định tiếp theo.",make:"Chốt báo cáo DA04, DA05 và DA12 bằng chú thích hình, giới hạn và rubric. Chọn một báo cáo làm tiểu luận tổng hợp, nối kết quả với ít nhất một đồ án khác và tự chấm theo HP18."}
];
function bookExtensionsPage(){
 return page("Bốn bài đọc mở rộng từ sách","Tính trên dữ kiện ngắn rồi mở lời giải, đổi đầu vào và kiểm điều kiện đi tiếp.","Thực hành đọc sách")+`<div class="row">${link("#calendar","← Lịch học")}${link("#hoc-thu","Biên bản học thử")}${rShelfLink()}</div><article class="reader-body">${expansion.readingUnits.map(u=>`<section class="reading-section"><h2>${esc(u.title)}</h2>${md(u.prompt)}<details class="sheet"><summary>${esc(u.summary)}</summary><div>${md(u.answer)}</div></details>${md(u.follow)}</section>`).join("")}</article>`;
}
function peerReviewPage(){
 return page("Học thử HP19–HP45","Biên bản có kết quả từng đồ án. Nếu đang học lần đầu, bạn có thể mở đề tự làm trước.","Lịch tăng cường · Tuần 5–12")+`<div class="row">${link("#calendar","← Lịch học")}${link("#projects","Vào xưởng tự làm")}${link("#doc-sau","Bốn bài đọc mở rộng từ sách")}</div><article class="paper-card">${md(expansion.peerReport)}</article>`;
}
function calendarPage(){
 return page("Lịch học 12 hoặc 24 tuần","Mỗi chặng có phần học và một sản phẩm để tự kiểm. Chọn nhịp phù hợp rồi dùng minh chứng trong Sổ học tập để quyết định khi nào đi tiếp.","Lộ trình chuyên sâu")+`<div class="pace-switch" role="group" aria-label="Chọn phạm vi"><button data-track="full">Toàn khóa · 45 học phần</button><button data-track="core">Lộ trình gốc · HP01–HP18</button></div><div class="pace-switch" role="group" aria-label="Chọn nhịp học"><button data-pace="12">12 tuần tăng cường</button><button data-pace="24">24 tuần thông thường</button></div><div class="row">${link("#hoc-thu","Xem biên bản học thử")}${link("#doc-sau","Bốn bài đọc mở rộng từ sách")}${rShelfLink()}</div><p id="pace-description"></p><div id="pace-blocks"></div>`;
}
function attachCalendar(){
 function show(n){
  state.pace=n;save();
  for(const btn of main.querySelectorAll("[data-pace]"))btn.setAttribute("aria-pressed",Number(btn.dataset.pace)===n);
  const full=state.calendarTrack!=="core", rows=full?expansion.weeks.map(w=>{
   const ids=D.program.slice(w.start-1,w.end).map(c=>c.id);
   return {...w,ids};
  }):intensiveBlocks;
  main.querySelectorAll("[data-track]").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.track==="full")===full));
  document.getElementById("pace-description").textContent=full?(n===12?"Ước tính 30–40 giờ mỗi tuần.":"Ước tính 15–20 giờ mỗi tuần.")+" Mỗi khối có tối đa ba đồ án đến hạn. Có thể bắt đầu sớm khi đã học đủ các bài nền trên trang đồ án. Lưu phép tính tay, chạy lại bằng mã và viết báo cáo. Nếu chưa đạt tiêu chí cuối bài, kéo dài khối đang học.":n===12?"Gợi ý 15–20 giờ mỗi tuần. Dành hai buổi đọc và tính tay, hai buổi code, một buổi tái lập và viết. Ôn dữ kiện vào ngày hôm sau và cuối tuần.":"Gợi ý 7,5–10 giờ mỗi tuần. Tuần lẻ đọc và tính tay. Tuần chẵn làm thực nghiệm, đối chiếu hình và viết. Ôn lại dữ kiện sau một ngày và sau một tuần.";
  document.getElementById("pace-blocks").innerHTML=rows.map((row,i)=>`<section class="calendar-row"><div class="week-label">${n===12?"Tuần "+(i+1):"Tuần "+(2*i+1)+"–"+(2*i+2)}</div><div><h2>${esc(row.title)}</h2><div class="row">${row.ids.map(k=>link("#lecture/"+k,k+" · "+titles.get(k),"pill")).join("")}</div><p><b>${n===12?"Học và kiểm bằng tay":"Tuần "+(2*i+1)+" · Đọc và tính tay"}.</b> ${esc(row.read)}</p><p><b>${n===12?"Sản phẩm trong tuần":"Tuần "+(2*i+2)+" · Thực hành và viết"}.</b> ${esc(row.make)}</p><div class="row">${expansion.rUnits.filter(u=>row.ids.includes(u.after)).map(u=>link(bookRoute(u.id),"Thực hành R · "+u.title,"prereq-link")).join("")}${row.projects.map(k=>link("#projects/"+k+(expansion.practice[k]?"/tu-lam":""),k+" · "+(expansion.practice[k]?.title||allProjects().find(p=>p.id===k)?.title||""),"")).join("")}</div></div></section>`).join("");
 }
 main.querySelectorAll("[data-track]").forEach(b=>b.onclick=()=>{state.calendarTrack=b.dataset.track;show(state.pace===24?24:12);});
 main.querySelectorAll("[data-pace]").forEach(b=>b.onclick=()=>show(Number(b.dataset.pace)));show(state.pace===24?24:12);
}
const benchSamples={
 fasta:{title:"FASTA",example:">mau_A\nACGT\nTGCA",question:"Mẫu A có bao nhiêu nucleotide khi ghép hai dòng trình tự?",answer:8,unit:"nt",why:"Dòng đầu là định danh. Hai dòng sau ghép thành ACGTTGCA, dài 8 nt. Dấu xuống dòng chỉ để trình bày.",source:"https://www.ncbi.nlm.nih.gov/genbank/fastaformat/",where:"Ý nghĩa của FASTA ở GenBank"},
 fastq:{title:"FASTQ",example:"@read_01\nACGT\n+\nII5+",question:"Điểm Phred của T ở vị trí 4 là bao nhiêu nếu tệp dùng Phred+33?",answer:10,unit:"Q",why:"T ứng với ký tự + ở cuối dòng chất lượng. Mã ASCII 43 trừ offset 33 bằng Q10, tương ứng xác suất gọi sai 10%. Dấu + ở dòng thứ ba là đường phân cách.",source:"https://www.ncbi.nlm.nih.gov/sra/docs/submitformats/",where:"Định dạng dữ liệu SRA"},
 fastqc:{title:"FastQC",example:"Điểm Q theo vị trí\n          1   2   3   4\nread A   40  40  20  10\nread B   30  30  30  20\nread C   40  30  20  30",question:"Ở vị trí 4, đường trung vị trong báo cáo chất lượng theo base sẽ ở mức Q nào?",answer:20,unit:"Q",why:"Ở cột 4 có Q10, Q20, Q30. Giá trị giữa là Q20. FastQC tổng hợp phân bố của nhiều read theo vị trí. Bảng nhỏ này minh họa cách đọc đường trung vị.",source:"https://www.bioinformatics.babraham.ac.uk/projects/fastqc/Help/3%20Analysis%20Modules/2%20Per%20Base%20Sequence%20Quality.html",where:"Hướng dẫn đọc báo cáo FastQC"}
};
function formatBench(id){
 return `<section class="format-bench"><h3>Phân biệt FASTA, FASTQ và FastQC</h3><p>FASTA lưu trình tự. FASTQ ghép mỗi base với một điểm chất lượng. FastQC là phần mềm đọc dữ liệu để lập báo cáo. Chọn một ví dụ nhỏ rồi tự tính.</p><div class="pace-switch" aria-label="Chọn ví dụ">${Object.entries(benchSamples).map(([k,v])=>`<button type="button" data-format="${k}" aria-pressed="${k===(id==="HP11"?"fastq":"fasta")}">${v.title}</button>`).join("")}</div><div id="format-case"></div></section>`;
}
function attachFormatBench(){
 const target=document.getElementById("format-case");if(!target)return;
 function show(key){
  const sample=benchSamples[key];
  main.querySelectorAll("[data-format]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.format===key));
  target.innerHTML=`<pre aria-label="Dữ liệu ví dụ">${esc(sample.example)}</pre><form class="format-form"><label for="format-answer">${esc(sample.question)}</label><div class="row"><input type="number" id="format-answer" required aria-label="Kết quả dự đoán, ${sample.unit}"><span>${sample.unit}</span><button class="btn">Đối chiếu</button></div></form><p class="bench-feedback" role="status"></p>${externalLink(sample.source,sample.where)}`;
  target.querySelector("form").onsubmit=ev=>{ev.preventDefault();const ok=target.querySelector("input").valueAsNumber===sample.answer;target.querySelector("[role=status]").textContent=ok?"Đúng. "+sample.why:"Thử lại. "+({fasta:"Chỉ đếm các ký tự sau phần tiêu đề.",fastq:"Tìm mã ASCII của ký tự ở cùng vị trí rồi trừ 33.",fastqc:"Sắp ba giá trị trong cột 4 và lấy giá trị đứng giữa."}[key]);};
 }
 main.querySelectorAll("[data-format]").forEach(b=>b.onclick=()=>show(b.dataset.format));show(main.querySelector('[data-format][aria-pressed="true"]').dataset.format);
}

function studentProjectPage(p){
 const brief=expansion.practice[p.id], notebook="colab/"+p.id+"-tu-lam.ipynb";
 return projectOpening(p,brief.title,brief.question)+projectUnderstanding(p.id)+`<div class="row"><a class="btn" href="${esc(p.zip)}" download>Tải ZIP dữ liệu ↓</a>${colabLink(notebook,"Mở Colab tự làm ↗")}<a href="${notebookRoot}${esc(notebook)}" download>Tải notebook tự làm ↓</a></div>
 <div class="reader-grid lecture-layout"><aside class="reader-rail"><h2>Mục lục tự làm</h2><nav aria-label="Các bước tự làm"><button data-section="project-opening">Ý nghĩa đồ án</button><button data-section="project-understanding">Tự giải thích</button>${["Nhận diện dữ kiện","Tính và vẽ hình","Thay đổi đầu vào","Lưu bài"].map((label,i)=>`<button data-section="tu-lam-${i+1}">${esc(label)}</button>`).join("")}</nav></aside><aside class="margin-rail"><details class="margin-fold" id="project-scratch"><summary>Nền và sổ nháp</summary><div class="margin-body"><h3>Học phần cần dùng</h3><div class="row">${hpPills(p.units)}</div><h3>Dự đoán của tôi</h3><label for="project-prediction">Ghi đại lượng, đơn vị và chiều bạn dự đoán.</label><textarea id="project-prediction" rows="5"></textarea><small id="project-saved" role="status">Bản nháp lưu ở trình duyệt này.</small></div></details></aside><article class="reader-body guided-project"><section id="tu-lam-1" class="reading-section"><h2>1. Nhận diện dữ kiện</h2>${projectImage("expanded/de-"+p.id+".svg","Sơ đồ thao tác của "+p.id,brief.columns)}<p>Đặt ZIP cạnh notebook hoặc tải ZIP lên mục Files của Colab. Chạy ô đọc bảng, xem một hàng và ghi dự đoán vào sổ. Ô đầu cũng có thể tự tải đúng phiên bản của gói.</p><p><b>Nguồn dữ liệu và phương pháp.</b> ${["DA15","DA16","DA20"].includes(p.id)?"Bảng TSV trích từ dữ liệu công khai.":"Bảng TSV là ví dụ mô phỏng của khóa học. Tài liệu sau cung cấp bối cảnh hoặc phương pháp."} ${externalLink(p.source.url,p.source.name)}</p></section>
 <section id="tu-lam-2" class="reading-section"><h2>2. Tính độc lập và vẽ hình</h2><p>${esc(brief.method)}</p><p><b>Một đại lượng cần theo dõi.</b> ${esc(brief.metric)}.</p><p>Viết cách tính, một phép đối chiếu bằng tay và chú thích hình có đơn vị. Ghi rõ trường hợp dữ kiện chưa đủ để suy luận.</p></section>
 <section id="tu-lam-3" class="reading-section"><h2>3. Thử một thay đổi</h2><p>${esc(brief.variant)}</p></section>
 <section id="tu-lam-4" class="reading-section"><h2>4. Lưu bài và đối chiếu</h2><p>Điền bảng kết quả theo các trường trong notebook rồi bật <code>doi_chieu</code> ở ô cuối. Notebook lưu bài nộp JSON trước khi đọc mốc trong ZIP. Tải JSON, hình và bản notebook có mã của bạn về máy.</p><details><summary>Tôi đã thử, mở hướng dẫn và hình kết quả</summary><div class="row">${link("#projects/"+p.id,"Đọc lời giải và so hình →")}</div></details></section></article></div>`;
}
function expandedBookIndex(book){
 const ids={BA1:/tập\s*(I\b|1\b)|vol(?:ume|\.)?\s*(I\b|1\b)/i,BA2:/tập\s*(II\b|2\b)|vol(?:ume|\.)?\s*(II\b|2\b)/i,PFG:/Pevsner|Functional Genomics/i,BDS:/Buffalo|Bioinformatics Data Skills/i,CGR:/Akalin|Computational Genomics with R/i,GE:/Singh|Genome Engineering Via/i,PLANT:/Alok|Basics of CRISPR/i};
 const rx=ids[book];if(!rx)return "";
 const matches=expansion.chapters.flatMap(c=>c.reading.filter(r=>(!book.startsWith("BA")||/Compeau|Pevzner|Bioinformatics Algorithms/i.test(r.label))&&rx.test(r.label)).map(r=>({c,r})));
 return matches.length?`<details class="sheet"><summary>Điểm đọc gắn với các chuyên đề HP19–HP45</summary><ul>${matches.map(({c,r})=>`<li>${link("#lecture/"+c.id+"/sources-guide",c.id,"")} · ${esc(r.label)}</li>`).join("")}</ul></details>`:"";
}
function followOn(id){
 return expansion.applications.filter(x=>x.hp===id||x.project===id).map(x=>'<section class="source-guide follow-example"><h2>'+esc(x.title)+'</h2><p>'+esc(x.question)+'</p><details><summary>Đối chiếu sau khi tự tính</summary><div><p>'+esc(x.answer)+'</p></div></details><div class="row">'+link(x.hp===id?"#projects/"+x.project+(expansion.practice[x.project]?"/tu-lam":""):"#lecture/"+x.hp,x.hp===id?"Mở gói "+x.project:"Học tiếp ở "+x.hp)+'</div></section>').join("");
}
function learnerBridge(id){
 const rows=expansion.bridges[id];if(!rows?.length)return "";
 return `<section id="learner-bridge" class="source-guide"><h2>Tính thử trước khi làm ${esc(id)}</h2>${rows.map(row=>`<details><summary>${esc(row.title)}</summary><div><p>${esc(row.datum)}</p><p><b>${esc(row.ask)}</b></p>${expansion.bridgeFigures[id]?`<details><summary>Xem hình để kiểm từng bước</summary>${projectImage(expansion.bridgeFigures[id],row.title,"Đối chiếu cách đếm, đơn vị và mẫu số với phép tính của bạn.")}</details>`:""}<details><summary>So với phép tính tay</summary><div>${richBody(row.answer)}${row.colabCell?colabLink("colab/"+id+".ipynb","Chạy riêng ví dụ này trên Colab ↗",row.colabCell):""}${row.tip?`<p><b>Khi tự kiểm.</b> ${esc(row.tip)}</p>`:""}</div></details></div></details>`).join("")}</section>`;
}
function expandedSection(text,ctx){
 const match=/\n\n\*\*(Lời giải|Đáp án|Đối chiếu)[.:]?\*\*\s*/i.exec(text);
 if(!match)return richBody(text,ctx);
 return richBody(text.slice(0,match.index),ctx)+'<details class="sheet"><summary>Đối chiếu sau khi tự giải</summary><div>'+richBody(text.slice(match.index+match[0].length),ctx)+'</div></details>';
}
function expandedLecture(c){
 const id=c.id,next=D.program[D.program.findIndex(x=>x.id===id)+1],related=allProjects().filter(p=>p.units.includes(id)||c.projects.includes(p.id));
 const toc=[["bridge-lesson","Từ khái niệm đến hình"],...(expansion.bridges[id]?.length?[["learner-bridge","Tính thử từ kiến thức nền"]]:[]),...c.sections.map((s,i)=>["reading-"+i,s.title]),["sources-guide","Đọc cùng giáo trình"],["lab-companion","Thử trên Colab"],["recall-deck","Ôn lại dữ kiện"],["chapter-checkpoint","Điều kiện đi tiếp"]];
 const ctx={id,pythonIndex:0};
 const diagram=projectImage("expanded/"+id+".svg",c.figure.alt||c.figure.title,c.figure.caption);
 const prior=c.prereq.length?`<div class="row">${hpPills(c.prereq)}</div>`:"";
 return lectureHeading(id)+`<div class="lesson-actions"><button class="btn" data-section="lab-companion">Chạy ví dụ trên Colab</button>${link("#calendar","Lịch học")}${link("#study/"+id,"Sổ minh chứng")}</div>
 <div class="reader-grid lecture-layout"><aside class="reader-rail"><h2>Mục lục</h2>${chapterChooser(id)}<nav aria-label="Mục lục học phần">${toc.map(([key,title])=>`<button data-section="${esc(key)}">${esc(title)}</button>`).join("")}</nav></aside>${referenceRail(id)}<article class="reader-body">
 <section id="bridge-lesson" class="bridge-intro"><p class="eyebrow">${esc(c.field)}</p><h2>Đọc hình từ kiến thức nền</h2>${prior}${diagram}<details class="concept-list"><summary>Tra ${c.concepts.length} khái niệm và ví dụ</summary><dl>${c.concepts.map((t,i)=>`<dt id="concept-new-${i}">${esc(t.term)}</dt><dd>${esc(t.meaning)}<p>${esc(t.example)}</p></dd>`).join("")}</dl></details></section>
 ${learnerBridge(id)}
 ${c.sections.map((s,i)=>/^(Lời giải|Đáp án|Gợi ý giải)/i.test(s.title)?`<details class="sheet" id="reading-${i}"><summary>${esc(s.title)}</summary><div>${expandedSection(s.body,ctx)}</div></details>`:`<section class="reading-section" id="reading-${i}"><h2>${esc(s.title)}</h2>${expandedSection(s.body,ctx)}</section>`).join("")}
 <section id="sources-guide" class="source-guide"><h2>Điểm đọc và nguồn dữ liệu</h2><ul>${c.reading.map(s=>`<li>${richInline("["+s.label+"]("+s.url+")",ctx)}${s.use?" · "+esc(s.use):""}</li>`).join("")}</ul></section>
 <section id="lab-companion" class="lab-companion"><h2>Kiểm ví dụ bằng mã</h2><p>Ghi kết quả dự đoán của ví dụ tính tay. Chạy notebook từ ô đầu, so từng giá trị trung gian với bài giảng rồi đổi đầu vào theo đề tự luyện.</p><div class="row">${colabLink("colab/"+id+".ipynb","Mở mã và giải thích trên Colab ↗")}<a href="${notebookRoot}colab/${id}.ipynb" download>Tải notebook ↓</a></div></section>
 ${recallDeck(id)}<section id="chapter-checkpoint" class="paper-card"><h2>Đủ kiến thức để đi tiếp</h2><form class="expanded-check"><label for="expanded-answer"><b>${esc(c.check.q)}</b></label><div class="row"><input id="expanded-answer" type="text" inputmode="decimal" required autocomplete="off"><button class="btn">Kiểm phép tính</button></div><p role="status"></p></form>${richBody(c.gate,ctx)}<div class="row">${link("#study/"+id,"Ghi minh chứng tự làm","btn")}${next?link("#lecture/"+next.id,"Sang "+next.id+" →"):link("#projects/DA24/tu-lam","Tự làm báo cáo DA24 →")}</div></section>
 ${followOn(id)}${related.length?`<section class="panel"><h2>Ứng dụng trong đồ án</h2><div class="row">${related.map(p=>link("#projects/"+p.id+(expansion.practice[p.id]?"/tu-lam":""),p.id+" · "+(expansion.practice[p.id]?.title||p.title))).join("")}</div></section>`:""}</article></div>`;
}

function bookRoute(id) {
 return (id.startsWith("CGR") ? "#sach-r/" : "#lecture/") + id;
}

function readingDirectory(id) {
 return `<details class="book-directory" data-current-book="${esc(id)}"><summary>Tìm trong mục lục toàn khóa</summary><label>Tên bài, mã hoặc từ khóa<input type="search" autocomplete="off" placeholder="Ví dụ: bản đồ nhiệt"></label><small class="book-count" role="status"></small><div class="book-tree"></div></details>`;
}

function activateDirectory() {
 const drawer=main.querySelector(".book-directory");if(!drawer)return;
 let ready=false;
 function populate(){
  if(ready||!drawer.open)return;
  ready=true;
  const entries=expansion.parts.map(part=>({part,items:[]}));
  for(const hp of D.program){
   const part=entries.find(({part})=>+hp.id.slice(2)>=part.start&&+hp.id.slice(2)<=part.end);
   part.items.push({id:hp.id,title:hp.title,terms:(sourceChapter(hp.id)?.terms||[]).map(x=>x.term)});
   part.items.push(...expansion.rUnits.filter(u=>u.after===hp.id));
  }
  const current=drawer.dataset.currentBook;
  const fold=s=>String(s).toLocaleLowerCase("vi").normalize("NFD").replace(/\p{Diacritic}/gu,"").replaceAll("đ","d").trim();
  const target=drawer.querySelector(".book-tree");
  const query=drawer.querySelector("input");
  function filter(){
   const words=fold(query.value).split(/\s+/).filter(Boolean);
   let hits=0;
   target.innerHTML=entries.map(({part,items})=>{
    const found=items.filter(x=>words.every(word=>fold([x.id,x.title,...x.terms].join(" ")).includes(word)));
    if(!found.length)return "";
    hits+=found.length;
    const active=found.some(x=>x.id===current);
    return `<details class="book-part" ${words.length||active?"open":""}><summary>${esc("Phần "+part.numeral+" · "+part.name)}</summary>${found.map(x=>`<a href="${bookRoute(x.id)}" ${x.id===current?'aria-current="page"':""}><small>${esc(x.id)}</small> ${esc(x.title)}</a>`).join("")}</details>`;
   }).join("");
   drawer.querySelector(".book-count").textContent=words.length?(hits?hits+" bài phù hợp":"Chưa tìm thấy bài. Hãy thử một từ ngắn hơn."):"45 học phần · 3 chuyên đề R";
  }
  filter();query.oninput=filter;
 }
 drawer.ontoggle=populate;populate();
}

function rShelfLink() {
 return link("#sach-r","Thực hành với Computational Genomics with R");
}

function rForCourse(id) {
 const units=expansion.rUnits.filter(x=>x.after===id||x.next===id);
 return units.map(u=>`<div class="book-branch"><small>${u.after===id?"Thực hành R sau bài này":"Ôn ví dụ R liên quan"}</small><a href="${bookRoute(u.id)}">${esc(u.title)} →</a></div>`).join("");
}

function rShelf() {
 return page("Thực hành với Computational Genomics with R","Ba bài đọc tiếng Việt nối dữ kiện tính tay với mã R. Chọn chuyên đề khi đã đến học phần nền tương ứng.","Đọc cùng giáo trình")+`<div class="row">${link("#calendar","Lịch học")}${externalLink("https://compgenomr.github.io/book/","Đọc sách của tác giả")}</div><div class="r-shelf">${expansion.rUnits.map(u=>`<a class="r-tile" href="${bookRoute(u.id)}"><figure><img src="expanded/${u.id}.svg" alt="" loading="lazy"></figure><div><small>Sau ${u.after} · ${u.minutes} phút</small><h2>${esc(u.title)}</h2><p>${esc(u.question)}</p><span>Đọc và thực hành →</span></div></a>`).join("")}</div>`;
}

function rPractice(item,key,n) {
 const path="colab/"+key+".ipynb", slug=key.toLowerCase()+"-bai-"+n;
 const tryLink=colabLink(path,"Tự làm trên Colab ↗",slug+"-thu");
 const figure=item.figure?projectImage(item.figure.src,item.figure.alt,item.figure.caption):"";
 const table=item.table?'<details class="number-table"><summary>Đọc bảng số của hình</summary><div class="scroll"><table><thead><tr>'+item.table.headers.map(s=>'<th scope="col">'+esc(s)+'</th>').join("")+'</tr></thead><tbody>'+item.table.rows.map(row=>'<tr>'+row.map(s=>'<td>'+esc(s)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div></details>':"";
 return '<div class="practice-actions">'+tryLink+'</div><details class="worked-answer"><summary>Lời giải từng bước và mã R</summary>'+richBody(item.answer||item.why)+figure+table+'<div class="solution-code"><pre><code>'+esc(item.solutionCode)+'</code></pre></div>'+richBody(item.output||"")+'<div class="practice-actions">'+colabLink(path,"Chạy ô lời giải trên Colab ↗",slug+"-giai")+'</div></details>';
}

function rReading(unit) {
 const key=unit.id, toc=[["r-khai-niem","Khái niệm"],...unit.sections.map((s,i)=>["r-buoc-"+(i+1),s.title]),["r-luyen","Tự luyện và kiểm tra"],["r-nguon","Nguồn và điểm đọc"]];
 const book="colab/"+key+".ipynb";
 const paragraphs=unit.sections.map((s,i)=>{
  const n=i+1, mark=key.toLowerCase()+"-r-"+n;
  const figure=n===(unit.figureAfter||2)?projectImage("expanded/"+key+".svg",unit.figure.alt,unit.figure.caption):"";
  const code=s.code?`<div class="code-block"><span class="tag">R</span><pre><code>${esc(s.code)}</code></pre><div class="code-action">${colabLink(book,"Mở ô R này trên Colab ↗",mark)}</div></div>`:"";
  return `<section id="r-buoc-${n}" class="reading-section"><h2>${esc(s.title)}</h2>${richBody(s.body)}${figure}${code}${s.output?`<div class="r-output"><b>Đọc đầu ra</b>${richBody(s.output)}</div>`:""}</section>`;
 }).join("");
 return `<header class="lesson-heading"><div><div class="breadcrumbs"><a href="#sach-r">Computational Genomics with R</a> / ${key}</div><h1>${esc(unit.title)}</h1><p class="opening-question">${esc(unit.question)}</p></div></header><div class="lesson-actions">${colabLink(book,"Chạy notebook R trên Colab ↗")}<a class="secondary" href="${notebookRoot}${book}" download>Tải notebook ↓</a><a class="secondary" href="expanded/${key}.R" download>Tải mã .R ↓</a></div>
 <div class="reader-grid lecture-layout r-layout"><aside class="reader-rail"><h2>Trong chuyên đề</h2>${readingDirectory(key)}<nav aria-label="Mục lục chuyên đề">${toc.map(([s,t])=>`<button data-section="${s}">${esc(t)}</button>`).join("")}</nav></aside>
 <aside class="margin-rail"><details class="margin-fold r-rail"><summary>Học phần liên quan</summary><div class="margin-body"><h3>Kiến thức nền</h3>${hpPills([unit.after])}<h3>Dùng lại ở</h3>${hpPills([unit.next])}<h3>Sổ thực hành</h3><p>Chạy các ô R từ đầu theo thứ tự. Ghi dự đoán trước khi đổi dữ liệu.</p>${colabLink(book,"Mở Colab ↗")}</div></details></aside>
 <article class="reader-body"><section id="r-khai-niem" class="r-concepts"><h2>Trước khi chạy R</h2><p>Đọc dữ kiện và thử tính bằng tay. Dùng mục tra sau khi gặp một thuật ngữ mới.</p><details class="r-definitions"><summary>Tra ${unit.concepts.length} khái niệm của bài</summary><dl>${unit.concepts.map(c=>`<dt>${esc(c.term)}</dt><dd>${richInline(c.meaning)}</dd>`).join("")}</dl></details></section>${paragraphs}
 <section id="r-luyen" class="reading-section"><h2>Tự luyện và kiểm tra</h2><p>Trong phiên Colab mới, chạy các ô ví dụ phía trên để nạp dữ liệu. Mỗi liên kết bên dưới đưa đến đúng ô của câu đang đọc.</p>${unit.exercises.map((x,i)=>`<div class="r-exercise"><h3>${esc(x.level)}</h3>${richBody(x.q)}<details><summary>Gợi ý</summary>${richBody(x.hint)}</details>${rPractice(x,key,i+1)}</div>`).join("")}<form class="r-check"><label for="r-value"><b>${esc(unit.check.q)}</b></label><div class="row"><input id="r-value" required type="text" inputmode="decimal" autocomplete="off"><button class="btn">Kiểm kết quả</button></div><p role="status"></p></form>${rPractice(unit.check,key,4)}</section>
 <section id="r-nguon" class="source-guide"><h2>Nguồn và điểm đọc</h2>${unit.sources.map(s=>`<p>${externalLink(s.url,s.label)} · ${esc(s.use)}</p>`).join("")}</section><nav class="book-neighbours" aria-label="Đọc tiếp"><a href="#lecture/${unit.after}">← Ôn ${unit.after}</a><a href="#lecture/${unit.next}">Ứng dụng ở ${unit.next} →</a></nav></article></div>`;
}

function attachBookReader(screen,id) {
 activateDirectory();
 if(screen!=="lecture"&&screen!=="sach-r")return;
 const unit=window.courseChapters[id];
 const rail=main.querySelector(".r-rail");if(rail)rail.open=!matchMedia("(max-width:1050px)").matches;
 const check=main.querySelector(".r-check");
 if(check)check.onsubmit=event=>{
  event.preventDefault();
  const v=check.querySelector("input").value.trim().replace("−","-").replace(",",".");
  const yes=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)&&Math.abs(Number(v)-unit.check.value)<=(unit.check.tolerance??1e-5);
  check.querySelector("[role=status]").textContent=yes?"Đúng. "+unit.check.why:"Chưa khớp. Kiểm lại dữ kiện, thứ tự phép tính và đơn vị.";
 };
 for(const block of main.querySelectorAll(".reader-body .code-block")){
  const snippet=block.querySelector("pre code");if(!snippet)continue;
  const control=document.createElement("button");control.type="button";control.className="copy-code";control.textContent="Chép mã";control.setAttribute("aria-label","Chép đoạn mã");
  const report=document.createElement("span");report.className="copy-feedback";report.setAttribute("role","status");
  control.onclick=async()=>{
   const raw=snippet.textContent;
   try {
    if(!navigator.clipboard?.writeText)throw Error("clipboard");
    await navigator.clipboard.writeText(raw);
    report.textContent="Đã chép";
   } catch {
    const range=document.createRange();range.selectNodeContents(snippet);
    const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
    report.textContent="Đã chọn mã. Dùng lệnh Sao chép của trình duyệt.";
   }
  };
  const tools=document.createElement("div");tools.className="copy-tools";tools.append(report,control);block.prepend(tools);
 }
 const body=main.querySelector(".reader-body");if(!body)return;
 for(const section of body.querySelectorAll("section[id]")){
  const heading=section.querySelector(":scope > h2");if(!heading)continue;
  if(!/^r-(?:buoc-\d+|khai-niem|luyen|nguon)$|^(?:reading-\d+|bridge-lesson|sources-guide|lab-companion|chapter-checkpoint|recall-deck|learner-bridge)$/.test(section.id))continue;
  const label=heading.textContent;
  const anchor=document.createElement("a");anchor.className="section-permalink";anchor.href=bookRoute(id)+"/"+section.id;anchor.setAttribute("aria-label","Liên kết đến "+label);anchor.title="Mở liên kết đến mục này";anchor.textContent="¶";heading.append(anchor);
 }
 if(screen==="lecture"){
  const find=D.program.findIndex(x=>x.id===id);
  const prev=D.program[find-1],after=D.program[find+1];
  body.insertAdjacentHTML("beforeend",`<nav class="book-neighbours" aria-label="Chuyển học phần">${prev?link(bookRoute(prev.id),"← "+prev.id+" · "+prev.title,""):"<span></span>"}${after?link(bookRoute(after.id),after.id+" · "+after.title+" →",""):link("#calendar","Trở về lịch học →","")}</nav>`);
 }
}

const answerLoads=new Map();

function answerKey(screen,id) {
 const key=({map:"BANK","doc-sau":"READ",exam:"EXAM",bridges:"BRIDGE",lab:"LAB"})[screen] ||
   (["drill","lecture","workshop","projects"].includes(screen)?(screen==="drill"&&!D.drills[id]?"HP01":id):null);
 return Object.hasOwn(expansion.answerVersions,key)?key:null;
}

function loadAnswerSheet(key) {
 if(window.courseAnswerSheets[key])return Promise.resolve();
 if(answerLoads.has(key))return answerLoads.get(key);
 const pending=new Promise((resolve,reject)=>{
  const script=document.createElement("script");
  script.src="expanded/giai-"+key+".js?v="+expansion.answerVersions[key];
  script.onload=()=>{script.remove();window.courseAnswerSheets[key]?resolve():reject(new Error(key));};
  script.onerror=()=>{script.remove();reject(new Error(key));};
  document.head.append(script);
 });
 answerLoads.set(key,pending);
 pending.catch(()=>answerLoads.delete(key));
 return pending;
}

function showAnswerRetry() {
 const notice=document.createElement("p");
 notice.className="note";notice.textContent="Trang đã mở nhưng phần lời giải chưa tải xong. ";
 const retry=document.createElement("button");retry.textContent="Tải lại lời giải";retry.onclick=()=>render();
 notice.append(retry);main.prepend(notice);
}

function recallCode(origin,index) {
 const row=window.courseAnswerSheets[origin]?.find(x=>x.place==="recall"&&x.index===index);
 return row?'<div class="recall-proof">'+md(row.answer)+'<div class="practice-actions">'+colabLink(row.notebook,"Chạy ví dụ của thẻ trên Colab ↗",row.cell)+'</div></div>':"";
}

function bridgeLessons() {
 const pieces=D.bridges.split(/^## /m);
 return page("Bài bắc cầu","Sáu bài ngắn để sửa một khoảng trống trước khi quay lại học phần đang học.")+
 pieces.slice(1).map((part,index)=>{
  const end=part.indexOf("\n"),name=part.slice(0,end),body=part.slice(end+1);
  const content=body.split(/^> \[!success\]-[^\n]*\n/m);
  const answer=content.length>1?'<details><summary>Đối chiếu sau khi tự làm</summary>'+md(content[1].replace(/^> ?/gm,""))+'</details>':"";
  return '<section class="panel" id="bridge-unit-'+(index+1)+'"><h2>'+esc(name)+'</h2>'+md(content[0])+answer+'</section>';
 }).join("");
}

function solutionContent(row,withExplanation=true) {
 const picture=row.figure?projectImage(row.figure,row.alt||row.title,row.caption):"";
 const needsSetup=/\/(?:HP|DA)\d\d\.ipynb$/.test(row.notebook)||row.notebook.startsWith("04_Practical_Labs/");
 const setup=needsSetup?'<p class="muted">Lần đầu mở sổ này, chạy các ô phía trên để nạp dữ kiện và hàm của ví dụ. Sau đó chạy ô đang được chọn.</p>':"";
 return (withExplanation?md(row.answer):"")+picture+setup+'<div class="practice-actions">'+colabLink(row.notebook,"Mở đúng ô lời giải trên Colab ↗",row.cell)+'<a class="solution-download" download href="'+esc((row.notebook.startsWith("04_Practical_Labs/")?"../":notebookRoot)+row.notebook)+'">Tải notebook ↓</a></div>';
}

function attachPracticeAnswers(screen,key,anchor) {
 const select=s=>main.querySelector(s);
 const rows=window.courseAnswerSheets[key];
 for(const row of rows){
  const i=row.index,p=row.place;
  let target;
  if(screen==="lecture"){
   if(p==="lecture")target=select("#reading-"+i);
   if(p==="checkpoint")target=select("#chapter-checkpoint");
   if(p==="workshop")target=select("#lab-companion");
  }else if(screen==="workshop"&&p==="workshop")target=select(i===1?"#workshop-practice":"#workshop-quiz");
  else if(screen==="drill"&&p==="drill"&&i===Math.max(1,Math.min(3,Number(anchor)||1)))target=select(".drill-main");
  else if(screen==="projects"&&p==="project")target=select("#tu-lam-3")||select("#project-ext-4")||select("#project-experiment");
  else if(screen==="doc-sau"&&p==="book")target=main.querySelectorAll("article .reading-section")[i-1]?.querySelector("details>div");
  else if(screen==="map"&&p==="bank")target=select("#bank-B"+String(i).padStart(2,"0"));
  else if(screen==="exam"&&p==="exam")target=select('.exam-result[data-result="'+row.key+'"]')?.closest("section");
  if(p==="foundation"&&["lecture","projects","drill"].includes(screen))target=main.querySelectorAll("#learner-bridge > details")[i-1]?.querySelector("details:last-child > div");
  if(screen==="bridges"&&p==="bridge")target=select("#bridge-unit-"+i);
  if(screen==="lab"&&p==="lab")target=main.querySelector('form[data-question="'+row.key+'"]');
  if(p==="project-extra"&&screen==="projects"&&anchor!=="tu-lam")target=select("#project-ext-6");
  if(p==="follow"&&["projects","lecture"].includes(screen))target=select(".follow-example");
  if(!target)continue;
  if(p==="foundation"){
   if(![...target.querySelectorAll("a")].some(a=>a.hash==="#scrollTo="+row.cell))target.insertAdjacentHTML("beforeend",'<div class="practice-actions">'+colabLink(row.notebook,"Kiểm lại ví dụ trên Colab ↗",row.cell)+'</div>');
   continue;
  }
  if(p==="book"){target.insertAdjacentHTML("beforeend",solutionContent(row,!target.textContent.includes(row.answer)));continue;}
  if(p==="workshop"&&screen==="workshop"&&i===1){
   const old=[...target.querySelectorAll(":scope > details:not(.worked-answer)")].find(d=>d.querySelector("summary")?.textContent==="Đối chiếu lời giải");
   if(old)old.remove();
  }
  if(p==="lecture"||p==="follow"||p==="bridge"){
   const existing=[...target.querySelectorAll(":scope > details")].find(d=>/^(Đối chiếu sau khi|So với phép tính tay)/.test(d.querySelector("summary")?.textContent||""));
   if(existing&&!existing.classList.contains("worked-answer")){
    const contains=existing.textContent.includes(row.answer);
    existing.classList.add("worked-answer");
    existing.insertAdjacentHTML("beforeend",solutionContent(row,!contains));
    continue;
   }
  }
  if(p==="bank"){const old=target.querySelector("details");if(old)old.remove();}
  const panel=document.createElement("details");panel.className="worked-answer";
  panel.innerHTML='<summary>Lời giải · '+esc(row.title)+'</summary><div class="worked-body"><p><b>'+esc(row.question)+'</b></p>'+solutionContent(row)+'</div>';
  if(p==="drill"&&target.querySelector(".page-turn"))target.querySelector(".page-turn").before(panel);
  else target.append(panel);
 }
}

function projectOpeningRow(id) {
 return window.courseAnswerSheets[id]?.find(row=>row.place==="opening");
}

function projectOpening(p,title,question) {
 const row=projectOpeningRow(p.id);
 if(!row)return page(title,question,p.id+" · Đồ án nghiên cứu");
 const intro=row.intro;
 return `<header id="project-opening" class="project-opening"><a class="project-back" href="#projects">← Xưởng đồ án</a><p class="project-byline">${esc(p.id)} · ${esc(title)}</p><h1>${esc(intro.question)}</h1><p class="project-situation">${esc(intro.situation)}</p></header>
 <section class="opening-explained" aria-label="Hiểu ý nghĩa đồ án"><div><h2>Bài này giúp bạn làm được gì?</h2><p>${esc(intro.learn)}</p><details class="opening-method"><summary>Cách làm và kiến thức cần dùng</summary><p>${esc(intro.do)}</p><p><strong>Giới hạn của kết quả.</strong> ${esc(intro.limit)}</p><div class="row">${hpPills(p.units)}</div></details></div>
 <aside class="opening-example"><h2>Nhìn qua một ví dụ</h2><p>${esc(intro.example)}</p></aside></section>`;
}

function projectUnderstanding(id) {
 const row=projectOpeningRow(id);if(!row)return "";
 return `<details id="project-understanding" class="opening-test"><summary>Thử giải thích trước khi chạy code</summary><div><label for="project-explain"><strong>${esc(row.question)}</strong></label><textarea id="project-explain" rows="3" placeholder="Tôi nghĩ… vì dữ kiện…"></textarea><small id="explain-save" role="status"></small>
 <details class="opening-key"><summary>Đối chiếu cách lập luận</summary><p>${esc(row.answer)}</p><p><strong>Tự kiểm.</strong> Bạn có chỉ ra được dữ kiện nào quyết định câu trả lời và vì sao? Nếu còn vướng, mở phần cách làm hoặc học phần nền phía trên rồi thử viết lại một câu.</p><div class="row">${colabLink(row.notebook,"Chạy phép kiểm của ví dụ trên Colab ↗",row.cell)}</div></details></div></details>`;
}

function attachProjectUnderstanding(id) {
 const input=main.querySelector("#project-explain");
 if(!input)return;
 const status=main.querySelector("#explain-save");
 input.value=state.projectExplanations?.[id]||"";
 const updateStatus=()=>{status.textContent=memoryOnly?"Bản nháp đang ở trong phiên. Bạn có thể xuất từ Sổ học tập.":input.value.trim()?"Đã lưu câu giải thích trên trình duyệt này.":"";};
 updateStatus();
 input.oninput=()=>{
  state.projectExplanations??={};
  if(input.value.trim())state.projectExplanations[id]=input.value;
  else delete state.projectExplanations[id];
  save();updateStatus();
 };
}

function workshopExample() {
 const rows=["Cây A","Cây B","Cây C"].map(name=>'<div class="plant-row"><span>'+name+'</span><span class="plant-dots" aria-hidden="true">● ● ● ●</span></div>').join("");
 return `<section class="workshop-example" aria-labelledby="workshop-example-title"><figure class="plant-sample" role="img" aria-label="Ba cây A, B, C. Mỗi cây đo bốn lá, tổng cộng mười hai lá.">${rows}<figcaption>Mỗi chấm là một lá đã đo.</figcaption></figure><div><h2 id="workshop-example-title">Đo 12 lá có phải là đã đo 12 cây?</h2><p>Nếu mỗi cây cho bốn lá, bảng có 12 phép đo nhưng chỉ có ba cây. Để so các cây với nhau, ta tính trung bình các lá trên từng cây trước. Đếm nhầm lá thành cây sẽ khiến ta tưởng có nhiều bằng chứng hơn thực tế.</p><a href="#projects/DA23/tu-lam">Thử cách suy nghĩ này ở DA23 →</a></div></section>`;
}

const bookCurriculum=expansion.bookPath;
const bookChapterById=new Map(bookCurriculum.chapters.map(c=>[c.id,c]));
const bookPending=new Map();
function bookLessonNumber(s){return /^(0?[1-9]|10)$/.test(s||"")?Number(s):0;}
function bookHash(cid,n){return "#chuong-trinh/"+cid+(n?"/"+String(n).padStart(2,"0"):"");}
function bookAt(index){
 const chapter=bookCurriculum.chapters[Math.floor((index-1)/10)];
 return chapter&&index>=1?{chapter,n:(index-1)%10+1,title:chapter.lessons[(index-1)%10],id:"TS"+String(index).padStart(3,"0")}:null;
}
function bookLink(index,short=false){
 const item=bookAt(index);
 return item?link(bookHash(item.chapter.id,item.n),short?item.id:item.id+" · "+item.title):"";
}
function attachCompanionBooks(key){
 const picks=bookCurriculum.companions[key]||[];
 const place=main.querySelector(".opening-explained")||main.querySelector(".lesson-heading");
 if(!picks.length||!place)return;
 place.insertAdjacentHTML("afterend",'<details class="bc-fold"><summary>Học nền từng bước cho '+esc(key)+'</summary><div class="bc-foot">'+picks.map(i=>bookLink(i)).join("")+'</div></details>');
}
function bookSeriesLinks(id){
 const series=bookCurriculum.series.find(g=>g.books.includes(id));
 return series?'<p class="bc-book-links"><strong>Chương học theo sách</strong> '+bookCurriculum.chapters.filter(c=>c.group===series.id).map(c=>link(bookHash(c.id),c.id+" · "+c.title)).join(" ")+'</p>':"";
}
function loadBookChapter(cid){
 if(window.bookCoursePages[cid])return Promise.resolve();
 if(!bookPending.has(cid)){
  const job=new Promise((resolve,reject)=>{
   const tag=document.createElement("script");
   tag.src="expanded/tu-sach-"+cid+".js?v="+bookChapterById.get(cid).version;
   tag.onload=()=>{tag.remove();window.bookCoursePages[cid]?resolve():reject(new Error(cid));};
   tag.onerror=()=>{tag.remove();reject(new Error(cid));};document.head.append(tag);
  });bookPending.set(cid,job);job.catch(()=>bookPending.delete(cid));
 }return bookPending.get(cid);
}
function bookOutline(ch,selected){
 const start=(Number(ch.id.slice(1))-1)*10;
 return '<ol class="bc-outline">'+ch.lessons.map((t,i)=>'<li><a '+(i+1===selected?'aria-current="page" ':'')+'href="'+bookHash(ch.id,i+1)+'"><small>TS'+String(start+i+1).padStart(3,"0")+'</small> '+esc(t)+'</a></li>').join("")+'</ol>';
}
function bookSourcePrimer(){
 return '<details class="bc-fold"><summary>Phân biệt FASTA, FASTQ, FastQC và RefSeq</summary>'+bookCurriculum.primer.map(v=>'<section><h3>'+esc(v.name)+'</h3><p>'+esc(v.what)+'</p><p>'+esc(v.example)+'</p>'+link(v.url,v.source+" ↗")+'</section>').join("")+'</details>';
}
function bookSchedule(){
 return '<details class="bc-fold" id="bc-zip-schedule"><summary>Lịch 12 tuần và sản phẩm mỗi tuần</summary><p>Mỗi tuần học hai chương, trung bình bốn học phần mỗi ngày nếu học năm ngày. Với nhịp 24 tuần, dành một tuần cho mỗi chương. Làm từng bài đến khi tự giải thích được phép tính.</p>'+bookCurriculum.weeks.map(w=>{
  const a=bookCurriculum.chapters[w.week*2-2], b=bookCurriculum.chapters[w.week*2-1];
  return '<section class="bc-week"><h3>Tuần '+w.week+' · '+link(bookHash(a.id),a.id)+' và '+link(bookHash(b.id),b.id)+'</h3><p>'+esc(w.task)+'</p><p><b>Đủ để tiếp tục khi</b> '+esc(w.gate)+'</p>'+'<h4>Đồ án giao trong tuần</h4>'+(w.assigned.length?w.assigned.map(d=>link("#projects/"+d+"/zip",d+" · "+bookCurriculum.studio.find(p=>p.id===d).title)).join(" "):'<p>Ôn và bàn giao các bài đã nhận.</p>')+(w.links.some(d=>!w.assigned.includes(d))?'<p>Ôn lại · '+w.links.filter(d=>!w.assigned.includes(d)).map(d=>link("#projects/"+d+"/zip",d)).join(" ")+'</p>':"")+'</section>';
 }).join("")+'<details class="bc-fold"><summary>Đợt học thử đã kiểm những gì?</summary><p>'+esc(bookCurriculum.zipAudit.method)+'</p><p>'+esc(bookCurriculum.zipAudit.result)+'</p><ul>'+bookCurriculum.zipAudit.changes.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul></details></details>';
}
function bookShelf(){
 const current=bookAt(Number(state.bookLast)||1)||bookAt(1), done=Object.values(state.bookChecks||{}).filter(Boolean).length;
 return '<div class="book-shelf">'+page("Chương trình tin sinh học theo sách","24 chương · 10 học phần mỗi chương · 24 đồ án thực hành.")+
 '<section class="bc-start"><div><h2>'+esc(current.title)+'</h2><p>Đọc câu hỏi mở đầu, theo ví dụ từng bước, rồi thử giải đề mới trước khi mở lời giải.</p></div><div>'+link(bookHash(current.chapter.id,current.n),state.bookLast?"Tiếp tục "+current.id+" →":"Bắt đầu TS001 →","btn")+(done?'<small>'+done+' / 240 học phần đã tự kiểm</small>':'')+'</div></section>'+
 '<p><button type="button" data-open-zip-schedule>Chọn đồ án theo tuần học</button></p><label class="bc-search">Tìm học phần theo tên, khái niệm hoặc mã<input id="bc-search" type="search" placeholder="Ví dụ: FASTA, khoảng cách, TS021"></label><div id="bc-search-results" aria-live="polite"></div><div id="bc-directory">'+bookCurriculum.series.map(g=>'<section class="bc-group"><header><h2>'+esc(g.name)+'</h2><p>'+(g.id==="BA"?"Bioinformatics Algorithms: An Active Learning Approach · tập I và II":g.books.map(k=>esc(D.books.find(b=>b.id===k)?.title||k)).join(" · "))+'</p></header><div class="bc-grid">'+bookCurriculum.chapters.filter(c=>c.group===g.id).map(c=>'<a class="bc-card" href="'+bookHash(c.id)+'"><small>Chương '+Number(c.id.slice(1))+' · 10 học phần</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.goal)+'</p></a>').join("")+'</div></section>').join("")+'</div>'+bookSourcePrimer()+bookSchedule()+
 '<p class="bc-foot">'+link("#course","Bản đồ 45 bài chuyên sâu HP")+' '+link("#projects","Xưởng 24 đồ án")+' '+link("#books","Mục lục các sách nguồn")+'</p></div>';
}
function bookReferences(rows){
 return rows.map(r=>{const source=D.books.find(b=>b.id===r.book);
 return '<li><b>'+esc(source?.title||r.book)+'</b><br>Chương '+r.chapter+' · '+esc(r.title)+(r.page?' · PDF tr. '+esc(r.page):'')+'<br>'+link(r.url||"#coverage/"+r.book,r.url?"Đọc mục nguồn ↗":"Mở mục lục đối chiếu")+'</li>';
 }).join("");
}
function bookTable(table){
 if(!table)return "";
 return '<figure class="bc-table"><div tabindex="0" role="region" aria-label="Bảng minh họa, có thể cuộn ngang"><table><thead><tr>'+table.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+table.rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div><figcaption>'+esc(table.caption||"Bảng minh họa cho ví dụ trong bài.")+'</figcaption></figure>';
}
function bookPassage(s){
 return s.includes("\n")?md(s):"<p>"+esc(s)+"</p>";
}
function readingHelpPanel(h){
 if(!h)return "";
 const src="expanded/"+encodeURIComponent(h.file);
 return '<section class="bc-help"><h2>'+esc(h.title)+'</h2><ol>'+h.steps.map(step=>'<li>'+esc(step)+'</li>').join("")+'</ol>'+
 '<figure><h3>'+esc(h.figureTitle)+'</h3><a href="'+src+'" target="_blank" rel="noopener" aria-label="'+esc("Mở hình lớn · "+h.figureTitle)+'"><img loading="lazy" src="'+src+'" alt="'+esc(h.figureTitle)+'"></a><figcaption>'+esc(h.caption)+'</figcaption></figure></section>';
}
function bookOverviewImage(ch){
 return '<figure class="bc-overview"><h3>'+esc(ch.figure.title)+'</h3><img alt="'+esc(ch.figure.title)+'" src="expanded/'+esc(ch.figure.file)+'"><figcaption>'+esc(ch.figure.caption)+' <small>Số liệu minh họa tự biên soạn.</small></figcaption></figure>';
}
function bookCourseView(cid,anchor){
 const ch=bookChapterById.get(cid);
 if(!ch)return bookShelf();
 const n=bookLessonNumber(anchor), group=bookCurriculum.series.find(g=>g.id===ch.group), trail='<p class="bc-trail">'+link("#chuong-trinh","Chương trình")+' <span>/</span> '+link(bookHash(ch.id),"Chương "+Number(ch.id.slice(1)))+'</p>';
 if(!n)return '<div class="bc-chapter">'+trail+page(ch.title,ch.goal,group.name)+bookOverviewImage(ch)+(Number(cid.slice(1))<=7?bookSourcePrimer():"")+'<nav aria-label="Mười học phần">'+bookOutline(ch,0)+'</nav>'+link(bookHash(cid,1),"Học bài đầu chương →","btn")+'</div>';
 const l=window.bookCoursePages[cid][n-1],i=Number(l.id.slice(2)), previous=bookAt(i-1),following=bookAt(i+1), note=state.bookNotes?.[l.id]||"", done=!!state.bookChecks?.[l.id];
 const navRelated=(l.supplement||[]).map(x=>bookLink(x)).join(" ")+(l.applications||[]).map(v=>{const c=bookCurriculum.chapters[v-1];return link(bookHash(c.id),c.id+" · "+c.title);}).join(" ");
 const act=colabLink("colab/Tu-sach-"+cid+".ipynb","Mở đúng ô "+l.language+" trên Colab ↗",l.cell);
 const seq=(j,t)=>j?link(bookHash(j.chapter.id,j.n),t+" · "+j.title):"";
 return '<div class="bc-reader">'+trail+'<header class="bc-title"><p class="eyebrow">'+l.id+' · Học phần '+n+' / 10</p><h1>'+esc(l.title)+'</h1><p>'+esc(l.question)+'</p></header><div class="bc-layout"><aside class="bc-left"><details open><summary>Mục lục chương</summary><p>'+esc(ch.title)+'</p>'+bookOutline(ch,n)+'</details></aside>'+
 '<article class="bc-prose"><section><h2>Trước khi đọc</h2><p>'+esc(l.prereq)+'</p><dl>'+l.terms.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join("")+'</dl></section><section><h2>Hiểu vấn đề</h2>'+l.paragraphs.map(t=>'<p>'+esc(t)+'</p>').join("")+'</section>'+
 '<section><h2>Giải cùng một ví dụ</h2>'+bookTable(l.table)+'<ol class="bc-steps">'+l.worked.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ol><div class="bc-step-controls"><button data-walk>Thử giải từng bước</button><button data-step-next hidden>Hiện bước tiếp</button><small role="status" data-step-status></small></div></section>'+
 readingHelpPanel(l.readingHelp)+bookCurriculum.studio.filter(p=>p.ts===l.id).map(p=>zipBridge(p,true)).join("")+'<section class="bc-practice"><h2>Tự làm trên dữ kiện mới</h2>'+bookPassage(l.practice)+'<label for="bc-note">Lời giải thích của bạn</label><textarea id="bc-note" rows="3" placeholder="Ghi dự đoán, phép tính và lý do…">'+esc(note)+'</textarea><small id="bc-note-status" role="status">'+(note?'Đã lưu trên trình duyệt này.':'')+'</small><details class="bc-fold"><summary>Đối chiếu lời giải và mã thực hành</summary>'+bookPassage(l.solution)+'<p>Đọc đầu vào trong ô mã, dự đoán dòng in ra rồi chạy. Đổi một dữ kiện và giải thích kết quả mới.</p><ol class="bc-code-guide">'+l.guide.map(v=>'<li><b>Dòng '+v.line+'.</b> '+esc(v.note)+'</li>').join("")+'</ol><pre><code>'+esc(l.code)+'</code></pre><div class="lesson-actions">'+act+' '+link(notebookRoot+'colab/Tu-sach-'+cid+'.ipynb',"Tải notebook chương ↓")+'</div></details></section>'+
 '<section class="bc-gate"><h2>Trước khi sang bài sau</h2><p>'+esc(l.gate)+'</p><label><input type="checkbox" id="bc-check" '+(done?'checked':'')+'> Tôi đã tự làm và giải thích được kết quả.</label><span id="bc-check-status" role="status"></span></section><nav class="bc-next" aria-label="Học phần liền kề">'+seq(previous,"← Bài trước")+seq(following,"Bài tiếp →")+'</nav></article>'+
 '<aside class="bc-right"><details open><summary>Tra cứu trong bài</summary><p>'+act+'</p>'+(navRelated?'<h3>'+(l.supplement.length?'Kỹ năng dùng trong chương':'Ứng dụng ở chương')+'</h3><div class="bc-related">'+navRelated+'</div>':'')+
 (l.hp.length?'<h3>Bài giảng liên quan</h3><div class="bc-related">'+l.hp.map(h=>link("#lecture/"+h,h+" · "+(titles.get(h)||"Bài giảng"))).join("")+'</div>':'')+(l.da.length?'<h3>Đồ án ứng dụng</h3><div class="bc-related">'+l.da.map(d=>link("#projects/"+d,d+" · "+(allProjects().find(p=>p.id===d)?.title||"Hồ sơ đồ án"))).join("")+'</div>':'')+'<h3>Điểm đọc trong sách</h3><p>'+esc(l.sourceNote||"Chương nguồn cho phần lý thuyết. Ví dụ tính tay và đề tự luyện được biên soạn cho học phần.")+'</p><ul class="bc-refs">'+bookReferences(l.refs)+'</ul><details class="bc-figure-fold"><summary>Hình mở đầu chương</summary>'+bookOverviewImage(ch)+'</details></details></aside></div></div>';
}
function attachBookCourse(cid,anchor){
 const search=main.querySelector("#bc-search");
 if(search){
  const jump=main.querySelector("[data-open-zip-schedule]");
  if(jump)jump.onclick=()=>{const schedule=main.querySelector("#bc-zip-schedule");schedule.open=true;schedule.querySelector("summary").focus();schedule.scrollIntoView({block:"start"});};
  const clean=v=>v.toLocaleLowerCase("vi").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
  search.oninput=()=>{const term=clean(search.value.trim()),list=main.querySelector("#bc-directory"),dest=main.querySelector("#bc-search-results");list.hidden=!!term;
   if(!term){dest.innerHTML="";return;}
   const matches=Array.from({length:240},(_,i)=>bookAt(i+1)).filter(x=>clean(x.id+" "+x.title+" "+x.chapter.id+" "+x.chapter.title+" "+x.chapter.terms[x.n-1]).includes(term));
   dest.innerHTML='<p>'+matches.length+' học phần phù hợp.</p><ul>'+matches.map(x=>'<li>'+bookLink(Number(x.id.slice(2)))+'</li>').join("")+'</ul>';};return;
 }
 const n=bookLessonNumber(anchor),ch=bookChapterById.get(cid);
 if(!ch||!n)return;
 const item=window.bookCoursePages[cid][n-1];state.bookLast=Number(item.id.slice(2));save();
 const walk=main.querySelector("[data-walk]"),stepNext=main.querySelector("[data-step-next]"),status=main.querySelector("[data-step-status]"),steps=[...main.querySelectorAll(".bc-steps li")];
 let shown=steps.length,walking=false;
 function updateSteps(){
  steps.forEach((el,i)=>{el.hidden=i>=shown;});
  stepNext.hidden=!walking;stepNext.disabled=shown>=steps.length;
  walk.textContent=walking?"Xem toàn bộ lời giải ví dụ":"Thử giải từng bước";
  status.textContent=walking?"Đang hiện "+shown+" / "+steps.length+" bước.":"";
 }
 walk.onclick=()=>{walking=!walking;shown=walking?1:steps.length;updateSteps();};
 stepNext.onclick=()=>{shown=Math.min(shown+1,steps.length);updateSteps();};
 const notes=main.querySelector("#bc-note"),box=main.querySelector("#bc-check");
 notes.oninput=()=>{(state.bookNotes??={})[item.id]=notes.value;save();main.querySelector("#bc-note-status").textContent=memoryOnly?"Chỉ lưu được trong phiên này.":"Đã lưu trên trình duyệt này.";};
 box.onchange=()=>{(state.bookChecks??={})[item.id]=box.checked;save();main.querySelector("#bc-check-status").textContent=memoryOnly?"Chỉ lưu được trong phiên này.":(box.checked?" Đã ghi nhận.":" Đã bỏ đánh dấu.");};
 if(matchMedia("(max-width: 850px)").matches)main.querySelector(".bc-left details").open=false;
}

function zipBridge(project, inLesson=false){
 const b=project.lesson;
 const proof=b.figure||project.figure;
 const picture=proof?'<figure><img src="expanded/'+esc(proof)+'" loading="lazy" alt="'+esc(b.title)+'"><figcaption>Số liệu của ví dụ tính tay.</figcaption></figure>':'';
 const small=bookTable({headers:b.headers,rows:b.rows,caption:"Ví dụ tính tay trước khi dùng bộ dữ liệu của đồ án."});
 return '<section class="bc-help zip-bridge"><h2>'+esc(b.title)+'</h2><ol>'+b.steps.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ol>'+small+picture+
 '<p><b>Thử trên giấy.</b> '+esc(b.question)+'</p><details class="bc-fold"><summary>Kiểm ví dụ nhỏ</summary><p>'+esc(b.answer)+'</p></details>'+
 (b.code?'<details class="bc-fold"><summary>Chạy ví dụ độc lập trong R</summary><pre><code>'+esc(b.code)+'</code></pre>'+link(b.source,"Tài liệu phương pháp của DESeq2 ↗")+'</details>':'')+
 (inLesson?'<p>'+link("#projects/"+project.id+"/zip","Tự làm "+project.id+" · tuần "+project.week,"btn")+'</p>':'')+'</section>';
}
function zipStudioPage(id){
 const p=bookCurriculum.studio.find(x=>x.id===id);
 const rBook=id==="DA04"?colabLink("colab/Xuong-airway-R.ipynb","Mở ma trận đầy đủ trong Colab R ↗"):"";
 const zip="goi-do-an/"+id+".zip", name="Xuong-ZIP-"+id+".ipynb";
 return '<div class="bc-chapter zip-project">'+link("#chuong-trinh","← Lịch TS 12 tuần")+page(id+" · "+p.title,"Tuần "+p.week+" · Được dùng TS001 đến TS"+String(20*p.week).padStart(3,"0"),"Tự làm từ ZIP")+
 '<section><h2>Đề bài</h2><p>'+esc(p.brief)+'</p><h3>Kiến thức dùng tuần này</h3><div class="bc-foot">'+p.lesson.pre.map(t=>bookLink(Number(t.slice(2)))).join(" ")+'</div></section>'+
 zipBridge(p)+'<section class="bc-help"><h2>Bắt đầu bài của bạn</h2><ol><li>Ghi dự đoán và một phép kiểm có thể bác bỏ nó.</li><li>Mở sổ tự làm. Ô đầu kiểm đúng phiên bản ZIP rồi lấy riêng dữ liệu đầu vào.</li><li>Viết phép tính, vẽ hình có đơn vị, chạy biến thể và lưu bảng kết quả cùng mã nguồn.</li></ol><p>'+p.inputs.map(n=>'<code>'+esc(n.split("/").pop())+'</code>').join(' · ')+'</p><div class="row">'+colabLink("colab/"+name,"Mở sổ tự làm trên Colab ↗")+" "+rBook+" "+link(zip,"Tải "+id+".zip ↓")+" "+link(notebookRoot+"colab/"+name,"Tải notebook ↓")+'</div><details class="bc-fold"><summary>Kiểm phiên bản ZIP</summary><p><code>'+esc(p.sha256)+'</code></p></details></section>'+
 '<details class="bc-fold"><summary>Đã lưu bài, mở phần đối chiếu</summary><p>'+link("#projects/"+id,"Xem hướng dẫn và kết quả tham chiếu")+' '+link("expanded/zip-ket-qua-"+id+".png","Xem hình do nhóm học thử tự dựng")+'</p></details></div>';
}
function attachZipEntry(id){
 const p=bookCurriculum.studio.find(x=>x.id===id);
 const heading=main.querySelector(".pagehead,.lesson-heading,.opening-explained,h1");
 if(!heading)return;
 const html=p?link("#projects/"+id+"/zip","Tự làm từ ZIP · tuần "+p.week,"btn"):link("#chuong-trinh","Chọn đồ án theo lịch TS 12 tuần","btn");
 heading.insertAdjacentHTML("afterend",'<p class="zip-entry">'+html+'</p>');
}

function modRow(m,open){
 const unitLinks=m.units.map(id=>{const u=D.units.find(u=>u.id===id);return `<a href="#unit/${id}">${id} · ${esc(u.title)}</a>`;}).join("<br>");
 return `<details class="sheet" id="mod-${m.id}" ${open?"open":""}><summary><span class="level">${m.id}</span><strong>${esc(m.title)}</strong></summary><div><p><b>Chặng kỹ năng hỗ trợ</b><br>${unitLinks}</p>${m.exercises.map(ex=>`<article class="panel" id="bank-${esc(ex.id)}"><span class="tag">${esc(ex.id)}</span><h3>${esc(ex.title)}</h3><div>${md(ex.body)}</div>${ex.input?`<div class="note"><b>Dữ kiện</b>${md(ex.input)}</div>`:""}${ex.answer?`<details><summary>Đối chiếu sau khi tự làm</summary><div>${md(ex.answer)}</div></details>`:""}</article>`).join("")}<div class="row">${link("#study","Ghi nhật ký hoặc minh chứng")}${m.online!==null?link("#lab/"+m.online,"Vào buổi tương tác"):""}</div></div></details>`;
}
function map(id){return page("Ngân hàng bài ứng dụng","Bản v1.1 gom 24 bài thành 12 cụm M00–M11. Mỗi cụm có hai đề gốc, sản phẩm nộp và tiêu chí đạt. Tên HP dành cho 45 học phần của lộ trình hiện hành.","24 bài · B01–B24")+`<div class="tabs">${link("#course","45 học phần","pill")}${link("#map","24 bài ứng dụng","pill active")}${link("#unit","14 chặng kỹ năng","pill")}${link("#bridges","Bài bắc cầu","pill")}</div>`+D.modules.map(m=>modRow(m,id===m.id)).join("");}
function units(id){
 const u=D.units.find(x=>x.id===id);
 if(!u)return page("Các chặng kỹ năng","Cụm M của bản v1.1 tổ chức bài nộp. Chặng U cho biết cần biết gì trước và cách tự kiểm tra khi một bài còn khó.")+`<div class="tabs">${link("#course","45 học phần","pill")}${link("#map","24 bài ứng dụng","pill")}${link("#unit","14 chặng kỹ năng","pill active")}${link("#bridges","Bài bắc cầu","pill")}</div>`+D.units.map(x=>`<a class="card" style="margin:8px 0" href="#unit/${x.id}"><div class="row"><span class="tag">${x.id}</span><strong>${esc(x.title)}</strong></div><span class="muted">${esc(x.stage)} · ${x.hours} giờ ước tính · ${x.prereq.join(" + ")||"Bắt đầu tại đây"}</span></a>`).join("");
 const ulinks=ids=>ids.map(k=>link("#unit/"+k,k,"pill")).join(" ");
 return page(u.title,u.stage+" · "+u.hours+" giờ ước tính",u.id)+`<div class="row">${link("#unit","← Tất cả chặng")}${link("#map","Bài B01–B24")}</div><section class="panel"><b>Kiến thức đi trước</b><div class="tabs">${u.prereq.length?ulinks(u.prereq):"Có thể bắt đầu ngay."}</div>${u.prerequisiteOptions?`<p>Thêm một trong hai nhánh ${u.prerequisiteOptions.map(ids=>ulinks(ids)).join(" hoặc ")}.</p>`:""}<h3>Mục tiêu</h3>${ul(u.goals)}<h3>Ba bài học</h3>${ul(u.lessons)}<h3>Việc cần làm</h3><p>${esc(u.task)}</p><div class="note"><b>Điều kiện để đi tiếp</b><p>${esc(u.gate)}</p></div><h3>Khi còn vướng</h3><p>${esc(u.repair)}</p><h3>Kết quả dùng ở đâu?</h3><p>${esc(u.bridge)}</p><h3>Đọc có chọn lọc</h3>${ul(u.reading||[])}<div class="row">${u.sources.map(k=>link("#books/"+k,k,"pill")).join("")}${u.dataUrl?link(u.dataUrl,"Dữ liệu công khai ↗"):""}${u.methodUrl?link(u.methodUrl,"Phương pháp ↗"):""}</div></section>`;
}
function books(id){return page("Giáo trình và điểm đọc","Danh mục dùng tám nhan đề, gồm hai tập của bộ Bioinformatics Algorithms. Tra theo chương, trang in hoặc mục trực tuyến. Các bộ số liệu thực tế ghi xuất xứ trong hồ sơ ứng dụng.","Thư mục học tập")+
 `<div class="panel"><h2>Đọc theo mục lục từng sách</h2><p>Tra chương, trang PDF và học phần dùng nguồn đó.</p>${link("#coverage","Mở mục lục đối chiếu","btn")} ${rShelfLink()}</div>`+D.books.map(b=>`<details id="book-${b.id}" class="book" ${id===b.id?"open":""}><summary><span class="sourceid">${esc(b.id)}</span><span><b>${esc(b.title)}</b><small>${esc(b.authors)} · ${esc(b.edition)}</small></span></summary><div>${bookSeriesLinks(b.id)}${b.topics.map(row=>`<p><b>${esc(row[0])}.</b> ${esc(row[1])}</p>`).join("")}${b.id==="CGR"?rShelfLink():""}<p class="muted">${esc(b.pdf)} ${b.url?link(b.url,"Mở nguồn chính thức ↗"):""}</p></div></details>`).join("");
}
function listingFiles(files,prefix){return `<div class="row">${Object.keys(files).filter(x=>!x.startsWith(".")&&!x.includes("__pycache__")).map(x=>`<button class="secondary" data-file="${esc(prefix+"|"+x)}">${esc(x)}</button>`).join("")}</div>`;}
function study(selected){
 const pending=window.HubReview.rows(),m=D.program.find(m=>m.id===selected)||D.program[0],e=state.evidence[m.id]||{};
 return page("Sổ học tập","Lưu điều đã tự làm, lỗi gặp phải và bằng chứng cho từng học phần. Có thể xuất ghi chú Markdown để mở trong Obsidian.")+
 `<div class="panel"><h2>Câu cần ôn</h2>${pending.length?pending.map(p=>{const q=reviewTarget(p.key);return `<p>${link(q.url,q.label)} <small>${p.correctDays?"Đã đúng một ngày. Ôn tiếp vào ngày khác.":"Đã trả lời sai. Hãy thử lại."}</small></p>`;}).join(""):"<p>Chưa có câu nào trong hàng ôn. Câu trả lời sai sẽ quay lại cho đến khi bạn làm đúng vào hai ngày khác nhau.</p>"}</div>
 ${chapterNoteIndex()}
 <section class="panel"><h2>Nhật ký thực hành</h2><label for="notes">Dự đoán, kết quả, nguyên nhân sai và lần thử kế tiếp</label><textarea id="notes" rows="5" placeholder="Tôi dự đoán… Sau khi đổi mẫu số, tôi thấy…">${esc(state.notes)}</textarea><div class="row"><button id="notes-save" class="btn">Lưu ghi chú</button><button id="notes-export" class="secondary">Xuất Markdown ↓</button><span id="note-status" role="status" class="muted"></span></div></section>
 <section class="panel"><h2>Minh chứng hoàn thành</h2><label for="mchoose">Học phần</label> <select id="mchoose">${D.program.map(x=>`<option value="${x.id}" ${m.id===x.id?"selected":""}>${esc(x.id+" · "+x.title)}</option>`).join("")}</select><p>Chấm mỗi tiêu chí từ 0 đến 2. Mức 2 nghĩa là bạn có thể giải thích và lặp lại trên dữ liệu mới. Cần tổng ít nhất 8/10, hai mục đầu đều từ 1 trở lên.</p>
 <form id="rubric"><div class="scroll"><table><tr><th>Tiêu chí</th><th>Tự chấm</th></tr>${D.rubric.map((c,i)=>`<tr><td><label for="r${i}">${esc(c)}</label></td><td><select id="r${i}" name="r${i}" required><option value="">—</option>${[0,1,2].map(v=>`<option value="${v}" ${e.scores?.[i]===v?"selected":""}>${v}</option>`).join("")}</select></td></tr>`).join("")}</table></div>
 <label for="proof">Minh chứng và kết quả khi thay đầu vào</label><textarea id="proof" required rows="2" placeholder="Tên tệp hoặc liên kết, dữ liệu đã đổi và kết quả quan sát">${esc(e.proof||"")}</textarea><button class="btn">Ghi nhận minh chứng</button> <span class="feedback" id="rubric-msg" role="status"></span></form></section>`;
}
function asNote(){const projectNotes=Object.entries(state.projectExplanations||{}).filter(([,v])=>v.trim()).map(([k,v])=>"## Tự giải thích "+k+"\n\n"+v);const chapterNotes=Object.entries(state.chapterNotes||{}).filter(([,v])=>v.trim()).map(([k,v])=>"## Ghi chú "+k+"\n\n"+v);const items=Object.entries(state.evidence).map(([id,e])=>`## ${id}\n\n${e.proof}\n\nĐiểm tự chấm: ${e.scores.join(" + ")} / 10.`);const r=window.HubReview.rows().map(p=>"- "+reviewTarget(p.key).label);return "# Nhật ký Bioinformatics Learning Hub\n\n"+state.notes+"\n\n"+[...chapterNotes,...projectNotes].join("\n\n")+"\n\n"+items.join("\n\n")+"\n\n## Câu cần ôn\n\n"+(r.join("\n")||"Chưa có.")+"\n";}
function attachStudy(){
 const notes=document.getElementById("notes"),status=document.getElementById("note-status");
 notes.oninput=()=>{state.notes=notes.value;save();status.textContent=memoryOnly?"Đang giữ trong phiên. Xuất Markdown để lưu.":"Đã lưu trên trình duyệt này.";};
 document.getElementById("notes-save").onclick=()=>notes.oninput();document.getElementById("notes-export").onclick=()=>{state.notes=notes.value;save();download("Nhat-ky-tin-sinh.md",asNote(),"text/markdown;charset=utf-8");};
 const sel=document.getElementById("mchoose");sel.onchange=()=>location.hash="#study/"+sel.value;
 document.getElementById("rubric").onsubmit=ev=>{ev.preventDefault();const scores=D.rubric.map((x,i)=>+document.getElementById("r"+i).value),proof=document.getElementById("proof").value.trim(),msg=document.getElementById("rubric-msg");if(!proof){msg.textContent="Bổ sung tên sản phẩm và một kết quả trên đầu vào mới.";return;}if(scores[0]===0||scores[1]===0||scores.reduce((a,b)=>a+b,0)<8){delete state.evidence[sel.value];save();msg.textContent="Chưa đạt ngưỡng. Mở chặng liên quan và làm bài đổi dữ liệu trước khi chấm lại.";return;}state.evidence[sel.value]={scores,proof};save();msg.textContent=memoryOnly?"Đã ghi trong phiên. Hãy xuất Markdown để lưu.":"Đã lưu minh chứng tự đánh giá.";};
}
const loadingLectures=new Map();
function loadLecture(id){
 if(!loadingLectures.has(id)){
  const job=new Promise((resolve,reject)=>{
   const tag=document.createElement("script");const extra=expandedById.get(id)||rById.get(id), rev=extra?.version||D.chapterVersions?.[id];tag.src=(extra?"expanded/":"src/chapters/")+id+".js"+(rev?"?v="+rev:"");
   tag.onload=()=>{tag.remove();loadedChapter(id)?resolve():reject(new Error(id));};
   tag.onerror=()=>{tag.remove();reject(new Error(id));};
   document.head.append(tag);
  });
  loadingLectures.set(id,job);
  job.catch(()=>loadingLectures.delete(id));
 }
 return loadingLectures.get(id);
}
let navigation=0;
async function render(initial=false){
 const visit=++navigation;
 let [raw,arg,anchor]=location.hash.slice(1).split("/");
 if(!raw){raw="chuong-trinh";history.replaceState(null,"","#chuong-trinh");}
 if((raw==="course" && titles.has(arg)) || (raw==="lecture" && !titles.has(arg))){
  arg=titles.has(arg)?arg:titles.has(state.lastCourse)?state.lastCourse:"HP01";
  raw="lecture";history.replaceState(null,"","#lecture/"+arg+(anchor?"/"+anchor:""));
 }
 if(expandedById.has(arg)&&["drill","workshop"].includes(raw)){anchor=raw==="drill"?"chapter-checkpoint":"lab-companion";raw="lecture";history.replaceState(null,"","#lecture/"+arg+"/"+anchor);}
 const screen=screenName[raw]?raw:"home";
 document.title=screenName[screen]+" · Bioinformatics Learning Hub";
 document.querySelectorAll("nav a").forEach(n=>{if(n.dataset.screen===({"sach-r":"books","doc-sau":"books","hoc-thu":"course",calendar:"course",workshop:"course",coverage:"books",drill:"course",terms:"course",lecture:"lecture",map:"course",exam:"course",unit:"course",bridges:"course",cases:"lab"}[screen]||screen))n.setAttribute("aria-current","page");else n.removeAttribute("aria-current");});
 if((screen==="lecture" || (screen==="sach-r"&&rById.has(arg))) && !loadedChapter(arg)){
  main.innerHTML='<p role="status">Đang mở bài giảng '+esc(arg)+'…</p>';
  try{await loadLecture(arg);}
  catch{if(visit===navigation){main.innerHTML='<p>Chưa mở được bài '+esc(arg)+'.</p><button id="retry-lecture">Thử mở lại</button>';main.querySelector("button").onclick=()=>render();}return;}
  if(visit!==navigation)return;
 }
 if(screen==="chuong-trinh" && bookChapterById.has(arg) && bookLessonNumber(anchor)){
  main.innerHTML='<p role="status">Đang mở học phần…</p>';
  try{await loadBookChapter(arg);}
  catch{if(visit===navigation){main.innerHTML='<p>Chưa tải được học phần.</p><button>Thử lại</button>';main.querySelector("button").onclick=()=>render();}return;}
  if(visit!==navigation)return;
 }
 const blindZip=screen==="projects" && anchor==="zip" && bookCurriculum.studio.some(p=>p.id===arg);
 const sheetKey=blindZip?null:answerKey(screen,arg);
 let sheetReady=true;
 if(sheetKey){try{await loadAnswerSheet(sheetKey);
  if(screen==="lecture"){const earlier=D.program.find(c=>c.id===arg)?.prereq||[];await Promise.allSettled(earlier.slice(-2).filter(k=>expansion.answerVersions[k]).map(loadAnswerSheet));}
 }catch{sheetReady=false;}if(visit!==navigation)return;}
 const idx=/^[012]$/.test(arg||"")?+arg:0;
 const view={"chuong-trinh":()=>bookCourseView(arg,anchor),"sach-r":()=>rById.has(arg)?rReading(window.courseChapters[arg]):rShelf(),"doc-sau":bookExtensionsPage,"hoc-thu":peerReviewPage,calendar:()=>calendarPage(),workshop:()=>coursePage(arg),coverage:()=>catalogPage(arg),drill:()=>drillPage(arg),home:desk,terms:glossaryPage,lecture:()=>lecturePage(arg),projects:()=>blindZip?zipStudioPage(arg):anchor==="tu-lam"&&expansion.practice[arg]?studentProjectPage(allProjects().find(p=>p.id===arg)):projectsPage(arg),exam:()=>examPage(arg),course:()=>coursePage(arg),map:()=>map(arg),unit:()=>units(arg),books:()=>books(arg),study:()=>study(arg),lab:()=>`<div class="row" style="margin-bottom:1rem">${link("#cases","Hồ sơ dữ liệu thật →")}</div>`+window.HubLab.render(idx),cases:()=>casePage(arg),bridges:bridgeLessons};
 if((screen==="workshop"||screen==="lecture")&&titles.has(arg)){state.lastCourse=arg;save();}
 main.innerHTML=view[screen]();
 if(screen==="chuong-trinh")attachBookCourse(arg,anchor);
 if(["lecture","projects"].includes(screen)&&!blindZip)attachCompanionBooks(arg);
 if(screen==="projects"&&!blindZip)attachZipEntry(arg);
 if(sheetKey){if(sheetReady)attachPracticeAnswers(screen,sheetKey,anchor);else showAnswerRetry();}
 attachStudio();
 attachLecture();
 attachStudyDesk(screen,arg);
 attachBookReader(screen,arg);
 if(screen==="drill")attachDrill(arg);
 if(screen==="projects")attachExperiment(arg);
 if(screen==="coverage")attachCatalog();
 if(screen==="terms")attachGlossary();
 if(screen==="lab"){state.last=idx;save();window.HubLab.attach(idx);}
 if(screen==="study")attachStudy();
 main.querySelectorAll("[data-file]").forEach(b=>b.onclick=()=>{const [set,...rest]=b.dataset.file.split("|");const path=rest.join("|"),file=(set==="case"?D.caseFiles:set==="protein"?D.proteinFiles:D.labFiles)[path];if(file!==undefined)download(path.split("/").pop(),file);});
 if(!initial){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"});}
 if(screen==="map"&&arg?.match(/^M\d{2}$/))document.getElementById("mod-"+arg)?.scrollIntoView();
 if(screen==="lecture" && /^(definition-\d+-\d+|recall-[A-Za-z0-9-]+|lab-companion|sources-guide|bridge-lesson|learner-bridge|calendar-panel|chapter-checkpoint|recall-deck|chapter-note|concept-new-\d+|reading-\d+)$/.test(anchor||"")){
  requestAnimationFrame(()=>{const term=document.getElementById(location.hash.split("/")[2]);if(term){if(term.matches("details.recall-card"))term.open=true;if(term.id.startsWith("concept-new-"))term.closest("details").open=true;if(term.id==="chapter-note"){term.closest(".margin-fold").open=true;term.closest(".side-note").open=true;term.focus({preventScroll:true});}(term.closest("p,li,td,th,h3")||term).scrollIntoView({block:"center"});term.querySelector("summary,button")?.focus({preventScroll:true});}});
 }
 if(screen==="sach-r" && /^r-(?:buoc-\d+|khai-niem|luyen|nguon)$/.test(anchor||""))requestAnimationFrame(()=>{const el=document.getElementById(anchor);if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:"start"});}});
 if(screen==="books"&&arg)document.getElementById("book-"+arg)?.scrollIntoView();
}
document.querySelector(".skip").addEventListener("click",event=>{event.preventDefault();main.focus();});
window.addEventListener("hashchange",()=>render());render(true);
})();
