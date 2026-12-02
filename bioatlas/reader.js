(() => {
'use strict';
const $ = id => document.getElementById(id);
const root = $('reading-room');
const total = 1152, edition = 'biostar-2024-08-02', fingerprint = '87e30331a974baaeaba29ecacc1b6b8c';
const prefsKey = 'bioatlas.biostar.reader.v1';
let prefs = {};
try { prefs = JSON.parse(localStorage.getItem(prefsKey)) || {}; } catch {}
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const valid = n => Number.isInteger(n) && n >= 1 && n <= total;
const pageFromHash = () => Number(location.hash.match(/^#p=(\d+)$/)?.[1]);
let current = valid(pageFromHash()) ? pageFromHash() : valid(prefs.page) ? prefs.page : 1;
let state = { notes:{}, vi:{}, marks:{} }, scope = 'page', busy = false, viewText = false;
let enDoc, viDoc, blocks = [], revision = 0, auto = false, engine, viTask, enTask;
let db, library, initialized = false;
const say = s => { $('status').textContent = s; };
const engineSay = s => { $('engine-status').textContent = s; };
function savePrefs() { try { localStorage.setItem(prefsKey, JSON.stringify(prefs)); } catch { say('Trình duyệt chưa lưu được vị trí.'); } }
function openDatabase() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open('bioatlas-reader-2024',1);
    request.onupgradeneeded = () => request.result.createObjectStore('local');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function entry(key, value) {
  if (!db) return Promise.resolve(undefined);
  return new Promise((resolve,reject) => {
    const tx = db.transaction('local', value === undefined ? 'readonly' : 'readwrite');
    const table = tx.objectStore('local');
    const r = value === undefined ? table.get(key) : table.put(value,key);
    tx.oncomplete = () => resolve(r.result);
    tx.onabort = tx.onerror = () => reject(tx.error || r.error);
  });
}
function persist() {
  if (!db) { say('Phiên này chỉ lưu tạm. Dùng “Xuất ghi chú & bản Việt” để giữ dữ liệu.'); return Promise.resolve(false); }
  return entry('study',state).then(()=>true).catch(()=>{say('Bộ nhớ chưa lưu được. Hãy xuất bản sao lưu.');return false;});
}
const make = (tag,s) => { const e=document.createElement(tag);if(s!==undefined)e.textContent=s;return e; };
const plain = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');
const front = {page:1,title:'Bìa & mục lục',children:[{page:1,title:'Bìa sách'},{page:2,title:'Mục lục bản in'}]};
const parts = [front,...readerBook.outline];
const context = () => {
  const part = parts.filter(x=>x.page<=current).at(-1);
  return {part,chapter:part.children.filter(x=>x.page<=current).at(-1)};
};
const chapterGuide = p => readerBook.chapters[String(p)] || {};
const partLabel = p => p===front ? front.title : p.title;
function jumpLink(page,title,selected=false) {
  const link=make('a',title);link.href='#p='+page;
  if(selected)link.setAttribute('aria-current','page');
  link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();go(page);}};
  return link;
}
function drawToc() {
  const box=$('toc-list'),query=plain($('toc-search').value.trim()),{part,chapter}=context();
  const openParts = new Set([...box.querySelectorAll('details[open]')].map(e=>Number(e.dataset.page)));
  const frag=document.createDocumentFragment();
  for(const item of parts) {
    const groupMatch=plain(partLabel(item)+' '+(readerBook.guides.parts[item.page]?.title||'')).includes(query);
    const children=item.children.filter(c=>groupMatch || plain(c.title+' '+(chapterGuide(c.page).title||'')).includes(query));
    if(!groupMatch&&!children.length)continue;
    const group=make('details');group.dataset.page=item.page;group.open=!!query || item===part || openParts.has(item.page);
    group.append(make('summary',partLabel(item)),jumpLink(item.page,'Mở phần · tr. '+item.page,item===part&&!chapter));
    for(const c of children)group.append(jumpLink(c.page,c.title+' · '+c.page,c===chapter));
    frag.append(group);
  }
  box.replaceChildren(frag);
  if(!box.children.length)box.textContent='Chưa tìm thấy chương phù hợp.';
  const marks=$('marks-list');marks.replaceChildren();
  const nums=Object.keys(state.marks).map(Number).filter(valid).sort((a,b)=>a-b);
  for(const n of nums)marks.append(jumpLink(n,'Trang '+n,n===current));
  if(!nums.length)marks.textContent='Chưa có trang đánh dấu.';
  $('bookmark').setAttribute('aria-pressed',String(!!state.marks[current]));
  $('bookmark').textContent=state.marks[current]?'Đã đánh dấu ✓':'Đánh dấu trang';
}
const noteKey = () => scope==='page' ? 'p'+current : 'c'+(context().chapter?.page || context().part.page);
function showNote(){
  $('scope-page').setAttribute('aria-pressed',String(scope==='page'));$('scope-chapter').setAttribute('aria-pressed',String(scope==='chapter'));
  $('note-label').textContent=scope==='page'?'Ghi chú trang '+current:'Ghi chú chung · '+(context().chapter?.title||context().part.title);
  $('note-field').value=state.notes[noteKey()]||'';$('note-status').textContent='';
}
function chips(id,terms,interactive=false){
  const lane=$(id);lane.replaceChildren();
  for(const term of terms) {
    const chip=make(interactive?'button':'span',term);
    if(interactive)chip.onclick=()=>{viewText=true;displayEnglish();const target=[...$('en-text').querySelectorAll('strong')].find(el=>el.textContent.trim().includes(term));if(target){target.classList.add('rd-found');target.scrollIntoView({block:'nearest'});setTimeout(()=>target.classList.remove('rd-found'),1600);}};
    lane.append(chip);
  }
}
function drawGuide(){
  const {part,chapter}=context(),page=readerBook.guides.pages[current],cg=chapter?chapterGuide(chapter.page):{},pg=readerBook.guides.parts[part.page]||{};
  const g=page || (cg.note?cg:null) || pg;
  $('part-label').textContent=partLabel(part);$('chapter-label').textContent=chapter?.title || part.title;
  $('folio').textContent='Tr. '+current;
  $('guide-scope').textContent=(page?'Theo trang':cg.note?'Theo chương':pg.note?'Theo phần':'Phần đầu sách')+' · BioAtlas';
  $('guide-title').textContent=g.title || cg.title || (page?'Câu hỏi cho trang '+current:'Định hướng đọc');
  $('guide-note').textContent=g.note || 'Dùng mục lục để tìm một chương và đánh dấu điểm bạn muốn quay lại.';
  chips('guide-terms',g.keywords||[]);showNote();
}
function pdfjs(){
  if(!library)library=import('./vendor/pdfjs/pdf.min.mjs').then(m=>{m.GlobalWorkerOptions.workerSrc=new URL('vendor/pdfjs/pdf.worker.min.mjs',document.baseURI).href;return m;}).catch(e=>{library=null;throw e;});
  return library;
}
async function readPDF(blob,language){
  const m=await pdfjs(), doc=await m.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,useSystemFonts:true,useWasm:false}).promise;
  if(doc.numPages!==total || (language==='en' && doc.fingerprints[0]!==fingerprint)){
    await doc.destroy();throw Error(language==='en'?'Cần đúng The Biostar Handbook, bản 02.08.2024, 1.152 trang.':'PDF tiếng Việt cần có 1.152 trang cùng thứ tự với bản Anh.');
  }
  return doc;
}
async function paint(doc,num,canvas,which,token) {
  const page=await doc.getPage(num);if(token!==revision)return null;
  const base=page.getViewport({scale:1});
  const visible=canvas.closest('article').clientWidth || Math.max(340,Math.min(800,window.innerWidth*.43));
  const scale=clamp((visible-20)*Math.min(2,window.devicePixelRatio||1.5)/base.width,1.35,2.8);
  const viewport=page.getViewport({scale}), temp=make('canvas');temp.width=Math.ceil(viewport.width);temp.height=Math.ceil(viewport.height);
  const job=page.render({canvasContext:temp.getContext('2d'),viewport});
  if(which==='en')enTask=job;else viTask=job;
  await job.promise;
  if(token!==revision)return null;
  canvas.width=temp.width;canvas.height=temp.height;canvas.getContext('2d').drawImage(temp,0,0);return page;
}
function pageBlocks(page,content){
  const rows=[];let line=null;
  for(const item of content.items){
    if(typeof item.str!=='string')continue;
    const y=item.transform[5],x=item.transform[4],size=Math.max(1,Math.abs(item.height||item.transform[0]));
    if(!line||Math.abs(y-line.y)>Math.max(2.4,size*.42)){
      line={y,x,size,runs:[],code:false};rows.push(line);
    }
    let font;try{if(page.commonObjs.has(item.fontName))font=page.commonObjs.get(item.fontName);}catch{}
    const family=[font?.name,content.styles[item.fontName]?.fontFamily,item.fontName].join(' ');
    const code=!!font?.isMonospace || /mono|courier|typewriter|inconsolata/i.test(family);
    const bold=!!(font?.bold||font?.black)||/bold|semibold|demi|heavy|black|cmbx|ecbx/i.test(family);
    const prior=line.runs.at(-1), gap=prior?x-prior.end:0;
    const space=prior && gap>size*.12 && !/\s$/.test(prior.text) && !/^\s/.test(item.str)?' ':'';
    line.runs.push({text:space+item.str,bold,code,end:x+item.width});
  }
  const groups=[];let previous;
  for(const row of rows){
    const raw=row.runs.map(x=>x.text).join('').trim();if(!raw)continue;
    row.code=row.runs.filter(x=>x.code).reduce((n,x)=>n+x.text.trim().length,0) / raw.length > .80;
    const boldLine=row.runs.filter(x=>x.text.trim()).every(x=>x.bold);
    const separate=!previous || row.code || previous.code || boldLine || previous.boldLine || Math.abs(row.y-previous.y)>row.size*1.62 || Math.abs(row.size-previous.size)>1.5 || Math.abs(row.x-previous.x)>row.size*2;
    if(separate)groups.push({runs:[],code:row.code});
    const g=groups.at(-1);if(g.runs.length)g.runs.push({text:' ',bold:false});
    g.runs.push(...row.runs);previous={...row,boldLine};
  }
  return groups.map(g=>({...g,text:g.runs.map(x=>x.text).join('').trim()}));
}
function displayEnglish(){
  $('text-mode').setAttribute('aria-pressed',String(viewText));
  $('page-canvas').hidden=!enDoc || viewText || !$('page-canvas').dataset.ready;
  $('en-text').hidden=!enDoc||!viewText;
  $('page-window').hidden=$('page-canvas').hidden;$('zoom-page').disabled=!enDoc||viewText;
}
function showBlocks(){
  const frag=document.createDocumentFragment(),terms=new Set();
  for(const b of blocks){
    const p=make(b.code?'pre':'p');
    for(const r of b.runs){if(r.bold&&r.text.trim()){p.append(make('strong',r.text));const t=r.text.trim();if(t.length>1)terms.add(t);}else if(r.code)p.append(make('code',r.text));else p.append(document.createTextNode(r.text));}
    frag.append(p);
  }
  $('en-text').replaceChildren(frag);if(!blocks.length)$('en-text').textContent='Trang này không có lớp chữ đọc được.';
  chips('pdf-terms',[...terms],true);
  if(!terms.size)$('pdf-terms').textContent='Trang này không có chữ đậm nhận diện được.';
}
function displayVI(){
  const datum=state.vi[current];$('vi-text').replaceChildren();$('vi-canvas').hidden=true;
  if(datum){
    $('vi-source').textContent=datum.source;
    for(const str of datum.text.split(/\n\s*\n/)){
      const heading=/^\d+(?:\.\d+)+\s/.test(str) && str.length<110;
      $('vi-text').append(make(heading?'h4':'p',str));
    }
  }else if(viDoc){$('vi-source').textContent='PDF cá nhân';$('vi-canvas').hidden=false;}
  else{
    $('vi-source').textContent='';const p=make('p',enDoc?'Dịch phần chữ của trang này trên thiết bị, hoặc nhập bản Việt đã chuẩn bị.':'Nhập bản Việt riêng, hoặc mở PDF tiếng Anh để dịch từng trang trên thiết bị.');$('vi-text').append(p);
  }
  $('edit-vi').textContent=datum?'Sửa bản Việt':'Soạn bản Việt';
  $('translate').disabled=!blocks.length || busy || !initialized;
  $('translate').hidden=!!datum || !!viDoc || busy;$('stop-translation').hidden=!busy;$('auto-translate').parentElement.hidden=!enDoc;
}
async function render(){
  const token=++revision,num=current;
  enTask?.cancel();viTask?.cancel();blocks=[];$('vi-editor').hidden=true;
  $('page-number').value=num;$('prev').disabled=num===1;$('next').disabled=num===total;$('end-prev').disabled=num===1;$('end-next').disabled=num===total;
  $('text-mode').disabled=!enDoc;$('en-empty').hidden=!!enDoc;$('en-text').replaceChildren();delete $('page-canvas').dataset.ready;
  drawToc();drawGuide();displayEnglish();displayVI();engineSay('');
  $('pdf-terms').textContent=enDoc?'Đang đọc lớp chữ…':'Mở PDF để xem chữ in đậm của trang.';
  if(viDoc&&!state.vi[num])paint(viDoc,num,$('vi-canvas'),'vi',token).catch(e=>{if(token===revision)say('Chưa hiển thị được trang PDF tiếng Việt.');});
  if(!enDoc)return;
  try{
    const page=await paint(enDoc,num,$('page-canvas'),'en',token);
    if(!page||token!==revision)return;
    $('page-canvas').dataset.ready='yes';displayEnglish();
    const content=await page.getTextContent();if(token!==revision)return;
    blocks=pageBlocks(page,content);showBlocks();displayVI();
    if(auto && !state.vi[num]&&!viDoc && !busy && blocks.length)await translate(false);
  }catch(e){if(token===revision)say('Chưa đọc được trang này. Hãy mở lại PDF.');}
}
function go(n,hash=true){
  if(!valid(n))return;
  current=n;prefs.page=n;savePrefs();if(hash)history.replaceState(null,'','#p='+n);
  say('');render();
}
window.addEventListener('hashchange',()=>{const n=pageFromHash();if(valid(n)&&n!==current)go(n,false);});
$('page-form').onsubmit=e=>{e.preventDefault();go(Number($('page-number').value));};
$('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);
$('toc-search').oninput=drawToc;$('bookmark').onclick=()=>{if(state.marks[current])delete state.marks[current];else state.marks[current]=true;persist();drawToc();};
$('scope-page').onclick=()=>{scope='page';showNote();};$('scope-chapter').onclick=()=>{scope='chapter';showNote();};
$('note-field').oninput=async()=>{const key=noteKey(),val=$('note-field').value;state.notes[key]=val;const ok=await persist();if(key===noteKey()&&val===$('note-field').value)$('note-status').textContent=ok?'Đã lưu trên máy.':'Đang giữ trong phiên này.';};
$('text-mode').onclick=()=>{viewText=!viewText;displayEnglish();};
$('edit-vi').onclick=()=>{$('vi-editor').hidden=false;$('vi-draft').value=state.vi[current]?.text||'';$('vi-draft').focus();};
$('cancel-vi').onclick=()=>{$('vi-editor').hidden=true;};
$('save-vi').onclick=async()=>{
  const val=$('vi-draft').value.trim(),num=current;if(!val)return;
  $('save-vi').disabled=true;state.vi[num]={text:val,source:'Bản tự biên tập'};
  const ok=await persist();$('save-vi').disabled=false;
  if(current===num){$('vi-editor').hidden=true;displayVI();if(ok)say('Đã lưu bản Việt trang '+num+'.');}
};
function setToc(open,save=false){root.classList.toggle('toc-hidden',!open);$('toggle-toc').setAttribute('aria-expanded',String(open));if(save){prefs.toc=open;savePrefs();}}
$('toggle-toc').onclick=()=>setToc(root.classList.contains('toc-hidden'),true);
setToc(typeof prefs.toc==='boolean'?prefs.toc:innerWidth>1050);
const divider=root.querySelector('.rd-divider');
function setWidth(v){const x=Math.round(clamp(v,160,440));root.style.setProperty('--toc-width',x+'px');divider.setAttribute('aria-valuenow',x);prefs.width=x;}
setWidth(Number(prefs.width)||238);
divider.onpointerdown=e=>{divider.setPointerCapture(e.pointerId);};
divider.onpointermove=e=>{if(divider.hasPointerCapture(e.pointerId))setWidth(e.clientX-root.querySelector('.rd-layout').getBoundingClientRect().left);};
divider.onpointerup=e=>{divider.releasePointerCapture(e.pointerId);savePrefs();};
divider.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();setWidth(e.key==='Home'?160:e.key==='End'?440:prefs.width+(e.key==='ArrowRight'?12:-12));savePrefs();};
for(const lang of ['en','vi'])$('tab-'+lang).onclick=()=>{for(const l of ['en','vi']){root.classList.toggle('mobile-'+l,l===lang);$('tab-'+l).setAttribute('aria-pressed',String(l===lang));}};

let workerMode=false,activeTranslation;
function interruptible(promise,signal){
  return new Promise((resolve,reject)=>{
    const abort=()=>reject(new DOMException('Đã dừng dịch.','AbortError'));
    if(signal.aborted){abort();return;}
    signal.addEventListener('abort',abort,{once:true});
    Promise.resolve(promise).then(resolve,reject).finally(()=>signal.removeEventListener('abort',abort));
  });
}
$('stop-translation').onclick=()=>{auto=false;$('auto-translate').checked=false;activeTranslation?.abort();engine?.stop?.();};
$('auto-translate').onchange=()=>{auto=$('auto-translate').checked;};
async function prepareEngine(signal){
  if(engine)return engine;
  if(!workerMode && window.Translator){
    const options={sourceLanguage:'en',targetLanguage:'vi'};
    try{
      const available=await interruptible(Translator.availability(options),signal);
      if(available!=='unavailable'){
        engineSay(available==='available'?'Đang mở bộ dịch của trình duyệt…':'Trình duyệt đang chuẩn bị gói Anh–Việt. Lần đầu có thể mất vài phút.');
        const translator=await interruptible(Translator.create({...options,signal,monitor(m){m.addEventListener('downloadprogress',e=>engineSay('Đang tải gói ngôn ngữ · '+Math.round(e.loaded*100)+'%'));}}),signal);
        return engine={name:'Dịch máy · trình duyệt',run:(s,signal)=>translator.translate(s,{signal})};
      }
    }catch{if(signal.aborted)throw new DOMException('Đã dừng dịch.','AbortError');}
  }
  if(!workerMode){
    workerMode=true;$('translate').textContent='Tải mô hình và dịch';
    throw Error('Có thể tải mô hình Anh–Việt để dịch trên máy. Lần đầu cần mạng và dung lượng trống. Bấm “Tải mô hình và dịch” để tiếp tục.');
  }
  const worker=new Worker('reader-translate.js',{type:'module'});let nextId=0;
  const waiting=new Map();
  const shutdown=error=>{engine=null;worker.terminate();for(const request of waiting.values())request.reject(error);waiting.clear();};
  worker.onerror=()=>shutdown(Error('Không khởi động được mô hình. Kiểm tra mạng hoặc nhập bản Việt riêng.'));
  worker.onmessage=e=>{
    const m=e.data;
    if(m.progress!==undefined){engineSay('Đang tải mô hình · '+m.progress);return;}
    const cb=waiting.get(m.id);if(!cb)return;waiting.delete(m.id);
    if(m.error){cb.reject(Error(m.error));shutdown(Error(m.error));}else cb.resolve(m.result);
  };
  return engine={name:'Dịch máy · OPUS-MT',stop:()=>shutdown(new DOMException('Đã dừng dịch.','AbortError')),run(text){return new Promise((resolve,reject)=>{const id=++nextId;waiting.set(id,{resolve,reject});worker.postMessage({id,text});});}};
}
function segments(text){
  const result=[];let pending='';
  const words=text.split(/\s+/);
  for(const word of words){
    if(pending && (pending.length+word.length>390 || (pending.length>160&&/[.!?]$/.test(pending)))){result.push(pending);pending='';}
    pending+=(pending?' ':'')+word;
  }
  if(pending)result.push(pending);return result;
}
async function translate(byUser){
  if(busy||!blocks.length||state.vi[current])return;
  const n=current, token=revision, input=blocks,controller=new AbortController(),signal=controller.signal;
  activeTranslation=controller;busy=true;displayVI();engineSay('Đang kiểm tra bộ dịch Anh–Việt trên máy…');
  try{
    const api=await interruptible(prepareEngine(signal),signal);
    const results=[];
    for(let i=0;i<input.length;i++){
      if(token!==revision)return;
      engineSay('Đang dịch trang '+n+' · đoạn '+(i+1)+'/'+input.length);
      const block=input[i];
      if(block.code||!/[A-Za-z]{2}/.test(block.text)||/^https?:\/\/\S+$/.test(block.text)){results.push(block.text);continue;}
      const chunks=[];
      const pieces=[];
      for(const r of block.runs){
        const literal=!!r.code||/^\s*https?:\/\/\S+\s*$/.test(r.text);
        if(pieces.length && pieces.at(-1).literal===literal)pieces.at(-1).text+=r.text;else pieces.push({literal,text:r.text});
      }
      for(const piece of pieces){
        if(piece.literal||!piece.text.trim()){chunks.push(piece.text);continue;}
        for(const segment of segments(piece.text.trim())){
        if(token!==revision)return;
        const translated=await interruptible(api.run(segment,signal),signal);
        if(!translated?.trim())throw Error('Một đoạn chưa dịch được. Bạn có thể chạy lại trang này.');
        chunks.push(translated.trim());
        }
      }
      results.push(chunks.join(' '));
    }
    if(token===revision&&!state.vi[n]){
      state.vi[n]={text:results.join('\n\n'),source:api.name};await persist();engineSay('Đã dịch phần chữ của trang '+n+'.');
    }
  }catch(e){if(e.name==='AbortError'){engineSay('Đã dừng dịch.');if(!engine){workerMode=true;$('translate').textContent='Tải mô hình và dịch';}}else if(token===revision)engineSay(e.message||'Chưa thể chạy bản dịch trên máy.');}
  finally{
    activeTranslation=null;busy=false;displayVI();
    if(token!==revision && auto && blocks.length && !state.vi[current]&&!viDoc)translate(false);
  }
}
$('translate').onclick=()=>translate(true);
function validateVi(obj){
  if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.keys(obj).length>total)throw Error('Danh sách trang không hợp lệ.');
  const copy={};
  for(const [s,v] of Object.entries(obj)){
    const n=Number(s);if(!valid(n)||String(n)!==s||typeof v!=='string'||!v.trim()||v.length>300000)throw Error('Bản Việt có trang không hợp lệ.');
    copy[n]={text:v,source:'Bản Việt đã nhập'};
  }
  return copy;
}
function backupPayload(){return {format:'bioatlas-reader-backup-v1',edition,notes:state.notes,marks:state.marks,pages:Object.fromEntries(Object.entries(state.vi).map(([k,v])=>[k,v.text])),page:current};}
$('backup').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(backupPayload(),null,2)],{type:'application/json'}));
 const a=make('a');a.href=url;a.download='Biostar-so-doc.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);};
const signUp=[['en','open-en','en-file'],['vi','open-vi','vi-file'],['backup','restore','backup-file']];
for(const [lang,btn,id] of signUp){
  $(btn).onclick=()=>$(id).click();
  $(id).onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{
      await ready;
      if(lang==='en'||(lang==='vi'&&/\.pdf$/i.test(f.name))){
        say('Đang mở PDF…');const doc=await readPDF(f,lang);
        const old=lang==='en'?enDoc:viDoc;if(lang==='en')enDoc=doc;else viDoc=doc;
        await render();if(old)await old.destroy();
        try{if(!db)throw Error();await entry(lang+'-pdf',f);say('Đã mở và lưu PDF trên máy.');}catch{say('Đã mở PDF cho phiên này. Lần sau hãy chọn lại tệp.');}
      }else{
        const data=JSON.parse(await f.text());
        if(data.edition!==edition||data.format!==(lang==='vi'?'bioatlas-vi-v1':'bioatlas-reader-backup-v1'))throw Error('Tệp JSON không đúng định dạng hoặc ấn bản.');
        const imported=validateVi(data.pages);
        if(lang==='backup'){
          const notes={},marks={};
          for(const [k,v] of Object.entries(data.notes||{})){if(!/^[pc]\d+$/.test(k)||!valid(Number(k.slice(1)))||typeof v!=='string')throw Error('Ghi chú trong bản sao lưu không hợp lệ.');notes[k]=v;}
          for(const [k,v] of Object.entries(data.marks||{})){if(!valid(Number(k))||v!==true)throw Error('Dấu trang không hợp lệ.');marks[k]=true;}
          Object.assign(state.notes,notes);Object.assign(state.marks,marks);
        }
        Object.assign(state.vi,imported);const saved=await persist();
        if(lang==='backup' && valid(data.page))go(data.page);else if(lang==='vi'&&!imported[current]&&Object.keys(imported).length)go(Number(Object.keys(imported)[0]));else await render();
        if(saved)say(lang==='vi'?'Đã nhập '+Object.keys(imported).length+' trang tiếng Việt.':'Đã nhập bản sao lưu.');
      }
    }catch(err){say(err.message||'Không đọc được tệp.');}
  };
}
$('jump-notes').onclick=()=>{$('annotation-panel').focus();$('annotation-panel').scrollIntoView({block:'start'});};
$('zoom-page').onclick=()=>{const on=$('page-window').classList.toggle('rd-zoom');$('zoom-page').setAttribute('aria-pressed',String(on));$('zoom-page').textContent=on?'Thu nhỏ':'Phóng to';};
for(const [id,step] of [['end-prev',-1],['end-next',1]])$(id).onclick=()=>{go(current+step);root.querySelector('.rd-toolbar').scrollIntoView({block:'start'});};
const ready=(async()=>{
  try{db=await openDatabase();state=(await entry('study'))||state;}catch{say('Bộ nhớ riêng chưa khả dụng. Có thể xuất sổ đọc để lưu.');}
  if(db){
    for(const lang of ['en','vi']){
      try{const blob=await entry(lang+'-pdf');if(blob){const doc=await readPDF(blob,lang);if(lang==='en')enDoc=doc;else viDoc=doc;}}catch{say('Hãy chọn lại PDF đã dùng lần trước.');}
    }
  }
  initialized=true;await render();
})();
})();

