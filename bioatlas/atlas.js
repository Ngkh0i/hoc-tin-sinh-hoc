(() => {
  'use strict';
  const key = 'bioatlas.v1.learning';
  function demoBranch(slug) {
    return /^(?:nhanh-|vung-|ext_|rt\d|pr\d|st\d|qt\d|sach-[5-9]$)/.test(slug) ||
      ['co-hoi','dich-hoc','thuc-hanh','thu-dau-vao'].includes(slug);
  }
  const routeSlug=location.pathname.split('/').pop().replace(/\.html$/, '');
  if(demoBranch(routeSlug)){
    const intro=document.querySelector('.intro')||document.querySelector('main');
    if(intro){
      const msg=document.createElement('p');msg.className='demo-course-status';
      const badge=document.createElement('strong');badge.textContent='Demo · Chờ thông tin';
      const link=document.createElement('a');link.href='hoc-biostar.html';link.textContent='Vào khóa đang học: Biostar →';
      msg.append(badge,' ',link);intro.append(msg);
    }
  }
  for(const card of document.querySelectorAll('.dircard[href]')){
    const href=card.getAttribute('href').split(/[?#]/)[0];
    if(demoBranch(href.replace(/\.html$/,''))){
      const tag=document.createElement('small');tag.className='demo-card-status';tag.textContent='Demo · Chờ thông tin';card.append(tag);
    }
  }

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  let memory = {resume:null, records:{}, finished:{}};
  let blocked = false;
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '{}');
      if (saved && typeof saved === 'object') {
        memory = {resume:saved.resume || null,records:saved.records || {},finished:saved.finished || {}};
      }
    } catch { blocked = true; }
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(memory)); }
    catch { blocked = true; }
  }
  function toast(message) {
    let el = $('.status');
    if (!el) {el = document.createElement('div');el.className='status';el.setAttribute('role','status');document.body.append(el);}
    el.hidden=false; el.textContent=blocked ? message+' · Chỉ giữ được trong phiên này.' : message;
    clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.hidden=true,3800);
  }
  function validPath(path) { return typeof path === 'string' && /^[a-z0-9-]+\.html(?:#[a-zA-Z0-9_-]+)?$/.test(path); }
  function currentPath(hash) { return location.pathname.split('/').pop().split('?')[0]+'#'+hash; }
  function renderPersonal() {
    const resume=memory.resume;
    if(resume && validPath(resume.path)){
      $$('.resume').forEach(el=>el.href=resume.path);
      $$('[data-resume-title]').forEach(el=>el.textContent=resume.title);
      $$('[data-resume-note]').forEach(el=>el.textContent='Mở lại đúng chặng đã lưu trên trình duyệt này.');
    }
    $$('[data-pin]').forEach(el=>{
      const pinned=resume && resume.path===(document.getElementById(el.dataset.pin)?currentPath(el.dataset.pin):location.pathname.split('/').pop());
      el.setAttribute('aria-pressed',String(Boolean(pinned)));
      el.textContent=pinned?'Đã ghim học tiếp':'Ghim học tiếp';
    });
    $$('[data-finish]').forEach(el=>{if(memory.finished[el.dataset.finish])el.textContent='Đã học · mở chặng kế';});
    const values=Object.entries(memory.records);
    const counter=$('[data-count]');
    if(counter)counter.textContent=values.length+' / 117 năng lực có ghi nhận · '+Object.keys(memory.finished).length+' / 35 chặng sách đã đánh dấu.';
    const records=$('#records');
    if(!records)return;
    records.replaceChildren();
    if(!values.length)records.textContent='Chưa có bài tự đánh giá. Mở một năng lực và chọn “Ghi bằng chứng” để bắt đầu.';
    for(const [id,rec] of values.sort((a,b)=>(b[1].date||'').localeCompare(a[1].date||''))){
      const block=document.createElement('article');block.className='note';
      const link=document.createElement('a');link.href=validPath(rec.path)?rec.path:'index.html';link.textContent=id+' · '+rec.title;
      const text=document.createElement('p');text.textContent=rec.level+' · '+rec.date.slice(0,10)+'\n'+rec.note;
      block.append(link,text);records.append(block);
    }
  }
  function logEvidence(button) {
    const id=button.dataset.log, old=memory.records[id];
    const d=document.createElement('dialog');d.setAttribute('aria-labelledby','log-title');
    d.innerHTML='<form><h2 id="log-title">Ghi bằng chứng</h2><p class="unit"></p><label>Mức tự đánh giá<select name="level"></select></label><label>Bài đã làm, trợ giúp và nơi kiểm tra<textarea name="note" required maxlength="5000"></textarea></label><button type="submit">Lưu bằng chứng</button> <button type="button" class="cancel">Đóng</button></form>';
    document.body.append(d);
    const form=d.querySelector('form');
    d.querySelector('.unit').textContent=id+' · '+button.dataset.title;
    for (const [v,t] of Object.entries({U:'Chưa đánh giá',M0:'Nhận ra',M1:'Làm với hướng dẫn',M2:'Tự làm bài chuẩn',M3:'Chuyển sang ví dụ mới',M4:'Kiểm tra và bàn giao',M5:'Đóng góp được phản biện'})){
      form.level.add(new Option(v+' · '+t,v));
    }
    if(old){form.level.value=old.level;form.note.value=old.note;}
    form.onsubmit=e=>{e.preventDefault();const note=form.note.value.trim();if(!note){form.note.focus();return;}
      read();memory.records[id]={title:button.dataset.title,level:form.level.value,note,date:new Date().toISOString(),path:currentPath(id)};
      save();renderPersonal();document.dispatchEvent(new Event('atlas:evidence'));d.close();toast('Đã lưu bằng chứng.');};
    d.querySelector('.cancel').onclick=()=>d.close();
    d.onclose=()=>{d.remove();button.focus();};d.showModal();
  }
  read();renderPersonal();
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-pin')){
      const id=b.dataset.pin; const page=location.pathname.split('/').pop();
      const path=document.getElementById(id)?currentPath(id):page;
      read();memory.resume={title:b.dataset.title,path};save();renderPersonal();toast('Đã lưu điểm học tiếp.');
    }
    if(b.hasAttribute('data-finish')){
      read();const seen=memory.finished[b.dataset.finish],dest=b.dataset.dest;
      memory.finished[b.dataset.finish]=true;memory.resume={title:b.dataset.nextname,path:dest};
      save();renderPersonal();if(seen) location.href=dest;else toast('Đã ghi chặng vừa học và lưu điểm tiếp theo.');
    }
    if(b.hasAttribute('data-log'))logEvidence(b);
  });
  function reveal(){
    const el=document.getElementById(location.hash.slice(1));
    if(el instanceof HTMLDetailsElement && !el.open){el.open=true;el.scrollIntoView({block:'start'});}
  }
  reveal();window.addEventListener('hashchange',reveal);
  window.addEventListener('storage',evt=>{if(evt.key===key){read();renderPersonal();}});
  const view=$('#viewport');if(!view)return;
  const scene=$('#scene'),svg=$('#veins'),layer=$('#mapnodes'),NS='http://www.w3.org/2000/svg';
  const root=[492,264];
  const points=[[184,165],[428,101],[706,92],[820,222],[783,371],[540,430],[228,362]];
  const tips=[[],[[208,52],[332,26],[457,30],[555,36]],[[700,33],[820,51]],[[919,138],[957,238]],[[965,350],[905,450],[792,487]],[[663,517],[505,510]],[[275,480],[115,419]]];
  let edgeEnds=[];
  function draw(tag,attrs){const s=document.createElementNS(NS,tag);for(const [key,val] of Object.entries(attrs))s.setAttribute(key,val);s.dataset.ends=edgeEnds.join(' ');svg.append(s);return s;}
  function branch(a,b,color,thick,curve){
    const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
    const mid=[a[0]+dx*.49+nx*curve,a[1]+dy*.49+ny*curve];
    const p=(t)=>[(1-t)**2*a[0]+2*(1-t)*t*mid[0]+t*t*b[0],(1-t)**2*a[1]+2*(1-t)*t*mid[1]+t*t*b[1]];
    const q='M '+a.join(' ')+' Q '+mid.join(' ')+' '+b.join(' ');
    draw('path',{d:q,fill:'none',stroke:color,'stroke-width':thick,opacity:.7,'stroke-linecap':'round'});
    if(thick<3)return;
    for(let i=1;i<=7;i++){
      const t=.12+i*.086, start=p(t), end=p(t+.1);
      for(const sign of [-1,1]){
        const breadth=(10+13*Math.sin(t*Math.PI))*sign;
        draw('path',{d:'M '+start.join(' ')+' Q '+end.join(' ')+' '+(end[0]+nx*breadth)+' '+(end[1]+ny*breadth),fill:'none',stroke:color,'stroke-width':.85,opacity:.36});
      }
    }
  }
  const connections=[[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,1]];
  function mesh(){for(const [i,j] of connections){
    const a=points[i],b=points[j];
    draw('path',{d:'M '+a.join(' ')+' Q '+((a[0]+b[0]+root[0])/3)+' '+((a[1]+b[1]+root[1])/3)+' '+b.join(' '),stroke:'#95a386','stroke-dasharray':'2 6','stroke-width':1,fill:'none',opacity:.5});
  }
  }
  let buttons=[];
  function update(node,button){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    $('#mt').textContent=node.title;$('#md').textContent=(demoBranch(node.slug)?'Demo · Chờ thông tin. ':'')+node.desc;$('#ml').href=node.slug+'.html';
    $('#ml').textContent=node.slug==='index'?'Xem danh mục nhánh':node.related?'Mở lộ trình sách':'Mở trang nhánh';
    if(node.slug==='index')$('#ml').href='#danh-muc';
    const group=atlasRegions.find(g=>g.children.some(child=>child.slug===node.slug));
    for(const path of svg.children){
      const ends=path.dataset.ends.split(' ');
      const active=ends.includes(node.slug)||(group&&ends.includes('index')&&ends.includes(group.slug));
      path.classList.toggle('path-dim',node.slug!=='index'&&!active);
      path.classList.toggle('path-lit',!!active);
    }
    view.dataset.selected=node.slug;
    document.dispatchEvent(new Event('atlas:selection'));
  }
  function addNode(node,xy,css,color,text){
    const b=document.createElement('button');b.className='mapnode '+css;b.textContent=text;b.style.left=xy[0]+'px';b.style.top=xy[1]+'px';b.style.setProperty('--node',color);
    b.setAttribute('aria-label',node.title);b.title=node.title;b.dataset.slug=node.slug;b.setAttribute('aria-pressed','false');
    b.onclick=()=>update(node,b);b.ondblclick=()=>location.href=node.slug==='index'?'#danh-muc':node.slug+'.html';
    layer.append(b);buttons.push(b);return b;
  }
  function showKnowledge(){edgeEnds=[];mesh();atlasRegions.forEach((g,i)=>{
    edgeEnds=['index',g.slug];
    branch(root,points[i],g.color,4.3,i%2===0?-42:29);
    const b=addNode(g,points[i],'',g.color,g.title);
    if(i===0)update(g,b);
    g.children.forEach((child,j)=>{edgeEnds=[g.slug,child.slug];branch(points[i],tips[i][j],g.color,2,j%2===0?-18:18);addNode(child,tips[i][j],'end',g.color,child.key);});
  });
  addNode({title:'BioAtlas',desc:'Chọn một vùng để xem môn học, sách và bài thực hành liên quan.',slug:'index'},root,'core','#294d38','BioAtlas');
  }
  const bookPoints=[root,[230,93],[686,102],[840,217],[790,372],[631,470],[366,470],[172,369],[142,218]];
  const bookLabels=['Biostar Handbook','Art of Scripting','RNA-Seq by Example','Corona · Đọc dữ liệu','Algorithms · Tập I','Algorithms · Tập II','Genomics with R','Data Skills','Functional Genomics'];
  function showBooks(){
    const byId=new Map(atlasBooks.map((b,i)=>[b.id,i]));
    const drawn=new Set();
    atlasBooks.forEach((b,i)=>{
      for(const id of b.related){
        const j=byId.get(id),k=[i,j].sort().join(':');if(j===undefined||drawn.has(k))continue;
        drawn.add(k);edgeEnds=[b.slug,atlasBooks[j].slug];branch(bookPoints[i],bookPoints[j],i===0?'#63835c':'#a29974',i===0?3.8:1.15,i%2?45:-50);
      }
    });
    atlasBooks.forEach((b,i)=>{const el=addNode(b,bookPoints[i],i===0?'core':'','#8e7046',bookLabels[i]);if(i===0)update(b,el);});
  }
  function layerMode(books){
    svg.replaceChildren();layer.replaceChildren();buttons=[];
    $('#domains').setAttribute('aria-pressed',String(!books));$('#reading').setAttribute('aria-pressed',String(books));
    $('.eyeline').lastChild.textContent=books?' Sách đang chọn':' Nhánh đang chọn';
    $('.legend').textContent=books?'Đường nối · sách có thể đọc tiếp':'Nút lớn · vùng học     /     Nút nhỏ · nhánh';
    if(books)showBooks();else showKnowledge();buttons[0].click();initialView();
  }
  $('#domains').onclick=()=>layerMode(false);$('#reading').onclick=()=>layerMode(true);
  const directory=document.querySelector('.maplayout + .section');if(directory)directory.id='danh-muc';
  let scale=1,x=0,y=0,baseline=1;
  function paint(){
    scene.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
    $('#scale').textContent=Math.round(100*scale/baseline)+'%';
  }
  function fit(){
    baseline=Math.max(.2,Math.min(view.clientWidth/1000,view.clientHeight/550));
    scale=baseline;
    x=(view.clientWidth-1000*scale)/2;y=(view.clientHeight-550*scale)/2;paint();
  }
  function initialView(){
    fit();
    if(view.clientWidth>=560)return;
    const isBooks=$('#reading').getAttribute('aria-pressed')==='true';
    const focus=isBooks?root:[320,222];
    scale=Math.max(baseline,.78);
    x=view.clientWidth/2-focus[0]*scale;y=view.clientHeight/2-focus[1]*scale;paint();
  }
  function zoom(f,px=view.clientWidth/2,py=view.clientHeight/2){
    const next=Math.min(baseline*5,Math.max(baseline*.7,scale*f));
    x=px-(px-x)*next/scale;y=py-(py-y)*next/scale;scale=next;paint();
  }
  $('#fit').onclick=fit;$('#more').onclick=()=>zoom(1.25);$('#less').onclick=()=>zoom(.8);
  let drag=null;
  view.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('button'))return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId};view.setPointerCapture(e.pointerId);view.classList.add('dragging');
  });
  view.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;x+=e.clientX-drag.x;y+=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;paint();});
  function release(){drag=null;view.classList.remove('dragging');}
  view.addEventListener('pointerup',release);view.addEventListener('pointercancel',release);
  view.addEventListener('wheel',e=>{
    if(!e.ctrlKey && !e.shiftKey)return;
    e.preventDefault();
    if(e.ctrlKey){const r=view.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.008),e.clientX-r.left,e.clientY-r.top);}
    else{x-=e.deltaY || e.deltaX;paint();}
  },{passive:false});
  view.addEventListener('keydown',e=>{
    const movement={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};
    if(movement[e.key]){e.preventDefault();x+=movement[e.key][0];y+=movement[e.key][1];paint();}
    if(e.key==='+'||e.key==='=')zoom(1.25);if(e.key==='-')zoom(.8);if(e.key==='Home'){e.preventDefault();fit();}
  });
  new ResizeObserver(initialView).observe(view);layerMode(false);
})();
