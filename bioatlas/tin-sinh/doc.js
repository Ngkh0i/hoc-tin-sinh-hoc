'use strict';
(()=>{
const data=window.TIN_SINH_02;
const by=id=>document.getElementById(id), all=(q,w=document)=>Array.from(w.querySelectorAll(q)), doc=by('doc'), menu=by('menu'), search=by('search'), side=by('side');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const norm=t=>String(t).toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const groups={P6:'P6',P1:'P1',MGMA:'MGMA',JCS:'JCS',Nen:'Nền'};
const intros={P6:'Thử đọc lại một tỷ lệ, một điểm trên hình hoặc một ngưỡng quyết định.',P1:'Đối chiếu phiên bản, bằng chứng và giới hạn của một báo cáo.',MGMA:'Đọc từ lượt quan sát tới cách nhóm và so sánh kết quả qua từng buổi.',JCS:'Đọc một kết luận như người phản biện. Giữ đúng quần thể và phạm vi của từng hình.',Nen:'Làm quen với sai số, dự báo và cách đọc bảng đối chiếu.'};
const base='bioatlas02:tin-sinh:r1:',local=base+'device:',notes=base+'note.';
const labels={dudoan:'Dự đoán đầu tiên',tulam:'Bài tự làm',ghichu:'Ghi chú',tucham:'Tự đánh giá',nho1:'Sau một ngày',nho7:'Sau bảy ngày'};
const fields=Object.keys(labels), lookup=new Map(data.map(a=>[a.id,a]));
const key=(a,f)=>notes+a.group+'.'+a.id+'.'+f;
const allowed=new Map(data.flatMap(a=>fields.map(f=>[key(a,f),[a,f]])));
const seen=new Map(data.map(a=>[a.id,norm([a.id,a.session,a.title,a.term,a.en,a.defn,a.lbl,a.q].join(' '))]));
const mem=new Map();let enabled=true,flashId=0,route='',filter='',act=null,tab='bang',solved=false,alt=false,chosen=null,declared=false,scrollBack=null,stage=null,showInline=false;
let tuTraLoi=false,daMo=false;
function cheLuaChon(){
 const b=by('blind'),c=by('choices'),s=by('truoc');
 if(!b||!c||!s)return;
 b.hidden=solved;
 c.hidden=tuTraLoi&&!daMo&&!solved;
 s.hidden=!c.hidden;
 b.textContent=c.hidden?'Mở hai phương án':'Che phương án';
 b.setAttribute('aria-expanded',String(!c.hidden));
}
const media=matchMedia('(max-width:960px)');
const today=()=>new Intl.DateTimeFormat('vi-VN').format(new Date());
function load(k,d=''){if(mem.has(k))return mem.get(k);try{return JSON.parse(localStorage.getItem(k)??'null')??d}catch{enabled=false;return d}}
function tell(t){by('live').textContent=t;clearTimeout(flashId);flashId=setTimeout(()=>by('live').textContent='',3200)}
function put(k,v){
 mem.set(k,v);
 try{localStorage.setItem(k,JSON.stringify(v))}catch{enabled=false;tell('Chỉ giữ tạm trong thẻ này. Hãy xuất một bản ghi chép.')}
}
const read=(a,f)=>{const v=load(key(a,f));return typeof v==='string'?v:''};
function annotate(a,f,v){if(allowed.has(key(a,f))&&typeof v==='string')put(key(a,f),v)}
const addr=(a,step='')=>'#bai/'+a.id+(step?'/'+step:'');
const link=(a,text,cls='')=>'<a class="'+cls+'" href="'+addr(a)+'">'+esc(text||a.title)+'</a>';
const paras=lines=>lines.map(t=>'<p>'+esc(t)+'</p>').join('');
const last=()=>lookup.get(load(local+'last'))||lookup.get('p6-14')||data[0];
function setTheme(t){document.documentElement.dataset.tone=t;by('tone').textContent=t==='dark'?'Nền sáng':'Nền tối'}
setTheme(load(local+'tone','dark'));
by('tone').onclick=()=>{const t=document.documentElement.dataset.tone==='dark'?'light':'dark';setTheme(t);put(local+'tone',t)};
function resize(j,save=true){
 let size=Math.max(16,Math.min(24,Number(load(local+'size',innerWidth>=1660?19:18))+j||18));document.documentElement.style.setProperty('--s',size+'px');
 by('minus').disabled=size<=16;by('plus').disabled=size>=24;if(save)put(local+'size',size)
}
resize(0,false);by('minus').onclick=()=>resize(-1);by('plus').onclick=()=>resize(1);
function columns(){
 for(const [button,cls,id] of [['left','hideL','library'],['right','hideR','dock']]){
  const visible=!document.body.classList.contains(cls)&&!(id==='dock'&&media.matches);by(button).setAttribute('aria-expanded',visible);by(id).inert=!visible
 }
 showInline=media.matches||document.body.classList.contains('hideR');
 if(by('inline')){by('inline').hidden=!showInline;by('inline').innerHTML=showInline?panel(act,solved,alt):''}
}
for(let [id,k] of [['left','hideL'],['right','hideR']]){
 document.body.classList.toggle(k,!!load(local+k,id==='left'&&innerWidth<900));
 by(id).onclick=()=>{const f=document.body.classList.toggle(k);put(local+k,f);columns()}
}
media.addEventListener('change',columns);
function state(a){return read(a,'tucham')==='Tự giải thích được'?'✓':read(a,'tucham')==='Cần xem lại'?'↺':read(a,'dudoan')?'◐':''}
function nav(center=false){
 const z=norm(search.value);
 let arr=data.filter(a=>(!filter||a.group===filter)&&(!z||seen.get(a.id).includes(z)||norm(a.id).replaceAll(' ','')===z.replaceAll(' ','')));
 if(z)arr.sort((a,b)=>Number(norm(b.id)===z)-Number(norm(a.id)===z));
 by('size').textContent=data.length+' bài';
 by('found').textContent=arr.length+' bài · '+(filter?groups[filter]:'tất cả các tuyến');
 by('routes').innerHTML=['',...Object.keys(groups)].map(v=>'<button data-group="'+v+'" aria-pressed="'+(filter===v)+'">'+(groups[v]||'Tất cả')+'</button>').join('');
 let prev='',html='';
 const scroll=menu.scrollTop;
 for(const a of arr){
  if(prev!==a.group){prev=a.group;html+='<h3>'+groups[prev]+'</h3>'}
  html+='<a data-course="'+esc(a.id)+'" href="'+addr(a)+'" '+(act===a?'class="active" aria-current="page"':'')+'><small><span class="state">'+state(a)+'</span>'+esc(a.id)+' &nbsp;·&nbsp; '+esc(a.session)+'</small>'+esc(a.title)+'</a>'
 }
 menu.innerHTML=html||'<p class="tip" style="padding:.4em 1em">Chưa thấy kết quả. Thử mã bài hoặc đổi tuyến.</p>';
 if(center)menu.querySelector('.active')?.scrollIntoView({block:'nearest'});else menu.scrollTop=scroll;
}
by('routes').onclick=e=>{if(!e.target.hasAttribute('data-group'))return;filter=e.target.dataset.group;menu.scrollTop=0;nav()};
search.oninput=()=>{menu.scrollTop=0;nav()};
search.onkeydown=e=>{if(e.key==='Enter')menu.querySelector('a')?.click();if(e.key==='Escape'){search.value='';nav(true)}};
function panel(a,show,second,large=false){
 if(!a)return '';
 const grid=a.table.map(r=>r.slice());let label=a.lbl;
 if(show&&second){
  if(a.kind==='ban'){grid[2][2]='C.4, A.2, D.1';label='Trang 16 đổi một mã gốc và một số lần sửa'}
  if(a.kind==='vuon'){grid[1][2]='1';grid[3][2]='3';label='Số lượt sau khi sửa ở Q'}
  if(a.kind==='phieu'){grid[2][2]='7 cũ, 5 mới';grid[3][2]='Chưa rõ mã';label='Đợt hỏi có thêm người'}
  if(a.kind==='bac'){grid[2][2]='Hỏng';label='Giả sử B đã hỏng'}
 }
 const table=grid.map((row,i)=>'<tr>'+row.map((t,j)=>i?'<td>'+esc(t)+'</td>':'<th scope="col">'+esc(t)+'</th>').join('')+'</tr>');
 return '<section class="panel"><div class="pair"><div class="cap">Dữ kiện giả lập</div>'+(large?'':'<button class="text noPrint" data-open="zoom" aria-label="Phóng lớn bảng">Phóng to ↗</button>')+'</div><h3>'+esc(label)+'</h3>'+(show?window.hinh02(a,show,second):'')+'<div class="tbl" tabindex="0" role="region" aria-label="'+esc(label)+'"><table><thead>'+table[0]+'</thead><tbody>'+table.slice(1).join('')+'</tbody></table></div>'+(show?'':window.hinh02(a,show,second))+'</section>'
}
function glossary(a,go=true){
 return '<div class="gloss"><h3>'+esc(a.term)+'</h3><p class="en" lang="en">'+esc(a.en)+'</p><p>'+esc(a.defn)+'</p>'+(go?'<p class="small">'+link(a,a.id+' · '+a.title)+'</p>':'')+'</div>'
}
function field(a,f,title){
 return '<label>'+esc(title)+'<textarea maxlength="3200" data-field="'+f+'" aria-label="'+esc(labels[f])+'" placeholder="Viết bằng lời của em…">'+esc(read(a,f))+'</textarea></label>'
}
function selfgrade(a){
 return '<div class="row controls" role="group" aria-label="Tự đánh giá">'+['Cần xem lại','Tự giải thích được'].map(v=>'<button data-grade="'+v+'" aria-pressed="'+(read(a,'tucham')===v)+'">'+v+'</button>').join('')+'</div>'
}
function aside(){
 const opts=act?[['bang','Dữ kiện'],['tu','Tra từ'],['ghi','Ghi chú']]:[['bang','Đọc tiếp'],['tu','Tra từ']];
 if(!opts.find(x=>x[0]===tab))tab='bang';
 by('switch').innerHTML=opts.map(([v,t])=>'<button data-tab="'+v+'" aria-pressed="'+(v===tab)+'">'+t+'</button>').join('');
 if(tab==='ghi'&&act){
  side.innerHTML='<div class="cap">'+esc(act.id)+'</div><h2>Giữ lại một ý</h2>'+field(act,'ghichu','Điều kiện nào có thể làm em đổi kết luận?')+'<p class="small">'+(enabled?'Ghi trên trình duyệt này.':'Trình duyệt chỉ giữ tạm.')+'</p><h3>Dự đoán lần đầu</h3><p>'+esc(displayPick(read(act,'dudoan'))||'Chưa chọn.')+'</p><h3>Tự đánh giá</h3>'+selfgrade(act)
 }else if(tab==='tu'){
  side.innerHTML='<label class="cap" for="lookup">Tìm thuật ngữ</label><input id="lookup" placeholder="Ví dụ recall, mẫu số" type="search"><div id="matches"></div>';
  const draw=()=>{let z=norm(by('lookup').value);let options=data.filter(a=>norm(a.term+' '+a.en+' '+a.defn).includes(z));if(!z&&act)options=[act,...options.filter(a=>a!==act)];
   by('matches').innerHTML=options.map(a=>glossary(a,act!==a)).join('')||'<p>Thử từ ngắn hơn.</p>'};
  by('lookup').oninput=draw;draw()
 }else if(act){
  const same=data.filter(x=>x.group===act.group&&x!==act);
  const sect=[['mo','Tình huống'],['chon','Dự đoán'],['doc-so','Lần theo dữ kiện'],['doi','Đổi dữ kiện'],['nho','Gợi nhớ']];
  side.innerHTML=panel(act,solved,alt)+'<div class="guide">'+sect.filter((s,j)=>solved||j<2).map((s,i)=>'<a data-jump="'+s[0]+'" href="'+addr(act,s[0])+'">0'+(i+1)+' &nbsp; '+s[1]+'</a>').join('')+'</div><h3>'+esc(act.term)+'</h3><p class="tip" lang="en">'+esc(act.en)+'</p>'+(solved?'<p>'+esc(act.defn)+'</p>':'<p class="tip">Chọn một cách đọc trước khi mở lời giải.</p>')+(same.length?'<h3>Cùng tuyến</h3>'+same.slice(Math.max(0,same.indexOf(same.find(a=>data.indexOf(a)>data.indexOf(act)))-1)).slice(0,3).map(a=>link(a,a.id+' · '+a.title,'next')).join(''):'')
 }else{
  side.innerHTML='<div class="cap">Lần mở gần nhất</div><h2>'+esc(last().title)+'</h2>'+link(last(),'Tiếp tục · '+last().id,'go')+'<h3>Thử năm cách đọc</h3>'+['p6-14','p1-03','N01A','G1','K1'].map(k=>link(lookup.get(k),k+' · '+lookup.get(k).title,'next')).join('')+'<p class="tip">Mỗi ca là một ví dụ tự soạn. Khép vùng tra để đưa bảng vào giữa bài.</p>'
 }
 side.scrollTop=0;syncStep()
}
function syncStep(){
 const arr=all('[data-jump]',side);
 if(!arr.length)return;
 let i=arr.findLastIndex(el=>by(el.dataset.jump)?.getBoundingClientRect().top<=142);
 if(doc.scrollHeight-doc.scrollTop<=doc.clientHeight+2)i=arr.length-1;
 arr.forEach((el,j)=>{if(j===Math.max(i,0))el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')})
}
doc.onscroll=syncStep;
function answer(a){
 const has=chosen!==null,correct=chosen===a.ok,first=read(a,'dudoan');
 const challenge=([title,question,ans])=>'<h3>'+esc(title)+'</h3><p>'+esc(question)+'</p><details><summary>Xem cách kiểm</summary><p>'+esc(ans)+'</p></details>';
 const m=a.more.slice(0,a.them?-1:a.more.length).map(challenge).join('');
 const neu=a.them?'<section id="thu-lai"><div class="overline">Thử thêm <i></i> Tự bảo vệ kết luận</div>'+challenge(a.more.at(-1))+'</section>':'';
 return '<section class="answer" id="doc-so"><div class="overline">02 <i></i> Lần theo dữ kiện</div><h2>'+esc(a.term)+'</h2>'+
 '<p class="cross"><b>'+(has?(correct?'Đúng hướng. ':'Cần kiểm lại. '):'Kết luận. ')+'</b>'+esc(displayPick(a.options[a.ok],a))+'</p>'+paras(a.proof)+
 '<div class="warn cross"><b>Chỗ dễ đọc nhầm</b><p>'+esc(a.trap)+'</p></div>'+m+
 '<section id="doi"><h2>Đổi một điều kiện</h2><p>'+esc(a.test)+'</p>'+field(a,'tulam','Ghi kết luận và phép kiểm của em')+
 '<details id="solution"><summary>Đối chiếu lời giải</summary><p>'+esc(a.answer)+'</p><div class="cross"><b>Tự chấm</b><p>Em đã nêu đại lượng, chỉ ra dữ kiện thay đổi và giải thích giới hạn của câu kết chưa?</p>'+selfgrade(a)+'</div></details></section>'+neu+
 '<section id="nho"><h2>Gấp bài lại</h2><p>'+esc(a.recall)+'</p><details><summary>Nhớ lại sau một ngày và bảy ngày</summary>'+field(a,'nho1','Sau một ngày · trả lời khi đã che bài')+field(a,'nho7','Sau bảy ngày · đặt một ví dụ khác')+'</details></section>'+
 '<div class="row noPrint"><button data-open="redo">Làm lại từ đầu</button><button data-open="notes">Ghi chú</button></div>'+(first?'<p class="tip">Dự đoán đầu tiên vẫn được giữ trong ghi chép.</p>':'')+'</section>'
}
function displayPick(v,a=act){
 const i=a&&a.hien?a.options.indexOf(v):-1;
 return i<0?v:a.hien[i]
}
function savedHint(a,f,v){
 if(f!=='dudoan'||!a.hien)return esc(v);
 const label=displayPick(v,a);
 return esc(label)+(label!==v?'<small class="tip"> · Câu chữ trong tệp đã lưu · '+esc(v)+'</small>':'')
}
function paintChoices(a){
 const form=by('choices');
 form.innerHTML=a.options.map((t,j)=>{
  let flag=solved&&a.ok===j?'yes':solved&&chosen===j?'miss':'';
  return '<button class="choice '+flag+'" data-pick="'+j+'" '+(solved?'aria-disabled="true"':'')+'><b>'+('AB'[j])+'</b><span>'+esc(displayPick(t,a))+(flag?'<small>'+(flag==='yes'?'Phù hợp với dữ kiện':'Cách đã chọn')+'</small>':'')+'</span></button>'
 }).join('')+(solved?'':'<button class="text noPrint" data-open="explain">Xem lập luận trước</button>');
 by('result').innerHTML=solved?answer(a):'';
 cheLuaChon();
 if(by('inline'))by('inline').innerHTML=showInline?panel(a,solved,alt):'';
}
function lesson(a){
 daMo=false;
 const ar=data.filter(x=>x.group===a.group),ix=ar.indexOf(a),prev=ar[ix-1],next=ar[ix+1];
 doc.innerHTML='<article class="read"><section id="mo"><div class="overline">'+esc(a.session)+' <i></i> '+esc(a.id)+' <i></i> <b>'+(a.plus?'Bài bổ trợ':'Ca tự luyện')+'</b></div><h1>'+esc(a.title)+'</h1><p class="intro">'+esc(a.lead)+'</p></section>'+
 '<div id="inline" class="inline" hidden></div><section id="chon" class="pick"><div class="pair"><div class="overline">01 <i></i> Dự đoán</div><button id="blind" class="text noPrint" data-open="blind" aria-controls="choices">Che phương án</button></div><p class="question">'+esc(a.q)+'</p><div id="truoc" hidden><p class="tip">Tự ghi một câu trả lời và một dữ kiện khiến em chọn như vậy. Khi mở phương án, các bài sau vẫn sẽ che cho em tự giải trước.</p><div class="row noPrint"><button data-open="notes">Ghi lý do</button><button data-open="stopblind">Hiện sẵn ở các bài sau</button></div></div><div id="choices"></div></section>'+
 '<div id="result"></div><footer><div class="byline">BioAtlas · Bài luyện tự soạn theo mạch '+esc(a.session)+'. Số liệu và tình huống đều giả lập. <button class="text noPrint" data-open="scope">Phạm vi bài học</button></div><div class="way">'+(prev?link(prev,'← '+prev.id):'<a href="#muc">Thư mục</a>')+'<span class="small">'+(ix+1)+' / '+ar.length+'</span>'+(next?link(next,next.id+' →'):'<a href="#on">Ôn lại →</a>')+'</div></footer></article>';
 columns();paintChoices(a);
}
function hub(){
 const counts=Object.keys(groups).map(g=>{const ar=data.filter(a=>a.group===g);
 return '<section><div class="pair"><h3>'+groups[g]+'</h3><small>'+ar.length+' bài</small></div><p>'+intros[g]+'</p>'+link(ar[0],'Đọc từ '+ar[0].id+' →')+'<br><button class="text" data-shelf="'+g+'">Lọc mục lục</button></section>'}).join('');
 doc.innerHTML='<article class="read hub"><div class="overline">BioAtlas <i></i> Tự học Tin sinh</div><h1>Đọc bằng chứng</h1><p class="intro">Từ một con số trên hình, em có thể ký tên vào câu kết luận nào? Hãy thử chọn trước, lần theo từng hàng rồi đổi một dữ kiện để xem lời giải có còn đứng vững.</p><div class="road">'+counts+'</div><h2>Ba hướng tự học</h2><p>Đi theo các buổi MGMA, tập phản biện ở JCS hoặc củng cố kỹ năng nền qua P6, P1 và các bài đọc kết quả dự báo. Mỗi tuyến có thứ tự riêng. Mã bài giúp đối chiếu giữa các lần học.</p><p class="small">Các tình huống ở đây do BioAtlas biên soạn. Phạm vi MGMA gồm các chương đã có từ buổi 1–4 và 20–35. <button class="text" data-open="scope">Xem phạm vi</button></p></article>'
}
function glossaryPage(){
 const items=data.slice().sort((a,b)=>a.term.localeCompare(b.term,'vi'));
 doc.innerHTML='<article class="read hub"><div class="overline">Sổ tra <i></i> '+items.length+' mục</div><h1>Việt – Anh theo bài</h1><p>Chọn thuật ngữ để quay về đúng tình huống. Tìm có dấu hoặc không dấu đều được.</p><input type="search" id="dictionary" aria-label="Tìm thuật ngữ" placeholder="Mẫu số, recall, phiên bản…"><div id="words"></div></article>';
 const box=by('dictionary'),draw=()=>{const t=norm(box.value);by('words').innerHTML=items.filter(a=>norm([a.id,a.term,a.en,a.defn].join(' ')).includes(t)).map(a=>glossary(a)).join('')||'<p>Chưa thấy thuật ngữ này.</p>'};box.oninput=draw;draw()
}
function review(){
 const ar=data.filter(a=>fields.some(f=>read(a,f)));
 const marked=ar.filter(a=>state(a)==='↺'),done=ar.filter(a=>state(a)==='✓');
 const set=(title,items)=>items.length?'<h2>'+title+'</h2>'+items.map(a=>'<div class="gloss"><div class="cap">'+esc(a.id)+' · '+esc(a.session)+'</div><h3>'+esc(a.recall)+'</h3><p>'+link(a,'Quay về bài')+'</p><details><summary>Viết từ trí nhớ</summary><div data-chapter="'+a.id+'">'+field(a,'nho1','Ôn sau một ngày')+field(a,'nho7','Ôn sau bảy ngày')+'</div></details></div>').join(''):'';
 doc.innerHTML='<article class="read"><div class="overline">Tự kiểm <i></i> trên trình duyệt này</div><h1>Thử nhớ mà không nhìn bảng</h1><p>Đã có ghi chép ở '+ar.length+' bài. Em tự đánh giá cần xem lại '+marked.length+' bài và tự giải thích được '+done.length+' bài.</p>'+set('Cần xem lại',marked)+set('Chưa tự đánh giá',ar.filter(a=>!marked.includes(a)&&!done.includes(a)))+set('Thử lại sau một tuần',done)+(ar.length?'':'<p>'+link(last(),'Chọn một ca để bắt đầu →')+'</p>')+'</article>'
}
function move(step){
 const dst=by(step);if(!dst)return;
 dst.scrollIntoView({block:'start'});syncStep()
}
function router(){
 let [key,id,step]=location.hash.slice(1).split('/');
 if(key==='doc'){doc.focus();return}
 if(!key){key='bai';id=last().id}
 const a=key==='bai'?lookup.get(id):null;
 if(act&&act===a&&step&&by(step)){move(step);return}
 const unknown=!a&&!['tra','on','muc'].includes(key);
 act=a||null;route=key;solved=false;alt=false;chosen=null;tab='bang';
 if(act){
  if(filter&&filter!==act.group)filter='';
  if(search.value&&!seen.get(act.id).includes(norm(search.value)))search.value='';
  put(local+'last',act.id);lesson(act)
 }else if(key==='tra')glossaryPage();else if(key==='on')review();else hub();
 if(unknown)tell('Chưa có mã bài này. Hãy chọn từ mục lục.');
 document.title=(act?act.id+' · '+act.title:key==='tra'?'Từ điển':key==='on'?'Ôn lại':'Đọc bằng chứng')+' · BioAtlas';
 by('here').textContent=act?act.session+'   /   '+act.id:'Các tuyến học';
 doc.scrollTop=0;columns();aside();nav(true);
 if(step&&by(step))move(step)
}
function modal(title,s){
 by('modalTitle').textContent=title;by('inside').innerHTML=s;
 if(!by('overlay').open)by('overlay').showModal();
 by('overlay').scrollTop=0;
}
by('close').onclick=()=>by('overlay').close();
by('overlay').addEventListener('close',()=>{by('inside').innerHTML='';stage=null});
function notesModal(){
 const ar=data.filter(a=>fields.some(f=>read(a,f)));
 modal('Ghi chép của em','<p>'+ar.length+' bài có ghi chép trong trình duyệt này. '+(enabled?'Ghi chú được giữ trên máy.':'Không lưu bền được, hãy xuất bản dự phòng ngay.')+'</p><p class="muted">Trang chỉ đọc dữ liệu của những bài tự luyện này. Chuyển máy hoặc đổi thư mục có thể làm thay đổi nơi trình duyệt tìm ghi chép.</p><div class="row controls"><button class="go" data-open="export">Xuất bản riêng</button><button data-open="import">Đọc tệp đã xuất</button></div><p class="tip">Một số lựa chọn được viết lại cho rõ. Tệp giữ câu chữ của lần thiết kế đầu để đọc được cả bản cũ. Giữ tệp đã xuất ở nơi riêng. Khi hai bản khác nhau, em sẽ được chọn theo từng ghi chép trước khi nhập.</p>'+
 (act?'<h3>'+esc(act.title)+'</h3>'+field(act,'ghichu','Ghi chú cho '+act.id):'')+ar.map(a=>'<details><summary>'+esc(a.id+' · '+a.title)+'</summary>'+fields.filter(f=>read(a,f)).map(f=>'<p><b>'+labels[f]+'</b> · '+savedHint(a,f,read(a,f))+'</p>').join('')+'</details>').join(''))
}
by('book').onclick=notesModal;
function exportNotes(){
 const dataOut={};
 for(const [k,[a,f]] of allowed){const t=read(a,f);if(t.trim())dataOut[k]=t}
 const blob=new Blob([JSON.stringify({bo:'ts02-tu-luyen',phien:1,ghichep:dataOut},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Tin-sinh-ghi-chep-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)
}
by('restore').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>20*1024*1024)throw Error();
  const r=JSON.parse(await f.text());
  if(r.bo!=='ts02-tu-luyen'||r.phien!==1||!r.ghichep||typeof r.ghichep!=='object'||Array.isArray(r.ghichep))throw Error();
  const staged=[];
  for(const [k,v] of Object.entries(r.ghichep)){
   if(!allowed.has(k)||typeof v!=='string'||v.length>3200)throw Error();
   const [a,field]=allowed.get(k),now=read(a,field);
   if(field==='dudoan'&&v&&!a.options.includes(v))throw Error();
   if(field==='tucham'&&v&&!['Cần xem lại','Tự giải thích được'].includes(v))throw Error();
   if(v.trim()&&v!==now)staged.push({k,v,a,field,now})
  }
  stage=staged;
  const collisions=stage.filter(z=>z.now.trim());
  modal('So hai bản ghi chép','<p>'+stage.length+' mục có thể nhập. '+collisions.length+' mục đang khác nhau. Mặc định giữ nội dung hiện có. Bỏ qua mục trống.</p>'+stage.map((z,j)=>z.now.trim()?'<section><h3>'+esc(z.a.id+' · '+labels[z.field])+'</h3><p>Trên máy · '+savedHint(z.a,z.field,z.now)+'</p><p>Trong tệp · '+savedHint(z.a,z.field,z.v)+'</p><label><input type="checkbox" data-use="'+j+'"> Dùng bản trong tệp</label></section>':'').join('')+(stage.length?'<p><button data-open="apply" class="go">Nhập các mục đã chọn và mục mới</button></p>':''))
 }catch{stage=null;modal('Không nhập tệp','<p>Tệp không đúng mẫu ghi chép của phiên này hoặc có mã lạ. Nội dung cũ được giữ nguyên.</p>')}
};
function applyNotes(){
 if(!stage)return;
 const selected=stage.filter((x,j)=>!x.now.trim()||document.querySelector('[data-use="'+j+'"]')?.checked);
 if(selected.some(x=>x.now!==read(x.a,x.field))){modal('Đã có thay đổi','<p>Đọc lại tệp trước khi nhập để so với nội dung vừa sửa.</p>');return}
 for(const x of selected)annotate(x.a,x.field,x.v);
 by('overlay').close();stage=null;router();tell('Đã nhập '+selected.length+' mục. Các mục còn lại được giữ nguyên.')
}
function solve(v){
 if(!act||solved)return;
 chosen=v;solved=true;
 if(v!==null&&!read(act,'dudoan'))annotate(act,'dudoan',act.options[v]);
 alt=false;tab='bang';paintChoices(act);aside();nav(true);
 const target=by('doc-so');target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start'})
}
function click(e){
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(d.pick!==undefined){solve(+d.pick);return}
 if(d.tab){tab=d.tab;aside();return}
 if(d.grade&&act){
  annotate(act,'tucham',d.grade);
  for(const el of all('[data-grade]'))el.setAttribute('aria-pressed',el.dataset.grade===d.grade);
  nav(true);tell('Đã ghi tự đánh giá.');return
 }
 if(d.alt!==undefined&&act&&solved){
  alt=d.alt==='1';const t=side.scrollTop;
  all('.panel').forEach(n=>{const modalView=!!n.closest('dialog');n.outerHTML=panel(act,true,alt,modalView)});
  side.scrollTop=t;return
 }
 if(d.shelf){filter=d.shelf;search.value='';menu.scrollTop=0;nav();if(by('library').inert)by('left').click();search.focus();return}
 if(d.jump&&act){e.preventDefault();history.replaceState(null,'',addr(act,d.jump));move(d.jump);return}
 if(b.tagName==='A'&&b.hash===location.hash){e.preventDefault();if(b.hash==='#doc')doc.focus();else{doc.scrollTop=0;tab='bang';aside()}return}
 switch(d.open){
  case 'blind':
   if(by('choices').hidden){daMo=true}else{tuTraLoi=true;daMo=false}
   cheLuaChon();return;
  case 'stopblind':tuTraLoi=false;daMo=true;cheLuaChon();by('blind').focus();return;
  case 'zoom':modal(act.id+' · Đối chiếu',panel(act,solved,alt,true));break;
  case 'notes':if(showInline)notesModal();else{tab='ghi';aside();side.querySelector('textarea')?.focus()}break;
  case 'export':exportNotes();break;
  case 'import':by('restore').click();break;
  case 'apply':applyNotes();break;
  case 'explain':solve(null);break;
  case 'redo':history.replaceState(null,'',addr(act));router();(by('choices').hidden?by('blind'):by('choices').querySelector('button')).focus({preventScroll:true});break;
  case 'scope':modal('Đọc đến đâu, kết luận đến đó','<p>Các bài tự soạn giúp em luyện đọc dữ kiện và kiểm một kết luận trên giấy. Mã bài giữ đường đối chiếu với tuyến học tương ứng. Tình huống, bảng và hình minh họa dùng số liệu giả lập.</p><p>P6 và P1 đi theo kỹ năng của từng bài. Nhãn bổ trợ đánh dấu những mục giải thích thêm. Các chương MGMA chỉ nằm ở buổi 1–4, 20–35. JCS giữ hai nhóm theo năm. Tuyến nền chọn các câu hỏi về dự báo.</p><p>Ghi chép và tự đánh giá do em tự nhập. Mở lời giải hay lướt hết trang không được tính là đã hiểu bài.</p>');break;
 }
}
document.addEventListener('click',click);
document.addEventListener('input',e=>{
 const n=e.target,f=n.dataset?.field;if(!fields.includes(f))return;
 const k=n.closest('[data-chapter]')?.dataset.chapter;
 const a=k?lookup.get(k):act;if(!a)return;
 annotate(a,f,n.value);
 if(!k)for(let node of all('[data-field="'+f+'"]'))if(node!==n&&!node.closest('[data-chapter]'))node.value=n.value;
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||by('overlay').open)return;
 if(e.key==='/'){e.preventDefault();if(by('library').inert)by('left').click();search.focus();search.select()}
});
window.addEventListener('storage',e=>{if(allowed.has(e.key)){mem.delete(e.key);nav(true);tell('Một thẻ khác vừa sửa ghi chép. Mở lại mục để đối chiếu.')}});
window.addEventListener('beforeprint',()=>{if(act){by('inline').hidden=false;by('inline').innerHTML=panel(act,false,false)}});
window.addEventListener('afterprint',columns);
window.addEventListener('hashchange',router);
router();
})();
