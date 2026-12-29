'use strict';
(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const out=$('main'),left=$('#left'),right=$('#right'),rb=$('#rightBody'),pop=$('#pop'),toast=$('#toast');
if(!window.BA01||!window.AIO_LOG||!window.AIO_TRY){out.innerHTML='<p class="status">Thiếu tệp đọc. Hãy mở index.html cùng thư mục với muc.js, so.js, thu.js và các thư mục bai, hinh.</p>';return}
const {folders:mods,items:cat,words}=window.BA01,S=window.AIO_LOG,tryit=window.AIO_TRY;
const data=window.AIO_DATA=Object.create(null),promises={},ids=Object.keys(cat),moduleIds=Object.keys(mods);
const esc=t=>String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const inline=t=>esc(t).replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\n/g,'<br>');
const low=t=>String(t||'').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim();
const has=(a,k)=>Object.hasOwn(a,k),valid=k=>has(cat,k),moduleOK=k=>has(mods,k);
const label={bai:'Bài học',vqa:'VQA',duan:'Dự án'};
const a=(route,text,c='')=>`<a href="#${esc(route)}" class="${c}">${esc(text)}</a>`;
const btn=(act,title,k='',c='')=>`<button type="button" data-a="${act}" data-k="${esc(k)}" class="${c}">${esc(title)}</button>`;
const url=(k,s='')=>'bai/'+k+(s?'/'+s:'');
const typeList=(m,t)=>mods[m].ids.filter(k=>!t||cat[k].type===t),labId=(item,i)=>item.id+'-c'+(i+1);
const getSteps=x=>x.lab?.steps||x.steps||[];
const storedTime=d=>new Date(d).toLocaleDateString('vi-VN');
const validMark=s=>/^[a-zA-Z0-9-]{1,70}$/.test(s||'');
const usable=path=>typeof path==='string'&&/^(?:bai|xuong)\/[A-Za-z0-9-]+(?:\/[A-Za-z0-9-]+)?$/.test(path)&&valid(path.split('/')[1]);
const done=k=>!!S.current.done[k],sumdone=arr=>arr.filter(done).length;
const timer={};let obj=null,id='',mod='',view='',mark='',current='',pin='',tabs='word',epoch=0,sections=[],watch=0,ready=false,focusBefore=null,autoFolded=false;
const drafts=new Map(),savedAt=new Map(),quizView=new Map(),hinted=new Set(),positions=new Map();
let anchors=[],ask='',title='AIO',inlineCode=[],compared=null;
function say(v){toast.textContent=v;toast.classList.add('show');clearTimeout(timer.pop);timer.pop=setTimeout(()=>toast.classList.remove('show'),4000)}
function load(m){
 if(data[m])return Promise.resolve(data[m]);
 if(promises[m])return promises[m];
 if(!moduleOK(m))return Promise.reject(Error('Sai mã'));
 return promises[m]=new Promise((good,bad)=>{
  const src=document.createElement('script');src.src='bai/'+m+'.js';src.async=true;
  const fail=()=>{delete promises[m];src.remove();bad(Error('Thiếu gói '+m))};
  src.onload=()=>{if(!data[m]||!mods[m].ids.every(k=>has(data[m],k)))return fail();good(data[m])};src.onerror=fail;document.head.appendChild(src);
 });
}
function parse(){
 let q=location.hash.slice(1);
 try{q=decodeURIComponent(q)}catch{q='err'}
 if(!q||q==='nha'||q==='noi-dung')q='thu-vien';
 if(/^c(?:[1-9]|1[0-3])$/.test(q))q='bai/VQA-175-'+q.slice(1).padStart(2,'0');
 const tgt=fastJump.get(low(q));if(tgt)q=url(tgt.k,tgt.section);
 if(valid(q))q='bai/'+q;
 if(q.startsWith('xuong/'))q='bai/'+q.slice(6);
 if(q.startsWith('module/'))q='nhom/'+q.slice(7);
 const [mode,k,s,...rest]=q.split('/');
 if(['thu-vien','du-an','cua-toi'].includes(mode)&&!k&&!s&&!rest.length)return [mode,'','',''];
 if(mode==='nhom'&&moduleOK(k)&&!s&&!rest.length)return [mode,'',k,''];
 if(mode==='bai'&&valid(k)&&(!s||validMark(s))&&!rest.length)return [mode,k,cat[k].m,s||''];
 return ['err','','',''];
}
function showDialog(t,body,css=''){
 if(!pop.open)focusBefore=document.activeElement;
 $('#pop-title').textContent=t;$('#pop-body').innerHTML=body;pop.className=css;
 if(!pop.open)pop.showModal();$('#pop-body').scrollTop=0;
}
pop.addEventListener('close',()=>{if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});$('#pop-body').replaceChildren()});
function allsearch(){
 showDialog('Tìm bài hoặc thuật ngữ','<input id="search-all" type="search" placeholder="Nhập mã bài, mã câu, ô mã hoặc thuật ngữ" aria-label="Tìm bài hoặc thuật ngữ"><div id="results"></div>','seek');
 const inp=$('#search-all');inp.value=ask;inp.focus();inp.select();inp.oninput=()=>{ask=inp.value;results()};results();
}
const fastJump=new Map(),amap=window.BA01.versions,priorId=new Map(Object.entries(amap).map(([k,v])=>[v,k])),activeQuestions=new Set();
 const currentID=s=>has(amap,s)?amap[s]:s;
for(const k of ids){
 const one=cat[k];
 for(let j=1;j<=one.nq;j++){
  const old=k+(one.type==='vqa'?'-r1-q':'-q')+j,q=currentID(old);
  activeQuestions.add(q);
  if(q!==old)fastJump.set(low(old),{k,section:q,what:'Bản mới của câu '+j});
  fastJump.set(low(q),{k,section:q,what:'Câu '+j});
 }
 for(let j=1;j<=one.nc;j++){
  const cell=k+'-c'+j;fastJump.set(low(cell),{k,section:cell,what:'Ô mã '+j})
 }
 for(const z of one.tasks)fastJump.set(low(z),{k,section:z,what:'Bài tự làm'});
 for(const [j,t]of one.terms.entries())fastJump.set(low(k+'-s'+(j+1)),{k,section:k+'-s'+(j+1),what:t})
}
const corpus=ids.map(k=>[k,low([k,cat[k].title,cat[k].intro,cat[k].terms.join(' '),mods[cat[k].m].label].join(' '))]);
const lex=words.map(([vi,en,k,sec])=>({vi,en,k,sec,key:low(vi+' '+en+' '+k)}));
function results(){
 const q=low(ask),pieces=q.split(/\s+/).filter(Boolean),hit=t=>pieces.every(v=>t.includes(v));
 const target=fastJump.get(q);
 if(target){
  const {k,section,what}=target;
  $('#results').innerHTML='<div class="kicker">Khớp chính xác</div>'+a(url(k,section),section+'  ·  '+what,'result')+a(url(k),'Mở từ đầu  ·  '+cat[k].title,'result');return
 }
 const found=corpus.filter(([k,t])=>hit(t)).sort((x,y)=>Number(low(y[0])===q)-Number(low(x[0])===q)||Number(low(cat[y[0]].title).includes(q))-Number(low(cat[x[0]].title).includes(q)));
 const defs=q?lex.filter(t=>hit(t.key)):[];
 const group=q?moduleIds.filter(m=>hit(low(m+' '+mods[m].label+' '+mods[m].title))):[];
 $('#results').innerHTML=`<div class="kicker">${found.length} mục đọc · ${defs.length} mục tra</div>${found.length&&low(found[0][0])===q?a(url(found[0][0]),found[0][0]+'  ·  '+cat[found[0][0]].title,'result'):''}${group.map(m=>a('nhom/'+m,m+'  ·  '+mods[m].label,'result')).join('')}${defs.slice(0,10).map(o=>a(url(o.k,o.sec),o.vi+' · '+o.en+' / '+o.k,'result term')).join('')}${found.filter(([k])=>low(k)!==q).slice(0,80).map(([k])=>a(url(k),k+'  ·  '+cat[k].title,'result')).join('')}${!found.length&&!defs.length&&!group.length?'<p>Thử từ ngắn hơn hoặc tìm không dấu.</p>':found.length>80||defs.length>10?'<p class="soft">Thêm từ khóa để thu hẹp danh sách.</p>':''}`;
}
function wholeToc(){
 return `<div class="over">${a('thu-vien','Lộ trình AIO')}</div>${moduleIds.map(m=>`<a class="navlink ${m===mod?'selected':''}" href="#nhom/${m}"${m===mod?' aria-current="page"':''}><b>${m}</b><span>${esc(mods[m].label)}</span></a>`).join('')}<hr>${a('du-an','Tất cả 41 dự án','softlink')}${a('cua-toi','Điểm dừng và ghi chú','softlink')}`;
}
function asideToc(){
 if(!id){left.innerHTML=wholeToc();const el=$('.selected',left);if(el&&el.offsetTop>left.clientHeight-65)left.scrollTop=el.offsetTop-100;return}
 const same=cat[id].type;
 left.innerHTML=`<div class="over">${a('nhom/'+mod,'←  '+mod+'  /  '+mods[mod].label)}</div><div class="eyeline">${id}</div>${a(url(id),cat[id].title,'in-title')}<div id="inner-nav">${sections.map(([s,t],i)=>`<a class="navlink" href="#${url(id,s)}" data-jump="${s}"><b>${String(i+1).padStart(2,'0')}</b><span>${esc(t)}</span></a>`).join('')}</div><hr><details class="others"><summary>${same==='duan'?'Dự án cùng nhóm':'Các bài cùng nhóm'}</summary>${typeList(mod,same).map(k=>a(url(k),k+'  ·  '+cat[k].title,k===id?'softlink selected':'softlink')).join('')}</details>${a('thu-vien','Tất cả chủ đề','softlink')}`;left.scrollTop=0;
}
function crumbs(m,k){
 return `<nav class="crumbs" aria-label="Đường dẫn">${a('thu-vien','AIO')}<span>/</span>${a('nhom/'+m,m+' · '+mods[m].label)}${k?' <span>/</span> '+esc(k):''}</nav>`;
}
function list(keys){
 return `<div class="booklist">${keys.map(k=>{const c=cat[k];return `<a href="#${url(k)}"><span class="kid">${k}${done(k)?' ✓':''}</span><div><b>${esc(c.title)}</b><span>${esc(c.intro)}</span></div><span class="stat">${c.nq?c.nq+' câu':'Dự án'}<br>${c.nc} ô mã</span><i>→</i></a>`}).join('')}</div>`;
}
function home(){
 title='Tự học AI';
 const last=S.current.where,go=usable(last?.url)?[last.url,'Học tiếp · '+last.url.split('/')[1]]:[url('WU-01'),'Bắt đầu từ Warm-up'];
 return `<div class="welcome"><div class="intro"><div class="kicker">Sổ học · 01</div><h1>Tự học AI</h1><p>Từ điều kiện đầu tiên trong Python đến mô hình nhìn ảnh và trả lời câu hỏi. Đoán kết quả, kiểm từng bước rồi đổi một dữ kiện.</p><div class="row">${a(go[0],go[1],'button primary')}${a('du-an','Xem dự án','button')}</div></div>
 <a class="spotlight" href="#bai/VQA-175-12"><div class="eyeline">Phòng thử  /  VQA</div><div class="swatch"><span>Trái</span><span>Phải</span></div><strong>Chỉ hỏi bên phải, vì sao phải thử đổi cả ô trái?</strong><span class="line-go">Thử trên bốn ảnh →</span></a></div>
 <div class="sectionTitle"><h2>Học theo chủ đề</h2><span>193 bài · 41 dự án · 13 chương VQA</span></div>
 <div class="pathgrid">${moduleIds.map(m=>{
  const c=mods[m],proj=typeList(m,'duan'),le=c.ids.length-proj.length;
  return `<a href="#nhom/${m}"><div class="kid">${m}<i>↗</i></div><strong>${esc(c.label)}</strong><span>${le} ${m==='VQA'?'chương':'bài'}${proj.length?'  ·  '+proj.length+' dự án':''}${sumdone(c.ids)?'  ·  ✓ '+sumdone(c.ids):''}</span></a>`
 }).join('')}</div>${guide()}`;
}
function guide(){return `<details class="plain"><summary>Học khi không có mạng và lưu tiến độ</summary><p>Bài đọc, bảng, hình, câu hỏi và đầu ra mã nằm trong bộ đọc này. Dùng phím / để tìm, Esc để đóng. Gõ M08-09-q3 để đi thẳng tới câu 3, hoặc M08-09-c1 để vào ô mã đầu tiên. Có thể thu hai cột bên và ghim bảng cần so.</p><p>Chỉ đánh dấu đã học khi bạn tự làm được. Ghi chú và lần làm bài lưu trong trình duyệt đang dùng khi có thao tác. Bản mở từ ổ đĩa và trang trực tuyến có thể dùng vùng lưu khác nhau. Hãy tải bản sao từ mục Dấu đã lưu trước khi chuyển máy.</p><p>Ví dụ và câu tự luyện do bộ sách tự soạn. Các đoạn mã có thể tải thành sổ Python sạch. Trang chỉ hiện đầu ra đã lưu, không chạy Python trong trình duyệt. Chưa kiểm việc chạy trên máy chủ Colab.</p></details>`}
function group(){
 const c=mods[mod],labs=typeList(mod,'duan'),b=c.ids.filter(k=>!labs.includes(k));
 title=c.label;
 return `${crumbs(mod)}<div class="kicker">${mod}   /   ${esc(c.label)}</div><h1>${esc(c.title)}</h1><p class="lead">${esc(c.goal)}</p>
 <div class="row">${a(url(b[0]),mod==='VQA'?'Chương đầu':'Bài đầu','button primary')}${labs.length?a(url(labs[0]),'Vào xưởng','button'):a(url('M08-15'),'Về bài nền M08-15','button')}</div>
 <div class="sectionTitle"><h2>${mod==='VQA'?'Chuyên đề độc lập':'Bài học'}</h2><span>Đã đánh dấu ${sumdone(b)}/${b.length}</span></div>${list(b)}
 ${labs.length?'<h2>Dự án cùng chủ đề</h2>'+list(labs):''}${mod==='M08'?'<h2>Học tiếp</h2>'+a('nhom/VQA','13 chương hỏi đáp bằng ảnh →','button'):''}`;
}
function projects(){
 title='Xưởng dự án';
 return `<div class="kicker">41 dự án tự làm</div><h1>Xưởng dự án</h1><p class="lead">Chọn bài toán, lập bảng trên giấy rồi so kết quả từng ô mã. Mỗi dự án kèm một phiếu 10 phút và hai lần gợi nhớ.</p>${moduleIds.filter(m=>typeList(m,'duan').length).map(m=>`<h2>${a('nhom/'+m,m+' · '+mods[m].label)}</h2>${list(typeList(m,'duan'))}`).join('')}`;
}
function shelf(){
 const st=S.current;title='Dấu đã lưu';
 const entries=(b,notes)=>Object.entries(b).filter(([u])=>usable(u)).map(([u,t])=>`<div class="entry">${a(u,u.split('/').slice(1).join('  /  '))}<p>${inline(t)}</p></div>`).join('')||'<p class="soft">Chưa có mục trong bộ đọc này.</p>';
 const at=Object.keys(st.quiz).filter(k=>st.quiz[k].length&&activeQuestions.has(k));
 const qs=new Set(at.map(k=>k.split(/-(?:r\d+-)?q\d+$/)[0])),labs=Object.keys(st.pract).filter(k=>valid(k)&&st.pract[k].length);
 return `<div class="kicker">Sổ trong trình duyệt</div><h1>Dấu đã lưu</h1><p>Đã đánh dấu ${sumdone(ids)}/247 mục. Đã trả lời ${at.length} câu và tự chấm ${labs.length} dự án. Đây là hoạt động bạn đã lưu, chưa phản ánh mức nhớ.</p><div class="row">${usable(st.where?.url)?a(st.where.url,'Về điểm dừng','button primary'):''}${btn('copyLog','Tải bản sao sổ cá nhân')}</div>
 ${oldSection(st)}<h2>Đánh dấu</h2>${entries(st.stars)}<h2>Ghi chú</h2>${entries(st.notes,true)}<h2>Đã đánh dấu học xong</h2>${list(ids.filter(done))||''}
 <h2>Bài có lần làm</h2>${list([...qs,...labs])}${guide()}`;
}
function details(q,ans,tag='Tự kiểm',hint=false){
 return `<details class="check"${hint?' data-hint':''}><summary><span class="eyeline">${esc(tag)}</span>${inline(q)}<small>Mở cách giải</small></summary><div>${inline(ans)}</div></details>`
}
function media(title,body,className=''){
 const idx=inlineCode.push({title,body})-1;
 return `<figure class="${className}"><figcaption><strong>${esc(title)}</strong><div>${btn('zoom','Phóng',idx,'tiny')}${btn('push','Ghim',idx,'tiny')}</div></figcaption>${body}</figure>`;
}
function table(h,rs){
 if(!rs?.length)return '';
 const markup=`<div class="scroll" tabindex="0" aria-label="${esc(h)}"><table><thead><tr>${rs[0].map(x=>`<th scope="col">${inline(x)}</th>`).join('')}</tr></thead><tbody>${rs.slice(1).map(r=>`<tr>${r.map((x,i)=>i?`<td>${inline(x)}</td>`:`<th scope="row">${inline(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 return media(h,markup)
}
function visual(b){
 if(b.type==='flow')return media(b.caption,`<ol class="flow">${b.rows.map((z,i)=>`<li><span>${i+1}</span><div><b>${inline(z[0])}</b> · ${inline(z[1])}<p>${inline(z.slice(2).join(' '))}</p></div></li>`).join('')}</ol>`);
 const values=b.rows.map(z=>Number(String(z[1]).replace('−','-').replace(',','.'))),lim=Math.max(...values.map(Math.abs),1),neg=values.some(v=>v<0);
 return media(b.caption,`<div class="chart">${b.rows.map(([k,n,t],i)=>{
  const v=values[i],rate=Math.abs(v/lim*100),bar=neg?rate/2:rate;
  return `<div class="chartrow"><b>${esc(k)}</b><div class="graph" style="--origin:${neg?50:0}%"><i style="width:${bar}%;left:${neg?(v<0?50-bar:50):0}%;background:var(--${v<0?'amber':'accent'})"></i></div><strong>${esc(n)}</strong><p>${inline(t)}</p></div>`
 }).join('')}</div>`);
}
function block(b){
 switch(b.type){
  case 'p':return `<p>${inline(b.text)}</p>`;
  case 'cell':return a(url(id,labId(obj,b.num-1)),`Ô ${b.num}  ·  ${obj.lab.steps[b.num-1].title} ↗`,'cellref');
  case 'check':return details(b.text,b.note);
  case 'math':return `<div class="math"><div>${inline(b.text)}</div>${b.note?'<p>'+inline(b.note)+'</p>':''}</div>`;
  case 'error':return `<div class="caution"><span class="eyeline">Dễ nhầm</span>${inline(b.text)}</div>`;
  case 'table':return table(b.caption,b.rows);
  case 'chart':case 'flow':return visual(b);
  default:return '';
 }
}
function section(s,t,html,kicker='',cls=''){
 sections.push([s,t]);return `<section class="chapter ${cls}" data-section="${s}" id="${s}"><div class="minor">${esc(kicker||String(sections.length).padStart(2,'0'))}</div><div class="headsec"><h2>${inline(t)}</h2>${a(url(id,s),'#','anchor')}</div>${html}</section>`;
}
function pane(i,st){
 const lines=st.code.split('\n').map((t,k)=>`<span class="line" data-row="${k+1}">${esc(t)||' '}</span>`).join('');
 const snippet=`<pre class="code" tabindex="0" aria-label="Mã Python ô ${i+1}"><code>${lines}</code></pre>`;
 const pre=`<pre tabindex="0" class="output">${esc(st.out||'Ô này không in văn bản. Kiểm theo mô tả bên dưới.')}</pre>`;
 const pic=st.pic?media(st.title,`<img loading="lazy" alt="${esc(st.title+' · '+st.observe)}" width="${st.pw}" height="${st.ph}" src="${esc(st.pic)}">`,'plot'):'';
 const z=inlineCode.push({title:'Ô '+(i+1)+' · '+st.title,body:'<div class="fullcode">'+snippet+'<div>'+pre+`<p>${inline(st.observe)}</p></div></div>`})-1;
 return `<article class="cell" id="${labId(obj,i)}" data-stop="${labId(obj,i)}">
  <h3><span class="kid">Ô ${i+1}</span> ${esc(st.title)}</h3><p>${inline(st.task)}</p>
  <div class="split"><div><div class="codehead">Python <div class="row">${btn('softwrap','Một dòng',i,'tiny')}${btn('clip','Sao chép',i,'tiny')}</div></div>${snippet}</div>
  <div class="checkOut"><div class="codehead">Kết quả ${btn('out','Đối chiếu',z,'tiny')}</div>
  <div class="hiddenOut"><p>Đoán trước một dòng đầu ra, rồi mở để so.</p></div>
  <div hidden class="shownOut">${pre}<p>${inline(st.observe)}</p><div class="row">${btn('zoom','Xem rộng',z,'tiny')}${btn('push','Ghim cả ô',z,'tiny')}</div></div></div></div>${pic?'<div class="seeplot" hidden>'+pic+'</div>':''}</article>`;
}
// Đồ hình mới. Cùng dữ kiện số như bài tự soạn. Không dùng tài nguyên ngoài.
const art=(()=>{
 const e=(x,y,value,size=16,align='middle',c='currentColor',w=500)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${align}">${esc(value)}</text>`;
 const ln=(x,y,u,v,col='var(--line)',sw=1,dash='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
 const rect=(x,y,w,h,edge,fill='none',opacity=1,sw=2,dash='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${edge}" stroke-width="${sw}" stroke-dasharray="${dash}" fill="${fill}" fill-opacity="${opacity}"/>`;
 const teal='var(--accent)',rust='var(--amber)',ink='var(--ink)',faint='var(--muted)';
 const svg=(w,h,alt,body)=>`<svg role="img" aria-label="${esc(alt)}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><title>${esc(alt)}</title>${body}</svg>`;
 const frame=(s,cls='')=>`<div class="plane ${cls}">${s}</div>`;
 function grid(nx,ny,u,x,y,lab=1){
  let b='';
  for(let i=0;i<=nx;i++){
   b+=ln(x+i*u,y,x+i*u,y+u*ny);
   if(i%lab===0)b+=e(x+i*u,y-7,i,14,'middle',faint)
  }
  for(let j=0;j<=ny;j++){
   b+=ln(x,y+j*u,x+u*nx,y+j*u);
   if(j%lab===0)b+=e(x-10,y+j*u+5,j,14,'end',faint)
  }
  return b;
 }
 function common(){
  const u=32,x=32,y=29,alt='Lưới 7 × 7. Hai hình vuông có cạnh 5 ô và lệch nhau 2 ô theo x và y. Phần giao có chấm.';
  let b=grid(7,7,u,x,y)+rect(x,y,u*5,u*5,teal,teal,.1,3)+rect(x+2*u,y+2*u,5*u,5*u,rust,rust,.08,3,'9 4');
  for(let j=2;j<5;j++)for(let i=2;i<5;i++)b+=`<circle cx="${x+(i+.5)*u}" cy="${y+(j+.5)*u}" r="4.5" fill="currentColor"/>`;
  return media('Đếm theo ô vuông',frame(svg(285,276,alt,b)+`<div class="axistext"><span class="eyeline">Mỗi bước trên trục dài 10</span><ul><li><b class="st-a">Nét liền</b> đi từ (0, 0) đến (5, 5).</li><li><b class="st-b">Nét đứt</b> đi từ (2, 2) đến (7, 7).</li></ul><p>Đếm các ô có chấm rồi lần theo đường bao ngoài. Ô trắng ở hai góc có thuộc hình nào không?</p></div>`,'common'),'afig')
 }
 function pairBox(kind){
  const second=kind==='Q',x=29,y=28,u=22,x1=second?0:3,y1=second?1:2,w=second?10:6;
  const bounds=second?'(0, 1) → (10, 5)':'(3, 2) → (9, 6)';
  let s=grid(12,8,u,x,y,2);
  s+=rect(x+2*u,y+u,u*6,u*4,teal,teal,.12,3);
  s+=rect(x+x1*u,y+y1*u,w*u,u*4,rust,rust,.075,2.6,'9 4');
  s+=e(x+u*(x1+w/2),y+u*(y1+2)+6,'+',23,'middle',rust,800);
  s+=e(158,229,kind+'    '+bounds,16,'middle',ink,600);
  return svg(315,242,'Lưới 12 trên 8. Đích từ (2,1) tới (8,5). Hộp '+kind+' từ '+bounds,s)
 }
 function projectBoxes(){
  return media('Cùng một đích, hai lần dự đoán',`<p><b class="st-a">Nét liền</b> là đích. <b class="st-b">Nét đứt</b> là dự đoán. Dấu cộng ở tâm dự đoán. Hai trục tính theo pixel từ góc trên trái.</p>`+frame(pairBox('P')+pairBox('Q'),'dual')+`<p>Trước khi tính IoU, chỉ ra hình có phần giao lớn hơn. Với Q, hai cạnh ngang nằm trên cạnh đích ở đoạn nào?</p>`,'afig')
 }
 function scene(shift){
  const title=shift?'Cảnh 2  ·  P ở [25,100)':'Cảnh 1  ·  P ở [0,75)';
  let b=e(12,23,title,17,'start',ink,650);
  const x=40,w=2.42;
  for(const v of [0,25,50,75,100]){
   const t=x+v*w;b+=e(t,53,v,15,'middle',faint)+ln(t,60,t,223)
  }
  const rows=[['A',0,100],['B',25,70],['P',shift,75],['Q',0,75],['R',80,10]];
  rows.forEach(([n,i,d],idx)=>{
   const c=idx<2?teal:rust,y=66+idx*32+(idx>=2?8:0);
   b+=e(20,y+15,n,16,'middle',c,650)+rect(x+i*w,y,d*w,17,c,c,idx===2?.42:.16,1.8,idx===2?'5 2':'');
  })
  return svg(309,238,title+'. A từ 0–100, B 25–70. Q 0–75, R 80–90. Dải đứng giống nhau.',b)
 }
 function nms(){
  return media('Giữ Q và R, chỉ dịch P',frame(scene(0)+scene(25),'dual')+`<p>Trục ngang đo x. Mỗi hàng vẽ riêng một hộp để dễ so, tất cả có cùng độ cao và cùng vị trí y. Đặt hai đầu ngón tay lên phần chung của P và Q ở từng cảnh. Chỗ nào có đúng một nửa hợp?</p>`,'afig')
 }
 function gate(){
  return media('Đặt chuông ở 18 giờ ngày 9',frame(svg(584,160,'Đúng 18 giờ vẫn nhận nhãn ngày 6. Một phút sau, nhãn ngày 6 đã quá giờ cho lượt dự báo này.',
   ln(48,80,534,80,faint,2)+ln(292,34,292,131,ink,2,'4 4')+e(292,24,'Phát dự báo',16,'middle',ink,600)+
   [110,292,474].map((x,i)=>`<circle cx="${x}" cy="80" r="6" fill="${i===2?rust:teal}"/>`+e(x,112,['17 giờ 59','18 giờ 00','18 giờ 01'][i],17)+e(x,139,['Sớm 1 phút','Đúng giờ','Trễ 1 phút'][i],15,'middle',faint)).join('')),'wide')+
   '<p>Thử hai lịch nhận của cùng bản chốt ngày 6. Đánh dấu nhãn có được phép dùng trước khi lấy trung bình.</p>','afig')
 }
 function score(){
  return media('Một từ đúng, hai mẫu số',`<div class="fracboard"><section><b>Máy nêu</b><p><em>đỏ</em></p></section><section><b>Đề cần</b><p><em>bút</em> <em>đỏ</em></p></section><section><b>Dẫn đã gắn</b><p><em>đúng</em> <em>thêm sai</em></p></section><section><b>Dẫn cần có</b><p><em>đúng</em></p></section></div><p>Thẻ A. Tự điền số khớp trên số đã nêu ở cột trái, số khớp trên số cần ở cột phải. Dòng từ và dòng dẫn cho hai phân số nào? Nhân trong từng cột trước khi kết hợp hai cột.</p>`,'afig')
 }
 return {unit:u=>u.id==='M09-06-s1'?common():'',transfer:()=>id==='M09-04'?nms():'',project:()=>({'M08-C01':projectBoxes,'M03-C04':gate,'CK-C01':score})[id]?.()||''}
})();
function exercise(x){
 return x.practice.map((p,j)=>{
  const [ask,stub,grader,sol]=p.cells;
  const first=1+getSteps(x).length+2*j;
  return `<article class="drill" data-stop="${stub.id}" id="${stub.id}"><div class="eyeline">${esc(x.id)} · Tự làm ${j+1} · ${p.n} ca thử</div><h3>${esc(p.title)}</h3>
  <div class="trial"><div class="assignment"><p>${inline(p.ask)}</p><p>${inline(p.example)}</p></div>
  <aside class="draft"><b>Điền ở ô mã ${first}</b><pre class="code starter" tabindex="0"><code>${esc(stub.text)}</code></pre>
  <p>Mở sổ, lưu bản sao. Điền lời giải, chạy ô ${first} rồi ô ${first+1}. Tìm theo tên hàm nếu số ô thay đổi.</p><div class="row">${btn('drillNb','Tải sổ bài này','','tiny')+btn('drillHow','Dùng Colab','','tiny')}</div></aside></div>
  <details class="check"><summary><span class="eyeline">Sau khi thử</span>Đọc lời giải và đổi dữ kiện<small>Mở đối chiếu</small></summary>
  <div><p>${inline(p.why)}</p><pre tabindex="0" class="code starter"><code>${esc(p.answer)}</code></pre><p>${inline(p.again)}</p>${p.againWhy?details('Chốt phép thử thứ hai',p.againWhy,'Thử lại'):''}</div></details></article>`
 }).join('');
}
function oldWarning(q){
 const prev=priorId.get(q.id);
 if(!prev)return '';
 const n=S.current.quiz[prev]?.length||0;
 return `<p class="qversion">Đề đã đổi. ${n?'Giữ riêng '+n+' lượt ở mã '+esc(prev)+'. ':''}Mã hiện tại là ${esc(q.id)}.</p>`
}
function oldSection(st){
 const old=Object.keys(amap).filter(k=>st.quiz[k]?.length);
 if(!old.length)return '';
 return `<details class="check"><summary>${old.length} câu đã đổi đề · Lịch sử giữ riêng</summary><div><p>Giữ số lượt ở đúng phiên bản đã làm. Mở liên kết để thử câu mới. Kết quả cũ không được tính vào câu mới.</p>${old.map(x=>`<p>${a(url(fastJump.get(low(x)).k,amap[x]),x+' → '+amap[x])} · ${st.quiz[x].length} lượt cũ</p>`).join('')}</div></details>`
}

function pract(){
 const work=cat[id].type==='duan',cells=getSteps(obj);
 return section('ma','Thực hành bằng Python',`<p>${inline(work?obj.aim:obj.lab.predict)}</p><div class="row">${btn('nb','Tải sổ .ipynb','','primary')}${btn('how','Cách dùng với Colab')}</div><p class="soft">${cells.length} ô ví dụ và ${obj.practice.length} bài tự làm có chấm · ${cat[id].type==='vqa'?'Phép tính mới, đã kiểm cục bộ.':'Mã tự soạn với dữ liệu giả. Đầu ra đã lưu từ các lần kiểm cục bộ.'} Tự chạy lần lượt từ ô đầu nếu muốn đổi dữ kiện.</p>${cells.map((st,i)=>pane(i,st)).join('')}${work?'':obj.lab.extension.map(([q,an])=>details(q,an,'Thử đổi một điều')).join('')}${exercise(obj)}`,'Thực hành');
}
function oldTries(q){
 const a=S.current.quiz[q.id]||[],b=a.filter(t=>q.choices[t[1]]);
 if(!b.length)return 'Chưa ghi lần làm';
 const good=q.choices[b[0][1]].correct;
 return (good?'Đúng lần đầu':'Lần đầu cần xem lại')+' · '+b.length+' lượt · '+storedTime(b[b.length-1][0])
}
function qcard(q,i){
 const cur=quizView.get(q.id),open=cur!==undefined;
 return `<article id="${q.id}" class="question" data-quiz="${i}" data-stop="${q.id}"><div class="eyeline">Câu ${i+1}  /  ${obj.quiz.length}</div><h3>${inline(q.prompt)}</h3>${oldWarning(q)}
 <div class="options">${q.choices.map(({answer,correct,why},j)=>`<button type="button" data-a="pick" data-k="${j}" class="option ${open?(correct?'correct':cur===j?'wrong':'read'):''}" ${open?'disabled':''}><span>${'ABCD'[j]}</span><span>${inline(answer)}${open?`<small>${cur===j?'Đã chọn · ':''}${correct?'Đáp án đúng · ':''}${inline(why)}</small>`:''}</span></button>`).join('')}</div>
 <div class="row">${open?`<strong role="status">${q.choices[cur].correct?'Đúng.':'Xem lại lý do.'}</strong> ${btn('again','Làm lại',i,'tiny')} ${a(url(id,q.section),'Trở về ý liên quan ↖','tiny')}`:''}<span class="soft">${oldTries(q)}</span></div></article>`;
}
function quizzes(){return section('tu-luyen','Tự luyện',`<p>Có ${obj.quiz.length} câu tự soạn. Chọn một phương án trước khi xem lý do của từng lựa chọn. Lần đầu được giữ khi làm lại.</p>${obj.quiz.map(qcard).join('')}`,'Kiểm lại bằng câu mới')}
function miniWork(){
 let z=obj.short;
 return section('muoi-phut','Phiếu 10 phút',`<h3>${esc(z.title)}</h3><p>${inline(z.src)}</p>${table('Dữ kiện của phiếu',z.table)}${z.mini.map(([tm,t,q,ans])=>details(q,ans,tm+' · '+t,true)).join('')}`,'Bài ngắn tự làm')
}
function grade(){
 const hist=S.current.pract[id]||[];
 return `<form id="score"><h3>Lưu lần tự chấm</h3><div class="row"><label>Thời điểm<select id="when"><option value="0">Bài chính · 10 điểm</option>${hist.length?'<option value="1">Ôn sau 1 ngày · 2 điểm</option><option value="7">Ôn sau 7 ngày · 2 điểm</option>':''}</select></label>
 <label>Điểm <input type="number" id="grade" min="0" max="10" step="1" required></label><label><input type="checkbox" id="help" ${hinted.has(id)?'checked':''}> Có gợi ý</label><button class="primary">Lưu điểm</button></div>
 <p class="soft">Bài chính theo thang trên. Mỗi lần ôn, một điểm cho kết quả, một điểm cho lập luận. Thời điểm do bạn khai báo.</p>${hist.length?'<ul>'+hist.slice(-8).map(v=>`<li>${storedTime(v[0])} · ${v[1]?'Ngày '+v[1]:'Bài chính'} · ${v[2]}/${v[1]?2:10} · ${v[3]?'Có gợi ý':'Tự làm'}</li>`).join('')+'</ul>':''}</form>`;
}
function project(){
 return section('yeu-cau','Chốt quy tắc và dữ kiện',`<p>${inline(obj.aim)}</p><dl class="req">${obj.rules.map(([t,q])=>`<dt>${esc(t)}</dt><dd>${inline(q)}</dd>`).join('')}</dl><div class="caution"><span class="eyeline">Viết dự đoán</span>${inline(obj.first)}</div>${art.project()}${tryit.render(id)}`,'Dự án · '+obj.time+' phút gợi ý')
  +pract()+section('bien-the','Đổi dữ kiện và tự giải',`<p>${inline(obj.new)}</p>${details('Tự nêu căn cứ trước khi đối chiếu.',obj.solution,'Lời giải biến thể',true)}<h3>Sản phẩm cần có</h3><p>${inline(obj.submit)}</p>`,'Làm lại')+
  miniWork()+section('danh-gia','Tự chấm và gợi nhớ',table('Thang 10 điểm',[['Điểm','Điều cần kiểm'],...obj.rubric])+`<h3>Một ngày sau</h3><p>${inline(obj.day)}</p><h3>Bảy ngày sau</h3><p>${inline(obj.week)}</p>${grade()}`,'Tự chấm');
}
function lesson(){
 const z=obj.transfer,focus=tryit.render(id);
 return `${details(obj.recall[0],obj.recall[1],'Dự đoán trước khi đọc')}${focus}`+
 obj.units.map((u,i)=>section(u.id,u.title,u.blocks.map((b,j)=>block(b)+(j===0?art.unit(u):'')).join(''),String(i+1).padStart(2,'0')+'   /   '+u.en)).join('')+
 pract()+section('van-dung','Tự giải một ca khác',`<p>${inline(z.task)}</p>${art.transfer()}<details class="check"><summary><span class="eyeline">Đối chiếu</span>Viết cách giải trước khi xem tiêu chí<small>Mở thang tự chấm</small></summary><div>${table('Tự cho mỗi ý đạt một điểm',[['Ý','Căn cứ'],...z.rubric])}<p>${inline(z.takeaway)}</p></div></details>`,'Vận dụng')+quizzes()+
 section('nho-lai','Gợi nhớ sau khi học',`<p><b>Ngày mai.</b> Gấp bài lại và thử trả lời câu này bằng lời của bạn. ${inline(obj.recall[0])}</p><p><b>Sau một tuần.</b> ${inline(obj.lab.extension[0][0])} Ghi kết quả dự kiến trước khi mở lại ô mã.</p>${a(url(id,'ma'),'Quay về phần thực hành','button')}`,'Ôn trễ');
}
function more(){
 const c=cat[id],peers=ids.filter(q=>cat[q].type===c.type),ii=peers.indexOf(id),prev=peers[ii-1],next=peers[ii+1];
 let ties=c.type==='duan'?[obj.link]:c.type==='vqa'?['M08-15','M08-C02']:typeList(mod,'duan').filter(k=>data[mod][k].link===id);
 if(['M08-15','M08-C02'].includes(id))ties.push('VQA-175-01','VQA-175-12');
 return section('tiep','Dừng ở đây hay học tiếp?',`<p>Thử giải lại khi đã đóng lời giải. Nếu bạn ghi được lý do và điều kiện áp dụng, hãy tự đánh dấu.</p><div class="row">${btn('done',done(id)?'Bỏ dấu đã học':'Đánh dấu đã học',id,'primary')}${btn('where','Lưu điểm dừng')}</div>
 ${ties.length?'<h3>Đọc cùng chủ đề</h3>'+list([...new Set(ties)]):''}
 <nav class="nextpg" aria-label="Tiếp tục học">${prev?a(url(prev),'← '+prev+' · '+cat[prev].title):'<span></span>'}${next?a(url(next),next+' · '+cat[next].title+' →'):a('thu-vien','Về thư viện →')}</nav>`,'Tiếp theo');
}
function article(){
 const p=cat[id];title=p.title;
 return `${crumbs(mod,id)}<div class="eyeline">${label[p.type]}  ·  ${id} ${done(id)?' · Đã đánh dấu':''}</div>
 <h1>${esc(p.title)}</h1><p class="lead">${inline(obj.lead||obj.mission)}</p>
 <div class="row tools">${a(url(id,'ma'),'Ô mã','button')}${a(url(id,obj.practice[0].cells[1].id),'Tự viết hàm','button')}${a(url(id,obj.quiz?'tu-luyen':'muoi-phut'),obj.quiz?obj.quiz.length+' câu luyện':'Phiếu 10 phút','button')}${btn('note','Ghi chú')}${btn('star',S.current.stars[url(id)]?'Bỏ dấu bài':'Đánh dấu bài',url(id),'markpage')}${btn('print','In')}</div>
 ${obj.goal?'<p class="goal">'+inline(obj.goal)+'</p>':''}${p.type==='duan'?project():lesson()}${more()}`;
}
function fold(which,open){
 document.body.classList.toggle('no-'+which,!open);
 $('#toggle-'+(which==='left'?'nav':'note')).setAttribute('aria-expanded',String(open));
 if(open&&innerWidth<965)fold(which==='left'?'right':'left',false);
}
function tab(t){
 if(t==='note'&&!id)t='word';
 if(t==='pin'&&!pin)t='word';tabs=t;
 $$('#tabs [data-a]').forEach(b=>{
  const mode=b.dataset.a;b.hidden=mode==='note'&&!id||mode==='pin'&&!pin;
  b.setAttribute('aria-pressed',String(t===mode))
 });
 rb.scrollTop=0;
 if(t==='note'){
  const target=url(id),st=S.current;
  if(!drafts.has(target)){drafts.set(target,st.notes[target]||'');savedAt.set(target,st.notes[target]||'')}
  rb.innerHTML=`<div class="eyeline">${id}</div><h3>${esc(title)}</h3><label>Ghi chú của bạn<textarea id="note-field" rows="9" maxlength="10000" placeholder="Đoán gì? Chi tiết nào khiến bạn đổi ý?">${esc(drafts.get(target))}</textarea></label><div class="row">${btn('save','Lưu ghi chú','','primary')}${btn('fresh','Đọc lại')}</div><p class="soft" id="note-status">${drafts.get(target)===savedAt.get(target)?'Ghi chú theo bài. Chỉ lưu khi bấm Lưu ghi chú.':'Bản nháp chưa lưu.'}</p>
 <h3>Đoạn đang đọc</h3><p id="which"></p><div class="row">${btn('sectionMark','Đánh dấu đoạn')}${btn('where','Lưu điểm dừng')}</div>${a('cua-toi','Xem các dấu đã lưu →','softlink')}`;
  $('#note-field').oninput=e=>{drafts.set(target,e.target.value);$('#note-status').textContent='Bản nháp chưa lưu.'};noteMark();
 }else if(t==='pin'){
  rb.innerHTML=`<div class="row">${btn('unpin','Bỏ ghim','','tiny')}${btn('zoom','Phóng',pin.i,'tiny')}</div><h3>${esc(pin.title)}</h3>${pin.body}<p class="soft">Bảng này ở nguyên vị trí khi bạn cuộn bài.</p>`
 }else{
  const exact=obj?.terms||[];
  rb.innerHTML=`<label class="soft">Tra Việt · Anh<input id="term" type="search" placeholder="Ví dụ  gradient" autocomplete="off"></label><div id="defs"></div>`;
  const renderTerms=()=>{
   const t=low($('#term').value),matches=lex.filter(v=>!t||t.split(/\s+/).every(w=>v.key.includes(w)));
   const main=exact.filter(e=>low(e.vi+' '+e.en).includes(t));
   const others=matches.filter(v=>!main.some(m=>v.k===id&&m.vi===v.vi)&&(t||!id||cat[id]?.type==='duan'&&obj.link===v.k));
   let cards=main.map(e=>`<article class="termcard"><h3>${a(url(id,e.section),e.vi)}</h3><em>${esc(e.en)}</em><p>${inline(e.definition)}</p></article>`).join('');
   if(!t&&!id)cards=`<div class="callout"><b>Đọc theo cách của bạn</b><p>Phím / để tìm. Chọn tên mục để mở bài. Dùng nút Ghim bên bảng hoặc hình để giữ nó cạnh lời giải.</p></div>`;
   if(others.length)cards+=`<div class="eyeline">${t?'Mở đúng đoạn · '+others.length:id?'Kiến thức nền':'Từ trong thư viện'}</div>`+others.slice(0,32).map(e=>`<a class="termref" href="#${url(e.k,e.sec)}"><b>${esc(e.vi)}</b> ${esc(e.en)}<span>${e.k} ↗</span></a>`).join('');
   $('#defs').innerHTML=cards||'<p class="soft">Chưa có mục trùng. Hãy thử tìm bằng một phần của từ.</p>';
  };
  $('#term').oninput=renderTerms;renderTerms()
 }
}
function resetFold(){if(autoFolded&&innerWidth>=965)fold('left',true);autoFolded=false}
function pinView(i){
 const item=inlineCode[i];if(!item)return;
 pin={...item,i};fold('right',true);if(innerWidth>=965&&innerWidth<1450&&!document.body.classList.contains('no-left')){autoFolded=true;fold('left',false)}
 document.body.classList.add('pinned');tab('pin');
}
function noteMark(){
 if(!$('#which'))return;
 const s=sections.find(v=>v[0]===mark),v=url(id,mark);
 $('#which').textContent=s?s[1]:title;
 const b=$('[data-a="sectionMark"]');if(b)b.textContent=S.current.stars[v]?'Bỏ dấu đoạn':'Đánh dấu đoạn';
}
function watchScroll(){
 if(!ready||!id)return;
 let sel='';
 const line=out.getBoundingClientRect().top+105;
 for(const t of anchors){
  if(t.getBoundingClientRect().top>line)break;
  sel=t.id
 }
 if(out.scrollHeight-out.scrollTop-out.clientHeight<4)sel=sections.at(-1)[0];
 if(sel===mark)return;
 mark=sel;
 let el=null;
 for(const item of $$('[data-jump]',left)){
  if(item.dataset.jump===mark){item.setAttribute('aria-current','location');el=item}
  else item.removeAttribute('aria-current')
 }
 if(el&&!left.matches(':hover')&&!left.contains(document.activeElement)){
  const tl=el.getBoundingClientRect(),br=left.getBoundingClientRect();
  if(tl.top<br.top+30||tl.bottom>br.bottom-28)left.scrollTop+=tl.top-br.top-left.clientHeight*.28;
 }
 noteMark()
}
out.addEventListener('scroll',()=>{if(watch)return;watch=requestAnimationFrame(()=>{watch=0;watchScroll()})},{passive:true});
function gotoSection(s,replace=false){
 s=currentID(s);
 let el=s?document.getElementById(s):null;
 if((!el||!out.contains(el))&&id&&/^[scq]\d+$/.test(s)){
  const seg=(s.startsWith('q')&&cat[id].type==='vqa'?'r1-':'')+s;
  el=document.getElementById(currentID(id+'-'+seg))
 }
 if(el&&out.contains(el)&&(el.matches('[data-section]')||el.matches('[data-stop]'))){
  out.scrollTop+=el.getBoundingClientRect().top-out.getBoundingClientRect().top-14;
  if(replace)history.replaceState(null,'','#'+url(id,s));
 } else{
  out.scrollTop=0;if(s)say('Mục này chưa có trong bài. Đã mở từ đầu bài.')
 }
 watchScroll()
}
function currentAnchor(){
 if(!id)return '';
 const edge=out.getBoundingClientRect().top+110;
 let s=mark;
 for(const stop of $$('[data-stop]',out)){
  const b=stop.getBoundingClientRect();if(b.top<=edge&&b.bottom>edge)s=stop.id;
 }
 return s;
}
function setTop(){
 $$('#top a').forEach(v=>{
  const sel=view==='du-an'||cat[id]?.type==='duan'?'du-an':mod==='VQA'?'nhom/VQA':view==='cua-toi'?'cua-toi':'thu-vien';
  if(v.hash==='#'+sel)v.setAttribute('aria-current','page');else v.removeAttribute('aria-current')
 });
}
async function navigate(){
 clearTimeout(timer.pop);toast.classList.remove('show');toast.textContent='';
 const op=++epoch,[v,k,m,s]=parse(),path=v+'/'+(k||m);
 if(pop.open)pop.close();if(innerWidth<965){fold('left',false);fold('right',false)}
 if(path===current&&ready&&k&&obj){gotoSection(s);out.focus({preventScroll:true});return}
 if(ready&&current)positions.set(current,out.scrollTop);
 ready=false;resetFold();quizView.clear();id=k;mod=m;view=v;current=path;mark='';pin='';document.body.classList.remove('pinned');sections=[];anchors=[];inlineCode=[];obj=null;tabs='word';
 S.read();setTop();out.setAttribute('aria-busy','true');
 try{
  if(k){
   if(!data[m])out.innerHTML='<div class="status">Đang mở '+k+'…</div>';
   const bag=await load(m);if(op!==epoch)return;
   obj=bag[k];if(!obj)throw Error(k)
  }
  const c=({bai:article,'thu-vien':home,nhom:group,'du-an':projects,'cua-toi':shelf}[v]||(()=>{title='Chưa tìm được bài';return '<h1>Đường dẫn chưa đúng</h1>'+a('thu-vien','Về thư viện','button')}))();
  out.innerHTML=`<div class="page ${id?'reading':''}">${S.failed?'<div class="caution">'+esc(S.message)+'</div>':''}${c}<footer>AIO · BioAtlas &nbsp; / &nbsp; Ví dụ tự soạn &nbsp; · &nbsp; Học trên máy</footer></div>`;
  document.title=title+' · AIO';
  anchors=$$('[data-section]',out);asideToc();tab(tabs);
  $$('[data-try]',out).forEach(z=>tryit.update(z,false));out.focus({preventScroll:true});
  ready=true;out.removeAttribute('aria-busy');
  if(k)gotoSection(s);else out.scrollTop=positions.get(path)||0;
  if(s)requestAnimationFrame(()=>{if(op===epoch)gotoSection(s)});
  window.dispatchEvent(new CustomEvent('aio-render',{detail:{id:k,view:v}}));
 }catch(e){
  if(op!==epoch)return;out.removeAttribute('aria-busy');
  out.innerHTML='<div class="status"><h2>Chưa mở được bài.</h2><p>Kiểm tra tệp bai/'+esc(m)+'.js cạnh trang đọc.</p>'+btn('retry','Mở lại')+' '+a('thu-vien','Về mục lục')+'</div>';left.innerHTML=wholeToc();console.error(e)
 }
}
function change(fn,ok='Đã lưu trên trình duyệt.'){
 const result=S.change(fn);say(result?ok:S.message);return result
}
function selectAnswer(button){
 const card=button.closest('.question');if(!card||!obj)return;const i=+card.dataset.quiz,q=obj.quiz[i],p=+button.dataset.k;
 if(!q?.choices[p]||quizView.has(q.id))return;
 quizView.set(q.id,p);
 change(v=>{(v.quiz[q.id]??=[]).push([Date.now(),p])},'Đã ghi một lần trả lời.');
 card.outerHTML=qcard(q,i);
 const newCard=document.getElementById(q.id);
 if(newCard.getBoundingClientRect().top<out.getBoundingClientRect().top)gotoSection(q.id);
 $('[data-a="again"]',newCard).focus({preventScroll:true});
}
function keepAt(){
 const anchor=currentAnchor(),path=url(id,anchor),where={url:path,label:title.slice(0,220)};
 if(change(v=>{v.where=where},'Đã lưu điểm dừng · '+id))history.replaceState(null,'','#'+path);
}
function star(u,lab){
 return change(v=>{if(v.stars[u])delete v.stars[u];else v.stars[u]=lab.slice(0,220)},S.current.stars[u]?'Đã bỏ dấu.':'Đã đánh dấu.');
}
function saveNote(){
 const u=url(id),text=$('#note-field').value,prev=savedAt.get(u)||'';
 const ok=change(v=>{
  if((v.notes[u]||'')!==prev)return 'Ghi chú đã thay đổi ở nơi khác. Hãy so lại hai bản trước khi lưu.';
  if(text.trim())v.notes[u]=text;else delete v.notes[u]
 });
 if(ok){savedAt.set(u,text);drafts.set(u,text);$('#note-status').textContent='Đã lưu trong trình duyệt.'}
 else $('#note-status').textContent=S.message
}
function fresh(){
 const u=url(id),prior=S.read().notes[u]||'',text=drafts.get(u)||'';
 if(S.failed){say(S.message);return}
 if(text!==prior&&text!==savedAt.get(u)){
  compared={url:u,value:prior};
  showDialog('So hai bản ghi chú',`<h3>Đang gõ</h3><p>${inline(text)}</p><h3>Đã lưu</h3><p>${inline(prior)}</p><div class="row">${btn('mergeNote','Giữ cả hai trong nháp')}${btn('reloadNote','Chỉ dùng bản đã lưu')}${btn('close','Để sau')}</div>`);
  return;
 }
 drafts.set(u,prior);savedAt.set(u,prior);tab('note');
}
function download(blob,filename){
 const dest=URL.createObjectURL(blob),l=document.createElement('a');l.href=dest;l.download=filename;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(dest),15000)
}
function notebook(x){
 const cells=[],md=t=>cells.push({cell_type:'markdown',metadata:{},source:[t]});
 md('# '+x.id+' · '+x.title+'\n\n'+(x.goal||x.aim)+'\n\nVí dụ tự soạn · dữ liệu giả. Dùng Python 3. Đọc, dự đoán rồi chạy từ đầu theo thứ tự. Tạo bản riêng trước khi đổi dữ liệu. Các kết quả đối chiếu nằm cuối sổ.');
 md('## Bài toán\n\n'+(x.mission||x.lead));
 const steps=getSteps(x);
 const packages=new Set(steps.flatMap(o=>Array.from(o.code.matchAll(/^(?:import|from)\s+(\w+)/gm),r=>r[1])).filter(x=>['torch','matplotlib','scipy','numpy','pandas','sklearn','IPython'].includes(x)));
 md('## '+(x.lab?.title||'Thử nghiệm tự làm')+'\n\n'+(packages.size?'Thư viện cần có  \n'+[...packages].map(n=>n==='sklearn'?'scikit-learn (sklearn)':n).join(', '):'Phần tính dùng Python chuẩn.'));
 if(x.rules)md('## Quy ước\n\n'+x.rules.map(([k,v])=>'**'+k+'**  \n'+v).join('\n\n'));
 md('## Dự đoán trước khi chạy\n\n'+(x.lab?.predict||x.first));
 md('Có thể dùng một ô văn bản riêng để ghi dự đoán. Nếu đổi dữ kiện ở một ô, hãy chạy lại các ô dùng kết quả đó.');
 steps.forEach((o,i)=>{
   md('## Ô '+(i+1)+' · '+o.title+'\n\n'+o.task+'\n\nGhi dự đoán trước khi chạy.');
   cells.push({cell_type:'code',id:labId(x,i),execution_count:null,metadata:{},source:o.code.split('\n').map(t=>t+'\n'),outputs:[]})
 });
 md('## Đổi dữ kiện\n\n'+(x.lab?.extension[0][0]||x.new)+'\n\n'+(x.transfer?.task||x.submit));
 md('## Tự viết hàm\n\nTrên Colab, chọn Tệp → Lưu bản sao trong Drive. Trong bản sao, đọc đề và đoán trước, tự thay dòng trả kết quả. Chạy ô hàm rồi ô kiểm ngay sau bằng Shift + Enter. Sửa thì chạy lại cả hai. Số thực được so với sai số tuyệt đối tối đa 10⁻⁸. Thử thêm một trường hợp khác và nêu vì sao. Lời giải đặt sau phần tự kiểm.');
 for(const p of x.practice){
  for(const [i,c]of p.cells.slice(0,3).entries()){
   if(i===0)cells.push({cell_type:'markdown',id:c.id,metadata:{},source:[c.text]});
   else cells.push({cell_type:'code',execution_count:null,outputs:[],id:c.id,metadata:i===2?{cellView:'form'}:{},source:[c.text]})
  }
 }
 md('## Tự kiểm sau khi làm\n\n'+steps.map((o,i)=>'### Ô '+(i+1)+'\n\n'+o.observe+(o.out?'\n\n    '+o.out.replaceAll('\n','\n    '):'')).join('\n\n')+'\n\n'+(x.lab?.extension[0][1]||x.solution));
 md('## Tiêu chí\n\n'+(x.transfer?.rubric||x.rubric).map(([a,b])=>'- **'+a+'** · '+b).join('\n')+(x.transfer?'\n\n'+x.transfer.takeaway:''));
 if(x.day&&x.week)md('## Ôn lại\n\n**Sau một ngày**  \n'+x.day+'\n\n**Sau một tuần**  \n'+x.week);
 for(const p of x.practice){
  const c=p.cells[3];
  cells.push({cell_type:'markdown',id:c.id,metadata:{},source:[c.text]})
 }
 cells.forEach((c,i)=>{c.id=c.id||x.id+'-text-'+(i+1);c.metadata.id=c.id});
 return {nbformat:4,nbformat_minor:5,metadata:{kernelspec:{display_name:'Python 3',language:'python',name:'python3'}},cells};
}
function saveNotebook(){
 const body=JSON.stringify(notebook(obj),null,1);
 download(new Blob([body],{type:'application/x-ipynb+json'}),'BioAtlas-'+id+'-tu-lam.ipynb');
 say('Đã yêu cầu tải sổ thực hành. Chỉ có mã và dữ kiện mẫu.')
}
function act(b){
 const k=b.dataset.k,r=b.dataset.a;
 switch(r){
  case 'search':allsearch();break;
  case 'close':pop.close();break;
  case 'theme':S.setTheme(document.documentElement.dataset.ui==='dem'?'giay':'dem');break;
  case 'word':case 'note':case 'pin':
   fold('right',true);document.body.classList.toggle('pinned',r==='pin');tab(r);
   if(r==='note')$('#note-field')?.focus({preventScroll:true});break;
  case 'save':saveNote();break;
  case 'fresh':fresh();break;
  case 'mergeNote':case 'reloadNote':{
   const u=url(id),prior=S.read().notes[u]||'';
   if(S.failed){pop.close();say(S.message);break}
   if(compared?.url!==u||compared.value!==prior){fresh();break}
   const parts=r==='mergeNote'?[prior,drafts.get(u)]:[prior],nv=[...new Set(parts.filter(Boolean))].join('\n\n');
   if(nv.length>10000){say('Hai bản vượt 10.000 ký tự. Hãy sao chép và so riêng.');break}
   savedAt.set(u,prior);drafts.set(u,nv);pop.close();tab('note');break;
  }
  case 'star':if(star(k,title))b.textContent=S.current.stars[k]?'Bỏ dấu bài':'Đánh dấu bài';break;
  case 'sectionMark':{
    const u=url(id,mark);star(u,mark?title+' · '+(sections.find(s=>s[0]===mark)?.[1]||''):title);noteMark();const v=$('.markpage');if(v)v.textContent=S.current.stars[url(id)]?'Bỏ dấu bài':'Đánh dấu bài';break;
  }
  case 'where':keepAt();break;
  case 'done':{
   if(change(d=>{if(d.done[k])delete d.done[k];else d.done[k]=Date.now()},done(k)?'Đã bỏ dấu học xong.':'Đã đánh dấu học xong.')){
    b.textContent=done(k)?'Bỏ dấu đã học':'Đánh dấu đã học';
    $('.page > .eyeline').textContent=label[cat[k].type]+'  ·  '+k+(done(k)?' · Đã đánh dấu':'');
   }break;
  }
  case 'pick':selectAnswer(b);break;
  case 'again':{
    const q=obj.quiz[+k];quizView.delete(q.id);b.closest('article').outerHTML=qcard(q,+k);gotoSection(q.id);
    $('[data-a="pick"]',document.getElementById(q.id)).focus({preventScroll:true});break;
  }
  case 'out':{
    const cell=b.closest('.cell'),h=$('.shownOut',cell).hidden;
    $('.shownOut',cell).hidden=!h;$('.hiddenOut',cell).hidden=h;b.textContent=h?'Che lại':'Đối chiếu';b.setAttribute('aria-expanded',String(h));
    if($('.seeplot',cell))$('.seeplot',cell).hidden=!h;break
  }
  case 'softwrap':{
   const box=b.closest('.split').querySelector('.code');const b0=box.classList.toggle('nowrap');
   b.textContent=b0?'Ngắt dòng':'Một dòng';b.setAttribute('aria-pressed',String(b0));break;
  }
  case 'clip':{
    const code=getSteps(obj)[+k].code;
    const manual=()=>showDialog('Chọn và sao chép',`<textarea aria-label="Mã ô" rows="14" readonly>${esc(code)}</textarea>`);
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(code).then(()=>say('Đã sao chép ô mã.')).catch(manual);else manual();break;
  }
  case 'push':pinView(+k);break;
  case 'unpin':pin='';document.body.classList.remove('pinned');resetFold();tab('word');break;
  case 'zoom':{
    const item=inlineCode[+k];if(item)showDialog(item.title,item.body,'zoom');break;
  }
  case 'drillNb':case 'nb':saveNotebook();break;
  case 'drillHow':case 'how':showDialog('Dùng sổ trên Google Colab',`<ol class="how"><li>Chọn <b>Tải sổ .ipynb</b>. Tệp tạo từ các ô trong bài, không chứa thông tin cá nhân hay lịch sử học. Giữ mã bài và tên hàm để tìm đúng ô.</li><li>Khi có mạng, tự mở <a href="https://colab.research.google.com/" target="_blank" rel="noreferrer noopener">Google Colab ↗</a>. Chọn Tệp → Tải sổ tay lên (Upload notebook) và chọn tệp vừa tải.</li><li>Lưu bản sao trong Drive của bạn. Dùng Python 3. Đọc giả định và ghi dự đoán trước khi chạy ví dụ. Tới phần tự làm, thay dòng trả kết quả, chạy lại ô định nghĩa hàm và ô chấm ngay sau. So kết quả ở cuối sổ. Khi thay dữ liệu, bắt đầu lại để tránh dùng biến cũ.</li></ol><p>Bản đọc này không tự kết nối, đăng nhập hay tải gì lên. Các sổ tạo tại đây chưa được thử trên máy chủ Google.</p>`);break;
  case 'print':window.print();break;
  case 'run':{
   const elem=b.closest('.try');if(!$('.answer',elem).hidden){elem.outerHTML=tryit.render(id);tryit.update($('[data-try]'),false);$('[data-a="run"]').focus({preventScroll:true})}
   else tryit.update(elem,true);break;
  }
  case 'copyLog':if(S.read()&&!S.failed)download(new Blob([JSON.stringify(S.current,null,1)],{type:'application/json'}),'AIO-so-ca-nhan-'+Date.now()+'.json');else say(S.message);break;
  case 'retry':current='';navigate();break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(b&&!b.disabled){act(b);return}
 const l=e.target.closest('a');if(!l||!l.hash||e.altKey||e.shiftKey||e.ctrlKey||e.metaKey)return;
 if(l.classList.contains('skip')){e.preventDefault();out.focus();return}
 if(pop.open)pop.close();
 if(l.hash===location.hash){e.preventDefault();navigate()}
});
document.addEventListener('input',e=>{
 if(e.target.matches('.try input,.try select'))tryit.update(e.target.closest('.try'),false);
 if(e.target.id==='when'){$('#grade').max=+e.target.value?2:10;$('#grade').value=''}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='score')return;e.preventDefault();
 const when=+$('#when').value,score=+$('#grade').value,assisted=+$('#help').checked;
 if(!['0','1','7'].includes($('#when').value)||!$('#grade').value||!Number.isInteger(score)||score<0||score>(when?2:10))return;
 if(change(d=>{if(when&&!d.pract[id]?.length)return 'Cần tự chấm bài chính trước.';(d.pract[id]??=[]).push([Date.now(),when,score,assisted])},'Đã lưu điểm tự chấm.')){
  hinted.delete(id);$('#score').outerHTML=grade()
 }
});
document.addEventListener('toggle',e=>{
 if(e.target.open&&e.target.hasAttribute('data-hint')&&id){hinted.add(id);if($('#help'))$('#help').checked=true}
},true);
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'&&pop.open){e.preventDefault();pop.close();return}
 if(e.key==='Escape'&&!pop.open&&innerWidth<965){fold('left',false);fold('right',false);out.focus();return}
 if(e.key==='Enter'&&e.target.id==='search-all'){$('#results a')?.click();return}
 if(e.target.matches('input,textarea,select,[contenteditable]')||pop.open)return;
 if(e.key==='/'){e.preventDefault();allsearch()}
});
$('#toggle-nav').onclick=()=>{autoFolded=false;fold('left',document.body.classList.contains('no-left'))};
$('#toggle-note').onclick=()=>fold('right',document.body.classList.contains('no-right'));
if(innerWidth<965){fold('left',false);fold('right',false)}else if(innerWidth<1150)fold('right',false);
window.addEventListener('hashchange',navigate);
window.addEventListener('aio-different',()=>{
 const w=$('#note-status');if(w)w.textContent='Sổ đã đổi ở tab khác. Đọc lại trước khi lưu bản đang gõ.';
 say('Sổ đã đổi ở tab khác. Bản đang gõ chưa bị thay.')
});
window.addEventListener('beforeunload',e=>{
 if([...drafts.entries()].some(([k,v])=>v!==savedAt.get(k))){e.preventDefault();e.returnValue=''}
});
navigate();
})();
