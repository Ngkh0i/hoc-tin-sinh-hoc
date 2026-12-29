'use strict';
(()=>{
const {articles,terms,cards}=window.ThuVienSinh, dict={...cards,...terms},titles={tb:'Sinh học tế bào',pt:'Phân tử và di truyền',vs:'Vi sinh vật'};
const $=id=>document.getElementById(id),q=s=>Array.from(document.querySelectorAll(s));
const html=(s='')=>String(s).replace(/[&<>"']/g,l=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[l]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const vi=s=>s.replace(/ \([^()]+\)$/,'');
const splitTitle=s=>s.length>50&&s.match(/^(.*?) \(([^()]{14,})\)$/);
const num=i=>String(i+1).padStart(2,'0');
const go=(c,b)=>'#doc/'+c.id+(b?'/'+b.j:'');
const escape=s=>s.replace(/[$.*+?^{}()|[\]\\]/g,'\\$&');
const hit=(key,title,cls='chip')=>'<button class="'+cls+'" data-word="'+html(key)+'">'+html(title)+'</button>';
const reading=$('bai'),menu=$('menu'),toc=$('toc'),ref=$('reference'),aside=$('notes'),search=$('needle'),lookup=$('lookup'),art=$('enlarge'),root=document.documentElement;
const target='../hoc/index.html';
$('back').href=target;$('home').href=target;
let ch,block,pinned=false,shown='',mode='all',rows=[],timer=0,afterScroll=false;
const blank=(s1,s2)=>'<span class="eyebrow">'+html(s1)+(s2?'<span>'+html(s2)+'</span>':'')+'</span>';
const controls=(id,hide)=>{document.body.classList.toggle(id+'-off',hide);const bt=$(id==='left'?'hideLeft':'hideRight');bt.setAttribute('aria-expanded',!hide);$(bt.getAttribute('aria-controls')).toggleAttribute('inert',hide)};
if(innerWidth<1060)controls('left',true);
function menuBuild(){
 $('total').textContent=articles.length+' chương';
 toc.innerHTML=Object.entries(titles).map(([id,n])=>{
 const list=articles.filter(v=>v.g===id);
 return '<details data-g="'+id+'" '+(ch.g===id?'open':'')+'><summary>'+n+' <small>· '+list.length+'</small></summary>'+list.map((c,i)=>{
  let active=ch.id===c.id;
  return '<a class="'+(active?'here':'')+'" href="'+go(c)+'"><b>'+num(i)+'</b>'+html(c.n)+'</a>'+
  (active?'<div class="parts">'+c.blocks.map((s,j)=>'<a data-part="'+s.id+'" href="'+go(c,s)+'">'+html(vi(s.h))+'</a>').join('')+'</div>':'')
 }).join('')+'</details>'
 }).join('');
 const a=toc.querySelector('a.here');menu.scrollTop=0;if(a&&a.offsetTop>menu.clientHeight-100)menu.scrollTop=a.offsetTop-70
}
function termText(t,b,used){
 let pool=Object.keys(b.terms).filter(k=>k&&dict[b.terms[k]]&&!used.has(b.terms[k])).sort((a,b)=>b.length-a.length);
 if(!pool.length)return html(t);
 const pattern=new RegExp('(?<![\\p{L}\\p{N}])('+pool.map(escape).join('|')+')(?![\\p{L}\\p{N}])','gu');
 let out='',i=0;
 for(const m of t.matchAll(pattern)){
  const key=b.terms[m[0]];if(used.has(key))continue;
  used.add(key);out+=html(t.slice(i,m.index))+hit(key,m[0],'word');i=m.index+m[0].length
 }
 return out+html(t.slice(i))
}
function image(key){
 const c=cards[key];
 return '<button type="button" class="canvas" data-zoom="'+key+'" aria-label="Phóng to '+html(c.n)+'">'+c.v+'</button>'
}
function fig(key){
 const c=cards[key],caption=c.c.length>29?c.c:c.d;
 return '<figure>'+image(key)+'<figcaption><div><b>'+html(c.n)+'</b> · '+html(caption)+'</div><button type="button" data-pin="'+key+'">Ghim ↗</button></figcaption></figure>'
}
function article(c,i){
 let seen=new Set();
 return blank(titles[c.g]+'  /  '+num(i))+'<h1>'+html(c.n)+'</h1><p class="lead">'+html(c.lead)+'</p>'+
 '<div class="meta"><span>'+c.blocks.length+' mục đọc chọn lọc</span><span>·</span><button data-open="img">Tra '+Object.keys(cards).length+' sơ đồ ↗</button></div>'+
 c.blocks.map((b,j)=>{
 let sub=splitTitle(b.h),done=new Set(),showPic=(!seen.has(b.pic)&&(j===0||j===2||j===4||j===6||b.id==='vn03-4'));
 if(showPic)seen.add(b.pic);
 const pos=b.p.length<=2?0:1;
 return '<section id="'+b.id+'" data-id="'+b.id+'"><h2><span>'+num(j)+'</span><a href="'+go(c,b)+'">'+html(sub?sub[1]:b.h)+'</a></h2>'+(sub?'<p class="en" lang="en">'+html(sub[2])+'</p>':'')+
 b.p.map((t,k)=>'<p>'+termText(t,b,done)+'</p>'+(k===pos&&showPic?fig(b.pic):'')).join('')+
 (b.hint?'<p class="hint"><strong>Điểm cần chú ý</strong>'+html(b.hint)+'</p>':'')+
 (b.refbook?'<a class="more" rel="noopener noreferrer" target="_blank" href="'+html(b.refbook[1])+'">Đọc thêm · '+html(b.refbook[0])+' ↗</a>':'')+'</section>'
 }).join('')+
 '<p class="src">Tuyển từ <i>'+html(c.source)+'</i> trong Sổ học Sinh. Các mục gốc được chọn gồm '+c.blocks.map(x=>x.j).join(', ')+'. Các sơ đồ trong bài giải thích khái niệm liên quan.</p>'+
 '<div class="end">'+(i?'<a href="'+go(articles[i-1])+'"><small>← Bài trước</small>'+html(articles[i-1].n)+'</a>':'<span></span>')+(i<articles.length-1?'<a href="'+go(articles[i+1])+'"><small>Bài tiếp →</small>'+html(articles[i+1].n)+'</a>':'<a href="'+go(articles[0])+'">Về đầu bộ</a>')+'</div>'
}
function zoom(k){
 const c=cards[k];if(!c)return;
 $('figName').textContent=c.n;
 $('art').innerHTML='<div class="big">'+c.v+'</div><p>'+html(c.d)+'</p>'+(c.frames.length?'<div class="frames">'+c.frames.map(([title,svg,t])=>'<div><h3>'+html(title)+'</h3>'+svg+'<p>'+html(t)+'</p></div>').join('')+'</div>':'');
 art.showModal();$('art').scrollTop=0
}
function hilite(){
 q('[data-word]').forEach(n=>n.toggleAttribute('data-active',shown===n.dataset.word));
 $('context').setAttribute('aria-pressed',String(!pinned));$('hold').setAttribute('aria-pressed',String(pinned))
}
function explain(k,focus=false){
 if(!dict[k])return;
 const v=dict[k];shown=k;ref.innerHTML=blank(pinned?'Đang ghim':v.v?'Khái niệm nền':'Tra nhanh')+'<h2 class="ref-title">'+html(v.n)+'</h2>'+
 (v.v?image(k):'')+'<p>'+html(v.d)+'</p>'+
 (v.v?'<button class="more" type="button" data-zoom="'+k+'">'+(v.frames.length?'Phóng to và xem '+v.frames.length+' phần':'Phóng to sơ đồ')+' ↗</button>':'')+
 (pinned?'<div><button class="more" data-follow>Trở lại đoạn đang đọc</button></div>':'');
 if(focus)controls('right',false);
 aside.scrollTop=0;hilite()
}
function jumpTerm(k){pinned=true;explain(k,true)}
function current(b,force=false){
 if(!b||(!force&&block===b))return;
 block=b;
 q('[data-part]').forEach(n=>{if(n.dataset.part===b.id)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')});
 const pos=toc.querySelector('[aria-current]');
 if(pos&&!menu.matches(':hover')&&!document.body.classList.contains('left-off')){
  const t=pos.getBoundingClientRect(),bounds=menu.getBoundingClientRect();
  if(t.bottom>bounds.bottom-16)menu.scrollTop+=t.bottom-bounds.bottom+45;
  else if(t.top<bounds.top)menu.scrollTop-=bounds.top-t.top+75
 }
 const ids=[...new Set([b.pic,...Object.values(b.terms)])].filter(k=>dict[k]);
 $('keywords').innerHTML=blank('Từ trong mục '+num(ch.blocks.indexOf(b)))+ids.map(i=>hit(i,dict[i].n)).join('')+'<button class="more" data-open="words">Tra trong cả ba môn ↗</button>';
 if(!pinned||!shown)explain(b.pic);else hilite()
}
function scroll(){
 let limit=Math.max(document.documentElement.scrollHeight-innerHeight,1),frac=scrollY/limit;
 $('line').style.width=(Math.max(0,Math.min(1,frac))*100)+'%';
 let best=ch.blocks[0];
 for(let b of ch.blocks){if($(b.id).getBoundingClientRect().top<Math.min(innerHeight*.37,300))best=b}
 if(frac>.994)best=ch.blocks[ch.blocks.length-1];
 current(best);afterScroll=false;
}
function route(){
 const [,slug,id]=location.hash.slice(1).split('/');
 let c=articles.find(t=>t.id===slug)||articles[0];
 if(ch!==c){
  ch=c;block=null;menuBuild();
  reading.innerHTML=article(c,articles.indexOf(c));document.title=c.n+' · Sinh học nền';
 }
 let b=c.blocks.find(s=>s.j===Number(id));
 if(b)$(b.id).scrollIntoView({block:'start'});else window.scrollTo({top:0});
 current(b||c.blocks[0],true);requestAnimationFrame(scroll)
}

const searchRows=[];
for(let c of articles)for(let b of c.blocks)searchRows.push({title:b.h,subtitle:titles[c.g]+' · '+c.n,kind:'read',slug:go(c,b),text:b.p.join(' '),code:b.id});
for(let [k,v] of Object.entries(dict))searchRows.push({title:v.n,subtitle:v.d.slice(0,144)+(v.d.length>144?'…':''),kind:v.v?'img':'words',text:v.d,term:k,code:k});
for(let r of searchRows){r.n=norm(r.title);r.all=norm(r.title+' '+r.subtitle+' '+r.text+' '+r.code)}
function filter(){
 const s=norm(search.value),bits=s.split(' ').filter(Boolean);
 const grade=v=>v.n===s?4:v.n.startsWith(s)?3:v.n.includes(s)?2:bits.every(w=>v.n.includes(w))?1:0;
 rows=searchRows.filter(r=>(mode==='all'||mode==='words'&&r.term||mode===r.kind)&&bits.every(w=>r.all.includes(w)));
 if(s)rows.sort((a,b)=>grade(b)-grade(a));
 q('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
 $('count').textContent=rows.length+' kết quả';
 $('hits').innerHTML=rows.map((r,i)=>'<button class="result" data-hit="'+i+'"><b>'+html(r.title)+'</b><small>'+(r.kind==='img'?'Hình · ':r.kind==='words'?'Từ · ':'')+html(r.subtitle)+'</small></button>').join('')||'<p>Thử một từ ngắn hơn, hoặc chuyển sang Tất cả.</p>';
 $('hits').scrollTop=0
}
function open(m='all'){mode=m;search.value='';filter();if(!lookup.open)lookup.showModal();search.focus()}
function choose(i){
 let row=rows[i];if(!row)return;
 lookup.close();if(row.term){jumpTerm(row.term);if(mode==='img')zoom(row.term)}else if(location.hash===row.slug)route();else location.hash=row.slug;
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button,a');
 if(!el)return;const d=el.dataset;
 if(el.hash==='#bai'){ev.preventDefault();reading.focus();return}
 if(el.tagName==='A'&&el.hash.startsWith('#doc/')&&location.hash===el.hash){ev.preventDefault();route();return}
 if(d.word)jumpTerm(d.word);
 if(d.pin)jumpTerm(d.pin);
 if(d.zoom)zoom(d.zoom);
 if(d.mode){mode=d.mode;filter();search.focus()}
 if(d.open)open(d.open);
 if('hit'in d)choose(+d.hit);
 if('close'in d)el.closest('dialog').close();
 if('follow'in d||el.id==='context'){pinned=false;explain(block.pic)}
 if(el.id==='hold'){if(pinned){pinned=false;explain(block.pic)}else jumpTerm(shown)}
 if(el.id==='searchOpen')open();
 if(el.id==='atlas')open('img');
 if(el.id==='allTerms')open('words');
 if(el.id==='hideLeft')controls('left',!document.body.classList.contains('left-off'));
 if(el.id==='hideRight')controls('right',!document.body.classList.contains('right-off'));
 if(el.id==='tone')root.classList.toggle('light');
 if(el.id==='font'){
  const y=$(block.id).getBoundingClientRect().top;const n=parseFloat(getComputedStyle(reading).fontSize);root.style.setProperty('--body',n>=22?'18px':Math.min(22,n+2)+'px');scrollBy(0,$(block.id).getBoundingClientRect().top-y)
 }
});
document.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
 if(ev.key==='/'&&!lookup.open&&!art.open){ev.preventDefault();open();return}
 if(lookup.open&&ev.target===search&&ev.key==='Enter'){ev.preventDefault();choose(0)}
 if(lookup.open&&ev.key==='ArrowDown'&&ev.target===search){ev.preventDefault();$('hits').querySelector('button')?.focus()}
});
search.oninput=filter;window.onhashchange=route;
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(scroll,70)});
addEventListener('scroll',()=>{if(!afterScroll){afterScroll=true;requestAnimationFrame(scroll)}},{passive:true});
route();
})();
