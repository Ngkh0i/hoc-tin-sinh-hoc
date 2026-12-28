'use strict'
/** Sổ học Việt – Anh. All navigation works in a folder and beneath any repository base. */
const PARTS = window.BOOK_PARTS, DATA = PARTS.index
const C=DATA.chapters, B=DATA.books, L=Object.create(null), ALL=DATA.ids, K=Object.keys(B)
for(let c of Object.values(C)){c.keys=[];c.heads=[]}
for(let [cid,kind,view,...ids] of DATA.paths){
 for(let id of ids)L[id]=[cid,kind,'',0,0,'',view,'']
 if(C[cid]){
  C[cid].keys.push(...ids)
  if(kind==='muc')C[cid].heads.push(...ids)
 }
}
delete DATA.paths
DATA.pages=Object.create(null)
DATA.lex=[]
const lexMap=new Map()
const hasLookup=k=>Object.hasOwn(DATA.pages,k)
async function lookupData(k){
 if(hasLookup(k))return
 const d=await loadPart('tra-'+k)
 if(hasLookup(k))return
 Object.assign(L,d.labels)
 DATA.pages[k]=d.pages
 for(let [cid,groups] of Object.entries(d.groups))C[cid].groups=groups
 for(let v of d.lex){lexMap.set(v[0],v);DATA.lex.push(v)}
}
const allLookups=()=>Promise.all(K.map(lookupData))
const PRIVATE=DATA.own, storageKey=PRIVATE?'sohoc.tinsinh.v3':'sohoc.tinsinh.open.v3'
const byId=id=>document.getElementById(id)
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>Array.from(e.querySelectorAll(s))
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fmt=x=>h(x).replace(/\x60([^\x60\n]+)\x60/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s,.)!?]|$)/g,'$1<em>$2</em>')
const fmtN=n=>Number(n).toLocaleString('vi-VN')
const norm=x=>String(x??'').normalize('NFD').replace(/\p{Mark}/gu,'').toLowerCase().replace(/đ/g,'d').replace(/\s+/g,' ').trim()
const nice=x=>String(x??'').replace(/[`*]/g,'').replace(/\s+/g,' ').trim()
const has=(obj,k)=>Object.hasOwn(obj,k)
const emptyObj=()=>Object.create(null)
const span=(a,b)=>a==b||!b?String(a):a+'–'+b
const pct=(n,m)=>m?Math.max(0,Math.min(100,Math.round(100*n/m))):0
const choose=(items,val)=>Object.entries(items).map(([k,t])=>`<option value="${h(k)}" ${k===String(val)?'selected':''}>${h(t)}</option>`).join('')
const link=(path,label,cl='',attr='')=>`<a href="#${h(path)}" class="${cl}" ${attr}>${h(label)}</a>`
const action=(key,label,val='',cl='',attr='')=>`<button type="button" class="${cl}" data-act="${key}" data-val="${h(val)}" ${attr}>${h(label)}</button>`
const iconPath=(content,w=20)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`
const left=iconPath('<path d="M20 12H4m7 7-7-7 7-7"/>',17), right=iconPath('<path d="M4 12h16m-7-7 7 7-7 7"/>',18)
const iconDown=iconPath('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',18)
const chevron=iconPath('<path d="m6 9 6 6 6-6"/>',16)
const VIEWS={doc:'Bài đọc',sau:'Giải thích theo chủ đề',anh:'Đọc tiếng Anh',thu:'Tự kiểm'}
const viewKey=(v,c)=>v==='doc'?c:(v==='anh'?c+'-english':c+'-'+v)
const KINDS={chuong:'Chương',muc:'Bài đọc',hinh:'Hình',ngoai:'Đọc kèm',mo:'Mở sách',tu:'Từ vựng',vi:'Bản Việt',doi:'Đối chiếu',neo:'Tìm đoạn gốc',sau:'Giải thích',giai:'Giải thích',hop:'Đọc bảng và hộp',anh:'Tiếng Anh',phan:'Đọc thêm',bai:'Tự kiểm',cau:'Câu hỏi','vi-du':'Ví dụ',colab:'Thực hành Python',bando:'Tìm đoạn'}
const nameFor=i=>B[i[0]].short+' · '+C[i].label
const labelPath=i=>{let z=L[i];return z[6]+'/'+z[0]+'/'+i}
const labelLink=(i,t,cl='')=>link(labelPath(i),t||nice(L[i][2]),cl)
const titleFor=i=>L[i]?.[2]||''
const main=byId('van-ban'),rail=byId('noi-dung'),search=byId('tra'),searchBox=byId('hop-tra')
const loading=new Map()
const on=Object.create(null)
let here={mode:'tu-sach',cid:'',k:'',id:''},disposes=[],serial=0,active='',toastTimer=0,topSeen=0,navPulse=0
let pageArt=emptyObj(),checks=emptyObj(),ready=false,storing=true
function notice(msg,ms=3600){
 const el=byId('bao');el.textContent=msg;el.hidden=false;clearTimeout(toastTimer)
 if(ms)toastTimer=setTimeout(()=>{el.hidden=true},ms)
}
function loadPart(key){
 if(has(PARTS,key))return Promise.resolve(PARTS[key])
 if(loading.has(key))return loading.get(key)
 if(!/^(?:[pmbav]\d{0,2}|(?:tim|tra)-[pmbav]|dien|sims|delivery)$/.test(key))return Promise.reject(Error('Phần đọc không hợp lệ.'))
 let job=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=(key==='sims'||key==='delivery'?'':'read/')+key+'.js?v='+encodeURIComponent(DATA.version)
  script.onload=()=>{if(key==='sims'||has(PARTS,key))resolve(PARTS[key]);else{loading.delete(key);script.remove();reject(Error('Dữ liệu chưa tải đủ. Bạn có thể mở lại mục này.'))}}
  script.onerror=()=>{loading.delete(key);script.remove();reject(Error(location.protocol==='file:'?'Hãy giải nén cả thư mục trước khi mở bài.':'Kiểm tra kết nối mạng rồi thử lại. Tiến độ đã lưu vẫn được giữ.'))}
  document.head.append(script)
 })
 loading.set(key,job)
 return job
}
const day=86400000,now=()=>Date.now()
const sourceScored=new Set(DATA.scoredSource||[])
const coreTest=id=>/-(?:q|ex)\d+$/.test(id)&&has(L,id)&&L[id][1]==='cau'
const scoreable=id=>coreTest(id)||(PRIVATE?sourceScored.has(id):/^p(?:0[2-9]|1\d|2[01])_x[1-9]\d?$/.test(id))
const deeperIds=new Set(Object.values(DATA.updates||{}).flat())
const defaultState=()=>({version:3,last:{},spots:{},pending:{},seen:{},tried:{},legacy:{},stages:{},changed:0})
function validateState(v){
 if(!v||![1,3].includes(v.version))throw Error('Tệp tiến độ không thuộc bộ sách này.')
 const out=defaultState(),isOld=v.version===1
 if(isOld&&(!v.read||!v.stats))throw Error('Bản tiến độ cũ không đủ dữ liệu.')
 if(!isOld&&(!v.last||!v.seen||!v.tried))throw Error('Thiếu mục đang đọc hoặc kết quả tự kiểm.')
 if(isOld){
  for(let cid of ALL){
   let count=0
   for(let i=0;i<C[cid].legacy;i++)if(v.read[cid+'.'+i])count++
   if(count)out.legacy[cid]=count
  }
 }
 for(let [id,t]of Object.entries(v.seen||{}))if(has(L,id)&&L[id][1]==='muc'&&Number.isFinite(t)&&t>0)out.seen[id]=t
 for(let [cid,count]of Object.entries(v.legacy||{}))if(has(C,cid)&&Number.isInteger(count)&&count>0)out.legacy[cid]=Math.min(count,C[cid].legacy)
 const guess=(n,cap=99999)=>Math.min(cap,Math.max(0,Math.floor(+n||0)))
 for(let [key,val]of Object.entries((isOld?v.stats:v.tried)||{})){
  if(!val||typeof val!=='object')continue
  let id=key
  if(isOld){
   let m=/^([pmbav]\d{2})\.(x?)(\d{1,3})$/.exec(key)
   if(!m)continue
   id=m[1]+(m[2]?'-ex':'-q')+(Number(m[3])+1)
  }
  // Retain only numerical results for the additional private questions during a round trip.
  if(!scoreable(id)||!guess(val.n))continue
  out.tried[id]={n:guess(val.n),ok:guess(val.ok,guess(val.n)),last:!!val.last,first:!!val.first,when:guess(val.when||val.at,1e14),pick:!isOld&&Number.isInteger(val.pick)&&val.pick>=0&&val.pick<8?val.pick:null}
 }
 for(let [id,r]of Object.entries(v.pending||{})){
  if(!has(L,id)||L[id][1]!=='muc'||out.seen[id]||!r||typeof r!=='object'||!guess(r.t,18))continue
  out.pending[id]={t:guess(r.t,18),top:r.top===true,end:r.end===true}
 }
 function position(cid,z,docOnly=false){
  const valid=id=>has(L,id)&&L[id][0]===cid&&(!docOnly||L[id][6]==='doc')
  const fallback=valid(z.fallback)?z.fallback:cid
  let id=isOld&&Number.isInteger(z.i)&&valid(cid+'-giaithich-'+(z.i+1))?cid+'-giaithich-'+(z.i+1):valid(z.id)?z.id:fallback
  const pos={cid,id,fallback,title:typeof z.title==='string'&&id===z.id?z.title.slice(0,260):'',fraction:id===z.id?Math.min(1,Math.max(0,Number(z.fraction)||0)):0,at:guess(z.at,1e14)}
  if(!isOld&&id===z.id&&L[id]?.[1]==='muc'&&Number.isSafeInteger(z.block)&&z.block>=0&&z.block<10000&&Number.isFinite(z.within)&&z.within>=0&&z.within<=1){
   pos.block=z.block;pos.within=z.within
  }
  return pos
 }
 for(let [cid,z] of Object.entries(v.spots||{})){
  if(has(C,cid)&&z&&typeof z==='object')out.spots[cid]=position(cid,z,true)
 }
 for(let [k,z] of Object.entries(v.last||{})){
  if(![...K,'all'].includes(k)||!z||typeof z!=='object')continue
  let cid=isOld?z.id:z.cid
  if(!has(C,cid)||!(k==='all'||k===cid[0]))continue
  let pos=out.last[k]=position(cid,z)
  if(L[pos.id][6]==='doc'&&(!out.spots[cid]||out.spots[cid].at<pos.at))out.spots[cid]=pos
 }
 for(let [id,t]of Object.entries(v.stages||{}))if((/^(?:case|pair|demo|plan|tour)-[a-z0-9-]{1,32}$/.test(id)||id.startsWith('deep-')&&deeperIds.has(id.slice(5)))&&Number.isFinite(t)&&t>0)out.stages[id]=t
 out.changed=guess(v.changed,1e14)
 return out
}
let lastStorageText=null
function readState(){
 try{
  let data=localStorage.getItem(storageKey)
  if(data){
   const loaded=validateState(JSON.parse(data))
   lastStorageText=data
   return loaded
  }
  if(PRIVATE){
   data=localStorage.getItem('sohoc.tinsinh.v1')
   if(data)return validateState(JSON.parse(data))
  }
 }catch{storing=false}
 return defaultState()
}
let state=readState(),saveTimer
// A reader may come back from Colab in a second tab before the storage event arrives.
function mergeStored(text){
 if(!text||text===lastStorageText)return false
 mergeState(JSON.parse(text))
 lastStorageText=text
 return true
}
function persist(recover=false){
 clearTimeout(saveTimer)
 if(!storing)return
 try{
  const latest=localStorage.getItem(storageKey)
  try{mergeStored(latest)}catch(err){if(!recover)throw err}
  state.changed=now()
  const text=JSON.stringify(state)
  localStorage.setItem(storageKey,text)
  lastStorageText=text
 }catch{storing=false;notice('Trình duyệt chưa cho lưu tiến độ. Có thể xuất tệp trong phần Tiến độ.',7500)}
}
function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,900)}
function mergeState(p){
 let val=validateState(p)
 for(let k of ['seen','legacy','stages'])for(let [id,t] of Object.entries(val[k]))state[k][id]=Math.max(t,state[k][id]||0)
 for(let kind of ['last','spots'])for(let [k,z] of Object.entries(val[kind]))if(!state[kind][k]||state[kind][k].at<z.at)state[kind][k]=z
 for(let [id,p] of Object.entries(val.pending)){
  let a=state.pending[id]
  state.pending[id]=a?{t:Math.max(a.t,p.t),top:a.top||p.top,end:a.end||p.end}:p
 }
 for(let id of Object.keys(state.pending))if(state.seen[id])delete state.pending[id]
 for(let [k,z]of Object.entries(val.tried))if(!state.tried[k]||z.when>state.tried[k].when||(z.when===state.tried[k].when&&z.n>state.tried[k].n))state.tried[k]=z
}
function refreshOtherTab(){
 if(!ready)return
 refreshDeep()
 updateMeter()
 if(here.mode==='thu')reviewResult()
 if(here.mode!=='tien-do')return
 // Only the personal summary changes. Keep expanded books, keyboard focus and scroll.
 const old=$$('details.book-progress',main).map(el=>el.open)
 const controls='a,button,summary,input'
 const focus=$$(controls,main).indexOf(document.activeElement)
 const pos=scrollY
 const ref=document.activeElement?.closest?.('details.book-progress')
 const anchor=ref?$$('details.book-progress',main).indexOf(ref):-1
 const offset=anchor>=0?ref.getBoundingClientRect().top:0
 const activeLink=document.activeElement?.getAttribute('href')
 const activeAct=document.activeElement?.dataset?.act
 const tag=document.activeElement?.tagName
 main.innerHTML=progressScreen()
 const items=$$('details.book-progress',main)
 items.forEach((el,i)=>el.open=!!old[i])
 const y=anchor>=0&&items[anchor]?scrollY+items[anchor].getBoundingClientRect().top-offset:pos
 window.scrollTo({top:y,behavior:'instant'})
 if(focus>=0){
  const target=tag==='SUMMARY'&&anchor>=0?$('summary',items[anchor]):
   $$(controls,main).find(el=>(activeLink&&el.getAttribute('href')===activeLink)||(activeAct&&el.dataset.act===activeAct))
  target?.focus({preventScroll:true})
 }
}
window.addEventListener('storage',e=>{
 if(e.key!==storageKey||!e.newValue)return
 try{if(mergeStored(e.newValue))refreshOtherTab()}catch{}
})
const finished=c=>C[c].heads.reduce((n,id)=>n+Number(!!state.seen[id]),0)
const subinfo=c=>finished(c)+' / '+C[c].heads.length+' mục'
const fractionText=c=>pct(finished(c),C[c].heads.length)+'%'
const progress=(n,total,label)=>`<progress max="${total||1}" value="${n||0}" aria-label="${h(label)}"></progress>`
function compareScores(cid=''){
 if(!PRIVATE||cid&&cid[0]!=='p')return null
 let ids=Array.from(sourceScored).filter(id=>!cid||L[id][0]===cid)
 if(!ids.length)return null
 let done=ids.filter(id=>state.tried[id]),wrong=done.filter(id=>!state.tried[id].last)
 return {n:ids.length,done:done.length,right:done.length-wrong.length,first:done.filter(id=>state.tried[id].first).length,wrong}
}
function summaryOf(chs){
 let total=0,read=0,done=0,tests=0,attempt=0,right=0,first=0
 for(let c of chs){
  let d=finished(c);read+=d;total+=C[c].topics
  if(d===C[c].topics)done++
  tests+=C[c].quiz
  for(let u of C[c].keys){
   let a=state.tried[u]
   if(a&&/^.+-(?:q|ex)\d+$/.test(u)){attempt++;if(a.last)right++;if(a.first)first++}
  }
 }
 return {total,read,done,tests,attempt,right,first}
}
const incRead=(c,n)=>{if(n>0)return fmtN(n)+' / '+fmtN(C[c].topics);return ''}
function resume(k='all'){
 let a=state.last[k]
 return a?'tiep/'+k:'doc/'+(k==='all'?'p01':B[k].chapters[0])
}
const backToReading=cid=>state.spots[cid]?'tro-lai/'+cid:'doc/'+cid
function saveBlob(blob,name){
 let url=URL.createObjectURL(blob)
 let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),120000)
}
on.export=()=>{
 persist()
 saveBlob(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),'Tien-do-tin-sinh-'+new Date().toISOString().slice(0,10)+'.json')
}
on.import=()=>byId('tien-do-cu').click()
async function importFile(t){
 let file=t.files[0];t.value=''
 if(!file)return
 try{
  if(file.size>5e6)throw Error('Tệp quá lớn. Hãy dùng một tệp tiến độ JSON.')
  mergeState(JSON.parse(await file.text()))
  storing=true;persist(true);route()
  notice(storing?'Đã gộp tiến độ, giữ lại kết quả mới hơn.':'Đã gộp tiến độ cho phiên này. Hãy xuất tệp trước khi đóng thẻ.')
 }catch(e){notice('Chưa nhập được tiến độ. '+e.message)}
}
function notebook(k,label,chapter=''){
 let url=DATA.colab?.[k]
 if(url&&chapter)url+='#scrollTo='+chapter
 return url?`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)}</a>`:''
}
function colabPanel(cid){
 const k=cid[0],b=B[k],c=C[cid]
 return `<p class="colab-range">Sổ ${b.n} · ${h(b.short)} · Trang gốc ${span(c.start,c.readEnd)}</p>
 <nav class="colab-links" aria-label="Bài thực hành đã chọn">${notebook(k,'Mở bài '+cid.toUpperCase()+' trên Colab',cid)}
 ${link(backToReading(cid),'Về bài đọc')}${link('thu/'+cid,'Tự kiểm')}</nav>`
}
function colabShelf(requested){
 requested=String(requested||'').toLowerCase().replace(/^([pmbav])(\d)$/,(_,k,n)=>k+'0'+n)
 const last=state.last.all?.cid
 let cid=has(C,requested)?requested:has(C,last)?last:'p01'
 const select=K.map(k=>`<optgroup label="${h(B[k].vi)}">${B[k].chapters.map(n=>`<option value="${n}" ${n===cid?'selected':''}>${n.toUpperCase()} · ${h(C[n].title)}</option>`).join('')}</optgroup>`).join('')
 return `<div class="colab-shelf">${hero('Python   /   6 sổ thực hành','Thực hành trên Colab','Chọn bài theo mã chương. Mỗi bài có một câu hỏi, dữ liệu mẫu và phép kiểm để bạn tự đối chiếu.')}
 ${requested&&!has(C,requested)?'<p class="storage-warning">Mã trong liên kết chưa có trong tủ sách. Hãy chọn lại bài ở danh sách dưới.</p>':''}
 <section class="colab-picker"><label for="ma-thuc-hanh">Bài thực hành</label><select id="ma-thuc-hanh">${select}</select>
 <div id="bai-thuc-hanh" aria-live="polite">${colabPanel(cid)}</div></section>
 <p class="instructions">Mới bắt đầu? ${notebook('0','Mở sổ 00')} và thử thay một con số. Nhấn <kbd>Ctrl + Enter</kbd> để chạy ô đang chọn. Dùng <kbd>Shift + Enter</kbd> để chạy rồi sang ô tiếp theo.</p>
 <h2>Học theo từng cuốn</h2>
 <div class="notebook-list">${K.map(k=>`<div><b>${B[k].n}</b>${notebook(k,B[k].vi)}<span>${B[k].chapters[0].toUpperCase()}–${B[k].chapters.at(-1).toUpperCase()}</span></div>`).join('')}</div>
 <p class="instructions">${PRIVATE?'Các liên kết mở sổ riêng trên Drive. Hãy chọn đúng tài khoản Google của bạn.':'Các sổ mở từ GitHub. Để lưu thay đổi của riêng mình, trong Colab chọn Tệp → Lưu bản sao trong Drive.'} Nếu Colab mở đầu sổ, chọn mã chương trong mục lục. Dùng Python 3 và CPU thông thường.</p>
 <p class="instructions">Kết quả hiển thị sẵn là lần chạy mẫu. Cuối mỗi sổ 01–05 có ô kiểm tra các bài bạn vừa chạy. Tiến độ đọc và tự kiểm trên web được lưu riêng.</p></div>`
}
function jumpQuery(q){
 let s=norm(q)
 if(s==='doc sau'){
  let k=here.k||'p'
  return {title:'Đọc sâu theo chương',hits:[{path:'cap-nhat/'+k+(here.cid?'/'+here.cid:''),title:'Mở danh sách đọc sâu',meta:'Bản '+DATA.version+' · '+fmtN(deeperIds.size)+' mục',sub:'Có thể nhập Đọc sâu P 42, Đọc sâu P01 hoặc Đọc sâu và một từ khóa.'}]}
 }
 if(/^(?:(?:google )?colab|so 00|so colab|thuc hanh (?:python|colab))$/.test(s)){
  return {title:'Thực hành Python',hits:[{path:'colab',title:'Sáu sổ Google Colab',meta:'Sổ 00–05',sub:'Chọn bài theo chương hoặc bắt đầu ở sổ 00.'}]}
 }
 let goal=/^(?:(?:google )?colab|thuc hanh(?: python)?)\s+([pmbav])\s*(\d{1,2})$/.exec(s)||/^([pmbav])\s*(\d{1,2})\s+(?:(?:google )?colab|thuc hanh(?: python)?)$/.exec(s)
 if(goal){
  let cid=goal[1]+goal[2].padStart(2,'0')
  return has(C,cid)?{title:'Thực hành Python',hits:[{path:'colab/'+cid,title:C[cid].title,meta:cid.toUpperCase()+' · Chọn bài trên Colab',sub:nameFor(cid)}]}:{title:'Chưa có mã chương này',hits:[]}
 }
 let chap=/^(?:(pevsner|python|biopython|thuat toan ii|thuat toan i|[pmbav]|ii|i|0[1-5])\s+)?(?:chuong|chapter|ch\.?)\s*(\d{1,2})$/.exec(s)
 if(chap){
  let k=KEYBOOK[chap[1]?.replace('thuat toan ','')]||K[Number(chap[1])-1]||here.k
  let ids=(k?[k]:K).map(m=>m+chap[2].padStart(2,'0')).filter(c=>has(C,c))
  return {title:ids.length?'Chọn chương để đọc':'Không tìm thấy số chương này',hits:ids.map(cid=>({id:cid,path:'doc/'+cid,title:C[cid].title,meta:nameFor(cid),sub:'Trang gốc '+span(C[cid].start,C[cid].readEnd)}))}
 }
 return null
}
const extras=[
 ['lo-trinh','Lộ trình chung'],['colab','Thực hành Colab'],['mo-phong','25 hình tương tác'],['tinh-huong','Đọc chéo năm sách'],
 ['de-thi','Đề theo chương'],['thu-suc','Thử sức hai lần'],['tu-dien','Từ vựng Việt – Anh']
]
function moreNav(mode){
 return extras.map(([a,t])=>link(a,t,'side-link'+(mode===a?' current':''))).join('')
}
function pickBook(k){
 return `<label class="book-switch"><select aria-label="Chọn sách" id="doi-sach">${choose(Object.fromEntries(K.map(i=>[i,B[i].n+'    '+B[i].short])),k)}</select>${chevron}</label>`
}
function railItem(path,id,t,n='',extra=''){
 return `<a class="tree-link ${extra}" data-id="${h(id)}" href="#${h(path)}"><span>${fmt(t)}</span>${n?`<small>${h(n)}</small>`:''}</a>`
}
function currentBookRail(k,cid,mode){
 let z=B[k],book=`<p class="toc-caption">Mục lục</p>`
 if(cid){
  let c=C[cid]
  book=link('sach/'+k,'Tất cả chương','up-link')+`<p class="toc-current">${h(c.label)}</p><h2 class="toc-name">${h(c.title)}</h2>`
  book+=`<div class="toc-meter"><span id="small-left">${subinfo(cid)}</span><span id="small-percent">${fractionText(cid)}</span></div>${progress(finished(cid),c.topics,'Tiến độ đọc chương')}`
  if(mode==='doc'){
   book+=`<div class="toc-caption">Trong chương <span>Trang gốc</span></div>`
   for(let g of c.groups){
    let children=c.heads.filter(t=>t!==g.id&&L[t][7]===g.id)
    let row=railItem(labelPath(g.id),g.id,g.vi,span(g.start,g.end),'parent')
    if(!children.length){book+=row;continue}
    let show=children.map(i=>railItem(labelPath(i),i,L[i][2],span(L[i][3],L[i][4]),'kid')).join('')
    book+=`<div class="branch" data-parent="${g.id}"><div class="tree-top">${row}${action('expand', '',g.id,'disclosure',`aria-label="Hiện các tiểu mục của ${h(g.vi)}" aria-expanded="false"`)}</div><div class="child-list" hidden>${show}</div></div>`
   }
   book+=railItem(labelPath(cid+'-vi-du'),cid+'-vi-du','Ví dụ có lời giải','','case-end')
   if(L[cid+'-colab'])book+=railItem(labelPath(cid+'-colab'),cid+'-colab','Thực hành Python',cid.toUpperCase())
  }else{
   book+=railItem(backToReading(cid),cid,'Trở về bài đọc',span(c.start,c.readEnd),'return')
   book+=`<div class="toc-caption">${VIEWS[mode]||'Đọc cùng chương'}</div>`
   let marks=c.keys.filter(i=>L[i][6]===mode&&(
    mode==='sau'?['giai','bando'].includes(L[i][1])||i===cid+'-doichieu':
    mode==='anh'?['anh','phan'].includes(L[i][1]):L[i][1]==='bai'
   ))
   for(let id of marks){
    let [,,title,a,b]=L[id]
    book+=railItem(labelPath(id),id,title,mode==='sau'&&L[id][1]==='giai'?span(a,b):'')
   }
  }
  book+=`<div class="toc-caption">Học cùng chương</div>`
  for(let [path,title]of Object.entries(VIEWS)){
   if(path==='doc'||path===mode)continue
   book+=railItem(path+'/'+cid,viewKey(path,cid),title)
  }
  let j=ALL.indexOf(cid)
  if(j<ALL.length-1){
   let n=ALL[j+1]
   book+=`<a class="next-rail" href="#doc/${n}">${h(n[0]===k?'Sang '+C[n].label.toLowerCase():B[n[0]].short)}${right}</a>`
  }
 }else{
  book+=railItem('sach/'+k,k,'Giới thiệu và bài đầu tiên','','intro-link')
  let last=''
  for(let cid of z.chapters){
   let d=C[cid]
   if(d.part!==last){last=d.part;book+=`<p class="part-label">${h(d.part)}</p>`}
   book+=`<a class="chapter-link" href="#doc/${cid}"><small>${h(d.label)}  ·  ${span(d.start,d.readEnd)}</small>${h(d.title)}</a>`
  }
  book+=`<p class="toc-caption">Đọc kèm và tra cứu</p>`
  for(let [id,a,b,t]of z.folio)book+=railItem(labelPath(id),id,t,span(a,b))
 }
 return book
}
function renderRail(mode,k,cid){
 let top=byId('rail-head'),end=byId('rail-bottom')
 if(mode==='cap-nhat'){
  top.innerHTML=`<div class="rail-title">Đọc sâu <span>Bản ${h(DATA.version)}</span></div>`
  rail.innerHTML=`<div class="library-nav deep-nav">${K.map(t=>`<a href="#cap-nhat/${t}" class="book-nav" ${k===t?'aria-current="page"':''}><b>${B[t].n}</b><span>${h(B[t].vi)}<small>${DATA.updates[t].length} mục</small></span></a>`).join('')}</div>${link('tu-sach','Về tủ sách','side-link')}`
  end.innerHTML=link('tien-do','Tiến độ và sao lưu','up-link')
 }else if(k&&has(B,k)&&(cid||mode==='sach')){
  top.innerHTML=pickBook(k)
  rail.innerHTML=currentBookRail(k,cid,mode)
  for(let btn of $$('.disclosure',rail))btn.innerHTML=chevron
  syncReadMarks()
  end.innerHTML=PRIVATE?link('thu-vien/'+k,'Thư viện PDF','up-link'):link('tu-sach','Về tủ sách','up-link')
 }else{
  top.innerHTML=`<div class="rail-title">Tủ sách <span>Việt – Anh</span></div>`
  rail.innerHTML=`<div class="library-nav">${K.map(k=>`<a href="#sach/${k}" class="book-nav"><b>${B[k].n}</b><span>${h(B[k].vi)}</span></a>`).join('')}</div><p class="toc-caption">Học và ôn tập</p>${moreNav(mode)}${PRIVATE?link('thu-vien','Thư viện PDF','side-link')+link('tham-anh','Đọc tranh theo chủ đề','side-link'):''}`
  end.innerHTML=link('tien-do','Tiến độ và sao lưu','up-link')
 }
 rail.scrollTop=0
}
function highlight(id){
 if(!id||!has(L,id))return
 let focus=id
 for(let climb=0;climb<4;climb++){
  if($('[data-id="'+CSS.escape(focus)+'"]',rail))break
  if(!L[focus]?.[7]||L[focus][7]===focus)break
  focus=L[focus][7]
 }
 let item=$('[data-id="'+CSS.escape(focus)+'"]',rail)
 if(!item&&here.mode==='sach')item=$('[data-id="'+here.k+'"]',rail)
 if(!item)return
 let old=$('[aria-current]',rail)
 if(old===item)return
 old?.removeAttribute('aria-current')
 let branch=item.closest('.branch')
 if(branch&&item.classList.contains('kid'))openBranch(branch,true)
 item.setAttribute('aria-current','location')
 let rect=rail.getBoundingClientRect(),r=item.getBoundingClientRect()
 if(r.bottom>rect.bottom-20||r.top<rect.top+10)rail.scrollTop+=r.top-rect.top-Math.min(135,rect.height*.26)
}
function openBranch(box,b){
 if(!box)return
 $('.child-list',box).hidden=!b
 $('.disclosure',box).setAttribute('aria-expanded',String(b))
}
on.expand=(g,t)=>{
 let b=t.closest('.branch'),z=$('.child-list',b)
 openBranch(b,z.hidden)
}
function syncReadMarks(){
 if(here.mode!=='doc')return
 for(let a of $$('a.tree-link[data-id]',rail)){
  if(state.seen[a.dataset.id]&&!a.classList.contains('has-read')){
   a.classList.add('has-read')
   a.title='Đã đọc mục này'
   a.setAttribute('aria-label',a.innerText+' · Đã đọc')
  }
 }
}
function updateMeter(){
 if(!here.cid)return
 const c=here.cid
 if(!byId('small-left'))return
 byId('small-left').textContent=subinfo(c)
 byId('small-percent').textContent=fractionText(c)
 $('progress',rail).value=finished(c)
 syncReadMarks()
}
function hero(over,title,lead){
 return `<header class="hero"><div class="kicker">${h(over)}</div><h1>${h(title)}</h1>${lead?`<p class="lead">${fmt(lead)}</p>`:''}</header>`
}
function continueTile(k='all'){
 let last=state.last[k]
 if(!last||!C[last.cid])return ''
 let t=L[last.id]
 return `<a class="continue" href="#tiep/${k}"><div><span class="kicker">Đọc tiếp    ·    ${h(nameFor(last.cid))}</span><strong>${h(nice(t[2]||last.title||C[last.cid].title))}</strong></div>${right}</a>`
}
const openedDeep=id=>Boolean(state.stages['deep-'+id])
const countDeep=list=>list.filter(openedDeep).length
function deepNote(k=''){
 const ids=k?DATA.updates[k]:[...deeperIds]
 const count=countDeep(ids)
 const label=fmtN(ids.length)+' mục đọc sâu'+(k?' trong quyển này':' theo chương')
 return `<p class="instructions deep-note">Bản ${h(DATA.version)} · ${link('cap-nhat'+(k?'/'+k:''),label)}<span data-deep-n="${k}">${count?' · Đã mở '+fmtN(count):''}</span></p>`
}
function refreshDeep(){
 for(let el of $$('[data-deep-n]',main)){
  const list=el.dataset.deepN?DATA.updates[el.dataset.deepN]:[...deeperIds],n=countDeep(list)
  el.textContent=n?' · Đã mở '+fmtN(n):''
 }
 if(here.mode!=='cap-nhat')return
 const ids=DATA.updates[here.k]
 for(let el of $$('[data-first-seen]',main))el.hidden=!openedDeep(el.dataset.firstSeen)
 for(let el of $$('[data-group-count]',main)){
  const p=el.dataset.groupCount,group=p?ids.filter(i=>L[i][0]===p):ids
  el.textContent=countDeep(group)+' / '+group.length
 }
}
function deepIndex(k,cid){
 const b=B[k],ids=DATA.updates[k],changes=PARTS['tra-'+k].deeper
 const chapter=b.chapters.includes(cid)?cid:b.chapters[0]
 const text=`<header class="hero">
   <div class="kicker">Đọc sâu   /   Bản ${h(DATA.version)}   ·   Quyển ${b.n}</div>
   <h1>${h(b.vi)}</h1>
   <p class="lead">Chọn một mục để đến ngay đoạn bổ sung trong chương. Bấm Quay lại trên trình duyệt để trở về danh sách này.</p>
   <p class="instructions">Tra nhanh bằng <b>Đọc sâu ${k.toUpperCase()} ${changes[ids[0]][0]}</b> hoặc <b>Đọc sâu ${chapter.toUpperCase()}</b>. Trang gốc tính từ bìa PDF tiếng Anh.${PRIVATE?' Trang Việt chỉ nơi bắt đầu đoạn mới trong bản PDF 3.2.':''}</p>
  </header>
  <div class="deep-line">${link('sach/'+k,'Mở mục lục sách')}<span>Đã mở <strong data-group-count="">${countDeep(ids)} / ${ids.length}</strong> đoạn</span></div>`
 return text+b.chapters.map(c=>{
  const chapterIds=ids.filter(i=>L[i][0]===c),z=C[c]
  return `<details class="deep-chapter" data-chapter="${c}" ${chapter===c?'open':''}>
   <summary><span><small>${h(z.label)}   ·   Trang gốc ${span(z.start,z.readEnd)}</small><strong>${h(z.title)}</strong></span><b data-group-count="${c}">${countDeep(chapterIds)} / ${chapterIds.length}</b>${chevron}</summary>
   <ol>${chapterIds.map(id=>{
     const [page,gap,vi]=changes[id],v=L[id],range=span(v[3],v[4])
     const pages=`Trang gốc ${range}${v[3]!==v[4]?' · Đối chiếu tr. '+page:''}${vi?' · Trang Việt '+vi:''}`
     return `<li><a href="#${labelPath(id)}/them"><small>${pages}<em data-first-seen="${id}" ${openedDeep(id)?'':'hidden'}>Đã mở</em></small><strong>${fmt(v[2])}</strong><span>${fmt(gap)}</span></a></li>`
    }).join('')}</ol>
  </details>`
 }).join('')+`<p class="instructions deep-help">Dấu “Đã mở” ghi nhận khi bạn dừng ở đoạn đầu vài giây. Bạn có thể xem riêng tiến độ đọc cả tiểu mục trong ${link('tien-do','Tiến độ')}.</p>`
}
function home(){
 let last=state.last.all
 let title=last?'Tiếp tục đọc':'Tủ sách tin sinh học'
 let sub=last?'':'Đọc từng chương bằng tiếng Việt, tra lại trang gốc và luyện cách lập luận bằng tiếng Anh.'
 return `<div class="home">${hero('Tự học   /   Việt – Anh',title,sub)}${storageMessage()}${continueTile()}
 ${deepNote()}
 <div class="shelf">${K.map(k=>{
  let b=B[k],r=summaryOf(b.chapters)
  return `<article class="shelf-row"><a href="#sach/${k}" class="cover-link" style="--book-tile:${b.ink}" aria-label="Mở ${h(b.vi)}">${b.cover}<span>${b.n}</span></a>
  <div><h2>${link('sach/'+k,b.vi)}</h2><p class="source-line">${h(b.who)}   ·   ${h(b.edition)}</p>
  <p>${h(b.focus)}</p><div class="shelf-links">${link(resume(k),state.last[k]?'Đọc tiếp':'Đọc chương '+C[b.chapters[0]].num,'emlink')}${link('sach/'+k,'Mục lục')}${r.read?`<small>${pct(r.read,r.total)}% đã đọc</small>`:''}</div></div></article>`
 }).join('')}</div>
 <footer class="about"><h2>Đọc theo cách nào?</h2><p>Nếu mới bắt đầu, đi từ chương 1 của Pevsner. Nếu muốn hiểu một bài toán qua nhiều cuốn, xem ${link('lo-trinh','lộ trình chung')}. Ô tra phía trên nhận tiếng Việt không dấu, tiếng Anh và số trang gốc.</p><p>Làm quen với ${notebook('0','sổ 00 trên Google Colab')} hoặc ${link('colab','chọn bài theo mã chương')}.</p><p class="source-line">Bài giảng độc lập theo các ấn bản ghi trên từng cuốn. ${PRIVATE?'Ảnh gốc và trích đoạn dành cho việc học riêng.':'Bản công khai gồm bài tự biên soạn và minh họa độc lập.'}</p></footer></div>`
}
function bookPage(k,body){
 const b=B[k],f=C[b.chapters[0]]
 return `<header class="hero book-hero"><div class="kicker">Quyển ${b.n}   /   ${h(b.edition)}</div>
 <h1>${h(b.vi)}</h1><p class="source-line">${h(b.title)}<br>${h(b.who)}</p><div class="wide-art">${b.cover}</div><p class="lead">${h(b.focus)}</p></header>
 ${continueTile(k)||`<a class="continue" href="#doc/${f.id}"><div><span class="kicker">Bắt đầu   ·   ${h(f.label)}</span><strong>${h(f.title)}</strong></div>${right}</a>`}
 ${deepNote(k)}
 <p class="instructions">Chọn một chương bên trái hoặc thử bài mở đầu dưới đây. Trang gốc tính từ bìa tệp tiếng Anh. ${PRIVATE?'Bấm vào hình, rồi rê chuột lên nhãn Việt để xem chữ gốc.':''}</p>
 ${DATA.colab?.[k]?`<p class="instructions">${notebook(k,'Sổ thực hành '+b.n+' trên Google Colab')} · Các bài Python dùng chung mã chương với bản đọc.</p>`:''}
 <div class="prose">${body}</div>`
}

function chapterPage(cid,mode,body){
 const c=C[cid],k=cid[0],j=ALL.indexOf(cid),nxt=ALL[j+1],prev=ALL[j-1]
 const bar=`<div class="trail">${link('sach/'+k,B[k].short)}<span>/</span>${mode==='doc'?h(c.part):link(backToReading(cid),c.label)}${mode==='doc'?'':`<span>/</span>${h(VIEWS[mode])}`}</div>`
 let tail=`<nav class="after" aria-label="Đọc tiếp"><div>${Object.entries(VIEWS).filter(([t])=>t!==mode).map(([t,l])=>link(t==='doc'?backToReading(cid):t+'/'+cid,l)).join('')}</div>`
 tail+=`<div class="neighbours">${prev?`<a href="#doc/${prev}">${left}<span>${h(prev[0]===k?C[prev].label:nameFor(prev))}</span></a>`:'<span></span>'}
 ${nxt?`<a class="next" href="#doc/${nxt}"><span><small>${h(nxt[0]===k?C[nxt].label:nameFor(nxt))}</small>${h(C[nxt].title)}</span>${right}</a>`:link('tien-do','Xem tiến độ')}</div></nav>`
 let tag=mode==='doc'?'reading-flow':'extra-flow'
 return bar+`<article class="prose ${tag}">${body}</article>`+tail
}
function translateLayer(layers,index,w,h0){
 if(!layers||!layers.length)return ''
 let v=''
 for(let a of layers){
  let [no,cx,cy,bw,bh,ang,bg,fg,bold,fs,left,lines,poly]=a
  if(no!==index)continue
  v+=`<g transform="translate(${cx} ${cy}) rotate(${ang})">`
  v+=poly?`<polygon points="${poly.map(p=>p.join(',')).join(' ')}" fill="${bg}"/>`:`<rect x="${-bw/2}" y="${-bh/2}" width="${bw}" height="${bh}" fill="${bg}"/>`
  for(let [baseline,length,txt]of lines){
   let dx=left?(-bw/2+2):-length/2
   v+=`<text x="${dx}" y="${baseline}" textLength="${length}" lengthAdjust="spacingAndGlyphs" fill="${fg}" font-size="${fs}" font-weight="${bold?700:400}">${h(txt)}</text>`
  }
  v+='</g>'
 }
 return v?`<svg class="type-layer" viewBox="0 0 ${w} ${h0}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="Liberation Sans, Arial, sans-serif">${v}</svg>`:''
}
function prepareAssets(){
 if(!PRIVATE)return
 for(let el of $$('[data-plate]',main)){
  let a=pageArt[el.dataset.plate],im=$('img',el)
  if(!a||!im)continue
  let layer=translateLayer(a.layers,+el.dataset.i,+im.getAttribute('width'),+im.getAttribute('height'))
  if(layer)el.insertAdjacentHTML('beforeend',layer)
 }
 for(let copy of $$('.type-copy',main)){
  let labels=$$('.type-words',copy)
  $('.type-note',copy).textContent+=' · Chọn chữ để xem vị trí và bản gốc.'
  for(let [i,el] of labels.entries()){
   el.tabIndex=i?-1:0
   el.setAttribute('role','button')
   el.setAttribute('aria-haspopup','dialog')
   el.title='Đối chiếu nhãn trong hình · ← → chuyển nhãn'
  }
 }
 for(let el of $$('[id]',main)){
  let loc=L[el.id]?.[8]
  if(!loc)continue
  let hold=$(':scope > .subhead > .folio, :scope > .rubric > .kicker, :scope > .frame-head > .rubric > .kicker',el)
  if(!hold)continue
  let n=document.createElement('span');n.className='vn-number';n.textContent='   ·   Bản Việt '+loc;hold.append(n)
 }
}
const lightbox=byId('lightbox')
let viewScale=1

function focusWord(el){
 const list=el.closest('.type-copy')
 const old=$('.type-words[tabindex="0"]',list)
 if(old)old.tabIndex=-1
 el.tabIndex=0
 el.focus({preventScroll:true})
}
function inspectWord(el){
 const fig=el.closest('figure[data-g]'),j=Number(el.dataset.at)
 const row=pageArt[fig?.dataset.g]?.layers?.[j]
 if(!row)return
 const plate=$('[data-plate][data-i="'+row[0]+'"]',fig)
 if(!plate)return
 focusWord(el)
 expandImage(plate,j)
}
function compareText(clone,box,src,entry,frame,chosen=-1){
 const rows=entry.layers.filter(x=>x[0]===frame)
 const zones=$$('.type-layer g',clone)
 if(!rows.length||rows.length!==zones.length)return
 const lens=$('.label-lens',lightbox)
 const hint=$('.lens-hint',lens),pair=$('.lens-pair',lens),original=$('.lens-source',lens),reading=$('.lens-meaning',lens)
 const detail=$('canvas',original),step=$('.label-step',lens),stateText=$('.lens-state',lens)
 const pic=$('img',clone),wide=+src.getAttribute('width'),tall=+src.getAttribute('height')
 const indexOf=new Map(zones.map((el,i)=>[el,i]))
 const hit=e=>indexOf.get(e.target.closest?.('g'))
 let at=-1,pin=false,tap
 function paint(){
  if(at<0||!pic.complete||!pic.naturalWidth||!detail.isConnected)return
  const [,cx,cy,w,h,angle,,,bold,size,,lines,poly,en]=rows[at]
  // Crop from the same original pixels. Rotate the source back to the label's own baseline.
  // Physical size is independent of the zoom level of the main image and retina density.
  const px=Math.min(3,Math.max(1,window.devicePixelRatio||1))
  const w0=original.clientWidth-16,h0=original.clientHeight-6
  // Keep a one-line or curved caption wholly visible. For a paragraph, fit the line,
  // leaving the original pixels and the translated reading pane independently scrollable.
  const isBlock=lines.length>2||lines.some(x=>x[2].length>72)
  const scale=Math.max(.01,Math.min(4.5,Math.max(22/size,Math.min(2.3,w0/w,h0/h)),w0/w,isBlock?Infinity:h0/h,3000/w,1700/h))
  const width=Math.max(1,Math.round(scale*w)),height=Math.max(1,Math.round(scale*h))
  detail.width=Math.ceil(width*px);detail.height=Math.ceil(height*px)
  detail.style.width=width+'px';detail.style.height=height+'px'
  const ctx=detail.getContext('2d')
  if(!ctx)return
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
  ctx.translate(detail.width/2,detail.height/2)
  ctx.scale(detail.width/w,detail.height/h)
  if(poly?.length){
   ctx.beginPath()
   for(let [x,y] of poly)ctx.lineTo(x,y)
   ctx.closePath();ctx.clip()
  }
  ctx.rotate(-angle*Math.PI/180)
  ctx.drawImage(pic,-cx,-cy,wide,tall)
  detail.setAttribute('aria-label',en||'Chi tiết chữ trong hình gốc')
  detail.title=en||''
  original.scrollTop=0;original.scrollLeft=0
  original.tabIndex=original.scrollWidth>original.clientWidth+2||original.scrollHeight>original.clientHeight+2?0:-1
  const more=reading.scrollHeight>reading.clientHeight+2
  reading.tabIndex=more?0:-1
  $('.lens-en',lens).textContent=original.tabIndex===0?'Chi tiết gốc · Cuộn để đọc tiếp':'Chi tiết gốc'
  $('.lens-vi',lens).textContent=more?'Tiếng Việt · Cuộn để đọc tiếp':'Tiếng Việt'
 }
 function select(i,keep,follow=false){
  if(i==null||i<0||i>=rows.length)return
  const changed=i!==at
  if(at>=0)zones[at].classList.remove('reading-label')
  at=i;pin=keep
  lens.classList.toggle('expanded',pin&&rows[i][11].map(x=>x[2]).join(' ').length>92)
  clone.classList.toggle('pinned',pin)
  zones[i].classList.add('reading-label')
  pair.hidden=false;hint.hidden=true
  step.textContent=(i+1)+' / '+rows.length
  stateText.textContent=pin?'Đang giữ · Nhấp hoặc Enter để thả':'Nhấp để giữ · ← → chuyển nhãn'
  if(changed){
   const a=rows[i],text=a[11].map(z=>z[2]).join(' ')
   reading.textContent=text
   reading.classList.toggle('long',text.length>80)
   reading.scrollTop=0
   reading.tabIndex=reading.scrollHeight>reading.clientHeight+2?0:-1
   paint()
  }
  if(follow){
   let z=zones[i].getBoundingClientRect(),b=box.getBoundingClientRect()
   if(z.left<b.left+6||z.right>b.right-6||z.top<b.top+6||z.bottom>b.bottom-6)
    box.scrollBy({left:(z.left+z.right-b.left-b.right)/2,top:(z.top+z.bottom-b.top-b.bottom)/2,behavior:'instant'})
  }
 }
 box.addEventListener('pointermove',e=>{if(pin||e.buttons)return;let i=hit(e);if(i!==at&&i!=null)select(i,false)})
 box.addEventListener('pointerdown',e=>{tap=e.button===0?{x:e.clientX,y:e.clientY,i:hit(e)}:null})
 box.addEventListener('pointerup',e=>{
  if(!tap||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>4)return
  if(tap.i!=null)select(tap.i,tap.i!==at||!pin)
  else if(pin)select(at,false)
  tap=null
 })
 box.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   const dir=e.key==='ArrowLeft'?-1:1
   select(at<0?(dir===1?0:rows.length-1):(at+dir+rows.length)%rows.length,true,true)
  }else if(e.key==='Enter'&&at>=0){e.preventDefault();select(at,!pin)}
 })
 pic.addEventListener('load',paint)
 if(chosen>=0)select(rows.indexOf(entry.layers[chosen]),true)
 const watch=new ResizeObserver(paint);watch.observe(lens)
 lightbox.addEventListener('close',()=>watch.disconnect(),{once:true})
}

function expandImage(el,chosen=-1){
 let entry=pageArt[el.dataset.plate]
 if(!entry)return
 let src=$('img',el),clone=el.cloneNode(true),layer=$('svg',el)
 let full=+src.getAttribute('width')
 let alt=!!layer
 let hero=entry.label+' · '+entry.title
 clone.removeAttribute('tabindex');clone.removeAttribute('data-plate');clone.removeAttribute('role');clone.removeAttribute('aria-label');clone.removeAttribute('style')
 clone.className='plate-view'
 $('img',clone).loading='eager'
 if(entry.hd?.path){
  let large=$('img',clone),preview=large.getAttribute('src')
  large.addEventListener('error',()=>{large.src=preview;large.width=full;large.height=+src.getAttribute('height')},{once:true})
  large.width=entry.hd.w;large.height=entry.hd.h;large.src=entry.hd.path
 }
 lightbox.innerHTML=`<header><strong id="ten-anh">${h(hero)}</strong>
 <div class="picture-tools">${alt?action('original','Xem chữ gốc','','lang-toggle','aria-pressed="false"'):''}
 ${action('scale','−','-1','zoom-btn','aria-label="Thu nhỏ"')}
 <output class="zoom-level">100%</output>
 ${action('scale','+','1','zoom-btn','aria-label="Phóng to"')}
 ${action('close','×','','close-pic','aria-label="Đóng hình"')}</div></header>
 <div class="viewer" tabindex="0" ${alt?'aria-label="Đối chiếu nhãn bằng phím trái và phải. Nhấn Enter để giữ hoặc thả."':''}></div>
 ${alt?`<div class="label-lens">
  <p class="lens-hint">Rê chuột lên chữ Việt hoặc dùng phím ← → để xem chữ gốc. Nhấp vào một nhãn để giữ lại.</p>
  <div class="lens-pair" hidden>
   <div><div class="lens-top"><b class="lens-en">Chi tiết gốc</b> <span class="label-step"></span></div><div class="lens-source" role="region" aria-label="Chi tiết gốc"><canvas role="img" lang="en"></canvas></div></div>
   <div><div class="lens-top"><b class="lens-vi">Tiếng Việt</b> <span class="lens-state"></span></div><div class="lens-meaning" role="region" aria-label="Chữ Việt trên hình" aria-live="polite" aria-atomic="true"></div></div>
  </div>
 </div>`:''}`
 $('.viewer',lightbox).append(clone);lightbox.showModal()
 const box=$('.viewer',lightbox)
 if(alt)compareText(clone,box,src,entry,+el.dataset.i,chosen)
 viewScale=1
 // The first view always includes the entire plate. Refit after a window resize or
 // a tall, pinned source label, without losing the reader's point of interest.
 const fit=()=>{
  if(!clone.isConnected||!lightbox.open)return
  const baseW=Math.max(1,Math.min(Math.max(480,full,el.clientWidth*1.32),box.offsetWidth-44,(box.offsetHeight-40)*full/(+src.getAttribute('height'))))
  if(baseW!==Number(clone.dataset.width))resizePlate(clone,box,baseW)
 }
 fit()
 const watch=new ResizeObserver(fit);watch.observe(box,{box:'border-box'})
 lightbox.addEventListener('close',()=>watch.disconnect(),{once:true})
 box.focus({preventScroll:true})
 let drag=null
 box.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  drag={x:e.clientX,y:e.clientY,l:box.scrollLeft,t:box.scrollTop}
  box.setPointerCapture(e.pointerId)
 })
 box.addEventListener('pointermove',e=>{
  if(!drag)return
  box.scrollTo(drag.l+drag.x-e.clientX,drag.t+drag.y-e.clientY)
 })
 box.onpointercancel=box.onlostpointercapture=box.onpointerup=()=>{drag=null}
}
on.close=()=>lightbox.close()
on.original=(_,t)=>{
 let original=t.getAttribute('aria-pressed')!=='true'
 t.setAttribute('aria-pressed',String(original));t.textContent=original?'Xem chữ Việt':'Xem chữ gốc'
 $('.plate-view',lightbox).classList.toggle('original',original)
}
function resizePlate(pic,box,width){
 let r=pic.getBoundingClientRect(),b=box.getBoundingClientRect(),label=pic.classList.contains('pinned')?$('.reading-label',pic)?.getBoundingClientRect():null
 let cx=.5,cy=.5
 if(viewScale>1&&r.width&&r.height){
  const visible=label&&label.right>b.left&&label.left<b.right&&label.bottom>b.top&&label.top<b.bottom
  const focus=visible?label:b
  cx=((focus.left+focus.right)/2-r.left)/r.width
  cy=((focus.top+focus.bottom)/2-r.top)/r.height
 }
 pic.dataset.width=String(width)
 pic.style.width=(width*viewScale)+'px'
 $('.zoom-level',lightbox).textContent=Math.round(viewScale*100)+'%'
 box.scrollLeft=pic.offsetLeft+cx*pic.clientWidth-box.clientWidth/2
 box.scrollTop=pic.offsetTop+cy*pic.clientHeight-box.clientHeight/2
}
on.scale=n=>{
 const pic=$('.plate-view',lightbox),box=$('.viewer',lightbox)
 if(!pic||!box)return
 viewScale=Math.max(1,Math.min(8,n>0?viewScale*1.4:viewScale/1.4))
 if(viewScale<1.0001)viewScale=1
 resizePlate(pic,box,Number(pic.dataset.width))
 box.focus({preventScroll:true})
}
lightbox.addEventListener('close',()=>{lightbox.replaceChildren()})
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()})
function setResult(box,ix,expected,reveal=true){
 let mark=ix===expected,ls=$$('li',box)
 ls.forEach((v,i)=>{
  v.classList.toggle('is-right',i===expected)
  v.classList.toggle('is-wrong',i===ix&&!mark)
  let input=$('input',v)
  if(input)input.checked=ix===i
 })
 let details=$('.test-solution',box)
 if(details){
  details.open=reveal
  let s=$('summary',details)
  s.textContent=mark?'Đúng · Xem cách giải':'Cần xem lại · Lời giải'
  s.classList.toggle('incorrect',!mark)
 }
}
function markQuiz(el){
 let box=el.closest('[data-qid]'),id=box?.dataset.qid,ix=Number(el.value)
 if(!id||!has(checks,id))return
 let a=checks[id],good=ix===a
 let old=state.tried[id]||{n:0,ok:0,first:good}
 state.tried[id]={n:old.n+1,ok:old.ok+Number(good),first:old.first,last:good,when:now(),pick:ix}
 setResult(box,ix,a,true);saveSoon();reviewResult()
}
function clearAnswerHints(){
 for(let box of $$('[data-qid]',main)){
  if(!has(checks,box.dataset.qid))continue
  for(let li of $$('.choices li',box))li.classList.remove('is-right','is-wrong')
  for(let input of $$('input[type=radio]',box))input.checked=false
  let detail=$('.test-solution',box)
  if(detail){
   detail.open=false
   $('summary',detail).classList.remove('incorrect')
   $('summary',detail).textContent='Xem lời giải'
  }
 }
 const button=$('[data-act="again"]',main)
 if(button)button.hidden=true
 notice('Đã che đáp án. Kết quả cũ được giữ đến khi bạn chọn lại.')
}
on.again=clearAnswerHints
function reviewResult(){
 let out=byId('so-diem')
 if(!out)return
 let entries=Object.keys(checks),done=entries.filter(i=>state.tried[i]),own=entries.filter(coreTest),extra=entries.filter(i=>sourceScored.has(i))
 let report=(list,t)=>{let tried=list.filter(i=>state.tried[i]);return t+tried.length+' / '+list.length+' câu · Đúng lần gần nhất '+tried.filter(i=>state.tried[i].last).length}
 out.textContent=report(own,extra.length?'Tự biên soạn · ':'Đã làm ')
 if(extra.length)out.append(document.createElement('br'),report(extra,'Đối chiếu sách · '))
 let b=$('[data-act="again"]',main)
 if(b)b.hidden=!done.length
}
function restoreTests(){
 if(!Object.keys(checks).length)return
 for(let e of $$('[data-qid]',main)){
  let id=e.dataset.qid,a=state.tried[id],expected=checks[id]
  if(a&&Number.isInteger(a.pick)&&Number.isInteger(expected))setResult(e,a.pick,expected,false)
 }
 let first=$('.test-card',main)
 if(first)first.insertAdjacentHTML('beforebegin','<div class="assessment-summary"><span id="so-diem" role="status"></span>'+action('again','Che đáp án để làm lại','','up-link','hidden')+'</div>')
 reviewResult()
}
let elements=[],positions=[],readingFrame=0,readTimer=0,measured=0
function bindRead(){
 elements=$$('[id]',main).filter(n=>has(L,n.id))
 if(!elements.length)return
 positions=[]
 const measure=()=>{
  positions=elements.map(n=>({top:n.getBoundingClientRect().top+window.scrollY,el:n})).sort((a,b)=>a.top-b.top)
  measured=performance.now()
  readScroll()
 }
 measure()
 let ob=new ResizeObserver(measure);ob.observe(main)
 disposes.push(()=>ob.disconnect())
 window.addEventListener('resize',measure)
 disposes.push(()=>window.removeEventListener('resize',measure))
 if(here.mode==='doc'){
  let items=$$('.reading',main)
  const visible=new Set()
  let visits=new IntersectionObserver(entries=>{
   for(let entry of entries){
    if(entry.isIntersecting)visible.add(entry.target)
    else visible.delete(entry.target)
   }
  },{rootMargin:'-78px 0px -3% 0px'})
  items.forEach(node=>visits.observe(node))
  // Visiting a new explanation must not mark a whole section read, or reset an old reading.
  let deep=$$('[data-deeper]',main).filter(el=>deeperIds.has(el.dataset.deeper)&&!openedDeep(el.dataset.deeper))
  let ticks=new Map()
  readTimer=setInterval(()=>{
   if(document.hidden||lightbox.open||!searchBox.hidden||!ready)return
   for(let el of deep){
    const id=el.dataset.deeper
    if(openedDeep(id))continue
    const r=el.getBoundingClientRect(),area=Math.min(r.bottom,innerHeight-10)-Math.max(84,r.top)
    if(area<Math.min(76,r.height*.60)){ticks.delete(el);continue}
    let t=(ticks.get(el)||0)+1
    if(t>=5){state.stages['deep-'+id]=now();saveSoon()}else ticks.set(el,t)
   }
   for(let node of visible){
    if(state.seen[node.id])continue
    let box=node.getBoundingClientRect(),h=innerHeight
    let area=Math.min(h-12,box.bottom)-Math.max(84,box.top)
    if(area<Math.min(90,box.height*.48))continue
    let pr=state.pending[node.id]||{t:0,top:false,end:false}
    let threshold=Math.min(18,Math.max(4,Math.round((+node.dataset.words||40)/42)))
    let top=pr.top||box.top> -Math.min(320,box.height*.45)
    let end=pr.end||box.bottom<=h+Math.min(150,box.height*.13)
    let t=Math.min(threshold,pr.t+1)
    if(t>=threshold&&top&&end){
     delete state.pending[node.id];state.seen[node.id]=now();updateMeter();saveSoon()
    }else if(t!==pr.t||top!==pr.top||end!==pr.end){
     state.pending[node.id]={t,top,end};saveSoon()
    }
   }
  },750)
  disposes.push(()=>{visits.disconnect();clearInterval(readTimer)})
 }
}
function currentMarker(){
 let y=scrollY+Math.min(178,Math.max(110,innerHeight*.22)),lo=0,hi=positions.length
 while(lo<hi){let m=(lo+hi)>>1;if(positions[m].top<=y)lo=m+1;else hi=m}
 return positions[Math.max(0,lo-1)]
}
// The same numbered paragraphs are present in both editions. Images change section height,
// so a saved overall percentage is only a fallback for earlier progress files.
const paragraphCache=new WeakMap()
function readingBlocks(section){
 if(!section?.classList.contains('reading'))return []
 if(!paragraphCache.has(section)){
  paragraphCache.set(section,Array.from(section.children).filter(x=>x.matches('p,h3,table,.scroll-table,pre,ul,ol')))
 }
 return paragraphCache.get(section)
}
function blockSpot(section){
 const list=readingBlocks(section)
 let lo=0,hi=list.length
 while(lo<hi){
  let i=(lo+hi)>>1
  if(list[i].getBoundingClientRect().top<=106)lo=i+1
  else hi=i
 }
 if(!lo)return
 const block=lo-1,r=list[block].getBoundingClientRect()
 if(r.height<=0||r.bottom<104)return
 return {block,within:Math.max(0,Math.min(1,(105-r.top)/r.height))}
}
function rememberSpot(force=false){
 if(!ready||!here.cid||!positions.length||(!force&&document.hidden))return
 let spot=currentMarker()
 let el=spot?.el
 if(!el||L[el.id]?.[0]!==here.cid)return
 let d=el.getBoundingClientRect()
 // If a small figure has scrolled out of view, bookmark the surrounding passage.
 let parent=el.closest('.reading[id]')
 if(here.mode==='doc'&&(d.bottom<100||d.top>100)){
  if(!parent||parent.getBoundingClientRect().top>100||parent.getBoundingClientRect().bottom<=100)
   parent=positions.findLast(s=>s.top<=scrollY+100&&s.el.classList.contains('reading')&&s.el.getBoundingClientRect().bottom>100)?.el
  if(parent){el=parent;d=el.getBoundingClientRect()}
 }
 let fraction=Math.max(0,Math.min(.99999,(100-d.top)/Math.max(d.height,1)))
 let fallback=parent?.id||L[el.id][7]||here.cid
 let last={id:el.id,cid:here.cid,title:L[el.id][2],fraction,at:now(),fallback}
 if(here.mode==='doc'){
  Object.assign(last,blockSpot(el))
  state.spots[here.cid]=last
 }
 state.last[here.k]=state.last.all=last
 saveSoon()
}
// Browser history remembers one place per visit. A new link still opens at its own heading.
// Keep only local page coordinates, never the user's answers or the text of the book.
let boundHash=null,frameTimer=0,lastFrameWrite=0,openings=null
function oldFrame(event){
 if(!event||!['hashchange','DOMContentLoaded'].includes(event.type))return null
 try{
  const f=history.state?.soHoc
  if(!f||f.v!==1||f.hash!==location.hash||!Number.isFinite(f.y)||f.y<0)return null
  return f
 }catch{return null}
}
function recordFrame(direct=false){
 if(boundHash===null||boundHash!==location.hash||!ready||!here.k||(!here.cid&&here.mode!=='sach'&&here.mode!=='cap-nhat'))return
 if(lightbox.open)return
 clearTimeout(frameTimer)
 if(!direct&&performance.now()-lastFrameWrite<530){
  frameTimer=setTimeout(()=>recordFrame(true),545);return
 }
 let details=openings||(openings=$$('details',main))
 let y=Math.round(scrollY),width=Math.round(main.getBoundingClientRect().width)
 let frame={hash:boundHash,v:1,mode:here.mode,k:here.k,cid:here.cid,id:here.id,
   y,width,height:main.scrollHeight,rail:rail.scrollTop,open:[],branches:[]}
 for(let i=0;i<details.length;i++)if(details[i].open)frame.open.push(i)
 for(let b of $$('.branch',rail))if(!$('.child-list',b).hidden)frame.branches.push(b.dataset.parent)
 let el=currentMarker()?.el
 if(el){
  let r=el.getBoundingClientRect()
  if(r.height>0){frame.marker=el.id;frame.delta=100-r.top;frame.size=r.height}
 }
 try{
  history.replaceState({...history.state,soHoc:frame},'')
  lastFrameWrite=performance.now()
 }catch{} // Some readers allow neither history.state nor local storage.
}
function restoreFrame(saved){
 if(!saved||saved.mode!==here.mode||saved.k!==here.k||saved.cid!==here.cid)return false
 const list=openings||(openings=$$('details',main))
 if(Array.isArray(saved.open))list.forEach((el,i)=>{el.open=saved.open.includes(i)})
 if(Array.isArray(saved.branches))for(let b of $$('.branch',rail))openBranch(b,saved.branches.includes(b.dataset.parent))
 let sameWidth=Math.abs(main.getBoundingClientRect().width-saved.width)<2
 let el=saved.marker&&byId(saved.marker)
 if((!sameWidth||Math.abs(main.scrollHeight-saved.height)>2)&&el&&main.contains(el)&&saved.size>0){
  let box=el.getBoundingClientRect()
  let delta=sameWidth||saved.delta<0?saved.delta:saved.delta*box.height/saved.size
  window.scrollTo({top:Math.max(0,scrollY+box.top-100+delta),behavior:'instant'})
 }else window.scrollTo({top:saved.y,behavior:'instant'})
 rail.scrollTop=saved.rail||0
 return true
}
function positionView(saved,id,offset){
 boundHash=location.hash
 const c=here.path[2]
 const prior=here.prior
 const block=here.mode==='doc'&&prior?.id===id&&Number.isSafeInteger(prior?.block)?readingBlocks(byId(id))[prior.block]:null
 const added=block&&(block.dataset.deeper===id||here.path[3]==='doan')?block:here.mode==='doc'&&here.path[3]==='them'&&deeperIds.has(id)?byId(id)?.querySelector('[data-deeper="'+id+'"]'):null
 const group=here.mode==='cap-nhat'&&B[here.k].chapters.includes(c)?$('[data-chapter="'+c+'"]',main):null
 const prev=$('.deep-focus',main)
 if(prev!==added){prev?.classList.remove('deep-focus');added?.classList.add('deep-focus')}
 if(!restoreFrame(saved)){
  if(block||added||group){
   const target=block||added||group
   for(let el=target;el&&el!==main;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true
   const rect=target.getBoundingClientRect()
   window.scrollTo({top:Math.max(0,scrollY+rect.top-105+(block?rect.height*prior.within:0)),behavior:'instant'})
   if(added||block)highlight(id)
  }else if(id)gotoMarker(id,offset)
  else window.scrollTo({top:0,behavior:'instant'})
 }
 readScroll()
}
function readScroll(){
 if(readingFrame)return
 readingFrame=requestAnimationFrame(()=>{
  readingFrame=0
  let depth=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
  byId('cuon').style.width=(Math.min(1,Math.max(depth,0))*100).toFixed(2)+'%'
  if(!ready)return
  recordFrame()
  if(!positions.length)return
  let el=currentMarker()?.el
  if(el&&el.id!==active){active=el.id;highlight(active)}
  if(here.cid){
   clearTimeout(navPulse);navPulse=setTimeout(rememberSpot,320)
  }
 })
}
window.addEventListener('scroll',readScroll,{passive:true})
rail.addEventListener('scroll',()=>recordFrame(),{passive:true})
let flushedHidden=false
function flushStudy(){
 if(flushedHidden)return
 recordFrame(true);rememberSpot(true);persist()
}
window.addEventListener('pagehide',flushStudy)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){flushStudy();flushedHidden=true}
 else{
  flushedHidden=false
  try{if(storing&&mergeStored(localStorage.getItem(storageKey)))refreshOtherTab()}catch{}
 }
})

/* Focus shows examples. Indexes load by book, on request. */
const KEYBOOK={p:'p',m:'m',b:'b',a:'a',v:'v',pevsner:'p',python:'m',biopython:'b',i:'a',ii:'v'}
const pageNames={blank:'Tờ trắng · đọc tiếp ở',plate:'Tranh mở chương',intro:'Mở chương',keys:'Đáp án gốc',gloss:'Bảng từ',montage:'Tổng quan tranh',folio:'Đọc kèm',back:'Cuối chương'}

let hits=[],selected=-1,fastIndex=new Map(),fullIndex=new Map(),timerSearch,lookupToken=0,waitingSearch=false,scopeAll=false
function pageQuery(q){
 q=norm(q)
 if(has(C,q))return null
 q=q.replace(/^(?:sach|quyen)\s+0?([1-5])\s+/,'0$1 ').replace(/\s+(?:den|toi)\s+(?:trang\s*)?(?=\d+$)/,'-')
    .replace(/\bban viet\b/,'viet').replace(/\btrang\s+(goc|in|viet|pdf)\b/,'$1')
 let match=/^(?:(pevsner|python|biopython|thuat toan ii|thuat toan i|[pmbav]|ii|i|0[1-5](?=\s|[.:/]))\s*[.:/\s-]?\s*)?(?:(trang|tr\.?|page|pdf|viet|in|goc)\s*\.?\s*)?(\d{1,4})(?:\s*[-–—]\s*(?:trang\s*)?(\d{1,4}))?$/.exec(q)
 if(!match)return null
 let [,name,t,a0,b0]=match,k=KEYBOOK[name?.replace('thuat toan ','')]||K[Number(name)-1]||''
 let a=Number(a0),b=b0?Number(b0):a
 if(a<1||b<a)return {error:'Hãy nhập số trang dương và đặt trang đầu trước trang cuối.'}
 return {k,a,b,method:t==='in'?'in':t==='viet'?'viet':'goc'}
}
const paperOrder=new Map(),pageFirstBlock=new Map()
function firstBlockOnPage(k,n){
 if(!pageFirstBlock.has(k)){
  const starts=new Map(),blocks=PARTS['tra-'+k]?.print?.blocks||{}
  for(const [id,nums] of Object.entries(blocks)){
   nums.forEach((page,block)=>{if(!starts.has(page))starts.set(page,{id,block})})
  }
  pageFirstBlock.set(k,starts)
 }
 return pageFirstBlock.get(k).get(n)
}
function printMatches(key,a,b,add){
 const book=B[key],meta=PARTS['tra-'+key].print
 if(!meta||a>book.pages)return
 if(!paperOrder.has(key)){
  let list=Object.entries(PARTS['tra-'+key].labels).filter(([,z])=>Number.isInteger(z[8])).sort(([,x],[,y])=>x[8]-y[8]||x[9]-y[9])
  paperOrder.set(key,list)
 }
 let entries=paperOrder.get(key)
 // A supplement may begin several pages after its heading. Include a precise target.
 for(let [id,[,gap,pg]] of Object.entries(PARTS['tra-'+key].deeper)){
  if(pg>=a&&pg<=b)add(id,pg,'deeper',{path:labelPath(id)+'/them',pages:String(pg),sub:gap})
 }
 if(a<=meta.frontEnd){
  add('vao-'+key,a,'front',{path:'sach/'+key,title:book.vi,sub:'Bìa, hướng dẫn và mục lục · Mở danh sách chương',pages:span(1,meta.frontEnd)})
  const starts=Object.entries(meta.index)
  starts.forEach(([cid,n],i)=>{
   if(n<=Math.min(b,meta.frontEnd)&&(starts[i+1]?.[1]||meta.frontEnd)>=a)
    add(cid,n,'index',{title:C[cid].label+' · '+C[cid].title,sub:'Mở chương tương ứng trong mục lục',pages:String(n)})
  })
 }
 const [lo,hi]=meta.directory||[]
 if(lo<=b&&hi>=a)add('f-b17-13',lo,'directory',{title:'Bảng tra 631 mã của Hình 17.13',sub:'Mở hình và bảng tra theo thứ tự in',pages:span(lo,hi)})
 const first=Math.max(a,meta.frontEnd+1)
 if(first>b)return
 let startsHere=false,before=null
 for(const [id,z] of entries){
  if(z[8]<first){before=[id,z];continue}
  startsHere=z[8]===first
  break
 }
 const para=a===b?firstBlockOnPage(key,a):null
 if(para&&L[para.id][8]<a&&PARTS['tra-'+key].deeper[para.id]?.[2]!==a){
  add(para.id,a,'paragraph',{path:labelPath(para.id)+'/doan/'+para.block,pages:a,sub:'Tiểu mục bắt đầu ở trang '+L[para.id][8]+'. Mở đoạn trên trang '+a+'.'})
 }
 if(!para&&!startsHere&&before&&!(first>=lo&&first<=hi))add(before[0],before[1][8],'follow',{pages:before[1][8]})
 for(let [id,z]of entries){
  if(z[8]<first)continue
  if(z[8]>b)break
  add(id,z[8])
 }
}
function pageMatches(query){
 let {k,a,b,method}=query
 if(query.error)return {hits:[],title:query.error}
 if(method==='viet'&&(!PRIVATE||!B[K[0]].pages))return {hits:[],title:'Số trang bản Việt có trong bản học riêng kèm PDF.'}
 let books=k?[k]:here.k?[here.k]:K
 let result=[],scope=method==='viet'?'Bản Việt':method==='in'?'Trang in':'Trang gốc'
 let seen=new Set()
 for(let key of books){
  let add=(id,n,kind='',extra={})=>{
   const unique=kind==='deeper'?'deep-'+id:id
   if(seen.has(unique))return
   seen.add(unique)
   let z=L[id],book=B[key]
   let mark=pageNames[kind]||KINDS[z[1]]||'Bài đọc'
   let title=extra.title??(z[1]==='tu'?z[5]+' · '+z[2]:z[2])
   let pages=kind==='blank'?String(n):span(z[3],z[4])
   let where=method==='viet'?'Bản Việt '+(extra.pages||z[8]):'Trang gốc '+pages
   let sub=extra.sub??(kind==='blank'?'Đây là tờ trắng trong tệp. Mở mục đọc gần nhất.':z[1]==='tu'?lexMap.get(id)?.[3]:z[5])
   const source=kind==='keys'&&PARTS['tra-'+key].print?.key?.[id]
   if(source){
    mark='Câu '+source[0]
    where='Đáp án trang '+source[1]+' · Đề trang '+z[3]
    if(+source[0].split('-')[1]!==source[2])sub='Khóa gốc đánh số khác. Xem lưu ý trong lời giải.'
   }
   if(kind==='deeper')mark='Đọc sâu'
   if(kind==='paragraph')mark='Đọc từ trang này'
   if(kind==='front')mark='Đầu sách'
   if(kind==='index')mark='Mục lục'
   if(kind==='directory')mark='Bảng tra'
   if(kind==='follow')mark='Đọc tiếp mục bắt đầu ở'
   result.push({id,title,meta:book.short+'   ·   '+mark+'   ·   '+where,sub,path:extra.path})
  }
  if(method==='viet')printMatches(key,a,b,add)
  else{
   let adjust=method==='in'?B[key].offset:0,first=a+adjust,last=Math.min(B[key].sourcePages,b+adjust)
   for(let n=first;n<=last;n++){
    let found=DATA.pages[key][n]
    if(found)for(let id of found[1])add(id,n,found[0])
   }
  }
 }
 let desc=scope+' '+span(a,b)+(books.length===1?'   ·   '+B[books[0]].short:'   ·   Cả năm cuốn')
 if(!result.length)desc+='   ·   Ngoài phạm vi sách'
 else if(result.length>1)desc+='   ·   '+fmtN(result.length)+' kết quả'
 return {hits:result,title:desc}
}
function scopeQuery(q,all=false){
 let text=norm(q),r=/^(?:quyen|sach)\s+(0?[1-5])\s+(.+)$/.exec(text)
 let chapter=has(C,text)?text:''
 let book=chapter?chapter[0]:r?K[+r[1]-1]:all?'':here.k
 return {needle:r?r[2]:text,books:book?[book]:K,book,expand:!!(book&&!r&&!chapter)}
}
function deepRequest(q,all=false){
 let m=/^doc sau (.+)$/.exec(norm(q))
 if(!m)return null
 let rest=m[1],page=pageQuery(rest),cid=has(C,rest)?rest:''
 let name=page||cid?null:/^([pmbav])(?:\s+(.+))?$/.exec(rest)
 let key=page?.k||cid[0]||name?.[1]||'',k=key||(all?'':here.k)
 let needle=cid||page?'':name?name[2]||'':rest
 return {page,cid,k,books:k?[k]:K,needle,expand:!!(k&&!key)}
}
function matchDeep({page,cid,k,books,needle,expand}){
 if(page?.error)return {hits:[],title:page.error}
 if(page?.method==='viet'&&(!PRIVATE||!B[K[0]].pages))return {hits:[],title:'Tra theo trang Việt ở bản riêng có PDF.'}
 const matches=[],tokens=needle.split(' ').filter(Boolean)
 for(let book of books){
  const table=PARTS['tra-'+book].deeper
  for(const id of DATA.updates[book]){
   const [n,gap,vi]=table[id],[c,,title,,,en]=L[id]
   if(cid&&c!==cid)continue
   if(page){
    const value=page.method==='viet'?vi:page.method==='in'?n-B[book].offset:n
    if(!Number.isInteger(value)||value<page.a||value>page.b)continue
   }
   const s=norm(nice(title+' '+en+' '+gap))
   if(!tokens.every(t=>s.includes(t)))continue
   matches.push({id,path:labelPath(id)+'/them',title,meta:nameFor(c)+' · Gốc '+n+(vi?' · Việt '+vi:''),sub:gap,rank:s.includes(needle)?0:1})
  }
 }
 matches.sort((a,b)=>a.rank-b.rank)
 let title='Đọc sâu   ·   '+(k?B[k].short:'Cả tủ sách')+'   ·   '+(matches.length?fmtN(matches.length)+' kết quả':page?'Không có đoạn mới đối chiếu trang này':'Chưa khớp từ khóa')
 return {hits:matches,title,expand,hint:page?'Bỏ “Đọc sâu” để tìm tất cả mục trên trang.':'Thử Đọc sâu P 42, Đọc sâu P01 hoặc một từ khóa ngắn.'}
}
function quickMatch(q,all=false){
 let text=norm(q),ts=text.split(' ').filter(Boolean)
 if(!text)return {hits:[],title:'Tra trong năm cuốn sách'}
 const jump=jumpQuery(q)
 if(jump)return jump
 let deep=deepRequest(q,all)
 if(deep)return matchDeep(deep)
 let p=pageQuery(q)
 if(p)return pageMatches(p)
 let {needle,books,book,expand}=scopeQuery(q,all)
 text=needle;ts=text.split(' ')
 for(let k of books)if(!fastIndex.has(k)){
  fastIndex.set(k,Object.entries(PARTS['tra-'+k].labels).map(([id,z])=>{
   let title=norm(nice(z[2])),en=norm(z[5]),sig=z[1]==='chuong'?z[0]+' '+norm(B[z[0][0]].short+' '+C[z[0]].label):''
   return {id,z,a:title,b:en,text:title+' '+en+' '+sig,sig}
  }))
 }
 let scores=[]
 for(let key of books)for(let row of fastIndex.get(key)){
  let {id,z,a,b,sig}=row,cid=z[0],kind=z[1]
  let score=0
  if(text===id||text===sig||a===text||b===text)score=210
  else if(sig&&sig.startsWith(text)||a.startsWith(text)||b.startsWith(text))score=126
  else if(row.text.includes(text))score=88
  else if(ts.length>1&&ts.every(t=>row.text.includes(t)))score=45
  else continue
  score+=(cid===here.cid?22:cid[0]===here.k?13:0)+({tu:22,chuong:16,muc:14,hop:8,sau:5,hinh:4,cau:-13,neo:-14}[kind]||0)
  scores.push({id,score})
 }
 scores.sort((a,b)=>b.score-a.score)
 let results=scores.map(({id})=>{
  let [cid,kind,title,a,b,en]=L[id],meaning=lexMap.get(id)
  let label=meaning?meaning[1]+' · '+meaning[2]:title
  let line=has(C,cid)?nameFor(cid):B[cid[0]].short
  return {id,title:label,meta:line+'   ·   '+(KINDS[kind]||'Tra cứu')+'   ·   '+span(a,b),sub:meaning?meaning[3]:en}
 })
 let heading=(book?B[book].short:'Cả tủ sách')+'   ·   '
 return {hits:results,title:heading+(scores.length?'Đề mục và từ vựng   ·   '+fmtN(scores.length)+' kết quả':'Chưa có từ hoặc tiêu đề trùng khớp'),canFull:text.length>=2,expand}
}
async function fullMatch(q,token,all=false){
 let {needle,books,book,expand}=scopeQuery(q,all),array=[],count=0
 for(let k of books){
  if(token!==lookupToken)return
  if(!fullIndex.has(k)){
   await lookupData(k)
   if(token!==lookupToken)return
   let raw=await loadPart('tim-'+k)
   if(typeof raw==='string'){
    const bytes=Uint8Array.from(atob(raw),ch=>ch.charCodeAt(0))
    let stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))
    raw=JSON.parse(await new Response(stream).text())
   }
   if(token!==lookupToken)return
   fullIndex.clear()
   fullIndex.set(k,raw.map(([id,s])=>[id,s,norm(s)]))
  }
  for(let [id,s,n]of fullIndex.get(k)){
   let i=n.indexOf(needle)
   if(i<0)continue
   let z=L[id];count++
   let snip=(i>55?'… ':'')+s.slice(Math.max(i-55,0),Math.min(i+120,s.length))+(s.length>i+120?'…':'')
   let rec={id,title:z[2],sub:snip,meta:(has(C,z[0])?nameFor(z[0]):B[k].short)+'   ·   '+span(z[3],z[4])}
   if(z[0]===here.cid)array.unshift(rec)
   else array.push(rec)
  }
 }
 if(token===lookupToken)showResults({title:(book?B[book].short:'Cả tủ sách')+'   ·   Toàn văn   ·   '+fmtN(count)+' kết quả',hits:array,expandFull:expand})
}
let drawn=0
const suggestions=byId('goi-y')
function appendMatches(limit=drawn+40){
 if(drawn>=hits.length)return
 let html=''
 const last=Math.min(limit,hits.length)
 for(;drawn<last;drawn++){
  const {id,title,sub,meta,path}=hits[drawn]
  html+=`<a href="#${h(path||labelPath(id))}" id="hit-${drawn}" role="option" aria-selected="false" aria-posinset="${drawn+1}" aria-setsize="${hits.length}" class="hit"><small>${h(meta)}</small><b>${h(nice(title))}</b>${sub?`<span>${h(nice(sub).slice(0,222))}</span>`:''}</a>`
 }
 suggestions.insertAdjacentHTML('beforeend',html)
}
suggestions.addEventListener('scroll',()=>{
 if(!searchBox.hidden&&suggestions.scrollTop+suggestions.clientHeight>=suggestions.scrollHeight-280)appendMatches()
},{passive:true})
function showResults(out){
 let list=suggestions
 selected=-1;hits=out.hits||[];waitingSearch=!!out.wait
 byId('tra-label').textContent=out.title
 drawn=0;list.replaceChildren();appendMatches()
 // A hidden list has no scroll box. Restore it before resetting the saved scroll offset.
 searchBox.hidden=false;list.scrollTop=0;search.removeAttribute('aria-activedescendant')
 let foot=out.wait?'Esc để dừng tìm':out.canFull?action('full','Tìm trong toàn văn','','inline-control'):search.value?'<small>Enter để mở · Esc để trở lại</small>':`<span>Thử <b>P 42</b>, <b>M 10–24</b> hoặc <b>Colab B13</b>. ${here.k?'Nhập số để tra trong '+h(B[here.k].short)+'.':'Tra bằng từ khóa hoặc số trang.'}</span>`
 if(!hits.length&&search.value&&!out.canFull&&!out.wait)foot=out.hint||'Thử một cụm ngắn hơn hoặc chọn một quyển khác.'
 if(out.expand)foot+=action('wider','Tìm trong cả tủ','','inline-control')
 if(out.expandFull)foot+=action('widerFull','Mở rộng ra năm cuốn','','inline-control')
 byId('tra-foot').innerHTML=foot
 search.setAttribute('aria-expanded','true')
}
function closeSearch(clear=false){
 lookupToken++
 clearTimeout(timerSearch);timerSearch=0;waitingSearch=false;scopeAll=false
 searchBox.hidden=true;search.setAttribute('aria-expanded','false');search.removeAttribute('aria-activedescendant')
 if(clear)search.value=''
}
async function runSearch(){
 let token=++lookupToken,q=search.value.trim()
 clearTimeout(timerSearch);timerSearch=0
 try{
  if(q&&!jumpQuery(q)){
   let page=pageQuery(q),k=page?.k||here.k
   let books=deepRequest(q,scopeAll)?.books||(page?(page.error?[]:k?[k]:K):scopeQuery(q,scopeAll).books)
   if(!books.every(hasLookup)){
    showResults({title:'Đang mở mục lục tra cứu…',wait:true})
    await Promise.all(books.map(lookupData))
   }
  }
  if(token!==lookupToken)return false
  showResults(quickMatch(q,scopeAll));return true
 }catch{if(token===lookupToken)showResults({title:'Chưa mở được dữ liệu tra cứu. Nhấn Enter để thử lại.'});return false}
}
on.wider=()=>{scopeAll=true;return runSearch()}
on.widerFull=()=>{scopeAll=true;return on.full()}
on.full=async()=>{
 let q=search.value.trim(),token=++lookupToken
 if(q.length<2||pageQuery(q)||deepRequest(q))return
 let {book}=scopeQuery(q,scopeAll)
 showResults({title:'Đang tìm trong '+(book?B[book].short:'năm cuốn sách')+'…',wait:true})
 try{await fullMatch(q,token,scopeAll)}catch(err){if(token===lookupToken)showResults({title:'Chưa mở được chỉ mục toàn văn. Hãy dùng bản trình duyệt mới hoặc tra theo tiêu đề.'})}
}
search.addEventListener('focus',runSearch)
search.addEventListener('click',()=>{if(searchBox.hidden)runSearch()})
search.addEventListener('input',()=>{lookupToken++;clearTimeout(timerSearch);timerSearch=setTimeout(runSearch,88)})
search.addEventListener('keydown',async e=>{
 if(e.isComposing)return
 if(e.key==='Escape'){e.preventDefault();closeSearch();search.blur();return}
 if(!['ArrowDown','ArrowUp','Enter'].includes(e.key))return
 e.preventDefault()
 if(searchBox.hidden||timerSearch||waitingSearch){if(!await runSearch())return}
 if(e.key==='Enter'){
  if(hits.length){let r=hits[Math.max(selected,0)],path=r.path||labelPath(r.id);closeSearch(true);search.blur();navigate(path)}
  else if(search.value.trim().length>=2&&!pageQuery(search.value))on.full()
  return
 }
 if(!hits.length)return
 selected=selected===-1&&e.key==='ArrowUp'?hits.length-1:(selected+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length
 if(selected>=drawn)appendMatches(selected+1)
 let chosen=byId('hit-'+selected)
 $$('[aria-selected="true"]',searchBox).forEach(z=>z.setAttribute('aria-selected','false'))
 chosen?.setAttribute('aria-selected','true');search.setAttribute('aria-activedescendant','hit-'+selected)
 chosen?.scrollIntoView({block:'nearest'})
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search-wrap')&&!searchBox.hidden)closeSearch()})
document.addEventListener('focusin',e=>{if(!e.target.closest('.search-wrap')&&!searchBox.hidden)closeSearch()})

function gotoMarker(id,fraction=0){
 let el=byId(id)
 if(!el||!main.contains(el)){window.scrollTo(0,0);return false}
 for(let parent=el.parentElement;parent&&parent!==main;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true
 let r=el.getBoundingClientRect()
 window.scrollTo({top:Math.max(0,scrollY+r.top-100+r.height*fraction),behavior:'instant'})
 highlight(id)
 return true
}
function navigate(p){
 recordFrame(true)
 if(location.hash==='#'+p||decodeURI(location.hash)==='#'+p)route()
 else location.hash='#'+p
}
const pathsForStage={pair:'thu-suc',case:'tinh-huong',demo:'mo-phong',tour:'tham-anh'}
function watchActivity(){
 let [mode,n,side]=here.path,kind=Object.keys(pathsForStage).find(k=>pathsForStage[k]===mode)
 let id=kind==='pair'?n+'-'+side:n,key=kind+'-'+id
 if(!kind||!n||!DATA.activities?.[kind]?.includes(id)||state.stages[key])return
 const mark=()=>{if(!state.stages[key]){state.stages[key]=now();saveSoon()}}
 if(kind==='demo'){
  let controls=$('.lab-controls',main),canvas=$('canvas',main)
  controls?.addEventListener('input',mark,{once:true})
  controls?.addEventListener('change',mark,{once:true})
  controls?.addEventListener('click',e=>{if(e.target.closest('button'))mark()})
  canvas?.addEventListener('pointermove',e=>{if(e.buttons)mark()})
  canvas?.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))mark()})
 }else{
  let solution=$('details.reveal',main)
  solution?.addEventListener('toggle',()=>{if(solution.open)mark()})
 }
}
function activityReport(){
 const names={pair:'Lượt thử sức đã xem lời giải',case:'Tình huống đã đối chiếu',demo:'Hình đã tương tác',tour:'Chuyên đề tranh đã đối chiếu'}
 return '<div class="activity-list">'+Object.entries(DATA.activities||{}).map(([kind,ids])=>{
  let pending=ids.filter(k=>!state.stages[kind+'-'+k]),u=pending[0]
  let ahead=pathsForStage[kind]+(u?'/'+(kind==='pair'?u.replace('-','/'):u):'')
  return `<div><strong>${h(names[kind])}</strong> <span>${ids.length-pending.length} / ${ids.length}</span>${link(ahead,u?'Tiếp tục':'Ôn lại')}</div>`
 }).join('')+'</div>'
}
function storageMessage(){return storing?'':'<p class="storage-warning" role="status">Trình duyệt đang chặn lưu tiến độ hoặc không đọc được dữ liệu cũ. Trước khi đóng thẻ, hãy xuất tệp tiến độ để giữ kết quả trong phiên này.</p>'}
function progressScreen(){
 let all=summaryOf(ALL)
 let r=hero('Sổ học cá nhân','Tiến độ của bạn','Đã đọc '+fmtN(all.read)+' / '+fmtN(all.total)+' tiểu mục. Đã trả lời '+fmtN(all.attempt)+' / '+fmtN(all.tests)+' câu tự biên soạn, trong đó '+fmtN(all.right)+' câu đúng ở lần gần nhất.')
 r+=storageMessage()+continueTile()+deepNote()
 const extra=compareScores()
 if(all.attempt)r+=`<p class="instructions">Có ${fmtN(all.first)} câu đúng ngay từ lần đầu. ${all.right<all.attempt?'Còn '+fmtN(all.attempt-all.right)+' câu vừa làm sai. Mở từng cuốn bên dưới để quay lại câu cần ôn.':'Các câu bạn đã làm đều đúng ở lần gần nhất.'}</p>`
 if(extra){
  let noScore=Object.keys(L).filter(t=>/^p\d{2}_x\d+$/.test(t)&&!sourceScored.has(t)).length
  r+=`<p class="instructions"><b>Đối chiếu Pevsner</b> · Đã trả lời ${extra.done} / ${extra.n} câu, đúng ${extra.first} ngay lần đầu và ${extra.right} ở lần gần nhất. ${noScore} câu còn lại có lời giải để tự đối chiếu. ${extra.wrong.length?labelLink(extra.wrong[0],'Ôn câu sai đầu tiên'):''}</p>`
 }
 r+=`<div class="study-status">${K.map(k=>{
   let b=B[k],summary=summaryOf(b.chapters)
   return `<details class="book-progress"><summary><div><span class="kicker">Quyển ${b.n}   ·   ${summary.done} / ${b.chapters.length} chương và phụ lục</span><h3>${h(b.vi)}</h3>${progress(summary.read,summary.total,'Đọc '+b.short)}</div><b>${pct(summary.read,summary.total)}%</b></summary>
   <div class="details-body">${b.chapters.map(i=>{
     let v=C[i],d=summaryOf([i]),notes=state.legacy[i]
     let trouble=v.keys.filter(key=>coreTest(key)&&state.tried[key]&&!state.tried[key].last)
     let ref=compareScores(i)
     let score=d.attempt?'Tự kiểm · '+d.right+' / '+d.attempt+' đúng':'Tự kiểm · '+d.tests+' câu'
     let source=ref?.done?`<p>${labelLink(ref.wrong[0]||i+'-source','Đối chiếu · '+ref.right+' / '+ref.done+' đúng')}${ref.wrong.length?' · Còn '+ref.wrong.length+' câu sai':''}</p>`:''
     return `<div class="chapter-stat"><div>${link(backToReading(i),v.label+' · '+v.title)}<p>${subinfo(i)}${notes?' · Bản cũ đã đọc '+notes+' / '+v.legacy+' chủ đề':''}</p></div>
     <div>${link('thu/'+i,score)}${trouble.length?`<p>${labelLink(trouble[0],'Ôn lại '+trouble.length+' câu')}</p>`:''}${source}</div></div>`
   }).join('')}</div></details>`
 }).join('')}</div>`
 r+=`<section class="progress-help"><h2>Đọc sâu</h2>
 <p>Mỗi đoạn mới có dấu “Đã mở” khi bạn dừng vài giây ở đoạn đầu. Cách tính này giữ riêng số tiểu mục đã xem từ các phiên bản trước. Khi bạn xuất tiến độ, dấu mở đoạn cũng được lưu.</p></section>
 <section class="progress-help"><h2>Thực hành</h2>${activityReport()}<p>Trong ${link('colab','sáu sổ Colab')}, hãy chạy ô cuối sổ 01–05 để biết bài chính nào đã chạy thành công trong phiên Python. Kết quả này được theo dõi riêng với tiến độ trên web.</p></section>
 <section class="progress-help"><h2>Giữ tiến độ</h2>
 <p>Bạn có thể dừng giữa tiểu mục. Khi đã xem cả đầu và cuối mục đủ lâu, bạn sẽ thấy dấu ✓ bên số trang trong mục lục. Sau khi làm bài hoặc đọc tiếng Anh, chọn “Trở về bài đọc” để tiếp tục từ đoạn đang xem. Kết quả câu hỏi được tính riêng. Phần trăm thể hiện lượng bài đã xem, chưa đánh giá khả năng ghi nhớ.</p>
 <p>Tiến độ nằm trong trình duyệt này. Để chuyển giữa hai bản, xuất tệp JSON rồi nhập vào nơi muốn đọc tiếp. Khi nhập, các mục đã xem được gộp lại và câu trả lời mới hơn được giữ. Dữ liệu cũ được hiển thị riêng theo chủ đề.</p>
 <div class="inline-tools">${action('export','Xuất tiến độ')}${action('import','Nhập tiến độ')}<input type="file" id="tien-do-cu" accept="application/json,.json" hidden></div>
 </section>`
 return r
}
function readLocation(){
 let path
 try{path=decodeURIComponent(location.hash.slice(1)).replace(/^\/+/,'').split('/')}catch{path=['tu-sach']}
 let [mode,a,id]=path
 if(!mode||mode==='home'||mode==='bat-dau')mode='tu-sach'
 if(mode==='tap-trung')mode='doc'
 if(mode==='hinh')mode='mo-phong'
 if(mode==='tim')mode='tu-dien'
 if(has(C,mode)){a=mode;mode='doc'}
 let offset=0,prior=null
 if(mode==='tro-lai'&&has(C,a)){
  let pos=state.spots[a]
  mode='doc';id=pos?.id;offset=pos?.fraction||0;prior=pos
 }
 if(mode==='tiep'){
  let key=a==='all'||has(B,a)?a:'all'
  let target=state.last[key]
  if(target){
   a=target.cid;offset=target.fraction||0;id=target.id;mode=L[id][6];prior=target
  }else{a=key==='all'?'p01':B[key].chapters[0];mode='doc'}
 }
 if(mode==='cap-nhat')return {mode,k:has(B,a)?a:K[0],cid:'',id:'',offset,path}
 if(mode==='sach'&&has(B,a))return {mode,k:a,cid:'',id:has(L,id)&&L[id][0]===a?id:'',offset,path}
 if(has(VIEWS,mode)&&has(C,a)){
  if(/^\d+$/.test(id||'')&&Number(id)<C[a].legacy){
   mode='sau';id=a+'-giaithich-'+(Number(id)+1)
  }
  if(id&&(!has(L,id)||L[id][0]!==a||L[id][6]!==mode))id=''
  if(mode==='doc'&&id&&L[id][1]==='muc'&&path[3]==='doan'&&/^\d{1,4}$/.test(path[4]))prior={id,block:Number(path[4]),within:0}
  return {mode,k:a[0],cid:a,id:id||'',offset,path,prior}
 }
 return {mode,cid:'',id:'',k:'',path}
}
function contentsKeyboard(e){
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return
 let el=e.target
 if(lightbox.open){
  if(e.key==='+'||e.key==='=')on.scale(1)
  if(e.key==='-')on.scale(-1)
  return
 }
 if(el.matches('.type-words[data-at]')){
  if(e.key==='Enter'||e.key===' '){e.preventDefault();inspectWord(el);return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   let items=$$('.type-words',el.closest('.type-copy')),step=e.key==='ArrowLeft'?-1:1
   let next=items[(items.indexOf(el)+items.length+step)%items.length]
   focusWord(next)
   const rect=next.getBoundingClientRect()
   if(rect.top<83||rect.bottom>innerHeight-10)next.scrollIntoView({block:'center'})
   return
  }
 }
 if((e.key==='Enter'||e.key===' ')&&el.matches('[data-plate]')){e.preventDefault();expandImage(el);return}
 if(el.closest('input,select,button,[contenteditable],textarea'))return
 if(e.key==='/'){e.preventDefault();search.focus();search.select()}
 if(e.key==='Escape'&&!searchBox.hidden)closeSearch()
}
function initReader(){
 const chapter=here.cid
 if(chapter){
  for(let el of $$('.reading[id]',main)){
   let z=L[el.id]
   el.setAttribute('aria-label',z[2])
  }
 }
 for(let t of $$('.prose table',main))if(!t.closest('.scroll-table')){
  let shell=document.createElement('div');shell.className='scroll-table';t.before(shell);shell.append(t)
 }
 for(let b of $$('details',main))b.addEventListener('toggle',()=>{if(b.open||here.mode==='cap-nhat')readScroll()})
 prepareAssets();restoreTests();watchActivity();bindRead()
}
async function route(event){
 const saved=oldFrame(event)
 let token=++serial,next=readLocation()
 if(saved&&['tiep','tro-lai'].includes(next.path[0])&&has(C,saved.cid)&&has(VIEWS,saved.mode)&&saved.k===saved.cid[0]){
  Object.assign(next,{mode:saved.mode,k:saved.k,cid:saved.cid,id:saved.id||''})
 }
 clearTimeout(frameTimer);boundHash=null
 let change=!(next.mode===here.mode&&next.cid===here.cid&&next.k===here.k&&ready&&(here.cid||here.mode==='sach'))
 closeSearch(true)
 if(lightbox.open)lightbox.close()
 if(!change){
  here=next;positionView(saved,next.id,next.offset)
  main.focus({preventScroll:true})
  return
 }
 rememberSpot()
 ready=false;openings=null
 for(let f of disposes.splice(0))try{f()}catch{}
 clearTimeout(navPulse)
 active='';positions=[];elements=[];pageArt=emptyObj();checks=emptyObj()
 here=next
 const {mode,k,cid,id,offset,path}=here
 if(!k||hasLookup(k))renderRail(mode,k,cid)
 let after=()=>{}
 main.className='view-'+(has(VIEWS,mode)?mode:'other')
 main.setAttribute('aria-busy','true')
 main.innerHTML='<div class="loading" role="status">Đang mở bài…</div>'
 let title='',content=''
 try{
  if(mode==='sach'&&k||cid){
   let [entry]=await Promise.all([loadPart(cid||k),lookupData(k)])
   if(token!==serial)return
   renderRail(mode,k,cid)
   title=cid?C[cid].title:B[k].vi
   content=cid?chapterPage(cid,mode,entry.body[mode]):bookPage(k,entry.body.sach)
   pageArt=entry.art||emptyObj()
   if(mode==='thu')checks=entry.answers||emptyObj()
  }else if(mode==='cap-nhat'){
   await lookupData(k)
   if(token!==serial)return
   renderRail(mode,k,'')
   title='Đọc sâu · '+B[k].short
   content=deepIndex(k,path[2])
  }else if(mode==='tu-sach'){
   title='Tủ sách';content=home()
  }else if(mode==='colab'){
   title='Thực hành trên Colab';content=colabShelf(path[1])
  }else if(mode==='tien-do'){
   title='Tiến độ';content=progressScreen()
  }else{
   ;[title,content,after]=await getExtra(path)
   if(token!==serial)return
  }
  document.title=title+' · Sổ học tin sinh'
  main.innerHTML=content
  main.removeAttribute('aria-busy')
  if(after)after()
  initReader()
  ready=true
  positionView(saved,id,offset)
  main.focus({preventScroll:true})
 }catch(error){
  if(token!==serial)return
  console.error(error)
  renderRail('tu-sach','','')
  main.removeAttribute('aria-busy')
  main.innerHTML=hero('Sổ học tin sinh','Chưa mở được bài này',error.message)+'<div class="inline-tools">'+action('retryPage','Thử lại','','inline-control')+link('tu-sach','Trở về tủ sách')+'</div>'
 }
}
on.retryPage=()=>route()
document.addEventListener('keydown',contentsKeyboard)
document.addEventListener('change',e=>{
 let t=e.target
 if(t.id==='doi-sach')navigate('sach/'+t.value)
 if(t.id==='ma-thuc-hanh'&&has(C,t.value)){
  $('.colab-shelf .storage-warning')?.remove()
  byId('bai-thuc-hanh').innerHTML=colabPanel(t.value)
  try{history.replaceState(null,'','#colab/'+t.value)}catch{}
 }
 if(t.id==='tien-do-cu')importFile(t)
 if(t.matches('[data-qid] input[type="radio"]'))markQuiz(t)
})
document.addEventListener('click',e=>{
 if(e.defaultPrevented)return
 let el=e.target.closest('a,button,[data-plate],.type-words[data-at]')
 if(!el)return
 if(el.matches('.type-words')){
  if(window.getSelection()?.isCollapsed!==false)inspectWord(el)
  return
 }
 if(el.dataset.plate){expandImage(el);return}
 if(el.dataset.act){on[el.dataset.act]?.(el.dataset.val,el);return}
 const href=el.getAttribute('href')
 if(href==='#van-ban'){e.preventDefault();main.focus();return}
 if(href?.startsWith('#')&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  navigate(href.slice(1))
 }
})
if('scrollRestoration'in history)history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
window.addEventListener('DOMContentLoaded',route,{once:true})
