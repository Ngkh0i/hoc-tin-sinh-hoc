/* BioAtlas · Tủ sách Biostar. Lưu sổ riêng trên trình duyệt. */
(()=>{
'use strict';
const $=(q,el=document)=>el.querySelector(q),$$=(q,el=document)=>[...el.querySelectorAll(q)],by=id=>document.getElementById(id);
const D=JSON.parse(by('noi').textContent), n=D.n, art=window.Art, cards=D.nav, card=cards.find(v=>v.n===n), root=document.documentElement;
const tag='ba.bsb.v1.',isEH=/^[E-R]$/.test(D.phase),isD=isEH||D.phase==='D',isC=isD||D.phase==='C',editionKey=isEH?'biostar-'+D.phase.toLowerCase()+'-1':isD?'biostar-d-1':isC?'biostar-c-1':'biostar-b-1',area=k=>isC&&(k===n||k==='last')?(isEH?'ba.bs'+D.phase.toLowerCase()+'.v1.':isD?'ba.bsd.v1.':'ba.bsc.v1.'):tag,ONE=86400000,store=(key,val)=>{try{localStorage.setItem(area(key)+key,JSON.stringify(val));return true}catch(e){return false}};
function get(key,fallback){try{return JSON.parse(localStorage.getItem(area(key)+key))??fallback}catch(e){return fallback}}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const rich=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
const pad=num=>String(num).padStart(2,'0'),id=u=>'m'+u.i,num=u=>u.i?(u.label||D.key+'.'+u.i):'Mở đầu',ordinal=x=>x===0?'00':pad(x),fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
const paths={
 menu:'M3 5h18v14H3zM9 5v14M5.5 9h1M5.5 12h1',
 book:'M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v15M6 8l3 1M6 12l3 1M15 9l3-1M15 13l3-1',
 search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
 pin:'M14 3l7 7-3 1-4 5-1 4-9-9 4-1 5-4zM8 16l-6 6',
 external:'M7 17 18 6M8 6h10v10',
 zoom:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
 mark:'M6 3h12v18l-6-4-6 4z',
 theme:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3q-6 9 0 18z',
 tick:'M4 13l5 5L20 6',note:'M5 15 17 3l4 4-12 12-6 1zM15 5l4 4M13 20h8',
 review:'M20 11a8 8 0 1 0-2 7M20 4v7h-7M12 8v5l3 1',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 close:'M5 5l14 14M5 19 19 5',copy:'M8 8h12v13H8zM16 5V3H4v13h1',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 chart:'M4 3v17h17M8 15v-3m5 3V6m5 9V9'
};
const icon=(name,size=17)=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const btn=(fn,name,label,c='',text='',more='')=>`<button data-act="${fn}" title="${esc(label)}" aria-label="${esc(label)}" class="${c}" ${more}>${name?icon(name):''}${text}</button>`;
const out=(url,title,c='textlink')=>`<a class="${c}" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${title}${icon('external',15)}</a>`;
const table=rows=>`<div class="scroll" tabindex="0" role="region" aria-label="Bảng dữ kiện"><table>${rows.map((row,i)=>`<tr>${row.map(cell=>i?`<td>${rich(cell)}</td>`:`<th scope="col">${rich(cell)}</th>`).join('')}</tr>`).join('')}</table></div>`;
const ext=(p,text='',cls='textlink')=>!D.original?'<span>'+(text||'Tr. '+p)+'</span>':out(D.online||D.course?D.original:D.original+'#page='+p,text||(D.online||D.course?'Trang sách':'PDF · tr. '+p),cls);
const user=(m=n)=>{const v=get(m,{});return {q:{},notes:{},read:{},marks:{},essay:{},...v}};
const st=user(),file=card=>card.href||card.key+'.html',head=D.units?.[0],last=D.units?.at(-1),chapters=D.units||[];
const questions=n?[...chapters.filter(u=>u.quiz).map(u=>({k:id(u),q:u.quiz,label:num(u),place:id(u)})),...D.final.quiz.map((q,j)=>({k:'c'+j,q,label:'Vận dụng '+(j+1),place:'ca'}))]:[];
const findQ=key=>questions.find(q=>q.k===key),place=u=>u?'#'+id(u):'#bat-dau';
const unitOf=k=>chapters.find(u=>id(u)===k)||head;
let notice,limited=false;
function say(t){by('tin').textContent=t;by('tin').classList.add('show');clearTimeout(notice);notice=setTimeout(()=>by('tin').classList.remove('show'),2850)}
function save(){if(st.loc||Object.keys(st.q).length)store('last',{key:D.key,name:D.name,loc:st.loc||'bat-dau',at:Date.now()});if(!store(n,st)&&!limited){limited=true;say('Trình duyệt chưa cho lưu. Hãy tải bản ghi về máy.')}}
const sum=(a,col)=>a.reduce((s,q)=>s+q[col],0);
function nav(){
 return `<header class="top"><nav class="frame" aria-label="Điều hướng học tập">${n?btn('left','menu','Mục lục','bare switch-l','','aria-controls="trai"'):''}<a class="brand" href="index.html">${icon('book',24)}BioAtlas</a><span class="crumb"><a class="jumpHome" href="index.html#${isC?'moc-'+D.phase:D.branch}">${D.key}</a></span>
 ${n?`<a href="#bat-dau" class="navread">Đọc bài</a><a href="#ca" class="navcase">Vận dụng</a><a href="#thuc-hanh" class="navlab">${D.labFile?'Colab':'Thực hành'}</a>`:`<a href="#chuong" class="navread">Các chương</a><a href="#so" class="navlab">Thực hành</a>`}
 <div class="tools">${n?btn('search','search','Tìm trong bài (/)','bare'):''}
 ${btn('type','','Cỡ chữ và giao diện','bare type','Aa')+btn('theme','theme','Đổi giao diện sáng hoặc tối','bare')}
 ${n?btn('right','book','Tra từ, xem hình hoặc ghi chú','bare switch-r','<span>Tra cứu</span>','aria-controls="phai"')+btn('review','review','Ôn tập','outline teal','<span>Ôn tập</span>'):''}
 </div></nav>${n?'<i id="flow"></i>':''}</header>`
}
function footer(){
 return `<footer class="frame"><div><b>BioAtlas</b> &nbsp; / &nbsp; ${esc(D.subject)}</div><div><a href="index.html#${D.branch}">Tủ sách Biostar</a> <a href="#noi-dung">Về đầu trang ↑</a></div></footer>`
}
function kitButton(){
 if(!D.online)return D.original?ext(D.start,D.course?'Trang khóa học':'PDF gốc','textlink'):''; if(!D.kit)return '';
 return `<button class="textlink" data-act="kit">${icon('book')} <span>${priv.size?'Ảnh đã mở':'Mở ảnh riêng'}</span></button>`
}























const figList=[],states={},codes=[],priv=new Map(),group=n?D.groups.map(([first,label,title,desc],i)=>({first,label,title,desc,units:chapters.filter(u=>u.i>=first&&u.i<(D.groups[i+1]?.[0]??999))})):[];
let current='bat-dau',rightMode='word',pinned=null,manual=null,term=null,lastFig=null;
const defaultFig=()=>figList.find(f=>f.at===current)||figList.find(f=>f.unit>=unitOf(current)?.i)||figList.at(-1);
const getFig=key=>figList.find(f=>f.key===key);
function pages(u){let p=u.fromPage||u.page;return (D.course?'Mục web ':'Tr. ')+p+(u.end>p?'–'+u.end:'')}
function toc(){
 return `<aside class="toc" id="trai" aria-label="Mục lục"><div class="side-title"><b>Mục lục</b><span>${D.count} mục</span>${btn('left','close','Đóng mục lục','narrow')}</div>
 <a href="#noi-dung" class="tocBack">${icon('book',15)} Đầu chương</a>
 ${group.map((g,j)=>`<details class="gp" ${!j?'open':''}><summary><b>${pad(j+1)}</b> ${esc(g.label)} ${icon('right',14)}</summary>
 ${g.units.map(u=>`<a data-loc="${id(u)}" href="${place(u)}" title="${esc(u.title)}"><i>${ordinal(u.i)}</i><span>${esc(u.short)}</span></a>`).join('')}</details>`).join('')}
 <div class="aftertoc"><a data-loc="thuc-hanh" href="#thuc-hanh">${icon('code')}Thực hành</a>
 <a data-loc="ca" href="#ca">${icon('note')}Ca vận dụng</a>
 <a data-loc="hen" href="#hen">${icon('review')}Ôn ngày 1 và 7</a>
 ${isEH?`<a href="index.html#doc-hinh-${D.phase}-${n}">${icon('book')}Tự đọc hình</a>`:''}
  ${isC?`<a href="index.html#tinh-lai-${isD?D.phase+'-':''}${n}">${icon('code')} Tính lại bằng mã</a>`:''}
 <a href="#nguon" data-loc="nguon">${icon('book')}Nguồn và phạm vi</a>
 <button data-act="quick">${icon('book')}Đọc nhanh</button><button data-act="marks">${icon('mark')}Đã lưu</button></div></aside>`
}
function right(){
 return `<aside class="rightbar" id="phai" aria-label="Tra cứu và ghi chú"><div class="rtabs">
 ${[['word','Tra từ'],['fig','Hình'],['notes','Ghi chú']].map(([k,name])=>`<button data-tab="${k}" aria-pressed="${rightMode===k}">${name}</button>`).join('')}
 ${btn('right','close','Thu cột bên phải','bare')}</div><div id="side"></div></aside>`
}
function quizHTML(item,review=false){
 let {k,q,label}=item;
 const order=[0,1,2];
 if(review){
   for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 }
 return `<div class="test" data-quiz="${k}" ${review?'data-quick="1"':''}>
 <div class="over">${k.startsWith('c')?'Vận dụng · '+label.slice(-1):'Tự kiểm · '+label}</div>
 <h4>${rich(q[0])}</h4>
 <div class="answers">${order.map((j,p)=>`<button class="ans" data-pick="${j}"><i>${'ABC'[p]}</i><span>${rich(q[j+1])}</span></button>`).join('')}</div>
 <div class="feedback" aria-live="polite"></div><div class="qfoot"><button data-why>Xem giải thích</button><small>${review?'':scoreLabel(st.q[k])}</small></div></div>`
}
const scoreLabel=q=>q?q.ok?(q.spaced?'Nhớ lại sau ≥ 24 giờ':q.assist?'Đúng khi đã xem gợi ý':'Lần gần nhất đúng'):'Cần xem lại':'Chưa làm';
function codeBlock(label,cmd,outcome,run,guide=''){
 let k=codes.push(run)-1,r=label==='R';
 return `<section class="codebox"><div><b>${esc(label)}</b>${run?`<button data-copy="${k}">${icon('copy',15)} ${r?'Chép mã đầy đủ':'Chép'}</button>`:''}</div>${guide?`<p>${rich(guide)}</p>`:''}<pre tabindex="0"><code>${esc(cmd)}</code></pre>
 ${outcome?`<details><summary>${r?'Đọc đầu ra R':'Đối chiếu đầu ra'}</summary><pre tabindex="0">${esc(outcome)}</pre></details>`:''}
 ${r&&run!==cmd?`<details><summary>Toàn bộ mã chạy riêng</summary><pre tabindex="0"><code>${esc(run)}</code></pre></details>`:''}</section>`
}
// Lần theo chi tiết, luôn có hình toàn cảnh để đối chiếu.
let tourKey='',tourStep=0;
function tourOpen(f){
 return f.guide?`<button type="button" class="readstep" data-tour="${f.key}">${icon('search',16)} Soi hình · ${f.guide.length} bước</button>`:''
}
function guidePhoto(key,j=0){
 const f=getFig(key),steps=f?.guide;if(!steps||!steps[j])return;
 const [x,y,w,h,title,detail]=steps[j],link=priv.get(key)||'trich/'+key+'.png';
 tourKey=key;tourStep=j;
 const ratio=f.w/f.h,aspect=ratio*w/h;
 const turn=(i,dir)=>`<button type="button" data-trackto="${i}" aria-label="${dir==='left'?'Vùng trước':'Vùng sau'}" ${steps[i]?'':'disabled'}>${icon(dir,18)}</button>`;
 const board=`<div class="soi-controls">
  ${turn(j-1,'left')}<b>${j+1} / ${steps.length}</b>${turn(j+1,'right')}
  <span>${steps.map((s,k)=>`<button type="button" data-trackto="${k}" aria-pressed="${k===j}">${esc(s[4])}</button>`).join('')}</span></div>
  <div class="soi-grid ${ratio>4.35?'panorama':''}${isD&&ratio>4.35&&aspect>9?' fullread':''}">
   <div class="soi-full"><div class="over">Toàn hình &nbsp; · &nbsp; Tr. ${f.page}</div>
    <div class="soi-map" style="max-width:min(${Math.ceil(f.w*1.8)}px,${(ratio*(ratio>4.35?22:49)).toFixed(2)}dvh)">
    <img alt="${esc(f.title)}" width="${f.w}" height="${f.h}" src="${link}">
    ${steps.map(([a,b,c,d,t],k)=>`<button type="button" title="${esc(t)}" aria-label="Soi vùng ${k+1} · ${esc(t)}" aria-pressed="${j===k}" data-trackto="${k}" style="left:${a}%;top:${b}%;width:${c}%;height:${d}%"></button>`).join('')}
   </div></div>
   <div class="soi-detail ${aspect<.75?'portrait':''}"><div class="soi-image" role="img" aria-label="${esc(title)}. ${esc(detail)}" style="aspect-ratio:${aspect};max-width:min(${Math.max(140,Math.round(f.w*w*.025))}px,${(aspect*(ratio>4.35?31:45)).toFixed(2)}dvh)">
   <img src="${link}" alt="" style="position:absolute;width:${10000/w}%;left:${-x*100/w}%;top:${-y*100/h}%"></div>
   <div class="soi-copy" aria-live="polite"><small>Vùng ${j+1}</small><h3>${esc(title)}</h3><p>${rich(detail)}</p></div></div>
  </div><div class="soi-more">
   <button type="button" class="textlink" data-zoom="${key}">${icon('zoom')} Phóng cả hình</button>
   <button type="button" class="textlink" data-pair="${key}">So hình</button>
   <button type="button" class="textlink" data-jump="fig-${key}">Đến đoạn đọc ${icon('next',16)}</button>
   ${j+1<steps.length?`<button type="button" class="primary" data-trackto="${j+1}">Vùng tiếp ${icon('right',16)}</button>`:`<button type="button" class="primary" data-act="close">Đọc tiếp trong bài</button>`}</div>`;
 dialog('soitour',f.title,board,'.soi-controls [aria-pressed=true]')
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-tour],[data-trackto]');
 if(!el||el.disabled)return;
 if(el.dataset.tour)guidePhoto(el.dataset.tour);
 else guidePhoto(tourKey,+el.dataset.trackto)
});

function photo(f,side=false){
 let src=priv.get(f.key)||'trich/'+f.key+'.'+(f.ext||'png');
 return `<button class="imgBtn" style="--nat:${f.w}px" data-zoom="${f.key}" aria-label="Phóng to phần trích trang ${f.page}"><img src="${src}" width="${f.w}" height="${f.h}" loading="lazy" alt="${esc(f.title)}" decoding="async"></button>${tourOpen(f)}<p class="caption">${rich(f.note)}</p>${side?ext(f.page):f.ask?`<details class='think'><summary>${rich(f.ask)}</summary><p>${rich(f.answer)}</p></details>`:''}`
}
const sim=f=>`<div class="simbody" data-model="${f.key}">${art.render(f.key,states[f.key]??={})}</div>`;
function inlineFig(u,f){
 const key=f.id||f.key,isPic=!!f.id;
 let m={...f,key,unit:u.i,at:id(u),j:figList.length,label:num(u),pic:isPic};
 figList.push(m);
 const body=isPic?photo(m):sim(m);
 if(!isPic)m.title=body.match(/<h2>(.*?)<\/h2>/)?.[1]||u.short;
 return `<figure class="${isPic?'crop':'live'}" id="fig-${key}"><div class="figbar">
 ${isPic?ext(f.page,`<b>Tr. ${f.page}</b> · ${num(u)}`):`<b>${icon('chart',15)} Thử trên hình</b>`}
 <span><button data-pair="${key}" title="Đặt hai hình cạnh nhau" aria-label="Đặt hai hình cạnh nhau">So hình</button>${!isPic?`<button data-reset="${key}" title="Đặt lại hình" aria-label="Đặt lại hình">${icon('review',15)}</button>`:''}
 <button data-pin="${key}" aria-pressed="false">${icon('pin',15)} Ghim</button>
 <button data-zoom="${key}" title="Xem lớn" aria-label="Xem lớn">${icon('zoom',16)}</button></span></div>
 ${isPic?`<figcaption>${rich(f.title)}</figcaption>`:''}${body}</figure>`
}
function block(u,[kind,x,y,z,w]){
 switch(kind){
 case 'p':return `<p>${rich(x)}</p>`
 case '@':return `<h4>${rich(x)}</h4>`
 case '>':return `<aside class="cue">${rich(x)}</aside>`
 case '=':return `<div class="calc">${rich(x)}</div>`
 case 'table':return table(x)
 case 'pre':return codeBlock(x.replace(/^bash /,'Bash · '),y,z,y)
 case 'pic':return inlineFig(u,D.figs.find(v=>v.id===x))
 case '+':return inlineFig(u,{key:x})
 case 'R':return codeBlock('R',y,w,z,x)
 case 'think':return `<details class="think"><summary>${rich(x)}</summary><p>${rich(y)}</p></details>`
 case 'more':return `<div class="deeper"><h4>${rich(x)}</h4><p>${rich(y)}</p><p>${rich(z)}</p></div>`
 default:throw new Error('Kiểu đoạn chưa có '+kind)
 }
}
// Mỗi bước cho đúng chuỗi đã kiểm trên Python. Không nhận hoặc chạy mã do khách gõ.
function mathPlate(u){
 const v=D.proofs?.find(x=>x.u===u.i);
 if(!v)return '';
 const ix=v.u;
 const k=codes.push(v.steps.map(x=>x.code).join('\n'))-1;
 const stage=v.steps.map((s,j)=>`<span data-krow="${j}">${esc(s.code)}</span>`).join('\n');
 const href=D.proofUrl+'#scrollTo='+v.cell;
 return `<details class="inlinecalc" id="tinh-${ix}" ${location.hash==='#tinh-'+ix?'open':''}>
  <summary><span><small>${icon('code',14)} Tính lại &nbsp; / &nbsp; ${esc(v.ref)}</small><b>${esc(v.title)}</b></span></summary>
  <div class="calcroom">
   <p>${esc(v.think)}</p>
   <div class="codebox">
    <div><b>Python · ${v.link}</b><button type="button" data-copy="${k}">${icon('copy',15)} Chép mã</button></div>
    <pre tabindex="0"><code>${stage}</code></pre>
    <div class="codefoot"><button data-tstep="-1" disabled aria-label="Lùi một bước">${icon('left',17)}</button>
    <span data-seen>0 / 3</span><button data-tstep="1">Hiện bước 1 ${icon('right',16)}</button></div>
   </div>
   <div class="mathreport" role="status"><p>Đoán kết quả của từng lệnh <code>print</code> rồi xem từng bước. Các kết quả đã được chạy trước bằng Python.</p></div>
   <div class="mathtry"><b>Đổi một điều</b><p>${esc(v.change)}</p>
    <details><summary>Đối chiếu sau khi thay số</summary><p>${esc(v.solution)}</p></details></div>
   <div class="row">${out(href,'Thử ở Colab','outline')}<a href="${esc(D.proofFile)}" class="textlink" download>${icon('down',16)} Tải sổ tính lại</a></div>
   <small>Trong sổ <b>Tính lại ${D.proofCount||(isD?40:33)} chi tiết</b>, tìm ${v.link}. Ô này chạy riêng. Bật <code>thu_lai</code> để đổi dữ kiện, <code>xem_giai_thich</code> để đọc cách tính.</small>
  </div></details>`
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-tstep]');if(!b||b.disabled)return;
 const d=b.closest('.inlinecalc'),i=+d.id.split('-')[1],a=$('[data-seen]',d),v=D.proofs.find(z=>z.u===i),current=+(a.dataset.seen||0),j=b.dataset.tstep==='all'?3:current===3&&b.dataset.tstep==='1'?0:Math.max(0,Math.min(3,current+Number(b.dataset.tstep)));
 const step=v.steps[j-1];
 a.textContent=j+' / 3';a.dataset.seen=String(j);
 $('[data-tstep="-1"]',d).disabled=j===0;
 $('[data-tstep="1"]',d).innerHTML=j<3?'Hiện bước '+(j+1)+' '+icon('right',16):icon('review',16)+' Từ đầu';
 $$('[data-krow]',d).forEach((z,m)=>{z.className=m===j-1?'kactive':j>0&&m>=j?'kpaused':''});
 $('.mathreport',d).innerHTML=step?`<small>Kết quả bước ${j}</small><samp>${esc(step.answer)}</samp><p>${esc(step.why)}</p>`:'<p>Đoán lại từng kết quả trước khi xem.</p>'
});
function openCalc(){
 const found=location.hash.match(/^#tinh-(\d+)$/);
 if(!found)return;
 const obj=by('tinh-'+found[1]);
 if(obj?.matches('.inlinecalc')){obj.open=true;obj.scrollIntoView({block:'start'})}
}
window.addEventListener('hashchange',openCalc);

function fromBook(u){
 const v=u.compare24;
 if(!v)return '';
 const jump='BS-024.html#m'+v.nu;
 const cite=([t,url])=>out(url,esc(t),'srcrow');
 return `<section class="recheck" id="tu-doi-chieu" aria-labelledby="kiem-ten">
 <h4 id="kiem-ten">${esc(v.head)}</h4>
 <p>${rich(v.why)}</p>
 ${codeBlock('Python · '+v.source,v.code,v.out,v.code)}
 <details class="think"><summary>${rich(v.tryq)}</summary><p>${rich(v.explain)}</p></details>
 <details class="ref"><summary>Tự kiểm trong Colab và đọc thêm</summary>
 <p>Chép cả đoạn vào một ô mã mới trong bản sao của sổ. Chạy bằng <kbd>Shift</kbd> + <kbd>Enter</kbd>, so với đầu ra trong bài rồi thử thay dữ kiện.</p>
 <div class="row">${out(D.labURL,'Mở sổ '+D.key)}<a href="#thuc-hanh" class="textlink">Hướng dẫn thực hành</a></div>
 <p>${rich(v.rel)}</p>
 <a class="srcrow" href="${jump}">BS-024 · ${esc(v.ct)} ${icon('next',15)}</a>
 ${v.other?cite(v.other):''}${v.ref?cite(v.ref):''}</details>
 </section>`
}
function unit(u){
 let k=id(u),next=chapters[chapters.indexOf(u)+1];
 return `<section class="unit tracked" id="${k}" data-idx="${u.i}"><div class="uline"><div class="over">${num(u)} <i>·</i> ${pages(u)}</div>
 <button data-mark="${k}" title="Đánh dấu mục này" aria-label="Đánh dấu mục này" aria-pressed="${!!st.marks[k]}">${icon('mark',18)}</button></div>
 <h3>${rich(u.title)}</h3>
 ${u.blocks.map((b,j)=>(D.online?`<template class="at-${j}"></template>`:'')+block(u,b)).join('')}${D.online?`<template class="at-${u.blocks.length}"></template>`:''}
 ${u.refs?.length?`<details class="ref"><summary>Đọc đối chiếu · ${pages(u)}</summary><p>${ext(u.page,esc(u.t))}</p>${u.refs.map(k=>out(D.source[k][1],esc(D.source[k][0]))).join('')}</details>`:''}
 ${u.vietAnh?`<aside class="nr-compare" aria-label="Nối với Tủ sách Việt – Anh"><small>ĐỌC CÙNG &nbsp; / &nbsp; ${esc(u.vietAnh[0])}</small><p>${esc(u.vietAnh[3])}</p>${out(u.vietAnh[2],esc(u.vietAnh[1]),'nr-link')}</aside>`:''}
 ${u.sourcesEH?`<details class="ref"><summary>Kiểm lại với nguồn đối chiếu</summary>${u.sourcesEH.map(([name,url])=>out(url,esc(name),'srcrow')).join('')}</details>`:''}${fromBook(u)}${mathPlate(u)}${toWeb(u)}${u.quiz?quizHTML(findQ(k)):''}
 ${D.labFile&&u.i===D.labAt?`<div class="interlab"><b>${icon('code')} Đến lượt bạn</b><span>${rich(D.lab)}</span><a href="#thuc-hanh">Mở hướng dẫn Colab ${icon('next')}</a></div>`:''}
 <div class="endline"><button data-read="${k}" aria-pressed="${!!st.read[k]}">${icon('tick')} ${st.read[k]?'Đã đọc':'Đánh dấu đã đọc'}</button>
 <a href="${next?place(next):'#thuc-hanh'}">${next?esc(next.short):'Thực hành'} ${icon('next')}</a></div>
 </section>`
}
function groupView(g,i){
 return `<section class="section" id="g${i+1}"><div class="chapterhead"><div class="over">Phần ${pad(i+1)} &nbsp; / &nbsp; ${esc(g.label)}</div><h2>${rich(g.title)}</h2><p>${rich(g.desc)}</p></div>${g.units.map(unit).join('')}</section>`
}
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
 let b=ev.target.closest('button[data-lchart],button[data-ljudge],button[data-lhint]');if(b)labAct(D.labDemo||(/^#tong-hop-D/.test(location.hash)?D.capD:D.cap),b)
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

function lab(){
 const warm=`<div class="chapterhead"><div class="over">Thử sức &nbsp; / &nbsp; ${D.key}</div><h2>${rich(D.practice.title)}</h2><p>${rich(D.practice.prompt)}</p></div>${D.practice.rows?.length?table(D.practice.rows):''}${essay('p0','Dự đoán và giải thích của bạn',3)}<details class="think"><summary>Kiểm tra cách nghĩ</summary><p>${rich(D.practice.answer)}</p></details>${D.practice.link?`<a class="textlink" href="${esc(D.practice.link)}">${rich(D.practice.go)} ${icon('next')}</a>`:''}`;
 return `<section id="thuc-hanh" class="tracked section">${warm}<div class="chapterhead labsub"><div class="over">Phòng thực hành &nbsp; / &nbsp; Colab</div><h2>${rich(D.labTitle)}</h2>
 <p>${rich(D.lab)}</p></div>${labView(D.labDemo,esc)}
 <div class="sbook"><div class="over">${esc(D.labFile.split('/').pop())} &nbsp; · &nbsp; ${esc(D.labLang)} &nbsp; · &nbsp; ${D.labCode} ô mã</div>
 <ol><li>Mở sổ dưới đây. Vào <b>Tệp → Lưu bản sao trong Drive</b> để giữ bài làm của riêng bạn. Chỉ cần CPU.</li>
 <li>Viết dự đoán ở đầu bài. Chạy từng ô bằng <kbd>Shift</kbd> + <kbd>Enter</kbd>. Quan sát từng đầu ra trước khi đổi số.</li>
 <li>${D.legacy?'Mở mục lục bên trái. Tìm <b>'+esc(D.key)+'</b>. Trong từng ô thử, nhập số vào biểu mẫu hoặc thay <code>None</code> tại dòng gán giá trị. Thử cả bài đổi tình huống.':'Đến phần tự viết, thay <code>...</code> bằng lời giải của bạn. Chạy lại ô khai báo hàm rồi ô kiểm. Mở lời giải sau lần thử đầu.'}</li></ol>
 ${D.labChallenge?`<div class="lchallenge"><b>Phần bạn tự viết</b><p>${rich(D.labChallenge)}</p></div>`:''}
  <div class="row">${out(D.labURL,'Mở Google Colab','primary')} <a href="${D.labFile}" download class="textlink">${icon('down')} Tải sổ</a></div>

 <p><small>Dữ liệu bài tập có sẵn trong sổ. Kết quả thực hành lưu riêng với trang này. ${D.online?'':'Nếu Google mở nhầm tài khoản hoặc bạn muốn giữ bản gốc, hãy tải sổ rồi dùng lệnh Tải sổ tay lên trong Colab.'}</small></p></div>
 <aside class="cue"><b>Khi đóng sổ</b><br>${rich(D.check)}</aside>
 ${isC?`<div class="samebook"><div class="over">Thử riêng một phép tính</div>${D.proofs.map(v=>`<a class="textlink" href="#tinh-${v.u}">${esc(v.title)} ${icon('next',14)}</a>`).join('')}</div>`:''}
 <a class="textlink" href="#m${D.labAt}">${icon('back')} Trở lại ${esc(num(unitOf('m'+D.labAt)))}</a></section>`
}

function essay(key,label,lines=4){return `<label class="writing">${label}<textarea rows="${lines}" data-essay="${key}" placeholder="Ghi câu trả lời của bạn ở đây…">${esc(st.essay[key])}</textarea></label>`}
function trial(){
 let c=D.final;
 return `<section id="ca" class="tracked section">
 <div class="chapterhead"><div class="over">Vận dụng &nbsp; / &nbsp; Dữ kiện mới</div><h2>${esc(c.title)}</h2><p>${rich(c.brief)}</p></div>
 ${c.rows?.length?table(c.rows):''}${c.model?inlineFig(last,{key:c.model}):''}<h4>${rich(c.task)}</h4>
 ${essay('case','Lời giải riêng của bạn',6)}
 <small class="persist">Tự lưu trên trình duyệt. Trang này không tự chấm phần viết.</small>
 ${c.hints.map((h,j)=>`<details class="think"><summary>Gợi ý ${j+1}</summary><p>${rich(h)}</p></details>`).join('')}
 <details class="thought" id="answer"><summary>So với lời giải và tự chấm</summary><p>${rich(c.answer)}</p>
 ${c.checks.map((t,j)=>`<label><input type="checkbox" data-grade="${j}" ${st.essay['ok'+j]?'checked':''}><span>${rich(t)}</span></label>`).join('')}
 <p class="grade"></p></details>${c.quiz.length?'<h4>Kiểm tra lại từng quyết định</h4>':''}
 ${c.quiz.map((_,j)=>quizHTML(findQ('c'+j))).join('')}</section>
 <section id="hen" class="tracked section">
 <div class="chapterhead"><div class="over">Ôn lại &nbsp; / &nbsp; 1 và 7 ngày</div><h2>Khi không còn nhìn bảng cũ</h2>
 <p>Đóng lời giải, thử viết lại với số mới. Mốc ôn tính từ lần đầu làm một câu tự kiểm hoặc viết lời giải vận dụng. Bạn có thể mở trước nếu muốn.</p></div>
 ${c.later.map(([d,quest,answer])=>`<details class="later"><summary>Ngày ${d} <span data-when="${d}"></span></summary><p>${rich(quest)}</p>${essay('day'+d,'Thử giải lại')}<details class="think"><summary>Xem lời giải</summary><p>${rich(answer)}</p></details></details>`).join('')}
 ${isC?`<details class="info" id="hay-nham"><summary>${D.mis.length} điều dễ nhầm khi tự đọc</summary><ol>${D.mis.map(t=>`<li>${rich(t)}</li>`).join('')}</ol></details>
 <p>${rich(D.bridge)}</p><div class="row routeC"><a class="outline" href="index.html#tong-hop${isD?'-'+D.phase:''}">Thử bài tổng hợp ${icon('next')}</a><a href="index.html#moc-${D.phase}" class="textlink">Các chương mốc ${D.phase}</a></div>`:''}
 <div class="row">${btn('review','review','Mở sổ ôn','outline teal','Ôn trắc nghiệm')}${btn('export','down','Tải bản ghi chương này','textlink','Sao lưu sổ')}</div></section>`
}
function toWeb(u){
 const points=(D.related||[]).filter(a=>u?D.course&&a[4]===u.i:true);
 if(!points.length)return '';
 if(u)return `<details class="ref"><summary>Thử thêm theo bản web · ${points.length} câu</summary>${points.map(([hash,lab,t])=>`<a href="index.html#${hash}">${esc(lab)} · ${esc(t)} →</a>`).join('')}</details>`;
 return `<details class="info"><summary>Đối chiếu theo các bản web · ${points.length} mục</summary>${points.map(([hash,lab,t,detail])=>`<a class="srcrow" href="index.html#${hash}"><span><small>${esc(lab)}</small>${esc(t)}</span><small>${esc(detail)} →</small></a>`).join('')}</details>`
}
function sources(){
 let next=cards[cards.indexOf(card)+1], prev=cards[cards.indexOf(card)-1];
 return `<section id="nguon" class="tracked section"><div class="chapterhead"><div class="over">Nguồn &nbsp; / &nbsp; ${D.key}</div><h2>Đối chiếu khi tự học</h2>
 <p>${esc(D.provenance)}</p></div>
 <p>${rich(D.bound)}</p>${D.figs.length?`<p>Chương này có ${D.figs.length} vùng trích. Hãy mở rộng từng ảnh khi cần đọc chữ nhỏ. ${D.online?'Ảnh chỉ hiện trong thẻ này.':D.original?'Số trang bên trái ảnh mở tệp PDF trên máy.':'Mốc trang dùng để tra bản đang học.'}</p>`:''}
 <div class="row">${D.original?ext(D.start,D.online||D.course?'Đến trang tác giả':'Mở PDF tại chương này','outline'):''}${D.preview?`<a class="textlink" href="${esc(D.preview)}">${isEH?(/[N-R]/.test(D.phase)?'Bài nền ở bản M':/[I-M]/.test(D.phase)?'Bài nền ở bản H':'Bài nền ở bản D'):isD?'Bài nền ở bản C':isC?'Bài nền ở bản B':'Mở bài đọc trước'}</a>`:''}<a class="textlink" href="index.html#${D.branch}">Xem mục lục</a></div>
 <details class="info"><summary>Đối chiếu ${D.count} mục học</summary>${chapters.map(u=>`<a class="srcrow" href="${place(u)}"><b>${num(u)}</b><span>${esc(u.short)}<small>${esc(u.t)}</small></span><small>${pages(u)}</small></a>`).join('')}</details>
 ${D.outline?.length?`<details class="info"><summary>Đầu mục gốc · ${D.outline.length} điểm đối chiếu</summary>${D.outline.map(([p,t,j])=>`<a class="srcrow" href="#m${j}"><b>Tr. ${p}</b><span>${esc(t)}</span><small>Mục ${j}</small></a>`).join('')}</details>`:''}
 ${D.sources?.length?`<details class="info"><summary>Nối bài và kiểm chứng</summary>${D.sources.map(([a,url])=>out(url,esc(a),'srcrow')).join('')}</details>`:''}
 ${toWeb()}<div class="row finalnext">${prev?`<a class="textlink" href="${file(prev)}">${icon('back')} ${esc(prev.key)}</a>`:''}${next?`<a class="primary" href="${file(next)}">${esc(next.key)} · ${esc(next.name)} ${icon('next')}</a>`:'<a class="primary" href="index.html">Trở về tủ sách</a>'}</div>
 </section>`
}










function chapter(){
 const lastPlace=chapters.find(u=>id(u)===st.loc),resume=lastPlace&&lastPlace!==head;
 return `<main class="frame" id="noi-dung"><div class="hero"><div class="opening"><a class="back" href="index.html#${isC?'moc-'+D.phase:D.branch}">${icon('back')} ${isC?'Học sâu · Mốc '+D.phase:esc(D.shelf)}</a>
 <div class="over">Biostar &nbsp; / &nbsp; ${D.key} · ${esc(D.level)} &nbsp; · &nbsp; ${esc(D.subject)}</div>
 <h1>${esc(D.name)}</h1><div class="subtitle">${esc(D.title)}</div>
 <a href="#m${D.spot}" class="focus"><small>Câu hỏi dẫn đường</small><b>${esc(D.question)} ${icon('next')}</b></a>
 <div class="row"><a class="primary" href="${resume?place(lastPlace):'#bat-dau'}">${resume?'Đọc tiếp '+num(lastPlace):'Bắt đầu đọc'} ${icon('next')}</a>
 ${btn('gallery','chart','Xem các hình của chương','outline','Học qua hình')}${btn('quick','book','Mở bản đọc nhanh và chọn mục đào sâu','textlink','Đọc nhanh')}${resume?'<a href="#bat-dau" class="textlink">Từ đầu</a>':''}</div></div>
 <a href="#m${D.spot}" class="heroart">${art.cover(n)}<span>${esc(D.focus)} ${icon('next')}</span></a></div>
 <section class="progress"><div class="progresshead"><h2>Tiến độ và ôn lại</h2><button data-act="review">Sổ ôn ${icon('right',15)}</button></div>
 <div id="status"></div><div class="row">${btn('five','','Luyện '+Math.min(5,questions.length)+' câu','primary','Luyện '+Math.min(5,questions.length)+' câu')}${btn('due','','Ôn câu sai hoặc đến hẹn','outline','Ôn câu sai hoặc đến hẹn')}<a class="outline" href="#ca">Làm bài vận dụng</a><a href="#thuc-hanh" class="textlink">${icon('code')} ${D.labFile?"Thực hành Colab":"Bài thực hành"}</a>${kitButton()}</div></section>
 <div id="bat-dau" class="readgrid">${toc()}<article class="reading">
 <section class="lead tracked" id="dan-nhap"><div class="over">Bắt đầu từ câu hỏi</div><h2>${esc(D.question)}</h2><p>${rich(D.open)}</p>${D.begin?`<p>${rich(D.begin)}</p>`:''}<p><b>Đích đến</b> &nbsp; ${rich(D.target)}</p></section>
 ${group.map(groupView).join('')}${lab()}${trial()}${sources()}</article>${right()}</div></main><button class="shade" aria-label="Đóng khung bên" data-act="hide"></button>`
}
const absDate=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
const dueNow=()=>questions.filter(({k})=>st.q[k]&&(!st.q[k].ok||st.q[k].due<=Date.now()));
function stats(){
 const l=questions.length,results=Object.values(st.q),done=results.length,ok=results.filter(x=>x.ok).length,spaced=results.filter(x=>x.spaced).length;
 const bar=(t,v)=>`<div><div>${t}<b>${v} / ${l}</b></div><progress value="${v}" max="${l}">${v}</progress></div>`;
 by('status').innerHTML=`<div class="bars">${bar('Câu đã làm',done)+bar('Đúng lại sau ít nhất 24 giờ',spaced)}</div><small>${ok} câu đúng lần gần nhất &nbsp; · &nbsp; ${dueNow().length} cần ôn &nbsp; · &nbsp; ${Object.values(st.read).filter(Boolean).length} / ${chapters.length} phần đã đọc &nbsp; · &nbsp; ${D.figs.length?D.figs.length+' vùng trích sách':D.course?'Cùng đọc bản web':'Tr. '+D.start+(D.last===D.start?'':'–'+D.last)}</small>`;
 for(let [k,q] of Object.entries(st.q)){
   let link=$('a[data-loc="'+k+'"]');
   if(link)link.dataset.done=q.ok?'yes':'no';
 }
 for(let el of $$('[data-when]')){
  let v=st.start+(+el.dataset.when)*ONE;
  el.textContent=!st.start?'Mở sớm':(v<=Date.now()?'Có thể ôn · ':'Hẹn ')+absDate(v)
 }
 $('.grade').textContent=[0,1,2].filter(j=>st.essay['ok'+j]).length+' / 3 ý bạn tự xác nhận';
}
function showWord(){
 let u=unitOf(isC&&current==='thuc-hanh'?'m'+D.labAt:isC&&['hen','ca','nguon'].includes(current)?'m'+D.spot:current),here=D.glossary.filter(t=>t[0]===u.i);
 let x=term??D.glossary.indexOf(here[0]);if(x<0||!D.glossary[x])x=0;
 const [i,vi,en,ex,eg]=D.glossary[x];
 const defU=chapters.find(z=>z.i===i);
 by('side').innerHTML=`<h3>Ghi chú khi đọc</h3>
 <label class="lookup">Tra từ trong chương<select id="tu">${D.glossary.map(([at,v,e],j)=>`<option value="${j}" ${j===x?'selected':''}>${esc(v)} · ${esc(e)}</option>`).join('')}</select></label>
 <section class="definition"><h4>${rich(vi)}</h4><small>${rich(en)}</small><p>${rich(ex)}</p>${eg?`<p class="termex">${rich(eg)}</p>`:''}<a class="textlink" href="${place(defU)}">Đến ${num(defU)} ${icon('next',14)}</a></section>
 <div class="related"><b>${num(u)} · ${esc(u.short)}</b>
 ${here.map(t=>`<button data-term="${D.glossary.indexOf(t)}" aria-pressed="${D.glossary.indexOf(t)===x}">${esc(t[1])}</button>`).join('')}</div>
 ${term!=null?'<button class="textlink" data-act="auto-word">Theo từ ở mục đang đọc</button>':''}
 <details class="basis"><summary>Nền cần nhớ</summary><p>${rich(D.base)}</p>${group.map(g=>`<a href="#m${g.first}">${esc(g.label)}<small>${rich(g.desc)}</small></a>`).join('')}</details>
 <button class="textlink" data-act="search">${icon('search',14)} Tìm trong ${D.glossary.length} thuật ngữ</button>`
}

function showFig(force=false){
 const f=getFig(pinned||manual||lastFig)||defaultFig();
 if(!force&&by('side').dataset.last===f.key)return;
 by('side').dataset.last=f.key;
 by('side').innerHTML=`<div class="pswitch"><button data-step="-1" ${!f.j?'disabled':''} aria-label="Hình trước">${icon('left')}</button>
 <b>${f.label} · ${f.j+1}/${figList.length}</b>
 <button data-step="1" ${f.j===figList.length-1?'disabled':''} aria-label="Hình tiếp theo">${icon('right')}</button></div>
 <div class="sidepic"><div class="figbar"><button data-pin="${f.key}" aria-pressed="${!!pinned}">${icon('pin',15)} ${pinned?'Bỏ ghim':'Ghim'}</button>
 <span><button type="button" data-desk data-act="desk" aria-pressed="${root.classList.contains('desk-split')}">${root.classList.contains('desk-split')?'Thu gọn':'Mở rộng'}</button>${!f.pic?`<button data-reset="${f.key}" aria-label="Đặt lại hình">${icon('review',15)}</button>`:''}
 <button data-zoom="${f.key}">${icon('zoom',15)} Xem lớn</button></span></div>
 ${f.pic?`<h3>${rich(f.title)}</h3>${photo(f,true)}`:sim(f)}</div>
 <a class="textlink" href="#fig-${f.key}">${icon('back')} Đến hình trong bài</a>
 <div class="row">${manual||pinned?'<button class="outline" data-act="follow">Theo mạch đọc</button>':'<small>Đang theo mạch đọc</small>'}
 <button class="textlink" data-pair="${f.key}">So hai hình</button><button class="textlink" data-act="gallery">Tất cả hình</button></div>`
}
const noteTitle=k=>chapters.find(u=>id(u)===k)?.short||({'ca':'Ca vận dụng','hen':'Ôn lại','nguon':'Đối chiếu','thuc-hanh':'Thực hành'}[k])||'Dẫn nhập';
function showNotes(){
 let k=current==='bat-dau'?'dan-nhap':current;
 by('side').innerHTML=`<h3>${esc(noteTitle(k))}</h3><label class="lookup">Ghi chú riêng<textarea data-note="${k}" rows="8" placeholder="Điều mình muốn nhớ hoặc chưa hiểu…">${esc(st.notes[k])}</textarea></label>
 <small>Lưu riêng theo phần trong trình duyệt.</small>
 <div class="row">${btn('marks','mark','Xem mục đã lưu','textlink','Mục đã lưu')}${btn('export','down','Tải sổ','textlink','Sao lưu')}</div>`
}

// Đặt lại đoạn đang đọc sau thay đổi bề rộng. Ưu tiên chính ký tự trong
// đoạn chữ, các hình và bảng dùng mốc cao tương đối trong khối.
let preferSlim=false;
const desktopRoom=()=>matchMedia('(min-width:1111px)').matches;
const tocFolded=()=>root.classList.contains('desk-split')&&matchMedia('(max-width:1599px)').matches;
function anchorOnDesk(){
 const main=$('.reading');
 if(!main||!desktopRoom())return null;
 const box=main.getBoundingClientRect(),y=Math.round(Math.min(224,innerHeight*.32));
 if(box.top>y||box.bottom<y)return null;
 const x=Math.floor(box.left+box.width*.38);
 const hit=document.elementFromPoint(x,y);
 if(!hit||!main.contains(hit))return null;
 const sec=hit.closest('.tracked');
 if(sec){
  const y0=sec.getBoundingClientRect().top;
  if(y0>=48&&y0<=136)return ()=>sec.getBoundingClientRect().top-y0
 }
 const el=hit.closest('figure,table,.test,pre,.codebox,.inlinecalc,details,.labview,h1,h2,h3,h4,blockquote,li,p')||hit.closest('.tracked')||hit;
 if(!el||el===main)return null;
 if(el.matches('p,li,h1,h2,h3,h4')&&!el.closest('figure,table,details,.test')){
  const pos=document.caretPositionFromPoint?.(x,y);
  const r=pos?null:document.caretRangeFromPoint?.(x,y);
  const node=pos?.offsetNode||r?.startContainer,off=pos?.offset??r?.startOffset;
  if(node?.nodeType===3&&el.contains(node)&&node.length){
   const mark=document.createRange(),j=Math.min(off,node.length-1);
   mark.setStart(node,j);mark.setEnd(node,j+1);
   const top=mark.getBoundingClientRect().top;
   if(Math.abs(top-y)<42)return ()=>mark.getBoundingClientRect().top-top
  }
 }
 const rect=el.getBoundingClientRect(),frac=rect.height?Math.min(1,Math.max(0,(y-rect.top)/rect.height)):0;
 return ()=>{const after=el.getBoundingClientRect();return after.top-rect.top+frac*(after.height-rect.height)}
}
function fitDesk(){
 if(!n)return;
 const pair=desktopRoom()&&rightMode==='fig'&&!root.classList.contains('noright')&&!preferSlim;
 const shift=root.classList.contains('desk-split')!==pair?anchorOnDesk():null;
 root.classList.toggle('desk-split',pair);
 const knob=$('[data-desk]');
 if(knob){
  knob.setAttribute('aria-pressed',String(pair));
  knob.textContent=pair?'Thu gọn':'Mở rộng';
  knob.title=pair?'Thu hình và trở lại ba cột':'Đọc hình song song với bài';
 }
 const l=$('.switch-l');if(l&&desktopRoom())l.setAttribute('aria-expanded',String(!tocFolded()&&!root.classList.contains('noleft')));
 if(shift){const dy=shift();if(Number.isFinite(dy)&&Math.abs(dy)>.5)window.scrollBy({top:dy,behavior:'instant'})}
 requestTrack()
}
function toggleDesk(){
 preferSlim=!preferSlim;fitDesk()
}
function fitPair(){
 const grid=$('dialog.compare[open] .halves');if(!grid)return;
 const dlg=by('hop'),left=grid.getBoundingClientRect().top;
 const roof=dlg.getBoundingClientRect().top;
 const h=Math.floor(Math.min(innerHeight-32,dlg.clientHeight)-(left-roof)-13);
 grid.style.setProperty('--pair-room',Math.max(260,h)+'px');
 for(const pane of $$('.lens-plate',grid))locateWindow(pane);
 for(const side of $$('.half',grid)){
  const b=$('.figbar b',side); if(!b)continue;
  const more=()=>{const v=String(+(side.scrollHeight>side.clientHeight+side.scrollTop+8)); if(b.dataset.duoi!==v)b.dataset.duoi=v};
  if(!side.nrFit){
    side.nrFit=true; side.addEventListener('scroll',more,{passive:true});
    if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(more);ro.observe(side);for(const tgt of $$('.simbody,.imgBtn',side))ro.observe(tgt)}
  }
  more()
 }
}

function showSide(){
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===rightMode));
 by('side').removeAttribute('data-last');
 if(rightMode==='word')showWord();else if(rightMode==='fig')showFig(true);else showNotes();fitDesk()
}
function revealRight(mode){
 rightMode=mode;root.classList.remove('noright','lshow');root.classList.toggle('rshow',matchMedia('(max-width: 1110px)').matches);
 by('phai').scrollTop=0;showSide();switchRes()
}
const updatePins=()=>{$$('figure [data-pin]').forEach(el=>{
  let on=el.dataset.pin===pinned;
  el.setAttribute('aria-pressed',on);el.innerHTML=icon('pin',15)+(on?' Bỏ ghim':' Ghim')
})};
function pin(f){
 if(pinned===f){pinned=null;manual=null;revealRight('word');say('Đã bỏ ghim và trở về tra từ')}
 else{preferSlim=false;pinned=f;manual=null;revealRight('fig');say('Đã ghim. Hình vẫn ở đây khi bạn cuộn bài.')}
 updatePins();
}
let anchors=[],drawings=[],raf=0;
function track(){
 raf=0;
 let y=scrollY,at=y+Math.min(235,innerHeight*.29),end=y+innerHeight>=document.documentElement.scrollHeight-8;
 by('flow').style.width=(end?100:100*y/Math.max(1,root.scrollHeight-innerHeight))+'%';
 let selected=anchors[0]?.id;
 for(let el of anchors)if(el.getBoundingClientRect().top+y<=at)selected=el.id;else break;
 if(end)selected='nguon';
 if(selected&&selected!==current){
   current=selected;
   const lab=current==='thuc-hanh',apply=current==='ca'||current==='hen';
   $('.navlab').classList.toggle('now',lab);$('.navcase').classList.toggle('now',apply);
   $('.navread').classList.toggle('idle',lab||apply);
   let active=$('.toc [data-loc="'+current+'"]'),prev=$('.toc [aria-current]');
   prev?.removeAttribute('aria-current');
   if(active){
    active.setAttribute('aria-current','location');
    if(active.closest('details')&&!active.closest('details').open){
      for(let el of $$('.gp'))el.open=el===active.closest('details')
    }
    let a=active.getBoundingClientRect(),toc=by('trai'),tc=toc.getBoundingClientRect();
    if(a.bottom>tc.bottom-25||a.top<tc.top+38)toc.scrollTop+=a.top-tc.top-tc.height*.38;
   }
   if(chapters.some(u=>id(u)===current)&&y>240&&st.loc!==current){st.loc=current;save()}
   if(rightMode!=='fig'&&!by('phai').contains(document.activeElement)){
    if(rightMode==='notes'||term===null){showSide();by('phai').scrollTop=0}
   }
 }
 let seen=null,dist=Infinity;
 for(let el of drawings){
  let q=el.getBoundingClientRect(),d=Math.min(Math.abs(q.top-innerHeight*.39),Math.abs(q.bottom-innerHeight*.39));
  if(q.top<=innerHeight*.39&&q.bottom>=innerHeight*.39)d=0;
  if(d<dist){dist=d;seen=el.id.slice(4)}
 }
 if(lastFig!==seen){
   lastFig=seen;if(rightMode==='fig'&&!pinned&&!manual){showFig();by('phai').scrollTop=0}
 }
}
const requestTrack=()=>{if(n&&!raf)raf=requestAnimationFrame(track)};
function switchRes(){
 if(!n)return;fitDesk();fitPair();
 let smallL=matchMedia('(max-width: 880px)').matches,smallR=matchMedia('(max-width: 1110px)').matches;
 if(!smallL)root.classList.remove('lshow');if(!smallR)root.classList.remove('rshow');
 $('.switch-l').setAttribute('aria-expanded',smallL?root.classList.contains('lshow'):(!tocFolded()&&!root.classList.contains('noleft')));
 $('.switch-r').setAttribute('aria-expanded',smallR?root.classList.contains('rshow'):!root.classList.contains('noright'));
 requestTrack()
}
function jump(key){
 if(!by(key))return;
 if(by(key).matches('.inlinecalc'))by(key).open=true;
 if(by('hop').open)by('hop').close();
 root.classList.remove('lshow','rshow');
 if(location.hash!=='#'+key)history.pushState(null,'','#'+key);
 by(key).scrollIntoView({block:'start'});requestTrack()
}
let pop='',queue=[],round=0,points=0,zoom=1,zoomed=null,searchIndex=[];
function dialog(type,label,html,focus=''){
 const w=by('hop');pop=type;w.className=type;w.setAttribute('aria-labelledby','dialog-title');
 by('hop-tren').innerHTML=`<h2 id="dialog-title">${esc(label)}</h2>${btn('close','close','Đóng','bare')}`;
 by('hop-ruot').innerHTML=html;
 if(!w.open)w.showModal();
 by('hop-ruot').scrollTop=0;
 if(focus)$(focus,w)?.focus({preventScroll:true})
}
function enlarge(key){
 const f=getFig(key);zoomed=key;zoom=1;
 dialog('large',f.title,`<div class="viewbar">
 <button data-nextfig="-1" aria-label="Hình trước" ${!f.j?'disabled':''}>${icon('left')}</button><b>${f.label} · ${f.j+1}/${figList.length}</b>
 <button data-nextfig="1" aria-label="Hình tiếp" ${f.j===figList.length-1?'disabled':''}>${icon('right')}</button>
 ${f.pic?`<span>${ext(f.page)}</span>${tourOpen(f)}${btn('minus','minus','Thu nhỏ')}<button data-act="fit">100%</button>${btn('plus','plus','Phóng to')}`:`<button data-reset="${key}">${icon('review')} Đặt lại</button>`}
 <button data-pair="${key}">So hình</button><button data-pin="${key}">${icon('pin')} ${pinned===key?'Bỏ ghim':'Ghim'}</button></div>
 ${f.pic?`<div id="light"><img src="${priv.get(key)||'trich/'+key+'.png'}" alt="${esc(f.title)}"></div><p class="caption">${rich(f.note)}</p>`:`<div class="overlive" data-full="${f.key}">${sim(f)}</div>`}
 <button class="textlink" data-jump="fig-${key}">Đến hình trong bài ${icon('next')}</button>`)
}
function magnify(factor){
 if(!by('light'))return;
 zoom=Math.max(.5,Math.min(4,factor));let img=$('#light img');
 img.style.width=(zoom*100)+'%';img.style.maxHeight=zoom>1?'none':'58vh';
 $('[data-act="fit"]').textContent=Math.round(100*zoom)+'%'
}
// So theo hai mô hình ngay khi không mang theo tệp riêng.
// Phóng vùng riêng trên từng hình. Mọi lựa chọn chỉ tồn tại trong thẻ hiện tại.
let useExamples=false,comparePick=0;
function haveBookPair(){
 return !!D.modelPairs&&D.plans.every(([,a,b])=>getFig(a)&&getFig(b))
}
function samplePairs(){
 return D.plans.map(([,i,j,,place,a,b],k)=>{
   const [title,question,reply]=D.modelPairs[k];
   return [title,a,b,question,getFig(a)?.unit||place,reply]
 })
}
function pairPrompt(picked){
 if(!picked)return '<p>Chọn một cặp ở trên hoặc thay từng hình ở dưới. Tìm một điều giữ nguyên và một điều thay đổi.</p>';
 const link=`<button type="button" class="textlink" data-jump="m${picked[4]}">Mục ${picked[4]} ↗</button>`;
 if(!picked[5])return '<p>'+rich(picked[3])+' '+link+'</p>';
 return `<div class="pair-study"><p>${esc(picked[3])} ${link}</p>
  <button class="pair-reveal" aria-controls="doi-loi" aria-expanded="false" data-reply-pair>Kiểm lập luận ${icon('next',15)}</button>
  <p id="doi-loi" hidden><strong>Lời giải theo số trong đề. </strong>${esc(picked[5])}</p></div>`
}
function pairHeader(picked){
 if(!D.modelPairs)return;
 const hdr=by('hop-tren'),available=haveBookPair(),sample=useExamples||!available;
 const opts=available?`<div class="pair-kind" role="group" aria-label="Bộ hình đối chiếu"><button data-choose-pair="book" aria-pressed="${!sample}">Cùng ảnh sách</button><button data-choose-pair="model" aria-pressed="${sample}">Thử trên mô hình</button></div>`:
   `<div class="pair-kind no-kit"><span>Thử trên mô hình</span>${kitButton()}</div>`;
 hdr.firstElementChild.insertAdjacentHTML('afterend',opts);
 const ix=plans().findIndex(t=>t[1]===pairKeys[0]&&t[2]===pairKeys[1]);
 if(ix>=0)comparePick=ix;
 for(const [j,el] of $$('.compare .gchoice [data-plan]').entries()){
   el.setAttribute('aria-pressed',String(ix===j))
 }
}
function lensBtn(f,j){
 if(!f.guide?.length)return '';
 return `<button data-lens-pair="${j}" aria-label="Soi vùng bên ${j?'phải':'trái'}" aria-controls="kinh-${j}" type="button" aria-expanded="false">${icon('search',15)} Soi vùng</button>`
}
function showHalfFocus(j,idx,focusNext=false){
 const section=$('.compare .half[data-half="'+j+'"]'),f=getFig(pairKeys[j]);
 if(!section||!f?.guide?.length)return;
 const lens=$('[data-lens-pair]',section),old=by('kinh-'+j),zoom=$('[data-zoomhalf]',section),on=idx>=0;
 if(!lens)return;
 if(old)old.remove();
 section.classList.toggle('half-zoom',on);
 lens.setAttribute('aria-expanded',String(on));
 lens.setAttribute('aria-label',(on?'Xem toàn hình':'Soi vùng')+' bên '+(j?'phải':'trái'));
 lens.innerHTML=on?'Toàn hình':icon('search',15)+' Soi vùng';
 zoom.hidden=on;
 section.scrollTop=0;
 if(!on)return;
 const [x,y,w,h,title,hint]=f.guide[idx],url=$('.imgBtn img',section).src;
 const ar=f.w*w/(f.h*h),ratio=f.w/f.h;
 const point=`top:${y}%;left:${x}%;height:${h}%;width:${w}%`;
 const inside=`width:${10000/w}%;left:${-x*100/w}%;top:${-y*100/h}%`;
 const where=j?'phải':'trái',mx=Math.max(130,Math.round(f.w*w*.025));
 const tall=ar<.43, wide=ar>5.5, rail=tall?'column':wide?'row':'fit';
 const strip=wide||tall?`<div class="lens-rail" data-dir="${rail}" aria-label="Đọc từng phần của dải">
 <button type="button" data-drift="-1" title="${tall?'Dò lên':'Dò sang trái'}" aria-label="${tall?'Dò lên':'Dò sang trái'}">${tall?'↑':'←'}</button>
 <div class="lens-track"><div class="lens-band" style="aspect-ratio:${ar}"><img src="${esc(url)}" alt="" style="${inside}"><i></i></div></div>
 <button type="button" data-drift="1" title="${tall?'Dò xuống':'Dò sang phải'}" aria-label="${tall?'Dò xuống':'Dò sang phải'}">${tall?'↓':'→'}</button></div>`:'';
 const moves=f.guide.map((g,k)=>`<button aria-label="Vùng ${k+1} bên ${where} · ${esc(g[4])}" title="${esc(g[4])}" data-portion="${k}" aria-pressed="${k===idx}">${k+1}</button>`).join('');
 $('.figbar',section).insertAdjacentHTML('afterend',`<div class="pair-lens" id="kinh-${j}" data-current="${idx}">
   <div class="lens-guide"><div class="portion" role="group" aria-label="Vùng cần đọc">${moves}</div><strong aria-live="polite">${esc(title)}</strong></div>
   <div class="lens-field lens-${rail}" style="--prop:${ar};--nat:${mx}px;--raw:${Math.ceil(f.w*w*.014)}px">
   <div class="lens-plate" ${strip?'tabindex="0" aria-label="Phần phóng lớn bên '+where+'"':''}><div class="lens-blow" style="aspect-ratio:${ar}"><img alt="Vùng ${idx+1} · ${esc(title)}" src="${esc(url)}" style="${inside}"></div></div>${strip}</div>
   <div class="lens-scope"><div class="lens-map" style="aspect-ratio:${ratio};--shape:${ratio}"><img src="${esc(url)}" alt="${esc(f.title)}"><i style="${point}"></i></div><p>${esc(hint)}</p></div>
  </div>`);
 if(strip){
  const box=$('.lens-plate',section);
  box.addEventListener('scroll',()=>locateWindow(box),{passive:true});
  locateWindow(box)
 }
 if(focusNext)$('#kinh-'+j+' [aria-pressed="true"]').focus({preventScroll:true})
}
function locateWindow(box){
 const field=box.closest('.lens-field'),ver=field.classList.contains('lens-column');
 const rail=$('.lens-rail',field);if(!rail)return;
 const effort=ver?'scrollTop':'scrollLeft',size=ver?'Height':'Width',at=box[effort],len=box['scroll'+size],vw=box['client'+size];
 if(!len)return;
 const bar=$('.lens-band i',rail);
 bar.style[ver?'height':'width']=Math.min(100,100*vw/len)+'%';
 bar.style[ver?'top':'left']=Math.max(0,Math.min(100-100*vw/len,at*100/len))+'%';
 rail.hidden=len-vw<2;
 $('[data-drift="-1"]',rail).disabled=at<1;
 $('[data-drift="1"]',rail).disabled=at>=len-vw-1
}
function pairInteraction(el,d){
 if(d.drift!==undefined){
  const field=el.closest('.lens-field'),ver=field.classList.contains('lens-column'),box=$('.lens-plate',field);
  box[ver?'scrollTop':'scrollLeft']+=+d.drift*Math.round(.77*(ver?box.clientHeight:box.clientWidth));
  locateWindow(box);return true
 }
 if(d.replyPair!==undefined){
  const txt=by('doi-loi');
  txt.hidden=!txt.hidden;el.setAttribute('aria-expanded',String(!txt.hidden));
  el.innerHTML=(txt.hidden?'Kiểm lập luận':'Gấp lời giải')+' '+icon(txt.hidden?'next':'close',15);
  fitPair();return true
 }
 if(d.choosePair!==undefined){
  useExamples=d.choosePair==='model';compare('',comparePick);
  $('.pair-kind [aria-pressed="true"]')?.focus({preventScroll:true});return true
 }
 if(d.lensPair!==undefined){showHalfFocus(+d.lensPair,el.getAttribute('aria-expanded')==='true'?-1:0);return true}
 if(d.portion!==undefined){
   showHalfFocus(+el.closest('.half').dataset.half,+d.portion,true);return true
 }
 return false
}

let pairKeys=[];
function plans(){
  if(D.modelPairs&&(useExamples||!haveBookPair()))return samplePairs();
  if(D.plans?.length)return D.plans.map(([title,i,j,ask,place,a,b])=>[title,getFig(i)?i:a,getFig(j)?j:b,isEH&&!getFig(i)?'Trước khi chạm vào hai hình, hãy đoán điều gì sẽ đổi. Thử đổi một chi tiết bên trái rồi tìm xem có thể dùng cùng cách giải thích cho hình bên phải hay không. '+(getFig(a)?.title||'')+' · '+(getFig(b)?.title||''):ask,place]);
  let figs=figList.filter(x=>!x.pic),pics=figList.filter(x=>x.pic),base=figs[0],alt=figs.at(-1);
  let tasks=[['Hai cách đọc',base.key,alt.key,D.question,base.unit]];
  for(let p of pics.slice(0,3)){
    let q=figs.find(x=>x.unit===p.unit)||figs.find(x=>x.unit>p.unit)||alt;
    tasks.push(['Tr. '+p.page+' · '+(tasks.length),p.key,q.key,p.note,p.unit])
  }
  return tasks
}





















function compare(key='',index=0){
 if(key&&getFig(key)?.pic)useExamples=false;
 let plan=plans()[index]||plans()[0],f=getFig(key),q=plans().find(p=>p.slice(1,3).includes(key));
 if(!f)pairKeys=[plan[1],plan[2]];
 else if(pinned&&pinned!==key)pairKeys=[pinned,key];
 else if(q)pairKeys=[q[1],q[2]];
 else pairKeys=[key,(figList.find(t=>t.unit===f.unit&&t.pic!==f.pic)||figList.find(t=>t.key!==key&&t.unit>=f.unit)||figList[0]).key];



 showCompare()
}
function showCompare(){
 let picked=plans().find(p=>p[1]===pairKeys[0]&&p[2]===pairKeys[1]);
 const half=(key,j)=>{
  let f=getFig(key);
  return `<section class="half" data-half="${j}"><select aria-label="Hình ${j?'phải':'trái'}" data-swap="${j}">${figList.map(k=>`<option value="${k.key}" ${k.key===key?'selected':''}>${k.pic?'Tr. '+k.page:k.label} · ${esc(({'d110-the-doi':'Điểm đội trên bốn thẻ','d107-hai-but':'Khi lời báo trùng nhau','d139-ten':'Tên ngắn và nơi mở','d115-khoang':'Khoang nào đứng đầu?','d130-troi':'Chia thời lượng giữa ba đội','d143-sua-de':'Đối chiếu hai lần chấm'})[k.key]||k.title)}</option>`).join('')}</select>
  <div class="figbar"><b>${f.pic?'Tr. '+f.page+' · ':''}${f.label}</b><span>
  ${f.pic?`${lensBtn(f,j)}<button title="Phóng 150%, 200% hoặc vừa khung" data-zoomhalf="${j}">100%</button>`:`<button data-reset="${key}">${icon('review',15)} Đặt lại</button>`}
  <button data-jump="fig-${key}">Về bài ${icon('next',15)}</button></span></div>
  ${f.pic?`<h3>${esc(f.title)}</h3>${photo(f)}`:sim(f)}</section>`
 };
 dialog('compare','So hai hình · '+D.key,`<div class="gchoice">${plans().map((q,i)=>`<button data-plan="${i}" aria-pressed="${q[0]===picked?.[0]}">${esc(q[0])}</button>`).join('')}</div>
 ${pairPrompt(picked)}
 <div class="halves">${pairKeys.map(half).join('')}</div>`);pairHeader(picked);fitPair();requestAnimationFrame(fitPair)
}
function gallery(mode='all'){
 const list=figList.filter(f=>mode==='all'||(mode==='book'?f.pic:!f.pic));
 dialog('gallery','Học qua hình',`<div class="gchoice"><button data-pair="">So hai hình</button>${D.figs.length?[['all','Tất cả'],['book','Trích sách'],['try','Hình tương tác']].map(([k,t])=>`<button data-gallery="${k}" aria-pressed="${mode===k}">${t}</button>`).join(''):''}<small>${list.length} hình</small>${D.online&&!priv.size?kitButton():''}</div>
 ${list.map(f=>`<div class="gitem"><button data-zoom="${f.key}" title="Mở hình">${f.pic?`<img loading="lazy" src="${priv.get(f.key)||'trich/'+f.key+'.'+(f.ext||'png')}" alt="">`:icon('chart',29)}</button>
 <button data-jump="fig-${f.key}"><small>${f.label} · ${f.pic?'Tr. '+f.page:'Tương tác'}</small>${esc(f.title)}</button>
 <button data-zoom="${f.key}" aria-label="Xem lớn">${icon('zoom')}</button></div>`).join('')}`)
}
function repaint(key,except){
 const state=states[key],body=art.render(key,state);
 for(let el of $$('[data-model="'+key+'"]')){
  let input=except&&el.contains(except),focus=el.contains(document.activeElement)?document.activeElement:null;
  if(input){
    const holder=document.createElement('div');holder.innerHTML=body;
    // Giữ nguyên con trượt đang kéo và nhãn của nó để không mất thao tác chuột hoặc bàn phím.
    const sync=(a,b)=>{
      if(a===except)return;
      if(!a.contains(except)){a.replaceWith(b);return}
      const children=[...b.childNodes];if(a.childNodes.length!==children.length)return;
      children.forEach((node,j)=>sync(a.childNodes[j],node))
    };
    sync(el,holder)
  }else{
    let k=focus?.matches('[data-v]')?'[data-v="'+focus.dataset.v+'"][data-n="'+focus.dataset.n+'"]':focus?.matches('[data-sign]')?'[data-sign="'+focus.dataset.sign+'"]':'';
    el.innerHTML=body;if(k)$(k,el)?.focus({preventScroll:true})
  }
 }
 requestTrack()
}
function tweak(el){
 let key=el.closest('[data-model]').dataset.model,state=states[key],k=el.dataset.v||el.dataset.s,v=+(el.dataset.n??el.value);
state[k]=v;









 repaint(key,el.matches('input')?el:null)
}

function grade(el,pick=null){
 let key=el.dataset.quiz,q=findQ(key).q,ok=pick===q[4],fresh=el.dataset.solved!=='yes',assist=el.dataset.help==='yes',quick=el.hasAttribute('data-quick');
 if(pick===null){el.dataset.help='yes';el.dataset.solved='yes'}
 if(pick!==null&&fresh){
   const now=Date.now(),old=st.q[key],clean=ok&&!assist;st.start??=now;
   let spaced=clean&&!!old?.base&&now-old.base>=ONE;
   let base=clean?old?.base||now:null;
   let step=spaced?Math.min((old?.step||0)+1,4):clean?(old?.step||0):0;
   if(spaced)base=now;
   st.q[key]={last:now,ok,assist,base,spaced:clean&&(spaced||!!old?.spaced),step,tries:(old?.tries||0)+1,due:clean?now+[1,3,7,14,30][step]*ONE:now};
   if(quick&&clean)points++;
   save();stats()
 }
 const choices=$$('.ans',el),letter=choices.findIndex(v=>+v.dataset.pick===q[4]);
 choices.forEach(b=>{let j=+b.dataset.pick;
  b.classList.toggle('ok',j===q[4]);b.classList.toggle('miss',j===pick&&!ok);
  b.disabled=true;b.setAttribute('aria-pressed',j===pick)
 });
 el.dataset.solved='yes';
 const [idx,wrong]=D.remedy[key];
 const help=pick!==null&&!ok?`<div class="fix">${wrong[pick]?`<p>${rich(wrong[pick])}</p>`:''}<button data-jump="m${idx}">Xem lại ${num(unitOf('m'+idx))} · ${esc(unitOf('m'+idx).short)} ${icon('next',14)}</button></div>`:'';
 $('.feedback',el).innerHTML=`<b class="${pick!==null&&!ok?'warn':''}">${pick===null?'Lời giải':ok?'Đúng':'Chưa đúng'} · ${'ABC'[letter]}${pick!==null&&!ok?' là đáp án đúng':''}</b>${help} ${rich(q[5])}`;
 $('.qfoot',el).innerHTML=quick?`<button data-act="nextquiz" class="primary">${round+1<queue.length?'Câu sau':'Xem kết quả'} ${icon('next')}</button><button data-jump="${findQ(key).place}">Đọc lại mục này</button>`:`<button data-retry>Thử lại</button><small>${pick===null?'Chưa tính điểm':scoreLabel(st.q[key])}</small>`;
 if(quick)$('[data-act="nextquiz"]',el).focus({preventScroll:true})
}
function redo(el){const holder=document.createElement('div');holder.innerHTML=quizHTML(findQ(el.dataset.quiz));const child=holder.firstElementChild;el.replaceWith(child);$('.ans',child).focus({preventScroll:true})}
function review(){
 const due=dueNow(),fresh=questions.filter(it=>!st.q[it.k]),latest=questions.filter(it=>st.q[it.k]).sort((a,b)=>st.q[a.k].due-st.q[b.k].due);
 dialog('review','Sổ ôn · '+D.key,`<p>${questions.length-fresh.length}/${questions.length} câu đã làm. ${fresh.length} câu chưa thử. ${due.length} câu sai, có trợ giúp hoặc đã đến hẹn.</p>
 <div class="row">${btn('five','','Luyện tối đa 5 câu','primary','Luyện tối đa 5 câu')+btn('due','','Câu cần ôn','outline','Cần ôn · '+due.length)+btn('all','','Ôn hết','outline','Luyện toàn chương')}</div>
 <p><small>Lượt ngắn ưu tiên câu cần ôn rồi đến câu chưa làm. Tự trả lời đúng ở hai lần cách nhau ít nhất 24 giờ mới tính là nhớ lại. Xem lời giải trước khi chọn không được tính là một lần đúng. Lịch ôn trắc nghiệm lùi dần từ 1 tới 3, 7, 14 và 30 ngày. Câu sai quay lại ngay.</small></p>
 <div class="row"><button class="textlink" data-jump="ca">Bài vận dụng ${icon('next')}</button><button class="textlink" data-jump="hen">Ôn ngày 1 và 7 ${icon('next')}</button></div>
 <details class="info"><summary>Đã làm và lịch ôn</summary>${latest.map(it=>`<button class="srcrow" data-jump="${it.place}"><b>${it.label}</b> <span>${scoreLabel(st.q[it.k])}</span> <small>${st.q[it.k].due<=Date.now()?'Ôn ngay':absDate(st.q[it.k].due)}</small></button>`).join('')||'<p>Chưa có câu nào được chấm.</p>'}</details>
 <details class="info"><summary>Sao lưu hoặc chuyển máy</summary><p>Ghi chú, đánh dấu, lựa chọn tự chấm và lịch ôn của chương này ở trong trình duyệt hiện tại. Chỉ dùng tệp sao lưu của chính bạn. Khi khôi phục, bản ghi chương này sẽ được thay bằng bản bạn chọn.</p><div class="row"><button data-act="export" class="outline">Tải bản ghi</button><label class="outline restore">Chọn bản ghi<input type="file" id="backup" accept="application/json"></label></div></details>`)
}
function practice(type){
 const due=dueNow();round=points=0;
 queue=type==='due'?due:type==='all'?questions:[...due,...questions.filter(it=>!st.q[it.k]),...questions.filter(it=>st.q[it.k]&&!due.includes(it)).sort((a,b)=>st.q[a.k].due-st.q[b.k].due)].slice(0,5);
 if(!queue.length)return dialog('round','Chưa có câu nào cần ôn','<p>Bạn có thể luyện một lượt ngắn trong chương.</p><button data-act="five" class="primary">Luyện tối đa 5 câu</button>');
 showRound()
}
function showRound(){
 if(round>=queue.length){
  dialog('round','Đã hết lượt ôn',`<h3>${points} / ${queue.length} câu đúng</h3><p>Điểm chỉ tính câu bạn tự trả lời trước khi mở lời giải. Ôn tiếp từ những câu còn vướng hoặc viết lại câu trả lời cho bài vận dụng.</p><div class="row"><button class="primary" data-act="review">Xem sổ ôn</button><button class="outline" data-jump="ca">Bài vận dụng</button></div>`);return
 }
 dialog('round','Câu '+(round+1)+' / '+queue.length,quizHTML(queue[round],true),'.ans')
}
function kitOpen(){
 if(!D.online||!D.kit)return;
 if(priv.size){gallery('book');return}
 const backToPair=D.modelPairs&&pop==='compare'?comparePick:null;
 dialog('kitBox','Đọc cùng ảnh sách trên máy',`<p>Bản web đã có đủ lời giải thích và mô hình. Để chèn thêm các vùng trích vào đúng chỗ, chọn tệp <b>${esc(D.kit.name)}</b> trong thư mục của bản đọc riêng. Tệp được đóng riêng cho nhánh sách này.</p>
 <p>Ảnh được đọc ngay trong bộ nhớ của thẻ này. Trang không tải tệp lên mạng và không ghi ảnh vào sổ ôn. Khi chuyển sang một chương khác hoặc tải lại, bạn có thể chọn lại tệp. Bản đọc tại máy đã gắn ảnh sẵn.</p>
 <label class="outline restore">${icon('book')} Chọn tệp từ máy<input type="file" id="bookfile" accept=".bsa"></label>
 <p id="kit-status" role="status" data-back-pair="${backToPair??''}"></p>`)
}
async function importBook(file){
 if(!file||!D.online||!D.kit||priv.size)return;
 const line=by('kit-status');
 const feedback=txt=>{if(line?.isConnected)line.textContent=txt};
 try{
  if(file.size!==D.kit.size||!window.crypto?.subtle)throw Error();
  feedback('Đang đối chiếu tệp…');
  const bytes=await file.arrayBuffer();
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==D.kit.sha)throw Error();
  if(!line.isConnected||!by('hop').open||priv.size)return;
  const offset=new DataView(bytes).getUint32(0,true)+4,info=JSON.parse(new TextDecoder().decode(bytes.slice(4,offset)))[n];
  const ordered=info.map(f=>[f,by('m'+f.u).querySelector('.at-'+f.pos)]);
  if(!ordered.every(([f,t])=>t&&offset+f.off+f.size<=file.size))throw Error();
  const pos=scrollY,where=by(current),y=where?.getBoundingClientRect().top;
  for(let [f,t] of ordered){
    priv.set(f.id,URL.createObjectURL(new Blob([bytes.slice(offset+f.off,offset+f.off+f.size)],{type:f.mime||'image/png'})));
    D.figs.push(f);t.insertAdjacentHTML('beforebegin',inlineFig(unitOf('m'+f.u),f))
  }
  drawings=$$('figure');
  const order=new Map(drawings.map((el,i)=>[el.id.slice(4),i]));
  figList.sort((a,b)=>order.get(a.key)-order.get(b.key)).forEach((f,j)=>f.j=j);
  searchIndex=[];manual=null;lastFig=null;
  for(const s of $$('[data-act="kit"] span'))s.textContent='Ảnh đã mở';
  stats();showSide();by('hop').close();
  if(y<0&&pos>0)scrollBy(0,where.getBoundingClientRect().top-y);
  if(line.dataset.backPair){useExamples=false;compare('',Number(line.dataset.backPair))}
  say('Đã chèn '+priv.size+' vùng trích vào '+D.key+'.');
  requestTrack()
 }catch(e){
  feedback('Tệp chưa khớp với bản này. Hãy chọn '+D.kit.name+' hoặc mở trực tiếp bản đọc tại máy.')
 }
}
function quick(){
 let q=D.quick;
 dialog('quick','Đọc nhanh · '+D.key,`<div class="mini"><h2>${esc(q.title)}</h2>
 <p>${rich(q.core[0])}</p>

 <p>${rich(q.core[1])}</p><p>${rich(q.core[2])}</p></div>
 <h3>Đọc tiếp theo điểm còn vướng</h3>
 ${q.steps.map(([first,end,t])=>`<div class="qstep"><p>${rich(t)}</p>${chapters.filter(u=>u.i>=first&&u.i<=end).map(u=>`<button class="textlink" data-jump="${id(u)}"><b>${num(u)}</b> ${esc(u.short)} ${icon('next',14)}</button>`).join('')}</div>`).join('')}
 <button class="primary" data-jump="ca">Thử bài vận dụng ${icon('next')}</button>`)
}
function marks(){
 const links=[...new Set([...Object.keys(st.marks).filter(k=>st.marks[k]),...Object.keys(st.notes).filter(k=>st.notes[k].trim())])];
 dialog('marks','Mục đã lưu và ghi chú',links.map(k=>`<button class="hit" data-jump="${esc(k)}"><b>${esc(noteTitle(k))}</b><span>${esc(st.notes[k]||'Đã đánh dấu')}</span></button>`).join('')||'<p>Chọn dấu trang cạnh tên mục hoặc viết một ghi chú trong cột bên phải.</p>')
}
function search(){
 if(!searchIndex.length){
  searchIndex=[...D.glossary.map(([i,vi,en,ex],j)=>({id:'m'+i,idx:j,title:vi+' · '+en,label:'Thuật ngữ',text:ex})),...chapters.map(u=>({id:id(u),title:num(u)+' · '+u.title,label:pages(u),text:u.t+' '+u.short+' '+(u.compare24?[u.compare24.head,u.compare24.why,u.compare24.tryq,u.compare24.explain].join(' ')+' ':'')+u.blocks.map(b=>b.slice(1).flat(2).join(' ')).join(' ')})),...figList.map(f=>({id:'fig-'+f.key,title:f.title,label:f.pic?'Tr. '+f.page:'Hình · '+f.label,text:f.note||''})),{id:'ca',title:D.final.title,label:'Vận dụng',text:D.final.task}];
  for(let v of searchIndex){v.a=fold(v.title);v.b=fold(v.text)}
 }
 dialog('find','Tìm trong chương',`<input id="query" type="search" aria-label="Tìm trong chương" placeholder="Tên mục, thuật ngữ, cách tính…"><div id="results"></div>`,'#query');matches('')
}
function matches(input){
 let q=fold(input);
 const list=!q?searchIndex.filter(v=>v.idx===undefined&&!v.id.startsWith('fig-')):[...searchIndex.filter(v=>v.a.includes(q)),...searchIndex.filter(v=>!v.a.includes(q)&&v.b.includes(q))];
 by('results').innerHTML=list.map(v=>`<button class="hit" data-jump="${v.id}" ${v.idx!==undefined?'data-showterm="'+v.idx+'"':''}><small>${v.label}</small><b>${esc(v.title)}</b></button>`).join('')||'<p>Chưa tìm thấy. Hãy thử một cụm ngắn hơn.</p>'
}
async function copy(k){
 const text=codes[k];
 try{await navigator.clipboard.writeText(text);say('Đã chép mã')}
 catch(e){dialog('copy','Chép mã',`<textarea rows="10" readonly>${esc(text)}</textarea><p>Nhấn Ctrl + C để chép.</p>`);$('#hop textarea').select()}
}
function backup(){
 const url=URL.createObjectURL(new Blob([JSON.stringify({edition:editionKey,chapter:n,data:st},null,2)],{type:'application/json'}));
 let a=document.createElement('a');a.href=url;a.download='So-'+D.key+(isC?'-'+D.phase+'-':'-')+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
let restored;
async function restore(file){
 if(!file)return;
 try{
  if(file.size>4000000)throw Error();
  const {edition,chapter,data:v}=JSON.parse(await file.text());
  if(edition!==editionKey||chapter!==n)throw Error();
  let clean={q:{},notes:{},read:{},marks:{},essay:{}};
  for(let type of ['q','notes','read','marks','essay']){
   if(!v[type]||typeof v[type]!=='object'||Array.isArray(v[type]))throw Error();
   for(let [k,x]of Object.entries(v[type])){
    if(type==='q'){
      if(!findQ(k)||!Number.isFinite(x?.due)||!Number.isFinite(x?.last)||typeof x.ok!=='boolean'||!Number.isInteger(x.step)||x.step<0||x.step>4||(!Number.isFinite(x.base)&&x.base!=null))throw Error()
    }else if(type==='essay'){
      if(!(/^(day1|day7|case|p0)$/.test(k)&&typeof x==='string'||/^ok[012]$/.test(k)&&typeof x==='boolean'))throw Error()
    }else if(!anchors.some(el=>el.id===k)||typeof x!==(type==='notes'?'string':'boolean'))throw Error();
    clean[type][k]=x
   }
  }
  if(v.loc&&chapters.some(u=>id(u)===v.loc))clean.loc=v.loc;
  if(Number.isFinite(v.start))clean.start=v.start;
  restored=clean;
  dialog('restore','Khôi phục sổ '+D.key+'?',`<p>Tệp có ${Object.keys(clean.q).length} câu và ${Object.keys(clean.notes).length} mục ghi chú. Xác nhận để thay bản ghi hiện trên trình duyệt.</p><div class="row"><button class="outline" data-act="close">Hủy</button><button class="primary" data-act="apply">Khôi phục</button></div>`)
 }catch(e){say('Không thể đọc bản ghi này. Kiểm tra tệp và đúng mã chương.')}
}

const setFont=v=>{let size=Math.max(16,Math.min(23,Number(v)||18));root.style.setProperty('--size',size+'px');store('size',size);if(by('fsize'))by('fsize').textContent=size+' px';requestTrack()};
function action(type,el){
 switch(type){
 case 'theme':{
   let t=root.dataset.theme==='sang'?'toi':'sang';root.dataset.theme=t;
   try{localStorage.setItem(tag+'theme',t)}catch(e){}
   break
 }
 case 'type':dialog('typeBox','Điều chỉnh trang',`<p>Cỡ chữ phần đọc</p><div class="row sizes"><button data-act="smaller" aria-label="Chữ nhỏ lại">${icon('minus')}</button><b id="fsize">${get('size',18)} px</b><button data-act="bigger" aria-label="Chữ lớn lên">${icon('plus')}</button><button class="textlink" data-act="default">Mặc định</button></div>
 <button class="outline" data-act="theme">${icon('theme')} Đổi sáng / tối</button>
 ${n?'<button class="outline" data-act="reader">Đọc một cột / ba cột</button>':''}`);break
 case 'smaller':case 'bigger':case 'default':setFont(type==='default'?18:+get('size',18)+(type==='bigger'?1:-1));break
 case 'reader':{
  const one=!root.classList.contains('noleft')||!root.classList.contains('noright');
  root.classList.toggle('noleft',one);root.classList.toggle('noright',one);by('hop').close();switchRes();break
 }
 case 'desk':toggleDesk();break
 case 'left':case 'right':{
  if(type==='left'&&tocFolded()){preferSlim=true;root.classList.remove('noleft');switchRes();break}
  let isL=type==='left',small=matchMedia(isL?'(max-width: 880px)':'(max-width: 1110px)').matches;
  root.classList.remove(isL?'rshow':'lshow');
  root.classList.toggle(small?(isL?'lshow':'rshow'):(isL?'noleft':'noright'));
  if(small)root.classList.remove(isL?'noleft':'noright');
  if(!isL&&el.classList.contains('switch-r')&&by('bat-dau').getBoundingClientRect().top>innerHeight*.6&&!small)jump('bat-dau');
  switchRes();break
 }
 case 'hide':root.classList.remove('lshow','rshow');switchRes();break
 case 'close':by('hop').close();break
 case 'follow':manual=pinned=null;updatePins();showSide();break
 case 'auto-word':term=null;showWord();break
 case 'search':search();break
 case 'gallery':gallery();break
 case 'plus':magnify(zoom+.25);break
 case 'minus':magnify(zoom-.25);break
 case 'fit':magnify(1);break
 case 'review':review();break
 case 'five':case 'due':case 'all':practice(type);break
 case 'nextquiz':round++;showRound();break
 case 'kit':kitOpen();break
 case 'quick':quick();break
 case 'marks':marks();break
 case 'export':backup();break
 case 'apply':if(restored&&store(n,restored))location.reload();else say('Chưa thể khôi phục, hãy kiểm tra quyền lưu của trình duyệt.');break
 }
}
function figTravel(step,large){
 let v=getFig(large?zoomed:by('side').dataset.last),f=figList[v.j+step];
 if(!f)return;
 if(large)enlarge(f.key);
 else{if(pinned)pinned=f.key;else manual=f.key;updatePins();showFig(true)}
}
document.addEventListener('click',event=>{
 let el=event.target.closest('button,a');
 if(!el||el.disabled||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 let d=el.dataset;
 if(d.act){action(d.act,el);return}
 if(el.matches('a[href^="#"]')){
   let key=el.getAttribute('href').slice(1);
   if(by(key)){event.preventDefault();jump(key)}return
 }
 if(d.jump){jump(d.jump);if(d.showterm!==undefined){term=+d.showterm;revealRight('word')}return}
 if(d.go!==undefined){jump(+d.go===21?'ca':'m'+d.go);return}
 if(d.tab){rightMode=d.tab;showSide();by('phai').scrollTop=0;return}
 if(d.term!==undefined){term=+d.term;showWord();return}
 if(d.copy!==undefined){copy(+d.copy);return}
 if(d.v||d.sign!==undefined){tweak(el);return}
 if(d.reset){states[d.reset]={};repaint(d.reset);say('Đã đặt lại hình');return}
 if(d.pin){if(by('hop').open)by('hop').close();pin(d.pin);return}
 if(d.zoom){enlarge(d.zoom);return}
 if(d.pair!==undefined){compare(d.pair);return}
 if(pop==="compare"&&pairInteraction(el,d))return;
 if(d.plan!==undefined){compare('',+d.plan);return}
 if(d.zoomhalf!==undefined){
  let img=$('.compare .half[data-half="'+d.zoomhalf+'"] .imgBtn img');if(!img)return;
  let v=(+(img.dataset.scale||0)+1)%3;img.dataset.scale=v;img.style.width=100+50*v+'%';img.style.maxHeight=v?'none':'550px';el.textContent=100+50*v+'%';return
 }
 if(d.step){figTravel(+d.step,false);return}
 if(d.nextfig){figTravel(+d.nextfig,true);return}
 if(d.gallery){gallery(d.gallery);return}
 if(d.mark){
  const yes=st.marks[d.mark]=!st.marks[d.mark];el.setAttribute('aria-pressed',yes);save();
  say(yes?'Đã đánh dấu trong Mục đã lưu':'Đã bỏ dấu');return
 }
 if(d.read){
  const yes=st.read[d.read]=!st.read[d.read];el.setAttribute('aria-pressed',yes);el.innerHTML=icon('tick')+(yes?' Đã đọc':' Đánh dấu đã đọc');
  save();stats();return
 }
 let quiz=el.closest('[data-quiz]');
 if(quiz){
  if(d.pick!==undefined)grade(quiz,+d.pick);
  if(d.why!==undefined)grade(quiz);
  if(d.retry!==undefined)redo(quiz)
 }
});
document.addEventListener('input',e=>{
 let el=e.target,d=el.dataset;
 if(el.matches('[data-s]'))tweak(el);
 if(d.note){st.notes[d.note]=el.value;save()}
 if(d.essay){
  st.essay[d.essay]=el.value;if(d.essay==='case'&&!st.start&&el.value.trim()){st.start=Date.now();stats()}save()
 }
 if(el.id==='query')matches(el.value)
});
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.dataset.swap!==undefined){
  let i=+el.dataset.swap;
  if(pairKeys[1-i]===el.value)pairKeys[1-i]=pairKeys[i];pairKeys[i]=el.value;showCompare();return
 }
 if(el.id==='tu'){term=+el.value;showWord();by('tu').focus({preventScroll:true})}
 if(el.dataset.grade!==undefined){st.essay['ok'+el.dataset.grade]=el.checked;save();stats()}
 if(el.id==='backup')restore(el.files[0]);
 if(el.id==='bookfile')importBook(el.files[0])
});
document.addEventListener('keydown',e=>{
 if(by('doi-ma-hinh')?.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return;
 if(by('hop').open){
   if(pop==='soitour'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();guidePhoto(tourKey,tourStep+(e.key==='ArrowLeft'?-1:1))}
   if(pop==='large'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();figTravel(e.key==='ArrowLeft'?-1:1,true)}
   if(pop==='large'&&e.key==='+')magnify(zoom+.25);
   if(pop==='large'&&e.key==='-')magnify(zoom-.25);
   return
 }
 if(e.key==='Escape')action('hide');
 if(n&&e.key==='/'){e.preventDefault();search()}
});
by('hop').addEventListener('click',e=>{
 if(e.target===by('hop')){let r=by('hop').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)by('hop').close()}
});
by('hop').addEventListener('close',()=>{if(by('hop').open)return;pop='';by('hop-ruot').replaceChildren();requestTrack()});
by('app').innerHTML=nav()+chapter()+footer();
setFont(get('size',18));
if(n){
 anchors=$$('.tracked');drawings=$$('figure');
 stats();showSide();switchRes();
 addEventListener('resize',switchRes,{passive:true});addEventListener('scroll',requestTrack,{passive:true});
 addEventListener('pageshow',stats);
 addEventListener('focus',stats);
 new ResizeObserver(requestTrack).observe($('.reading'));
 document.addEventListener('focusout',e=>{
   if(e.target.matches('[data-note]'))requestAnimationFrame(()=>{if(rightMode==='notes'&&!by('phai').contains(document.activeElement)&&e.target.dataset.note!==current)showNotes()})
 })
}
if(n&&/^#so-[1-4]$/.test(location.hash)){
 const j=+location.hash.slice(-1)-1;
 if(plans()[j])requestAnimationFrame(()=>{by('m'+plans()[j][4])?.scrollIntoView();compare('',j);requestTrack()})
}
if(location.hash&&by(location.hash.slice(1)))requestAnimationFrame(()=>{by(location.hash.slice(1))?.scrollIntoView();requestTrack()})
})();
