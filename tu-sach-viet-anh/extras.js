'use strict'
const topicHref=cid=>'doc/'+cid
const subjectLink=(cid,t='')=>link(topicHref(cid),t||nameFor(cid)+' · '+C[cid].title)
const findLabel=(id,n)=>DATA.pages[id[0]][n][1].find(u=>L[u][0]===id&&L[u][1]==='muc')||id
const idNum=x=>String(x).padStart(2,'0')
const crossLinks=ids=>`<nav class="cross-links">${ids.map(id=>subjectLink(id,nameFor(id))).join('')}</nav>`
const goBack=(path,label)=>`<div class="trail">${link('tu-sach','Tủ sách')}<span>/</span>${link(path,label)}</div>`
const task=(title,desc)=>`<h3>${fmt(title)}</h3><p>${fmt(desc)}</p>`
const peek=(title,body)=>`<details class="reveal"><summary>${h(title)}</summary><div class="solution">${body}</div></details>`
const taskTable=g=>`<div class="scroll-table"><table><thead><tr>${g[0].map(c=>`<th>${fmt(c)}</th>`).join('')}</tr></thead><tbody>${g.slice(1).map(row=>`<tr>${row.map(c=>`<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
function extraRow(no,title,path,tag=''){
 return `<a class="catalog-row" href="#${h(path)}"><span>${h(no)}</span><div>${tag?`<small>${h(tag)}</small>`:''}<strong>${fmt(title)}</strong></div>${right}</a>`
}
function routeList(d,part){
 let s=hero('Luồng 00   /   Lộ trình','Chín chặng đọc cùng nhau','Mỗi chặng theo một câu hỏi. Đọc các chương theo thứ tự gợi ý, rồi kiểm lại bằng ví dụ đổi dữ kiện.')
 return s+d.stages.map(([title,lead,ids,check,lab],j)=>{
  let r=summaryOf(ids)
  return `<article class="plan-section"><div class="kicker">Chặng ${j+1} · ${r.done} / ${ids.length} chương và phụ lục</div>
   <h2>${h(title)}</h2><p>${fmt(lead)}</p>
   <ol class="plan-steps">${ids.map(cid=>`<li><a href="#doc/${cid}"><span>${h(nameFor(cid))}</span><strong>${h(C[cid].title)}</strong></a><small>${subinfo(cid)}</small></li>`).join('')}</ol>
   <p class="hint">${fmt(check)}</p><div class="inline-tools">${link('mo-phong/'+lab,'Thử trên hình')}${link('thu-suc/'+(j+1)+'/1','Luyện theo cặp')}</div>
   </article>`
 }).join('')
}
function crossCase(d,n){
 let a=d.cases[n-1]
 if(!a)return ['Đọc chéo',hero('Liên kết các cuốn','Đọc chéo năm sách','Thử giải thích một tình huống bằng nhiều cách tiếp cận. Mỗi câu chuyện kèm đoạn tiếng Anh và đường trở lại các chương cần thiết.')+d.cases.map((z,i)=>extraRow(idNum(i+1),z[0],'tinh-huong/'+(i+1),z[4].map(v=>v[0].toUpperCase()).join('  ·  '))).join('')]
 let [title,lab,story,ask,refs,why,en,limit]=a
 let s=goBack('tinh-huong','Tình huống')+hero('Đọc chéo   /   '+idNum(n),title,'')
 s+=`<article class="case-reading"><p>${fmt(story)}</p><p class="prompt">${fmt(ask)}</p><h2>Đọc lại với từng góc nhìn</h2>${refs.map(([cid,ex])=>`<h4>${subjectLink(cid,nameFor(cid))}</h4><p>${fmt(ex)}</p>`).join('')}
 ${peek('Kiểm tra lập luận',why.map(t=>`<p>${fmt(t)}</p>`).join('')+`<p lang="en" class="english">${fmt(en)}</p><p>${fmt(limit)}</p>`)}</article>`
 s+=`<div class="cross-links">${link('mo-phong/'+lab,'Đổi dữ kiện trên hình')}${link('tinh-huong/'+(1+n%d.cases.length),'Tình huống tiếp theo')}</div>`
 return [title,s]
}
function practicePair(d,n,side){
 let u=d.pairs[n-1],v=u?.items[side-1]
 if(!v)return ['Thử sức hai lần',hero('Luyện tập','Thử sức hai lần','Làm lượt thứ nhất. Khi đã đọc lại phần còn vướng, dùng lượt hai với dữ kiện mới để xem bạn có thể chuyển cách giải sang tình huống khác hay không.')+d.pairs.map((p,i)=>`<article class="pair-row"><div class="kicker">Chặng ${i+1}</div><h3>${fmt(p.goal)}</h3>${p.items.map((t,j)=>extraRow(j?'B':'A',t.title,'thu-suc/'+(i+1)+'/'+(j+1))).join('')}</article>`).join('')]
 let s=goBack('thu-suc','Thử sức hai lần')+hero('Chặng '+n+'   ·   Lượt '+side,v.title,'')
 s+=`<div class="paired"><p>${fmt(v.setting)}</p>${taskTable(v.table)}<p class="prompt">${fmt(v.ask)}</p><p>${fmt(v.justify)}</p><h3>Kiểm tra nhận định sau</h3><p class="english" lang="en">${fmt(v.claim)}</p>
 ${peek('Lời giải và giới hạn',`<p><b>Kết quả   ·   ${fmt(v.key)}</b></p><p>${fmt(v.solution)}</p><p>${fmt(v.limit)}</p><p class="english" lang="en">${fmt(v.target)}</p><ul>${v.checks.map(t=>'<li>'+fmt(t)+'</li>').join('')}</ul>`)}
 <h3>Chương liên quan</h3>${crossLinks(u.refs)}</div>`
 if(side===2){let [title,explain,idiom]=d.bridges[n-1];s+=peek('So hai lượt · '+title,`<p>${fmt(explain)}</p><p>${fmt(idiom)}</p>`)}
 s+=link('thu-suc/'+n+'/'+(3-side),side===1?'Mở lượt hai':'Xem lại lượt đầu','emlink')
 return [v.title,s]
}
function testSheet(d,form){
 const codes=Object.keys(d.forms),entry=d.forms[form]
 if(!entry){
  let s=hero('Tự kiểm','Đề theo chương và liên chương','Luyện một chương bằng mã số. Khi đã đọc hết một cuốn, dùng một trong bốn đề A–D. Mỗi đề liên chương chọn một câu từ từng chương và phụ lục.')
  for(let k of K){
   s+=`<section class="pair-row"><h2>${h(B[k].short)}</h2><div class="exam-codes">${codes.filter(x=>d.forms[x][0]===k).map(x=>link('de-thi/'+x,'Đề '+x)).join('')}</div>
   <details><summary>${B[k].chapters.length} đề theo chương và phụ lục</summary>${codes.filter(x=>d.forms[x][0].length===3&&d.forms[x][0][0]===k).map(x=>extraRow(x,d.forms[x][1],'de-thi/'+x)).join('')}</details></section>`
  }
  return ['Đề tự kiểm',s]
 }
 let [scope,name,ids]=entry
 let s=goBack('de-thi','Đề tự kiểm')+hero('Đề '+form+'   ·   '+ids.length+' câu',name,'Các câu có cùng thứ tự phương án trên web và trong sổ đề. Lần chọn mới nhất được lưu vào tiến độ.')
 s+=ids.map((id,j)=>{
  let q=d.tests[id];checks[id]=q.right
  let section=q.cid+'-giaithich-'+(q.back+1)
  let why=`<p class="keyline">Đáp án ${String.fromCharCode(65+q.right)}</p><p>${fmt(q.why)}</p>${q.probe?`<p>${fmt(q.probe)}</p>`:''}${labelLink(section,'Đọc lại · '+titleFor(section))}`
  return `<section id="de-${id}" class="test-card" data-qid="${id}"><div class="kicker">Câu ${j+1}  ·  ${h(nameFor(q.cid))}</div>
   <p class="prompt">${fmt(q.ask)}</p>
   <ol class="choices">${q.choices.map((v,i)=>`<li><label><input type="radio" name="${id}" value="${i}"><span><b>${String.fromCharCode(65+i)}.</b> ${fmt(v)}</span></label></li>`).join('')}</ol>
   <details class="reveal test-solution"><summary>Xem lời giải</summary><div class="solution">${why}</div></details></section>`
 }).join('')
 return ['Đề '+form,s+`<nav class="cross-links">${link('de-thi','Chọn đề khác')}${link('tien-do','Xem tiến độ')}</nav>`]
}
function dict(){
 let intro=hero('Tra trong năm sách','Từ vựng Việt – Anh','Tìm cách dùng từ trong từng chương. Có thể gõ không dấu hoặc tìm một cụm nằm trong lời giải nghĩa.')
 let s=`<input class="filter-field" type="search" id="tu-khoa" aria-label="Lọc từ vựng" placeholder="Nhập từ hoặc cụm cần tìm"><p class="small-note" id="tu-dem"></p><dl class="terms" id="tu"></dl>`
 return ['Từ vựng',intro+s,()=>{
  let xs=[...DATA.lex].sort((a,b)=>a[1].localeCompare(b[1],'en'))
  function draw(){
   let query=norm(byId('tu-khoa').value)
   let pair=xs.filter(z=>norm(z.slice(1).join(' ')).includes(query))
   if(query)pair.sort((a,b)=>Number([b[1],b[2]].some(t=>norm(t).startsWith(query)))-Number([a[1],a[2]].some(t=>norm(t).startsWith(query))))
   byId('tu-dem').textContent=fmtN(pair.length)+' mục từ'
   byId('tu').innerHTML=pair.map(([id,en,vi,desc,ex])=>`<div><dt><span lang="en">${h(en)}</span> · ${fmt(vi)}</dt><dd>${fmt(desc)}</dd>${ex?`<dd class="hint">${fmt(ex)}</dd>`:''}<dd>${labelLink(id,'Trong '+nameFor(L[id][0]),'small-note')}</dd></div>`).join('')
  }
  byId('tu-khoa').oninput=draw;draw()
 }]
}
function galleryTour(d,key){
 let list=Object.values(d.tours||{}),u=d.tours?.[key]
 if(!u)return ['Đọc tranh',hero('Hình ảnh   /   Bản học riêng','Đọc tranh theo chủ đề','Bắt đầu từ một chi tiết trong hình rồi đối chiếu với bối cảnh. Chọn tên tranh để mở ở đúng vị trí của bài đọc.')+list.map((v,j)=>extraRow(idNum(j+1),v.title,'tham-anh/'+v.key,nameFor(v.id))).join('')]
 let s=goBack('tham-anh','Đọc tranh')+hero('Đọc cùng hình   ·   '+nameFor(u.id),u.title,u.intro)
 s+=`<div class="cross-links">${u.frames.map(([uid,title])=>{let f='f-'+uid.replaceAll('.','-').toLowerCase();return has(L,f)?labelLink(f,title):''}).join('')}</div>`
 s+=u.stops.map(step=>`<section class="tour-item"><p class="kicker">Trang gốc ${step.n}</p><h3>${fmt(step.title)}</h3><p class="english" lang="en">${h(step.clue)}</p><p>${fmt(step.text)}</p></section>`).join('')
 s+=`<p class="prompt">${fmt(u.ask)}</p>`+peek('Đối chiếu',`<p>${fmt(u.answer)}</p>`)
 return [u.title,s]
}

function modelEvents(){
 let el=byId('ribbon'),ctx=el?.getContext('2d')
 if(!ctx){el?.replaceWith('Trình duyệt này chưa hỗ trợ mô hình xoay. Xem số liệu ở bảng dưới.');return}
 let az=155,alt=-25,style=0,drag=null,frame=0
 function draw(low=false){
  let w=low?520:1120,h0=Math.round(w/1.91)
  el.width=w;el.height=h0
  let {rgb}=modelView(az,alt,w,h0,style)
  const picture=ctx.createImageData(w,h0);picture.data.set(rgb);ctx.putImageData(picture,0,0)
 }
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY,az,alt];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{
  if(!drag)return
  az=drag[2]+(e.clientX-drag[0])*.77
  alt=Math.max(-87,Math.min(87,drag[3]+(e.clientY-drag[1])*.63))
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(true))
 }
 el.onpointercancel=el.onpointerup=()=>{if(drag){drag=null;cancelAnimationFrame(frame);draw()}}
 el.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return
  e.preventDefault()
  if(e.key==='Home'){az=155;alt=-25}
  else{az+=e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0;alt+=e.key==='ArrowUp'?-10:e.key==='ArrowDown'?10:0}
  draw()
 }
 on.molecule=v=>{
  style=Number(v)
  $$('[data-act="molecule"]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.val===v)))
  draw()
 }
 disposes.push(()=>{cancelAnimationFrame(frame);delete on.molecule})
 draw()
}
function simulation(d,key){
 let keys=Object.keys(d.labPaper)
 if(!has(LABS,key))return ['Hình tương tác',hero('Tự khám phá','25 hình tương tác','Thử dự đoán một kết quả, thay một điều kiện rồi so điều quan sát được với lý do của mình.')+keys.map((t,j)=>extraRow(idNum(j+1),LABS[t].title,'mo-phong/'+t,nameFor(LABS[t].id)+'   ·   '+LABS[t].kind)).join('')]
 let l=LABS[key],u=d.labPaper[key],isModel=key==='protein'
 let s=goBack('mo-phong','Hình tương tác')+hero('Hình '+idNum(u.number)+'   ·   '+l.kind,l.title,'')
 let model=`<figure class="molecule"><canvas id="ribbon" tabindex="0" aria-label="Mô hình myoglobin, dùng phím mũi tên để xoay"></canvas><figcaption>Kéo chuột để xoay · Phím Home để trở lại góc ban đầu · Tọa độ từ RCSB PDB 3RGK, chuỗi A</figcaption></figure>`
 s+=`<article class="simulator"><p>${fmt(l.aim)}</p>${isModel?model:''}<div class="lab-controls">${l.controls}</div>
 <div class="lab-display" id="lab-answer" aria-live="polite"></div>
 <h2>Đọc cùng hình</h2>${l.guide.map(t=>`<p>${fmt(t)}</p>`).join('')}
 <p class="prompt">${fmt(l.ask)}</p>${peek('Một cách giải thích',`<p>${fmt(l.answer)}</p>`)}
 <h3>Luyện diễn đạt</h3><p class="english">${fmt(u.english)}</p>${peek('Đối chiếu với câu mẫu',`<p class="english">${fmt(u.model)}</p><p>${fmt(u.reason)}</p>`)}
 <div class="cross-links">${labelLink(findLabel(l.id,l.ref),nameFor(l.id)+' · Trang gốc '+l.ref)}${link('mo-phong/'+keys[(keys.indexOf(key)+1)%keys.length],'Xem hình tiếp theo')}</div></article>`
 return [l.title,s,()=>{
  let box=$('.lab-controls',main)
  function draw(){
   let d={}
   for(let el of $$('[data-lab]',box)){
    let k=el.dataset.lab;d[k]=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value
    let o=$('[data-out="'+k+'"]',box);if(o)o.value=decimal(+el.value,5)
   }
   byId('lab-answer').innerHTML=l.draw(d)
  }
  box.oninput=box.onchange=draw;draw()
  if(isModel)modelEvents()
 }]
}
async function getExtra(path){
 let [mode,a,b]=path
 if(mode==='tu-dien'){await allLookups();return dict()}
 if(mode==='thu-vien'&&PRIVATE)return downloads(a)
 let d=await loadPart('dien')
 if(mode==='lo-trinh')return ['Lộ trình',routeList(d,a)]
 if(mode==='tinh-huong')return crossCase(d,+a)
 if(mode==='thu-suc')return practicePair(d,+a,+b)
 if(mode==='de-thi'){
  if(has(d.forms,a))await lookupData(d.forms[a][0][0])
  return testSheet(d,has(d.forms,a)?a:'')
 }
 if(mode==='tham-anh'&&PRIVATE){
  if(has(d.tours,a))await lookupData(d.tours[a].id[0])
  return galleryTour(d,has(d.tours,a)?a:'')
 }
 if(mode==='mo-phong'){
  await loadPart('sims')
  if(has(LABS,a))await lookupData(LABS[a].id[0])
  return simulation(d,a)
 }
 return ['Tủ sách',home()]
}
