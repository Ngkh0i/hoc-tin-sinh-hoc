/* Tủ sách Biostar · mọi thao tác đọc và tìm đều ở máy người học */
(()=>{
'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)),e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'), rich=x=>e(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>'),f=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[._—–\s-]+/g,' ').trim();
const root=$('#tusach'),D=JSON.parse($('#mucluc').textContent),{rows,books,links,labs}=D,by=Object.fromEntries(rows.map(v=>[v.key,v])),T=g=>books.find(b=>b.g===g),B='ba.bsb.v1.',U='ba.bsa.a1.',get=(s,base)=>{try{return JSON.parse(localStorage.getItem(s))??base}catch(err){return base}}, put=(s,v)=>{try{localStorage.setItem(s,JSON.stringify(v));return true}catch(err){return false}}, query=$('#tim'),pad=x=>String(x).padStart(2,'0'), total=(a,n)=>a.reduce((t,v)=>t+v[n],0);
const ico=(s,cls='')=>`<svg class="ico ${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${s}"/></svg>`;
const next=ico('M4 12H20m-7-7 7 7-7 7'),arrow=ico('M5 19 19 5M7 5h12v12'),back=ico('M20 12H4m7-7-7 7 7 7'),check=ico('M3 13l6 6L21 5');
const sRows=g=>rows.filter(q=>q.g===g),sLinks=g=>links.filter(q=>q.g===g),state=r=>get((r.level==='A'?U:B)+r.n,{}),done=r=>Object.values(state(r).q||{}),due=r=>done(r).filter(v=>v&&(!v.ok||v.due<=Date.now())).length,post=k=>by[k].href;
const ext=(url,label,cls='')=>`<a class="foreign ${cls}" target="_blank" rel="noopener noreferrer" href="${e(url)}">${e(label)} ${arrow}</a>`;
const home=`<a class="return" href="#sach">${back} Tủ sách</a>`;
const route=()=>location.hash.slice(1)||'sach';
const labels={doc:'Có ghi chép đọc',mot_phan:'Đọc một phần',muc_luc:'Mới có mục lục'};
const level=r=>r.level==='A'?'Học sâu A':r.level==='B'?'Học sâu B':r.g==='H'?'Bài nền':({S:'Đọc lệnh',R:'Đọc báo cáo',C:'Phản biện',W:'Hồ sơ','23':'Theo buổi','25':'Theo buổi','26':'Chuyên đề'}[r.g]);
const range=r=>r.g==='23'?'Buổi '+(r.start-1)+'–'+(r.end-1):r.g==='25'?['Buổi 1–4','Buổi 5–8','Buổi 9–11','Buổi 12–14'][r.n-601]:['H','S','R','C'].includes(r.g)?'Tr. '+r.start+(r.start!==r.end?'–'+r.end:''):r.unit+' mục học';
const shelfTitle=b=>b.g==='C'?'Coronavirus Genome Analysis':b.g==='S'?'Scripting':b.g==='H'?'The Biostar Handbook':b.name;
function toc(active){
 const stripe=(label,arr)=>`<div class="sectitle">${label}</div>${arr.map(t=>`<a class="titem ${active===t.g?'sel':''}" href="#${t.branch}"><span>${e(t.title)}</span><span>${sRows(t.g).length}</span></a>`).join('')}`;
 return `<div class="catalog" role="navigation" aria-label="Các đầu sách">${stripe('Bốn quyển',books.slice(0,4))}${stripe('Theo trang web',books.slice(4))}<div class="cut"></div><a class="titem" href="#hoc-sau">Tám chương sâu</a><a class="titem" href="#phien-ban">Tra 474 mục web</a><a class="titem" href="#pham-vi">Nguồn và phạm vi</a></div>`
}
function recommendations(seq,notes=true){
 return `<div class="recommend"><h3>${notes?'Đọc tiếp':'Lối vào cho người mới'}</h3>${seq.map(([k,why])=>`<a class="step" href="${post(k)}"><span>${k}</span><b>${e(why||by[k].name)}</b></a>`).join('')}</div>`
}
function continueBox(){
 let last=get(B+'last',{}),r=by[last.key];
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
 <div class="barbtn"><a class="start" href="${post('BS-005')}">Bắt đầu từ nền sinh học ${next}</a><a class="soft" href="#hoc-sau">Xem 8 chương sâu</a></div>
 ${last||`<a class="smallnote" href="#pham-vi">Bản này bao quát đến đâu? ${arrow}</a>`}</div><div class="demo" id="preview">${preview(false)}</div></section>`;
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
 <div class="barbtn"><a class="start" href="${ls[0].href}">${hand?'Mở chương 1':'Mở bài đầu'} ${next}</a><a class="soft" href="#web-${g}">${web.length} mục web</a>${hand?'<a class="soft" href="#hoc-sau">Tám chương sâu</a>':''}</div>
 <p class="blurb">${e(b.note)}</p>${prefix}${render}</div><div class="asideb">${continueBox()}<div class="fact"><h3>Trong phần này</h3>
 <div>${ls.length} bài · ${total(ls,'quiz')} câu tự kiểm</div>${art?`<div>${art} vùng trích ${D.on?'trong gói riêng':'đặt trong bài'}</div>`:''}
 <a class="alink" href="#web-${g}">Tra từng vị trí web ${next}</a><a class="alink" href="#colab-${ls[0].nb}">Tìm sổ đầu tiên ${arrow}</a></div>${recommendations(seq[g].map(k=>[k]))}</div></div>`
}
function deep(){
 return `<div class="bsgrid">${toc()}<div class="centerb">${home}<h1>Tám chương học sâu</h1>
 <p class="subtitle">Mỗi chương có một ca vận dụng, một sổ Colab riêng và các cặp hình để so. Mở chương theo câu hỏi bạn muốn giải.</p>
 <h2 class="und">Đợt B · Đọc hình và kiểm kết luận</h2>${rows.filter(r=>r.level==='B').map(r=>entry(r)).join('')}
 <h2 class="und">Đợt A · Nền tảng</h2>${rows.filter(r=>r.level==='A').map(r=>entry(r)).join('')}</div>
 <div class="asideb"><div class="fact"><h3>Đối chiếu hai hình</h3><p>Đọc tên hai thước. Ghi một điều giữ nguyên và một điều thay đổi.</p>
 ${[['BS-054','Hai nhóm giao nhau'],['BS-072','Đọc nét trong hộp'],['BS-112','Hai tổng 99% và 101%'],['BS-121','Hai thang màu']].map(([k,v])=>`<a class="step" href="${post(k)}#so-1"><span>${k}</span><b>${v} ${next}</b></a>`).join('')}</div>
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
 <div class="smalllinks">${x.tags.map(t=>`<a title="${e(by[t].name)}" href="${post(t)}#thuc-hanh">${t}</a>`).join('')}</div></div>`;
 let groups=[['B','Bốn sổ học sâu B'],['A','Bốn sổ học sâu A'],['S','Scripting'],['R','RNA-Seq'],['C','Đọc bằng chứng'],['W','Workflows'],['23','Khóa 2023'],['25','FastTrack 2025'],['26','Applied 2026'],['H','Handbook theo 27 phần']];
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
 <p class="subtitle">${qs.length?'Chọn một chương, sau đó bấm Ôn câu sai hoặc đến hẹn.':links.some(x=>marked(x.code))?'Đã có câu tự ôn từ bản web. Khi muốn luyện câu có chấm điểm, hãy chọn một bài phía dưới.':'Trả lời một câu trong bài để bắt đầu tạo lịch ôn. Bạn có thể quay lại ngày mai để kiểm xem còn nhớ được gì.'}</p>
 <div class="qstats">${[[qs.length,'Câu đã làm'],[cnt,'Cần ôn'],[qs.filter(x=>x.spaced).length,'Đúng lại sau 24 giờ']].map(([v,t])=>`<div><b>${v}</b><span>${e(t)}</span></div>`).join('')}</div>
 ${webRecall()}${items.length?'<h2 class="und">Ôn theo chương</h2>'+items.map(({r,d,list})=>entry(r,'#status',d?d+' câu cần ôn · '+list.filter(t=>t.ok).length+' câu đúng lần gần nhất':'Chưa có câu đến hạn')).join(''):`<h2 class="und">Thử với một câu hỏi</h2>${['BS-005','BS-024','BS-072','RN-04'].map(k=>entry(by[k])).join('')}`}</div>
 <div class="asideb"><div class="fact"><h3>Điểm ở đâu?</h3><p>Trang chỉ đọc tiến độ mà trình duyệt này lưu được. Mở trên máy khác hoặc đổi giữa trang mạng và tệp tại máy có thể cho hai sổ khác nhau.</p><p>Chỉ tính câu đã chấm. Bài trên giấy và Colab để bạn tự đối chiếu.</p></div>${continueBox()}</div></div>`;
}
function scope(){
 const body=[
 ['Bạn đang có gì?',`Bốn chương đã ra mắt thuộc đợt A. Tủ hiện có ${rows.length} bài truy cập được từ cùng một mục lục. Tám chương Handbook theo mạch học sâu, 136 chương còn lại là bài nền. Có thêm 14 chương Scripting, 11 chương RNA-Seq, 8 bài đọc lịch sử và 19 bài đồng hành theo web. Các tủ giữ thứ tự riêng của từng nguồn.`],
 ['Độ sâu của bài học',`Các chương B đi từ hình hoặc câu hỏi của sách đến mô hình tự thử, so hai hình, lời giải và bài biến đổi trong Colab. Bài nền tập trung một vài ý chính. Số bài và trang tham chiếu cho biết bài nằm ở đâu. Chúng chưa chứng minh đã giảng hết mọi ví dụ của tác giả hoặc người đọc đã thành thạo.`],
 ['Đọc ấn bản nào?',`Các mốc trang thuộc bộ bốn tệp PDF của bộ sách 2024. Trình tự web được ghi riêng theo ngày 27/12/2026. Trang web có thể thêm mục, đổi tên, thứ tự hoặc tách sang sách khác. Mốc trang dẫn tới đoạn gần nhất trong bài. Một đoạn có thể giúp đọc nhiều mục nguồn.`],
 ['474 vị trí được tính thế nào?',`146 Handbook, 21 Scripting, 26 RNA-Seq, 13 ở sách đọc lịch sử, 41 Workflows, 23 ở khóa 2023, 71 ở FastTrack và 133 ở Applied. Kể cả trang mở đầu. 267 có ghi chép đọc, 140 có một phần và 67 mới có dấu mốc mục lục. Đây là trạng thái hồ sơ nguồn lúc đối chiếu. Kiểm lại danh mục khác với đọc lại toàn văn.`],
 ['Đường dẫn thay đổi',`Trong 133 mục Applied, 104 đường dẫn giữ lại, 25 đổi địa chỉ và 4 được bổ sung so với sổ trước. Những ghi chú theo địa chỉ cũ chỉ dùng để nối chủ đề. Một số trang cần đăng nhập. Phần này không sao lại toàn văn, đề thi, bản ghi lớp hay đáp án của tác giả.`],
 ['Hình và dữ kiện',`Có ${total(rows,'pics')} vùng trích trong bản dành cho người có sách, gồm ${total(rows.filter(z=>z.level==='A'),'pics')} ở đợt A. ${D.on?'Trang công khai dùng sơ đồ tự vẽ. Khi có sẵn gói riêng, dùng nút ảnh trong từng chương để đọc kèm. Gói chỉ được mở trên thiết bị trong thẻ hiện tại.':'Ảnh được đặt ngay trong bài. Tệp .bsa trong thư mục học dùng để mở cùng trang mạng tương ứng.'} Ví dụ mô phỏng, dữ liệu giả và lời giải tự kiểm do BioAtlas biên soạn. Không suy kết quả thực tế từ ví dụ tự đặt.`],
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
   const pack= r.level==='A'?'Anh-sach.bsa':({H:'Anh-Handbook-B.bsa',C:'Anh-Doc-B.bsa',S:'Anh-Scripting-B.bsa',R:'Anh-RNAseq-B.bsa'})[t.g];
   return `<section class="pdfbook">${ttl}<small class="pdfid">${r.key} · ${e(level(r))} · tr. ${r.start}–${r.end}</small><h2><a href="${r.href}">${e(r.name)}</a></h2>
   ${ids.length?ids.map(piece).join(''):`<p>${hint}</p>`}
   ${pics.length&&D.on?`<p class="packhint">Để so với trang gốc, vào bài rồi chọn <b>Mở ảnh riêng</b> và tệp <b>${pack}</b> trên máy.</p>`:''}
   <div class="pdfneigh"><a href="${r.href}">Đầu chương</a><a href="${r.href}#thuc-hanh">Thực hành</a>${r.level==='B'||r.level==='A'?`<a href="${r.href}#ca">Ca vận dụng</a>`:''}</div></section>`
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
 const lab=here==='colab'||sub!=null,main=lab?'colab':pt||w?'phien-ban':b||folio?'sach':here;
 $$('.tap a').forEach(a=>a.hash==='#'+main?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const badge=rows.reduce((n,r)=>n+due(r),0);$('#duenum').textContent=badge||'';
 let html=folio?atPage(folio[1],Number(folio[2])):b?outline(b):pt?detail(pt):w?webList(w):here==='phien-ban'?webView():here==='on'?review():here==='hoc-sau'?deep():lab?labsView(sub):here==='pham-vi'?scope():shelves();
 root.innerHTML=html;
 document.title=(root.querySelector('h1')?.textContent||'Tủ sách')+' · BioAtlas';
 if(w){const old=filters.get(w.g);if(old){$('#subset').value=old[0];$('#statusfilter').value=old[1]}subset(w.g)}
 if(move){root.focus({preventScroll:true});window.scrollTo(0,0);if(sub)document.getElementById('s-'+sub)?.scrollIntoView({block:'start'})}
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
