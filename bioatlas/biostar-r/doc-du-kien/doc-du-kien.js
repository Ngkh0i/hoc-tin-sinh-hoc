/* BioAtlas · Đọc dữ kiện ngay trong bài. Không ghi vào sổ học. */
(()=>{'use strict'
const $=(s,base=document)=>base.querySelector(s),all=(s,b=document)=>Array.from(b.querySelectorAll(s)),
 E=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),
 jump=(el)=>{if(!el)return;el.scrollIntoView({block:'start',behavior:'instant'})},
 data=window.DATA8,byId=k=>document.getElementById(k)
if(!data)return
function card(d,inline=false){
 let where=document.createElement(inline?'section':'article');where.className='dk '+(inline?'inreading':'');where.id=inline?'thu':'bai-'+d.id
 where.setAttribute('aria-label','Đọc dữ kiện · '+d.title)
 let now=0,alt=0,replies=Array(3).fill(null)
 const rows=j=>d.steps[j].rows||d.steps[0].rows
 const table=j=>'<table><thead><tr>'+d.cols.split('|').map(x=>'<th scope="col">'+E(x)+'</th>').join('')+'</tr></thead><tbody>'+rows(j).map(r=>'<tr>'+r.map((x,k)=>k?'<td>'+E(x)+'</td>':'<th scope="row">'+E(x)+'</th>').join('')+'</tr>').join('')+'</tbody></table>'
 const title='Đọc dữ kiện  /  '+d.id
 where.innerHTML='<div class="dk-meta"><span>'+E(title)+'</span><span>Tình huống tự soạn</span></div><h'+(inline?'4':'1')+' class="dk-title">'+E(d.title)+'</h'+(inline?'4':'1')+'>'+
  '<p class="dk-hook">'+E(d.hook)+'</p><p class="dk-background">'+E(d.lesson)+'</p>'+
  '<div class="dk-bridge"><span>Đọc cùng sách · tr. '+d.source+'</span> '+E(d.read)+'</div><p class="dk-start">'+E(d.prompt)+'</p>'+
  '<div class="dk-experiment"><div class="dk-tabs" role="group" aria-label="Chọn lượt thử">'+d.steps.map((z,j)=>'<button type="button" data-round="'+j+'"><b>0'+(j+1)+'</b> '+E(z.label)+'</button>').join('')+'</div>'+
  '<p class="dk-set"></p><div class="dk-desk"><div class="dk-left"><div class="dk-chart"></div><div class="dk-table"></div></div><div class="dk-right"><p class="dk-ask"></p><div class="dk-ans" aria-label="Dự đoán" role="group"></div><div class="dk-comment" aria-live="polite"></div><div class="dk-buttons"></div></div></div></div>'+
  '<div class="dk-last"><span>Thử ở một tình huống khác</span><p>'+E(d.again)+'</p><details><summary>Đối chiếu lập luận</summary><p>'+E(d.answer)+'</p><p><b>Giới hạn.</b> '+E(d.care)+'</p></details></div>'+
  '<div class="dk-end"><a href="'+(inline?'#m'+d.at:window.DKROOT+d.id+'.html#m'+d.at)+'">'+(inline?'↑ Đầu mục '+d.id+'.'+d.at:'Đọc chương '+d.id+'  ↗')+'</a><a href="'+(inline?'doc-du-kien/index.html#'+d.id:'#muc')+'">'+(inline?'Xem tám bài thử  →':'Chọn bài khác  ↑')+'</a></div>'
 const pan=$(".dk-experiment",where),find=s=>$(s,pan)||$(s,where),put=(s,x)=>{find(s).innerHTML=x}
 const paint=()=>{const z=d.steps[now],choice=replies[now],opened=choice!==null
   const variant=d.n===143&&now!==1&&opened, count=now===2?3:2
   put('.dk-chart',docHinh(d,now,opened,alt)+(variant?'<button data-variant="1" type="button">Xem cách điền khác · '+(alt+1)+' / '+count+'</button>':''))
 }
 function feedback(){
  const z=d.steps[now],v=replies[now],opened=v!==null
  all('[data-choice]',pan).forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(v===j));el.classList.toggle('dk-chosen',v===j);el.classList.toggle('dk-good',opened&&j===z.correct)
    $('small',el).textContent=opened&&j===z.correct?'Đúng':v===j?'Đã chọn':''})
  const message=v===-1?'Lời giải':v===z.correct?'Đúng':'Cần xem lại'
  put('.dk-comment',opened?'<div><strong>'+message+' · '+E(z.proof)+'</strong><p>'+E(z.explain)+'</p></div>':'')
  put('.dk-buttons',opened?'<button type="button" data-clear="1">Tự thử lại</button>'+(now<2?'<button type="button" data-next="1">'+E(d.steps[now+1].label)+' →</button>':'<button type="button" data-end="1">Câu chuyển tiếp ↓</button>'):'<button type="button" data-solve="1">Đọc lời giải</button>')
  paint()
 }
 function draw(focus=false){
   all('[data-round]',pan).forEach((b,j)=>{b.setAttribute('aria-pressed',String(now===j))})
   const z=d.steps[now]
   put('.dk-set',E(z.edit));put('.dk-table',table(now));put('.dk-ask',E(z.ask))
   put('.dk-ans',z.answers.map((x,k)=>'<button type="button" data-choice="'+k+'"><b>'+String.fromCharCode(65+k)+'</b><span>'+E(x)+'</span><small></small></button>').join(''))
   feedback();if(focus){find('[data-round="'+now+'"]').focus({preventScroll:true});pan.closest('dialog')?pan.closest('dialog').scrollTo(0,0):jump(find('.dk-tabs'))}
 }
 pan.addEventListener('click',ev=>{
  const b=ev.target.closest('button')
  if(!b||!pan.contains(b))return
  ev.stopPropagation();const q=b.dataset
  if(q.round!==undefined||q.next){now=q.next?Math.min(2,now+1):Number(q.round);alt=0;draw(true)}
  if(q.choice!==undefined||q.solve){replies[now]=q.solve?-1:Number(q.choice);feedback()
    const resp=find('.dk-comment');if(pan.closest('dialog')){resp.scrollIntoView({block:'nearest',behavior:'instant'})}else if(resp.getBoundingClientRect().bottom>innerHeight-15){let t=resp.getBoundingClientRect().top;window.scrollBy({top:Math.min(t-132,resp.getBoundingClientRect().bottom-innerHeight+60),behavior:'instant'})}}
  if(q.variant){alt=(alt+1)%(now===2?3:2);paint();find('[data-variant]').focus({preventScroll:true})}
  if(q.clear){replies[now]=null;alt=0;feedback();find('[data-choice]').focus({preventScroll:true});jump(find('.dk-tabs'))}
  if(q.end&&pan.closest('dialog')){pan.dataset.goto='end';pan.closest('dialog').close();return}
  if(q.end){jump(find('.dk-last'));find('summary').focus({preventScroll:true})}
 })
 draw();if(inline)widen(where,d.id+" · "+d.title);return where
}
function standalone(){
 const shell=byId('sach-thu'),menu=byId('trang-chon'),trail=byId('duoi')
 const route=()=>{
   const key=location.hash.slice(1).toUpperCase(),d=data.find(x=>x.id===key)
   if(!d){menu.hidden=false;shell.hidden=true;shell.replaceChildren();trail.hidden=true;document.title='Đọc dữ kiện · Biostar';jump(menu);return}
   menu.hidden=true;shell.hidden=false;shell.replaceChildren(card(d));trail.hidden=false
   document.title=d.title+' · '+d.id+' · BioAtlas'
   let k=data.indexOf(d);trail.innerHTML=(k?'<a href="#'+data[k-1].id+'">← '+E(data[k-1].title)+'</a>':'<a href="#muc">↑ Tám bài thử</a>')+(k<data.length-1?'<a href="#'+data[k+1].id+'">'+E(data[k+1].title)+' →</a>':'<a href="#muc">Chọn bài khác ↑</a>')
   window.scrollTo({top:0,behavior:'instant'})
 }
 menu.innerHTML='<div class="dk-heading"><div><div class="dk-meta">BIOSTAR &nbsp; / &nbsp; TÁM BÀI THỬ</div><h1>Đọc dữ kiện</h1><p>Cùng một bảng, chỉ đổi một điều. Chọn điều bạn tin là đúng, rồi lần theo con số khiến bạn giữ hoặc đổi ý.</p></div><div class="dk-cover">'+docHinh(data[6],2,false,0)+'</div></div>'+
  '<div class="dk-choice">'+data.map((d,i)=>'<a href="#'+d.id+'"><span>0'+(i+1)+' &nbsp; / &nbsp; '+d.id+'</span><b>'+E(d.title)+'</b><em>'+E(d.theme)+'</em><i>↗</i></a>').join('')+'</div>'
 window.addEventListener('hashchange',route);route()
}
/* Khi mở rộng, vẫn dùng cùng các điều khiển và câu trả lời của đoạn đang đọc. */
function widen(lab,title){
 const ex=$('.dk-experiment',lab),tabs=$('.dk-tabs',ex)
 const exp=document.createElement('button')
 exp.type='button';exp.className='dk-wide';exp.textContent='Mở rộng ↗';exp.setAttribute('aria-label','Đặt hình và câu hỏi cạnh nhau')
 tabs.append(exp)
 exp.addEventListener('click',ev=>{
  ev.stopPropagation()
  const y=exp.getBoundingClientRect().top
  const slot=document.createComment('chỗ đang đọc'),hold=document.createElement('div')
  hold.style.height=ex.offsetHeight+'px';ex.before(slot,hold)
  const dlg=document.createElement('dialog');dlg.className='dk-dialog';dlg.setAttribute('aria-labelledby','dk-caption')
  dlg.innerHTML='<div class="dk-caption"><b id="dk-caption">'+E(title)+'</b><button type="button" aria-label="Đóng và quay lại đoạn đang đọc">Trở về bài ×</button></div><div class="dk"></div>'
  document.body.append(dlg);$('.dk',dlg).append(ex);exp.hidden=true
  const close=()=>dlg.close()
  $('.dk-caption button',dlg).addEventListener('click',close)
  dlg.addEventListener('click',e=>{e.stopPropagation();if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}})
  dlg.addEventListener('keydown',e=>e.stopPropagation())
  dlg.addEventListener('close',()=>{
   slot.replaceWith(ex);hold.remove();dlg.remove();exp.hidden=false;exp.focus({preventScroll:true})
   if(ex.dataset.goto==='end'){delete ex.dataset.goto;jump($('.dk-last',lab));$('summary',lab).focus({preventScroll:true})}
   else window.scrollBy({top:exp.getBoundingClientRect().top-y,behavior:'instant'})
  },{once:true})
  dlg.showModal();$('.dk-caption button',dlg).focus({preventScroll:true})
 })
}
function inside(){
 const a=JSON.parse(byId('noi').textContent),d=data.find(x=>x.id===a.key),pref=window.DKPRIV?.[a.key],
 grid=$('.readgrid'),back=$('.hero .back'),start=$('.hero .row')
 if(!grid||!start)return
 let parent=back?.parentElement||$('.opening')
 const strip=document.createElement('div');strip.className='dk-path'
 const backLink=window.DKPRIV?'../../Hoc/L07/00/index.html':'../hoc/index.html'
 strip.innerHTML='<a class="dk-home" href="'+backLink+'">'+(window.DKPRIV?'Tủ Biostar':'Góc học tập')+'</a>'+
   (pref?'<a class="dk-pdf" target="_blank" rel="noopener" href="'+E(pref.addr)+'" title="Mở đúng trang trong tập PDF trên máy">'+E(pref.tap)+' · PDF tr. '+pref.page+' ↗</a>':'')+
   (d?'<a class="dk-direct" href="#thu">Thử đổi dữ kiện</a>':'')
 if(back){back.before(strip);strip.prepend(back)}else parent.prepend(strip)
 const top=$('.lead'),seen=new Set()
 const terms=a.glossary||[]
 for(const u of a.units){
  const el=byId('m'+u.i);if(!el||!el.querySelector('h3'))continue
  const uterms=terms.filter(t=>t[0]===u.i&&typeof t[1]==='string'&&typeof t[3]==='string')
  const group=document.createElement('div');group.className='dk-tools'
  const next=(a.units[a.units.indexOf(u)+1]||{}).i
  const content=uterms.map(t=>{
    if(seen.has(t[1]))return '';seen.add(t[1])
    return '<div><dt>'+E(t[1])+(t[2]?' <small lang="en">'+E(t[2])+'</small>':'')+'</dt><dd>'+E(t[3])+(t[4]?'<span>'+E(t[4])+'</span>':'')+'</dd></div>'
  }).join('')
  if(content){group.innerHTML='<details class="dk-route"><summary>Nhắc lại khái niệm <span>· '+(content.match(/<dt>/g)||[]).length+'</span></summary><dl>'+content+'</dl></details>'}
  if(d&&u.i===d.at){let link=document.createElement('a');link.className='dk-anchor';link.href='#thu';link.textContent='Thử trên hình ↓';group.append(link)}
  if(group.childElementCount)el.querySelector('h3').after(group)
  if(d&&u.i===d.at){const lab=card(d,true),before=el.querySelector(':scope > .test, :scope > .nextrow, :scope > .endunit, :scope > .quiz');if(before)before.before(lab);else el.append(lab)}
 }
 let route=()=>{if(location.hash==='#thu'){const el=byId('thu');requestAnimationFrame(()=>jump(el))}}
 if(d){route();window.addEventListener('hashchange',route)}
 const first=byId('trai')
 if(first&&d){const s=document.createElement('a');s.className='dk-side';s.href='#thu';s.textContent='Thử đổi dữ kiện';const el=first.querySelector('.side-title');if(el)el.after(s)}
}
if(byId('sach-thu'))standalone();else if(byId('noi'))inside()
})();
