'use strict';
(()=>{
const $=id=>document.getElementById(id),q=$('query'),f=$('filters'),sel=$('chapter'),list=$('list'),rows=window.MUCLUC;
const names={all:'Tất cả',bs:'Biostar',ai:'AIO',ts:'Tin sinh',sinh:'Sinh học nền',hk:'Học kỳ 262'};
const label={bs:'Mở bài đọc',ai:'Mở bài AIO',ts:'Mở ca tự học',sinh:'Đọc và tra từ',hk:'Mở môn học'};
const html=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const trial={"BS-024":"Hai số cùng in là 0,05 · Đọc p và ngưỡng","BS-114":"Hai nơi cùng tăng, cả thư viện thì sao? · Tỉ lệ và trọng số","BS-123":"Tám ngăn đã đủ chưa? · Dữ liệu chưa biết","BS-125":"Vạch giữa một kệ sách · N50 và điểm chạm","BS-136":"Ba chiếc bì trông giống nhau · Số 0 và ô chưa biết","BS-138":"Bạn đang đọc bản nào? · Phiên bản và thời điểm","BS-143":"Hai bài cùng được chín điểm · Ghép theo mã","BS-144":"Ba dòng, mười hai lượt · Khóa và giá trị"};
const all=rows.map(([g,part,id,n,desc,url,keywords])=>({g,part,id,n,desc,url,keywords,name:fold(n),code:fold(id).replaceAll(' ',''),s:fold([g,names[g],part,id,n,desc,keywords,g==="bs"?trial[id]||"":""].join(' '))}));
const at=14;let group='all',page=0,selected=null,result=[],end=0;
const buttons=Object.entries(names);
const rank=(item,text,compact)=>item.code===compact?90:item.code.startsWith(compact)?50:item.name===text?40:item.name.startsWith(text)?30:item.name.includes(text)?20:fold(item.part).includes(text)?10:1;
const showHead=()=>{if($('tieu-de').getBoundingClientRect().top<60)$('tieu-de').scrollIntoView()};
function groupDetail(){
 let titles=[...new Set(all.filter(t=>t.g===group).map(t=>t.part))];
 sel.innerHTML='<option value="">Tất cả các phần</option>'+titles.map(t=>'<option>'+html(t)+'</option>').join('');
 sel.hidden=titles.length<2;
 f.innerHTML=buttons.map(([k,name])=>'<button type="button" aria-pressed="'+(k===group)+'" data-g="'+k+'">'+name+'<span>'+(k==='all'?all.length:all.filter(r=>r.g===k).length)+'</span></button>').join('')
}
function detail(pos){
 selected=pos;
 let t=result[pos];
 for(let r of list.children)if(r.dataset.pos===String(pos))r.setAttribute('aria-current','true');else r.removeAttribute('aria-current');
 $('detail').innerHTML=t?'<small>'+html(t.id+' · '+t.part)+'</small><h3>'+html(t.n)+'</h3><p>'+html(t.desc)+'</p><a class="open" target="_blank" rel="noopener" href="'+html(t.url)+'">'+label[t.g]+' ↗</a>'+(t.g==='bs'&&trial[t.id]?'<div class="thu"><strong>Thử trên hình</strong><a href="../biostar-r/doc-du-kien/index.html#'+t.id+'">'+html(trial[t.id].split(' · ')[0])+' →</a></div>':''):'<p class="muted">Chọn bộ khác hoặc bỏ bớt từ khóa.</p>';
}
function pageDraw(direct){
 const first=at*page;
 let last=Math.min(first+at,result.length);
 $('summary').textContent=result.length?String(first+1)+'–'+last+' trong '+result.length+' mục':'Chưa có kết quả';
 $('page').textContent=result.length?'Trang '+(page+1)+' / '+end:'';
 list.innerHTML=result.slice(first,last).map((t,i)=>'<div class="row" data-pos="'+(first+i)+'"><div class="code">'+html(t.id)+'</div><div><a target="_blank" rel="noopener" href="'+html(t.url)+'">'+html(t.n)+'</a><small>'+html((t.g==='hk'?'HK262':names[t.g]+' · '+t.part))+'</small></div><button type="button" data-select="'+(first+i)+'" title="Xem lời dẫn" aria-label="Xem lời dẫn '+html(t.id)+'">→</button></div>').join('')||'<p>Không có mục phù hợp. Mã bài có thể viết liền và không cần dấu. Chọn <strong>Bỏ lọc</strong> để tra trên tất cả các bộ.</p>';
 $('paging').innerHTML=end>1?'<button type="button" data-dir="-1" '+(page===0?'disabled':'')+'>← Trang trước</button><span>'+(page+1)+' / '+end+'</span><button type="button" data-dir="1" '+(page===end-1?'disabled':'')+'>Trang sau →</button>':'';
 detail(first);if(direct)showHead()
}
function run(){
 let text=fold(q.value),compact=text.replaceAll(' ',''),bits=text.split(' ').filter(Boolean);
 result=all.filter(o=>(group==='all'||o.g===group)&&(!sel.value||o.part===sel.value)&&bits.every(b=>o.s.includes(b)||o.s.replaceAll(' ','').includes(b)));
 if(text)result.sort((a,b)=>rank(b,text,compact)-rank(a,text,compact));
 $('title').textContent=group==='all'?'Chọn bài':names[group];end=Math.ceil(result.length/at);page=0;pageDraw(false)
}
function setGroup(k='',clear=true){
 group=names[k]?k:'all';if(clear)q.value='';groupDetail();run()
}
function clear(){if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);setGroup('all');q.focus()}
function onHash(){setGroup(location.hash.slice(1))}
f.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;
 const k=b.dataset.g;history.replaceState(null,'','#'+k);setGroup(k);showHead()};
q.oninput=run;sel.onchange=()=>{run();showHead()};$('clear').onclick=clear;
$('paging').onclick=ev=>{const b=ev.target.closest('button');if(b&&!b.disabled){page+=Number(b.dataset.dir);pageDraw(true);$('tieu-de').focus({preventScroll:true})}};
list.onclick=ev=>{let r=ev.target.closest('.row');if(r)detail(+r.dataset.pos)};
document.onkeydown=ev=>{
 if(ev.altKey||ev.metaKey||ev.ctrlKey)return;
 if(ev.key==='/'&&document.activeElement!==q){ev.preventDefault();q.focus();q.select();return}
 if(ev.key==='Escape'){ev.preventDefault();clear();return}
 if(document.activeElement!==q)return;
 if(ev.key==='Enter'&&result.length){ev.preventDefault();$('detail').querySelector('.open')?.click()}
 if(['ArrowUp','ArrowDown'].includes(ev.key)&&result.length){
  ev.preventDefault();let next=Math.max(0,Math.min(result.length-1,selected+(ev.key==='ArrowDown'?1:-1)));
  if(Math.floor(next/at)!==page){page=Math.floor(next/at);pageDraw(false)}detail(next);list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
 }
};
$('tone').onclick=()=>{let light=document.documentElement.classList.toggle('light');$('tone').textContent=light?'Nền tối':'Nền sáng'};
const x=v=>50+44*v;
$('ticks').innerHTML=Array.from({length:11},(_,i)=>'<text x="'+x(i)+'" text-anchor="middle" y="90">'+i+'</text><path d="M'+x(i)+' 68v4" stroke="currentColor"/>').join('')+'<path d="M50 68H490" stroke="currentColor"/>';
const A=[3,4,5,6,7];
$('points').innerHTML=['A','B'].map((key,n)=>A.map((k,j)=>'<circle id="p'+key+j+'" cx="'+x(k)+'" cy="'+(20+32*n)+'" r="6.7" class="c'+key+'"/>').join('')).join('');
function draw(){
 let step=+$('spread').value/2,b=[-2,-1,0,1,2].map(i=>5+i*step);
 b.forEach((v,j)=>$('pB'+j).setAttribute('cx',x(v)));
 $('measure').textContent='Từ '+b[0]+' đến '+b[4];
 $('graphHelp').textContent='A gồm '+A.join(', ')+'. B gồm '+b.join(', ')+'. Trung bình của mỗi nhóm đều bằng 5.';
 $('spread').setAttribute('aria-valuetext','Nhóm B từ '+b[0]+' đến '+b[4]+', trung bình bằng 5')
}
$('spread').oninput=draw;draw();window.onhashchange=onHash;onHash();
})();
