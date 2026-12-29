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
 const graph=`<div class="lhead"><b>Đọc hình từ sổ</b><button type="button" data-paircode aria-haspopup="dialog" title="Xem biểu đồ cùng mã Python">Hình và mã ↗</button><small>${pictures.length} kết quả · Bấm hình để xem lớn</small></div>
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
 let b=ev.target.closest('button[data-lchart],button[data-ljudge],button[data-lhint]');if(b)labAct(D.labDemo||D['cap'+(location.hash.match(/^#tong-hop-([D-R])/)?.[1]||'')],b)
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'&&ev.target.id==='ket-qua-so'&&!ev.isComposing){ev.preventDefault();ev.target.closest('.labview').querySelector('[data-ljudge]').click()}
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='ket-qua-so')ev.target.closest('.labview').querySelector('#lg-msg').textContent=''
});


// So cùng một kết quả đã chạy và ô Python đã tạo ra nó. Không chạy mã trong trình đọc.
function colourPython(text,encode){
 const tok=/#[^\n]*|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\b(?:\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|True|False|None|if|else|for|in|return|def|from|import|as)\b|[A-Za-z_]\w*(?=\s*\()/g;
 let result='',last=0;
 for (const m of text.matchAll(tok)){
  const w=m[0],style=w[0]==='#'?'note':"'\"".includes(w[0])?'label':/^\d/.test(w)?'num':/^\s*\(/.test(text.slice(m.index+w.length))?'fun':'key';
  result+=encode(text.slice(last,m.index)).replaceAll(',',',<wbr>')+'<span class="py-'+style+'">'+encode(w)+'</span>';last=m.index+w.length
 }
 return result+encode(text.slice(last))
}
function viewLabFigure(i,origin){
 const data=D.labDemo || D['cap'+(location.hash.match(/^#tong-hop-([D-R])/)?.[1]||'')];
 if(!data?.pictures?.[i])return;
 const encode=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 let dlg=document.querySelector('#doi-ma-hinh');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='doi-ma-hinh';dlg.className='desk-lab';dlg.setAttribute('aria-labelledby','doi-ma-title');document.body.append(dlg);
  dlg.addEventListener('click',ev=>{
    const b=ev.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-dismisslab'))dlg.close();
    if(b.hasAttribute('data-wrapcode')){
     const yes=dlg.classList.toggle('unaltered-lines');
     b.setAttribute('aria-pressed',String(!yes))
    }
    if(b.hasAttribute('data-selcode')){
     const sample=dlg.querySelector('pre code');
     const r=document.createRange();r.selectNodeContents(sample);
     const s=window.getSelection();s.removeAllRanges();s.addRange(r);
     b.textContent='Ctrl+C để chép';
    }
    if(b.dataset.seeplot!==undefined)viewLabFigure(+b.dataset.seeplot);
  });
  dlg.addEventListener('keydown',ev=>{
   const tab=ev.target.closest('[data-seeplot]');
   if(tab&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&['ArrowLeft','ArrowRight'].includes(ev.key)){
    ev.preventDefault();
    const n=dlg.querySelectorAll('[data-seeplot]').length;
    viewLabFigure((+tab.dataset.seeplot+n+(ev.key==='ArrowRight'?1:-1))%n)
   }
  });
  dlg.addEventListener('close',()=>{
   dlg.replaceChildren();
   if(dlg.trigger?.isConnected)dlg.trigger.focus({preventScroll:true});
   dlg.trigger=null;
  });
 }
 if(origin)dlg.trigger=origin;
 const v=data.pictures[i];
 const num=v.i, txt=v.code.trim();
 const stage=location.hash.match(/^#tong-hop-([D-R])/)?.[1]||'C';
 const lab=D.labURL||D.labs?.find(l=>l.k==='BS-'+stage)?.url;
 const url=lab&&v.cell?lab.split('#')[0]+'#scrollTo='+encodeURIComponent(v.cell):lab;
 dlg.innerHTML=`<header><div class="desk-tabs" role="group" aria-label="Biểu đồ từ sổ">${data.pictures.map((item,j)=>`<button data-seeplot="${j}" aria-pressed="${i===j}">Hình ${j+1}</button>`).join('')}</div>
 <h2 id="doi-ma-title">${encode(v.title)}</h2>
 ${url?`<a href="${encode(url)}" target="_blank" rel="noopener noreferrer" title="Mở Colab tại ô mã đang xem">Ô ${num} · Colab ↗</a>`:''}
 <button data-dismisslab aria-label="Đóng cửa sổ đối chiếu">Đóng</button></header>
 <div class="desk-lab-grid">
 <div class="desk-lab-picture"><a href="${encode(v.pic)}" title="Mở ảnh gốc của ô này" target="_blank" rel="noopener"><img src="${encode(v.pic)}" width="${v.w}" height="${v.h}" alt="${encode(v.title)}"></a>
 <p>${encode(v.note)}</p></div>
 <div class="desk-lab-code"><div class="line-tools"><h3>Python · Ô mã ${num}</h3>
 <button type="button" data-wrapcode aria-pressed="${!dlg.classList.contains('unaltered-lines')}" title="Ngắt các dòng quá dài trong khung đọc">Ngắt dòng</button>
 <button type="button" data-selcode>Chọn mã</button></div><p>Hình bên trái là kết quả lần thử ban đầu. Trong bản sao Colab, chạy các ô phía trên rồi mới thử thay số ở đây.</p>
 <pre tabindex="0" aria-label="Mã của biểu đồ"><code>${colourPython(txt,encode)}</code></pre></div></div>`;
 if(!dlg.open)dlg.showModal();
 dlg.querySelector('[data-seeplot][aria-pressed=true]')?.focus({preventScroll:true});
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button[data-paircode]');if(!b)return;
 const views=Array.from(b.closest('.labview').querySelectorAll('.resultPlot'));
 const active=views.findIndex(p=>!p.hidden);
 if(active>=0)viewLabFigure(active,b)
});

const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)),e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'), rich=x=>e(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>'),f=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[._—–\s-]+/g,' ').trim();
const root=$('#tusach'),D=JSON.parse($('#mucluc').textContent),{rows,books,links,labs}=D,by=Object.fromEntries(rows.map(v=>[v.key,v])),T=g=>books.find(b=>b.g===g),newLevel=q=>/^H[E-R]$/.test(q),hKey=z=>'ba.bs'+z.toLowerCase()+'.v1.',B='ba.bsb.v1.',HC='ba.bsc.v1.',HD='ba.bsd.v1.',U='ba.bsa.a1.',get=(s,base)=>{try{return JSON.parse(localStorage.getItem(s))??base}catch(err){return base}}, put=(s,v)=>{try{localStorage.setItem(s,JSON.stringify(v));return true}catch(err){return false}}, query=$('#tim'),pad=x=>String(x).padStart(2,'0'), total=(a,n)=>a.reduce((t,v)=>t+v[n],0);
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
 <a class="titem" href="#colab-BS-042">12 sổ Colab</a><a class="titem" href="#tinh-lai">Tính lại 33 chi tiết</a><a class="titem" href="#hoc-sau">144 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a>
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
 <span>${'CDEFGHIJKLMNOPQR'.includes(t.id)?'Học sâu':'Dự kiến'}</span></summary><div class="insidePlan">
 <h3>${e(t.ask)}</h3><p>${e(t.passage)}</p>
 <p><b>Nên biết trước</b> &nbsp; ${e(t.before)}</p>
 <p><b>Thực hành</b> &nbsp; ${e(t.lab)}</p>
 ${t.chunks.map(([k,z,u])=>`<div class="blockPlan"><b>${k}</b><div>${u.map(i=>cnk(cKey(i),cKey(i).slice(3)+' · '+by[cKey(i)].name)).join('')}</div></div>`).join('')}
 <a class="alink" href="#lo-trinh-${t.id}">Liên kết đến mốc ${t.id} ${arrow}</a>${'CDEFGHIJKLMNOPQR'.includes(t.id)?` &nbsp; <a href="#moc-${t.id}" class="soft">Mở mốc ${t.id} ${next}</a>`:''}
 </div></details>`;
 return `<div class="bsgrid"><div class="catalog" role="navigation" aria-label="Các mốc">
 <div class="sectitle">16 mốc biên soạn</div>${[['C','C · Hình đến kết luận'],['D','D · So báo cáo'],['E','E–G · Nền và công cụ'],['H','H–J · Đọc dữ liệu'],['K','K–M · Đối chiếu'],['N','N–Q · Diễn giải'],['R','R · Tổng kết']].map(([k,t])=>`<a class="titem" href="#lo-trinh-${k}">${t}</a>`).join('')}
 <div class="cut"></div><a class="titem" href="#handbook">Mục lục Handbook</a>${recentMenu()}<a class="titem" href="#moc-D">Học mốc D ${next}</a><a class="titem" href="#moc-C">Học mốc C ${next}</a></div>
 <div class="centerb">${home}<div class="kicker">Handbook &nbsp; / &nbsp; Lộ trình biên soạn</div>
 <h1>136 chương qua ${deal} mốc</h1>
 <p class="subtitle">Hai đợt đầu gồm tám chương. Trong lộ trình này, C đến R bổ sung 136 chương. Bạn có thể học theo câu hỏi của từng mốc hoặc dò đúng chương trong sách. Nếu mới học, hãy bắt đầu bằng mốc E.</p>
 <div class="barbtn"><a href="#moc-E" class="start">Học từ mốc E ${next}</a><a class="soft" href="#hoc-sau">Xem 144 chương học sâu</a></div>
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
 <a class="titem" href="#moc-C">Mốc C · Hình và nhãn</a><a class="titem" href="#hoc-sau">144 chương học sâu</a><a class="titem" href="#lo-trinh">Các mốc C đến R</a><a class="titem" href="#handbook">Mục lục Handbook</a>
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
function efHasFirst(v){
 return !!v.seen||(typeof v.first==='string'&&/[^\p{White_Space}\p{Cf}\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(v.first))
}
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
 const n=t.n,v=efGet(n),k=cKey(n),ready=efHasFirst(v);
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
   if(!efHasFirst(rec)){efReport(efSave(n,{first:$('#ef-text').value,seen:Date.now()}));rec=efGet(n)}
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
    if(efHasFirst(v))lines.push('Khi mở lời giải lần đầu',v.first||'Chưa viết','');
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
// Tình huống được biên soạn riêng. Một bảng có thể có nhiều cách đọc.
const NR = {
N:{
 meta:{short:'Khác nhau ở đâu?',title:'Một dấu khác đi, ai có lý?',open:'Hai bạn cùng xem một phòng tranh. Cả hai đều báo thiếu nhãn ở năm bức. Nếu chỉ đọc hai con số đó, bạn có biết họ chỉ vào cùng những bức nào?',go:'So từng mã',hot:102,steps:['Tên gọi, bản so và điều được nhìn thấy','Đọc đúng đơn vị của một hàng','Thử hai lời giải thích cho một kết quả'],again:[98,'Đọc lại cách đặt hai bảng cạnh nhau'],call:'Mười tranh trước giờ mở cửa'},
 before:'Chỉ cần biết đối từng tên. BS-098 giúp bạn so hai bảng, BS-024 nhắc cách ghi điều còn chưa biết.',
 pair:[102,1,'Một tên đứng trên mấy căn cứ?','Giữ nguyên dấu trên một vật, đổi số vật trong nhóm rồi tìm hai mảnh nói về hai cấp độ.','Giữ một tấm biển, đổi số biển xung quanh. Tên gọi nào phụ thuộc vào cả nhóm?'],
 intro:{title:'Hai bạn báo cùng số',btn:['Nhìn tổng','Xem tên','Tìm chỗ lệch'],frames:[
 [['Bạn Mai','2 bức thiếu'],['Bạn An','2 bức thiếu']],
 [['Mai','A','B','—'],['An','—','B','C']],
 [['Cùng báo','B'],['Chỉ Mai','A'],['Chỉ An','C']]],text:['Biết hai tổng, bạn có thể cử người đi in nhãn cho đúng tranh chưa?','Mỗi chữ là một tranh. Dấu gạch chỉ một chỗ trống trong danh sách. Tìm mã có mặt ở cả hai dòng.','Có ba tranh từng được nhắc, nhưng chỉ một tranh được cả hai nhắc. Cần một nguồn đối chiếu để biết tranh nào thật sự thiếu.']},
 task:{
 title:'Mười tranh trước giờ mở cửa',ask:'Hai giám khảo X và Y đều báo năm tranh thiếu nhãn. Người phụ trách còn ảnh gốc của bảy tranh. Chỉ với chừng ấy, ai đọc đúng hơn trên cả mười tranh?',
 info:'1 là thiếu nhãn, 0 là có nhãn. Dấu hỏi là chưa thấy ảnh gốc. Một mã là một bức. Ở mỗi bức, đối từng giám khảo với ảnh đã xác nhận.',
 head:['Tranh','A','B','C','D','E','F','G','H','I','J'],data:[['X',1,1,1,0,1,0,0,0,1,0],['Y',1,0,0,1,1,0,0,1,0,1],['Ảnh',1,0,1,0,1,0,0,'?','?','?']],
 first:'X và Y đúng mấy trong bảy tranh có ảnh? Nếu cả ba ảnh đến sau đều ủng hộ Y, thứ hạng có giữ nguyên?',
 tip:'Hãy đánh dấu một lần ở đúng cột của từng người. Đếm cả những lần xác nhận có nhãn.',
 answer:'X sai ở B nên đúng 6. Y sai ở C và D nên đúng 5. Trên H, I, J, hai người luôn đối nhau. Nếu ảnh lần lượt cho 1, 0, 1 thì X đúng 6 còn Y đúng 8 trên cả mười. Có thể đổi thứ hạng.',
 change:'Thay số ảnh ủng hộ X',options:['0','1','2','3'],option:1,detail:'Chọn số ảnh trong H, I, J trùng với X. Thử thêm quy ước nếu cùng số đúng thì giao X trước vì đã xem xong sớm hơn.',toggle:'Ưu tiên X khi hòa',
 calculate:(j,on)=>{let x=6+j,y=5+3-j;return ['X đúng '+x+' · Y đúng '+y,(x===y?(on?'Hòa, giao X theo quy ước':'Chưa phân thắng bại'):(x>y?'X':'Y')+' đúng nhiều hơn'),'Ở ba vị trí này, mỗi ảnh giúp đúng một người. '+(x===y?'Đổi cách chọn khi hòa chỉ ảnh hưởng việc phân công.':'Ưu tiên khi hòa chưa được dùng.') ]},
 cols:['Mã','X','Ảnh'],rows:[['B',1,0],['C',1,1],['E',1,1],['F',0,0]],target:[0,2],other:[1,1],value:1,beside:0,
 question:'Ở riêng tranh B, X đúng thì ghi 1, sai ghi 0. Chọn ô ở cột Ảnh của B để chỉ căn cứ. Bốn bảng là bốn phép thử riêng.',
 derive:r=>{let t=r.find(q=>q[0]==='B');return +(t[1]===t[2])},explain:'Đọc mã B sau mỗi lần đổi vị trí. Nếu ảnh B đổi thành 1 thì X đúng. Đổi nhận định của X ở C chỉ ảnh hưởng tranh C.',
 last:'Tờ mới của Y vẫn có mười dòng và năm số 1. Người nhập đã thay chữ J bằng H ở dòng cuối. Vì sao phải hoãn chấm ngay cả khi hai dòng H giống nhau?',
 final:'H thừa một bản, J mất hẳn. Xóa một dòng H chỉ để lại chín mã. Chưa có bằng chứng về J. Cần đối tờ gốc theo từng mã trước khi dùng lại kết quả.',
 next:[102,104,108,113],rubric:'Ghi hai mẫu số, tìm một cách đổi hạng và gọi đúng tên mã lặp lẫn mã mất.'},
 vary:['Đổi đúng tên cuối','Danh mục chuẩn yêu cầu A, B, C, D mỗi tên một lần.', ['Trước','A B C D'],['Sau','A B C C'],['Ghi nhận','Cả bốn dòng còn nguyên dấu.'],[
 ['Số dòng?',0,'Vẫn là bốn dòng.'],['Số mã khác nhau?',-1,'Sau đó chỉ còn A, B, C.'],['Số mã trong danh mục có số lần xuất hiện khác một?',1,'Từ không lên hai. C hai lần và D không lần nào.']]]
},
O:{
 meta:{short:'Cùng thước đo',title:'Hai nhóm đều khá hơn, sao cả đội lại vắng?',open:'Bạn có hai buổi sinh hoạt, mỗi buổi chia lớp thành nhóm sáng và chiều. Hãy xem sức nặng của từng nhóm thay đổi ra sao trước khi giải thích con số chung.',go:'Đặt lại mẫu số',hot:114,steps:['Ảnh chụp, tín hiệu và mức nền','Đếm trong khung nào?','Trở về từng nhóm và từng người'],again:[24,'Nhắc lại ý nghĩa của sáu số đo'],call:'Buổi tổng duyệt thiếu 26 người?'},
 before:'Bắt đầu bằng tỉ lệ người có mặt trong một nhóm. BS-024 mục 3 giúp bạn so các đại lượng cùng thước.',
 pair:[114,1,'Nhìn nhan đề hay tìm nội dung?','Đặt mảnh tiêu đề cạnh chỗ tác giả chuyển sang một nguồn khác.','Tách nơi nêu chủ đề khỏi nơi có nội dung để kiểm.'],
 intro:{title:'Đội đọc sách có 10 người',btn:['Theo buổi','Từng nhóm','Cùng trọng số'],frames:[
 [['Buổi 1','6/10'],['Buổi 2','4/10']],
 [['Sáng','6/8','2/2'],['Chiều','0/2','2/8']],
 [['Buổi 1','75%','0%','37,5%'],['Buổi 2','100%','25%','62,5%']]],text:['Tổng số người đi giảm hai. Có chắc ít nhất một nhóm phải có tỉ lệ giảm?','Cột trái là buổi 1, cột phải là buổi 2. Cả hai tỉ lệ tăng. Nhóm có tỉ lệ đi học thấp hơn lại có thêm nhiều thành viên.','Hai số đầu là tỉ lệ sáng và chiều. Số cuối cho hai nhóm sức nặng ngang nhau. Đây là phép so giả định, không phải số người đã có mặt.']},
 task:{
 title:'Ai có mặt ở cả hai tuần?',ask:'Trong đội 100 người cố định, số người có mặt giảm từ 68 còn 42. Trưởng đội nói “đúng 26 người tuần trước đến, tuần này nghỉ”. Bạn có ký nhận được không?',
 info:'Mỗi tuần, mỗi người thuộc đúng một ca, kể cả lúc vắng. Có thể chuyển ca. Mỗi ô cho số đến trên số thuộc ca.',
 head:['Ca','Tuần 1','Tuần 2'],data:[['Sáng','64/80','18/20'],['Chiều','4/20','24/80']],
 first:'Tỉ lệ trong từng ca thay đổi thế nào? Hãy dựng hai tình huống có cùng số đến nhưng khác số người từng đến rồi nghỉ.',
 tip:'Nếu có mặt cả hai tuần thì người ấy chỉ tính một lần trong 100 người. Chưa có danh sách theo tên.',
 answer:'Sáng từ 80% lên 90%, chiều từ 20% lên 30%. Tuần sau có nhiều người thuộc ca chiều. Nếu cả 42 người đều có mặt tuần đầu thì 26 người ngừng đến. Nếu trùng đúng 10, có 58 người ngừng đến và 32 người mới đến. Cả hai đều cho mức giảm ròng 26.',
 change:'Chọn số người đi cả hai tuần',options:['10','20','30','42'],option:2,detail:'Giữ 68 và 42. Đổi số có mặt cả hai. So cách đếm người từng đến rồi nghỉ với người vắng cả hai.',toggle:'Đếm người không đi tuần nào',
 calculate:(j,on)=>{let b=[10,20,30,42][j],old=68-b,k=42-b;return [(on?b-10:old)+' người '+(on?'vắng cả hai':'đến rồi nghỉ'),k+' người chỉ đến tuần sau','Có '+(110-b)+' người đi ít nhất một tuần. '+old+' người rời trừ '+k+' người mới vẫn là 26.']},
 cols:['Ca','Tuần','Đã đến','Trong nhóm'],rows:[['Sáng',1,64,80],['Chiều',1,4,20],['Sáng',2,18,20],['Chiều',2,24,80]],target:[3,2],other:[0,2],value:20,beside:60,
 question:'Dùng bảng đang mở. Tuần 2 có mấy người đến nếu cộng cả hai ca? Chọn ô số đã đến của ca chiều tuần 2.',
 derive:r=>r.filter(x=>x[1]===2).reduce((j,x)=>j+x[2],0),explain:'Cộng 18 với số ở ca chiều tuần 2. Một ô tuần đầu có thể đổi mà tổng cần tìm vẫn giữ nguyên.',
 last:'Một nhóm muốn theo dõi từng người. Cần xin thêm tối thiểu đại lượng nào để biết chính xác số người từng đến rồi nghỉ? Có cần công khai tên mọi thành viên?',
 final:'Chỉ cần biết thêm số có mặt ở cả hai tuần do người giữ sổ đếm trên mã ổn định. Lấy 68 trừ số đó. Con số chung giúp trả lời câu đếm mà vẫn có thể giữ kín danh tính từng người.',
 next:[114,116,119,120],rubric:'Đọc được tỉ lệ từng ca, dựng hai bảng có thể xảy ra, tách giảm ròng và số người rời.'},
 vary:['Lịch mới của 20 bạn','Mỗi người thuộc đúng một nhóm. Số đầu là người đến.', ['Tuần 1','Sáng 9/12 · Chiều 2/8'],['Tuần 2','Sáng 4/4 · Chiều 6/16'],['So sánh','Tuần 2 so với tuần 1'],[
 ['Tỉ lệ sáng?',1,'Từ 75% lên 100%.'],['Tổng người đã đến?',-1,'Tuần trước 11, tuần sau 10.'],['Tổng số người thuộc hai nhóm?',0,'12 + 8 = 4 + 16 = 20.']]]
},

P:{
 meta:{short:'Dài và đúng',title:'Cuốn còn liền nhất có đáng tin nhất?',open:'Một bản được đóng thành những tập rất dày. Bản còn lại chia nhỏ hơn, nhưng người đọc tìm được đúng tên phố ở nhiều trang hơn. Để làm bản đồ lịch sử, bạn sẽ tin vào dấu hiệu nào?',go:'Lần theo một trang',hot:125,steps:['Bản kể, đối tượng và căn cứ so','Độ dài, sai sót và phần còn bỏ ngỏ'],again:[24,'So lại từng hàng ở chương 24'],call:'Biên bản của nhà lưu trữ'},
 before:'Chỉ cần biết cộng dồn số trang. BS-024 mục 13 cho một cách so hai bảng trước khi kết luận.',
 pair:[125,1,'Một dòng đi qua chỗ lật trang','So hai mảnh từ trang trước và sau. Hãy tìm phần đã có trước khi cộng 19.','Dừng ở dòng vừa chạm mốc nửa tổng. Số ghi cạnh dòng và tổng cộng dồn khác nhau ở đâu?'],
 intro:{title:'Hai bản đều có hai mươi trang',btn:['Xem các tập','Tìm trang 10','Đối địa danh'],frames:[
 [['Bộ A',14,4,2],['Bộ B',8,7,5]],[['Bộ A','1–14','Tập dài 14'],['Bộ B','9–15','Tập dài 7']],[['Bộ A','17 đúng','3 sai'],['Bộ B','18 đúng','2 sai']]],text:['Ba số ở mỗi dòng là độ dài các tập đã xếp từ dài đến ngắn. Trang thứ 10 rơi vào tập nào?','Trang 10 ở tập đầu của A, tập thứ hai của B. Giữ nguyên thứ tự trên bảng khi hỏi câu này.','Người kiểm lại từng địa danh báo kết quả riêng. Nếu mục tiêu là chép đúng một địa danh trên mỗi trang, bạn sẽ chọn theo tiêu chí nào?']},
 task:{
 title:'Đọc biên bản của nhà lưu trữ',ask:'Đây là lần kiểm khác. Chỉ dùng bảng dưới, không mang số đúng từ ví dụ đầu sang. Hai bộ ảnh có chung hai mươi số trang gốc. Mỗi trang có một địa danh cần chép. Chứng từ cho trang 12 của A vừa bị mất. Còn giữ được kết luận nào?',
 info:'Các số trang ở cột sai là số trên bản gốc, không phải vị trí sau khi xếp các tập. Các trang khác ngoài cột sai và cột chưa rõ đều được kiểm đúng.',
 head:['Bộ','Độ dài các tập','Sai chắc','Chưa rõ'],data:[['A','14, 4, 2','4, 7, 20','12'],['B','8, 7, 5','7, 8','Không có']],
 first:'Mỗi bộ còn bao nhiêu địa danh đúng chắc chắn? Nếu được chọn riêng cho từng trang và biết cách nhận ra bản đúng, tối đa có bao nhiêu trang đúng?',
 tip:'Khoanh vị trí sai ở cả hai. Riêng ở trang mất chứng từ của A, hãy thử đọc báo cáo của B.',
 answer:'A có 16 trang chắc đúng, có thể lên 17. B có 18. Ở trang 8, A đúng và B sai. Ở trang 12, B đúng. Chỉ trang 7 cùng sai. Người biết chọn theo từng trang có thể giữ 19 địa danh đúng, còn việc chọn thực tế cần căn cứ độc lập.',
 change:'Dời một lỗi của B',options:['Trang 4','Trang 8','Trang 12','Trang 20'],option:1,detail:'B vẫn sai trang 7. Chọn thêm một trang khác để B sai. Thử tìm số vị trí có ít nhất một bản đúng, khi trang 12 của A chưa rõ hoặc đã được xác nhận đúng.',toggle:'Xác nhận A đúng ở trang 12',
 calculate:(j,on)=>{let p=[4,8,12,20][j],miss=[4,20].includes(p),k=miss?18:19,lo=k-(p===12&&!on?1:0);return [lo===k?k+' trang':lo+'–'+k+' trang','B luôn đúng 18 trang','Trang 7 cùng sai. '+(miss?'Thêm trang '+p+' cũng cùng sai.':lo<k?'Trang 12 của B sai nên một hồ sơ chưa rõ ở A mới có thể thay kết luận.':'Trang '+p+' còn có A đúng. Không đếm hai lần một trang đúng ở cả hai bản.')]},
 cols:['Bộ','Thứ tự','Số trang'],rows:[['A',1,14],['A',2,4],['A',3,2],['B',1,8],['B',2,7],['B',3,5]],target:[4,2],other:[1,2],value:6,beside:3,
 question:'Trong từng bảng riêng, bộ B có bao nhiêu trang ở hai tập đầu cộng lại? Chọn ô độ dài tập thứ hai của B. Mỗi lượt là một lần đóng thử, số trang có thể khác biên bản đầu.',
 derive:r=>r.filter(x=>x[0]==='B'&&x[1]<=2).reduce((s,x)=>s+x[2],0),explain:'Ghép theo tên bộ rồi theo số thứ tự. Cộng 8 với độ dài tập thứ hai của B. Một thay đổi riêng ở A không tác động đến phép cộng này.',
 last:'Chỉ được lấy nguyên một bộ để in lại. Chọn bộ nào để có nhiều địa danh đúng nhất? Câu trả lời có đổi nếu chỉ cần một tập thật dài để trưng bày?',
 final:'B có 18 đúng, hơn cả mức trần 17 của A. Nếu chỉ cần tập dài nhất thì A có 14, B chỉ 8. Đang xét hai mục tiêu trên cùng hai bộ. Trở lại bảng đầu của lần kiểm này, B sai trang 7 và 8. Muốn đạt 19 cần được chọn theo từng trang và nhận ra chỗ đúng. Dời lỗi ở trang 8 sang trang 4 hoặc 20, chỉ còn tối đa 18.',
 next:[122,124,125,128],rubric:'Tách thứ tự dài ngắn khỏi mã trang, nêu được khoảng của A, điều kiện đạt 19 và lý do đổi lựa chọn.'},
 vary:['Chia lại tư liệu','Tách một tập thành hai, giữ nguyên mọi trang và nội dung.', ['Trước','12 · 8'],['Sau','8 · 6 · 6'],['Quy ước','Xếp dài trước, đếm từ 1.'],[
 ['Số tập?',1,'Có thêm một tập vì 12 được chia thành hai lần 6.'],['Độ dài tập chứa trang thứ 10 sau khi xếp?',-1,'Trước là 12. Sau thì tập 8 chưa đủ mười trang, tập 6 kế tiếp chứa mốc cần hỏi.'],['Số địa danh được chép đúng?',0,'Chỉ thay cách đóng, còn chữ và danh mục đối chiếu giữ nguyên.']]]
},
Q:{
 meta:{short:'Một phần của ai?',title:'Biển đúng nhiều hơn, khách có đi đúng hơn?',open:'Hội chợ treo tám biển chỉ đường. Một biển ngay cổng đông người đọc hơn ba biển phía sau. Ta có thể kiểm từng biển, đếm lượt đi qua hoặc xem chỉ dẫn có trỏ đúng khu hay không.',go:'Đổi đơn vị đếm',hot:134,steps:['Tên nhóm, bậc và mức đại diện','Chọn đúng mẫu số rồi mới chia'],again:[120,'Đọc một phần giao từ hai phía'],call:'Tám biển chỉ đường của hội chợ'},
 before:'BS-120 cho ví dụ cùng một phần giao nhìn từ hai phía. BS-024 chỉ ra vì sao nên theo dõi từng mẫu riêng.',
 pair:[134,1,'Cùng hiện phần trăm, cùng mẫu số?','Tìm mẫu số của từng dòng trước khi giải thích phần có tên.','So 347 và 353 ghế khi cùng hiện 50%, rồi tìm hai cách tăng ròng hai ảnh có tên. Trước khi so hai tủ, hãy ghi tổng riêng của từng tủ.'],
 intro:{title:'Bốn tấm biển, mười lượt hỏi',btn:['Theo biển','Theo lượt','Theo khu'],frames:[
 [['Hôm qua','2/4 đúng gian'],['Hôm nay','3/4 đúng gian']],
 [['Số lượt','7','1','1','1'],['Hôm qua','Đúng','Đúng','Sai','Sai'],['Hôm nay','Sai','Đúng','Đúng','Đúng']],
 [['Hôm qua','8/10 gặp biển chỉ đúng khu'],['Hôm nay','10/10 gặp biển chỉ đúng khu']]],text:['Mỗi biển một phiếu. Có nên báo rằng khách cũng gặp đường đúng thường xuyên hơn?','Hôm qua 8 lượt gặp đúng gian. Hôm nay chỉ 3 lượt. Tấm biển đầu tiên có tới 7 lượt.','Biết thêm rằng hôm qua hai biển sai đều lạc khu, còn hôm nay biển đầu chỉ sai gian trong cùng khu. Hỏi về khu thì kết luận khác.']},
 task:{
 title:'Chọn cách kể về hội chợ',ask:'Ban tổ chức cần phân biệt ba điều. Bao nhiêu biển đúng gian, mấy lượt đi qua gặp chỉ dẫn đúng, và mấy lượt gặp chỉ dẫn đúng khu dù có thể sai gian?',
 info:'B1, B2 ở Bắc. N1, N2 ở Nam. Chữ N chỉ khu Nam. Dấu gạch nghĩa là biển trống, dấu hỏi là mất bản ghi. Giữ cùng số lượt cho hai ngày và tính mỗi lượt một lần.',
 head:['Biển','A','B','C','D','E','F','G','H'],data:[['Đích','B1','B1','B2','B2','N1','N1','N2','N2'],['Cũ','B1','B1','B2','B2','N2','N2','N','–'],['Mới','B2','B1','B2','B2','N1','N1','N2','?'],['Lượt',15,8,7,4,2,3,4,5]],
 first:'Nếu chỉ tính đúng gian, tìm số biển và số lượt đúng ở hai ngày. Có kết luận nào còn giữ khi chưa biết H?',
 tip:'Ở ngày cũ, khoanh A đến D. Sang ngày mới, gạch A rồi cộng E, F, G trước khi xét H.',
 answer:'Cũ có 4 biển đúng cho 34 lượt. Mới chắc chắn có 6 biển đúng cho 28 lượt. Nếu H đúng, thêm một biển và 5 lượt, tối đa là 33. Cách đếm theo biển tăng còn cách đếm theo lượt giảm, dù H được phục hồi theo hướng nào.',
 change:'Nhận lại dòng H',options:['Để trống','N1','N2','Chưa rõ'],option:3,detail:'Chọn chữ mới trên H. So đúng từng gian, sau đó nới yêu cầu xuống đúng khu. Mọi lượt vẫn giữ nguyên.',toggle:'Chỉ cần đúng khu',
 calculate:(j,on)=>{let k=on?43:28,h=j===2||on&&j===1,band=j===3,d=k+(h?5:0),prev=on?43:34;return [band?k+' hoặc '+(k+5)+' lượt':d+' lượt','Cũ '+prev+' trên 48 lượt',(on?'A đi nhầm gian nhưng đúng khu Bắc. Ở bản cũ, E, F, G đều chỉ đúng khu. ':'H cần đúng N2 mới được tính đúng gian. ')+(band?'Một ô hỏi chưa thể coi là sai.':'Cả năm lượt qua H cùng chịu một chỉ dẫn.')]},
 cols:['Biển','Lượt','Đúng gian'],rows:[['B',8,1],['E',2,1],['F',3,1],['G',4,1],['A',15,0]],target:[3,1],other:[4,1],value:2,beside:12,
 question:'Chỉ trong năm dòng dưới, có mấy lượt gặp biển đúng gian? Một ở cột cuối là đúng. Hãy chọn ô lượt của G.',
 derive:r=>r.reduce((s,x)=>s+x[1]*x[2],0),explain:'Cộng lượt của B, E, F và G. Thay số lượt qua A có thể đổi tổng lượt nhưng không tăng số lượt đúng gian ở bảng này.',
 last:'Có thể gọi 34 lượt đúng ở ngày cũ là 34 người đã tới đúng gian không? Điều gì còn thiếu?',
 final:'Một khách có thể đi qua nhiều lần. Hơn nữa, bảng chỉ chấm chữ trên biển. Muốn nói về người thực sự đến đích, cần nhận ra từng người và biết kết quả chuyến đi của họ.',
 next:[130,133,134,136],rubric:'Kiểm đủ 48 lượt, tách hai bậc đúng và đưa ra hai cận khi thiếu một ghi nhận.'},
 vary:['Giữ nguyên số lượt','Ba biển A, B và C nhận lần lượt 6, 3 và 1 lượt.', ['Cũ','Đúng A và B'],['Mới','Đúng B và C'],['Mục tiêu','Đúng gian'],[
 ['Số biển đúng?',0,'Vẫn có hai trong ba biển.'],['Số lượt gặp chỉ dẫn đúng?',-1,'Từ 9 xuống 4 vì biển đông người đọc nhất đổi trạng thái.'],['Số lượt gặp chỉ dẫn sai?',1,'Từ 1 lên 6. Tổng luôn là 10 lượt.']]]
},

R:{
 meta:{short:'Bàn giao và kiểm lại',title:'Cùng tên tệp, cùng kết quả?',open:'Bạn vừa làm xong báo cáo trên máy mình. Người nhận mở ra thấy cùng tên và hai cột cao bằng nhau. Hãy thử giao lại sao cho họ có thể tự kiểm đến từng dòng, kể cả khi thứ tự bị đảo.',go:'Kiểm bản nhận',hot:139,steps:['Chương trình và tệp đang ở đâu?','Gọi đúng nguồn, giữ đúng bằng chứng'],again:[19,'Tìm lại nền tảng đọc bảng'],call:'Bàn giao cho một người chưa xem bài'},
 before:'Bạn có thể bắt đầu bằng một tệp quen thuộc trên máy. BS-019 giúp đọc bảng. BS-024 mục 20 giúp viết một kết luận đủ để người khác kiểm lại.',
 pair:[139,1,'Tên cửa sổ nói được đến đâu?','Tìm riêng dấu hiệu về tên và về trạng thái của lần làm việc.','Đổi nơi chứa dữ liệu trong khi giữ tên tệp. Bạn còn xác định được tệp nào đang được đọc?'],
 intro:{title:'Ca sáng và ca chiều',btn:['Nhìn tổng','Đọc theo ca','Ghép ca và mã'],frames:[
 [['Bản gửi','12','12'],['Bản nhận','12','12']],
 [['Gửi chiều','007 · 1','014 · 4','021 · 7'],['Nhận chiều','007 · 1','014 · 4','022 · 7']],
 [['Chỉ bản gửi','Chiều · 021'],['Chỉ bản nhận','Chiều · 022']]],text:['Các cột lần lượt là sáng và chiều. Một phép cộng kiểm được điều gì về người đến nhận phiếu?','Mỗi ô ghi mã rồi tới số lượt. Hàng nào cần người gửi xác nhận?', 'Đổi tên 021 thành 022 chuyển bảy lượt cho một mã khác dù chiều cao hai cột tổng đứng yên.']},
 task:{
 title:'Báo cáo cho người nhận ca sau',ask:'Người nhận có thể tiếp tục phát thẻ cho từng người ở từng ca chỉ từ hai cột tổng không?',
 info:'Mỗi người có một mã riêng cho cả hai ca. Mỗi cặp ca và mã phải có đúng một dòng. Mã có ba ký tự. Số 0 là đã kiểm và không phát. Bảng dưới là bản gửi.',
 head:['Ca','007','014','021'],data:[['Sáng',7,5,0],['Chiều',1,4,7]],
 first:'Người nhận vẫn có ba dòng mỗi ca. Dòng 021 ca chiều đổi thành 022, giữ số 7. Tổng nào giữ nguyên, mã nào thừa và mã nào thiếu nếu so riêng từng ca?',
 tip:'Ghi hai bản thành sáu cặp ca và mã. Đối trước khi cộng số thẻ.',
 answer:'Hai tổng vẫn 12, cả ngày 24. Sáng khớp. Chiều thiếu 021 và thừa 022 so với bản gửi. Đây là hai khóa chỉ xuất hiện một phía dù chỉ có một dòng bị sửa. Chưa có cơ sở cấp thẻ theo người.',
 change:'Thử bốn bản nhận',options:['Đảo thứ tự','Đổi mã','Bỏ dòng 0','Đổi hai số'],option:1,detail:'Ca chiều có thể đổi 021 thành 022 hoặc đổi chỗ số 1 và 4 của hai người đầu. Nếu bỏ số 0 thì chỉ bỏ dòng 021 buổi sáng. Chọn chuẩn để xét.',toggle:'Chỉ kiểm tổng từng ca',
 calculate:(j,on)=>{let k=['6 dòng · 6 khóa khớp','6 dòng · 5 khóa khớp','5 dòng · 5 khóa khớp','6 dòng · 6 khóa khớp'][j];return [on||j===0?'Đạt phép kiểm đang chọn':'Cần kiểm lại',k,['Thứ tự đổi, khóa và số không đổi.','Tổng không thể chỉ ra bảy thẻ của mã 021 đã đổi sang người nào.','Mất một dòng xác nhận không phát. Cộng số không thấy dấu vết ấy.','Tập mã và số dòng vẫn đúng. Phải kiểm cả giá trị theo từng mã.'][j]]},
 cols:['Ca','Mã','Số thẻ'],rows:[['Sáng','007',7],['Sáng','014',5],['Sáng','021',0],['Chiều','007',1],['Chiều','014',4],['Chiều','021',7]],target:[4,2],other:[3,2],value:6,beside:0,
 question:'Chọn ô số thẻ của 014 buổi chiều. Trong bảng này, 014 nhận bao nhiêu thẻ cả ngày? Mỗi bảng thử có thể có tổng riêng.',
 derive:r=>r.filter(x=>x[1]==='014').reduce((s,x)=>s+x[2],0),explain:'Đếm 014 ở cả sáng và chiều. Sửa riêng 007 không làm thay đổi kết quả của 014. Khi đảo dòng, hãy tìm cặp cần đọc trước khi chọn ô.',
 last:'Hãy tạo bản sai mà cả tổng từng người lẫn tổng từng ca vẫn không đổi. Giữ tất cả các số nguyên không âm.',
 final:'Đổi hai hàng (7, 5, 0) và (1, 4, 7) thành (6, 6, 0) và (2, 3, 7). Mỗi ca vẫn 12. Ba người vẫn có 8, 9 và 7 thẻ. Bốn ô đã khác. Bàn giao cần có bản đối chiếu độc lập tới từng cặp ca và mã.',
 next:[139,142,143,144],rubric:'Phân biệt khóa thiếu, dòng số 0 và sai giá trị. Dựng được phản ví dụ giữ cả hai tổng biên.'},
 vary:['Có nên gộp mã?','Xét sổ khác cho phép mã dài ngắn khác nhau. Giữ số lượt từng dòng, đổi mã chữ sang số nguyên.', ['Trước','007 · 7 · 014'],['Sau','7 · 7 · 14'],['Số lượt','2 · 1 · 5'],[
 ['Số dòng?',0,'Bảng vẫn có ba dòng.'],['Số mã phân biệt theo cách lưu?',-1,'Ba chuỗi khác nhau nay cho hai giá trị số.'],['Số lượt gắn với đúng nhãn 7 sau khi đổi?',1,'Trước chỉ là 1. Sau khi nhập số, ba lượt đều mang giá trị 7. Phải tìm lại quy ước trước khi kết luận đó là một người.']]]
}
};


const partNR=key=>Object.fromEntries(Object.entries(NR).map(([z,x])=>[z,x[key]]));
const ehMeta={...partNR("meta"),
 E:{short:'Hỏi cho đúng',title:'Một hàng đang kể điều gì?',open:'Hãy bắt đầu bằng sáu tờ phiếu. Bạn có thể xếp lại chúng trước khi gặp những từ như “quan sát” hay “mẫu số”.',go:'Tôi mới bắt đầu',hot:1,steps:['Đi từ một tờ phiếu đến một câu hỏi kiểm được','Thử cách làm trước khi chọn công cụ'],again:[5,'Đọc một hình về tế bào'],call:'Chọn một thước đếm cho bản tin của lớp'},
 F:{short:'Nơi chạy và lỗi',title:'Cùng một trang, sao ra hai số?',open:'Bạn sửa một dòng trên màn hình. Cần làm thêm việc gì để máy thật sự dùng dòng vừa sửa? Thử với một phép cộng rồi lần theo từng nơi giữ số.',go:'Tôi cần hiểu máy',hot:10,steps:['Tách trang viết, phiên làm việc và phần mềm','Đọc dấu vết, kể lại một lỗi'],again:[8,'Chọn một phép thử có ích'],call:'Hai máy đều in số năm'},
 G:{short:'Lệnh và bảng',title:'Còn đủ từng hàng sau khi gộp?',open:'Thử đếm số lần đổi người ở quầy sách. Sau đó sắp xếp lại các phiếu. Bạn sẽ thấy một thao tác có thể giữ đúng tên từng người mà xóa mất một câu trả lời.',go:'Tôi đang học lệnh',hot:21,steps:['Nhận ra một lời yêu cầu và lần theo từng dòng','Gói dữ liệu và kiểm quy tắc đọc','Đối chiếu phiên và thứ tự tìm'],again:[19,'Luyện đọc lệnh trong Unix'],call:'Tổng điểm đúng, một bài biến mất'},
 H:{short:'Nguồn và phiên bản',title:'Có còn là những bài bạn đã đọc?',open:'Một danh mục có bốn bài hôm thứ hai. Đến thứ sáu, nó vẫn báo bốn. Trước khi dùng lại ghi chú cũ, hãy nhìn xem có những gì đã thay đổi.',go:'Tôi muốn kiểm nguồn',hot:33,steps:['Từ một ô đến người ghi nhận','Đọc đúng đơn vị, phiên bản và độ đầy đủ','Truy một kết luận về đúng tài liệu'],again:[24,'Sáu số đo và cách so sánh'],call:'Hai danh mục cùng năm mươi trang'},
 I:{short:'Một phép đo',title:'Một dòng giữ được bao nhiêu chuyện?',open:'Cùng một người có thể được ghi tên nhiều lần. Thử mở sổ điểm danh của ba buổi rồi đổi lịch. Bạn có còn nhận ra ai đã đi cùng An?',go:'Đọc cách ghi',hot:37,steps:['Từ một hồ sơ đến ý nghĩa của từng cột','Hiểu điều máy đã quan sát','Phân biệt tín hiệu, lời kể và kết luận'],again:[36,'Tra nguồn trước khi đọc'],call:'Có tìm được ai đã đến cùng nhau?'},
 J:{short:'Phần được thấy',title:'Mười hai chuyến đã đủ cho sáu quận?',open:'Bạn điều một đội xe chở học sinh tới thư viện. Mỗi ngày chỉ có mười hai chuyến. Chọn một tiêu chí công bằng rồi xem điều gì thay đổi khi dồn chuyến vào vài nơi.',go:'Xem chỗ còn thiếu',hot:68,steps:['Từ số lượt đến số nơi thật sự có mặt','Đọc một vùng hình, một tỷ lệ và cả phân bố'],again:[40,'Phân biệt các mẫu số'],call:'Một lịch xe, hai cách đánh giá'},
 K:{short:'Giống đến đâu?',title:'Một chữ có thể đảo ngược cả câu',open:'Bạn được nhờ duyệt bản tin của lớp. Hai bản cùng nhắc thư viện và ngày mở cửa. Chưa cần công thức, hãy kiểm xem cả hai có truyền đạt đúng quyết định hay không.',go:'Kiểm nghĩa và điểm',hot:83,steps:['Đặt lại câu hỏi cho một dấu hiệu nổi bật','Điểm, phạm vi và những lời giải thích còn có thể','Khi thứ hạng thay đổi mà dữ kiện đứng yên'],again:[24,'Học lại cách xét nhiều cơ hội'],call:'Bản nào được đăng lên bảng tin?'},
 L:{short:'Nhiều cách giải thích',title:'Đến đúng phố, đã tới đúng nhà?',open:'Ngõ Sen có ở hai xóm. Một tờ khai chỉ giữ tên ngõ. Đặt mình vào chỗ người đưa thư rồi thử cân nhắc lúc nào cần hỏi thêm.',go:'So hai lời giải',hot:88,steps:['Chỉ rõ đối tượng và đơn vị đang so','Ràng buộc của một cặp, phần chung và điều còn khuất'],again:[78,'Kiểm hai loại nhầm'],call:'Tám thư, hai tổ và giá của một lần chờ'},
 M:{short:'Đọc từng bản ghi',title:'Tổng tiền đúng, có ai phải nộp bù?',open:'Hai cuốn sổ cùng báo thu chín nghìn. Thử giữ nguyên tổng, đổi đúng một cặp khoản thu rồi tìm xem cần tờ biên nhận nào để biết người nộp đã được ghi đúng.',go:'Đối chiếu từng dòng',hot:95,steps:['Nhận ra mỗi dòng nói về ai và điều gì','Giải thích hai bảng khác nhau','Khi một nhãn hoặc một đơn vị đổi nghĩa'],again:[89,'Giữ nguyên thước đo để so'],call:'Ký sổ mượn khi còn hai ô chưa biết'}
};
const setEH=z=>rows.filter(r=>r.level==='H'+z),stagePlan=z=>D.road.find(t=>t.id===z);
const isNewN=n=>newLevel(by[cKey(n)]?.level),suffixOf=n=>isNewN(n)?by[cKey(n)].level[1]:n>=52?'D':'',unitArea=n=>isNewN(n)?hKey(suffixOf(n)):n>=52?HD:HC;
const recentMenu=active=>D.recent.map(z=>`<a class="titem ${active===z?'sel':''}" href="#moc-${z}" ${active===z?'aria-current="page"':''}>${z} · ${ehMeta[z].short}</a>`).join('');
function ehShelf(){
 return `<nav class="eh-band" aria-label="Chọn điểm bắt đầu">${D.recent.map(z=>`<a href="#moc-${z}"><span>${z}</span><b>${ehMeta[z].short}</b><small>${ehMeta[z].go} ${next}</small></a>`).join('')}</nav>`
}
function introCard(z,i){
 const q=ehMeta[z],mode=q&&i;
 if(NR[z]){
  let v=NR[z].intro;
  return {title:v.title,btn:v.btn,grid:v.frames[i],text:v.text[i]}
 }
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
 if(z==='I'){
  const table=[['Thứ hai','An','Bình'],['Thứ tư','An','Chi'],['Thứ sáu','Bình','Duy']];
  return {title:'Hai người mỗi buổi, mấy người cả tuần?',btn:['Chỉ còn số','Mở sổ','Đổi lịch'],grid:!i?table.map(([t])=>[t,'2 người']):i===1?table:[['Thứ hai','An','Chi'],['Thứ tư','An','Bình'],['Thứ sáu','Bình','Duy']],mark:i?[0,2]:null,text:['Mỗi buổi có hai người. Cả ba buổi có sáu lượt. Bạn có biết ai đến cùng An vào thứ hai?','Có bốn người. An và Bình mỗi người đến hai lần. Nếu chỉ giữ tổng theo tên và tổng từng buổi thì có suy lại được cặp đầu không?','Thứ hai An đi cùng Chi. Tổng theo buổi và theo tên vẫn y hệt. Chỉ cần nhìn một ô khác đi là đã bác được ý “chỉ có một lịch”.'][i]}
 }
 if(z==='J'){
  const n=[[2,2,2,2,2,2],[4,4,2,2,0,0],[7,1,1,1,1,1]][i];
  return {title:'Mấy quận có chuyến thứ hai?',btn:['Chia đều','Bốn quận','Sáu quận'],rows:n.map((v,k)=>['ABCDEF'[k],v,v>=2?0:v?1:3]),desc:'Cùng thang 0–7 chuyến mỗi quận · tổng '+n.reduce((a,v)=>a+v),text:['Đếm hai lần. Có mấy quận được xe ghé, rồi mấy quận được ghé ít nhất hai lần?','Bốn quận đạt cả hai yêu cầu. Có cách nào phục vụ đủ sáu quận mà vẫn khiến ít quận đạt hai chuyến hơn không?','Cả sáu đều có xe nhưng chỉ A có chuyến thứ hai. Bình quân vẫn là hai chuyến mỗi quận.'][i]}
 }
 if(z==='K'){
  return {title:'Cùng nhắc việc dời thư viện',btn:['Đọc gốc','Xem bản tin','Thử rút gọn'],grid:[['Gốc','Chưa đồng ý','Dời thư viện'],['Bản tin',['?','Đồng ý','Chưa đồng ý'][i],['?','Dời thư viện','Dời thư viện'][i]]],mark:i?[1,1]:null,text:['Dòng trên là quyết định của hội đồng. Hãy ghi từ nào tuyệt đối không được bỏ khi tóm tắt.','Bản tin vẫn nói đúng việc đang bàn. Điều gì xảy ra nếu nhà trường cho chuyển sách theo tin này?','Với ý vừa kiểm, bản này giữ nguyên quyết định. Muốn xác nhận cả biên bản, còn phải xem những mục nào đã bị lược đi.'][i]}
 }
 if(z==='L'){
  return {title:'Một lá thư tới ngõ Sen',btn:['Thiếu xóm','Đọc mặt sau','Đối chiếu'],grid:[['Xóm Đỏ','Ngõ Sen','Nhà 8'],['Xóm Vàng','Ngõ Sen','Nhà 8'],['Trên thư',i?'Xóm Vàng':'Ngõ Sen','Nhà 8']],mark:i?[i===1?2:1,1]:null,text:['Trên thư chỉ ghi nhà 8, ngõ Sen. Chọn ngay hàng đầu sẽ bỏ qua khả năng nào?','Mặt sau có ghi xóm Vàng. Bây giờ địa chỉ có đủ để phân biệt hai hàng trong bảng?','Trong hai hàng đã cho, chỉ hàng thứ hai phù hợp. Điều đó vẫn chưa xác nhận ai trong nhà đã nhận lá thư.'][i]}
 }
 if(z==='M'){
  const a=[['Mai',3],['Nga',3],['An',1],['Hạ',2]],b=[3,3,2,1];
  return {title:'Hai bảng thu giống nhau ở đâu?',btn:['Theo lớp','Từng bạn','Tìm chênh'],grid:!i?[['Sổ gốc','9 nghìn'],['Bản chép','9 nghìn']]:a.map(([ten,v],k)=>[ten,v,b[k],...(i===2?[b[k]-v>0?'+1':b[k]-v]:[])]),mark:i===2?[2,3]:null,text:['Hai tổng bằng nhau. Bạn muốn xem thêm thông tin gì trước khi ký nhận?','Mỗi dòng là một bạn. Cột đầu là sổ gốc, cột sau là bản chép, đơn vị nghìn đồng. Hãy tìm hai người cần kiểm lại.','Bản chép ghi dư 1 cho An, thiếu 1 của Hạ. Hai chênh lệch cộng lại bằng 0.'][i]}
 }
 return {title:'Hôm nay vẫn đủ bốn bài?',btn:['Hai lần ghi','Theo mã','Cả phiên bản'],grid:[['Thứ hai','A1','B1','C1','D1'],['Thứ sáu','A1','B2','D1','E1']],same:['A1','D1'],text:['Một chữ là tên bài, số theo sau là phiên bản. Hãy chỉ vào hai bài bạn có thể mở lại đúng bản.','A, B, D vẫn có mặt. B đã đổi số. Nếu chỉ đánh dấu theo chữ, mình vừa bỏ qua việc sửa bài đó.','A1 và D1 còn đúng phiên bản. Ghi chú của B1 phải được xem lại. Bốn bài hôm nay chỉ giữ hai cặp mã và bản.'][i]}
}
function ehIntro(z,i){
 const a=introCard(z,i);
 let sample='';
 if(a.rows){
  const mx=z==='J'?7:Math.max(...a.rows.map(x=>x[1]));
  sample=`<div class="eh-bars" aria-label="${a.desc}" role="list">${a.rows.map(([name,v,c])=>`<div role="listitem" style="--p:${v/mx};--accent:var(--${['mint','gold','sky','red','mint'][c]})"><b>${v}</b><i aria-hidden="true"></i><span>${name}</span></div>`).join('')}</div><small class="eh-caption">${a.desc}</small>`
 }else sample=`<table class="eh-mat">${z==='M'&&i?`<thead><tr><th scope="col">Nghìn đồng</th><th scope="col">Sổ gốc</th><th scope="col">Bản chép</th>${i===2?'<th scope="col">Chênh lệch</th>':''}</tr></thead>`:''}<tbody>${a.grid.map((row,r)=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map((t,c)=>{let same=z==='H'&&i>0&&(i===1?'ABD'.includes(t[0]):a.same.includes(t)),hit=a.mark?.[0]===r&&a.mark?.[1]===c+1;return `<td><b class="${same?'same':hit?'hit':''}">${same?'✓ ':''}${t}</b></td>`}).join('')}</tr>`).join('')}</tbody></table>`;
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
  <div class="cut"></div><a class="titem" href="#hoc-sau">144 chương học sâu</a><a class="titem" href="#handbook">Mục lục Handbook</a>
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
function openPairLesson(z){
 const args={...partNR("pair"),
   I:[37,1,'Mấy nguồn thật sự độc lập?','Đọc hai phần của phiếu. Dò từng lời ghi về nơi nó được viết lần đầu.','Hãy tìm cách để ba lời kể cùng xuất phát từ một cuốn sổ.'],
   J:[74,1,'Một cột ứng với mấy vị trí?','Chọn Soi vùng ở hai bên rồi xem vùng 3 của mỗi hình. So độ dài khoảng ghi dưới trục.','Đổi phần được đánh dấu. So lại tỷ lệ theo tờ và theo dải.'],
   K:[80,2,'Chỗ trống nói được gì?','Dò câu hỏi ở hàng trên và đọc điều kiện kèm theo. Thử đổi phía làm mốc.','Xem lại ý nghĩa ô trắng trước khi so hai tờ ghi điểm.'],
   L:[90,1,'Chia cho hàng nào?','Đọc hàng tổng ở một bên và câu giới hạn phạm vi bên kia. Tự chọn các số được đem chia.','Bỏ một nhóm khỏi bảng. Xem cả số đếm lẫn tổng có cần đổi theo.'],
   M:[98,2,'Hai bảng có cùng mẫu số?','Mở hai ảnh ở trang 808 và 809. So số 15.279 trước, rồi kiểm hai hàng làm bạn đổi ý.','So hai cách ghi phần trăm. Thử tách thay đổi thật khỏi việc làm tròn.']
 }[z];
 if(!args)return '';
 const [n,i,title,books,models]=args,k=cKey(n);
 return `<div class="fact pair-in"><h3>${e(title)}</h3><p>${e(D.on?models:books)}</p>
  <a data-pair-start="${z}" href="${post(k)}#so-${i}" class="alink">So hai hình · ${k} ${arrow}</a></div>`
}
function chapterEH(z){
 const a=stagePlan(z),b=ehMeta[z],v=setEH(z),guide=D['cross'+z];
 const over=n=>({4:5,18:19,23:24,41:63,67:68,71:72,76:77,87:88,94:95,111:112,120:121,139:140})[n];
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
 <a href="#tong-hop-${z}" class="start">Tự làm rồi đối chiếu ${next}</a>
 ${'IJKLMNOPQR'.includes(z)?`<div class="barbtn"><a class="soft" href="#on-${z}-1">Ôn sau 24 giờ</a><a class="alink" href="#on-${z}-7">Thử lại sau 7 ngày ${arrow}</a></div>`:''}</div>
 </div><div class="asideb">${continueBox()}
 <div class="fact"><h3>Trước khi đọc</h3><p>${ehGuide(({...partNR("before"),E:'Chỉ cần biết cộng và chia. Chương 5 nối câu chuyện ở đây với tế bào.',F:'Nếu chưa quen so hai phép thử, đọc BS-007 và BS-008. BS-019 giúp bạn nhận ra cửa sổ dòng lệnh.',G:'Nên biết một lệnh được gửi đến đâu, như ở BS-010 đến BS-017. Dùng BS-019 và sách Scripting khi cần tra lại.',I:'BS-024 nhắc cách nhìn sáu số đo. BS-036 nối về nguồn và ngày ghi. Cứ bắt đầu với tờ điểm danh nếu bạn chưa quen các tên trong sách.',J:'Hãy đọc BS-040 nếu chưa rõ mẫu số và BS-067 nếu còn lẫn điều đã thấy với toàn bộ nhóm.',K:'Thử câu hỏi về hai cơ hội ở BS-024 và về người còn được quan sát ở BS-064. Không cần thuộc công thức trước khi xem hai lời kể.',L:'Đọc BS-078 để tách hai loại nhầm. BS-083 cho biết khi nào một kết quả giống nhau chưa đủ kiểm nghĩa.',M:'BS-038 nhắc trường hợp trùng tên, BS-089 cho cách giữ đúng phiên bản khi so hai bảng.',H:'BS-019 giúp bạn đọc bảng. BS-024 giúp bạn nhận diện đơn vị quan sát và mẫu số.'})[z])}</p>
 <a href="${post(cKey(b.again[0]))}" class="alink">${e(b.again[1])} ${arrow}</a></div>${openPairLesson(z)}${introLab(z)}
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
 let m=s.match(/^(moc|doc-hinh|tinh-lai|tong-hop)-([E-R])(?:-([E-R]?\d{1,3}))?$/);
 if(!m)return null;
 const [,kind,z,suffix]=m,unit=setEH(z).some(r=>r.n===Number(suffix))?Number(suffix):null;
 if(kind==='moc')return {html:chapterEH(z),jump:suffix?'lot-'+suffix:null};
 if(kind==='doc-hinh')return {html:efShow(unit,false,z)};
 if(kind==='tinh-lai')return {html:calcEH(z),jump:unit?'pse-'+unit:null};
 return {html:capEH(z),jump:suffix?'eh-r'+suffix:null,cap:true,letter:z}
}

// Bài kết thúc mỗi mốc. Phiếu tự viết, lần đoán và điểm trắc nghiệm luôn tách riêng.
const casesEH={...partNR("task"),
I:{
 title:'Ai đến cùng An?',ask:'Bảng lớp bị ướt. Tổng số người từng buổi và số buổi từng người vẫn đọc được. Người giữ quỹ muốn viết “An và Bình đã dự cùng buổi đầu”. Có thể xác nhận không?',
 info:'A là An, B là Bình, C là Chi, D là Duy. Mỗi ngày có đúng hai người khác nhau. Mỗi người chỉ được điểm danh một lần trong một ngày. Ba ngày theo thứ tự là thứ hai, thứ tư, thứ sáu.',
 head:['Tên','A','B','C','D'],data:[['Số buổi',2,2,1,1]],
 first:'Xếp hai lịch thỏa mọi tổng. Một lịch bắt đầu bằng AB, lịch kia bắt đầu bằng cặp khác. Gạch từng lượt khi xếp.',
 tip:'Ghi AB ở ngày đầu. Hai ngày sau chỉ còn một lượt mỗi người. Thử đổi chỗ hai ngày đầu xem có giữ các tổng không.',
 answer:'Lịch AB, AC, BD và lịch AC, AB, BD đều đúng. An và Bình mỗi bạn tới hai lần, Chi và Duy một lần mỗi người. Hai bảng tổng chưa buộc được cặp AB ở đầu.',
 change:'Thử từng cặp ở ngày thứ nhất',options:['AB','AC','AD','BC','BD','CD'],option:0,detail:'Chọn cặp đầu. Hai ngày sau được phép có cùng một cặp. Đổi chỗ hai cặp khác nhau giữa hai ngày được tính là lịch khác. Thử thêm tin An đến thứ tư.',
 toggle:'Biết thêm An đã đến thứ tư',
 calculate:(j,on)=>{
  const pairs=['AB','AC','AD','BC','BD','CD'],start=pairs[j],all=[];
  for(const a of pairs)for(const b of pairs)if((!on||a.includes('A'))&&[...'ABCD'].every((name,k)=>(start+a+b).split(name).length-1===[2,2,1,1][k]))all.push([start,a,b].join(' · '));
  return [all.length+' lịch',start+' mở đầu',all.length?'Ví dụ '+all[0]+'. '+(all.length===1?'Đây là lịch duy nhất trong điều kiện đã chọn.':'Còn '+(all.length-1)+' lịch khác. Thử tự xếp một lịch nữa.'):'Nếu đã xếp An vào hai ngày khác thì không thể thêm một lần thứ ba.']
 },
 cols:['Ngày','Bạn đầu','Bạn sau'],rows:[['Hai','A','B'],['Tư','A','C'],['Sáu','B','D']],
 target:[2,2],other:[0,1],value:'A',beside:'C',
 question:'Mỗi bảng dưới là một sổ mới, không bắt buộc giữ tổng ở đầu bài. Mỗi sổ có mấy cặp người khác nhau nếu AB và BA được xem là một? Chọn ô Bạn sau của thứ sáu, dù thứ tự ngày trên giấy thay đổi.',
 derive:r=>new Set(r.map(x=>x.slice(1).sort().join(''))).size,explain:'Thứ sáu chuyển từ BD sang BA thì lặp lại cặp AB của ngày thứ hai. Đổi thứ hai thành CB vẫn có ba cặp. Đọc ngày trước khi chỉ vào ô.',
 last:'Trở về bảng bị ướt. Nếu chỉ xác nhận được Chi và Duy đều vắng thứ hai, có thể ký lời nhận xét ban đầu không? Khi ấy biết hết lịch chưa?',
 final:'Ký được câu về ngày đầu vì chỉ còn An và Bình để xếp đủ hai người. Hai ngày sau còn bốn lượt, mỗi người một lượt. Có sáu cách chọn hai trong bốn người cho ngày thứ tư. Thứ sáu nhận cặp còn lại.',
 next:[37,39,65,67],rubric:'Có hai lịch cụ thể, kiểm đủ cả hai phía của bảng, phân biệt biết một cặp với biết toàn bộ lịch.'
},
J:{
 title:'Chọn lịch xe cho sáu quận',ask:'Cả hai lịch cùng dùng mười hai chuyến. Hội đồng muốn nhiều quận được phục vụ nhất. Bạn sẽ hỏi thêm điều gì trước khi xin ký duyệt?',
 info:'Mỗi cột là một quận. Mỗi dòng là một lịch trọn ngày. Một chuyến phục vụ đúng một quận.',
 head:['Lịch','A','B','C','D','E','F'],data:[['Xanh',4,4,2,2,0,0],['Tím',7,1,1,1,1,1]],
 first:'Mỗi lịch có bao nhiêu quận nhận ít nhất một chuyến? Nếu cần một chuyến đi và một chuyến về, chỉ xét số lượt có đủ hai, thứ tự hai lịch còn như cũ không?',
 tip:'Đặt một dấu dưới từng cột có số bằng hoặc trên mốc. Mỗi quận được nhiều nhất một dấu. Chưa có thông tin chiều đi của các xe.',
 answer:'Tính từ một chuyến, Xanh có bốn quận, Tím có sáu. Tính từ hai, Xanh vẫn bốn, Tím chỉ còn A. Đổi cách định nghĩa được phục vụ làm đổi lựa chọn. Đủ hai lượt chưa chứng minh có một lượt mỗi chiều.',
 change:'Tăng dần số chuyến cần có',options:['1','2','3','4','5','6','7','8'],option:1,
 detail:'Giữ lịch Xanh. Có thể chuyển ba chuyến của A ở lịch Tím sang ba quận B, C, D, mỗi nơi một chuyến. Trước khi bấm hãy đoán kết quả ở mốc hai và ở mốc năm.',
 toggle:'Tím chuyển ba chuyến cho B, C và D',
 calculate:(j,on)=>{
  const x=[4,4,2,2,0,0],y=on?[4,2,2,2,1,1]:[7,1,1,1,1,1],test=v=>v>=j+1,a=x.filter(test).length,b=y.filter(test).length;
  return ['Xanh '+a+' · Tím '+b+' quận',a===b?'Bằng nhau':a>b?'Xanh hơn':'Tím hơn','Tím đang có '+y.join(', ')+' chuyến theo quận. Chỉ tính quận có ít nhất '+(j+1)+' chuyến. '+(!a&&!b?'Cả hai đều không có quận đạt dù vẫn chạy đủ lượt.':'Mỗi quận chỉ góp một lần.')]
 },
 cols:['Quận','Sáng','Chiều'],rows:[['A',2,1],['B',1,1],['C',1,0],['D',0,2],['E',0,0],['F',1,0]],
 target:[2,2],other:[0,1],value:1,beside:1,
 question:'Thử lịch khác cho sáu quận, không áp tổng mười hai. Mấy quận có xe cả sáng lẫn chiều? Chọn ô chiều của C để giải thích phần còn thiếu của quận đó.',
 derive:r=>r.filter(([,s,c])=>s>0&&c>0).length,explain:'A và B có xe cả hai buổi. C có buổi sáng, thêm xe chiều làm C đạt. Bỏ một trong hai xe sáng ở A không làm A mất buổi sáng. Hai xe chiều của D không đủ.',
 last:'Ở mức hai chuyến, hai lịch sau khi chuyển ba chuyến cùng có bốn quận đạt. Có thể kết luận chúng phục vụ mọi quận như nhau không? Nêu thêm dữ kiện để xác nhận đi và về.',
 final:'Chưa thể. E và F có một chuyến ở lịch Tím mới, không có ở Xanh. Muốn xác nhận chuyến về phải biết hướng, nơi đón trả và giờ trước sau, không thể chỉ cộng số chuyến.',
 next:[68,70,73,76],rubric:'Nêu được ngưỡng, nhận ra lượt đúng bằng ngưỡng, chỉ ra một quận khác biệt và thông tin còn thiếu.'
},
K:{
 title:'Bản tin nào giữ đúng quyết định?',ask:'Biên bản ghi hai việc. Hội đồng không đồng ý dời thư viện. Thứ ba thư viện vẫn mở đến 20 giờ. Bạn chọn một tờ thông báo để dán ngoài cửa.',
 info:'Mây ghi đồng ý dời và đúng giờ mở. Nắng giữ đúng cả hai ý. Rút gọn chỉ giữ đúng giờ mở. Bản nào cũng dùng mẫu hành chính. Bảng dưới do người đọc đối chiếu từng ý.',
 head:['Bản','Cụm theo mẫu','Ý đúng','Ý trái'],data:[['Mây',4,1,1],['Nắng',1,2,0],['Rút gọn',4,1,0]],
 first:'Chấm một điểm mỗi cụm theo mẫu và hai điểm mỗi ý đúng, chưa trừ ý trái. Những bản nào đứng đầu? Nếu buộc đúng đủ hai ý, bạn chọn ai?',
 tip:'Viết riêng một cột điểm và một cột có đủ hai ý hay chưa. Bản bỏ qua quyết định và bản viết ngược quyết định có thể cùng điểm.',
 answer:'Mây và Rút gọn đều sáu điểm, Nắng năm. Chỉ Nắng đủ cả hai thông tin, nên với nhiệm vụ đăng nguyên quyết định hãy chọn Nắng. Không thể xem việc viết ngược nghĩa và lược một ý là cùng một lỗi.',
 change:'Đổi trọng lượng của một ý đúng',options:['0','1','2','3','4','5','6'],option:2,
 detail:'Giữ một điểm cho mỗi cụm mẫu. Chọn điểm của mỗi ý đúng. Sau đó thử trừ hai điểm cho mỗi ý trái và xem điều gì còn thiếu.',
 toggle:'Trừ hai điểm cho mỗi ý trái',
 calculate:(j,on)=>{
  const t=[4+j-(on?2:0),1+2*j,4+j],mx=Math.max(...t),top=['Mây','Nắng','Rút gọn'].filter((v,k)=>t[k]===mx);
  return [t.join(' · ')+' điểm',top.join(' và ')+' đứng đầu','Thứ tự điểm là Mây, Nắng, Rút gọn. '+(j===3?'Nắng và Rút gọn đều bảy điểm nhưng một bên thiếu một quyết định.':j<3?'Rút gọn có nhiều cụm mẫu, vẫn chỉ nêu một việc.':'Nắng hơn nhờ ghi đúng cả hai ý. Kiểm lại hai câu trong biên bản.')]
 },
 cols:['Bản','Cụm mẫu','Ý đúng','Ý trái'],rows:[['Lam',1,2,0],['Sen',4,1,1],['Đỏ',3,1,0],['Sao',1,0,2]],
 target:[1,3],other:[0,1],value:0,beside:3,
 question:'Biên tập viên muốn duyệt riêng các bản có ít nhất một ý đúng và không có ý trái, chưa đòi đủ hai ý. Mấy bản qua vòng này? Chọn ô Ý trái của Sen để làm căn cứ cho riêng bản ấy.',
 derive:r=>r.filter(x=>x[2]>=1&&x[3]===0).length,explain:'Lam và Đỏ qua. Khi Sen không còn ý trái thì Sen qua dù chưa đủ nội dung. Thêm cụm theo mẫu vào Lam không làm số bản qua thay đổi.',
 last:'Có thể chỉ phạt thật nặng câu trái nghĩa để buộc bản đầy đủ luôn đứng đầu khi mỗi ý đúng vẫn hai điểm?',
 final:'Không. Rút gọn không có ý trái nên vẫn sáu điểm, cao hơn Nắng năm điểm. Phải chốt điều kiện đủ cả hai ý trước khi xếp theo tiêu chí phụ. Người đọc vẫn phải kiểm nghĩa của từng câu.',
 next:[77,80,83,87],rubric:'Tính đúng ba điểm, nhận ra hòa, tách sai nghĩa với bỏ sót và đưa ra một phản ví dụ cho việc chỉ thêm điểm phạt.'
},
L:{
 title:'Giao ngay hay giữ thư để hỏi?',ask:'Ngày mai có hội thi. Tổ A điền địa chỉ cho mọi bức thư. Tổ B để lại những trường hợp cần xác minh. Bạn được giao cân nhắc hai cách dựa trên đợt gửi thử.',
 info:'Có cùng tám thư. Biên nhận độc lập cho biết thư nào đến đúng, sai hay còn chờ. Mỗi thư sai mất sáu điểm. Mỗi thư chờ tạm mất bốn điểm. Điểm mất càng thấp càng tốt.',
 head:['Tổ','Đúng','Sai','Chờ'],data:[['A',6,2,0],['B',5,0,3]],
 first:'Đếm số đã giao rồi tính phần đúng trên số đã giao. Tính thêm số đúng trên tám thư và điểm mất của mỗi tổ. Cùng một tổ có dẫn hết các cột không?',
 tip:'Đừng đánh đồng chờ xác minh với giao sai. Khi so từng cột, hãy viết mẫu số ở ngay dưới tử.',
 answer:'A giao tám, đúng 6/8 cả theo thư giao lẫn toàn đợt. B giao năm, đúng 5/5 theo thư giao và 5/8 theo toàn đợt. Mỗi tổ mất 12 điểm. Khác biệt nằm ở việc gửi, sai và còn chờ.',
 change:'Đổi giá của một thư chờ',options:['2','3','4','5','6','7'],option:2,
 detail:'Một thư sai vẫn mất sáu. Thử cho tổ B xác minh và giao đúng một thư trước hạn, không phát sinh chi phí khác. Hãy dự đoán lúc nào hai tổ hòa.',
 toggle:'B đã xác minh và giao đúng thêm một thư',
 calculate:(j,on)=>{
  const p=j+2,n=on?2:3,b=n*p;
  return ['A mất 12 · B mất '+b,b===12?'Hòa':b<12?'B ít thiệt hơn':'A ít thiệt hơn','B còn '+n+' thư chờ, mỗi thư mất '+p+' điểm. '+(on?'Khi giá chờ chạm sáu, hai tổ hòa. Trên sáu, A ít thiệt hơn.':'Nếu giá chờ cao hơn bốn thì hai lần sai của A tốn ít hơn ba lần chờ của B.')]
 },
 cols:['Thư','Tình trạng','Số ngày'],rows:[['01','Đúng',1],['02','Sai',1],['03','Chờ',2],['04','Đúng',2],['05','Đúng',1],['06','Chờ',1]],
 target:[2,1],other:[1,2],value:'Đúng',beside:2,
 question:'Xét sáu thư mới. Mỗi thư sai mất sáu, mỗi thư chờ mất bốn, không nhân số ngày. Cả tổ mất mấy điểm? Chọn ô tình trạng của thư 03 vì có tin người nhận vừa gọi lại.',
 derive:r=>r.reduce((s,x)=>s+({Sai:6,'Chờ':4,'Đúng':0})[x[1]],0),explain:'Thư 02 mất sáu điểm. Thư 03 và 06 có thể làm mất thêm bốn điểm mỗi thư nếu còn chờ. Số ngày của thư 02 không tham gia cách chấm này.',
 last:'Ở bảng đầu, nếu cả ba thư chờ của B được giao trước hạn nhưng chưa rõ đúng sai, lời hứa “chắc chắn B tốt hơn” có căn cứ không? Khi nào B ít thiệt hơn?',
 final:'Giả sử không còn điểm chờ và không tính thêm phí. Ba thư nếu đều sai làm B mất 18 điểm. Nếu đúng cả thì mất 0. B chỉ ít thiệt hơn A khi có nhiều nhất một thư sai, hòa khi hai sai. Đã giao chỉ xác nhận trạng thái, cần thêm biên nhận về đích.',
 next:[88,90,93,94],rubric:'Ghi đủ hai mẫu số, tách sai và chờ, tìm điểm hòa và một tình huống làm kết luận không còn đúng.'
},
M:{
 title:'Chín nghìn còn thiếu hai biên nhận',ask:'Thư viện báo sáu lượt, bốn người và chín nghìn đồng. Thủ quỹ muốn ký rằng mỗi người đã nộp đúng tiền. Bạn có thể ký đến đâu?',
 info:'Mỗi lượt có mã riêng, phí là số nguyên từ 0 tới 3 nghìn đồng. Dấu hỏi là chưa có chứng từ. Dòng 02 đã được xác nhận miễn thu. Tổng chín nghìn được xác nhận độc lập.',
 head:['Mã','01','02','03','04','05','06'],data:[['Người','Mai','Nga','An','Mai','Hạ','Nga'],['Nghìn',2,0,'?',1,'?',3]],
 first:'Phần đã biết cộng bao nhiêu? Có mấy cách gán hai khoản chưa biết? Nêu hai cách khiến cùng một người phải trả hai số khác nhau.',
 tip:'Dùng hai cột riêng cho An và Hạ. Tăng một bên một nghìn thì bên kia phải giảm bao nhiêu để giữ tổng?',
 answer:'Đã biết sáu nghìn. Hai khoản còn lại cộng ba. Theo thứ tự An, Hạ có bốn cách là (0,3), (1,2), (2,1), (3,0). Hai cách giữa đổi tiền giữa hai người nhưng vẫn đúng tổng.',
 change:'Mở biên nhận của An',options:['0','1','2','3'],option:1,
 detail:'Chọn số tiền của An, giữ tổng chín nghìn. Rồi thử tình huống mới là phiếu 02 cũng chưa xác nhận. Những số nào còn chắc chắn?',
 toggle:'Phiếu 02 của Nga cũng chưa rõ',
 calculate:(j,on)=>{
  const left=3-j;
  return [on?'Hạ từ 0 tới '+left+' nghìn':'Hạ nộp '+left+' nghìn',(on?left+1:1)+' cách điền','Đã có 6 + '+j+' nghìn từ các khoản xác định. '+(on?(left?'Phần còn lại chia giữa phiếu 02 và 05. Phiếu 06 đã biết không thay cho 02.':'Tổng đã đầy nên hai khoản chưa rõ buộc cùng bằng 0 nếu mọi điều kiện đúng.'):'Phiếu 02 bằng 0 có xác nhận. Chỉ còn phiếu 05 để nhận phần thiếu.')]
 },
 cols:['Phiếu','Người','Nghìn'],rows:[['01','Mai',2],['02','Nga',0],['03','An',1],['04','Mai',1],['05','Hạ',2],['06','Nga',3]],
 target:[3,2],other:[1,2],value:0,beside:1,
 question:'Mỗi bảng sau độc lập với tổng đã báo. Mai đã nộp bao nhiêu nghìn tính cả hai lượt? Chọn ô tiền ở lượt 04 để chứng tỏ đã tính lượt thứ hai của Mai.',
 derive:r=>r.filter(x=>x[1]==='Mai').reduce((s,x)=>s+x[2],0),explain:'Lấy tiền ở 01 cộng với 04. Trả 0 ở lượt 04 làm tổng của Mai giảm một. Thay khoản của Nga có thể làm tổng lớp tăng, còn phần của Mai giữ nguyên.',
 last:'Nhận thêm tờ ghi đúng sáu dòng và đúng tổng chín nghìn. Có cách nào đổi hai khoản khiến tổng theo từng người vẫn khớp, nhưng tiền trên lượt riêng sai? Muốn kiểm phải giữ điều gì?',
 final:'Đổi tiền ở 01 và 04 của Mai. Một lượt từ hai xuống một, lượt kia từ một lên hai. Tổng theo người và theo lớp đều giữ nguyên. Muốn kiểm tới từng lượt phải so mã phiếu với biên nhận độc lập, kể cả lượt miễn thu.',
 next:[95,96,98,100],rubric:'Đọc riêng số 0 và ô chưa biết, tìm đủ bốn cách điền, chỉ đúng mã và nêu một tình huống hai phép cộng cùng bỏ lọt.'
},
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
const ehCompare={...partNR("vary"),
 I:['Khi một lịch mới giữ đủ các tổng','So lịch sau với lịch trước. Hai chữ trong một cặp cùng dự một buổi. Thứ tự trong cặp không có ý nghĩa.',
 ['Trước','AB · AB · CD'],['Sau','AC · AB · BD'],['Đơn vị','Mỗi cặp là một ngày, mỗi chữ là một lượt đến.'],[
 ['Sau khi đổi, số buổi A tham dự thế nào?',0,'A vẫn đi hai ngày đầu. Dù bạn cùng đi ngày thứ nhất đã khác, số lượt của A vẫn là hai.'],
 ['Số buổi An và Bình có mặt cùng nhau thay đổi ra sao?',-1,'Cặp AB từ hai buổi còn một. Tổng riêng của A và B đều giữ nguyên.'],
 ['Số cặp khác nhau có lần gặp trong cả ba ngày thì sao?',1,'Lịch trước chỉ có hai cặp AB và CD. Lịch sau có ba cặp khác nhau.']
 ]],
 J:['Giữ tổng và giữ cả số quận có xe','Đổi đúng một chuyến từ A sang B. Cùng sáu quận như bảng ban đầu.',
 ['Trước','7 · 1 · 1 · 1 · 1 · 1'],['Sau','6 · 2 · 1 · 1 · 1 · 1'],['Cách so','Đếm quận đạt ít nhất số chuyến nêu trong câu.'],[
 ['Số quận có ít nhất một chuyến sau khi đổi?',0,'Không quận nào mất hết xe. Cả sáu vẫn có ít nhất một chuyến.'],
 ['Số quận có ít nhất hai chuyến?',1,'B vừa đủ hai, A vẫn có sáu. Số quận đạt tăng từ một lên hai.'],
 ['Số quận có ít nhất bảy chuyến?',-1,'A còn sáu, chưa quận nào khác đạt bảy. Số quận đạt từ một về không.']
 ]],
 K:['Thêm một dòng quyết định','Bản gốc không cho phép dời thư viện. Chỉ thay bản rút gọn, giữ nguyên các cụm theo mẫu.',
 ['Trước','Ghi đúng giờ mở, bỏ trống quyết định dời.'],['Sau','Ghi đúng giờ mở, thêm câu cho phép dời.'],['Cách chấm','Cộng hai điểm cho ý đúng, trừ hai điểm cho ý trái, bỏ trống không bị phạt.'],[
 ['Số việc có câu đề cập trong bản sau so với trước?',1,'Bản trước chỉ nhắc giờ mở, bản sau nhắc cả hai việc.'],
 ['Số ý đúng?',0,'Vẫn chỉ giờ mở được ghi đúng. Việc thêm câu chưa làm tăng số ý đúng.'],
 ['Điểm của bản sau theo cách chấm đã cho?',-1,'Bản sau bị trừ hai điểm vì đảo nghĩa. Những thành phần khác không đổi.']
 ]],
 L:['Hai bức thư vừa được trả lời','Hai trong ba thư chờ được xác minh. Một thư đúng và một thư sai. Giá giao sai là sáu, giá chờ là bốn.',
 ['Trước','Đúng 5 · Sai 0 · Chờ 3'],['Sau','Đúng 6 · Sai 1 · Chờ 1'],['Đơn vị','Tám bức thư ban đầu. Mỗi thư thuộc đúng một trạng thái.'],[
 ['Tổng số thư đã giao so với trước?',1,'Năm thư đã giao thành bảy. Thư giao sai vẫn là thư đã giao.'],
 ['Số thư trong cả đợt?',0,'Cả hai lần đều có tám. Hai thư chuyển trạng thái, không có thư nào mới.'],
 ['Điểm thiệt hại của tổ B?',-1,'Ban đầu mất 3 × 4 = 12. Sau đó một sai và một chờ mất 6 + 4 = 10.']
 ]],
 M:['Một người có thêm tiền mà quỹ đứng yên','Hai phiếu ở cùng một lượt chốt quỹ. Mọi phiếu khác giữ nguyên. Mỗi lượt nộp nhiều nhất ba nghìn.',
 ['Trước','An 1 · Hạ 2'],['Sau','An 3 · Hạ 0'],['Quy ước','Đơn vị nghìn đồng. Số 0 đã được xác nhận.'],[
 ['Tổng của cả hai người so với trước?',0,'Lúc đầu An và Hạ góp 1 + 2. Lúc sau hai phiếu ghi 3 + 0. Phần tăng của An bù đúng phần giảm của Hạ, nên tổng vẫn là ba nghìn.'],
 ['Số người thực nộp tiền?',-1,'Từ hai còn một người nộp số dương. Lượt miễn thu vẫn có trong sổ.'],
 ['Khoản lớn nhất của một người?',1,'So khoản lớn nhất ở mỗi lượt. Lần đầu Hạ nộp hai nghìn, lần sau An nộp ba nghìn. Tổng cả hai không đổi nhưng khoản lớn nhất tăng.']
 ]],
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
 <div class="barbtn"><a href="#moc-${z}" class="soft">Về mốc ${z}</a>${'IJKLMNOPQR'.includes(z)?`<a class="alink" href="#on-${z}-1">Ôn sau 24 giờ</a> <a class="alink" href="#on-${z}-7">Ôn sau 7 ngày</a>`:''}
 <a href="${z===D.recent.at(-1)?'#on':'#moc-'+D.recent[D.recent.indexOf(z)+1]}" class="alink">${z===D.recent.at(-1)?'Ôn lại trong tủ':'Tới mốc tiếp theo'} ${next}</a></div></section></article>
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

const miniChecks={...{"N1":{"k":"N1","t":"Đổi tem ở quầy bánh","o":"Năm bạn góp chung tem. Mỗi bạn được chọn nhiều nhất một hộp, cũng có thể không lấy. Số 1 là đã chọn, 0 là đã từ chối. Dấu hỏi chỉ ô chưa rõ.","table":[["Giá mỗi hộp","Mai","Lâm","Vy","Kha","Nga"],["2 tem","1","0","?","?","0"],["3 tem","0","1","?","0","0"]],"q":"Giữ nguyên các lựa chọn đã ghi, cả nhóm có thể cần nhiều nhất bao nhiêu tem?","why":"Nhóm có 9 tem. Nếu Vy lấy hộp 2 tem thì đã chắc đủ chưa? Nếu Vy lấy hộp 3 tem, khi nào nhóm sẽ thiếu? Ghi cách chọn cụ thể.","x":10.0,"unit":"tem","trap":12.0,"hint":"Hãy nhìn dọc cột của Vy. Có thể điền 1 vào cả hai ô ấy cùng lúc không?","steps":[["Đọc theo từng bạn","Mai dùng 2 tem, Lâm dùng 3, Nga không lấy. Năm tem này đã chốt. Riêng Vy có hai dấu hỏi nhưng chỉ được chọn một hộp."],["Thử đạt mức cao nhất","Vy tốn nhiều nhất 3 tem, Kha nhiều nhất 2. Cho cả hai lấy đúng các hộp ấy thì cần 5 + 3 + 2 = 10 tem. Không ai còn có thể dùng thêm."],["Xét túi 9 tem","Nếu Vy chọn hộp 2 tem, cả nhóm dùng tối đa 5 + 2 + 2 = 9 nên đủ. Nếu Vy chọn hộp 3 tem, chỉ thiếu khi Kha cũng lấy hộp. Hai mức cao nhất của hai hàng không thể cùng xảy ra."]],"marks":["Đọc hai ô của Vy cùng nhau","Đưa cách chọn đạt cận trên","Nêu đúng lúc thiếu một tem"],"link":"BS-108.html#m3","back":"BS-108.3 · Không và chưa rõ"},"N7":{"k":"N7","t":"Biên bản kiểm kính ở xưởng tranh","o":"Nhi và Tâm đều xem đủ chín tấm kính A đến I. Họ chỉ ghi mã kính nghi xước. Mã vắng nghĩa là người ấy đánh giá kính không xước. Mỗi đánh giá sai tính một lỗi.","table":[["Người kiểm","Mã kính nghi xước"],["Nhi","A B D H"],["Tâm","B D F H"]],"q":"Dù chưa có kết quả kiểm lại, hai người cộng lại chắc chắn mắc ít nhất bao nhiêu lỗi?","why":"Nếu chỉ A, B, G, H thật sự xước, ai phát hiện được nhiều kính xước hơn? Thay đúng một mã trong danh sách kính thật sự xước để người kia dẫn. Hai người còn đồng ý trên mấy tấm?","x":2.0,"unit":"lỗi","trap":0.0,"hint":"Hai người cùng ghi bốn mã. Hãy tìm một mã chỉ có ở tờ của Nhi. Hai ý kiến trái nhau về tấm đó có thể cùng đúng không?","steps":[["Xét từng tấm","Ở A và F, một người báo xước còn người kia không báo. Mỗi tấm này buộc có một lỗi. Nếu chỉ B, D, H xước thì cả hai cùng đúng ở bảy tấm kia. Hai lỗi là mức ít nhất."],["Thử với kết quả kiểm lại","Nếu A, B, G, H xước, Nhi tìm được A, B, H còn Tâm tìm được B, H. Tấm G bị cả hai bỏ sót. Tấm D được cả hai báo thừa."],["Giữ nguyên hai tờ","Thay A bằng F trong danh sách thật. Tâm tìm được ba tấm, Nhi hai. Họ vẫn đồng ý ở 7 trong 9 tấm vì chỉ A và F gây bất đồng. Số trùng nhau đo sự đồng ý giữa hai tờ."]],"marks":["Chứng minh mức ít nhất và cho ví dụ","Chỉ ra một lỗi chung","Đảo thứ hạng mà giữ độ đồng ý"],"link":"BS-107.html#m4","back":"BS-107.4 · Bất đồng ẩn dưới tổng"},"O1":{"k":"O1","t":"Hai dải ruy băng trên rèm","o":"Một thước ngang tăng từ trái sang phải, vạch 0 ở mép rèm. Mỗi dải nằm thẳng ngang ở một hàng riêng. Ảnh chỉ lộ một đầu mỗi dải. Phiếu may cho biết chiều dài.","table":[["Dải","Đầu thấy được","Vạch trên thước","Chiều dài"],["Hồng","Trái","8 cm","12 cm"],["Lam","Phải","24 cm","14 cm"]],"q":"Tính theo chiều ngang, hai điểm giữa của hai dải cách nhau bao nhiêu cm?","why":"Giữ nguyên hai đầu thấy được và dải Hồng. Thử độ dài mới 20 cm cho dải Lam. Hai điểm giữa có thẳng cột không? Nêu một độ dài làm điểm giữa của Lam nằm bên trái điểm giữa của Hồng.","x":3.0,"unit":"cm","trap":16.0,"hint":"Bạn vừa đo khoảng cách giữa hai đầu lộ ra. Từ đầu bên phải, phải đi theo chiều nào để vào giữa dải?","steps":[["Đặt ngón tay vào đúng đầu","Dải Hồng chạy từ 8 đến 20 cm. Đi từ đầu trái sang phải nửa chiều dài, ta tới 8 + 6 = 14 cm."],["Đổi chiều bước","Dải Lam chạy từ 10 đến 24 cm. Từ đầu phải đi sang trái 7 cm, ta tới 17 cm. Hai điểm giữa cách nhau 17 − 14 = 3 cm theo chiều ngang."],["Giữ đầu, thay chiều dài","Lam dài 20 cm thì điểm giữa ở 24 − 10 = 14 cm, thẳng cột với Hồng. Lam dài 22 cm thì điểm giữa ở 13 cm, về bên trái. Chỉ hai đầu trong ảnh chưa chốt được thứ tự hai điểm giữa."]],"marks":["Đọc đầu trái và đầu phải","Tính cả hai vị trí rồi lấy khoảng cách","Nêu một độ dài đảo thứ tự"],"link":"BS-115.html#m7","back":"BS-115.7 · Độ dài và mép"},"O7":{"k":"O7","t":"Bảng giờ xe ở hai tuyến","o":"Mỗi ô ghi số chuyến đến đúng giờ trên tổng số chuyến của tuyến trong ngày. Bến muốn thử một lịch khác mà vẫn giữ tỉ lệ đúng giờ của từng tuyến từng ngày.","table":[["Tuyến","Thứ ba","Thứ tư"],["Gần","36 / 40","8 / 8"],["Xa","2 / 10","16 / 40"]],"q":"Nếu mỗi ngày đều xếp 20 chuyến Gần và 20 chuyến Xa, số chuyến đúng giờ thứ tư trừ thứ ba bằng bao nhiêu?","why":"Tỉ lệ đúng giờ của cả bến theo lịch thật đổi theo chiều nào? Thử lại với 30 chuyến Gần và 10 chuyến Xa mỗi ngày. Giải thích vì sao hai lịch thử có thể cho kết luận khác lịch thật.","x":6.0,"unit":"chuyến","trap":-14.0,"hint":"Đó là hiệu hai số đếm trong sổ thật. Hãy lấy tỉ lệ riêng của mỗi ô áp vào 20 chuyến trước khi cộng.","steps":[["Làm lịch thử","Tuyến Gần từ 90% lên 100%, tuyến Xa từ 20% lên 40%. Với 20 chuyến mỗi tuyến, thứ ba có 18 + 4 = 22 chuyến đúng giờ. Thứ tư có 20 + 8 = 28. Hơn 6 chuyến."],["Kiểm sổ thật","Thứ ba có 38/50 = 76% đúng giờ. Thứ tư chỉ có 24/48 = 50%. Tuyến Xa có tỉ lệ thấp hơn trong cả hai ngày và chiếm tới 40 trong 48 chuyến thứ tư, thay vì 10 trong 50."],["Chọn một lịch chung khác","Lịch 30 và 10 cho 27 + 2 = 29 rồi 30 + 4 = 34 chuyến đúng giờ. Lần này tăng 5 chuyến. Cả hai tuyến đều tiến bộ nên giữ lịch chung thì số đúng giờ tăng. Lịch thật còn đổi tỉ trọng hai tuyến."]],"marks":["Chuyển từng ô về cùng số chuyến","So phần trăm trên hai tổng thật","Tính lại khi đổi lịch chung"],"link":"BS-114.html#m6","back":"BS-114.6 · Chung một cơ cấu"},"P1":{"k":"P1","t":"Cân ở quầy mứt","o":"Khối lượng thực tính bằng số gam nguyên. Cân hiện bội số của 10 g gần nhất. Nếu ở chính giữa hai bội số, cân hiện số lớn hơn. Quầy nhận lọ có khối lượng thực từ 200 g.","table":[["Lọ mứt","Dứa","Cam","Mận"],["Cân hiện (g)","190","200","210"]],"q":"Riêng lọ Cam, có bao nhiêu giá trị khối lượng nguyên vừa khớp số cân hiện vừa đạt yêu cầu nhận hàng?","why":"Nêu hai khối lượng cho cùng số hiện của lọ Cam nhưng dẫn tới hai quyết định. Lọ nào chắc chắn được nhận, lọ nào chắc chắn bị trả? Nếu cần hơn 200 g, câu trả lời bằng số thay đổi thế nào?","x":5.0,"unit":"giá trị","trap":6.0,"hint":"Hãy thử đặt 205 g đúng giữa 200 và 210. Cân chọn bên nào?","steps":[["Tìm hai mép","195 g nằm đúng giữa 190 và 200 nên được ghi 200. Còn 205 g đã được ghi 210. Vậy mọi khối lượng từ 195 đến 204 g đều có thể là của lọ Cam."],["Đếm cả mốc 200","Các mức đạt là 200, 201, 202, 203, 204 g, vừa đủ 5 giá trị. Cùng hiện 200 nhưng lọ nặng 199 g bị trả, lọ nặng 200 g được nhận."],["Thử quy định mới","Lọ Dứa nhiều nhất 194 g nên bị trả. Lọ Mận ít nhất 205 g nên được nhận. Nếu cần hơn 200 g, riêng Cam còn 4 mức đạt. Đếm các mức chưa cho biết mức nào hay gặp hơn."]],"marks":["Chọn đúng hai mép làm tròn","Cho hai số cùng hiện nhưng khác quyết định","Xét lại riêng mức bằng 200 g"],"link":"BS-126.html#m7","back":"BS-126.7 · Làm tròn"},"P7":{"k":"P7","t":"Hai lượt trên bảng sáng","o":"Bảng sáng hiện hai tranh liên tiếp. Lúc đầu, mỗi lượt chọn đều một trong năm tranh và hai lượt độc lập, có thể lặp tranh. Khách muốn nhìn thấy Trăng hoặc Mây ít nhất một lần.","table":[["Thứ tự trên vòng","1","2","3","4","5"],["Tranh","Trăng","Tàu","Mây","Cầu","Sân"]],"q":"Trong 25 cặp tranh có thứ tự, bao nhiêu cặp đáp ứng mong muốn của khách?","why":"Đổi luật. Lượt đầu chọn đều. Lượt sau hiện tranh kế tiếp trên vòng, sau Sân là Trăng. Xác suất gặp Trăng hoặc Mây ít nhất một lần là bao nhiêu? Nếu chỉ xem lượt hai, cơ hội có khác luật cũ không?","x":16.0,"unit":"cặp","trap":20.0,"hint":"Đếm riêng từng lượt rồi cộng sẽ đếm cặp Trăng, Mây mấy lần? Thử tìm các cặp không có tranh nào khách muốn.","steps":[["Đếm từ phần còn lại","Có 3 tranh khách không tìm là Tàu, Cầu, Sân. Có 3 × 3 = 9 cặp chỉ gồm các tranh đó. Vậy 25 − 9 = 16 cặp đạt, xác suất 16/25."],["Đi một vòng","Theo luật mới chỉ có 5 cặp đồng khả năng. Bắt đầu ở Trăng, Tàu, Mây hoặc Sân đều gặp tranh muốn xem. Chỉ Cầu rồi Sân trượt. Xác suất cả buổi là 4/5."],["Che lượt đầu","Mỗi tranh có đúng một tranh đứng trước. Vì thế lượt hai vẫn có 2/5 cơ hội hiện Trăng hoặc Mây, giống lúc đầu. Biết cơ hội từng lượt chưa đủ để tính cơ hội cả buổi khi luật ghép thay đổi."]],"marks":["Đếm mỗi cặp đúng một lần","Chỉ ra cặp trượt theo luật mới","Giải thích cơ hội riêng của lượt hai"],"link":"BS-127.html#m4","back":"BS-127.4 · Ít nhất một lần"},"Q1":{"k":"Q1","t":"Hai kiện khăn bị mờ nhãn","o":"Kho chỉ có khăn lớn và khăn nhỏ. Hai kiện X và Y còn nguyên, chưa đọc được cỡ. Mỗi kiện chứa toàn khăn cùng cỡ. Hai kiện có thể cùng hoặc khác cỡ.","table":[["Nhóm","Lớn đã rõ","Nhỏ đã rõ","Kiện X","Kiện Y"],["Số khăn","8","7","2","3"]],"q":"Trong năm khăn của X và Y, phải có ít nhất mấy khăn lớn để hơn một nửa số khăn trong cả kho là cỡ lớn?","why":"Mở kiện nào để biết ngay khăn lớn có chiếm hơn nửa kho hay không, dù trong kiện toàn lớn hay toàn nhỏ? Liệt kê các tổng số khăn lớn có thể có. Nếu một kiện được phép trộn cỡ, tổng 9 có thể xảy ra không?","x":3.0,"unit":"khăn lớn","trap":2.0,"hint":"Hai khăn nữa đưa số khăn lớn tới 10. Đề hỏi đúng một nửa hay hơn một nửa của cả kho?","steps":[["Giữ cả hai kiện trong tổng","Có 8 + 7 + 2 + 3 = 20 khăn. Muốn hơn một nửa phải có ít nhất 11 khăn lớn, cần thêm 3. Chỉ xét 8 trong 15 khăn đã rõ cỡ sẽ bỏ sót hai kiện."],["Chọn kiện để mở","Mở Y. Nếu toàn khăn lớn, tổng đã ít nhất là 11. Nếu toàn khăn nhỏ, kể cả X lớn hết thì chỉ có 10. Mở X trước vẫn phải chờ Y vì kết luận phụ thuộc vào ba khăn ấy."],["Thử bỏ điều kiện","Có thể thêm 0, 2, 3 hoặc 5 nên tổng là 8, 10, 11 hoặc 13. Nếu được trộn cỡ, cho X một lớn một nhỏ và Y toàn nhỏ thì có 9. Hai đầu vẫn vậy, các số ở giữa đã khác."]],"marks":["Tính theo cả 20 khăn","Xét cả hai kết quả khi mở Y","Dựng được tổng 9 sau khi đổi luật"],"link":"BS-132.html#m8","back":"BS-132.8 · Phần chưa gán"},"Q7":{"k":"Q7","t":"Ba người nhảy dây","o":"Cùng ba bạn thi hai vòng. Mỗi bạn nhảy đúng một lượt mỗi vòng. Bảng mất tên và đã xếp số lần nhảy từ ít tới nhiều riêng cho từng vòng.","table":[["Vòng","Ít nhất","Ở giữa","Nhiều nhất"],["Đầu","2","5","8"],["Sau","4","7","10"]],"q":"Có ít nhất bao nhiêu bạn chắc chắn tăng số lần nhảy, dù tên được ghép lại thế nào?","why":"Có tin mới rằng bạn nhảy 5 lần ở vòng đầu chính là bạn nhảy 7 lần ở vòng sau. Khi ấy có thể có bao nhiêu bạn tăng? Nêu hai cách ghép và tính mức tăng trung bình mỗi người trong mỗi cách.","x":1.0,"unit":"bạn","trap":3.0,"hint":"Bạn vừa ghép những người cùng thứ hạng ở hai vòng. Người nhảy ít nhất ở vòng đầu có phải tiếp tục nhảy ít nhất ở vòng sau không?","steps":[["Tìm người buộc phải tăng","Bạn từng nhảy 2 lần đã nhảy ít nhất 4 lần ở vòng sau. Ghép 2 với 10, 5 với 4, 8 với 7 thì chỉ một bạn tăng. Ghép theo thứ hạng chỉ là một cách."],["Gắn lại một tên","Giữ cặp 5 với 7. Nếu 2 lên 4 và 8 lên 10 thì cả ba tăng. Nếu 2 lên 10 còn 8 xuống 4 thì hai bạn tăng. Chỉ còn hai cách ghép ấy."],["Cộng rồi mới chia","Mỗi cách đều có tổng đầu 15 và tổng sau 21. Cùng ba người, mỗi người có đủ hai lượt, nên mức tăng trung bình là (21 − 15)/3 = 2 lần nhảy. Số người tăng vẫn phụ thuộc vào từng cặp."]],"marks":["Chỉ ra người chắc tăng và một cách ghép đạt cận","Giữ đúng cặp mới xác nhận","Giải thích vì sao trung bình giữ nguyên"],"link":"BS-136.html#m3","back":"BS-136.3 · Giữ đúng cặp"},"R1":{"k":"R1","t":"Bộ đếm trên máy xâu hạt","o":"Máy luôn đếm số hạt, số màu khác nhau hoặc số đoạn liền màu theo một quy tắc cố định. Một chữ là một hạt. A và B chỉ hai màu. Mỗi lần đổi màu bắt đầu đoạn mới.","table":[["Dây thử","Thứ tự hạt"],["X","A A B B"],["Y","A B A B"],["Z","A A B A"]],"q":"Có mấy dây mà chỉ cần cho máy đọc riêng dây đó một lần là chắc chắn nhận ra quy tắc, bất kể máy đang dùng quy tắc nào?","why":"Máy báo 4 trên Y. Có thể kết luận máy đếm hạt chưa? Biết thêm máy báo 2 trên X. Giữ các hạt của X, xếp lại thành A B B A, máy sẽ báo mấy?","x":1.0,"unit":"dây","trap":3.0,"hint":"Muốn luôn nhận ra quy tắc, cả ba số dự đoán trên cùng một dây phải khác nhau. Ở X, hãy so số màu và số đoạn.","steps":[["Tính ba dự đoán","Theo thứ tự hạt, màu, đoạn, X cho 4, 2, 2. Y cho 4, 2, 4. Z cho 4, 2, 3 vì ba đoạn là AA, B, A. Chỉ một dây tách được cả ba cách."],["Xét hai lần máy trả lời","Số 4 trên Y hợp cả đếm hạt lẫn đếm đoạn. Số 2 trên X hợp cả đếm màu lẫn đếm đoạn. Trong ba cách đã nêu, chỉ đếm đoạn giải thích được cả hai lần."],["Thử trên một trật tự mới","Xếp lại X thành A B B A tạo ba đoạn A, BB, A nên máy sẽ báo 3. Số hạt vẫn là 4 và số màu vẫn là 2. Nếu máy báo số khác, cần kiểm lại giả định rằng nó luôn dùng một trong ba cách ấy."]],"marks":["Viết ba số cho từng dây","Xét cả hai kết quả máy trả về","Dự báo đúng khi xếp lại"],"link":"BS-139.html#m11","back":"BS-139.11 · Chọn đối chứng"},"R7":{"k":"R7","t":"Trả xe đẩy về đúng cổng","o":"Bốn cổng ở sân ga nằm theo thứ tự A, B, C, D trên một đường thẳng. Mỗi lượt được chuyển một xe đẩy từ một cổng đến bất kỳ cổng nào khác. Xe nào cũng thay được cho nhau.","table":[["Số xe","A","B","C","D"],["Cần có","2","4","3","3"],["Đã nhận","5","2","1","4"]],"q":"Cần ít nhất bao nhiêu lượt chuyển để mỗi cổng có đúng số xe yêu cầu?","why":"Bây giờ mỗi lượt chỉ được đưa một xe sang cổng kề bên. Cần ít nhất bao nhiêu lượt? Ghi một lịch chuyển và giải thích vì sao ít lượt hơn không thể đủ.","x":4.0,"unit":"lượt chuyển","trap":8.0,"hint":"Bạn vừa cộng cả phần thừa lẫn phần thiếu. Một xe chuyển đúng chỗ làm giảm mấy phần trong tổng ấy?","steps":[["Xem theo từng cổng","Cả hai hàng đều có 12 xe. A thừa 3, D thừa 1, còn B và C mỗi nơi thiếu 2. Bốn xe phải đổi chỗ. Chuyển 2 từ A tới B, 1 từ A tới C và 1 từ D tới C là đủ 4 lượt."],["Đặt vạch giữa các cổng","Nếu chỉ đi kề bên, 3 xe phải rời A và 1 xe phải rời D. Còn A và B gộp lại có 7 xe, cần 6. Ít nhất 1 xe phải qua vạch giữa B và C. Ba vạch khác nhau đòi ít nhất 3 + 1 + 1 = 5 lượt."],["Làm thử để kiểm cận","Đưa 3 xe từ A sang B, cho 1 trong 3 xe ấy đi tiếp từ B sang C. Đưa thêm 1 xe từ D tới C. Được 2, 4, 3, 3 đúng kế hoạch sau 5 lượt. Trong 4 xe đổi chỗ có 1 xe đi hai chặng."]],"marks":["Tách tổng xe và xe theo cổng","Lập cận cho cả ba vạch","Đạt cận bằng một lịch thật"],"link":"BS-144.html#m4","back":"BS-144.4 · Tổng không đổi"}},"I1":{"k":"I1","t":"Ba tệp có chuông, mấy lần thu?","o":"Câu lạc bộ nhận bốn tệp âm thanh. Một lần thu tại sân có thể tạo ra nhiều tệp. Mỗi lần thu có một mã gốc.","table":[["Tệp","Mã lần thu","Nghe thấy chuông"],["Nguyên","X","Có"],["Cắt ngắn","X","Có"],["Gửi lại","X","Có"],["Tại cổng","Y","Không"]],"q":"Có bao nhiêu lần thu riêng được ghi là có chuông?","why":"Nếu thay mã X của tệp Gửi lại bằng Z vì tìm được máy thu thứ ba, kết luận nào thay đổi? Việc đó có chứng minh có hai hồi chuông không?","x":1.0,"unit":"lần thu","trap":3.0,"hint":"Bạn đã đếm đúng số tệp có tiếng chuông. Hãy đếm tiếp số mã gốc khác nhau của ba tệp ấy.","steps":[["Tìm vật được hỏi","Ba hàng đầu đều có tiếng chuông nhưng về cùng X. Cả bảng chỉ có hai lần thu X và Y."],["Đếm lại","Một trong hai lần có chuông. Khi sửa mã, X và Z đều có chuông nên là hai trong ba lần. Số tệp có chuông vẫn là ba."],["Kiểm điều còn thiếu","Hai máy có thể thu cùng một hồi chuông. Muốn đếm số hồi cần đối chiếu thời điểm và khoảng ghi của mỗi máy."]],"marks":["Chỉ ra mã X lặp","Nêu đúng cả hai mẫu số","Phân biệt lần thu với hồi chuông"],"link":"BS-065.html#m3","back":"BS-065.3 · Nhiều lượt cùng nguồn"},"I7":{"k":"I7","t":"Cùng một lớp có tiến bộ?","o":"Sáu người làm bài kiểm tra ghi nhớ trên thang 10. Mỗi hàng ghi điểm theo thứ tự hai tên. Dấu ? là thiếu điểm.","table":[["Người","Điểm đầu","Điểm cuối"],["An và Bình","6 và 8","6 và 8"],["Chi và Duy","8 và 10","8 và 10"],["Hà và Lâm","2 và 2","? và ?"]],"q":"Ở lần đầu, điểm trung bình của riêng bốn người có đủ hai điểm là bao nhiêu?","why":"Đồng nghiệp thấy trung bình từ 6 lên 8 và kết luận từng người tiến bộ. Hãy thử bác bỏ nhận xét và cho hai cách điền điểm trống khiến trung bình cả sáu đi theo hai hướng.","x":8.0,"unit":"điểm","trap":6.0,"hint":"Sáu là trung bình cả lớp lúc đầu. Câu này yêu cầu giữ cùng bốn người ở hai đầu.","steps":[["Chọn người","Bốn người đầu có tổng 32 ở cả hai lần nên cùng đạt trung bình 8. Không ai trong bốn người tăng điểm."],["Đổi mẫu số","Sáu người lúc đầu có tổng 36, trung bình 6. Lúc cuối chỉ còn bốn người có điểm. So 6 với 8 đã đổi cả nhóm được đo."],["Thử hai đầu","Nếu hai bạn còn lại cùng được 0, cả lớp đạt 32/6, thấp hơn 6. Nếu cùng được 10 thì đạt 52/6, cao hơn 6."]],"marks":["Giữ đúng bốn người","Chỉ ra chỗ đổi mẫu số","Cho hai cách điền trái chiều"],"link":"BS-064.html#m9","back":"BS-064.9 · Trung bình của ai"},"J1":{"k":"J1","t":"Bốn tủ, mỗi tủ hai chiếc ô?","o":"Có tám chiếc ô cho bốn tủ. Mỗi tủ cần ít nhất hai chiếc. Chỉ được chuyển nguyên chiếc từ tủ này sang tủ khác.","table":[["Tủ","Đông","Tây","Nam","Bắc"],["Số ô","5","2","1","0"]],"q":"Cần chuyển ít nhất bao nhiêu chiếc để tất cả tủ đạt mức yêu cầu?","why":"Nêu một cách chuyển đạt số đó. Vì sao không thể làm với ít hơn? Nếu bảng chỉ ghi trung bình hai chiếc mỗi tủ, bạn còn bảo đảm tủ nào cũng có ô không?","x":3.0,"unit":"chiếc","trap":2.0,"hint":"Có hai tủ thiếu. Một trong hai tủ thiếu tới hai chiếc, nên số tủ và số chiếc cần chuyển khác nhau.","steps":[["Nhìn chỗ thiếu","Nam thiếu một, Bắc thiếu hai. Mỗi chiếc chuyển đi chỉ bù được một chỗ thiếu. Do đó cần ít nhất ba chiếc."],["Thử đạt cận","Đông dư ba. Chuyển từ Đông sang Nam một chiếc và sang Bắc hai chiếc. Cả bốn tủ đều có hai, nên ba là số nhỏ nhất."],["Đọc lại trung bình","Trước và sau khi chuyển, trung bình vẫn là 8/4. Riêng bảng lúc đầu đã cho thấy trung bình hai vẫn có thể đi cùng một tủ trống."]],"marks":["Tính tổng số thiếu","Chứng minh và xếp đủ","Dùng bảng gốc bác kết luận"],"link":"BS-068.html#m6","back":"BS-068.6 · Điều bình quân che đi"},"J7":{"k":"J7","t":"Hai khu đều ghi chín lượt","o":"Mỗi mã là một cửa hàng. Mỗi lần xuất hiện là một lượt giao. Một mã vắng trong sổ có thể là cửa hàng chưa được ghé.","table":[["Khu","Các mã theo thời gian"],["Đồi","A A A B B C D E F"],["Hồ","P P Q Q R R S T U"]],"q":"Ở khu Hồ, có bao nhiêu cửa hàng được ghé đúng một lần?","why":"Đối chiếu số cửa hàng khác nhau và số cửa hàng được ghé ít nhất hai lần. Nếu chỉ giữ danh sách tên không lặp, chỉ tiêu nào còn tính được? Có tính được phần trăm cửa hàng toàn khu đã nhận hàng không?","x":3.0,"unit":"cửa hàng","trap":6.0,"hint":"Sáu là số tên khác nhau. Hãy loại những tên có mặt từ hai lần trở lên để tìm số tên đơn lẻ.","steps":[["Lập vạch đếm","Ở Hồ, P, Q, R mỗi tên hai lượt. S, T, U mỗi tên một lượt. Ở Đồi chỉ A và B đạt ít nhất hai lượt."],["Giữ đúng thứ cần đếm","Mỗi khu có chín lượt và sáu tên. Hồ có ba tên được ghé từ hai lần, Đồi có hai. Bỏ các lần lặp vẫn đếm được sáu tên mỗi khu."],["Tìm phần bị mất","Danh sách một dòng mỗi tên đã mất số lượt của từng tên. Muốn tính phần trăm toàn khu phải biết cả số cửa hàng chưa được ghé."]],"marks":["Đếm đúng tên đơn lẻ","Tách số tên và số lượt","Nêu phần thiếu của mẫu số"],"link":"BS-075.html#m5","back":"BS-075.5 · Mất tần số khi chỉ còn tên"},"K1":{"k":"K1","t":"Dấu sao có hiếm không?","o":"Một hội đồng chọn sáu bài từ mỗi trường. Các bài được chọn nằm trong chính số bài đã nộp. Mỗi hàng ghi số bài có sao trên tổng số bài.","table":[["Trường","Trong bài được chọn","Trong mọi bài nộp"],["An","5 / 6","50 / 60"],["Bình","4 / 6","15 / 60"]],"q":"Ở Bình, nếu lấy sáu bài theo đúng tỉ lệ có sao của cả trường, số bài có sao kỳ vọng là bao nhiêu?","why":"Ở trường nào tỉ lệ có sao trong nhóm được chọn cao hơn tỉ lệ nền của chính trường đó? Vì sao không thể kết luận gắn sao giúp trúng tuyển?","x":1.5,"unit":"bài kỳ vọng","trap":4.0,"hint":"Bốn là số quan sát. Số kỳ vọng dùng 15 trên 60 của trường Bình trước khi xét nhóm sáu bài.","steps":[["Chọn nền","Ở Bình, cứ bốn bài nộp có một bài có sao. Sáu lần chọn theo tỉ lệ này cho kỳ vọng 6 × 15/60 = 1,5 bài. Kỳ vọng có thể là số lẻ."],["So trong từng trường","Tại An, 5/6 bằng 50/60. Tại Bình, 4/6 lớn hơn 15/60. Đếm số có sao trong hai nhóm sáu bài lại thấy An nhiều hơn."],["Dừng đúng chỗ","Có thể người hướng dẫn chỉ gắn sao sau khi biết kết quả. Bảng thiếu thời điểm gắn sao và cách chọn, nên chưa xác lập tác động của dấu sao."]],"marks":["Tính kỳ vọng","Dùng hai nền riêng","Nêu lời giải thích khác"],"link":"BS-077.html#m7","back":"BS-077.7 · So với điều thường gặp"},"K7":{"k":"K7","t":"Cùng đủ chữ mà nhầm người","o":"Lệnh gốc ghi “Mai giao chìa khóa cho Hà trước 9 giờ”. Cần đúng cả người giao, người nhận và điều kiện giờ. Mỗi ý đúng được một điểm.","table":[["Bản","Câu đã ghi"],["A","Hà giao chìa khóa cho Mai trước 9 giờ."],["B","Mai giao chìa khóa cho Hà."],["C","Hà nhận chìa khóa từ Mai trước 9 giờ."]],"q":"Bản B đúng được bao nhiêu ý theo quy ước?","why":"Bản nào đủ để phân việc? Ghi khác nhau giữa thiếu thời hạn và đảo vai. Nếu duyệt theo đúng tập từ, bất kể thứ tự và dấu câu, bản nào dễ được chấp nhận sai?","x":2.0,"unit":"ý","trap":3.0,"hint":"Bản B đủ hai người và đúng chiều. Dòng nào của B cho biết thời hạn?","steps":[["Theo mũi tên","Gốc ghi Mai → Hà. A ghi Hà → Mai nên chỉ đúng thời hạn. B đúng người giao và người nhận nhưng thiếu giờ."],["Đổi cách nói","Ở C, Hà là người nhận từ Mai. Cả ba ý đều có, nên C đủ để phân việc dù câu mở đầu bằng tên Hà."],["Kiểm phép so","A giữ nguyên tập từ và đảo hai vai. C đổi từ nhưng đúng nghĩa. Cần xét ai làm gì cho ai rồi đối chiếu giờ."]],"marks":["Kiểm từng ý bắt buộc","Phân biệt thiếu và ngược","Nêu hai giới hạn của khớp từ"],"link":"BS-083.html#m2","back":"BS-083.2 · Chủ ngữ của câu"},"L1":{"k":"L1","t":"Hai bảng cùng tên “Khách”","o":"Buổi sáng có bốn hóa đơn. Quầy chốt các lượt cùng thời điểm, một khách có thể trở lại. Hai bản báo cáo đều đặt tên cột kết quả là Khách.","table":[["Hóa đơn","01","02","03","04"],["Mã khách","An","An","Hà","Quân"],["Tổng tiền","50","20","30","20"]],"q":"Quầy thu bình quân bao nhiêu nghìn đồng trên một khách khác nhau, nếu hàng tiền ghi theo nghìn đồng?","why":"Bản 1 in 30, bản 2 in 40. Có cần kết luận quầy đã sửa số tiền không? Nêu tên cột đủ rõ cho mỗi bản. Đổi thứ tự bốn cột hóa đơn có làm đổi hai đáp số không?","x":40.0,"unit":"nghìn đồng","trap":30.0,"hint":"Chia 120 cho bốn được bình quân mỗi hóa đơn. Tìm khách có hai hóa đơn trong cùng buổi.","steps":[["Đọc đơn vị","An chi 70, Hà 30, Quân 20. Tổng 120 nghìn thuộc về ba khách, nên bình quân mỗi khách là 40 nghìn."],["Tìm cách đọc còn lại","Có bốn hóa đơn. Bình quân mỗi hóa đơn là 120/4 = 30 nghìn. Giữ hai tên cột riêng là “Nghìn mỗi hóa đơn” và “Nghìn mỗi khách”."],["Thử đổi thứ tự","Đổi chỗ các cột trọn vẹn giữ tổng tiền, số mã khách và số hóa đơn. Hai kết quả vẫn vậy. Cần tra quy ước của từng bản để xác nhận."]],"marks":["Gộp hai lần của An","Nêu trọn hai đơn vị","Không quy chênh lệch cho dữ liệu khi chưa biết quy ước"],"link":"BS-089.html#m5","back":"BS-089.5 · Dòng phiên bản"},"L7":{"k":"L7","t":"Đoán hay bỏ trống?","o":"Hai đội làm cùng tám câu. Mỗi câu sai mất sáu điểm, bỏ trống mất p điểm, đúng không mất điểm. Mọi câu chỉ rơi vào một cột.","table":[["Đội","Đúng","Sai","Trống"],["A","5","2","1"],["B","4","0","4"]],"q":"Phạt bao nhiêu điểm cho một câu trống thì hai đội mất bằng điểm nhau?","why":"Đội nào ít mất điểm hơn khi p lần lượt là 3 và 5? Với p = 5, đội B muốn trả lời thêm đúng một câu đang trống. Xét hai khả năng đúng và sai, có chắc sẽ đổi hạng không?","x":4.0,"unit":"điểm","trap":3.0,"hint":"Lấy 12 chia 4 đã quên rằng A cũng bỏ trống một câu. So số câu trống chênh nhau giữa hai đội.","steps":[["Đặt cùng đơn vị","A mất 12 + p điểm. B mất 4 × p. Trừ đi một lần bỏ trống bên mỗi đội, ta còn 12 = 3 × p khi hòa. Vậy p bằng 4."],["So hai phía","Nếu p = 3, A mất 15 và B mất 12 nên chọn B. Nếu p = 5, A mất 17 và B mất 20 nên chọn A. Số câu đúng của A luôn cao hơn trước khi thử thêm."],["Giữ quy tắc phạt","Khi p = 5 và B điền đúng, B còn mất 15 nên vượt A. Nếu điền sai, B mất 6 + 15 = 21, vẫn xếp sau A. Tăng số câu đã làm chưa đủ để đổi hạng."]],"marks":["Tính cả câu trống của A","So theo từng giá","Tách hai kết quả sau khi điền"],"link":"BS-093.html#m8","back":"BS-093.8 · Sai nào đắt hơn?"},"M1":{"k":"M1","t":"Lớp đông hơn, tỉ lệ có tăng?","o":"Lớp mới vẫn giữ cả tám người cũ và thêm bốn người. Mỗi người nộp nhiều nhất một bài trong từng đợt. Sổ chỉ ghi tổng, chưa có danh sách tên.","table":[["Đợt","Đã nộp","Sĩ số"],["Đầu","6","8"],["Sau","9","12"]],"q":"Tỉ lệ nộp thay đổi bao nhiêu điểm phần trăm từ đầu tới sau?","why":"Nếu chỉ đổi số bài nộp mà giữ sĩ số cũ, phép chia báo điều gì vô lý? Cho hai cách phân 9 người nộp ở đợt sau khiến số người cũ đã nộp lần lượt thấp hơn và cao hơn 6.","x":0.0,"unit":"điểm phần trăm","trap":3.0,"hint":"Ba là số người nộp tăng thêm. Hãy đổi từng hàng thành phần trăm trước khi lấy hiệu.","steps":[["So phần với toàn bộ","Cả 6/8 và 9/12 đều là 75%. Hiệu bằng 0 điểm phần trăm. Số bài nộp tăng ba, còn tỉ lệ giữ nguyên."],["Kiểm giới hạn","9/8 = 112,5%. Phép thử giữ sĩ số cũ đã đòi chín người khác nhau trong một lớp tám người. Nó không mô tả một đợt hợp lệ."],["Quay về nhóm cũ","Có thể là năm cũ và bốn mới, hoặc bảy cũ và hai mới. Cả hai đều nộp chín bài. Cần danh sách theo người mới kết luận về nhóm cũ."]],"marks":["Tính đúng hiệu và đơn vị","Giải thích vì sao 9/8 vô lý","Cho hai cách phân khác nhau"],"link":"BS-098.html#m7","back":"BS-098.7 · Lệch 736"},"M7":{"k":"M7","t":"Cùng mã 07 ở hai sổ","o":"Mỗi phòng tự đánh mã bạn đọc. Trong một phòng, một người luôn có một mã và hai người khác nhau có mã khác nhau. Một người có thể tới cả hai phòng.","table":[["Lượt","Phòng","Mã tại phòng"],["1","Đỏ","07"],["2","Lam","07"],["3","Đỏ","08"],["4","Lam","07"]],"q":"Có ít nhất bao nhiêu người thật trong bảng?","why":"Có nhiều nhất bao nhiêu? Viết hai cách gán tên đạt hai đầu. Muốn trả lời chính xác cần hỏi thêm về ai? Nếu hai mã 07 khác người thì đã đủ để khẳng định có ba người chưa?","x":2.0,"unit":"người","trap":3.0,"hint":"Có ba cặp phòng và mã. Một người vẫn có thể đăng ký ở cả hai phòng. Hãy thử để người đó dùng hai mã.","steps":[["Giữ phạm vi mã","Hai mã khác nhau ở Đỏ buộc có hai người. Cả hai lượt 07 tại Lam cùng chỉ một người. Do đó tối đa chỉ thêm một người."],["Thử hai cách","Theo thứ tự lượt, An, An, Hà, An cho hai người. An, Chi, Hà, Chi cho ba người. Cần biết 07 ở Lam có trùng một trong hai người ở Đỏ không."],["Thử lời xác nhận yếu","Ngay cả khi hai mã 07 khác người, 07 ở Lam vẫn có thể chính là 08 ở Đỏ. Dãy An, Hà, Hà, Hà chỉ có hai người."]],"marks":["Nêu đúng hai cận","Gán tên thỏa cả hai sổ","Đưa phản ví dụ khi hai mã 07 khác người"],"link":"BS-100.html#m6","back":"BS-100.6 · Cùng chữ ID"}};
// Bộ phiếu ôn chéo. Chỉ giữ câu thử trong lần mở tủ này, không ghi điểm của chương.
const miniMemory=new Map();
const miniHref=k=>'#on-'+k[0]+'-'+k[1];
const miniWhen=k=>k[1]==='1'?'Sau 24 giờ':'Sau 7 ngày';
function miniLaunch(){
 return `<div class="mk-launch"><h2>Thử một tình huống mới</h2>
 <p>Đọc bảng, tự giải rồi so từng ý. Chọn ngày ôn tính từ lúc bạn học xong mốc đó.</p>
 ${['1','7'].map(n=>`<div><b>${miniWhen('I'+n)}</b>${Array.from('IJKLMNOPQR',z=>`<a href="${miniHref(z+n)}" aria-label="${miniWhen(z+n)} · mốc ${z} · ${e(miniChecks[z+n].t)}" title="${e(miniChecks[z+n].t)}">${z}</a>`).join('')}</div>`).join('')}</div>`
}
function miniScene(k){
 const d=miniChecks[k],card=miniMemory.get(k)||{q:'',note:'',marks:[false,false,false]},row=d.table[0],ids=Object.keys(miniChecks).sort().filter(id=>k[1]===id[1]),other=k[0]+(k[1]==='1'?'7':'1'),nxt=ids[ids.indexOf(k)+1];
 miniMemory.set(k,card);
 const pairLink=nxt?`<a class="alink" href="${miniHref(nxt)}">Phiếu ${nxt[0]} tiếp theo ${next}</a>`:'<a class="alink" href="#on">Về phần ôn</a>';
 return `<article class="mk-review" id="mk-review">
 <nav aria-label="Phiếu tự giải"><a href="#on">‹ Ôn lại</a><strong>${miniWhen(k)}</strong>${ids.map(id=>`<a href="${miniHref(id)}" title="${e(miniChecks[id].t)}" ${k===id?'aria-current="page"':''}>${id[0]}</a>`).join('')}
 <a href="${miniHref(other)}">${miniWhen(other)} · ${k[0]} ↗</a></nav>
 <div class="mk-panes">
 <section class="mk-evidence"><span class="over">Mốc ${k[0]} · Tình huống giả định</span>
 <h1>${e(d.t)}</h1><p>${e(d.o)}</p>
 <div class="mk-scroll"><table><thead><tr>${row.map(v=>`<th scope="col">${e(v)}</th>`).join('')}</tr></thead>
 <tbody>${d.table.slice(1).map(a=>`<tr><th scope="row">${e(a[0])}</th>${a.slice(1).map(v=>`<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="mk-core"><b>Thử đổi điều kiện</b>${e(d.why)}</p>
 </section>
 <section class="mk-write" aria-label="Làm phiếu">
 <form id="mk-guess">
 <label for="mk-answer">${e(d.q)}</label>
 <div class="mk-edit"><input id="mk-answer" inputmode="decimal" placeholder="Nhập số" maxlength="23" autocomplete="off" aria-describedby="mk-unit mk-result" value="${e(card.q)}"><span id="mk-unit">${e(d.unit)}</span>
 <button class="start" type="submit">Thử đáp số</button></div>
 <p role="status" aria-live="polite" id="mk-result"></p>
 <label for="mk-note">Bạn dựa vào đâu?</label>
 <textarea id="mk-note" rows="3" maxlength="2400" placeholder="Ghi hàng đã dùng, phép tính và điều có thể làm bạn đổi ý.">${e(card.note)}</textarea>
 </form>
 <details id="mk-uncover"><summary>Đối chiếu ba ý</summary>
 <p id="mk-before"></p>
 <p>Đánh dấu phần bạn đã giải thích được trước khi xem.</p>
 ${d.steps.map(([s,t],i)=>`<div class="mk-step"><h2>${i+1}. ${e(s)}</h2><p>${e(t)}</p><label><input type="checkbox" data-mk-tick="${i}" ${card.marks[i]?'checked':''}> ${e(d.marks[i])}</label></div>`).join('')}
 <div class="mk-complete"><b id="mk-self" role="status"></b><a href="${e(d.link)}" target="_blank" rel="noopener">Đọc lại ${e(d.back)} ↗</a></div>
 </details>
 <div class="mk-tools"><button class="soft" type="button" id="mk-export">Lưu câu trả lời ↓</button>${pairLink}</div>
 <p class="mk-fine">Nháp của 20 phiếu chỉ còn khi tủ đang mở ở thẻ này. Tải lại trang sẽ xóa nháp. Phiếu tự chấm tách riêng với điểm chương.</p>
 </section></div></article>`
}
function attachMini(k){
 const d=miniChecks[k],card=miniMemory.get(k);
 const input=$('#mk-answer'),note=$('#mk-note'),r=$('#mk-result'),panel=$('#mk-uncover'),before=$('#mk-before');
 const number=()=>{const a=input.value.trim();return /^[-+−]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(a)?Number(a.replace(',','.').replace('−','-')):NaN};
 const mark=()=>{$('#mk-self').textContent='Tự chấm · '+card.marks.filter(Boolean).length+' / 3 ý'};
 function save(){
  card.q=input.value;card.note=note.value;
  r.textContent='';r.removeAttribute('data-ok')
 }
 function snapshot(){
  return [card.q.trim()||'chưa ghi số',card.note.trim()||'chưa ghi cách giải'].join(' · ')
 }
 input.addEventListener('input',save);
 note.addEventListener('input',()=>card.note=note.value);
 $('#mk-guess').addEventListener('submit',ev=>{
  ev.preventDefault();save();
  const x=number();
  r.dataset.ok=String(x===d.x);
  r.textContent=Number.isNaN(x)?'Hãy ghi một số, có thể dùng dấu phẩy thập phân.':x===d.x?'Đúng số. Hãy thử đổi điều kiện và viết một câu giải thích.':x===d.trap?d.hint:'Thử lại. Hãy xem đơn vị cần trả lời và chọn đúng hàng trong bảng.'
 });
 panel.addEventListener('toggle',()=>{
  if(!panel.open)return;
  if(!card.first)card.first=snapshot();
  before.textContent='Lần đầu · '+card.first;
  if(panel.getBoundingClientRect().top>innerHeight*.48)panel.scrollIntoView({block:'start'});
 });
 for(const x of panel.querySelectorAll('[data-mk-tick]'))x.addEventListener('change',()=>{card.marks[Number(x.dataset.mkTick)]=x.checked;mark()});
 mark();
 $('#mk-export').addEventListener('click',()=>{
  const lines=['BioAtlas · Biostar · Phiếu tự giải','Tình huống do BioAtlas tự soạn. Tự chấm riêng từng ý.',''];
  for (const [id,state] of miniMemory){
   const dd=miniChecks[id];if(id!==k&&!state.q&&!state.note&&!state.first)continue;
   lines.push(id[0]+' · '+miniWhen(id)+' · '+dd.t,dd.o,...dd.table.map(x=>x.join(' | ')),dd.q,dd.why,'Lần đầu · '+(state.first||'chưa mở đối chiếu'),'Hiện tại · '+(state.q||'…')+' '+dd.unit+' · '+(state.note||'…'),'Tự chấm · '+(state.first?state.marks.filter(Boolean).length+' / 3':'chưa đối chiếu'),'Đọc lại · '+dd.back,'')
  }
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob(['\ufeff',lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  a.href=u;a.download='BioAtlas-Phieu-I-R.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)
 })
}

const level=r=>newLevel(r.level)?'Học sâu '+r.level[1]:r.level==='HD'?'Học sâu D':r.level==='HC'?'Học sâu C':r.level==='A'?'Học sâu A':r.level==='B'?'Học sâu B':r.g==='H'?'Bài nền':({S:'Đọc lệnh',R:'Đọc báo cáo',C:'Phản biện',W:'Hồ sơ','23':'Theo buổi','25':'Theo buổi','26':'Chuyên đề'}[r.g]);
const range=r=>r.g==='23'?'Buổi '+(r.start-1)+'–'+(r.end-1):r.g==='25'?['Buổi 1–4','Buổi 5–8','Buổi 9–11','Buổi 12–14'][r.n-601]:['H','S','R','C'].includes(r.g)?'Tr. '+r.start+(r.start!==r.end?'–'+r.end:''):r.unit+' mục học';
const shelfTitle=b=>b.g==='C'?'Coronavirus Genome Analysis':b.g==='S'?'Scripting':b.g==='H'?'The Biostar Handbook':b.name;
function toc(active){
 const stripe=(label,arr)=>`<div class="sectitle">${label}</div>${arr.map(t=>`<a class="titem ${active===t.g?'sel':''}" href="#${t.branch}"><span>${e(t.title)}</span><span>${sRows(t.g).length}</span></a>`).join('')}`;
 return `<div class="catalog" role="navigation" aria-label="Các đầu sách">${stripe('Bốn quyển',books.slice(0,4))}${stripe('Theo trang web',books.slice(4))}<div class="cut"></div>${recentMenu()}<a class="titem" href="#moc-D">D · So hai báo cáo</a><a class="titem" href="#moc-C">C · Hình và nhãn</a><a class="titem" href="#hoc-sau">144 chương học sâu</a><a class="titem" href="#lo-trinh">Lộ trình 136 chương</a><a class="titem" href="#phien-ban">Tra 474 mục web</a><a class="titem" href="#pham-vi">Nguồn và phạm vi</a></div>`
}
function recommendations(seq,notes=true){
 return `<div class="recommend"><h3>${notes?'Đọc tiếp':'Lối vào cho người mới'}</h3>${seq.map(([k,why])=>`<a class="step" href="${post(k)}"><span>${k}</span><b>${e(why||by[k].name)}</b></a>`).join('')}</div>`
}
function continueBox(){
 const last=[[B,''],[HC,'HC'],[HD,'HD'],...D.recent.map(s=>[hKey(s),'H'+s])].map(([pref,key])=>[get(pref+'last',{}),key]).filter(([val,key])=>val&&by[val.key]&&(key?by[val.key].level===key:!/^H[C-R]$/.test(by[val.key].level))).map(([val])=>val).sort((a,b)=>(b.at||0)-(a.at||0))[0]||{},r=by[last.key];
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
 <div class="barbtn"><a class="start" href="#moc-E">Học từ đầu ${next}</a><a class="soft" href="#hoc-sau">144 chương học sâu</a><a class="alink" href="#moc-N">Sang mốc N ${arrow}</a></div>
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
 <div class="barbtn"><a class="start" href="${ls[0].href}">${hand?'Mở chương 1':'Mở bài đầu'} ${next}</a><a class="soft" href="#web-${g}">${web.length} mục web</a>${hand?'<a class="soft" href="#hoc-sau">144 chương học sâu</a><a class="soft" href="#moc-E">Học từ mốc E</a><a class="soft" href="#moc-R">Mốc R</a>':''}</div>
 <p class="blurb">${e(b.note)}</p>${prefix}${render}</div><div class="asideb">${continueBox()}<div class="fact"><h3>Trong phần này</h3>
 <div>${ls.length} bài · ${total(ls,'quiz')} câu tự kiểm</div>${art?`<div>${art} vùng trích ${D.on?'trong gói riêng':'đặt trong bài'}</div>`:''}
 <a class="alink" href="#web-${g}">Tra từng vị trí web ${next}</a><a class="alink" href="#colab-${ls[0].nb}">Tìm sổ đầu tiên ${arrow}</a></div>${recommendations(seq[g].map(k=>[k]))}</div></div>`
}
function deep(){
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>144 chương học sâu</h1>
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
 <div class="smalllinks">${/^BS-[E-R]-Tinh$/.test(x.k)?`<a href="#tinh-lai-${x.k[3]}">${x.count} phép tính</a>`:/^BS-[E-R]$/.test(x.k)?`<a href="#tong-hop-${x.k[3]}">Bài tổng hợp ${x.k[3]}</a>`:x.k==='BS-D-Tinh'?'<a href="#tinh-lai-D">40 phép tính</a>':x.k==='BS-D'?'<a href="#tong-hop-D">Bài tổng hợp D</a>':x.k==='BS-C-Tinh'?'<a href="#tinh-lai">33 phép tính</a>':x.k==='BS-C'?'<a href="#tong-hop">Bài tổng hợp</a>':''}${x.tags.map(t=>`<a title="${e(by[t].name)}" href="${post(t)}#thuc-hanh">${t}</a>`).join('')}</div></div>`;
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
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>Ôn lại trong tủ sách</h1>${miniLaunch()}
  <div class="smalllinks">${D.recent.map(z=>`<a class="alink" href="#doc-hinh-${z}">Đọc hình ${z} · ${efCount(setEH(z)[0].n)} / ${setEH(z).length} bài đã viết ${next}</a>`).join('')} <a class="alink" href="#doc-hinh-D">Đọc hình D · ${efCount(52)} / 10 bài đã viết ${next}</a> <a class="alink" href="#doc-hinh">Đọc hình C · ${efCount()} / 10 bài đã viết ${next}</a></div>
 <p class="subtitle">${qs.length?'Chọn một chương, sau đó bấm Ôn câu sai hoặc đến hẹn.':links.some(x=>marked(x.code))?'Đã có câu tự ôn từ bản web. Khi muốn luyện câu có chấm điểm, hãy chọn một bài phía dưới.':'Trả lời một câu trong bài để bắt đầu tạo lịch ôn. Bạn có thể quay lại ngày mai để kiểm xem còn nhớ được gì.'}</p>
 <div class="qstats">${[[qs.length,'Câu đã làm'],[cnt,'Cần ôn'],[qs.filter(x=>x.spaced).length,'Đúng lại sau 24 giờ']].map(([v,t])=>`<div><b>${v}</b><span>${e(t)}</span></div>`).join('')}</div>
 ${webRecall()}${items.length?'<h2 class="und">Ôn theo chương</h2>'+items.map(({r,d,list})=>entry(r,'#status',d?d+' câu cần ôn · '+list.filter(t=>t.ok).length+' câu đúng lần gần nhất':'Chưa có câu đến hạn')).join(''):`<h2 class="und">Thử với một câu hỏi</h2>${['BS-005','BS-024','BS-072','RN-04'].map(k=>entry(by[k])).join('')}`}</div>
 <div class="asideb"><div class="fact"><h3>Điểm ở đâu?</h3><p>Trang chỉ đọc tiến độ mà trình duyệt này lưu được. Mở trên máy khác hoặc đổi giữa trang mạng và tệp tại máy có thể cho hai sổ khác nhau.</p><p>Chỉ tính câu đã chấm. Bài trên giấy và Colab để bạn tự đối chiếu.</p></div>${continueBox()}</div></div>`;
}
function scope(){
 const body=[
 ['Bạn đang có gì?',`Tủ hiện có ${rows.length} bài truy cập được từ cùng một mục lục. Handbook có 144 chương có bài học sâu từ A đến R. Có thêm 14 chương Scripting, 11 chương RNA-Seq, 8 bài đọc lịch sử và 19 bài đồng hành theo web. Các tủ giữ thứ tự riêng của từng nguồn.`],
 ['Độ sâu của bài học',`Các chương từ B đến R đi từ hình hoặc câu hỏi của sách đến mô hình tự thử, so hai hình, lời giải và bài biến đổi trong Colab. Mỗi chương chọn những ví dụ cốt lõi để bạn có thể tự diễn giải. Ở mốc N đến R, trọng tâm là đọc kết quả và phản biện bằng chứng. Những phần thực hành trên dữ liệu sinh học được giới hạn ở việc diễn giải tài liệu đã công bố. Bài tính dùng dữ kiện giả định. Số bài và trang tham chiếu cho biết bài nằm ở đâu. Chúng chưa chứng minh đã giảng hết mọi ví dụ của tác giả hoặc người đọc đã thành thạo.`],
 ['Đọc ấn bản nào?',`Các mốc trang thuộc bộ bốn tệp PDF của bộ sách 2024. Trình tự web được ghi riêng theo ngày 27/12/2026. Trang web có thể thêm mục, đổi tên, thứ tự hoặc tách sang sách khác. Mốc trang dẫn tới đoạn gần nhất trong bài. Một đoạn có thể giúp đọc nhiều mục nguồn.`],
 ['474 vị trí được tính thế nào?',`146 Handbook, 21 Scripting, 26 RNA-Seq, 13 ở sách đọc lịch sử, 41 Workflows, 23 ở khóa 2023, 71 ở FastTrack và 133 ở Applied. Kể cả trang mở đầu. 267 có ghi chép đọc, 140 có một phần và 67 mới có dấu mốc mục lục. Đây là trạng thái hồ sơ nguồn lúc đối chiếu. Kiểm lại danh mục khác với đọc lại toàn văn.`],
 ['Đường dẫn thay đổi',`Trong 133 mục Applied, 104 đường dẫn giữ lại, 25 đổi địa chỉ và 4 được bổ sung so với sổ trước. Những ghi chú theo địa chỉ cũ chỉ dùng để nối chủ đề. Một số trang cần đăng nhập. Phần này không sao lại toàn văn, đề thi, bản ghi lớp hay đáp án của tác giả.`],
 ['Hình và dữ kiện',`Có ${total(rows,'pics')} vùng trích trong bản dành cho người có sách, gồm ${total(rows.filter(z=>z.level==='A'),'pics')} ở đợt A, 97 ở mốc C và ${total(dRows,'pics')} ở mốc D. Năm mốc N–R có 343 vùng trích, 346 mô hình tương tác và 88 biểu đồ từ sổ. Năm mốc I–M có 294 vùng trích, 452 mô hình tương tác và 96 biểu đồ từ sổ. Bốn mốc E–H có 279 vùng trích, 343 mô hình tương tác và 76 biểu đồ từ sổ. Mốc D có ${D.guidedD.steps} bước đọc ở ${D.guidedD.photos} hình, ${total(dRows,'art')} hình tương tác và 25 hình kết quả từ mã. Mốc C có 90 bước đọc ở 33 hình và 23 hình kết quả do BioAtlas tạo từ mã Python. ${D.on?'Trang công khai dùng sơ đồ tự vẽ. Khi có sẵn gói riêng, dùng nút ảnh trong từng chương để đọc kèm. Gói chỉ được mở trên thiết bị trong thẻ hiện tại.':'Ảnh được đặt ngay trong bài. Tệp .bsa trong thư mục học dùng để mở cùng trang mạng tương ứng.'} Ví dụ mô phỏng, dữ liệu giả và lời giải tự kiểm do BioAtlas biên soạn. Không suy kết quả thực tế từ ví dụ tự đặt.`],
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
 const keyMini=/^on-[I-R]-[17]$/.test(here)?here[3]+here[5]:null,fresh=routeEH(here),lab=here==='colab'||sub!=null,main=keyMini?'on':fresh?'moc-I':dCourse||dCap||dWrite||dMath?'moc-D':course||cap||math||writing?'moc-C':road?'lo-trinh':lab?'colab':pt||w?'phien-ban':b||folio?'sach':here;
 $$('.tap a').forEach(a=>a.hash==='#'+main?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const badge=rows.reduce((n,r)=>n+due(r),0);$('#duenum').textContent=badge||'';
 let html=keyMini?miniScene(keyMini):fresh?fresh.html:dWrite?efShow(dWrite[1],true):dMath?sumD():dCourse?pathD():dCap?finalD():writing?efShow(writing[1]):math?sumRoom():course?cPath():cap?finalMark():road?syllabus():folio?atPage(folio[1],Number(folio[2])):b?outline(b):pt?detail(pt):w?webList(w):here==='phien-ban'?webView():here==='on'?review():here==='hoc-sau'?deep():lab?labsView(sub):here==='pham-vi'?scope():shelves();
 root.innerHTML=html;
 if(keyMini)attachMini(keyMini);if(fresh?.cap)attachEH(fresh.letter);if(dCap)loadD();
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
 if(document.querySelector('#doi-ma-hinh')?.open)return;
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
