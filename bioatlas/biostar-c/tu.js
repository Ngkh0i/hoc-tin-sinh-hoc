/* Tủ sách Biostar · mọi thao tác đọc và tìm đều ở máy người học */
(()=>{
'use strict';
// Hình được ghi từ chính đầu ra của sổ thử. Không nhận dữ liệu hoặc điểm từ Google.
function labView(info,enc,part='both'){
 if(!info)return '';
 const {pictures,predict:p}=info;
 const tab=(v,i)=>`<button type="button" data-lchart="${i}" aria-pressed="${!i}" aria-controls="kq-so-${i}">${i+1} · ${enc(v.title)}</button>`;
 const one=(v,i)=>`<div id="kq-so-${i}" class="resultPlot" ${i?'hidden':''}>
   <a href="${enc(v.pic)}" title="Xem ảnh đúng kích thước" target="_blank" rel="noopener"><img src="${enc(v.pic)}" width="${v.w}" height="${v.h}" loading="lazy" alt="${enc(v.title)}. ${enc(v.note)}"></a>
   <p>${rich(v.note)}</p><details><summary>Python · Xem ô mã thứ ${v.i}</summary>
   <p>Hình lấy từ lần chạy thử với dữ liệu ban đầu. Trong Colab, chạy các ô phía trên trước để có đủ biến và hàm.</p>
   <pre tabindex="0"><code>${enc(v.code.trim())}</code></pre></details></div>`;
 const guess=`<section class="lguess"><div class="over">Trước khi chạy sổ</div>
 <label for="ket-qua-so">${rich(p.q)}</label>
 <div class="linput"><input type="text" id="ket-qua-so" inputmode="decimal" maxlength="25" placeholder="Nhập một số" autocomplete="off" aria-describedby="lg-msg">
 <button type="button" data-ljudge>Thử đáp án</button><button type="button" data-lhint>Gợi ý</button></div>
 <p id="lg-msg" aria-live="polite" role="status"></p></section>`;
 const graph=`<div class="lhead"><b>Đọc hình từ sổ</b><small>${pictures.length} kết quả · Bấm hình để xem lớn</small></div>
 <div class="lchoices">${pictures.map(tab).join('')}</div>
 ${pictures.map(one).join('')}`;
 return `<div class="labview" id="${part==='graph'?'hinh-so':'thu-truoc'}">${part==='graph'?'':guess}${part==='guess'?'':graph}</div>`
}
function labAct(info,el){
 const pane=el.closest('.labview');if(!pane||!info)return;
 const d=el.dataset,p=info.predict,txt=pane.querySelector('#lg-msg'),inp=pane.querySelector('#ket-qua-so');
 if(d.lchart!==undefined){
   for(const b of pane.querySelectorAll('[data-lchart]'))b.setAttribute('aria-pressed',String(b===el));
   for(const block of pane.querySelectorAll('.resultPlot'))block.hidden=block.id!=='kq-so-'+d.lchart
   return
 }
 txt.dataset.state='hint';
 if(d.lhint!==undefined){txt.textContent=p.why;return}
 if(d.ljudge===undefined)return;
 const raw=inp.value.trim().replace(/\u2212/g,'-').replace(',','.'),v=Number(raw);
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)||!Number.isFinite(v)){
   txt.textContent='Hãy nhập một số. Dùng dấu phẩy cho phần thập phân, viết liền các chữ số của phần nguyên.';inp.focus();return
 }
 if(Math.abs(v-p.num)<1e-9){txt.dataset.state='ok';txt.textContent='Đúng rồi. '+p.correct;return}
 txt.textContent='Thử lại. '+(p.answers[String(v)]||p.why);inp.focus({preventScroll:true});inp.select()
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button[data-lchart],button[data-ljudge],button[data-lhint]');if(b)labAct(D.labDemo||D.cap,b)
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'&&ev.target.id==='ket-qua-so'&&!ev.isComposing){ev.preventDefault();ev.target.closest('.labview').querySelector('[data-ljudge]').click()}
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='ket-qua-so')ev.target.closest('.labview').querySelector('#lg-msg').textContent=''
});

const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)),e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'), rich=x=>e(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>'),f=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[._—–\s-]+/g,' ').trim();
const root=$('#tusach'),D=JSON.parse($('#mucluc').textContent),{rows,books,links,labs}=D,by=Object.fromEntries(rows.map(v=>[v.key,v])),T=g=>books.find(b=>b.g===g),B='ba.bsb.v1.',HC='ba.bsc.v1.',U='ba.bsa.a1.',get=(s,base)=>{try{return JSON.parse(localStorage.getItem(s))??base}catch(err){return base}}, put=(s,v)=>{try{localStorage.setItem(s,JSON.stringify(v));return true}catch(err){return false}}, query=$('#tim'),pad=x=>String(x).padStart(2,'0'), total=(a,n)=>a.reduce((t,v)=>t+v[n],0);
const ico=(s,cls='')=>`<svg class="ico ${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${s}"/></svg>`;
const next=ico('M4 12H20m-7-7 7 7-7 7'),arrow=ico('M5 19 19 5M7 5h12v12'),back=ico('M20 12H4m7-7-7 7 7 7'),check=ico('M3 13l6 6L21 5');
const sRows=g=>rows.filter(q=>q.g===g),sLinks=g=>links.filter(q=>q.g===g),state=r=>get((r.level==='A'?U:r.level==='HC'?HC:B)+r.n,{}),done=r=>Object.values(state(r).q||{}),due=r=>done(r).filter(v=>v&&(!v.ok||v.due<=Date.now())).length,post=k=>by[k].href;
const ext=(url,label,cls='')=>`<a class="foreign ${cls}" target="_blank" rel="noopener noreferrer" href="${e(url)}">${e(label)} ${arrow}</a>`;
const home=`<a class="return" href="#sach">${back} Tủ sách</a>`;
const route=()=>location.hash.slice(1)||'sach';
const labels={doc:'Có ghi chép đọc',mot_phan:'Đọc một phần',muc_luc:'Mới có mục lục'};
// Mốc C · Giữ thứ tự biên soạn tách khỏi thứ tự học
const cKey=i=>'BS-'+String(i).padStart(3,'0'), cRows=rows.filter(v=>v.level==='HC'), deepH=rows.filter(v=>['A','B','HC'].includes(v.level));
const cnk=(k,t='',sub='')=>`<a href="${post(k)}${sub}">${e(t||k)}</a>`;
function newDemo(grouped){
 const a=grouped?[6,0,6,0]:[0,0,6,0,0,0,1,2,3,0,0,0],w=389/a.length;
 const mark=a.map((n,j)=>{
  let x=49+w*j+w*.5;
  return `<rect x="${x-.415*w}" y="${116-14*n}" rx="3" width="${.83*w}" height="${14*n||1}" fill="${n?(grouped||j<3?'var(--gold)':'var(--mint)'):'var(--border)'}"/>
   <text x="${x}" y="${108-14*n}" class="lab" text-anchor="middle">${n||''}</text>
   <text x="${x}" y="140" class="ax" text-anchor="middle">${grouped?(3*j+1)+'–'+(3*j+3):j+1}</text>`
 }).join('');
 return `<div class="demohead"><a href="${post('BS-042')}#thu-truoc">Thử ngay · BS-042 ${arrow}</a>
 <button id="cscale" aria-pressed="${!grouped}">${grouped?'Tách từng bàn':'Gộp ba bàn'} ⇄</button></div>
 <svg class="mini" viewBox="0 0 454 155" role="img" aria-label="Lượt xem theo ${grouped?'nhóm ba bàn':'bàn'} lần lượt là ${a.join(', ')}">
 <text x="7" y="17" class="ax">Lượt</text><text x="434" y="17" text-anchor="end" class="ax">Tổng cộng 12 lượt</text>
 ${[0,3,6].map(v=>`<line x1="43" y1="${116-v*14}" x2="440" y2="${116-v*14}" stroke="var(--line)" stroke-dasharray="${v?'3 5':'none'}"></line><text x="19" y="${121-v*14}" class="ax">${v}</text>`).join('')}
 ${mark}</svg><div aria-live="polite" class="hint">${grouped?'Hai nhóm cao nhất đều có 6 lượt. Bàn đông nhất của mỗi nhóm có đông như nhau?':'Bàn 3 có 6 lượt. Bàn 9 có 3. Khi gộp, chênh lệch này biến mất.'}</div>`
}
const stepsC=[
 ['Đọc một hình','Đọc từ thước, biên và đơn vị. Khi hai hình có cùng dáng, hãy thử giữ chung một thước.','Đưa được hai cách ghi về cùng một tập vị trí. Chỉ ra chỗ vẫn chưa khớp.'],
 ['Gọi đúng tên','Lần từ một nhãn đến đối tượng và những quan hệ được phép đọc. Hãy hỏi liệu hai lối đi có gặp cùng một đích.','Phân biệt tên, mã và vai trò. Đếm đường đi rồi đếm lại số nút khác nhau.'],
 ['Kiểm kết luận','Từ một dòng chú giải trở về bằng chứng của nó. Thử thay tập so sánh hoặc lấy lại chữ số đã làm tròn.','Nêu tập nào có cơ hội được chọn và điều sẽ làm thay đổi kết luận.']
];
function cAside(){
 let tried=total(cRows,'quiz'),num=cRows.reduce((s,r)=>s+done(r).length,0),wrong=cRows.reduce((s,r)=>s+due(r),0);
 return `<aside class="asideb">${continueBox()}<div class="fact"><h3>Sổ tự kiểm</h3>
 <div>Đã trả lời <b>${num} / ${tried}</b></div><progress aria-label="Câu đã trả lời" value="${num}" max="${tried}"></progress>
 <a href="#on" class="alink">${wrong?wrong+' câu cần ôn':'Xem sổ ôn tập'} ${next}</a>
 <p>Điểm các bài nền cũ vẫn ở bản B. Câu luyện mới tính riêng.</p><a class="alink" href="#doc-hinh">Tự đọc hình · ${efCount()} / 10 bài ${next}</a></div>
 <div class="fact"><h3>Đọc cùng sách</h3><p>Handbook 2024, trang PDF 393–416, 419–431 và 434–469. Tính từ bìa.</p>
 <p>${D.on?'Bản web dùng hình tự vẽ. Có bản riêng trên máy? Chọn <b>Mở ảnh riêng</b> trong bài rồi mở tệp <b>Anh-Handbook-C.bsa</b> để hiện các hình sách.':'Có 97 vùng trích đặt trong bài. Nút <b>Soi hình</b> ở 33 hình cho phép phóng từng chi tiết, dùng phím ← và → để chuyển vùng.'}</p>
 <a href="#trang-H-438" class="alink">Thử tra trang 438 ${arrow}</a></div>
 ${recommendations([['BS-005','Nền sinh học'],['BS-019','Dòng và cột'],['BS-024','P-value'],['BS-025','Khi thử nhiều lần']],false)}
 </aside>`
}
function cPath(){
 const cn=D.road[0],m=cn.chunks;
 return `<div class="bsgrid cboard"><nav class="catalog" aria-label="Mốc C"><div class="sectitle">Trong mốc C</div>
 ${m.map(([id,range,arr],i)=>`<a class="titem" data-spot="lot-${id}" href="#moc-C-${id}">${id} · ${stepsC[i][0]}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#doc-hinh">Tự đọc hình ${next}</a><a class="titem" href="#tong-hop">Bài tổng hợp ${next}</a>
 <a class="titem" href="#colab-BS-042">12 sổ Colab</a><a class="titem" href="#tinh-lai">Tính lại 33 chi tiết</a><a class="titem" href="#hoc-sau">18 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a>
 <a class="titem" href="#handbook">Mục lục Handbook</a></nav>
 <div class="centerb">${home}<div class="kicker">Mốc C &nbsp; / &nbsp; Handbook 042–051</div>
 <h1>Từ một hình đến một kết luận</h1>
 <p class="subtitle">Hai cột đều cao sáu ô. Liệu điểm đông nhất ở bên trái cũng đông bằng bên phải? Bắt đầu với mười hai bàn đọc sách. Cuối mốc, bạn sẽ dùng cách kiểm ấy để đọc một bảng làm giàu chức năng.</p>
 <div class="barbtn"><a class="start" href="${post('BS-042')}">Bắt đầu từ 042 ${next}</a><a class="soft" href="#tinh-lai">Tính lại 33 chi tiết</a><a href="#tong-hop" class="alink">Bài tổng hợp ${arrow}</a></div>
 <p class="blurb">10 chương · ${total(cRows,'unit')} mục học · ${total(cRows,'art')} hình tương tác · 12 sổ thực hành</p>
 ${m.map(([id,range,arr],i)=>`<section class="cg" id="lot-${id}"><h2 class="und"><span>${id}</span> ${stepsC[i][0]}</h2><p class="blurb">${stepsC[i][1]}</p>
 ${arr.map(n=>entry(by[cKey(n)])).join('')}
 <div class="exitline"><small>Khi gấp sách lại</small>${stepsC[i][2]}</div></section>`).join('')}
 <div class="capnext"><h2>Đến lượt bạn duyệt một báo cáo</h2><p>Hai mươi bốn cuốn sách, một kho đóng cửa và một nhãn chưa rõ. Bạn sẽ giữ lại điều nào trong kết luận của tác giả?</p>
 <a class="start" href="#tong-hop">Mở bài tổng hợp ${next}</a></div></div>${cAside()}</div>`
}
function syllabus(){
 const all=D.road,deal=all.length;
 const planCard=t=>`<details class="cplan" id="plan-${t.id}" ${route()==='lo-trinh-'+t.id?'open':''}><summary>
 <span class="stageNo">${t.id}</span><span>${e(t.title)}<small>${e(t.range)} · ${t.count} chương · ${t.pages} trang</small></span>
 <span>${t.id==='C'?'Học sâu':'Dự kiến'}</span></summary><div class="insidePlan">
 <h3>${e(t.ask)}</h3><p>${e(t.passage)}</p>
 <p><b>Nên biết trước</b> &nbsp; ${e(t.before)}</p>
 <p><b>Thực hành</b> &nbsp; ${e(t.lab)}</p>
 ${t.chunks.map(([k,z,u])=>`<div class="blockPlan"><b>${k}</b><div>${u.map(i=>cnk(cKey(i),cKey(i).slice(3)+' · '+by[cKey(i)].name)).join('')}</div></div>`).join('')}
 <a class="alink" href="#lo-trinh-${t.id}">Liên kết đến mốc ${t.id} ${arrow}</a>${t.id==='C'?` &nbsp; <a href="#moc-C" class="soft">Mở mốc C ${next}</a>`:''}
 </div></details>`;
 return `<div class="bsgrid"><div class="catalog" role="navigation" aria-label="Các mốc">
 <div class="sectitle">16 mốc biên soạn</div>${[['C','C · Hình đến kết luận'],['D','D · So báo cáo'],['E','E–G · Nền và công cụ'],['H','H–J · Đọc dữ liệu'],['K','K–M · Đối chiếu'],['N','N–Q · Diễn giải'],['R','R · Tổng kết']].map(([k,t])=>`<a class="titem" href="#lo-trinh-${k}">${t}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#handbook">Mục lục Handbook</a><a class="titem" href="#moc-C">Học mốc C ${next}</a></div>
 <div class="centerb">${home}<div class="kicker">Handbook &nbsp; / &nbsp; Lộ trình biên soạn</div>
 <h1>136 chương qua ${deal} mốc</h1>
 <p class="subtitle">Từ 8 chương đã học sâu ở A và B, mốc C nâng thêm 10 chương. Bạn có thể đọc ngay cả 126 bài nền còn lại. D đến R là kế hoạch nâng từng bài, mỗi mốc có câu hỏi cần giải quyết và bài thực hành riêng.</p>
 <div class="barbtn"><a href="#moc-C" class="start">Học theo mốc C ${next}</a><a class="soft" href="#hoc-sau">Xem 18 chương học sâu</a></div>
 <p class="blurb">Chọn một mốc để xem danh sách bài. Mốc đánh dấu thứ tự biên soạn. Người mới có thể đi từ sinh học, đọc bảng và thống kê trước.</p>
 ${all.map(planCard).join('')}</div>
 <aside class="asideb"><div class="fact"><h3>Chuẩn học sâu</h3><p>Đoán từ một ví dụ quen thuộc. Đọc lại ảnh và đơn vị trong sách. Thay một dữ kiện, kiểm bằng sổ, rồi tự viết kết luận khi gặp bảng lạ.</p>
 <p>Số trang tính theo PDF 2024, chỉ cộng các chương thuộc mốc. A và B được giữ riêng.</p>
 <a class="alink" href="${post('BS-024')}">Đọc chương 24 ${next}</a></div>${recommendations([['BS-005','Nền sinh học'],['BS-019','Đọc bảng'],['BS-024','Hiểu phép kiểm'],['BS-025','Nhiều phép thử']],false)}</aside>
 </div>`
}
function compareWard(both,yes){
 const found=4+Number(yes),tot=9+Number(both)+Number(yes),N=both?24:12,rr=found*N/6/tot;
 const fmt=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:2});
 const one=(k,s,v,c)=>`<div class="frac"><b>${k}</b><span aria-hidden="true"><i style="width:${s*100/v}%;background:var(--${c})"></i></span><strong>${s}/${v} · ${fmt(s*100/v)}%</strong></div>`;
 return `<div class="fracbox">
 ${one('Trưng bày',found,6,'gold')}${one(both?'Hai kho':'Kho Bắc',tot,N,'mint')}
 <p>Tỷ số &nbsp; <b>${fmt(rr)} lần</b>. ${both?'Có 12 cuốn không thể đến kệ trong thời gian này. Hãy thử thu tập so về kho Bắc.':yes?'Hai tỷ lệ bằng nhau khi tính Bắc 05 có M ở cả hai phía.':'Tỷ lệ trên kệ thấp hơn ở kho Bắc. Mẫu nhỏ chưa đủ chứng minh chủ ý của người chọn.'}</p>
 <small>${yes?'Giả định Bắc 05 có M.':'Tạm xem Bắc 05 không có M. Đây cũng là số đã có phiếu xác nhận M.'}</small></div>`
}
const capKey='ba.bsc.v1.tonghop';
function finalMark(){
 const l=labs.find(z=>z.k==='BS-C'),v=get(capKey,{});
 const pen=(k,t)=>`<label class="capNote">${e(t)}<textarea rows="3" maxlength="7000" data-scratch="${k}" spellcheck="false">${e(typeof v[k]==='string'?v[k]:'')}</textarea></label>`;
 return `<div class="bsgrid"><div class="catalog" role="navigation" aria-label="Bài tổng hợp">
 <a class="return" href="#moc-C">${back} Về mốc C</a>
 <div class="sectitle">Ba lần kiểm</div>
 <a class="titem" href="#tong-hop-1">01 · Đọc ảnh</a><a class="titem" href="#tong-hop-2">02 · Xem phiếu</a>
 <a class="titem" href="#tong-hop-3">03 · Chọn tập so</a><a class="titem" href="#tong-hop-4">Kết luận và Colab</a>
 <div class="cut"></div><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a></div>
 <div class="centerb finalmark"><div class="kicker">Bài tổng hợp &nbsp; / &nbsp; Mốc C</div>
 <h1>Bốn trong sáu, thế là nhiều?</h1>
 <p>Hãy duyệt một câu cho tờ giới thiệu triển lãm. Mỗi lần chỉ mở thêm một nguồn bằng chứng. Tất cả số liệu ở đây là giả định.</p>
 <blockquote>“Bốn trong sáu cuốn có bản đồ, cao gấp 1,6 lần mức chung. Rõ ràng ban tổ chức ưu tiên bản đồ.”</blockquote>
 <p>Thư viện có hai kho Bắc và Nam. Mỗi kho có 12 ngăn, đánh số từ 01 đến 12. Mỗi ngăn giữ một cuốn. Kệ triển lãm lấy các cuốn Bắc 01–06.</p>
 <section id="round-1"><h2 class="und">01 &nbsp; Hai hình cùng dáng</h2>
 <p>Bảng ghi lượt xem từng ngăn. Thử gộp ba ngăn liên tiếp. Nếu mỗi kho tô đậm theo mức cao nhất của chính nó, hai kho có dáng giống nhau. Ngăn 08 của hai kho có bằng nhau?</p>
 <div id="readbars">${shelfBars(true,false)}</div>
 ${pen('pic','Ghi một điều hai hình cùng cho thấy và một điều bị che đi.')}
 <details><summary>Đối chiếu theo đơn vị</summary><p>Bốn tổng ở Bắc là 6, 0, 6, 0. Ở Nam là 3, 0, 3, 0. Khi lấy mỗi hàng chia cho đỉnh riêng, hai hàng đều trở thành 1, 0, 1, 0. Tách ngăn thì Bắc 08 có hai lượt và Nam 08 có một lượt. Hai lượt xem vẫn chỉ hướng tới một cuốn ở Bắc 08.</p></details></section>
 <section id="round-2"><h2 class="und">02 &nbsp; Một cuốn có thể nhận nhiều phiếu</h2>
 <p>Gọi “có bản đồ” là M. T và U là hai loại bản đồ. L thuộc cả T lẫn U. D chỉ có nghĩa cuốn sách được nhắc trong một bài viết về bản đồ.</p>
 <div class="capsheet"><table><thead><tr><th>Cuốn</th><th>Phiếu đã đọc</th><th>Nguồn</th></tr></thead><tbody>
 ${[['Bắc 01','L, L','S1 và S2'],['Bắc 02','T','S1'],['Bắc 03','U','S1'],['Bắc 04','M','S2'],['Bắc 05','D','S3'],['Bắc 06','Đã xác nhận không có M','Kiểm riêng']].map(ls=>`<tr>${ls.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}
 </tbody></table></div>
 <p>Bắc 07–11 đều có T. Nam 01 có U. Bắc 12 và Nam 02–12 đã được xác nhận không có M. Chỉ Bắc 05 còn chưa rõ.</p>
 ${pen('claims','Viết cách bạn đếm một cuốn khi có hai nguồn và hai đường tới M.')}
 ${labView(D.cap,e,'guess')}
 <details><summary>Vì sao người viết ra con số 1,6?</summary><p>Hai nguồn ở Bắc 01 đi theo hai đường, cho bốn lượt suy ra M. Cộng ba lượt của 02, 03, 04 là bảy lượt, nhưng chỉ bốn cuốn. Ngoài kệ còn sáu cuốn đã xác nhận. Tỷ lệ đã xác nhận trên kệ chia cho tỷ lệ của hai kho là (4/6) ÷ (10/24) = 1,6. Hãy thử nêu điều kiện để phép so này trả lời đúng câu hỏi ban đầu.</p></details></section>
 <section id="round-3"><h2 class="und">03 &nbsp; Một ghi chú đến muộn</h2>
 <p><b>Kho Nam đóng cửa suốt đợt chọn sách.</b> Hãy thử đổi tập so sánh trước. Sau đó đổi giả định về Bắc 05. Vì sao mỗi lần đổi trạng thái cuốn này, hai thanh đều dịch chuyển?</p>
 <div class="capExp"><fieldset><legend>Những cuốn dùng làm mốc so</legend><label><input type="radio" name="nen" value="all" checked> Cả hai kho</label><label><input type="radio" name="nen" value="north"> Kho Bắc</label></fieldset>
 <label><input type="checkbox" id="maybeM"> Giả sử Bắc 05 có M</label><div id="checkExp" aria-live="polite">${compareWard(true,false)}</div></div></section>
 <section id="round-4"><h2 class="und">Viết lại câu trên tờ giới thiệu</h2>
 ${pen('claim','Giữ một dữ kiện đúng, nêu cả hai khả năng và giới hạn kết luận.')}
 <details><summary>Đọc lời giải và tự đối chiếu</summary><p>Kệ có bốn cuốn chắc chắn có bản đồ. Nếu Bắc 05 không có thì 4/6 thấp hơn 9/12. Nếu có thì 5/6 bằng 10/12. So với các cuốn được phép chọn, tỷ lệ trên kệ không cao hơn trong cả hai trường hợp. Chưa đủ căn cứ nói ban tổ chức ưu tiên hay tránh sách có bản đồ.</p>
 <p>Tự chấm một ý cho mỗi điểm. Bạn có ghép theo cả kho lẫn số ngăn, có đổi cùng lúc hai tử số khi xét Bắc 05, có loại Nam khỏi tập so và có giữ ranh giới giữa quan sát với ý định không?</p></details>
 <div class="capnext"><h2>Làm lại bằng Python</h2>
 <p>Mở sổ, lưu bản sao trong Drive. Dùng <kbd>Shift</kbd> + <kbd>Enter</kbd> qua từng ô. Kiểm hình, viết hàm so hai tỷ lệ, thử thay cơ hội được chọn. Khi kiểm phần đếm, hãy liệt kê các cách chọn 6 trong 12 cuốn, không lặp. Có 924 tập sáu cuốn khác nhau.</p>
 <div class="barbtn">${ext(l.url,'Mở bài tổng hợp trên Colab','start')}<a href="${e(l.file)}" class="soft" download>Tải sổ ↓</a></div></div>
 ${labView(D.cap,e,'graph')}
 <div class="barbtn"><button id="capfile" class="soft">Tải phần tự viết ↓</button><a class="soft" href="#moc-C">Trở lại mốc C</a></div></section></div>
 <aside class="asideb"><div class="fact"><h3>Bản nháp của bạn</h3><p id="storedMark" role="status">Các ô viết được lưu ở trình duyệt này. Bạn có thể tải xuống ở cuối bài. Chúng tách riêng với sổ điểm và Colab.</p></div>
 ${recommendations([['BS-042','Khung nhìn và gộp số'],['BS-045','Tên và mã'],['BS-047','Đếm đường đi'],['BS-048','Đếm chứng cứ'],['BS-050','Tập so sánh'],['BS-051','Đọc bảng kết quả']])}</aside></div>`
}
function shelfBars(grouped,shared){
 const data=grouped?[[6,0,6,0],[3,0,3,0]]:[[0,0,6,0,0,0,1,2,3,0,0,0],[0,0,3,0,0,0,1,1,1,0,0,0]],n=data[0].length,w=512/n;
 return `<div class="barbtn">${['Gộp từng ba ngăn','Dùng chung thang'].map((t,i)=>`<button type="button" class="soft" data-cbars="${i}" aria-pressed="${i?shared:grouped}">${t}</button>`).join('')}</div>
 <svg viewBox="0 0 624 225" class="shelfplot" role="img" aria-label="Lượt xem kho Bắc ${data[0].join(', ')}. Kho Nam ${data[1].join(', ')}. ${shared?'Cùng thang từ 0 đến 6.':'Thang theo cực đại riêng.'}">
 ${data.map((a,i)=>{
   const mx=i&&!shared?3:6;
   return `<g transform="translate(0 ${i*97+8})">
    <text class="clabel" x="6" y="43">${i?'Nam':'Bắc'}</text><text x="6" y="64">0–${mx}</text>
    ${[0,.5,1].map(k=>`<line x1="78" x2="590" y1="${85-k*62}" y2="${85-k*62}" stroke="var(--line)" stroke-dasharray="${k?'4 5':'none'}"/>`).join('')}
    ${a.map((x,j)=>`<rect x="${78+(j+.08)*w}" y="${85-62*x/mx}" height="${x*62/mx||1}" width="${.84*w}" fill="${i?'var(--mint)':'var(--gold)'}" rx="3"/>
    <text x="${78+(j+.5)*w}" y="${79-62*x/mx}" text-anchor="middle">${x}</text>`).join('')}</g>`
 }).join('')}
 ${data[0].map((_,j)=>`<text x="${78+(j+.5)*w}" y="217" text-anchor="middle">${grouped?(3*j+1)+'–'+(3*j+3):pad(j+1)}</text>`).join('')}
 </svg><small aria-live="polite">Chiều ngang theo ${grouped?'nhóm ba ngăn':'từng ngăn'}. ${shared?'Cả hai hàng cùng thang từ 0 đến 6 lượt.':'Hàng trên tới 6 lượt, hàng dưới tới 3 lượt.'}</small>`
}
document.addEventListener('input',ev=>{
 const inp=ev.target;
 if(inp.matches('[data-scratch]')){
  const rec=Object.fromEntries($$('[data-scratch]').map(x=>[x.dataset.scratch,x.value]));
  $('#storedMark').textContent=put(capKey,rec)?'Đã lưu bản nháp trong trình duyệt. Bạn có thể tải phần tự viết ở cuối bài.':'Chưa lưu được trên trình duyệt. Hãy tải phần tự viết ở cuối bài trước khi chuyển trang.'
 }
 if(inp.matches('#maybeM,[name="nen"]'))$('#checkExp').innerHTML=compareWard($('[name="nen"]:checked').value==='all',$('#maybeM').checked)
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.cbars!==undefined){
  let changed=$$('[data-cbars]').map(x=>(x.getAttribute('aria-pressed')==='true')!==(x===b));
  $('#readbars').innerHTML=shelfBars(...changed);$('[data-cbars="'+b.dataset.cbars+'"]').focus({preventScroll:true})
 }
 if(b.id==='cscale'){
  const grouped=b.getAttribute('aria-pressed')==='true';
  $('#miniC').innerHTML=newDemo(grouped);$('#cscale').focus({preventScroll:true})
 }
 if(b.id==='capfile'){
   const note='BioAtlas · Tự kiểm mốc C\n\n'+$$('[data-scratch]').map(t=>t.parentElement.firstChild.textContent+'\n'+t.value).join('\n\n')+'\n';
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));a.download='BioAtlas-C-Tu-viet.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
});
function sumRoom(){
 const s=labs.find(z=>z.k==='BS-C-Tinh');
 return `<div class="bsgrid"><nav class="catalog" aria-label="Chọn bài tính"><div class="sectitle">Tính lại theo bài</div>
 ${cRows.map(v=>`<a href="#tinh-lai-${v.n}" class="titem">${v.key} <small>${D.math[v.n].length} phép</small></a>`).join('')}</nav>
 <div class="centerb">${home}<div class="kicker">Mốc C &nbsp; / &nbsp; Python</div>
 <h1>Tính lại 33 chi tiết</h1>
 <p class="subtitle">Tại sao hai cột bằng nhau mà đỉnh bên trong lại khác? Chọn một câu để xem số gốc, dự đoán ba bước tính và thử thay một điều ngay trong bài. Mỗi ô ở sổ đi kèm cũng chạy được độc lập.</p>
 <div class="barbtn">${ext(s.url,'Mở sổ Colab','start')}<a href="${e(s.file)}" class="soft" download>Tải sổ ↓</a><a href="#moc-C" class="soft">Mốc C</a></div>
 ${cRows.map(v=>`<section class="cg" id="psc-${v.n}"><h2 class="und"><span>${v.key}</span>${e(v.name)}</h2>
  ${D.math[v.n].map(([u,title,ref,cell])=>`<div class="cresult">
   <a class="centry" href="${v.href}#tinh-${u}"><b>${v.n}.${u} &nbsp; ${e(title)}</b><small>${e(ref)}</small></a>
   ${ext(s.url+'#scrollTo='+cell,'Colab','alink')}</div>`).join('')}</section>`).join('')}
 </div><aside class="asideb"><div class="fact"><h3>Chạy lần đầu</h3><p>Lưu bản sao để thay số. Chọn ô theo mã, giữ hai hộp kiểm trống và nhấn Shift + Enter.</p>
 <p>Bật <b>thu_lai</b> để đổi một điều. Đoán xong mới bật <b>xem_giai_thich</b>. Nếu liên kết chỉ mở đầu sổ, tìm mã bài ở mục lục bên trái.</p></div>
 <a href="#tong-hop" class="alink">Thử bài tổng hợp ${next}</a></aside></div>`
}

// Một phiếu cho mỗi chương. Chỉ lưu chữ do người đọc gõ và mốc thời gian trên thiết bị này.
const efPics=new Map(), efNotes=new Map(), efCases=D.selfRead;
const efKey=n=>HC+'hinhsach.'+n, efGet=n=>efNotes.get(n)||get(efKey(n),{})||{};
const efCount=()=>efCases.filter(t=>String(efGet(t.n).text||'').trim()).length;
function efSave(n,changes){
 const rec={...efGet(n),...changes};
 efNotes.set(n,rec);
 return put(efKey(n),rec)
}
function efReport(v){
 const line=$('#ef-state');
 if(line)line.textContent=v?'Đã lưu riêng trên trình duyệt này.':'Chưa lưu được. Hãy tải phần tự viết trước khi rời trang.'
}
function efTable(t){
 const row=(r,tag)=>'<tr>'+r.map(a=>'<'+tag+'>'+e(a)+'</'+tag+'>').join('')+'</tr>';
 return '<div class="ef-table" tabindex="0"><table><thead>'+row(t.hd,'th')+'</thead><tbody>'+t.rows.map(v=>row(v,'td')).join('')+'</tbody></table></div>'
}
function efChart(){
 const x=[66,176,396],y=[[1700,2800,5300],[80,53,22]],h=(row,v)=>172-(row?(v-20)/80:v/6000)*136;
 return `<svg viewBox="0 0 472 229" role="img" aria-label="Đồ thị minh họa từ ba mốc ước lượng. Trục trái bắt đầu ở không, trục phải ở 20%.">
  <text x="8" y="17" fill="var(--ink)">● Lượt</text><text x="463" y="17" text-anchor="end" fill="var(--ink)">■ Độ đầy đủ</text>
  ${[0,1,2,3,4].map(k=>`<path stroke="var(--line)" d="M60 ${172-k*34} h346"/><text x="49" y="${177-k*34}" text-anchor="end">${k*1500}</text><text x="416" y="${177-k*34}">${20+20*k}%</text>`).join('')}
  ${y.map((vals,r)=>`<g fill="var(--${r?'sky':'red'})"><polyline points="${vals.map((v,j)=>x[j]+','+h(r,v)).join(' ')}" stroke="currentColor" style="color:var(--${r?'sky':'red'})" stroke-width="2.4" fill="none"/>
  ${vals.map((v,i)=>r?`<rect width="10" height="10" x="${x[i]-5}" y="${h(r,v)-5}"/>`:`<circle r="5" cx="${x[i]}" cy="${h(r,v)}"/>`).join('')}</g>`).join('')}
  ${[2012,2013,2015].map((v,i)=>`<text x="${x[i]}" y="198" text-anchor="middle">${v}</text>`).join('')}</svg><small>Hình dựng lại từ ba mốc ước lượng. Nét nối để so độ cao.</small>`
}
function efArtwork(t){
 $('#ef-art')?.classList.remove('ef-remove');
 const pics=!D.on||efPics.size>0;
 const table=efTable(t).replace("0044431, 0031984",`<span id="ef-branch">0044431,</span> 0031984`);
 if(!pics)return efTools(t)+`<div class="ef-plain"><small>Handbook 2024 · Trang ${t.fig.map(f=>f[1]).join(' và ')} &nbsp; / &nbsp; Dữ kiện ghi lại</small>${t.n===50?efChart():''}${table}${t.n===49?'<small>Dấu gạch ngang đánh dấu chỗ không in ngoặc.</small>':''}</div>`;
 return efTools(t)+`<div class="ef-panels ef-${t.n}">${t.fig.map(([id,p,w,h,alt])=>`<figure>
   <figcaption><span>Tr. ${p} &nbsp; ${e(alt)}</span><button class="ef-size" type="button" aria-pressed="false">Phóng to</button></figcaption>
   <div class="ef-img" style="--natural:${Math.max(w,520)}px" tabindex="0"><div class="ef-inside" style="--f-ratio:${w/h};--f-w:${w}px"><img width="${w}" height="${h}" src="${D.on?e(efPics.get(id)):'trich/'+id+'.png'}" alt="${e(alt)}. Dữ kiện dạng chữ ở dưới hình.">${efMark(id)}</div></div>
   </figure>`).join('')}</div>
   <details class="ef-access"><summary>Đọc các số và nhãn bằng chữ</summary>${table}</details>`
}
function efShow(which){
 const t=efCases.find(a=>a.n===Number(which))||efCases.find(a=>!String(efGet(a.n).text||'').trim())||efCases[0];
 const n=t.n,v=efGet(n),k=cKey(n),ready=!!v.seen;
 const left=efCases.filter(t=>!String(efGet(t.n).text||'').trim()&&t.n!==n);
 const go=n<51?n+1:left.length?left[0].n:0;
 const menu=efCases.map(({n:m,name})=>`<a class="ef-num" href="#doc-hinh-${m}" data-num="${m}" aria-label="Bài ${m-41} · ${e(name)}" title="${cKey(m)} · ${e(name)}" ${m===n?'aria-current="step"':''} data-written="${!!String(efGet(m).text||'').trim()}">${pad(m-41)}</a>`).join('');
 return `<section class="ef" data-ef="${n}">
   <header><a class="alink" href="#moc-C">${back} Mốc C</a><nav aria-label="Chọn hình để tự đọc">${menu}</nav>
   <small>Đã viết &nbsp; <b id="ef-count">${efCount()} / 10</b></small></header>
   <div class="ef-body">
    <article><div class="kicker">Tự đọc hình &nbsp; / &nbsp; ${k} &nbsp; / &nbsp; Handbook 2024</div>
    <h1>${e(t.name)}</h1>
    <p class="ef-question" id="ef-q">${e(t.q)}</p><div id="ef-art">${efArtwork(t)}</div>
    ${D.on?`<div class="ef-import">
     <input hidden type="file" accept=".bsa" id="ef-load">
     <button class="soft" type="button" id="ef-choose">${efPics.size?'Đóng ảnh riêng':'Mở ảnh riêng'}</button>
     <small id="ef-kit" role="status">${efPics.size?'Đang dùng ảnh từ tệp trên máy trong thẻ này.':'Chọn '+e(D.selfKit.name)+' trên máy. Tệp chỉ đọc trong thẻ này.'}</small></div>`:''}
    </article>
    <aside><label for="ef-text">Bạn đọc được gì?</label>
     <p>Viết một dữ kiện và một điều bạn chưa thể kết luận.</p>
     <textarea rows="5" spellcheck="false" id="ef-text" maxlength="8000" aria-describedby="ef-q" placeholder="Mình thấy… Vì vậy… Cần kiểm thêm…">${e(v.text)}</textarea>
     <div class="ef-marks"><small role="status" id="ef-state">Lưu tại đây, tách riêng với điểm trắc nghiệm.</small>
     <button id="ef-export">Tải bản viết</button></div>
     <details class="ef-hint"><summary>Gợi ý nhỏ</summary><p>${e(t.hint)}</p></details>
     <button type="button" id="ef-show" aria-controls="ef-check" aria-expanded="false" class="start">${ready?'Đối chiếu lại':'Đối chiếu lời giải'} ${next}</button>
     <div id="ef-check" hidden>
     ${t.solutions.map(t=>'<p>'+e(t)+'</p>').join('')}
     <p class="ef-goal"><b>Tự kiểm</b> · ${e(t.criterion)}</p>
     <details><summary>${e(t.ask)}</summary><p>${e(t.why)}</p></details>
     <div id="ef-before"></div>
     <div class="barbtn"><a class="alink" href="${post(k)}#m${t.fig.at(-1)[5]}">Đọc mục ${t.fig.at(-1)[5]} trong bài ${arrow}</a>
     <a class="alink" href="${post(k)}#tinh-${t.cell}">Tính lại cùng chương ${arrow}</a></div>
     </div>
     <div class="barbtn ef-foot">${n>42?`<a href="#doc-hinh-${n-1}" class="alink">${back} Trước</a>`:''}
     ${go?`<a href="#doc-hinh-${go}" class="soft">${n===51?'Về bài còn trống':'Hình tiếp'} ${next}</a>`:'<a href="#tong-hop" class="soft">Bài tổng hợp →</a>'}</div>
     </aside>
   </div>
  </section>`
}
function efClosePics(){for(let z of efPics.values())URL.revokeObjectURL(z);efPics.clear()}
async function efOpen(file,line,t){
 if(!file||!D.on||efPics.size)return;
 try{
  if(file.size!==D.selfKit.size||!crypto?.subtle)throw Error();
  let bytes=await file.arrayBuffer(),hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==D.selfKit.sha)throw Error();
  if(!line.isConnected||efPics.size)return;
  let start=new DataView(bytes).getUint32(0,true)+4,meta=Object.values(JSON.parse(new TextDecoder().decode(bytes.slice(4,start)))).flat();
  const parts=efCases.flatMap(t=>t.fig.map(f=>meta.find(z=>f[0]===z.id)));
  if(!parts.every(z=>z&&z.size>0&&z.off>=0&&z.off+start+z.size<=file.size))throw Error();
  for(let v of parts)efPics.set(v.id,URL.createObjectURL(new Blob([bytes.slice(start+v.off,start+v.off+v.size)],{type:'image/png'})));
  line.textContent='Đang dùng ảnh từ tệp trên máy trong thẻ này.';
  $('#ef-choose').textContent='Đóng ảnh riêng';$('#ef-art').innerHTML=efArtwork(t)
 }catch{efClosePics();line.textContent='Tệp chưa khớp. Chọn '+D.selfKit.name+' hoặc đọc tiếp với bảng dữ kiện.'}
}
document.addEventListener('input',ev=>{
 let el=ev.target;if(el.id!=='ef-text')return;
 const n=Number(el.closest('[data-ef]').dataset.ef);
 efReport(efSave(n,{text:el.value,updated:Date.now()}));
 $('#ef-count').textContent=efCount()+' / 10';$('[data-num="'+n+'"]').dataset.written=String(!!el.value.trim())
});
document.addEventListener('change',ev=>{
 if(ev.target.id!=='ef-load')return;
 let inp=ev.target,caseId=+inp.closest('[data-ef]').dataset.ef;
 efOpen(inp.files[0],$('#ef-kit'),efCases.find(q=>q.n===caseId));inp.value=''
});
document.addEventListener('click',ev=>{
 let button=ev.target.closest('.ef button');if(!button)return;
 let n=Number(button.closest('[data-ef]').dataset.ef),t=efCases.find(u=>u.n===n);
 if(button.id==='ef-choose'){
  if(!efPics.size){$('#ef-load').click();return}
  efClosePics();button.textContent='Mở ảnh riêng';$('#ef-kit').textContent='Đã đóng ảnh. Bạn có thể chọn lại tệp trong thẻ này.';$('#ef-art').innerHTML=efArtwork(t)
 }else if(button.classList.contains('ef-size')){
  let block=button.closest('figure').querySelector('.ef-img');
  let zoom=block.classList.toggle('ef-large');button.setAttribute('aria-pressed',String(zoom));button.textContent=zoom?'Thu lại':'Phóng to';block.scrollTop=0;block.scrollLeft=0
 }else if(button.id==='ef-show'){
  let panel=$('#ef-check'),open=panel.hidden,visible=button.getBoundingClientRect().top;
  button.setAttribute('aria-expanded',String(open));panel.hidden=!open;
  button.textContent=open?'Cất lời giải':'Đối chiếu lại';
  if(open){
   let rec=efGet(n);
   if(!rec.seen){efReport(efSave(n,{first:$('#ef-text').value,seen:Date.now()}));rec=efGet(n)}
   let note=rec.first?.trim()?'Lần đầu, trước khi xem lời giải':'Lần đầu bạn xem lời giải khi ô viết còn trống.';
   $('#ef-before').innerHTML=rec.first?.trim()?`<details><summary>${note}</summary><p class="ef-copy">${e(rec.first)}</p></details>`:`<small>${note}</small>`
  }
  const pos=button.getBoundingClientRect().top;
  if(pos<75||pos>innerHeight-70)window.scrollBy(0,pos-Math.max(85,Math.min(visible,innerHeight/3)))
 }else if(button.id==='ef-export'){
  let lines=['BioAtlas · Mốc C · Tự đọc hình',''];
  for(let entry of efCases){
    const v=efGet(entry.n);
    lines.push(cKey(entry.n)+' · '+entry.name+' · Tr. '+entry.fig.map(f=>f[1]).join(', '),entry.q,'');
    if(v.seen)lines.push('Khi mở lời giải lần đầu',v.first||'Chưa viết','');
    lines.push('Hiện tại',v.text||'Chưa viết','','')
  }
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='BioAtlas-C-Tu-doc-hinh.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
});

// Đánh dấu trên lớp phủ. Ảnh dưới lớp phủ giữ nguyên.
function efTools(t){
 if(t.n===47)return `<div class="ef-drill"><button type="button" class="soft" id="ef-edge" aria-pressed="false">Gạch một lối</button><small id="ef-ba" role="status">Mọi mũi tên đang được tính.</small></div>`;
 if(t.n===48)return `<div class="ef-drill"><label for="ef-year">Dò hai bảng</label><select id="ef-year"><option value="">Chọn năm</option>${t.rows.map(r=>`<option>${r[0]}</option>`).join('')}</select><small id="ef-ba" role="status">Đối chiếu từng năm chung.</small></div>`;
 return ''
}
function efMark(id){
 return id==='c047-08'?`<svg class="ef-mask" aria-hidden="true" viewBox="0 0 1617 2535">
 <path d="M541 1565l70 64m0-64-70 64" stroke-linecap="round" stroke="white" stroke-width="30"/>
 <path d="M541 1565l70 64m0-64-70 64" stroke-linecap="round" stroke="#a02e12" stroke-width="17"/></svg>`:
 id.startsWith('c048-')?`<span class="ef-yearbar" data-ef-year="${id}" aria-hidden="true" hidden></span>`:''
}
function efYear(val){
 const t=efCases.find(s=>s.n===48),i=t.rows.findIndex(row=>row[0]===val);
 $$('.ef-yearbar').forEach(el=>{
  el.hidden=i<0;
  if(i<0)return;
  const first=el.dataset.efYear==='c048-14';
  el.style.height=(100*(first?63/836:47/1131))+'%';
  el.style.top=(100*(first?(41+68*i)/836:(183+51*i)/1131))+'%';
  const pr=el.closest('.ef-img');
  pr.scrollTop=el.offsetTop-pr.clientHeight*.5
 });
 $$('#ef-art tbody tr').forEach((u,j)=>u.classList.toggle('ef-hit',i===j));
 $('#ef-ba').textContent=i<0?'Đối chiếu từng năm chung.':'Đầu 2019 ghi '+t.rows[i][1]+' · Năm 2021 ghi '+t.rows[i][2]+'.'
}
document.addEventListener('change',ev=>{if(ev.target.id==='ef-year')efYear(ev.target.value)});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('.ef-size, #ef-edge');if(!b)return;
 if(b.id==='ef-edge'){
  const on=$('#ef-art').classList.toggle('ef-remove');
  b.setAttribute('aria-pressed',String(on));b.textContent=on?'Đặt lại mũi tên':'Gạch một lối';
  $('#ef-ba').textContent=on?'Tạm bỏ cạnh 0098791 → 0044431.':'Mọi mũi tên đang được tính.';
  const item=$('#ef-branch');if(item)item.setAttribute('aria-hidden',String(on));
 }else if($('#ef-year')?.value)efYear($('#ef-year').value)
});

const level=r=>r.level==='HC'?'Học sâu C':r.level==='A'?'Học sâu A':r.level==='B'?'Học sâu B':r.g==='H'?'Bài nền':({S:'Đọc lệnh',R:'Đọc báo cáo',C:'Phản biện',W:'Hồ sơ','23':'Theo buổi','25':'Theo buổi','26':'Chuyên đề'}[r.g]);
const range=r=>r.g==='23'?'Buổi '+(r.start-1)+'–'+(r.end-1):r.g==='25'?['Buổi 1–4','Buổi 5–8','Buổi 9–11','Buổi 12–14'][r.n-601]:['H','S','R','C'].includes(r.g)?'Tr. '+r.start+(r.start!==r.end?'–'+r.end:''):r.unit+' mục học';
const shelfTitle=b=>b.g==='C'?'Coronavirus Genome Analysis':b.g==='S'?'Scripting':b.g==='H'?'The Biostar Handbook':b.name;
function toc(active){
 const stripe=(label,arr)=>`<div class="sectitle">${label}</div>${arr.map(t=>`<a class="titem ${active===t.g?'sel':''}" href="#${t.branch}"><span>${e(t.title)}</span><span>${sRows(t.g).length}</span></a>`).join('')}`;
 return `<div class="catalog" role="navigation" aria-label="Các đầu sách">${stripe('Bốn quyển',books.slice(0,4))}${stripe('Theo trang web',books.slice(4))}<div class="cut"></div><a class="titem" href="#moc-C">Học theo mốc C</a><a class="titem" href="#hoc-sau">18 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a><a class="titem" href="#phien-ban">Tra 474 mục web</a><a class="titem" href="#pham-vi">Nguồn và phạm vi</a></div>`
}
function recommendations(seq,notes=true){
 return `<div class="recommend"><h3>${notes?'Đọc tiếp':'Lối vào cho người mới'}</h3>${seq.map(([k,why])=>`<a class="step" href="${post(k)}"><span>${k}</span><b>${e(why||by[k].name)}</b></a>`).join('')}</div>`
}
function continueBox(){
 let prev=get(B+'last',{}),curr=get(HC+'last',{}),last=by[prev.key]?.level==='HC'||(curr.at||0)>(prev.at||0)?curr:prev,r=by[last.key];
 if(!r)return '';
 return `<a class="resume" href="${r.href}#${/^(?:m\d+|ca|thuc-hanh|on|bat-dau)$/.test(last.loc)?last.loc:'bat-dau'}"><small>Đọc tiếp · ${r.key}</small><b>${e(r.name)} ${next}</b></a>`;
}
function preview(common){
 const vals=[[2,8,2],[50,80,50]],names=['Sồi','Thông'];
 return `<div class="demohead"><span>Thử ngay · BS-121</span><button id="scale" aria-pressed="${common}" title="Đổi cách tô màu">${common?'Dùng thước riêng':'Dùng thước chung'} ⇄</button></div>
 <svg class="mini" viewBox="0 0 454 151" role="img" aria-label="Hai phòng Sồi 2, 8, 2 và Thông 50, 80, 50. ${common?'Chung thang từ 0 đến 100':'Mỗi hàng từ 0 đến cực đại riêng'}">
 ${['Đầu','Giữa','Cuối','Thước'].map((x,j)=>`<text text-anchor="middle" x="${[126,221,316,411][j]}" y="20" class="ax">${x}</text>`).join('')}
 ${vals.map((a,i)=>{let limit=common?100:Math.max(...a);return `<g transform="translate(0 ${i*53+30})"><text x="0" y="29" class="lab">${names[i]}</text>${a.map((v,j)=>{let t=v/limit,col=[239,227,193].map((z,k)=>Math.round(z+t*([9,93,90][k]-z)));return `<rect x="${81+j*95}" width="90" height="47" rx="4" fill="rgb(${col})"/><text x="${126+j*95}" y="31" text-anchor="middle" fill="${t>.6?'white':'#1c3431'}" font-size="21" font-weight="650">${v}</text>`}).join('')}<text class="ax" x="411" y="30" text-anchor="middle">0–${limit}</text></g>`}).join('')}
 </svg>
 <div class="hint" aria-live="polite">${common?'Cùng thang 0–100, hai ô giữa cách nhau 72 đơn vị.':'Hai ô giữa cùng đậm. Chúng có cùng giá trị không?'}</div>`
}
function hero(){
 let last=continueBox();
 return `<section class="stage"><div><div class="smallcap">Học tin sinh &nbsp; / &nbsp; Tự học có đối chiếu</div><h1>Tủ sách Biostar</h1>
 <p>Đọc một hình, tự đoán rồi kiểm bằng số. Chọn một trong bốn quyển hoặc học theo các khóa web của Biostar.</p>
 <div class="barbtn"><a class="start" href="#moc-C">Mốc C · 10 chương mới ${next}</a><a class="soft" href="#hoc-sau">18 chương học sâu</a><a class="alink" href="${post('BS-005')}">Nền sinh học</a></div>
 ${last||`<a class="smallnote" href="#pham-vi">Bản này bao quát đến đâu? ${arrow}</a>`}</div><div class="demo" id="miniC">${newDemo(true)}</div></section>`;
}
const cuts={H:'M5 4h11a3 3 0 0 1 3 3v13H5a2 2 0 0 1 0-4h14M5 4a2 2 0 0 0-2 2v12M8 4v12m3-8h5m-5 4h4',
S:'M4 4h16a1 1 0 0 1 1 1v14H3V5a1 1 0 0 1 1-1m3 5 3 3-3 3m6 0h4',R:'M3 19V5m0 14h18M7 15V9m5 6V4m5 11v-4',C:'M2 12h20M5 8v8m6-12v16m6-12v8',W:'M4 3h6v5H4zm10 13h6v5h-6zM7 8v10h7m2-15v7h5m-3-3 3 3-3 3'};
function shelves(){
 const card=t=>`<a class="shelf" href="#${t.branch}"><div class="emblem">${cuts[t.g]?ico(cuts[t.g]):'’'+t.g}</div><div><div class="titlerow"><h3>${e(shelfTitle(t))}</h3>${next}</div><small>${({H:'144 chương · 27 phần',S:'14 chương · 3 sổ',R:'11 chương · 3 sổ',C:'8 bài phản biện · giới hạn phạm vi',W:'4 bài · 41 mục web','23':'22 buổi · 5 bài','25':'14 buổi chính · 71 mục web','26':'6 chuyên đề · 133 mục web'})[t.g]}</small><p>${e(t.descr)}</p></div></a>`;
 return hero()+`<div class="sgrid"><section><div class="tline"><h2>Bốn đầu sách</h2><a class="pghome" href="#trang-H-914">Tra trang PDF ↗</a></div>${books.slice(0,4).map(card).join('')}</section><section><div class="tline"><h2>Học theo bản web</h2><a href="#phien-ban">Đối chiếu các bản ${next}</a></div>${books.slice(4).map(card).join('')}</section></div><div class="extra"><div><b>Không biết bắt đầu từ đâu?</b> Chọn một câu hỏi gần với điều bạn đang học.</div><div class="barbtn">${[['BS-019','Đếm dòng trong một bảng'],['BS-024','Đọc p-value'],['BS-054','Hai nhóm chồng lấp'],['RN-07','Kiểm một kết quả đã biết']].map(([k,t])=>`<a href="${post(k)}" class="soft">${e(t)}</a>`).join('')}</div></div>`
}
function entry(r,sub='',match=''){
 const dots=done(r).length,stats=[level(r),range(r),r.quiz+' câu',r.pics?r.pics+' ảnh sách'+(D.on?' riêng':''):'',dots?'Đã làm '+dots+'/'+r.quiz:''].filter(Boolean);
 return `<a class="entry" href="${r.href}${sub}"><div class="numeral">${e(r.key)}</div><div><div class="titlerow"><h3>${e(r.name)}</h3>${next}</div><p>${match?e(match):e(r.q)}</p><small>${stats.map((t,i)=>`<span class="${i===0?'dl'+r.level:''}">${t}</span>`).join(' · ')}</small></div></a>`
}
const seq={H:['BS-005','BS-019','BS-024','BS-025','BS-054','BS-072','BS-112','BS-121'],S:['SC-01','SC-04','SC-06','SC-09','SC-12'],R:['RN-02','RN-04','RN-07','RN-09','RN-10'],C:['CV-01','CV-03','CV-05','CV-08'],W:['WF-01','SC-06','WF-04'],'23':['WB23-01','BS-024','WB23-05'],'25':['WB25-01','WB25-02','RN-03'],'26':['WB26-01','WB26-03','WB26-04','WB26-05']};
function outline(b){
 const g=b.g,ls=sRows(g),hand=g==='H',web=links.filter(z=>z.g===g),art=ls.reduce((n,d)=>n+d.pics,0),cards=web.filter(v=>v.direct).length;
 let prefix='';if(hand)prefix=`<div class="jump"><label for="phasel">Đến phần</label> <select id="phasel">${D.parts.map((t,j)=>`<option value="${j+1}">${pad(j+1)} · ${e(t)}</option>`).join('')}</select> <button id="jumpbtn" class="soft">Đến ${next}</button></div>`;
 const render=hand?D.parts.map((t,i)=>`<section class="group" id="p${i+1}"><div class="sectioncap"><h2>${pad(i+1)} &nbsp; ${e(t)}</h2><a href="#colab-BS-P${pad(i+1)}">Sổ phần ${i+1} ${arrow}</a></div>${ls.filter(r=>r.part===i+1).map(t=>entry(t)).join('')}</section>`).join(''):ls.map(r=>entry(r)).join('');
 return `<div class="bsgrid">${toc(g)}<div class="centerb">${home}<h1>${e(b.name)}</h1><p class="subtitle">${e(b.descr)}</p>
 <div class="barbtn"><a class="start" href="${ls[0].href}">${hand?'Mở chương 1':'Mở bài đầu'} ${next}</a><a class="soft" href="#web-${g}">${web.length} mục web</a>${hand?'<a class="soft" href="#hoc-sau">18 chương học sâu</a><a class="soft" href="#moc-C">Mốc C</a>':''}</div>
 <p class="blurb">${e(b.note)}</p>${prefix}${render}</div><div class="asideb">${continueBox()}<div class="fact"><h3>Trong phần này</h3>
 <div>${ls.length} bài · ${total(ls,'quiz')} câu tự kiểm</div>${art?`<div>${art} vùng trích ${D.on?'trong gói riêng':'đặt trong bài'}</div>`:''}
 <a class="alink" href="#web-${g}">Tra từng vị trí web ${next}</a><a class="alink" href="#colab-${ls[0].nb}">Tìm sổ đầu tiên ${arrow}</a></div>${recommendations(seq[g].map(k=>[k]))}</div></div>`
}
function deep(){
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>18 chương học sâu</h1>
 <p class="subtitle">Mỗi chương có một ca vận dụng, một sổ Colab riêng và các cặp hình để so. Mở chương theo câu hỏi bạn muốn giải.</p>
 <div class="barbtn"><a href="#moc-C" class="start">Học theo mốc C ${next}</a><a class="soft" href="#lo-trinh">Lộ trình C đến R</a></div>
 <h2 class="und">Mốc C · Đọc hình và hiểu nhãn</h2>${cRows.map(r=>entry(r)).join('')}
 <h2 class="und">Đợt B · Đọc hình và kiểm kết luận</h2>${rows.filter(r=>r.level==='B').map(r=>entry(r)).join('')}
 <h2 class="und">Đợt A · Nền tảng</h2>${rows.filter(r=>r.level==='A').map(r=>entry(r)).join('')}<div class="demo demoB" id="preview">${preview(false)}</div></div>
 <div class="asideb"><div class="fact"><h3>Đối chiếu hai hình</h3><p>Đọc tên hai thước. Ghi một điều giữ nguyên và một điều thay đổi.</p>
 ${[['BS-044','Ba khối và ba hàng'],['BS-047','Hai hình về Golgi'],['BS-050','Lượt và tỷ lệ'],['BS-051','Số bị làm tròn'],['BS-054','Hai nhóm giao nhau'],['BS-072','Đọc nét trong hộp'],['BS-112','Hai tổng 99% và 101%'],['BS-121','Hai thang màu']].map(([k,v])=>`<a class="step" href="${post(k)}#so-${({'BS-044':4,'BS-047':3,'BS-050':2,'BS-051':3})[k]||1}"><span>${k}</span><b>${v} ${next}</b></a>`).join('')}</div>
 <p class="blurb">${D.on?'Chương dùng hình tự vẽ. Để kèm bản trích, chọn Ảnh sách và mở đúng gói riêng trên máy.':'Các vùng ảnh trích được đặt sẵn trong mạch bài.'}</p></div></div>`
}
function webView(){
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>Các phiên bản trên web</h1>
 <p class="subtitle">Mở theo thứ tự mục lục của từng bản. Chọn một mục để xem bài thử, hướng dẫn đọc và tài liệu liên quan.</p>
 <div class="lightnote"><b>474 vị trí điều hướng</b><p>Gồm cả trang mở đầu, phụ lục và lối đọc thêm. Một kiến thức có thể xuất hiện ở nhiều nơi. Đã đối chiếu danh mục ngày 27/12/2026.</p></div>
 ${[books.slice(4),books.slice(0,4)].map((v,j)=>`<h2 class="und">${j?'Bản web của bốn sách':'Workflows và khóa học'}</h2>${v.map(b=>{
 const vv=sLinks(b.g);return `<a class="entry webrow" href="#web-${b.g}"><div class="numeral">${vv.length} mục</div><div><div class="titlerow"><h3>${e(b.name)}</h3>${next}</div><p>${e(b.note)}</p><small>${Object.keys(labels).map(k=>[labels[k],vv.filter(t=>t.status===k).length]).filter(a=>a[1]).map(([t,n])=>t+' '+n).join(' · ')}</small></div></a>`}).join('')}`).join('')}</div>
 <div class="asideb"><div class="fact"><h3>Cách đọc các số</h3><p>267 mục có ghi chép đọc, 140 được đọc một phần, 67 chỉ có mốc mục lục trong sổ đối chiếu.</p><a href="#pham-vi">Xem giới hạn nguồn ${arrow}</a></div>${recommendations([['WB23-01','Bắt đầu theo buổi'],['WB25-02','Thử đổi mẫu số'],['WB26-04','Đọc PCA và bản đồ nhiệt'],['WB26-06','Đọc chấm to và chấm xa']])}</div></div>`
}
const filters=new Map(),shelfNote=h=>B+'web.chu.'+h,marked=h=>get(B+'web.hen.'+h,false)===true;
function saveCard(){
 let x=links.find(z=>z.code===route());
 if(!x||!$('#dapan'))return;
 let v=$('#dapan').value;
 const ok=put(shelfNote(x.code),v);
 $('#savedanswer').textContent=ok?(v?'Đã lưu nháp trên máy':''):'Trình duyệt chưa cho lưu. Hãy chép câu trả lời trước khi đi tiếp.';
}
function setCard(h){
 let b=$('#luulai'),v=!marked(h);
 if(!b)return;
 if(!put(B+'web.hen.'+h,v)){ $('#savedanswer').textContent='Trình duyệt chưa cho lưu đánh dấu.';return }
 b.setAttribute('aria-pressed',String(v));b.textContent=v?'✓ Đã để ôn lại':'Để ôn lại';
 $('#savedanswer').textContent=v?'Tìm lại ở mục Ôn lại.':'Đã bỏ khỏi danh sách ôn web.';
}
function webRecall(){
 const a=links.filter(z=>marked(z.code));
 return a.length?`<h2 class="und">Mục web để ôn lại · ${a.length}</h2><p class="hint">Bạn tự đối chiếu các câu này. Bỏ dấu khi đã nhớ.</p>${a.map(z=>webentry({...z,title:T(z.g).title+' · '+z.title})).join('')}`:'';
}
function cardNote(x){
 const note=get(shelfNote(x.code),''),keep=marked(x.code);
 return `<details class="booknote" ${note?'open':''}><summary>Ghi câu trả lời của bạn</summary><textarea id="dapan" aria-label="Câu trả lời nháp cho ${e(x.title)}" rows="3" maxlength="3000" placeholder="Tôi nghĩ… vì trong bảng…">${e(typeof note==='string'?note:'')}</textarea></details>`
 +`<div class="barbtn markrow"><button id="luulai" class="soft" aria-pressed="${keep}">${keep?'✓ Đã để ôn lại':'Để ôn lại'}</button><small id="savedanswer" role="status">${note?'Đã lưu nháp trên máy':'Tự so với lời giải, không tính điểm'}</small></div>`;
}
const webentry=v=>`<a class="weblink" href="#${v.code}"><span>${String(v.i).padStart(3,'0')}</span><div><b>${e(v.title)}</b><small>${v.direct?v.link+(v.m?' · Mục '+v.m:''):'Theo chủ đề'} · ${labels[v.status]}${v.shift?' · Đổi đường dẫn':''}${marked(v.code)?' · Đã để ôn':''}</small></div>${next}</a>`;
function webList(b){
 const g=b.g,v=sLinks(g),cc=v.filter(z=>z.direct).length;
 return `<div class="bsgrid">${toc(g)}<div class="centerb"><a class="return" href="#phien-ban">${back} Các bản web</a>
 <h1>${e(b.name)}</h1><p class="subtitle">${e(b.note)}</p>
 <div class="barbtn"><a class="soft" href="#${b.branch}">Đọc theo bài</a>${v[0].source?ext(v[0].source,'Trang tác giả','soft'):''}</div>
 <div class="scan"><input type="search" id="subset" placeholder="Tìm trong ${v.length} mục…" aria-label="Tìm trong danh mục này"><select id="statusfilter" aria-label="Lọc theo mức ghi nhận"><option value="">Mọi mức ghi nhận</option>${Object.entries(labels).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></div>
 <div id="hits" role="status"></div><div id="webitems">${v.map(webentry).join('')}</div></div>
 <div class="asideb"><div class="fact"><h3>Nhìn toàn bộ</h3>${cc?`<p>${cc} / ${v.length} vị trí có mốc trực tiếp trong bài hoặc sách.${cc<v.length?' Các vị trí khác được nối theo chủ đề.':''}</p>`:'<p>Chỉ liên hệ theo chủ đề đọc bằng chứng.</p>'}
 <p>${['H','R','S','C'].includes(g)?'Mỗi mục dẫn về một bài trong sách.':'Mỗi mục có câu thử riêng của BioAtlas.'}</p>${g==='26'?'<p>Đã kiểm lại 40 vị trí, gồm cả 25 địa chỉ đã đổi. Trong 40 vị trí ấy, 14 có đối chiếu thêm một phần nội dung.</p>':''}<a href="#pham-vi">Phân biệt các mức đọc ${arrow}</a></div></div></div>`
}
function detail(v){
 const b=T(v.g),all=sLinks(v.g),target=by[v.link],others=v.more?by[v.more]:null,ex=!!cuts[v.g]&&v.g!=='W';
 return `<div class="bsgrid">${toc(v.g)}<div class="centerb">
 <a class="return" href="#web-${v.g}">${back} ${e(b.name)}</a>
 <div class="kicker">Mục web ${v.i} / ${all.length} &nbsp; · &nbsp; ${v.direct?'Có điểm đối chiếu':'Liên hệ theo chủ đề'}</div><h1>${e(v.title)}</h1>
 <p class="cue">${rich(v.lead)}</p>
 <div class="taskweb"><div class="smallcap">${ex?'Câu gợi đọc trong bài':'Thử trước khi đọc'} · BioAtlas</div>
 <h2>${rich(v.q)}</h2>${cardNote(v)}<details><summary>${ex?'Hướng đọc':'Mở lời giải'}</summary><p>${rich(v.a)}</p></details></div>
 <h2 class="und">Học tiếp ở đâu?</h2>
 ${entry(target,v.direct?'#m'+v.m:'',v.m?('Mục '+v.m+' · '+(target.headings.find(h=>h[0]===v.m)?.[2]||target.q)):target.q)}
 ${v.extra.map(([k,n])=>`<a class="alink" href="${post(k)}#m${n}">Cùng mốc này · ${k} · Mục ${n} ${next}</a>`).join('')}
 ${others?entry(others):''}
 <div class="pairb">${v.i>1?`<a href="#${all[v.i-2].code}">${back} Mục ${v.i-1}</a>`:'<span></span>'}${v.i<all.length?`<a href="#${all[v.i].code}">Mục ${v.i+1} ${next}</a>`:`<a href="#web-${v.g}">Về mục lục</a>`}</div>
 </div><div class="asideb"><div class="fact"><h3>Nguồn đối chiếu</h3>
 <b>${labels[v.status]}</b><p>${v.shift?'Địa chỉ đã đổi. Ghi chép trước đó dùng để liên hệ chủ đề. Chưa xác nhận toàn văn tại địa chỉ mới.':v.status==='muc_luc'?'Chỉ xác nhận vị trí. Tình huống học dựa trên chủ đề, chưa xác nhận thân bài.':v.status==='mot_phan'?'Đã đối chiếu một phần. Câu hỏi tự học có thể dùng dữ kiện riêng.':'Có ghi chép đọc nội dung. Câu gợi ý do BioAtlas biên soạn.'}</p>
 ${v.p?`<p>Mốc trong PDF · tr. ${v.p}</p>`:''}${v.source?ext(v.source,'Mở mục gốc','soft'):'<p>Phạm vi ở đây chỉ gồm bài đọc về bằng chứng. Không kèm đường dẫn thực hành.</p>'}
 <small>${e(v.stamp)} · Mốc ghi nhận</small>${v.retest?`<p><b>Đối chiếu 27/12/2026</b> ${v.retest==='doan'?'Đã xem lại đề mục và một phần nội dung trên trang hiện tại.':'Đã kiểm lại tên và cấu trúc đề mục trên trang hiện tại.'}</p>`:''}</div><a class="alink" href="#colab-${target.nb}">Đến sổ thực hành ${next}</a></div></div>`
}
function labsView(k){
 const focus=labs.find(x=>x.k===k);
 const lab=x=>`<div class="labrow" id="s-${x.k}"><small>${x.k} · ${x.count} ô mã</small><h3>${e(x.name)}</h3><p>${rich(x.title)}</p>
 <div class="barbtn">${ext(x.url,'Mở Colab','soft')} <a class="alink" href="${e(x.file)}" download>Tải sổ ↓</a></div>
 <div class="smalllinks">${x.k==='BS-C-Tinh'?'<a href="#tinh-lai">33 phép tính</a>':x.k==='BS-C'?'<a href="#tong-hop">Bài tổng hợp</a>':''}${x.tags.map(t=>`<a title="${e(by[t].name)}" href="${post(t)}#thuc-hanh">${t}</a>`).join('')}</div></div>`;
 let groups=[['HC','Mốc C · 12 sổ'],['B','Bốn sổ học sâu B'],['A','Bốn sổ học sâu A'],['S','Scripting'],['R','RNA-Seq'],['C','Đọc bằng chứng'],['W','Workflows'],['23','Khóa 2023'],['25','FastTrack 2025'],['26','Applied 2026'],['H','Handbook theo 27 phần']];
 return `<div class="bsgrid"><div class="catalog" role="navigation" aria-label="Nhóm thực hành"><div class="sectitle">Mở sổ theo nhóm</div>${groups.map(([g,t])=>`<a class="titem ${focus?.shelf===g?'sel':''}" href="#colab-${labs.find(z=>z.shelf===g).k}">${t}</a>`).join('')}</div>
 <div class="centerb">${home}<h1>Thực hành Colab</h1><p class="subtitle">${labs.length} sổ. Các mã dưới mỗi sổ đưa bạn về đúng phần thực hành trong bài. Sổ dùng chung có nhiều mục, mở mục lục bên trái trong Colab để chọn.</p>
 ${groups.map(([g,t])=>`<section><h2 class="und">${e(t)}</h2>${labs.filter(z=>z.shelf===g).map(lab).join('')}</section>`).join('')}</div>
 <div class="asideb"><div class="fact"><h3>Trước khi tính</h3><ol><li>Lưu bản sao trong Drive để giữ bài làm.</li><li>Ghi dự đoán trước khi chạy. Chỉ cần CPU.</li><li>Dùng Shift + Enter. Đổi một dữ kiện rồi thử lại.</li></ol>
 <p>${D.on?'Liên kết mở sổ công khai trên GitHub.':'Sổ trong Drive dành cho tài khoản chủ thư viện.'} Nếu không mở được, tải sổ rồi chọn Tệp → Tải sổ tay lên trong Colab.</p>
 <small>Điểm trên trang và câu trả lời trong sổ được giữ riêng.</small></div></div></div>`
}
function review(){
 const items=rows.map(r=>({r,list:done(r),d:due(r),last:Math.max(0,...done(r).map(z=>z.last||0))})).filter(u=>u.list.length).sort((a,b)=>b.d-a.d||b.last-a.last);
 const qs=items.flatMap(u=>u.list),cnt=items.reduce((v,u)=>v+u.d,0);
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>Ôn lại trong tủ sách</h1>
  <a class="alink" href="#doc-hinh">Tự đọc hình · ${efCount()} / 10 bài đã viết ${next}</a>
 <p class="subtitle">${qs.length?'Chọn một chương, sau đó bấm Ôn câu sai hoặc đến hẹn.':links.some(x=>marked(x.code))?'Đã có câu tự ôn từ bản web. Khi muốn luyện câu có chấm điểm, hãy chọn một bài phía dưới.':'Trả lời một câu trong bài để bắt đầu tạo lịch ôn. Bạn có thể quay lại ngày mai để kiểm xem còn nhớ được gì.'}</p>
 <div class="qstats">${[[qs.length,'Câu đã làm'],[cnt,'Cần ôn'],[qs.filter(x=>x.spaced).length,'Đúng lại sau 24 giờ']].map(([v,t])=>`<div><b>${v}</b><span>${e(t)}</span></div>`).join('')}</div>
 ${webRecall()}${items.length?'<h2 class="und">Ôn theo chương</h2>'+items.map(({r,d,list})=>entry(r,'#status',d?d+' câu cần ôn · '+list.filter(t=>t.ok).length+' câu đúng lần gần nhất':'Chưa có câu đến hạn')).join(''):`<h2 class="und">Thử với một câu hỏi</h2>${['BS-005','BS-024','BS-072','RN-04'].map(k=>entry(by[k])).join('')}`}</div>
 <div class="asideb"><div class="fact"><h3>Điểm ở đâu?</h3><p>Trang chỉ đọc tiến độ mà trình duyệt này lưu được. Mở trên máy khác hoặc đổi giữa trang mạng và tệp tại máy có thể cho hai sổ khác nhau.</p><p>Chỉ tính câu đã chấm. Bài trên giấy và Colab để bạn tự đối chiếu.</p></div>${continueBox()}</div></div>`;
}
function scope(){
 const body=[
 ['Bạn đang có gì?',`Tủ hiện có ${rows.length} bài truy cập được từ cùng một mục lục. Handbook có 18 chương học sâu qua ba mốc A, B, C và 126 bài nền. Có thêm 14 chương Scripting, 11 chương RNA-Seq, 8 bài đọc lịch sử và 19 bài đồng hành theo web. Các tủ giữ thứ tự riêng của từng nguồn.`],
 ['Độ sâu của bài học',`Các chương B và C đi từ hình hoặc câu hỏi của sách đến mô hình tự thử, so hai hình, lời giải và bài biến đổi trong Colab. Bài nền tập trung một vài ý chính. Số bài và trang tham chiếu cho biết bài nằm ở đâu. Chúng chưa chứng minh đã giảng hết mọi ví dụ của tác giả hoặc người đọc đã thành thạo.`],
 ['Đọc ấn bản nào?',`Các mốc trang thuộc bộ bốn tệp PDF của bộ sách 2024. Trình tự web được ghi riêng theo ngày 27/12/2026. Trang web có thể thêm mục, đổi tên, thứ tự hoặc tách sang sách khác. Mốc trang dẫn tới đoạn gần nhất trong bài. Một đoạn có thể giúp đọc nhiều mục nguồn.`],
 ['474 vị trí được tính thế nào?',`146 Handbook, 21 Scripting, 26 RNA-Seq, 13 ở sách đọc lịch sử, 41 Workflows, 23 ở khóa 2023, 71 ở FastTrack và 133 ở Applied. Kể cả trang mở đầu. 267 có ghi chép đọc, 140 có một phần và 67 mới có dấu mốc mục lục. Đây là trạng thái hồ sơ nguồn lúc đối chiếu. Kiểm lại danh mục khác với đọc lại toàn văn.`],
 ['Đường dẫn thay đổi',`Trong 133 mục Applied, 104 đường dẫn giữ lại, 25 đổi địa chỉ và 4 được bổ sung so với sổ trước. Những ghi chú theo địa chỉ cũ chỉ dùng để nối chủ đề. Một số trang cần đăng nhập. Phần này không sao lại toàn văn, đề thi, bản ghi lớp hay đáp án của tác giả.`],
 ['Hình và dữ kiện',`Có ${total(rows,'pics')} vùng trích trong bản dành cho người có sách, gồm ${total(rows.filter(z=>z.level==='A'),'pics')} ở đợt A, 97 ở mốc C. Mốc C có 90 bước đọc ở 33 hình và 23 hình kết quả do BioAtlas tạo từ mã Python. ${D.on?'Trang công khai dùng sơ đồ tự vẽ. Khi có sẵn gói riêng, dùng nút ảnh trong từng chương để đọc kèm. Gói chỉ được mở trên thiết bị trong thẻ hiện tại.':'Ảnh được đặt ngay trong bài. Tệp .bsa trong thư mục học dùng để mở cùng trang mạng tương ứng.'} Ví dụ mô phỏng, dữ liệu giả và lời giải tự kiểm do BioAtlas biên soạn. Không suy kết quả thực tế từ ví dụ tự đặt.`],
 ['Đọc bằng chứng có giới hạn',`Quyển thứ tư được dùng để học lịch sử, thiên lệch ghi nhận, thời gian, tính nhất quán của bảng và cách viết kết luận. Những chủ đề nhạy cảm chỉ xét cách đọc bằng chứng. Các bài ở đây không chỉ dẫn quy trình thao tác với tác nhân.`],
 ['Tự kiểm và tiến độ',`${total(rows,'quiz')} câu chấm tự động trong bài, thêm 268 tình huống ngắn tự đối chiếu ở các mục web Workflows và ba khóa học. Nhớ lại sau ít nhất 24 giờ đòi hỏi trả lời đúng lại không dùng gợi ý. Dữ liệu học lưu trong trình duyệt. Dùng sao lưu trong từng chương để chuyển bản ghi. Chưa có kết quả thử nghiệm trên người học.`]];
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>Phạm vi biên soạn</h1>${body.map(([h,p])=>`<h2 class="und">${e(h)}</h2><p>${e(p)}</p>`).join('')}</div>
 <div class="asideb"><div class="fact"><h3>Đối chiếu bản gốc</h3><p>Biostar Handbook và các quyển đồng hành của István Albert cùng các cộng sự. BioAtlas là tài liệu tự học độc lập.</p>${books.filter(t=>sLinks(t.g)[0].source).map(t=>ext(sLinks(t.g)[0].source,t.title,'step')).join('')}</div></div></div>`
}
/* Tra số trang vật lý. Thứ tự trong bảng đã lấy từ các mục và chú thích trên bài tương ứng. */
const sizes=D.pages.sizes,edition=books.filter(v=>sizes[v.g]);
const pdfQuery=raw=>{
 const q=f(raw).replace(/^#/,''),m=q.match(/^(?:(?:trang|tr|p|page|pdf)\s*)?(\d{1,4})$/);
 if(m){const p=Number(m[1]);return /^\d+$/.test(q)&&(p<=144||p>1152)?null:['all',p]}
 const n=q.match(/^([a-z ]+?)\s*(?:(?:trang|tr|p|page|pdf)\s*)?(\d{1,4})$/);
 if(!n)return null;
 const g=({handbook:'H',h:'H',s:'S',scripting:'S',r:'R',rna:'R','rna seq':'R',rnaseq:'R',c:'C',covid:'C','doc bang chung':'C'})[n[1].trim()];
 return typeof g==='string'?[g,Number(n[2])]:null;
};
function atPage(g,p,liveSearch=false){
 const all=g==='all',b=all?edition:edition.filter(x=>x.g===g),max=Math.max(...b.map(x=>sizes[x.g]));
 const selected=b.filter(x=>p>0&&p<=sizes[x.g]);
 const li=(g,p,t)=>`<a href="#trang-${g}-${p}">${e(t)}</a>`;
 const nav=(p,t)=>p>0&&p<=max?li(g,p,t):`<span aria-disabled="true">${e(t)}</span>`;
 function render(t){
  const rr=sRows(t.g),matched=rr.filter(z=>z.start<=p&&p<=z.end);
  const ttl=`<div class="pdfrub"><a class="booksrc" href="#${t.branch}">${e(t.title)}</a><span>Tr. ${p} / ${sizes[t.g]}</span></div>`;
  if(!matched.length){
   const nextBook=rr.find(z=>z.start>p),prev=rr.filter(z=>z.end<p).at(-1);
   return `<section class="pdfbook">${ttl}<h2>${prev?'Giữa hai chương':'Trước chương đầu'}</h2><p>Trang này nằm ngoài các chương đã đánh số. Chọn mốc gần nhất để bắt đầu đọc.</p><div class="pdfneigh">${prev?li(t.g,prev.end,'← '+prev.key+' · Tr. '+prev.end):''}${nextBook?li(t.g,nextBook.start,nextBook.key+' · Tr. '+nextBook.start+' →'):''}</div></section>`
  }
  return matched.map(r=>{
   const [h,photos]=D.pages.items[r.key];
   const heads=h.filter(a=>a[0]===p),pics=photos.filter(a=>a[0]===p);
   const ids=[...new Set([...pics,...heads].map(a=>a[1]))].sort((a,b)=>a-b);
   const hint=r.level==='C'||r.key==='BS-059'||r.key==='BS-060'?'Bài đọc cùng chủ đề. Chỉ đối chiếu mốc thời gian, bằng chứng và phạm vi của nhận định.':'Trang này thuộc chương trên. Chưa có vùng trích hoặc đầu mục riêng ở đúng trang này.';
   const piece=i=>{
    let title=i?r.headings.find(a=>a[0]===i)?.[2]:'Mở đầu chương 24';
    const count=heads.filter(z=>z[1]===i).length, imgs=pics.filter(z=>z[1]===i);
    return `<div class="pdfitem"><a href="${r.href}#m${i}"><small>${i?'Mục '+i:'Mở đầu'}${count?' · '+count+' đề mục bắt đầu ở trang này':''}${imgs.length?' · '+imgs.length+' vùng trích':''}</small><span>${e(title||r.name)} ${next}</span></a>${D.on?'':imgs.map((w,j)=>`<a class="cropjump" href="${r.href}#fig-${e(w[2])}">Xem hình tại trang ${p}${imgs.length>1?' · '+(j+1):''} ↗</a>`).join('')}</div>`
   };
   const pack= r.level==='HC'?'Anh-Handbook-C.bsa':r.level==='A'?'Anh-sach.bsa':({H:'Anh-Handbook-B.bsa',C:'Anh-Doc-B.bsa',S:'Anh-Scripting-B.bsa',R:'Anh-RNAseq-B.bsa'})[t.g];
   return `<section class="pdfbook">${ttl}<small class="pdfid">${r.key} · ${e(level(r))} · tr. ${r.start}–${r.end}</small><h2><a href="${r.href}">${e(r.name)}</a></h2>
   ${ids.length?ids.map(piece).join(''):`<p>${hint}</p>`}
   ${pics.length&&D.on?`<p class="packhint">Để so với trang gốc, vào bài rồi chọn <b>Mở ảnh riêng</b> và tệp <b>${pack}</b> trên máy.</p>`:''}
   <div class="pdfneigh"><a href="${r.href}">Đầu chương</a><a href="${r.href}#thuc-hanh">Thực hành</a>${r.level==='HC'||r.level==='B'||r.level==='A'?`<a href="${r.href}#ca">Ca vận dụng</a>`:''}</div></section>`
  }).join('');
 }
 return `<div class="pageseek">
 ${liveSearch?'<button class="plain" id="clearfind">Trở về trang trước ×</button>':home}
 <div class="pagehead"><div><div class="kicker">Bốn sách · Bộ PDF 2024</div><h1>Tra theo trang sách</h1></div>
 <div class="pagearrows">${nav(p-1,'← Trang trước')}${nav(p+1,'Trang sau →')}</div></div>
 <form id="pdfseek"><label>Sách<select name="volume" id="pdftitle"><option value="all">Cả bốn cuốn</option>${edition.map(t=>`<option value="${t.g}" ${g===t.g?'selected':''}>${e(t.title)} · ${sizes[t.g]} trang</option>`).join('')}</select></label>
 <label>Trang PDF<input type="number" name="page" id="pdfnum" required min="1" max="9999" value="${p}" inputmode="numeric"></label>
 <button type="submit" class="btnb">Tra trang</button></form>
 <p class="pageadvice">Dùng số trong ô điều hướng PDF, tính cả trang bìa. Ở ô tìm nhanh, gõ <b>tr. 914</b> hoặc <b>RNA 24</b>. Một mục học có thể giải thích nhiều đề mục gốc.</p>
 <div class="pageanswers ${selected.length===1?'alone':''}" aria-live="polite">${selected.length?selected.map(render).join(''):`<section class="pdfbook"><h2>Ngoài khoảng trang của sách</h2><p>Hãy chọn trang từ 1 đến ${max}. ${all?'':li('all',p,'Tìm trong các sách khác')}</p></section>`}</div>
 <div class="pdfneigh pdftry"><span>Thử đối chiếu</span>${li('H',914,'Hai vòng tròn · tr. 914')}${li('S',38,'Scripting · tr. 38')}${li('R',24,'RNA-Seq · tr. 24')}${li('C',6,'Đọc bằng chứng · tr. 6')}</div>
 </div>`;
}
document.addEventListener('submit',ev=>{
 if(ev.target.id!=='pdfseek')return;
 ev.preventDefault();
 const p=Number($('#pdfnum').value),g=$('#pdftitle').value;
 if(!(g in sizes||g==='all')||!Number.isInteger(p)||p<1||p>9999)return;
 const to='trang-'+g+'-'+p;
 if(route()===to){query.value='';looking=false;show()}else location.hash=to;
});

function search(raw){
 const result=pdfQuery(raw);if(result)return atPage(...result,true);
 const term=f(raw),terms=term.split(' ').filter(Boolean),match=t=>terms.every(w=>t.includes(w));
 const list=rows.map(r=>{
  const key=f(r.key),part=f([r.name,r.q,r.subject,r.focus].join(' ')),gl=f(r.gloss.join(' ')),h=r.headings.find(t=>match(f(t.slice(1).join(' '))));
  const direct=term.replaceAll(' ','')===key.replaceAll(' ','')||String(r.n)===term&&r.g==='H';
  const score=direct?0:match(key)?1:match(f(r.name+' '+r.subject))?2:h?3:match(gl)?4:match(part+' '+gl+' '+key)?5:10;
  return {r,h,score}
 }).filter(t=>t.score<10).sort((a,b)=>a.score-b.score||a.r.n-b.r.n);
 const web=links.filter(t=>match(f(t.title+' '+T(t.g).title+' '+t.code+' '+t.link+' '+t.lead+' '+t.q)));
 return `<div class="searchpages"><div class="kicker" role="status">${list.length} bài · ${web.length} vị trí web</div><h1>Kết quả cho “${e(raw)}”</h1>
 <button class="plain" id="clearfind">Trở về trang trước ×</button>
 ${!list.length&&!web.length?'<p>Thử một mã như BS-072, tên một thuật ngữ hoặc số trang như tr. 914. Có thể bỏ dấu tiếng Việt.</p>':''}
 <div class="sgrid"><section>${list.map(({r,h,score})=>entry(r,score===3?'#m'+h[0]:'',score===3?'Mục '+h[0]+' · '+h[2]:score===4?'Tra thuật ngữ trong chương':score===2?r.subject:'')).join('')}</section><section>${web.map(v=>webentry({...v,title:T(v.g).title+' · '+v.title})).join('')}</section></div></div>`;
}
function subset(g){
 const all=sLinks(g),terms=f($('#subset').value).split(' ').filter(Boolean),status=$('#statusfilter').value,
 match=all.filter(a=>(!status||status===a.status)&&terms.every(t=>f([a.title,a.link,a.lead,a.q,a.i,a.code].join(' ')).includes(t)));
 filters.set(g,[$('#subset').value,status]);
 $('#hits').textContent=match.length?match.length+' / '+all.length+' vị trí':'Chưa thấy mục phù hợp. Thử bỏ điều kiện hoặc tìm theo một từ.';
 $('#webitems').innerHTML=match.map(webentry).join('')
}
function show(move=true){
 const here=route(),b=books.find(x=>x.branch===here),w=books.find(x=>'web-'+x.g===here),pt=links.find(x=>x.code===here);
 const folio=here.match(/^trang-(all|H|S|R|C)-(\d{1,4})$/);
 const sub=here.startsWith('colab-')?here.slice(6):null;
 const writing=here.match(/^doc-hinh(?:-(4[2-9]|5[01]))?$/);
 const math=/^tinh-lai(?:-(?:4[2-9]|5[01]))?$/.test(here);
 const road=/^lo-trinh(?:-[C-R])?$/.test(here),course=/^moc-C(?:-C[1-3])?$/.test(here),cap=/^tong-hop(?:-[1-4])?$/.test(here);
 const lab=here==='colab'||sub!=null,main=course||cap||math||writing?'moc-C':road?'lo-trinh':lab?'colab':pt||w?'phien-ban':b||folio?'sach':here;
 $$('.tap a').forEach(a=>a.hash==='#'+main?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const badge=rows.reduce((n,r)=>n+due(r),0);$('#duenum').textContent=badge||'';
 let html=writing?efShow(writing[1]):math?sumRoom():course?cPath():cap?finalMark():road?syllabus():folio?atPage(folio[1],Number(folio[2])):b?outline(b):pt?detail(pt):w?webList(w):here==='phien-ban'?webView():here==='on'?review():here==='hoc-sau'?deep():lab?labsView(sub):here==='pham-vi'?scope():shelves();
 root.innerHTML=html;
 document.title=(root.querySelector('h1')?.textContent||'Tủ sách')+' · BioAtlas';
 if(w){const old=filters.get(w.g);if(old){$('#subset').value=old[0];$('#statusfilter').value=old[1]}subset(w.g)}
 if(move){root.focus({preventScroll:true});window.scrollTo(0,0);const el=math?'psc-'+here.slice(-2):sub?'s-'+sub:cap?'round-'+here.slice(-1):course?'lot-'+here.slice(-2):road?'plan-'+here.slice(-1):'';
  if(el)document.getElementById(el)?.scrollIntoView({block:'start'})}
}
let scroll=0,looking=false;
function live(){
 const raw=query.value.trim();
 if(!raw||!f(raw)){clear();return}
 if(!looking)scroll=window.scrollY;
 looking=true;root.innerHTML=search(raw);window.scrollTo(0,0)
}
function clear(){query.value='';if(looking){looking=false;show(false);window.scrollTo(0,scroll)}}
query.addEventListener('input',live);
window.addEventListener('hashchange',()=>{query.value='';looking=false;show()});
window.addEventListener('pageshow',e0=>{if(e0.persisted){if(query.value)live();else show(false)}});
document.addEventListener('keydown',ev=>{
 if(ev.key==='/'&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey&&!ev.target.matches('input,textarea,select')){ev.preventDefault();query.focus()}
 if(ev.key==='Escape'&&(looking||document.activeElement===query)){clear();query.blur()}
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='dapan')saveCard();
 if(ev.target.id==='subset'||ev.target.id==='statusfilter')subset(route().slice(4))
});
document.addEventListener('click',ev=>{
 let el=ev.target.closest('a,button');if(!el)return;
 if(el.matches('a')&&el.getAttribute('href')==='#'+route()){
  ev.preventDefault();query.value='';looking=false;show();return
 }
 switch(el.id){
  case 'luulai':setCard(route());break;
  case 'boqua': ev.preventDefault();root.focus();break;
  case 'jumpbtn':$('#p'+$('#phasel').value).scrollIntoView({block:'start'});break;
  case 'scale':$('#preview').innerHTML=preview(el.getAttribute('aria-pressed')!=='true');$('#scale').focus({preventScroll:true});break;
  case 'clearfind':clear();query.focus({preventScroll:true});break;
  case 'top':window.scrollTo(0,0);root.focus({preventScroll:true});break;
  case 'night':{
   let html=document.documentElement,t=html.dataset.theme==='sang'?'toi':'sang';
   html.dataset.theme=t;try{localStorage.setItem(B+'theme',t)}catch(err){}
   break
  }
 }
});
show(!!location.hash)
})();
