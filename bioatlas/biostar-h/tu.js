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
 let b=ev.target.closest('button[data-lchart],button[data-ljudge],button[data-lhint]');if(b)labAct(D.labDemo||D['cap'+(location.hash.match(/^#tong-hop-([D-H])/)?.[1]||'')],b)
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'&&ev.target.id==='ket-qua-so'&&!ev.isComposing){ev.preventDefault();ev.target.closest('.labview').querySelector('[data-ljudge]').click()}
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='ket-qua-so')ev.target.closest('.labview').querySelector('#lg-msg').textContent=''
});

const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)),e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'), rich=x=>e(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>'),f=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[._—–\s-]+/g,' ').trim();
const root=$('#tusach'),D=JSON.parse($('#mucluc').textContent),{rows,books,links,labs}=D,by=Object.fromEntries(rows.map(v=>[v.key,v])),T=g=>books.find(b=>b.g===g),newLevel=q=>/^H[E-H]$/.test(q),hKey=z=>'ba.bs'+z.toLowerCase()+'.v1.',B='ba.bsb.v1.',HC='ba.bsc.v1.',HD='ba.bsd.v1.',U='ba.bsa.a1.',get=(s,base)=>{try{return JSON.parse(localStorage.getItem(s))??base}catch(err){return base}}, put=(s,v)=>{try{localStorage.setItem(s,JSON.stringify(v));return true}catch(err){return false}}, query=$('#tim'),pad=x=>String(x).padStart(2,'0'), total=(a,n)=>a.reduce((t,v)=>t+v[n],0);
const ico=(s,cls='')=>`<svg class="ico ${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${s}"/></svg>`;
const next=ico('M4 12H20m-7-7 7 7-7 7'),arrow=ico('M5 19 19 5M7 5h12v12'),back=ico('M20 12H4m7-7-7 7 7 7'),check=ico('M3 13l6 6L21 5');
const sRows=g=>rows.filter(q=>q.g===g),sLinks=g=>links.filter(q=>q.g===g),state=r=>get((newLevel(r.level)?hKey(r.level[1]):r.level==='A'?U:r.level==='HD'?HD:r.level==='HC'?HC:B)+r.n,{}),done=r=>Object.values(state(r).q||{}),due=r=>done(r).filter(v=>v&&(!v.ok||v.due<=Date.now())).length,post=k=>by[k].href;
const ext=(url,label,cls='')=>`<a class="foreign ${cls}" target="_blank" rel="noopener noreferrer" href="${e(url)}">${e(label)} ${arrow}</a>`;
const home=`<a class="return" href="#sach">${back} Tủ sách</a>`;
const route=()=>location.hash.slice(1)||'sach';
const labels={doc:'Có ghi chép đọc',mot_phan:'Đọc một phần',muc_luc:'Mới có mục lục'};
// Mốc C · Giữ thứ tự biên soạn tách khỏi thứ tự học
const cKey=i=>'BS-'+String(i).padStart(3,'0'), cRows=rows.filter(v=>v.level==='HC'), deepH=rows.filter(v=>(['A','B','HC','HD'].includes(v.level)||newLevel(v.level)));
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
 <a class="titem" href="#colab-BS-042">12 sổ Colab</a><a class="titem" href="#tinh-lai">Tính lại 33 chi tiết</a><a class="titem" href="#hoc-sau">62 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a>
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
 <span>${'CDEFGH'.includes(t.id)?'Học sâu':'Dự kiến'}</span></summary><div class="insidePlan">
 <h3>${e(t.ask)}</h3><p>${e(t.passage)}</p>
 <p><b>Nên biết trước</b> &nbsp; ${e(t.before)}</p>
 <p><b>Thực hành</b> &nbsp; ${e(t.lab)}</p>
 ${t.chunks.map(([k,z,u])=>`<div class="blockPlan"><b>${k}</b><div>${u.map(i=>cnk(cKey(i),cKey(i).slice(3)+' · '+by[cKey(i)].name)).join('')}</div></div>`).join('')}
 <a class="alink" href="#lo-trinh-${t.id}">Liên kết đến mốc ${t.id} ${arrow}</a>${'CDEFGH'.includes(t.id)?` &nbsp; <a href="#moc-${t.id}" class="soft">Mở mốc ${t.id} ${next}</a>`:''}
 </div></details>`;
 return `<div class="bsgrid"><div class="catalog" role="navigation" aria-label="Các mốc">
 <div class="sectitle">16 mốc biên soạn</div>${[['C','C · Hình đến kết luận'],['D','D · So báo cáo'],['E','E–G · Nền và công cụ'],['H','H–J · Đọc dữ liệu'],['K','K–M · Đối chiếu'],['N','N–Q · Diễn giải'],['R','R · Tổng kết']].map(([k,t])=>`<a class="titem" href="#lo-trinh-${k}">${t}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#handbook">Mục lục Handbook</a>${recentMenu()}<a class="titem" href="#moc-D">Học mốc D ${next}</a><a class="titem" href="#moc-C">Học mốc C ${next}</a></div>
 <div class="centerb">${home}<div class="kicker">Handbook &nbsp; / &nbsp; Lộ trình biên soạn</div>
 <h1>136 chương qua ${deal} mốc</h1>
 <p class="subtitle">Hai đợt đầu gồm tám chương. Trong lộ trình này, C đến H đã nâng thêm 54 chương. Còn 82 bài nền từ I đến R để đọc theo chủ đề. Nếu mới học, hãy bắt đầu bằng mốc E.</p>
 <div class="barbtn"><a href="#moc-E" class="start">Học từ mốc E ${next}</a><a class="soft" href="#hoc-sau">Xem 62 chương học sâu</a></div>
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

// La bàn đọc mốc D và tình huống cuối. Số giả định dùng chung với sổ BS-D.
const dRows=rows.filter(r=>r.level==='HD'),dFmt=(x,d=2)=>x.toLocaleString('vi-VN',{maximumFractionDigits:d});
function doorD(i=0){
 const k=i?6:3,book=(x,y,c,num)=>`<g class="book-d" transform="translate(${x} ${y})" style="color:var(--${c?'gold':'muted'})"><rect x="-18" width="36" height="48" rx="3" fill="currentColor" opacity="${c?.17:.04}" stroke="currentColor"/><g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M-11 0V48M-7 8H12M-7 12H12"/>${c?'<path d="M-6 27l6-7 4 4 3-3 5 6z" fill="currentColor"/>':''}</g><text y="42" x="3" fill="currentColor" text-anchor="middle">${num}</text></g>`;
 return `<div class="demohead"><span>BS-052 &nbsp; / &nbsp; Bàn có nhiều sách tranh?</span><button id="moreD" aria-pressed="${!!i}">Đổi giá</button></div>
 <svg viewBox="0 0 496 157" role="img" aria-label="Giá có ${k} sách tranh trong 8 cuốn. Trên bàn luôn có hai sách tranh trong ba cuốn.">
 <text x="8" y="30" fill="var(--muted)">Giá</text><text x="8" y="51" fill="var(--gold)">${k} / 8</text>
 <text x="8" y="118" fill="var(--muted)">Bàn</text><text x="8" y="139" fill="var(--gold)">2 / 3</text>
 ${Array.from({length:8},(_,j)=>book(78+j*55,9,j<k,j+1)).join('')}
 <path d="M56 60H486M108 150H434" stroke="var(--border)" stroke-width="3"/>
 ${[1,2,8].map((num,j)=>`<path d="M${78+(num-1)*55} 62 Q${160+j*109} 76 ${160+109*j} 96" fill="none" stroke="var(--${j===2?'muted':'gold'})" stroke-dasharray="4 3"/>${book(160+109*j,97,j!==2,num)}`).join('')}
 </svg><div class="hint" aria-live="polite">${i?'Cùng ba cuốn ấy, tỷ lệ sách tranh trên bàn bây giờ thấp hơn trên giá. Vì sao?':'Sách tranh có hình núi nhỏ. Thử giữ nguyên ba cuốn trên bàn, chỉ đổi giá.'}</div>`
}
function pathD(){
 const s=[['Đọc một kết quả','Hai hàng cùng ghi 13. Tìm đúng cột cần chia, rồi tìm những vật có thể nằm trong cả hai hàng.','Giải thích vì sao một hàng có tỷ số lớn hơn lại có thể cho bằng chứng yếu hơn.'],
 ['Lần lại báo cáo','Hai người có thể chia đúng và cùng ra 4/3 dù đã dùng hai bảng khác nhau. Theo từng mã và thời điểm ghi.','Tìm hai lời giải thích cho chênh lệch và chỉ ra một chi tiết giúp phân biệt chúng.'],
 ['Kết luận đến đâu?','Có những ô chưa được chấm, những mốc ghi sau sự kiện. Giữ điều chưa rõ trên trang giấy rồi thử cả hai đầu.','Viết một câu vẫn đúng dù các ô còn trống được điền theo cách bất lợi nhất.']];
 const m=D.road[1].chunks,first=dRows.find(row=>done(row).length<row.quiz),prev=continueBox();
 return `<div class="bsgrid"><nav class="catalog" aria-label="Đường học D">
 <div class="sectitle">Mục lục mốc D</div>
 ${s.map(([t],i)=>`<a class="titem" data-spot="lot-D${i+1}" href="#moc-D-D${i+1}">D${i+1} · ${t}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#doc-hinh-D">Tự đọc hình ${next}</a>
 <a class="titem" href="#tong-hop-D">Bài tổng hợp ${next}</a><a class="titem" href="#tinh-lai-D">Tính lại 40 chi tiết</a>
 <a class="titem" href="#colab-BS-052">12 sổ Colab</a><div class="cut"></div>
 <a class="titem" href="#moc-C">Mốc C · Hình và nhãn</a><a class="titem" href="#hoc-sau">62 chương học sâu</a><a class="titem" href="#lo-trinh">Các mốc C đến R</a><a class="titem" href="#handbook">Mục lục Handbook</a>
 </nav><div class="centerb">${home}<div class="kicker">Mốc D &nbsp; / &nbsp; Handbook 052–062</div>
 <h1>Hai báo cáo, một kết luận?</h1>
 <p class="subtitle">Bạn đọc hai báo cáo cùng đếm được 13. Trước khi tin rằng chúng nói cùng một điều, hãy tìm xem 13 là gì, những ai đã được tính và ai còn nằm ngoài bảng.</p>
 <div class="barbtn"><a class="start" href="${post('BS-052')}">Bắt đầu từ 052 ${next}</a><a class="soft" href="#doc-hinh-D">Học qua hình</a><a href="#tong-hop-D" class="alink">Bài tổng hợp ${arrow}</a></div>
 <p class="blurb">10 chương mới · ${total(dRows,'unit')} mục học · ${total(dRows,'art')} hình tương tác · 12 sổ thực hành</p>
 ${m.map(([id,range,arr],i)=>`<section class="cg" id="lot-${id}"><h2 class="und"><span>${id}</span> ${s[i][0]}</h2><p class="blurb">${s[i][1]}</p>
 ${arr.map(n=>entry(by[cKey(n)])+(n===53?`<p class="d-bridge">Đọc nối &nbsp; ${cnk('BS-054','054 · Đọc báo cáo DAVID')} <small>Đã học sâu ở mốc B</small></p>`:'')).join('')}
 <div class="exitline"><small>Khi gấp sách lại</small>${s[i][2]}</div></section>`).join('')}
 <div class="capnext"><h2>Trước khi in nhãn trưng bày</h2><p>Sáu tấm áp phích, một chìa khóa tủ, một phiếu sửa đến muộn. Thử xem câu nào bạn sẽ đồng ý in.</p><a class="start" href="#tong-hop-D">Mở bài tổng hợp ${next}</a></div></div>
 <aside class="asideb">${prev||''}
 <div class="fact"><h3>Tự đọc trước</h3><p>Thử viết điều mình thấy trước khi mở lời giải. Bài đọc hình giữ riêng câu trả lời đầu để bạn tự so.</p><a class="alink" href="#doc-hinh-D">Đã viết ${efCount(52)} / 10 bài ${next}</a>
 <p>${D.on?'Dùng bảng số dựng lại hoặc chọn gói ảnh D riêng trên máy.':'Trong bản này, ảnh sách đặt cạnh câu cần giải thích.'}</p></div>
 <div class="fact"><h3>Tự thử lại</h3><p>${dRows.reduce((x,v)=>x+done(v).filter(y=>y.ok).length,0)} / ${total(dRows,'quiz')} câu đang đúng</p>
 ${first?`<a class="alink" href="${first.href}#status">Xem phần còn lại · ${first.key} ${next}</a>`:''}
 <a class="alink" href="#on">Ôn câu sai hoặc đến hạn ${next}</a></div>
 <details class="fact verify-list"><summary>Đọc lại bằng Python · 10 ví dụ</summary>
 <p>Đoán trước, kiểm bằng một ô mã rồi thử đổi dữ kiện. Mỗi đoạn đưa bạn về một ý ở chương 24.</p>
 ${D.notes24.map(([tag,u,title])=>`<a href="${post(tag)}#m${u}" class="srcrow"><small>${e(tag)} · mục ${u}</small><br>${e(title)}</a>`).join('')}</details>
 ${recommendations([['BS-024','Đọc một giá trị p'],['BS-025','Nhiều phép thử'],['BS-047','Đồ thị của một nhãn'],['BS-050','Tìm nền đúng'],['BS-051','Đọc kết quả in']],false)}
 <p class="blurb">059–060 đọc bằng chứng lịch sử. 062 chỉ có hai trang gốc, bài phân biệt phần tác giả để ngỏ với ví dụ học thêm.</p></aside></div>`
}
const dCaseKey=HD+'tonghop',dChoice=[1,2,3,4,8,9],dBoats=[1,3,8,9];
let dDraft=get(dCaseKey,{})||{};
const chosenLine=(q,key,choices,i)=>`<div class="dpick" role="group" aria-label="${e(q)}">${choices.map((c,j)=>`<button data-dkey="${key}" data-opt="${j}" aria-pressed="${j===i}" type="button">${e(c)}</button>`).join('')}</div>`;
function finalD(){
 const l=labs.find(z=>z.k==='BS-D');
 const pen=(k,label,placeholder='Viết dự đoán và căn cứ…')=>`<label class="capNote">${e(label)}<textarea rows="3" maxlength="7500" data-dnote="${k}" spellcheck="false" placeholder="${e(placeholder)}">${e(dDraft[k]||'')}</textarea></label>`;
 const hint=(s,h)=>`<details><summary>${s}</summary><p>${h}</p></details>`;
 return `<div class="bsgrid"><nav class="catalog" aria-label="Chặng tổng hợp D"><a class="return" href="#moc-D">${back} Về mốc D</a>
 <div class="sectitle">Tổng hợp D</div>${['Hai nhãn','Chìa khóa','Đính chính','Người chấm'].map((s,i)=>`<a class="titem" href="#tong-hop-D-${i+1}">0${i+1} · ${s}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#tinh-lai-D">Tính lại 40 chi tiết</a><a class="titem" href="#doc-hinh-D">Tự đọc hình</a></nav>
 <div class="centerb finalmark dcap">${home}<div class="kicker">Bài tổng hợp · Mốc D &nbsp; / &nbsp; Tình huống giả định</div>
 <h1>Sáu tấm áp phích</h1>
 <p class="subtitle">Một giờ trước khi in, người phụ trách phòng triển lãm chuyển cho bạn lời giới thiệu bên dưới. Bạn được phép giữ, sửa hoặc gạch bỏ từng ý. Hãy ghi lại lý do để một người khác có thể tự kiểm.</p>
 <blockquote>“Tỷ lệ tranh bản đồ ở phòng này cao gấp 2,4 lần cả kho. Rõ ràng ban tuyển chọn đặc biệt chuộng bản đồ.”</blockquote>
 <section class="cg" id="rd-1"><h2 class="und"><span>01</span>Hai nhãn trên cùng một tấm</h2>
 <p>Mỗi tủ A, B và C có 12 tấm, đánh số từ 1 đến 12. Chỉ sáu tấm được mang ra treo. Tên tủ đi cùng số là mã riêng của một tấm. Một tấm có thể vừa có hình bản đồ vừa có hình tàu.</p>
 <div class="dcard" id="posters">${chosenLine('Xem theo nhãn','type',['Bản đồ','Tàu','Cả hai nhãn'],0)}
 <div id="d-cards"></div><p id="d-c1" class="d-hint" aria-live="polite"></p></div>
 ${pen('a','Cả hai nhãn đều được đếm bốn lần. Có mấy tấm mang ít nhất một nhãn?','Thử ghi từng mã chỉ một lần…')}
 ${hint('Đối chiếu theo mã','Bản đồ có trên A1, A2, A3 và A4. Tàu có trên A1, A3, A8 và A9. A1 và A3 được tính ở cả hai hàng. Vì vậy có 4 + 4 − 2 = 6 tấm, tám lượt ghi nhãn. Hai số 4 chưa chứng minh hai tập giống nhau.')}
 </section>
 <section class="cg" id="rd-2"><h2 class="und"><span>02</span>Chìa khóa mở được tủ nào?</h2>
 <p>Tủ A có bảy bản đồ, tủ B có hai, tủ C có một. Lúc chọn, nhân viên chỉ được mở tủ A. Hãy giữ nguyên sáu tấm đang treo và thay phần kho đem ra so. Mỗi ô hình chữ nhật tương ứng một tấm.</p>
 <div class="dcard">${chosenLine('Phạm vi so sánh','base',['Cả kho','Tủ A'],0)}<div id="d-warehouse"></div>
 <p class="d-hint" aria-live="polite" id="d-c2"></p></div>
 ${labView(D.capD,e,'guess')}
 ${pen('b','Tỷ số 2,4 trả lời câu nào? Muốn nói về lúc chọn, bạn so với đâu?')}
 ${hint('Tách mô tả và suy luận','4/6 chia cho 10/36 bằng 2,4. Con số mô tả phòng so với cả kho. Riêng tủ A, (4/6) ÷ (7/12) = 8/7, khoảng 1,14. Nếu mọi bộ sáu tấm trong A đều có cơ hội như nhau, kỳ vọng là 6 × 7/12 = 3,5. Có 462 trong 924 bộ cho ít nhất 4 bản đồ. Việc đếm được bốn hoàn toàn có thể xảy ra khi chưa có sự ưu tiên. Đó là kết quả có điều kiện theo mô hình, chưa chứng minh ai đã bốc thăm.')}
 </section>
 <section class="cg" id="rd-3"><h2 class="und"><span>03</span>Phiếu sửa đến muộn</h2>
 <p>Bản đầu gắn nhãn bản đồ cho A1 đến A7. Người giữ kho báo vừa gắn nhầm cho A4 thay vì A10. Sáu tấm vẫn treo yên. Dự đoán xem tử số và mẫu số nào có thể đổi.</p>
 ${pen('c','Bạn sẽ giữ con số nào cho hồ sơ cũ, con số nào cho nhãn sắp in?')}
 <div class="dcard">${chosenLine('Phiên bản','rev',['Lúc chọn','Sau đính chính','Đặt cạnh nhau'],0)}
 <div id="d-rev"></div><p class="d-hint" aria-live="polite" id="d-c3"></p></div>
 ${hint('Câu có thể in sau đính chính','“Ba trong sáu tấm đang treo có bản đồ, cao gấp 1,8 lần tỷ lệ của cả kho theo danh mục đã sửa. Trong tủ A có thể mở, bảy trong mười hai tấm có bản đồ.” So với riêng A, hệ số đổi từ 8/7 xuống 6/7. Tổng bảy trong tủ và tổng mười trong kho đều không đổi. Chỉ đối chiếu hai tổng sẽ bỏ sót nhãn sai.')}
 </section>
 <section class="cg" id="rd-4"><h2 class="und"><span>04</span>Ai chấm đúng nhiều hơn?</h2>
 <p>Một câu hỏi khác về 12 tấm của tủ A. Hai người X và Y phân loại chữ <b>dễ đọc</b> hoặc <b>khó đọc</b>. Tám tấm có đáp án độc lập. X đúng 7, Y đúng 6. Trong bốn tấm còn lại họ đồng ý ở hai tấm và khác ý ở hai tấm.</p>
 ${pen('d','X đang hơn một điểm. Hãy thử tìm cả trường hợp Y thắng lẫn trường hợp X thắng.')}
 <div class="dcard"><div class="d-lab"><span>Bất đồng thứ nhất</span>${chosenLine('Bất đồng thứ nhất','p',['Chưa biết','X đúng','Y đúng'],0)}</div>
 <div class="d-lab"><span>Bất đồng thứ hai</span>${chosenLine('Bất đồng thứ hai','q',['Chưa biết','X đúng','Y đúng'],0)}</div>
 <div id="d-scores"></div><p class="d-hint" id="d-c4" aria-live="polite"></p></div>
 ${hint('Điều kiện để đổi thứ hạng','Ở hai tấm cùng ý, X và Y cùng được điểm hoặc cùng mất điểm. Chênh lệch giữ nguyên. Vì chỉ có hai nhãn loại trừ nhau và đúng một nhãn chuẩn cho mỗi tấm, mỗi bất đồng thêm +1 hoặc −1 vào chênh lệch X trừ Y. Bắt đầu ở +1 cho ba giá trị có thể là −1, +1 và +3. Không thể hòa. Nếu có thể cả hai cùng sai khi bất đồng, kết luận này cần xét lại.')}
 <h2 class="und">Kiểm lại bằng Python</h2>
 <p>Mở sổ và lưu một bản sao trong Drive. Dùng <kbd>Shift</kbd> + <kbd>Enter</kbd> theo thứ tự. Đọc trục trước khi xem kết quả. Đổi <code>moc</code> từ 4 lên 5 rồi so các cột được tô. Bật hoặc tắt <code>da_nhan</code> để so hai thời điểm. Cuối sổ, tự viết hàm trả bốn số đếm và thử cả trường hợp có mã ngoài tủ.</p>
 <div class="barbtn">${ext(l.url,'Mở bài ở Colab','start')}<a class="soft" href="${e(l.file)}" download>Tải sổ ↓</a></div>
 ${labView(D.capD,e,'graph')}
 <div class="barbtn"><button type="button" class="soft" id="d-save">Tải bốn câu tự viết ↓</button><a class="soft" href="#moc-D">Về mốc D</a></div></section></div>
 <aside class="asideb"><div class="fact"><h3>Trước khi duyệt in</h3>
 <p id="draftD" role="status">Ô viết lưu ở trình duyệt này. Thử tự trả lời trước khi mở từng lời giải.</p>
 <p>Hình ở mỗi chặng giữ đúng phiên bản tại thời điểm đang kể. Khi đổi phiếu ở chặng 3, chặng 1 và 2 vẫn cho thấy bản ban đầu.</p></div>
 ${recommendations([['BS-053','Cùng số, khác cột'],['BS-055','Một vật, nhiều đường'],['BS-057','Đặt lại mẫu số'],['BS-058','Khớp đến đâu'],['BS-059','Giờ chốt sổ'],['BS-061','Khoảng điểm còn mở']],false)}
 </aside></div>`
}

function dPoster(id,type){
 const map=id<=7,boat=dBoats.includes(id),on=[map,boat,map&&boat][type];
 const drawMap=`<path fill="var(--gold)" opacity=".18" d="M6 20l26-8 10 12 27-6 12 13-12 19-22 10-15-6-8 10-18-8z"/><path fill="none" stroke="var(--gold)" stroke-width="1.7" d="M6 20l26-8 10 12 27-6 12 13-12 19-22 10-15-6-8 10-18-8z"/><path d="M17 28l15 11 18-7 14 6" stroke="var(--gold)" stroke-width="1.3" stroke-dasharray="4 3" fill="none"/><circle cx="17" cy="28" r="3.3" fill="var(--gold)"/>`;
 const drawBoat=`<g transform="translate(${map?27:9} ${map?40:19}) scale(${map?.86:1.25})" fill="var(--mint)" stroke="var(--deep)"><path d="M3 42h57L48 54H18zM29 2v37H7zM32 11l22 28H32z"/><path d="M4 57q9 6 18 0t18 0t18 0" stroke="var(--mint)" fill="none" stroke-width="2"/></g>`;
 return `<div class="dpost ${on?'dlit':''}" aria-label="A${id} · ${[map?'bản đồ':'',boat?'tàu':''].filter(Boolean).join(' và ')}">
 <svg viewBox="0 0 88 98" aria-hidden="true"><path stroke="var(--line)" fill="none" d="M17 0v98M44 0v98M71 0v98M0 34h88M0 65h88"/>${map?drawMap:''}${boat?drawBoat:''}</svg><b>A${id}</b><small>${map?'BĐ':''}${map&&boat?' + ':''}${boat?'Tàu':''}</small></div>`
}
function loadD(){
 if(!$('#d-cards'))return;
 const o=Object.fromEntries($$('[data-dkey][aria-pressed=true]').map(b=>[b.dataset.dkey,Number(b.dataset.opt)]));
 const {type,base,rev,p,q}=o;
 $('#d-cards').innerHTML=dChoice.map(id=>dPoster(id,type)).join('');
 $('#d-c1').textContent=['Bốn tấm có bản đồ (BĐ). Xem mã nhỏ dưới hình để kiểm từng tấm.','Bốn tấm có tàu. Có những mã đã xuất hiện khi dò bản đồ.','A1 và A3 đều có cả hai nhãn. Mỗi tấm chỉ cần một chỗ treo.'][type];
 const drawer=(a,b,c)=>`<div class="cab ${base&&a!=='A'?'closed':''}"><b>Tủ ${a}</b>${Array.from({length:12},(_,k)=>`<span class="${k<b?'hasmap':''} ${a==='A'&&dChoice.includes(k+1)?'shown':''}">${k+1}</span>`).join('')}<small>${base&&a!=='A'?'Khóa':b+'/12'}</small></div>`;
 $('#d-warehouse').innerHTML=drawer('A',7)+drawer('B',2)+drawer('C',1)+`<div class="dkey"><span>■ Có bản đồ</span><span>▢ Đang treo</span></div>`;
 $('#d-c2').textContent=base?'So với những tấm có thể chọn, (4/6) ÷ (7/12) ≈ 1,14 lần.':'So với những tấm đang lưu, (4/6) ÷ (10/36) = 2,4 lần.';
 const line=k=>`<div class="d-version"><b>${k?'Sau':'Trước'}</b>${[1,2,3,4,8,9,10].map(i=>`<span class="${i<=3||i===(k?10:4)?'hasmap':''} ${i<=9?'shown':''} ${[4,10].includes(i)?'switch':''}">A${i}</span>`).join('')}<strong>${k?'3 / 6':'4 / 6'}</strong></div>`;
 $('#d-rev').innerHTML=(rev!==1?line(0):'')+(rev!==0?line(1):'')+'<div class="dkey"><span>■ Có bản đồ</span><span>▢ Đang treo</span><span>A10 ở trong tủ</span></div>';
 $('#d-c3').textContent=['Nhãn trên A4 được tính vào phòng. Hệ số so với tủ A là 8/7, lớn hơn 1.','Nhãn được chuyển sang A10. Hệ số so với tủ A là 6/7, nhỏ hơn 1.','Mỗi dòng có cùng tổng bốn nhãn bản đồ trong bảy mã đang xem. Phần đang treo mất một nhãn. Cả tủ A vẫn có bảy bản đồ.'][rev];
 const possible=i=>i===1?[1]:i===2?[-1]:[-1,1];
 const scores=[...new Set(possible(p).flatMap(x=>possible(q).map(y=>1+x+y)))].sort((a,b)=>a-b);
 const mark=n=>n<0?'−1':'+'+n;
 $('#d-scores').innerHTML=`<div class="d-axis" role="img" aria-label="Số câu X đúng trừ số câu Y đúng có thể là ${scores.map(mark).join(' hoặc ')}">${[-1,0,1,2,3].map(n=>`<span class="${scores.includes(n)?'possible':''}"><i></i>${n===0?'0':mark(n)}</span>`).join('')}</div>`;
 $('#d-c4').textContent='X trừ Y còn có thể là '+scores.map(mark).join(' hoặc ')+'. '+(scores.at(-1)<0?'Y hơn một điểm.':scores[0]>0?'X chắc chắn hơn điểm.':'Chưa ấn định được người hơn điểm.');
}
document.addEventListener('input',ev=>{
 const x=ev.target,k=x.dataset.dnote;if(!k)return;
 dDraft[k]=x.value;const ok=put(dCaseKey,dDraft);
 $('#draftD').textContent=ok?'Đã lưu '+Object.values(dDraft).filter(t=>typeof t==='string'&&t.trim()).length+' / 4 phần tự viết trên thiết bị này.':'Chưa lưu được. Hãy tải phần tự viết trước khi rời trang.'
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.id==='moreD'){
  $('#miniD').innerHTML=doorD(+(b.getAttribute('aria-pressed')!=='true'));
  $('#moreD').focus({preventScroll:true})
 }else if(b.dataset.dkey){
  for(let x of b.parentNode.querySelectorAll('[data-dkey]'))x.setAttribute('aria-pressed',String(x===b));
  loadD()
 }else if(b.id==='d-save'){
  const text=['BioAtlas · Tổng hợp mốc D · Sáu tấm áp phích',...$$('[data-dnote]').map((x,i)=>(i+1)+'. '+x.parentNode.firstChild.textContent+'\n'+(x.value||'Chưa viết'))].join('\n\n');
  const el=document.createElement('a');el.download='BioAtlas-D-Ban-duyet.txt';el.href=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));el.click();setTimeout(()=>URL.revokeObjectURL(el.href),2000)
 }
});
function sumD(){
 const s=labs.find(z=>z.k==='BS-D-Tinh');
 return `<div class="bsgrid"><nav class="catalog" aria-label="Chọn bài tính"><div class="sectitle">Tính lại theo bài</div>
 ${dRows.map(v=>`<a href="#tinh-lai-D-${v.n}" class="titem">${v.key} <small>${D.mathD[v.n].length} phép</small></a>`).join('')}</nav>
 <div class="centerb">${home}<div class="kicker">Mốc D &nbsp; / &nbsp; Python</div>
 <h1>Tính lại 40 chi tiết</h1>
 <p class="subtitle">Hai tỷ số giống nhau có bảo đảm hai phép tính dùng chung dữ liệu? Chọn một câu để xem số gốc, dự đoán ba bước tính và thử thay một điều ngay trong bài. Mỗi ô ở sổ đi kèm cũng chạy được độc lập.</p>
 <div class="barbtn">${ext(s.url,'Mở sổ Colab','start')}<a href="${e(s.file)}" class="soft" download>Tải sổ ↓</a><a href="#moc-D" class="soft">Mốc D</a></div>
 ${dRows.map(v=>`<section class="cg" id="psd-${v.n}"><h2 class="und"><span>${v.key}</span>${e(v.name)}</h2>
  ${D.mathD[v.n].map(([u,title,ref,cell])=>`<div class="cresult">
   <a class="centry" href="${v.href}#tinh-${u}"><b>${v.n}.${u} &nbsp; ${e(title)}</b><small>${e(ref)}</small></a>
   ${ext(s.url+'#scrollTo='+cell,'Colab','alink')}</div>`).join('')}</section>`).join('')}
 </div><aside class="asideb"><div class="fact"><h3>Chạy lần đầu</h3><p>Lưu bản sao để thay số. Chọn ô theo mã, giữ hai hộp kiểm trống và nhấn Shift + Enter.</p>
 <p>Bật <b>thu_lai</b> để đổi một điều. Đoán xong mới bật <b>xem_giai_thich</b>. Nếu liên kết chỉ mở đầu sổ, tìm mã bài ở mục lục bên trái.</p></div>
 <a href="#tong-hop-D" class="alink">Thử bài tổng hợp ${next}</a></aside></div>`
}

// Một phiếu cho mỗi chương. Chỉ lưu chữ do người đọc gõ và mốc thời gian trên thiết bị này.
const efPics=new Map(), efNotes=new Map();let efCases=D.selfRead,efKit=D.selfKit;
const efKey=n=>unitArea(n)+'hinhsach.'+n, efGet=n=>efNotes.get(n)||get(efKey(n),{})||{};
const efCount=(n=42)=>D['selfRead'+suffixOf(n)].filter(t=>String(efGet(t.n).text||'').trim()).length;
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
 const n=t.n,pics=!D.on||efPics.size>0;
 const table=efTable(t).replace("0044431, 0031984",`<span id="ef-branch">0044431,</span> 0031984`);
 if(!pics)return efTools(t)+`<div class="ef-plain"><small>Handbook 2024 · Trang ${t.fig.map(f=>f[1]).join(' và ')} &nbsp; / &nbsp; Dữ kiện ghi lại</small>${t.n===50?efChart():''}${table}${t.n===49?'<small>Dấu gạch ngang đánh dấu chỗ không in ngoặc.</small>':''}</div>`;
 return efTools(t)+`<div class="ef-panels ef-${t.n}">${t.fig.map(([id,p,w,h,alt])=>`<figure>
   <figcaption><span>Tr. ${p} &nbsp; ${e(alt)}</span><button class="ef-size" type="button" aria-pressed="false">Phóng to</button></figcaption>
   <div class="ef-img" style="--natural:${Math.max(w,520)}px" tabindex="0"><div class="ef-inside" style="--f-ratio:${w/h};--f-w:${w}px"><img width="${w}" height="${h}" src="${D.on?e(efPics.get(id)):'trich/'+id+'.png'}" alt="${e(alt)}. Dữ kiện dạng chữ ở dưới hình.">${efMark(id)}</div></div>
   </figure>`).join('')}</div>
   <details class="ef-access" ${isNewN(n)?'open':''}><summary>Đọc các số và nhãn bằng chữ</summary>${table}</details>`
}
function efShow(which,d=false,now=''){
 const stage=now||(d?'D':'C'),su=stage==='C'?'':stage,list=D['selfRead'+su],pr=su?su+'-':'';
 if(efCases!==list)efClosePics();
 efCases=list;efKit=D['selfKit'+su];
 const t=efCases.find(a=>a.n===Number(which))||efCases.find(a=>!String(efGet(a.n).text||'').trim())||efCases[0];
 const n=t.n,v=efGet(n),k=cKey(n),ready=!!v.seen;
 const left=efCases.filter(t=>!String(efGet(t.n).text||'').trim()&&t.n!==n);
 const j=efCases.indexOf(t),go=efCases[j+1]?.n||left[0]?.n,prev=efCases[j-1]?.n;
 const menu=efCases.map(({n:m,name},ix)=>`<a class="ef-num" href="#doc-hinh-${pr}${m}" data-num="${m}" aria-label="Bài ${ix+1} · ${e(name)}" title="${cKey(m)} · ${e(name)}" ${m===n?'aria-current="step"':''} data-written="${!!String(efGet(m).text||'').trim()}">${pad(ix+1)}</a>`).join('');
 return `<section class="ef" data-ef="${n}">
   <header><a class="alink" href="#moc-${stage}">${back} Mốc ${stage}</a><nav aria-label="Chọn hình để tự đọc">${menu}</nav>
   <small>Đã viết &nbsp; <b id="ef-count">${efCount(n)} / ${list.length}</b></small></header>
   <div class="ef-body">
    <article><div class="kicker">Tự đọc hình &nbsp; / &nbsp; ${k} &nbsp; / &nbsp; Handbook 2024</div>
    <h1>${e(t.name)}</h1>
    <p class="ef-question" id="ef-q">${e(t.q)}</p><div id="ef-art">${efArtwork(t)}</div>
    ${D.on?`<div class="ef-import">
     <input hidden type="file" accept=".bsa" id="ef-load">
     <button class="soft" type="button" id="ef-choose">${efPics.size?'Đóng ảnh riêng':'Mở ảnh riêng'}</button>
     <small id="ef-kit" role="status">${efPics.size?'Đang dùng ảnh từ tệp trên máy trong thẻ này.':'Chọn '+e(efKit.name)+' trên máy. Tệp chỉ đọc trong thẻ này.'}</small></div>`:''}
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
     <div class="barbtn ef-foot">${prev?`<a href="#doc-hinh-${pr}${prev}" class="alink">${back} Trước</a>`:''}
     ${go?`<a href="#doc-hinh-${pr}${go}" class="soft">${j===efCases.length-1?'Về bài còn trống':'Hình tiếp'} ${next}</a>`:`<a href="#tong-hop${su?'-'+su:''}" class="soft">Bài tổng hợp →</a>`}</div>
     </aside>
   </div>
  </section>`
}
function efClosePics(){for(let z of efPics.values())URL.revokeObjectURL(z);efPics.clear()}
async function efOpen(file,line,t){
 if(!file||!D.on||efPics.size)return;
 try{
  if(file.size!==efKit.size||!crypto?.subtle)throw Error();
  let bytes=await file.arrayBuffer(),hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==efKit.sha)throw Error();
  if(!line.isConnected||efPics.size)return;
  let start=new DataView(bytes).getUint32(0,true)+4,meta=Object.values(JSON.parse(new TextDecoder().decode(bytes.slice(4,start)))).flat();
  const parts=efCases.flatMap(t=>t.fig.map(f=>meta.find(z=>f[0]===z.id)));
  if(!parts.every(z=>z&&z.size>0&&z.off>=0&&z.off+start+z.size<=file.size))throw Error();
  for(let v of parts)efPics.set(v.id,URL.createObjectURL(new Blob([bytes.slice(start+v.off,start+v.off+v.size)],{type:'image/png'})));
  line.textContent='Đang dùng ảnh từ tệp trên máy trong thẻ này.';
  $('#ef-choose').textContent='Đóng ảnh riêng';$('#ef-art').innerHTML=efArtwork(t)
 }catch{if(!line.isConnected)return;efClosePics();line.textContent='Tệp chưa khớp. Chọn '+efKit.name+' hoặc đọc tiếp với bảng dữ kiện.'}
}
document.addEventListener('input',ev=>{
 let el=ev.target;if(el.id!=='ef-text')return;
 const n=Number(el.closest('[data-ef]').dataset.ef);
 efReport(efSave(n,{text:el.value,updated:Date.now()}));
 $('#ef-count').textContent=efCount(n)+' / '+efCases.length;$('[data-num="'+n+'"]').dataset.written=String(!!el.value.trim())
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
  let lines=['BioAtlas · Mốc '+(suffixOf(n)||'C')+' · Tự đọc hình',''];
  for(let entry of efCases){
    const v=efGet(entry.n);
    lines.push(cKey(entry.n)+' · '+entry.name+' · Tr. '+entry.fig.map(f=>f[1]).join(', '),entry.q,'');
    if(v.seen)lines.push('Khi mở lời giải lần đầu',v.first||'Chưa viết','');
    lines.push('Hiện tại',v.text||'Chưa viết','','')
  }
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='BioAtlas-'+(suffixOf(n)||'C')+'-Tu-doc-hinh.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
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

// Một cửa vào cho từng mốc. Số chương và số hình lấy từ chính hồ sơ của bản đọc.
const ehMeta={
 E:{short:'Hỏi cho đúng',title:'Một hàng đang kể điều gì?',open:'Hãy bắt đầu bằng sáu tờ phiếu. Bạn có thể xếp lại chúng trước khi gặp những từ như “quan sát” hay “mẫu số”.',go:'Tôi mới bắt đầu',hot:1,steps:['Đi từ một tờ phiếu đến một câu hỏi kiểm được','Thử cách làm trước khi chọn công cụ'],again:[5,'Đọc một hình về tế bào'],call:'Chọn một thước đếm cho bản tin của lớp'},
 F:{short:'Nơi chạy và lỗi',title:'Cùng một trang, sao ra hai số?',open:'Bạn sửa một dòng trên màn hình. Cần làm thêm việc gì để máy thật sự dùng dòng vừa sửa? Thử với một phép cộng rồi lần theo từng nơi giữ số.',go:'Tôi cần hiểu máy',hot:10,steps:['Tách trang viết, phiên làm việc và phần mềm','Đọc dấu vết, kể lại một lỗi'],again:[8,'Chọn một phép thử có ích'],call:'Hai máy đều in số năm'},
 G:{short:'Lệnh và bảng',title:'Còn đủ từng hàng sau khi gộp?',open:'Thử đếm số lần đổi người ở quầy sách. Sau đó sắp xếp lại các phiếu. Bạn sẽ thấy một thao tác có thể giữ đúng tên từng người mà xóa mất một câu trả lời.',go:'Tôi đang học lệnh',hot:21,steps:['Nhận ra một lời yêu cầu và lần theo từng dòng','Gói dữ liệu và kiểm quy tắc đọc','Đối chiếu phiên và thứ tự tìm'],again:[19,'Luyện đọc lệnh trong Unix'],call:'Tổng điểm đúng, một bài biến mất'},
 H:{short:'Nguồn và phiên bản',title:'Có còn là những bài bạn đã đọc?',open:'Một danh mục có bốn bài hôm thứ hai. Đến thứ sáu, nó vẫn báo bốn. Trước khi dùng lại ghi chú cũ, hãy nhìn xem có những gì đã thay đổi.',go:'Tôi muốn kiểm nguồn',hot:33,steps:['Từ một ô đến người ghi nhận','Đọc đúng đơn vị, phiên bản và độ đầy đủ','Truy một kết luận về đúng tài liệu'],again:[24,'Sáu số đo và cách so sánh'],call:'Hai danh mục cùng năm mươi trang'}
};
const setEH=z=>rows.filter(r=>r.level==='H'+z),stagePlan=z=>D.road.find(t=>t.id===z);
const isNewN=n=>newLevel(by[cKey(n)]?.level),suffixOf=n=>isNewN(n)?by[cKey(n)].level[1]:n>=52?'D':'',unitArea=n=>isNewN(n)?hKey(suffixOf(n)):n>=52?HD:HC;
const recentMenu=active=>D.recent.map(z=>`<a class="titem ${active===z?'sel':''}" href="#moc-${z}" ${active===z?'aria-current="page"':''}>${z} · ${ehMeta[z].short}</a>`).join('');
function ehShelf(){
 return `<nav class="eh-band" aria-label="Chọn điểm bắt đầu">${D.recent.map(z=>`<a href="#moc-${z}"><span>${z}</span><b>${ehMeta[z].short}</b><small>${ehMeta[z].go} ${next}</small></a>`).join('')}</nav>`
}
function introCard(z,i){
 const q=ehMeta[z],mode=q&&i;
 if(z==='E'){
  const ds=[['Mơ',2],['Mơ',4],['Lan',6],['Cúc',9],['Cúc',9],['Cúc',9]];
  return {title:'Sáu tờ phiếu, mấy cây?',btn:['Theo lượt','Theo tên','Xem mã'],rows:mode===1?[['Mơ',3,0],['Lan',6,1],['Cúc',9,2]]:ds.map(([a,b],j)=>[mode===2?['M1','M1','L1','C1','C1','C2'][j]:a,b,mode===2?[0,0,1,2,2,3][j]:[0,0,1,2,2,2][j]]),desc:['Số nụ trên mỗi phiếu','Số nụ trung bình theo tên','Số nụ · một cách gắn mã giả định'][i],text:['Bạn đếm được sáu lượt và ba tên. Muốn biết số cây, cần thêm chi tiết nào trên phiếu?','Cúc có ba lần ghé, lần nào cũng ghi 9 nụ. Một cột cho mỗi tên vẫn chưa cho biết có bao nhiêu cây.','Nếu mỗi cây có mã riêng, bộ phiếu này ghi bốn cây. Hai cây cùng tên Cúc. Thử quay lại bảng khi chưa biết mã.'][i]}
 }
 if(z==='F'){
  const nums=[[2,4,6],[2,4,9]],s=[1,+!!i,+(i===2)];
  return {title:'Tại sao vẫn thấy 12?',btn:['Sửa trang','Gửi dãy','Tính lại'],grid:[['Trên trang',...nums[s[0]]],['Trong phiên',...nums[s[1]]],['Đã in','Tổng','→',i===2?15:12]],mark:[[0,3],[1,3],[2,3]][i],text:['Bạn vừa sửa 6 thành 9. Phép cộng nào thực sự được dùng khi màn hình hiện 12?','Phiên đã nhận 2, 4, 9. Dòng tổng vẫn giữ kết quả lần trước. Dự đoán trước khi yêu cầu máy tính lại.','Bây giờ 2 + 4 + 9 bằng 15. Nếu chỉ tính lại mà chưa gửi dãy thì sao?'][i]}
 }
 if(z==='G'){
  const v=['An','An','Bình','An','Chi','Bình'],a=i===2?[...v].sort():v;
  return {title:'Quầy phải đổi người mấy lần?',btn:['Lúc đến','Theo đợt','Xếp tên'],rows:a.map((x,k)=>[x, i===0?k+1:+(x!==a[k-1]),i===0?0:i===2?['An','Bình','Chi'].indexOf(x):[0,0,1,2,3,4][k]]),desc:i?'1 mở một đợt, 0 nối tiếp đợt cũ':'Số thứ tự trên phiếu',text:['Hãy đếm số lần đổi người sau khi đã nhận phiếu thứ nhất.','Năm đợt liên tiếp gồm một đợt đầu và bốn lần đổi. Nếu đặt các phiếu cùng tên gần nhau thì sao?','Sau khi xếp theo tên chỉ còn ba đợt. Không thể dựa vào thứ tự mới để kể có mấy lần đổi ở quầy.'][i]}
 }
 return {title:'Hôm nay vẫn đủ bốn bài?',btn:['Hai lần ghi','Theo mã','Cả phiên bản'],grid:[['Thứ hai','A1','B1','C1','D1'],['Thứ sáu','A1','B2','D1','E1']],same:['A1','D1'],text:['Một chữ là tên bài, số theo sau là phiên bản. Hãy chỉ vào hai bài bạn có thể mở lại đúng bản.','A, B, D vẫn có mặt. B đã đổi số. Nếu chỉ đánh dấu theo chữ, mình vừa bỏ qua việc sửa bài đó.','A1 và D1 còn đúng phiên bản. Ghi chú của B1 phải được xem lại. Bốn bài hôm nay chỉ giữ hai cặp mã và bản.'][i]}
}
function ehIntro(z,i){
 const a=introCard(z,i);
 let sample='';
 if(a.rows){
  const mx=Math.max(...a.rows.map(x=>x[1]));
  sample=`<div class="eh-bars" aria-label="${a.desc}" role="list">${a.rows.map(([name,v,c])=>`<div role="listitem" style="--p:${v/mx};--accent:var(--${['mint','gold','sky','red','mint'][c]})"><b>${v}</b><i aria-hidden="true"></i><span>${name}</span></div>`).join('')}</div><small class="eh-caption">${a.desc}</small>`
 }else sample=`<table class="eh-mat"><tbody>${a.grid.map((row,r)=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map((t,c)=>{let same=z==='H'&&i>0&&(i===1?'ABD'.includes(t[0]):a.same.includes(t)),hit=a.mark?.[0]===r&&a.mark?.[1]===c+1;return `<td><b class="${same?'same':hit?'hit':''}">${same?'✓ ':''}${t}</b></td>`}).join('')}</tr>`).join('')}</tbody></table>`;
 return `<div class="eh-switch" data-intro="${z}"><div class="demohead">${a.title}<a href="${post(cKey(ehMeta[z].hot))}">${cKey(ehMeta[z].hot)} ${arrow}</a></div>${sample}
 <div class="eh-tog" role="group" aria-label="Cách nhìn dữ kiện">${a.btn.map((v,k)=>`<button type="button" data-eh-try="${k}" aria-pressed="${i===k}">${v}</button>`).join('')}</div>
 <div class="hint" aria-live="polite">${a.text}</div></div>`
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-eh-try]');if(!b)return;
 let t=b.closest('[data-intro]'),i=Number(b.dataset.ehTry),host=t.parentElement;
 if(b.getAttribute('aria-pressed')==='true')return;
 host.innerHTML=ehIntro(t.dataset.intro,i);
 host.querySelector('[data-eh-try="'+i+'"]').focus({preventScroll:true})
})
function navEH(z,items=''){
 return `<nav class="catalog" aria-label="Trong mốc ${z}"><div class="sectitle">Học theo mốc</div>${recentMenu(z)}
  <div class="cut"></div>${items}<a class="titem" href="#doc-hinh-${z}">Đọc hình ${z} <small>${efCount(setEH(z)[0].n)}/${setEH(z).length}</small></a>
  <a class="titem" href="#tinh-lai-${z}">Tính lại bằng mã</a><a class="titem" href="#tong-hop-${z}">Bài tổng hợp ${z}</a>
  <div class="cut"></div><a class="titem" href="#hoc-sau">62 chương học sâu</a><a class="titem" href="#handbook">Mục lục Handbook</a>
  <a class="titem" href="#lo-trinh-${z}">Xem lộ trình</a></nav>`
}
function introLab(z){
 const g=D['guided'+z];
 return `<div class="fact"><h3>Một lần tự kiểm</h3>
 <p>Đọc dữ kiện, thử viết một câu của bạn. Mở gợi ý khi cần. Bản viết đầu tiên được giữ lại khi đối chiếu.</p>
 <a href="#doc-hinh-${z}" class="alink">Đọc hình ${z} ${next}</a><p>${total(setEH(z),'pics')} vùng trích · ${g.steps} bước soi trên ${g.photos} hình.</p>
 <small>${D.on?'Mỗi bài đã có bảng đọc bằng chữ. Nếu có gói Anh-Handbook-'+z+'.bsa, chọn Mở ảnh riêng để đọc thêm ảnh của sách.':'Hình nằm trong bài. Dùng “Soi hình” ở ảnh có điểm đọc, hoặc ghim một hình để giữ nó khi cuộn.'}</small></div>`
}
function ehGuide(txt){
 return e(txt).replace(/BS-\d{3}|Chương 5|sách Scripting/g,t=>{
  const k=t==='Chương 5'?'BS-005':t==='sách Scripting'?'SC-01':t;
  return `<a href="${post(k)}" title="${e(rows.find(m=>m.key===k).name)}">${t}</a>`
 })
}
function chapterEH(z){
 const a=stagePlan(z),b=ehMeta[z],v=setEH(z),guide=D['cross'+z];
 const over=n=>({4:5,18:19,23:24})[n];
 const plus=n=>over(n)?`<p class="d-bridge">Đọc nối &nbsp; <a href="${post(cKey(over(n)))}">${cKey(over(n))} · ${e(by[cKey(over(n))].name)} ${arrow}</a></p>`:'';
 return `<div class="bsgrid eh-space">
 ${navEH(z,a.chunks.map(([id,t])=>`<a class="titem" href="#moc-${z}-${id}">${id} <small>${t}</small></a>`).join(''))}
 <div class="centerb">${home}<div class="kicker">Handbook &nbsp; / &nbsp; Mốc ${z} &nbsp; · &nbsp; ${v.length} chương</div>
 <h1>${b.title}</h1><p class="subtitle">${b.open}</p>
 <div class="barbtn"><a class="start" href="${v[0].href}">Đọc từ ${v[0].key} ${next}</a>
 <a class="soft" href="#doc-hinh-${z}">Tự đọc hình</a><a class="alink" href="#tong-hop-${z}">Thử sức cuối mốc ${arrow}</a></div>
 <div class="demo eh-demo" id="miniEH">${ehIntro(z,0)}</div>
 <p class="blurb">${total(v,'unit')} mục học · ${total(v,'quiz')} câu tự kiểm · ${total(v,'art')} hình tương tác · ${v.length+2} sổ Colab</p>
 ${a.chunks.map(([id,t,arr],i)=>`<section class="cg" id="lot-${id}"><h2 class="und"><span>${id}</span> ${e(b.steps[i])}</h2>
 ${arr.map(n=>entry(by[cKey(n)])+plus(n)).join('')}</section>`).join('')}
 <div class="eh-target"><div class="kicker">Bài tổng hợp ${z}</div><h2>${b.call}</h2><p>${e(a.passage)}</p>
 <a href="#tong-hop-${z}" class="start">Tự làm rồi đối chiếu ${next}</a></div>
 </div><div class="asideb">${continueBox()}
 <div class="fact"><h3>Trước khi đọc</h3><p>${ehGuide(({E:'Chỉ cần biết cộng và chia. Chương 5 nối câu chuyện ở đây với tế bào.',F:'Nếu chưa quen so hai phép thử, đọc BS-007 và BS-008. BS-019 giúp bạn nhận ra cửa sổ dòng lệnh.',G:'Nên biết một lệnh được gửi đến đâu, như ở BS-010 đến BS-017. Dùng BS-019 và sách Scripting khi cần tra lại.',H:'BS-019 giúp bạn đọc bảng. BS-024 giúp bạn nhận diện đơn vị quan sát và mẫu số.'})[z])}</p>
 <a href="${post(cKey(b.again[0]))}" class="alink">${e(b.again[1])} ${arrow}</a></div>${introLab(z)}
 <details class="fact verify-list"><summary>Nối với chương 24</summary>
 ${guide.map(([tag,u,title])=>`<a href="${post(tag)}#m${u}" class="srcrow"><small>${tag} · mục ${u}</small><br>${e(title)}</a>`).join('')}</details>
 <a class="step" href="#tinh-lai-${z}">${4*v.length} phép tính có mã ${next}</a>
 <a class="step" href="#colab-${v[0].key}">Các sổ Colab của mốc ${z} ${next}</a>
 </div></div>`
}
function calcEH(z) {
 const a=D['math'+z],v=setEH(z),lab=labs.find(t=>t.k==='BS-'+z+'-Tinh');
 return `<div class="bsgrid"><nav class="catalog" aria-label="Chọn chương"><div class="sectitle">Phép tính mốc ${z}</div>
 ${v.map(r=>`<a class="titem" href="#tinh-lai-${z}-${r.n}">${r.key} <small>${a[r.n].length} phép</small></a>`).join('')}</nav>
 <div class="centerb"><a class="return" href="#moc-${z}">${back} Mốc ${z}</a><h1>Tính lại ${lab.count} chi tiết</h1>
 <p class="subtitle">Chọn một phép tính. Trong bài, mở từng bước sau khi tự đoán. Trong sổ, tìm theo mã BS và số mục. Mỗi ô đều có thể chạy riêng.</p>
 <div class="barbtn">${ext(lab.url,'Mở sổ Colab','start')}<a class="alink" href="${e(lab.file)}" download>Tải sổ ↓</a></div>
 ${v.map(r=>`<section class="cg" id="pse-${r.n}"><h2 class="und"><span>${r.key}</span> ${e(r.name)}</h2>
 ${a[r.n].map(([u,title,ref,cell])=>`<div class="cresult"><a href="${r.href}#tinh-${u}"><small>${r.key}.${u}</small> <b>${e(title)} ${arrow}</b></a><p>${e(ref)}</p><a class="alink" href="${e(lab.url)}#scrollTo=${e(cell)}" target="_blank" rel="noopener noreferrer">Đến ô Colab ${arrow}</a></div>`).join('')}</section>`).join('')}</div>
 <div class="asideb"><div class="fact"><h3>Thử lại</h3>
 <p>Lưu bản sao trước khi sửa. Đoán kết quả rồi bật <code>thu_lai</code>. Bật <code>xem_giai_thich</code> để đối chiếu từng bước.</p>
 <small>Nếu Colab mở đầu sổ, tìm mã bài trong mục lục. Mỗi thay đổi chỉ có tác dụng sau khi chạy lại ô.</small></div>${introLab(z)}</div></div>`
}
function routeEH(s){
 let m=s.match(/^(moc|doc-hinh|tinh-lai|tong-hop)-([E-H])(?:-([E-H]?\d{1,3}))?$/);
 if(!m)return null;
 const [,kind,z,suffix]=m,unit=setEH(z).some(r=>r.n===Number(suffix))?Number(suffix):null;
 if(kind==='moc')return {html:chapterEH(z),jump:suffix?'lot-'+suffix:null};
 if(kind==='doc-hinh')return {html:efShow(unit,false,z)};
 if(kind==='tinh-lai')return {html:calcEH(z),jump:unit?'pse-'+unit:null};
 return {html:capEH(z),jump:suffix?'eh-r'+suffix:null,cap:true,letter:z}
}

// Bài kết thúc mỗi mốc. Phiếu tự viết, lần đoán và điểm trắc nghiệm luôn tách riêng.
const casesEH={
E:{
 title:'Tám lượt ghé cổng',ask:'Câu lạc bộ định đăng tin “Hơn hai phần ba số người đã hoàn thành nhiệm vụ”. Bạn là người duyệt câu ấy. Mỗi người có thể quay lại. Chỉ cần xong một lần là được tính.',
 info:'Một người trực đã ghi tám lượt. Ô tên của lượt cuối bị nhòe. Số 1 là xong, 0 là chưa xong.',
 head:['Lượt','1','2','3','4','5','6','7','8'],data:[['Tên','M','M','N','P','Q','R','R','?'],['Xong','1','1','0','0','1','1','1','1']],
 first:'Đếm theo lượt, rồi bỏ riêng tờ mờ tên và đếm theo người. Hai cách có cho phép đăng cùng một câu không?',
 tip:'Lần lượt viết M, N, P, Q, R. Mỗi người chỉ nhận nhiều nhất một dấu.',
 answer:'Sáu trong tám lượt, tức 75%, đã hoàn thành. Trong năm người đọc được tên, chỉ M, Q, R hoàn thành. Tỷ lệ 3/5 là 60%. Cả hai con số đều có nghĩa nhưng chưa giải được tờ cuối.',
 change:'Thay tên trên tờ số 8',options:['M','N','P','Q','R','S'],option:1,detail:'S là người mới. Thử cả trường hợp chỉ cần “ít nhất” hai phần ba.',toggle:'Nhận cả trường hợp bằng hai phần ba',
 calculate:(j,eq)=>{
  const ch='MNPQRS'[j],ok=new Set(['M','Q','R',ch]),all=new Set(['M','N','P','Q','R',ch]);
  return [ok.size+' / '+all.size+' người', (eq?ok.size*3>=all.size*2:ok.size*3>all.size*2)?'Đạt':'Chưa đạt',ch==='S'?'S làm tăng cả số xong lẫn số người. Bốn trên sáu bằng đúng hai phần ba.':ch==='N'||ch==='P'?'Thêm một người xong trong nhóm năm người đã biết.':'Đây là người đã hoàn thành. Thêm lượt nhưng số người không đổi.']
 },
 cols:['Phiếu','Tên','Lần xong'],rows:[[1,'M',1],[2,'M',1],[3,'N',0],[4,'P',0],[5,'Q',1],[6,'R',1],[7,'R',1],[8,'R',1]],
 target:[7,1],other:[1,1],value:'N',beside:'Q',
 question:'Lần này cả tám phiếu đều rõ tên. Có mấy người khác nhau đã xong ít nhất một lần? Chọn ô tên trên phiếu số 8 làm bằng chứng cho cách bạn tính lượt cuối.',
 derive:r=>new Set(r.filter(x=>x[2]).map(x=>x[1])).size,explain:'Lượt 8 mà là R thì người này đã có một dấu. Nếu là N thì N nhận dấu đầu tiên. Đổi lượt 2 sang Q không làm mất M vì vẫn còn lượt 1.',
 last:'Nếu được hỏi lại người trực đúng một câu có hoặc không để duyệt tin ban đầu, bạn hỏi gì? Vì sao chỉ câu ấy là đủ?',
 final:'Hỏi “Tờ số 8 thuộc N hoặc P phải không?”. Nếu đúng, bốn trong năm người đã hoàn thành. Nếu sai, chỉ có 3/5 hoặc 4/6. Cả hai đều không vượt hai phần ba. Nếu đổi điều kiện thành ít nhất, câu hỏi này không còn đủ.',
 next:[1,3,6,8],rubric:'Ghi được hai đơn vị, hai mẫu số, trường hợp bằng ngưỡng và câu hỏi quyết định.'
},
F:{
 title:'Hai màn hình đều hiện 5',ask:'Hai bàn vừa in cùng một số trung bình. Một bạn đã chuyển sang tệp chuẩn nhưng chưa chắc phiên làm việc đọc lại. Bạn cần quyết định có thể ký xác nhận hay chưa.',
 info:'Chữ X và Y là tên hai bàn. Ở mỗi tập, số bên dưới là số ảnh đã đọc. Bản X đã được duyệt làm chuẩn.',
 head:['Bảng','A','B','C','Trung bình'],data:[['X · chuẩn',3,4,8,5],['Y · nháp',4,4,7,5]],
 first:'Nếu chỉ được xin lại một con số của Y kèm tên tập, bạn xin số nào để phân biệt hai bảng? Vì sao số 5 không giúp chọn?',
 tip:'Lấy Y trừ X ở từng tập. Kiểm tra xem các hiệu có thể bù nhau khi cộng không.',
 answer:'Chọn A hoặc C. Ba hiệu lần lượt là +1, 0, −1. Mỗi tổng cùng bằng 15. B và trung bình đều không phân biệt được hai bảng. Chọn A là cách phát hiện hai bản đang xét, chưa chứng minh mọi dữ kiện khác cùng khớp.',
 change:'Đưa bàn Y về đúng bản',options:['Chưa đổi','Chọn tệp','Đọc lại','Tính lại'],option:1,detail:'Mỗi bước bên phải bao gồm các bước trước. Lần này hãy xem riêng số ảnh ở một tập.',toggle:'Thử bằng tập B thay cho A',
 calculate:(j,eq)=>{
  let a=eq?4:3,b=4;
  return [[j>=1?a:b,j>=2?a:b,j>=3?a:b].join(' → '),eq?'B luôn bằng 4':['Bản nháp','Đã đổi nơi đọc','Đã nạp lại','Đã in lại'][j], 'Theo thứ tự tệp được chọn, dữ liệu trong phiên và dòng vừa in. '+(eq?'B không phân biệt được các trạng thái.':'Giữ số A ở 3 tại cả ba nơi rồi kiểm thêm C và mã bản.')]
 },
 cols:['Mã','X · chuẩn','Y · đang thử'],rows:[['A',3,4],['B',4,4],['C',8,7]],
 target:[0,2],other:[2,2],value:3,beside:8,
 question:'Tính Y trừ X ở riêng tập A. Chọn đúng ô đã dùng làm số của Y. Đừng dựa vào vị trí trên cùng.',
 derive:r=>{let x=r.find(row=>row[0]==='A');return x[2]-x[1]},explain:'Cặp cùng mã A là (3, 4) hoặc (3, 3). Thay C có thể đổi trung bình của Y, nhưng không làm đổi chênh lệch tại A.',
 last:'Giả sử Y chọn đúng tệp nhưng mới chỉ chạy lại phép tính trung bình. Viết ba việc cần làm để một người vừa mở sổ trắng có thể kiểm chứng kết quả.',
 final:'Kiểm tệp được chọn cùng bản của nó. Nạp lại dữ liệu từ đầu, đối từng tên và giá trị với bản chuẩn. Tính lại kết quả trong phiên mới và ghi cả nguồn lẫn đầu ra. Thử riêng A và C, sau đó so cả bảng. Một số 5 trên màn hình không tự ghi lại ba thao tác này.',
 next:[10,12,15,17],rubric:'Phân biệt tệp, bộ nhớ và kết quả đang thấy. Có một phép thử lộ sai và bước xác minh từ đầu.'
},
G:{
 title:'Bài của B đi đâu?',ask:'Lớp có năm mã A đến E, mỗi mã phải có đúng một dòng. Người nhận đếm đủ năm dòng và cộng lại đúng 29 điểm đã biết. B vẫn không tìm thấy tên mình.',
 info:'Mỗi cột là một phiếu theo thứ tự nhận. Dấu hỏi là chưa chấm. Gõ lại từ ảnh đã khiến một ô tên ở bản nhận bị thay.',
 head:['Phiếu','01','02','03','04','05'],data:[['Tên gốc','A','B','C','D','E'],['Tên nhận','A','D','C','D','E'],['Điểm',8,6,'?',6,9]],
 first:'Ghi một phép thử phát hiện sai ngay cả khi hai phiếu mang cùng điểm. Vì sao chỉ bỏ một dòng D lại làm mất thêm thông tin?',
 tip:'Ghi danh sách đủ năm tên trước khi đếm số lượt. Đừng để tên vắng biến mất khỏi bảng kiểm.',
 answer:'Theo thứ tự A đến E, số lần là 1, 0, 1, 2, 1. D thừa một và B thiếu một. Bỏ đi một dòng D làm mất một điểm 6 nhưng vẫn không trả được tên B. Cần đối lại phiếu 02 với nguồn.',
 change:'Sau khi trả lại đúng tên cho B',options:['Từ 6','Từ 7','Từ 8','Từ 9'],option:1,detail:'C vẫn đang chờ chấm. Hãy tính riêng tỷ lệ trên bài đã chấm và khoảng có thể có trên năm bài.',toggle:'Dùng trên ngưỡng thay cho từ ngưỡng',
 calculate:(j,ex)=>{
  let n=[8,6,6,9].filter(x=>ex?x>j+6:x>=j+6).length;
  return [n+' / 4 bài đã chấm',(n*20)+'–'+((n+1)*20)+'% cả lớp','C có thể trượt hoặc đạt. '+(j===0?'Hai bài đúng 6 sẽ đổi nhóm nếu đổi dấu.':'Số bài đã chấm vẫn là bốn.')]
 },
 cols:['Phiếu','Tên','Điểm'],rows:[['01','A',8],['02','D',6],['03','C','?'],['04','D',6],['05','E',9]],
 target:[1,1],other:[4,2],value:'B',beside:8,
 question:'Bảng hiện ghi mấy lượt mang tên D? Kiểm phiếu 02 với nguồn. Chọn ô tên của phiếu đó để giải thích nó có làm D bị lặp hay không.',
 derive:r=>r.filter(x=>x[1]==='D').length,explain:'Phiếu 04 vẫn có D. Phiếu 02 làm D xuất hiện thêm một lần nếu chữ trên phiếu đó là D. Số điểm của E có thể đổi tổng, nhưng không đổi số lượt mang tên D.',
 last:'Bản tin định ghi “Từ 7 điểm có một nửa lớp đạt”. Chỉ dùng năm phiếu đã trả đúng tên, sửa lời này sao cho kiểm được. Chỉ ra một rủi ro nếu đếm số dòng trên bản chữ.',
 final:'Viết “Hai trong bốn bài đã chấm đạt từ 7, còn một bài chưa chấm. Trên cả năm bài, kết quả cuối có thể là 40% hoặc 60%”. Tiêu đề không phải một bài. Một dấu xuống dòng cuối cũng có thể bị tính thành hàng rỗng nếu chỉ tách theo một ký tự. Kiểm danh sách mã sau khi đọc.',
 next:[18,20,21,23],rubric:'Giữ được từng mã, phân biệt ô trống với số 0 và nêu rõ tập bài làm mẫu.'
},
H:{
 title:'Năm bài, năm mươi trang',ask:'Mai muốn dùng lại mục lục của tập đọc thứ hai vào thứ sáu. Bạn cần kiểm tên, lần in và số trang trước khi quyết định ghi chú nào còn dùng được.',
 info:'Mỗi mục ghi chữ cái chỉ bài, số chỉ lần in, rồi số trang. Hai mảnh của thứ sáu thuộc cùng lần chốt. Cùng mã và cùng lần in chỉ được tính một lần khi mọi chi tiết khớp.',
 head:['Bản ghi','Các bài kèm số trang'],data:[['Thứ hai','A1 · 10, B1 · 14, C2 · 8, D1 · 11, E1 · 7'],['Thứ sáu, mảnh 1','E1 · 7, A1 · 10, B2 · 12'],['Thứ sáu, mảnh 2','E1 · 7, D1 · 11, F1 · 10']],
 first:'Vì sao 57 và 50 đều có thể xuất hiện? Ghi rõ những gì đã thay đổi dù tổng số trang sau cùng vẫn bằng hôm thứ hai.',
 tip:'Khoanh cặp E1. Tách thay đổi ngay trong bài B với sự ra đi và đến của hai bài khác.',
 answer:'Có 57 trang khi cộng theo sáu dòng. Trừ một lượt E1 lặp, còn 50 trang cho năm bài. B giảm 2 và đổi phiên bản. C vắng làm giảm 8. F mới thêm 10. Ba thay đổi bù nhau. A, D, E giữ nguyên các nhãn và số trang đang xét.',
 change:'Số trang F trong một lần chốt giả định',options:['8','9','10','11','12'],option:2,detail:'Có thể giả sử E1 trên mảnh 2 ghi nhầm thành 8 trang. Khi đó bạn còn đủ căn cứ để chốt tổng không?',toggle:'Mảnh 2 ghi E1 có 8 trang',
 calculate:(j,bad)=>bad?['E1 có hai số trang','Khoan gộp','Cùng khóa đang gắn với 7 và 8. Cần xem lại lần chốt và bản nguồn trước khi chọn một dòng.']:[(48+j)+' trang',j===2?'Tổng giữ nguyên':(j>2?'+':'')+(j-2)+' trang','B giảm hai, C vắng tám và F thêm '+(8+j)+'. Dù tổng bằng trước, chỉ A, D, E giữ đủ ba chi tiết.'],
 cols:['Mã bản thứ sáu','Trang thứ hai theo tên','Trang thứ sáu'],rows:[['E1',7,7],['B2',14,12],['A1',10,10],['D1',11,11],['F1','—',10]],
 target:[1,2],other:[4,2],value:14,beside:9,
 question:'Riêng bài B, lấy số trang thứ sáu trừ thứ hai. Chọn ô số trang ở bản thứ sáu mà bạn đã dùng. Dấu “—” nghĩa là hôm trước chưa thấy.',
 derive:r=>{let x=r.find(u=>u[0]==='B2');return x[2]-x[1]},explain:'B2 có 12 hoặc 14 trang tùy bảng. B1 có 14. F thay đổi tổng chứ không thể đổi hiệu của B. Khi bằng trang, B vẫn khác phiên bản.',
 last:'Bạn có thể kết luận ngay ba bài giữ mã, bản và số trang đã giống hệt từng chữ và được phép phát lại không? Hãy ghi một biên bản ngắn gửi người duyệt tập đọc.',
 final:'Ghi rõ hai mốc, phạm vi năm bài, cách xử lý E1 và các dòng cần so lại B, C, F. A, D, E chỉ mới khớp ba trường. Cần kiểm nội dung cụ thể trước khi dùng lại ghi chú. Quyền xem bản cá nhân cũng chưa xác nhận quyền sao chép hay phân phối. Ghi riêng nơi cần kiểm điều kiện sử dụng.',
 next:[26,30,32,36],rubric:'Tách dòng với bài, biết dừng khi hai dòng cùng khóa mâu thuẫn và giới hạn kết luận đúng theo bằng chứng.'
}
};
const ehKey=z=>hKey(z)+'tong-hop',
ehAttempts=['Bảng đầu','Bảng II','Bảng III','Bảng IV'];
function ehRows(t,j){
 let rows=t.rows.map((r,k)=>[k,[...r]]);
 if(j===1)rows[t.target[0]][1][t.target[1]]=t.value;
 if(j===2)rows[t.other[0]][1][t.other[1]]=t.beside;
 if(j===3)rows.reverse();
 return rows
}
const decodeScore=(t,j)=>{
 const rows=ehRows(t,j),correct=rows.findIndex(a=>a[0]===t.target[0]);
 return {answer:t.derive(rows.map(a=>a[1])),cell:correct+'-'+t.target[1]}
};
function ehTables(z,rec){
 const t=casesEH[z],j=rec.step||0,r=rec.attempts?.[j]||{},choice=r.cell||'',b=ehRows(t,j);
 const score=(flag,good,bad)=>flag?'✓ '+good:'↺ '+bad;
 const first=(rec.initial||[]).map(a=>a?.right&&a?.located);
 const hx=rec.last?.[j],past=rec.initial?.[j],row=choice?choice.split('-').map(Number):[];
 const all=[0,1,2,3].every(k=>!!rec.initial?.[k]);
 const buttons=b.map(([k,c],i)=>`<tr>${c.map((v,h)=>`<td><button type="button" data-evidence="${i}-${h}" aria-pressed="${choice===i+'-'+h}" aria-label="Hàng ${i+1}, ${e(t.cols[h])}, ${e(v)}">${e(v)}</button></td>`).join('')}</tr>`).join('');
 return `<div class="eh-run" role="group" aria-label="Các bảng thử">${ehAttempts.map((name,k)=>`<button type="button" data-proof="${k}" aria-pressed="${k===j}">${name} ${rec.last?.[k]?rec.last[k].right&&rec.last[k].located?'✓':'↺':''}</button>`).join('')}</div>
 <div class="eh-evgrid"><table><caption>${ehAttempts[j]} · Chọn một ô</caption><thead><tr>${t.cols.map(c=>`<th scope="col">${e(c)}</th>`).join('')}</tr></thead>
 <tbody>${buttons}</tbody></table>
 <div><label for="eh-number">Kết quả của bạn</label>
 <input type="text" id="eh-number" inputmode="text" placeholder="Nhập số, có thể âm" value="${e(r.value||'')}" maxlength="32">
 <small id="eh-choice" aria-live="polite">${choice?'Đã chọn hàng '+(row[0]+1)+' · '+e(t.cols[row[1]])+' · '+e(b[row[0]][1][row[1]]):'Chưa chọn ô bằng chứng'}</small>
 <button class="start" type="button" id="eh-check">Kiểm cả hai ${next}</button>
 <div id="eh-status" role="status" aria-live="polite">${hx?`<b>${score(hx.right,'Đúng kết quả','Tính lại kết quả')}</b><br>${score(hx.located,'Đúng nơi cần đọc','So lại hàng và tên cột')}<p>${hx.located&&hx.right?'Hãy giải thích thay đổi bằng lời rồi thử một bảng khác.':hx.right?'Một số đúng có thể xuất hiện ở ô khác. Đọc lại tên cột và mã của hàng.':hx.located?'Đã tìm đúng chỗ. Hãy tính lại theo đúng đơn vị và chiều so.':'Giữ lại mã cần tìm. Thử che các cột chưa cần dùng.'}</p>`:''}</div>
 ${past?`<small>Lần đầu · ${past.right?'đúng số':'sai số'} · ${past.located?'đúng ô':'sai ô'}</small>`:''}
 <button type="button" class="alink" data-proof="${(j+1)%4}">Chuyển sang ${ehAttempts[(j+1)%4].replace('Bảng','bảng')} ${arrow}</button>
 </div></div>
 <div class="eh-summary" aria-live="polite">${all?`<h4>Đối chiếu bốn lần đầu</h4>
 <p>Đúng số ${rec.initial.filter(k=>k.right).length}/4 · Đúng ô ${rec.initial.filter(k=>k.located).length}/4 · Đúng cả hai ${first.filter(Boolean).length}/4.</p>
 <p>So với bảng đầu, có ${[1,2,3].filter(k=>first[0]&&first[k]).length}/3 cặp đúng cả kết quả và vị trí ở hai lần. Giữ cùng câu trả lời mà cả hai lần đều sai sẽ không tính.</p>
 <details><summary>Mở lời giải bốn bảng</summary>
 <p>${e(t.explain)}</p>${ehAttempts.map((n,k)=>{let r=decodeScore(t,k),[i,h]=r.cell.split('-').map(Number);return `<p><b>${n}</b> · ${['Mốc so','Sửa ô đích','Sửa một ô khác','Đảo thứ tự bảng đầu'][k]} · Kết quả ${r.answer} · Hàng ${i+1}, cột ${e(t.cols[h])}</p>`}).join('')}</details>`:`<small>Đã thử ${(rec.initial||[]).filter(Boolean).length}/4 bảng. Sau mỗi lần kiểm, bạn có thể sửa. Làm đủ bốn bảng để so riêng dự đoán đầu tiên.</small>`}</div>`
}
// Một bảng giữ nguyên một đại lượng nhưng làm thay đổi câu trả lời khác.
// Các ca này nằm ngoài điểm, không lẫn với câu chọn ô bằng chứng.
const ehCompare={
 E:['Một tên đổi, ba cách đếm','Giả sử phiếu 8 là của R. Đối chiếu hai danh sách theo thứ tự từ trái sang phải. Chỉ tên trên phiếu 2 được sửa. Mỗi dấu 1 vẫn là một lượt xong.',
   ['Trước','M M N P Q R R R'],['Sau','M N N P Q R R R'],['Xong','1 1 0 0 1 1 1 1'],[
    ['Nếu trả một vé cho mỗi lượt xong, sau khi sửa cần bao nhiêu vé so với trước?',0,'Có sáu dấu 1 ở cả hai danh sách. Hai lượt của M giờ thuộc về hai người, nhưng số phiếu hoàn thành vẫn là sáu.'],
    ['Nếu phát một vé cho mỗi người xong ít nhất một lần, số vé thay đổi thế nào?',1,'Ban đầu chỉ M, Q, R nhận vé. M vẫn có lượt 1, còn N nay có lượt 2. Số người được nhận tăng từ ba lên bốn.'],
    ['Nếu mỗi người phải xong ít nhất hai lần mới nhận một vé thì sao?',-1,'Ban đầu M có hai lượt và R có ba. Khi tách lượt 2, M và N mỗi người chỉ có một lượt xong. Chỉ còn R đạt, nên từ hai vé xuống một.']
   ]],
 F:['Vì sao không phát hiện được nhầm tệp?','Mỗi dòng là số ảnh ở ba tập A, B, C theo thứ tự đó. Hãy so lần chạy Y với X. Đọc một tập hai lần nghĩa là đếm ảnh của tập ấy hai lần rồi chia cho bốn lượt đọc.',
   ['X','3 · 4 · 8'],['Y','4 · 4 · 7'],['Hiệu Y trừ X','+1 · 0 · −1'],[
    ['Nếu đọc A, B, C mỗi tập một lần, trung bình của Y so với X thế nào?',0,'Một ảnh thêm ở A bù đúng một ảnh bớt ở C. Cả hai cho 15 chia 3 bằng 5. Kết quả trùng chỉ kiểm được tổng khi số lượt đọc bằng nhau.'],
    ['Nếu mỗi lần đều đọc theo thứ tự A, A, B, C, trung bình của Y so với X thế nào?',1,'X có 18 ảnh qua bốn lượt, Y có 19. Trung bình tăng từ 4,50 lên 4,75. Đọc A thêm một lần làm chênh lệch ở A có trọng số gấp đôi.'],
    ['Đổi thành A, B, C, C cho cả hai lần chạy. Trung bình của Y so với X thế nào?',-1,'Tổng của X là 23, của Y là 22. Chia cho bốn được 5,75 và 5,50. Lần này trọng số lớn hơn thuộc về C. Cả hai cách đọc lặp chỉ để phát hiện khác biệt, chưa có lý do dùng chúng làm trung bình của ba tập.']
   ]],
 G:['Xếp lại bảng có giữ được câu trả lời?','Một bạn xếp tên theo thứ tự ngược bảng chữ cái, mang cả điểm đi cùng tên. Mỗi chữ là tên, số đi kèm là điểm. Dấu ? là bài chưa chấm. Cả hai lượt D cùng được giữ để kiểm chuyện gì xảy ra khi xếp lại.',
   ['Khi nhận','A8 · D6 · C? · D6 · E9'],['Sau khi xếp','E9 · D6 · D6 · C? · A8'],['Cần so','Sau so với khi nhận'],[
    ['Nếu chỉ cộng bốn điểm đã biết, tổng sau khi xếp thay đổi thế nào?',0,'Cả hai lần đều có 8, 6, 6, 9. Đổi chỗ từng dòng vẫn cho 29. Mã B vẫn thiếu, và tổng này không xác nhận đủ người.'],
    ['Mỗi lần tên khác dòng liền trước thì xuống một dòng ghi chú. Số lần xuống dòng sau khi xếp thay đổi thế nào?',-1,'Lúc nhận có bốn lần đổi tên. Sau khi xếp, cặp D, D không tạo lần đổi tên, còn ba lần. Dòng đầu không có dòng trước để so.'],
    ['Nếu chỉ kiểm hai dòng đầu, tổng hai điểm sau khi xếp so với trước thế nào?',1,'Khi nhận, A và D cho 8 + 6 = 14. Sau khi xếp, E và D cho 9 + 6 = 15. Muốn kiểm hai bài đến sớm nhất, hãy dùng số phiếu ban đầu.']
   ]],
 H:['Năm mươi trang có nghĩa là cùng thời gian đọc?','Đã đối chiếu hai dòng E1 và chỉ giữ một dòng. Nghĩ đến lúc bạn cần đặt chỗ ở thư viện. Mỗi trang thường mất một phút, trang cần đọc kỹ mất hai phút. Cùng một quy tắc áp dụng cho cả hai ngày.',
   ['Thứ hai','A 10 · B 14 · C 8 · D 11 · E 7'],['Thứ sáu','A 10 · B 12 · D 11 · E 7 · F 10'],['Cần so','Thứ sáu so với thứ hai'],[
    ['Nếu đọc kỹ bài B và đọc thường phần còn lại, thời gian thứ sáu thay đổi thế nào?',-1,'Mỗi ngày có 50 trang. Thêm một phút cho mỗi trang B, thứ hai mất 64 phút, thứ sáu mất 62. Tên vẫn là B nhưng bản B2 ngắn hơn.'],
    ['Nếu đọc tất cả các trang với tốc độ thường, thời gian thứ sáu thay đổi thế nào?',0,'Hai ngày cùng cần 50 phút. Con số ấy đủ để đặt chỗ theo giả định này, còn việc dùng lại ghi chú đòi hỏi so riêng từng bản.'],
    ['Nếu mỗi ngày chỉ đọc kỹ bài cuối danh sách, thời gian thứ sáu thay đổi thế nào?',1,'Thứ hai kết thúc ở E nên cần 50 + 7 = 57 phút. Thứ sáu kết thúc ở F nên cần 50 + 10 = 60 phút. Cùng tổng trang, phần được tính gấp đôi đã khác.']
   ]]
};
const ehSigns=['Ít hơn','Bằng nhau','Nhiều hơn'];
function varyEH(z){
 const u=ehCompare[z];
 return `<details class="eh-vary"><summary>Thử thêm · ${e(u[0])}</summary>
 <p>${e(u[1])}</p><dl>${u.slice(2,5).map(([k,v])=>`<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl>
 ${u[5].map(([q],i)=>`<div role="group" aria-labelledby="eh-item-${i}" class="eh-try" data-eh-item="${i}">
  <p id="eh-item-${i}">${i+1}. ${e(q)}</p><div class="eh-run">${ehSigns.map((v,j)=>`<button type="button" data-choose-eh="${j-1}" aria-pressed="false">${v}</button>`).join('')}</div>
  <div class="eh-verdict" role="status"></div></div>`).join('')}</details>`
}
function varyPaintEH(z,wrap,rec){
 for(const box of wrap.querySelectorAll('[data-eh-item]')){
  const j=Number(box.dataset.ehItem),v=rec.vary?.[j];
  if(!v)continue;
  const [,right,why]=ehCompare[z][5][j],ok=v.now===right;
  for(const b of box.querySelectorAll('[data-choose-eh]'))b.setAttribute('aria-pressed',String(Number(b.dataset.chooseEh)===v.now));
  const answer=box.querySelector('.eh-verdict');
  answer.dataset.ok=String(ok);
  answer.textContent=(ok?'Đúng. ':'Thử đếm lại. ')+why+(v.now===v.first?'':' Dự đoán đầu tiên của bạn là “'+ehSigns[v.first+1]+'”.')
 }
}

function capEH(z){
 const t=casesEH[z],lab=labs.find(x=>x.k==='BS-'+z),words=['Lần đầu đọc','Đổi một điều','Chọn bằng chứng','Tự kết luận'];
 const s=get(ehKey(z),{})||{},ch=s.option??t.option;
 const draft=(idx,title,body)=>`<label class="eh-label" for="eh-memo-${idx}">${e(title)}</label><textarea id="eh-memo-${idx}" class="eh-text" maxlength="12000" rows="4" spellcheck="false" data-ehtxt="${idx}" placeholder="Ghi phép tính và điều kiện bạn đang dùng">${e(s['txt'+idx])}</textarea>
 <details class="eh-sol" data-ehsol="${idx}"><summary>Đối chiếu lập luận</summary><p>${e(body)}</p>
 <small class="eh-prev">${e(s['first'+idx]||'')}</small></details>`;
 return `<div class="bsgrid eh-cap" data-ehtask="${z}"><nav class="catalog" aria-label="Các bước thực hành"><div class="sectitle">Thử sức mốc ${z}</div>
 ${words.map((name,i)=>`<a class="titem" href="#tong-hop-${z}-${i+1}">0${i+1} · ${name}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#moc-${z}">${back} Mốc ${z}</a><a class="titem" href="#doc-hinh-${z}">Tự đọc hình</a><a class="titem" href="#tinh-lai-${z}">Tính lại</a><button class="soft" type="button" id="eh-save">Tải phiếu ↓</button>
 <small id="eh-saved" role="status">Bài viết ở riêng trong trình duyệt. Không cộng điểm vào lịch ôn.</small></nav>
 <article class="centerb"><a class="return" href="#moc-${z}">${back} Mốc ${z}</a><div class="kicker">Thử sức &nbsp; / &nbsp; Ca giả định · ${z}</div>
 <h1>${e(t.title)}</h1><p class="subtitle">${e(t.ask)}</p>
 <section id="eh-r1"><h2 class="und"><span>01</span> ${words[0]}</h2><p>${e(t.info)}</p>
 <div class="eh-dataset"><table><thead><tr>${t.head.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${t.data.map(row=>`<tr><th scope="row">${e(row[0])}</th>${row.slice(1).map(x=>`<td>${e(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <details><summary>Gợi ý nhỏ</summary><p>${e(t.tip)}</p></details>
 ${draft(1,t.first,t.answer)}</section>
 <section id="eh-r2"><h2 class="und"><span>02</span> ${e(t.change)}</h2>
 <p>${e(t.detail)}</p><div class="eh-run">${t.options.map((x,j)=>`<button type="button" data-option-eh="${j}" aria-pressed="${ch===j}">${e(x)}</button>`).join('')}</div>
 <label class="eh-toggle"><input type="checkbox" id="eh-alt" ${s.eq?'checked':''}> ${e(t.toggle)}</label>
 <div id="eh-watch" aria-live="polite"></div></section>
 <section id="eh-r3"><h2 class="und"><span>03</span> ${words[2]}</h2>
 <p>${e(t.question)}</p><div id="eh-evidence">${ehTables(z,s)}</div></section>
 <section id="eh-r4"><h2 class="und"><span>04</span> ${words[3]}</h2>${draft(4,t.last,t.final)}
 <p class="eh-standard"><b>Tự soát</b> · ${e(t.rubric)}</p>${varyEH(z)}</section>
 <section><h2 class="und">Làm lại trong Colab</h2><p>${e(lab.name)} · ${lab.count} ô mã. Mở bản sao, ghi dự đoán, chạy từng ô từ trên xuống rồi thử sửa dữ kiện.</p>
 <div class="barbtn">${ext(lab.url,'Mở Colab','start')} <a class="alink" href="${e(lab.file)}" download>Tải sổ ↓</a></div>
 ${labView(D['cap'+z],e)}
 <div class="barbtn"><a href="#moc-${z}" class="soft">Về mốc ${z}</a>
 <a href="${z==='H'?'#on':'#moc-'+D.recent[D.recent.indexOf(z)+1]}" class="alink">${z==='H'?'Ôn lại trong tủ':'Tới mốc tiếp theo'} ${next}</a></div></section></article>
 <div class="asideb">${recommendations(t.next.map(c=>[cKey(c)]))}
 <div class="fact"><h3>Đọc bảng thế nào?</h3><p>Ghi riêng số tính được và bằng chứng. Sau đó thử thay dữ kiện. Nếu chỉ đảo vị trí dòng, hãy theo mã đến vị trí mới.</p></div></div></div>`
}
function attachEH(z){
 const t=casesEH[z],wrap=$('[data-ehtask]'),rec=get(ehKey(z),{})||{};
 rec.option??=t.option;rec.initial??=[];rec.step??=0;rec.last??=[];rec.attempts??=[];
 const status=()=>$('#eh-saved').textContent=put(ehKey(z),rec)?'Đã lưu trên trình duyệt này.':'Không lưu được. Hãy tải phiếu trước khi rời trang.';
 const record=()=>rec.attempts[rec.step]??={};
 const paint=()=>{
  const [n,k,txt]=t.calculate(rec.option,!!rec.eq);
  $$('[data-option-eh]').forEach(b=>b.setAttribute('aria-pressed',String(rec.option===Number(b.dataset.optionEh))));
  $('#eh-watch').innerHTML=`<strong>${e(n)}</strong><span>${e(k)}</span><p>${e(txt)}</p>`
 };
 paint();varyPaintEH(z,wrap,rec);
 const proof=(where,reset=false)=>{
  if(reset)rec.last[rec.step]=null;
  $('#eh-evidence').innerHTML=ehTables(z,rec);$(where)?.focus({preventScroll:true});status()
 };
 wrap.addEventListener('input',ev=>{
  const el=ev.target;
  if(el.id==='eh-alt'){rec.eq=el.checked;paint()}
  else if(el.hasAttribute('data-ehtxt'))rec['txt'+el.dataset.ehtxt]=el.value;
  else if(el.id==='eh-number'){
   record().value=el.value;rec.last[rec.step]=null;$('#eh-status').textContent='';
   const b=$('[data-proof="'+rec.step+'"]');b.textContent=ehAttempts[rec.step]
  }else return;
  status()
 });
 $$('.eh-sol').forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return;
  const k=d.dataset.ehsol;
  if(!('first'+k in rec)){rec['first'+k]=(rec['txt'+k]||'').trim()?'Trước khi mở · '+rec['txt'+k]:'Lần đầu mở khi chưa viết.';status()}
  d.querySelector('.eh-prev').textContent=rec['first'+k]
 }));
 wrap.addEventListener('keydown',ev=>{
  if(ev.target.id==='eh-number'&&ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();$('#eh-check').click()}
 });
 wrap.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.chooseEh!==undefined){
   const j=Number(b.closest('[data-eh-item]').dataset.ehItem),now=Number(d.chooseEh);
   rec.vary??=[];rec.vary[j]={first:rec.vary[j]?.first??now,now};
   varyPaintEH(z,wrap,rec);status();return
  }
  if(d.optionEh!==undefined){rec.option=Number(d.optionEh);paint();status();return}
  if(d.proof!==undefined){rec.step=Number(d.proof);proof('[data-proof="'+rec.step+'"]');return}
  if(d.evidence!==undefined){record().cell=d.evidence;proof('[data-evidence="'+d.evidence+'"]',true);return}
  if(b.id==='eh-check'){
   const a=record(),raw=(a.value||'').trim().replace('−','-').replace(',','.');
   if(!/^[+-]?\d+(?:\.\d+)?$/.test(raw)||!a.cell){
    $('#eh-status').textContent=!a.cell?'Chạm ô dữ kiện bạn muốn dùng.':'Nhập kết quả bằng số, thêm dấu trừ nếu cần.';return
   }
   const ans=decodeScore(t,rec.step),score={value:Number(raw),cell:a.cell,right:Number(raw)===ans.answer,located:a.cell===ans.cell};
   if(!rec.initial[rec.step])rec.initial[rec.step]=score;
   rec.last[rec.step]=score;proof('#eh-check');
   return
  }
  if(b.id==='eh-save'){
   const lines=['BioAtlas · Thử sức mốc '+z+' · '+t.title,'',t.ask,'',t.head.join(' / '),...t.data.map(x=>x.join(' / ')),'',t.first,rec.first1||'',rec.txt1||'Chưa viết','',t.change,t.options[rec.option],rec.eq?t.toggle:'',...t.calculate(rec.option,!!rec.eq),'',t.question];
   for(let k=0;k<4;k++){
    lines.push('',ehAttempts[k],t.cols.join(' / '),...ehRows(t,k).map(a=>a[1].join(' / ')));
    const reply=ans=>{
     if(!ans)return 'Chưa kiểm';
     let [i,h]=ans.cell.split('-').map(Number);
     return [ans.value,'Hàng '+(i+1)+' · '+t.cols[h],ans.right?'Đúng số':'Thử lại số',ans.located?'Đúng ô':'Xem lại ô'].join(' · ')
    };
    lines.push('Lần đầu · '+reply(rec.initial[k]),'Hiện tại · '+reply(rec.last[k]));
    const a=rec.attempts[k];
    if(a&&!rec.last[k])lines.push('Đang thử · '+(a.value||'')+(a.cell?' · Hàng '+(+a.cell.split('-')[0]+1)+' · '+t.cols[+a.cell.split('-')[1]]:''))
   }
   lines.push('',t.last,rec.first4||'',rec.txt4||'Chưa viết','',t.rubric);
   const ex=ehCompare[z];
   lines.push('',ex[0],ex[1],...ex.slice(2,5).map(v=>v.join(' · ')));
   ex[5].forEach(([q,expected,why],j)=>{
    const a=rec.vary?.[j];lines.push('',q,...(a?['Lần đầu · '+ehSigns[a.first+1],'Hiện tại · '+ehSigns[a.now+1],'Đối chiếu · '+ehSigns[expected+1],why]:['Chưa thử']));
   });
   const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff',lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
   link.download='BioAtlas-'+z+'-Tong-hop.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
  }
 })
}

const level=r=>newLevel(r.level)?'Học sâu '+r.level[1]:r.level==='HD'?'Học sâu D':r.level==='HC'?'Học sâu C':r.level==='A'?'Học sâu A':r.level==='B'?'Học sâu B':r.g==='H'?'Bài nền':({S:'Đọc lệnh',R:'Đọc báo cáo',C:'Phản biện',W:'Hồ sơ','23':'Theo buổi','25':'Theo buổi','26':'Chuyên đề'}[r.g]);
const range=r=>r.g==='23'?'Buổi '+(r.start-1)+'–'+(r.end-1):r.g==='25'?['Buổi 1–4','Buổi 5–8','Buổi 9–11','Buổi 12–14'][r.n-601]:['H','S','R','C'].includes(r.g)?'Tr. '+r.start+(r.start!==r.end?'–'+r.end:''):r.unit+' mục học';
const shelfTitle=b=>b.g==='C'?'Coronavirus Genome Analysis':b.g==='S'?'Scripting':b.g==='H'?'The Biostar Handbook':b.name;
function toc(active){
 const stripe=(label,arr)=>`<div class="sectitle">${label}</div>${arr.map(t=>`<a class="titem ${active===t.g?'sel':''}" href="#${t.branch}"><span>${e(t.title)}</span><span>${sRows(t.g).length}</span></a>`).join('')}`;
 return `<div class="catalog" role="navigation" aria-label="Các đầu sách">${stripe('Bốn quyển',books.slice(0,4))}${stripe('Theo trang web',books.slice(4))}<div class="cut"></div>${recentMenu()}<a class="titem" href="#moc-D">D · So hai báo cáo</a><a class="titem" href="#moc-C">C · Hình và nhãn</a><a class="titem" href="#hoc-sau">62 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a><a class="titem" href="#phien-ban">Tra 474 mục web</a><a class="titem" href="#pham-vi">Nguồn và phạm vi</a></div>`
}
function recommendations(seq,notes=true){
 return `<div class="recommend"><h3>${notes?'Đọc tiếp':'Lối vào cho người mới'}</h3>${seq.map(([k,why])=>`<a class="step" href="${post(k)}"><span>${k}</span><b>${e(why||by[k].name)}</b></a>`).join('')}</div>`
}
function continueBox(){
 const last=[[B,''],[HC,'HC'],[HD,'HD'],...D.recent.map(s=>[hKey(s),'H'+s])].map(([pref,key])=>[get(pref+'last',{}),key]).filter(([val,key])=>val&&by[val.key]&&(key?by[val.key].level===key:!/^H[C-H]$/.test(by[val.key].level))).map(([val])=>val).sort((a,b)=>(b.at||0)-(a.at||0))[0]||{},r=by[last.key];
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
 <div class="barbtn"><a class="start" href="#moc-E">Học từ đầu ${next}</a><a class="soft" href="#hoc-sau">62 chương học sâu</a><a class="alink" href="#moc-H">Đọc dữ liệu · Mốc H ${arrow}</a></div>
 ${last||`<a class="smallnote" href="#pham-vi">Bản này bao quát đến đâu? ${arrow}</a>`}</div><div class="demo eh-demo" id="miniEH">${ehIntro("E",0)}</div></section>`;
}
const cuts={H:'M5 4h11a3 3 0 0 1 3 3v13H5a2 2 0 0 1 0-4h14M5 4a2 2 0 0 0-2 2v12M8 4v12m3-8h5m-5 4h4',
S:'M4 4h16a1 1 0 0 1 1 1v14H3V5a1 1 0 0 1 1-1m3 5 3 3-3 3m6 0h4',R:'M3 19V5m0 14h18M7 15V9m5 6V4m5 11v-4',C:'M2 12h20M5 8v8m6-12v16m6-12v8',W:'M4 3h6v5H4zm10 13h6v5h-6zM7 8v10h7m2-15v7h5m-3-3 3 3-3 3'};
function shelves(){
 const card=t=>`<a class="shelf" href="#${t.branch}"><div class="emblem">${cuts[t.g]?ico(cuts[t.g]):'’'+t.g}</div><div><div class="titlerow"><h3>${e(shelfTitle(t))}</h3>${next}</div><small>${({H:'144 chương · 27 phần',S:'14 chương · 3 sổ',R:'11 chương · 3 sổ',C:'8 bài phản biện · giới hạn phạm vi',W:'4 bài · 41 mục web','23':'22 buổi · 5 bài','25':'14 buổi chính · 71 mục web','26':'6 chuyên đề · 133 mục web'})[t.g]}</small><p>${e(t.descr)}</p></div></a>`;
 return hero()+ehShelf()+`<div class="sgrid"><section><div class="tline"><h2>Bốn đầu sách</h2><a class="pghome" href="#trang-H-914">Tra trang PDF ↗</a></div>${books.slice(0,4).map(card).join('')}</section><section><div class="tline"><h2>Học theo bản web</h2><a href="#phien-ban">Đối chiếu các bản ${next}</a></div>${books.slice(4).map(card).join('')}</section></div><div class="extra"><div><b>Không biết bắt đầu từ đâu?</b> Chọn một câu hỏi gần với điều bạn đang học.</div><div class="barbtn">${[['BS-019','Đếm dòng trong một bảng'],['BS-024','Đọc p-value'],['BS-054','Hai nhóm chồng lấp'],['RN-07','Kiểm một kết quả đã biết']].map(([k,t])=>`<a href="${post(k)}" class="soft">${e(t)}</a>`).join('')}</div></div>`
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
 <div class="barbtn"><a class="start" href="${ls[0].href}">${hand?'Mở chương 1':'Mở bài đầu'} ${next}</a><a class="soft" href="#web-${g}">${web.length} mục web</a>${hand?'<a class="soft" href="#hoc-sau">62 chương học sâu</a><a class="soft" href="#moc-E">Học từ mốc E</a><a class="soft" href="#moc-H">Mốc H</a>':''}</div>
 <p class="blurb">${e(b.note)}</p>${prefix}${render}</div><div class="asideb">${continueBox()}<div class="fact"><h3>Trong phần này</h3>
 <div>${ls.length} bài · ${total(ls,'quiz')} câu tự kiểm</div>${art?`<div>${art} vùng trích ${D.on?'trong gói riêng':'đặt trong bài'}</div>`:''}
 <a class="alink" href="#web-${g}">Tra từng vị trí web ${next}</a><a class="alink" href="#colab-${ls[0].nb}">Tìm sổ đầu tiên ${arrow}</a></div>${recommendations(seq[g].map(k=>[k]))}</div></div>`
}
function deep(){
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>62 chương học sâu</h1>
 <p class="subtitle">Mỗi chương có một ca vận dụng, một sổ Colab riêng và các cặp hình để so. Mở chương theo câu hỏi bạn muốn giải.</p>
 <div class="barbtn"><a href="#moc-E" class="start">Học từ mốc E ${next}</a><a href="#moc-C" class="soft">Mốc C ${next}</a><a class="soft" href="#lo-trinh">Lộ trình C đến R</a></div>
 ${D.recent.map(z=>`<h2 class="und"><a href="#moc-${z}">Mốc ${z} · ${e(ehMeta[z].short)} ${next}</a></h2>${setEH(z).map(r=>entry(r)).join('')}`).join('')}
  <h2 class="und">Mốc D · So hai báo cáo</h2>${dRows.map(r=>entry(r)).join('')}
 <h2 class="und">Mốc C · Đọc hình và hiểu nhãn</h2>${cRows.map(r=>entry(r)).join('')}
 <h2 class="und">Đợt B · Đọc hình và kiểm kết luận</h2>${rows.filter(r=>r.level==='B').map(r=>entry(r)).join('')}
 <h2 class="und">Đợt A · Nền tảng</h2>${rows.filter(r=>r.level==='A').map(r=>entry(r)).join('')}<div class="demo demoB" id="preview">${preview(false)}</div></div>
 <div class="asideb"><div class="fact"><h3>Đối chiếu hai hình</h3><p>Đọc tên hai thước. Ghi một điều giữ nguyên và một điều thay đổi.</p>
 ${[['BS-052','Hai số giống nhau'],['BS-053','Hai cột khác nhau'],['BS-058','Khớp đến đâu'],['BS-061','Giữ hay đổi hạng'],['BS-044','Ba khối và ba hàng'],['BS-047','Hai hình về Golgi'],['BS-050','Lượt và tỷ lệ'],['BS-051','Số bị làm tròn'],['BS-054','Hai nhóm giao nhau'],['BS-072','Đọc nét trong hộp'],['BS-112','Hai tổng 99% và 101%'],['BS-121','Hai thang màu']].map(([k,v])=>`<a class="step" href="${post(k)}#so-${({'BS-052':3,'BS-053':2,'BS-058':3,'BS-061':4,'BS-044':4,'BS-047':3,'BS-050':2,'BS-051':3})[k]||1}"><span>${k}</span><b>${v} ${next}</b></a>`).join('')}</div>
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
 <div class="smalllinks">${/^BS-[E-H]-Tinh$/.test(x.k)?`<a href="#tinh-lai-${x.k[3]}">${x.count} phép tính</a>`:/^BS-[E-H]$/.test(x.k)?`<a href="#tong-hop-${x.k[3]}">Bài tổng hợp ${x.k[3]}</a>`:x.k==='BS-D-Tinh'?'<a href="#tinh-lai-D">40 phép tính</a>':x.k==='BS-D'?'<a href="#tong-hop-D">Bài tổng hợp D</a>':x.k==='BS-C-Tinh'?'<a href="#tinh-lai">33 phép tính</a>':x.k==='BS-C'?'<a href="#tong-hop">Bài tổng hợp</a>':''}${x.tags.map(t=>`<a title="${e(by[t].name)}" href="${post(t)}#thuc-hanh">${t}</a>`).join('')}</div></div>`;
 let groups=[...D.recent.map(s=>['H'+s,'Mốc '+s+' · '+(setEH(s).length+2)+' sổ']),['HD','Mốc D · 12 sổ'],['HC','Mốc C · 12 sổ'],['B','Bốn sổ học sâu B'],['A','Bốn sổ học sâu A'],['S','Scripting'],['R','RNA-Seq'],['C','Đọc bằng chứng'],['W','Workflows'],['23','Khóa 2023'],['25','FastTrack 2025'],['26','Applied 2026'],['H','Handbook theo 27 phần']];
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
  <div class="smalllinks">${D.recent.map(z=>`<a class="alink" href="#doc-hinh-${z}">Đọc hình ${z} · ${efCount(setEH(z)[0].n)} / ${setEH(z).length} bài đã viết ${next}</a>`).join('')} <a class="alink" href="#doc-hinh-D">Đọc hình D · ${efCount(52)} / 10 bài đã viết ${next}</a> <a class="alink" href="#doc-hinh">Đọc hình C · ${efCount()} / 10 bài đã viết ${next}</a></div>
 <p class="subtitle">${qs.length?'Chọn một chương, sau đó bấm Ôn câu sai hoặc đến hẹn.':links.some(x=>marked(x.code))?'Đã có câu tự ôn từ bản web. Khi muốn luyện câu có chấm điểm, hãy chọn một bài phía dưới.':'Trả lời một câu trong bài để bắt đầu tạo lịch ôn. Bạn có thể quay lại ngày mai để kiểm xem còn nhớ được gì.'}</p>
 <div class="qstats">${[[qs.length,'Câu đã làm'],[cnt,'Cần ôn'],[qs.filter(x=>x.spaced).length,'Đúng lại sau 24 giờ']].map(([v,t])=>`<div><b>${v}</b><span>${e(t)}</span></div>`).join('')}</div>
 ${webRecall()}${items.length?'<h2 class="und">Ôn theo chương</h2>'+items.map(({r,d,list})=>entry(r,'#status',d?d+' câu cần ôn · '+list.filter(t=>t.ok).length+' câu đúng lần gần nhất':'Chưa có câu đến hạn')).join(''):`<h2 class="und">Thử với một câu hỏi</h2>${['BS-005','BS-024','BS-072','RN-04'].map(k=>entry(by[k])).join('')}`}</div>
 <div class="asideb"><div class="fact"><h3>Điểm ở đâu?</h3><p>Trang chỉ đọc tiến độ mà trình duyệt này lưu được. Mở trên máy khác hoặc đổi giữa trang mạng và tệp tại máy có thể cho hai sổ khác nhau.</p><p>Chỉ tính câu đã chấm. Bài trên giấy và Colab để bạn tự đối chiếu.</p></div>${continueBox()}</div></div>`;
}
function scope(){
 const body=[
 ['Bạn đang có gì?',`Tủ hiện có ${rows.length} bài truy cập được từ cùng một mục lục. Handbook có 62 chương học sâu từ A đến H và 82 bài nền. Có thêm 14 chương Scripting, 11 chương RNA-Seq, 8 bài đọc lịch sử và 19 bài đồng hành theo web. Các tủ giữ thứ tự riêng của từng nguồn.`],
 ['Độ sâu của bài học',`Các chương từ B đến H đi từ hình hoặc câu hỏi của sách đến mô hình tự thử, so hai hình, lời giải và bài biến đổi trong Colab. Bài nền tập trung một vài ý chính. Số bài và trang tham chiếu cho biết bài nằm ở đâu. Chúng chưa chứng minh đã giảng hết mọi ví dụ của tác giả hoặc người đọc đã thành thạo.`],
 ['Đọc ấn bản nào?',`Các mốc trang thuộc bộ bốn tệp PDF của bộ sách 2024. Trình tự web được ghi riêng theo ngày 27/12/2026. Trang web có thể thêm mục, đổi tên, thứ tự hoặc tách sang sách khác. Mốc trang dẫn tới đoạn gần nhất trong bài. Một đoạn có thể giúp đọc nhiều mục nguồn.`],
 ['474 vị trí được tính thế nào?',`146 Handbook, 21 Scripting, 26 RNA-Seq, 13 ở sách đọc lịch sử, 41 Workflows, 23 ở khóa 2023, 71 ở FastTrack và 133 ở Applied. Kể cả trang mở đầu. 267 có ghi chép đọc, 140 có một phần và 67 mới có dấu mốc mục lục. Đây là trạng thái hồ sơ nguồn lúc đối chiếu. Kiểm lại danh mục khác với đọc lại toàn văn.`],
 ['Đường dẫn thay đổi',`Trong 133 mục Applied, 104 đường dẫn giữ lại, 25 đổi địa chỉ và 4 được bổ sung so với sổ trước. Những ghi chú theo địa chỉ cũ chỉ dùng để nối chủ đề. Một số trang cần đăng nhập. Phần này không sao lại toàn văn, đề thi, bản ghi lớp hay đáp án của tác giả.`],
 ['Hình và dữ kiện',`Có ${total(rows,'pics')} vùng trích trong bản dành cho người có sách, gồm ${total(rows.filter(z=>z.level==='A'),'pics')} ở đợt A, 97 ở mốc C và ${total(dRows,'pics')} ở mốc D. Bốn mốc E–H có 279 vùng trích, 343 mô hình tương tác và 76 biểu đồ từ sổ. Mốc D có ${D.guidedD.steps} bước đọc ở ${D.guidedD.photos} hình, ${total(dRows,'art')} hình tương tác và 25 hình kết quả từ mã. Mốc C có 90 bước đọc ở 33 hình và 23 hình kết quả do BioAtlas tạo từ mã Python. ${D.on?'Trang công khai dùng sơ đồ tự vẽ. Khi có sẵn gói riêng, dùng nút ảnh trong từng chương để đọc kèm. Gói chỉ được mở trên thiết bị trong thẻ hiện tại.':'Ảnh được đặt ngay trong bài. Tệp .bsa trong thư mục học dùng để mở cùng trang mạng tương ứng.'} Ví dụ mô phỏng, dữ liệu giả và lời giải tự kiểm do BioAtlas biên soạn. Không suy kết quả thực tế từ ví dụ tự đặt.`],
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
   const pack= newLevel(r.level)?'Anh-Handbook-'+r.level[1]+'.bsa':r.level==='HD'?'Anh-Handbook-D.bsa':r.level==='HC'?'Anh-Handbook-C.bsa':r.level==='A'?'Anh-sach.bsa':({H:'Anh-Handbook-B.bsa',C:'Anh-Doc-B.bsa',S:'Anh-Scripting-B.bsa',R:'Anh-RNAseq-B.bsa'})[t.g];
   return `<section class="pdfbook">${ttl}<small class="pdfid">${r.key} · ${e(level(r))} · tr. ${r.start}–${r.end}</small><h2><a href="${r.href}">${e(r.name)}</a></h2>
   ${ids.length?ids.map(piece).join(''):`<p>${hint}</p>`}
   ${pics.length&&D.on?`<p class="packhint">Để so với trang gốc, vào bài rồi chọn <b>Mở ảnh riêng</b> và tệp <b>${pack}</b> trên máy.</p>`:''}
   <div class="pdfneigh"><a href="${r.href}">Đầu chương</a><a href="${r.href}#thuc-hanh">Thực hành</a>${newLevel(r.level)||r.level==='HD'||r.level==='HC'||r.level==='B'||r.level==='A'?`<a href="${r.href}#ca">Ca vận dụng</a>`:''}</div></section>`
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
 const dWrite=here.match(/^doc-hinh-D(?:-(5[235-9]|6[012]))?$/),dMath=/^tinh-lai-D(?:-(?:5[235-9]|6[012]))?$/.test(here);
 const dCourse=/^moc-D(?:-D[1-3])?$/.test(here),dCap=/^tong-hop-D(?:-[1-4])?$/.test(here);
 const fresh=routeEH(here),lab=here==='colab'||sub!=null,main=fresh?'moc-H':dCourse||dCap||dWrite||dMath?'moc-D':course||cap||math||writing?'moc-C':road?'lo-trinh':lab?'colab':pt||w?'phien-ban':b||folio?'sach':here;
 $$('.tap a').forEach(a=>a.hash==='#'+main?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const badge=rows.reduce((n,r)=>n+due(r),0);$('#duenum').textContent=badge||'';
 let html=fresh?fresh.html:dWrite?efShow(dWrite[1],true):dMath?sumD():dCourse?pathD():dCap?finalD():writing?efShow(writing[1]):math?sumRoom():course?cPath():cap?finalMark():road?syllabus():folio?atPage(folio[1],Number(folio[2])):b?outline(b):pt?detail(pt):w?webList(w):here==='phien-ban'?webView():here==='on'?review():here==='hoc-sau'?deep():lab?labsView(sub):here==='pham-vi'?scope():shelves();
 root.innerHTML=html;
 if(fresh?.cap)attachEH(fresh.letter);if(dCap)loadD();
 document.title=(root.querySelector('h1')?.textContent||'Tủ sách')+' · BioAtlas';
 if(w){const old=filters.get(w.g);if(old){$('#subset').value=old[0];$('#statusfilter').value=old[1]}subset(w.g)}
 if(move){root.focus({preventScroll:true});window.scrollTo(0,0);const el=fresh?fresh.jump||null:dMath&&/\d{2}$/.test(here)?'psd-'+here.slice(-2):dCap?'rd-'+here.slice(-1):dCourse?'lot-'+here.slice(-2):math?'psc-'+here.slice(-2):sub?'s-'+sub:cap?'round-'+here.slice(-1):course?'lot-'+here.slice(-2):road?'plan-'+here.slice(-1):'';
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
