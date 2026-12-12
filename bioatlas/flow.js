(() => {
'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text='')=>{const node=document.createElement(tag);node.textContent=text;return node;};
const {books,units}=flowData;
const bookName={hb:'Handbook',sh:'Art of Scripting',rna:'RNA-Seq by Example',case:'Coronavirus Genome Analysis'};
const indexByBook=Object.fromEntries(Object.keys(books).map(book=>[book,[]]));
units.forEach((u,i)=>{for(let p=u.start;p<=u.end;p++)indexByBook[u.book][p]=i;});
let prefs={};
try{prefs=JSON.parse(localStorage.getItem('bioatlas-four-books.v1'))||{};}catch{}
const completed=new Set(Array.isArray(prefs.completed)?prefs.completed:[]);
const notes=prefs.notes&&typeof prefs.notes==='object'?prefs.notes:{};
let unitIndex=0,page=units[0].start,revision=0,renderTask=null,zoom=false;
const documents=new Map(),pending=new Map(),known=new Set();
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');
const loc=(book,n)=>Number.isInteger(Number(n))?indexByBook[book]?.[Number(n)]:undefined;
let msgTimer;
function tell(text){$('message').textContent=text;$('message').hidden=false;clearTimeout(msgTimer);msgTimer=setTimeout(()=>{$('message').hidden=true;},7000);}
function save(){
  try{localStorage.setItem('bioatlas-four-books.v1',JSON.stringify({book:units[unitIndex].book,page,completed:[...completed],notes}));return true;}
  catch{return false;}
}
function decodeHash(){const m=location.hash.match(/^#(hb|sh|rna|case)-(\d+)$/);return m&&loc(m[1],m[2])!==undefined?[m[1],Number(m[2])]:null;}
function initial(){
  const fromUrl=decodeHash();if(fromUrl)return fromUrl;
  if(loc(prefs.book,prefs.page)!==undefined)return [prefs.book,Number(prefs.page)];
  try{const p=JSON.parse(localStorage.getItem('bioatlas.biostar.reader.v1')||'{}').page;if(loc('hb',p)!==undefined)return ['hb',Number(p)];}catch{}
  return [units[0].book,units[0].start];
}
function currentHash(){return '#'+units[unitIndex].book+'-'+page;}
function navigate(book,n,{chapter=false,historyMode='replace',initialView=false}={}){
  const idx=loc(book,n);if(idx===undefined){tell('Số trang nằm ngoài ấn bản này.');return;}
  const changed=idx!==unitIndex||initialView;unitIndex=idx;page=Number(n);
  if(historyMode!=='none' && location.hash!==currentHash())history[historyMode==='push'?'pushState':'replaceState'](null,'',currentHash());
  save();draw(changed);
  if(chapter){if(innerWidth<=950)$('syllabus').open=false;$('lesson').scrollIntoView({block:'start'});}
}
function goUnit(idx){if(!units[idx])return;navigate(units[idx].book,units[idx].start,{chapter:true,historyMode:'push'});}
function movePage(dir){
  const u=units[unitIndex],next=page+dir;
  if(next>=u.start && next<=u.end)navigate(u.book,next);
  else {const other=units[unitIndex+dir];if(other)navigate(other.book,dir>0?other.start:other.end);}
}
window.addEventListener('popstate',()=>{const x=decodeHash();if(x)navigate(...x,{historyMode:'none'});});
$('previous-page').onclick=()=>movePage(-1);$('next-page').onclick=()=>movePage(1);
$('previous-unit').onclick=()=>goUnit(unitIndex-1);$('next-unit').onclick=()=>goUnit(unitIndex+1);
$('jump-page').onsubmit=e=>{e.preventDefault();navigate(units[unitIndex].book,Number($('pageno').value));};
function updateProgress(){
  const u=units[unitIndex],done=completed.has(u.id);
  $('complete').setAttribute('aria-pressed',String(done));$('complete').textContent=done?'Đã học mảnh này ✓':'Đánh dấu đã học';
  $('progress').max=units.length;$('progress').value=completed.size;
  $('progress-count').textContent=completed.size+' / '+units.length;
}
$('complete').onclick=()=>{
  const u=units[unitIndex];if(completed.has(u.id))completed.delete(u.id);else completed.add(u.id);
  const ok=save();updateProgress();drawToc();if(!ok)tell('Tiến độ đang được giữ trong phiên này.');
};
$('note').oninput=()=>{notes[units[unitIndex].id]=$('note').value;$('note-status').textContent=save()?'Đã lưu trên máy.':'Đang giữ trong phiên này.';};
function sectionItems(u){return Array.isArray(u.sections)?u.sections:[];}
for(const [id,b] of Object.entries(books)){const opt=el('option',bookName[id]||b.title);opt.value=id;$('bookfilter').append(opt);}
const tocGroup=[],searchIndex=[];
for(const [i,u] of units.entries()){
  const prev=units[i-1];
  tocGroup[i]=prev?.book===u.book&&prev.part===u.part?tocGroup[i-1]:i;
  const c=u.book==='hb'&&typeof readerBook!=='undefined'?readerBook.chapters[u.start]||readerBook.guides.parts[u.start]:null;
  const lesson=typeof flowLesson==='function'?flowLesson(u.book,u.start,u):null;
  searchIndex[i]=norm([bookName[u.book],u.title,u.part,u.vi,c?.title,lesson?.title,...(c?.keywords||[]),u.why].filter(Boolean).join(' '));
}
let openToc=new Set();
function tocButton(text,book,n,active=false){
  const b=el('button',text);b.type='button';if(active)b.setAttribute('aria-current','page');b.onclick=()=>navigate(book,n,{chapter:true,historyMode:'push'});return b;
}
function drawToc(){
  const parent=$('toc'),q=norm($('search').value.trim()),filter=$('bookfilter').value;
  const scrollBox=parent.closest('.toc-inner'),scroll=scrollBox.scrollTop;
  [...parent.children].forEach(group=>{if(group.open)openToc.add(group.dataset.key);else openToc.delete(group.dataset.key);});
  const groups=new Map();let found=0;
  units.forEach((u,i)=>{
    if(filter && filter!==u.book)return;
    const matches=sectionItems(u).filter(([p,t])=>q&&(norm(t).includes(q)||String(p)===q));
    const pageMatch=/^\d+$/.test(q)&&Number(q)>=u.start&&Number(q)<=u.end;
    if(q&&!pageMatch&&!searchIndex[i].includes(q)&&!matches.length)return;
    const key=String(tocGroup[i]), label=bookName[u.book]+' · '+(u.part||'Nội dung');let group=groups.get(key);
    if(!group){group=el('details');group.dataset.key=key;group.open=openToc.has(key)||!!q;group.append(el('summary',label));groups.set(key,group);}
    if(i===unitIndex)group.open=true;
    group.append(tocButton((completed.has(u.id)?'✓ ':'')+u.title+' · '+u.start+'–'+u.end,u.book,pageMatch?Number(q):u.start,i===unitIndex));
    for(const [p,t] of matches)group.append(tocButton('↳ '+t+' · '+p,u.book,p));
    found++;
  });
  parent.replaceChildren(...groups.values());scrollBox.scrollTop=scroll;
  $('toc-count').textContent=found?found+' mảnh'+(filter?' · '+bookName[filter]:' trong lộ trình'):'Chưa có mục phù hợp.';
}
$('search').oninput=drawToc;$('bookfilter').onchange=drawToc;
$('syllabus').open=innerWidth>950;
function studyText(container,title,text){
  if(!text)return;
  if(title)container.append(el('h4',title));
  const p=el('p',Array.isArray(text)?text.join('\n'):String(text));container.append(p);
}
function guide(u){
  const data=typeof flowLesson==='function'?(flowLesson(u.book,page,u)||{}):{};
  const box=$('teach');box.replaceChildren();
  $('teach-title').textContent=data.title||'Đọc cùng chương này';
  if(data.source)box.append(el('small',data.source));
  studyText(box,'',data.intro);
  studyText(box,'Hiểu cơ chế',data.explain);
  const facts=u.book==='hb'?window.BioChapters?.[u.start]:null;
  if(facts){studyText(box,'Khái niệm của chương',facts.concept);studyText(box,'Điểm dễ nhầm',facts.pitfall);}
  studyText(box,'Theo một ví dụ',data.example);
  studyText(box,'Chuẩn bị',data.setup);
  studyText(box,'Tự kiểm tra',data.practice);
  if(data.answer){const d=el('details');d.append(el('summary','Đối chiếu cách giải'));studyText(d,'',data.answer);box.append(d);}
  const worked=window.flowWorked?.(u.book,page);
  if(worked){
    const d=el('details');d.append(el('summary','Bài giải mẫu BioAtlas · '+worked.title));
    studyText(d,'Đề bài',worked.question);
    const solution=el('details');solution.append(el('summary','Xem lời giải'));studyText(solution,'',worked.answer);d.append(solution);
    if(worked.source)d.append(el('small',worked.source));box.append(d);
  }
  studyText(box,'Dùng AI để tự học',data.ai);
  if(!data.intro&&!data.explain&&!data.practice)studyText(box,'',u.why);
  const annotations=u.book==='hb'&&typeof readerBook!=='undefined'?readerBook.guides.pages[page]||readerBook.chapters[u.start]:null;
  if(annotations?.note && annotations.note!==data.intro){const d=el('details');d.append(el('summary','Chú thích BioAtlas'));studyText(d,'',annotations.note);box.append(d);}
  $('alt-title').textContent=data.title&&data.title!==u.title?data.title:'';
}
function routeContext(u){
  const box=$('detour');box.replaceChildren();
  function routeLink(unit,caption){if(!unit)return;const a=el('a',caption);a.href='#'+unit.book+'-'+unit.start;a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();navigate(unit.book,unit.start,{chapter:true,historyMode:'push'});};box.append(a);}
  if(u.kind==='front'){
    const first=units.find(v=>v.book===u.book&&v.kind==='chapter');
    if(first){routeLink(first,'Bắt đầu chương 1 · tr. '+first.start);box.append(document.createTextNode('　'));}
  }
  if(u.book!=='hb'){
    const anchor=units[loc('hb',u.anchor)];
    const next=units.slice(unitIndex+1).find(v=>v.book==='hb');
    routeLink(anchor,'Điểm rẽ · Handbook tr. '+u.anchor);if(anchor&&next)box.append(document.createTextNode('　·　'));routeLink(next,'Trở về mạch chính · tr. '+next?.start);
  }else{
    const branch=units.find(v=>v.book!=='hb'&&v.anchor>=u.start&&v.anchor<=u.end);
    if(branch)routeLink(branch,'Mở phần bổ trợ · '+bookName[branch.book]+' tr. '+branch.start);
  }
}
function draw(changed){
  const u=units[unitIndex],book=books[u.book],before=units[unitIndex-1],after=units[unitIndex+1];
  if(changed){
    $('booklabel').textContent=bookName[u.book]||book.title;$('partlabel').textContent=u.part||'';
    $('unitnum').textContent='Mảnh '+(unitIndex+1)+' / '+units.length;$('unit-title').textContent=u.title;
    $('why').textContent=u.why;$('route-type').textContent=u.book==='hb'?'Mạch chính · Handbook':'Đọc bổ trợ · '+bookName[u.book];routeContext(u);
    $('note').value=notes[u.id]||'';$('note-status').textContent='';
    const sections=$('sections');sections.replaceChildren();
    for(const [n,t] of sectionItems(u))sections.append(tocButton(t+' · tr. '+n,u.book,n));
    sections.closest('details').hidden=!sections.childElementCount;
    $('next-label').textContent=after?'Tiếp theo · '+bookName[after.book]+' / '+after.title:'Đã tới cuối lộ trình bốn sách.';
    $('previous-unit').disabled=!before;$('next-unit').disabled=!after;
    drawToc();updateProgress();
    const related=u.kind==='chapter'&&(u.book==='sh'||/quality control|fastq|quality score|command line|unix|shell|experimental design|replicates/i.test(u.title));
    $('lab-zone').open=related;
    $('lab-title').textContent=related?'Thử tương tác cho mảnh này':'Khám phá thêm · 3 bài tương tác tự chọn';
    window.BioLabs?.render($('labs'),{unit:u,page}); 
  }
  window.showFoundation?.(u.book,page,bookName[u.book]);
  guide(u);
  $('sourcebook').textContent=book.title;$('source-range').textContent='Phần đang đọc · tr. '+u.start+'–'+u.end;
  $('pageno').max=book.pages;$('pageno').value=page;$('pagetotal').textContent='/ '+book.pages;
  $('old-reader').hidden=u.book!=='hb';$('old-reader').href='doc-biostar.html#p='+page;
  $('previous-page').disabled=!before&&page===u.start;$('next-page').disabled=!after&&page===u.end;
  $('sheet').scrollTo(0,0);paint();
}
function openDB(name,store){
  return new Promise((resolve,reject)=>{
    if(!window.indexedDB){reject(new Error('no database'));return;}
    const req=indexedDB.open(name,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(store))req.result.createObjectStore(store);};
    req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result);
  });
}
const hbDB=openDB('bioatlas-reader-2024','local').catch(()=>null);
const subDB=openDB('bioatlas-four-books','pdfs').catch(()=>null);
async function pdfStorage(id,value,keysOnly=false){
  const hb=id==='hb',db=await (hb?hbDB:subDB);if(!db){if(value)throw Error('no database');return null;}
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(hb?'local':'pdfs',value?'readwrite':'readonly'),table=tx.objectStore(hb?'local':'pdfs'),key=hb?'en-pdf':id;
    const req=value?table.put(value,key):keysOnly?table.getKey(key):table.get(key);
    tx.oncomplete=()=>resolve(req.result);tx.onerror=tx.onabort=()=>reject(tx.error);
  });
}
let pdfModule;
function getPDFJS(){
  if(!pdfModule)pdfModule=import('./vendor/pdfjs/pdf.min.mjs').then(m=>{
    m.GlobalWorkerOptions.workerSrc=new URL('vendor/pdfjs/pdf.worker.min.mjs',document.baseURI).href;return m;
  }).catch(e=>{pdfModule=null;throw e;});
  return pdfModule;
}
async function parsePDF(file){const m=await getPDFJS();return m.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useWasm:false,useSystemFonts:true}).promise;}
async function loadPDF(id){
  if(documents.has(id))return documents.get(id);
  if(!pending.has(id)){
    pending.set(id,(async()=>{const blob=await pdfStorage(id);if(!blob)return null;const doc=await parsePDF(blob);
      if(documents.has(id)){await doc.destroy();return documents.get(id);}
      if(doc.numPages!==books[id].pages||doc.fingerprints[0]!==books[id].fingerprint){await doc.destroy();return null;}
      known.add(id);documents.set(id,doc);return doc;
    })().finally(()=>pending.delete(id)));
  }
  return pending.get(id);
}
function passages(doc,n,id){window.BioPassages?.show($('flow-passages'),doc,n,id);}
function emptyPDF(u,loading=false){
  $('paper').hidden=true;$('file-empty').hidden=loading;$('sheet').classList.toggle('no-file',!loading);
  $('read-mode').disabled=true;$('empty-title').textContent='Mở '+bookName[u.book];
  $('empty-copy').textContent='Thả '+books[u.book].filename+' để xem trọn trang '+page+', gồm nguyên văn, hình và bảng. Bạn vẫn có thể học với bài dẫn ngay bên dưới.';
}
async function paint(){
  const token=++revision,u=units[unitIndex],n=page;
  renderTask?.cancel();emptyPDF(u,known.has(u.book));$('pdf-status').textContent=known.has(u.book)?'Đang mở trang…':'';
  passages(null,n,u.book);
  try{
    const doc=await loadPDF(u.book);if(token!==revision)return;
    if(!doc){emptyPDF(u);$('pdf-status').textContent='';return;}
    $('sheet').classList.remove('no-file');$('file-empty').hidden=true;$('read-mode').disabled=false;
    passages(doc,n,u.book);$('pdf-status').textContent='Đang mở trang…';
    const pdfPage=await doc.getPage(n);if(token!==revision)return;
    const base=pdfPage.getViewport({scale:1}),width=Math.max(340,Math.min($('sheet').clientWidth,930))*(zoom?1.6:1);
    const vp=pdfPage.getViewport({scale:Math.max(1.15,Math.min(width*Math.min(2,devicePixelRatio||1.5)/base.width,3))});
    const work=el('canvas');work.width=Math.ceil(vp.width);work.height=Math.ceil(vp.height);
    renderTask=pdfPage.render({canvasContext:work.getContext('2d'),viewport:vp});await renderTask.promise;
    if(token!==revision)return;
    const canvas=$('paper');canvas.width=work.width;canvas.height=work.height;canvas.getContext('2d').drawImage(work,0,0);canvas.hidden=false;canvas.dataset.page=n;canvas.dataset.book=u.book;
    $('pdf-status').textContent='';
  }catch(e){if(token!==revision)return;emptyPDF(u);$('pdf-status').textContent='Chưa đọc được PDF. Chọn lại đúng tệp trên thiết bị.';}
}
$('read-mode').onclick=()=>{zoom=!zoom;$('sheet').classList.toggle('zoom',zoom);$('read-mode').setAttribute('aria-pressed',String(zoom));$('read-mode').textContent=zoom?'Thu nhỏ':'Phóng to';paint();};
function filesList(){const list=$('file-list');list.replaceChildren();for(const [id,b] of Object.entries(books)){list.append(el('li',b.title+' · '+b.pages+' trang · '+(known.has(id)?'Đã mở':'Chưa mở')));}}
$('show-files').onclick=()=>{filesList();$('files').showModal();};
$('pick-dialog').onclick=$('pick-inline').onclick=()=>$('inputs').click();
let queue=Promise.resolve();
function acceptFiles(files){
  const incoming=[...files];if(!incoming.length)return;
  queue=queue.then(async()=>{
    const results=[];let update=false;
    for(const f of incoming){
      try{
        tell('Đang nhận diện '+f.name+'…');
        if(!(await f.slice(0,1024).text()).includes('%PDF-'))throw Error('Cần tệp PDF.');
        const doc=await parsePDF(f),key=Object.keys(books).find(k=>books[k].pages===doc.numPages&&books[k].fingerprint===doc.fingerprints[0]);
        if(!key){await doc.destroy();throw Error('PDF khác ấn bản của lộ trình.');}
        const old=documents.get(key);
        if(old){await doc.destroy();}else{documents.set(key,doc);}
        known.add(key);if(key===units[unitIndex].book)update=true;
        try{await pdfStorage(key,f);results.push(bookName[key]+' · đã lưu trên máy');}
        catch{results.push(bookName[key]+' · đã mở cho phiên này');}
      }catch(e){results.push(f.name+' · '+(e.message==='Cần tệp PDF.'||e.message==='PDF khác ấn bản của lộ trình.'?e.message:'Chưa mở được tệp.'));}
    }
    filesList();if(update)paint();tell(results.join(' / '));
  }).catch(()=>tell('Hãy chọn lại PDF từ thiết bị.'));
}
$('inputs').onchange=e=>{acceptFiles(e.target.files);e.target.value='';};
let dragLevel=0;const isFiles=e=>Array.from(e.dataTransfer?.types||[]).includes('Files');
window.addEventListener('dragenter',e=>{if(isFiles(e)){e.preventDefault();dragLevel++;$('drop').hidden=false;}});
window.addEventListener('dragover',e=>{if(isFiles(e)){e.preventDefault();e.dataTransfer.dropEffect='copy';}});
window.addEventListener('dragleave',()=>{if(dragLevel&&!--dragLevel)$('drop').hidden=true;});
window.addEventListener('drop',e=>{dragLevel=0;$('drop').hidden=true;if(!isFiles(e)&&!e.dataTransfer?.files.length)return;e.preventDefault();acceptFiles(e.dataTransfer.files);});
window.addEventListener('blur',()=>{dragLevel=0;$('drop').hidden=true;});
Promise.all(Object.keys(books).map(async id=>{try{if(await pdfStorage(id,undefined,true))known.add(id);}catch{}})).then(filesList);
navigate(...initial(),{initialView:true});
})();
