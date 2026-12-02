(() => {
  'use strict';
  const {profiles,table,names} = learningTargets;
  const targetKey = 'bioatlas.target.v1', evidenceKey = 'bioatlas.v1.learning';
  const factors = {U:0,M0:0,M1:.25,M2:.75,M3:1,M4:1,M5:1};
  const fmt = new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
  const byCode = new Map(table.map(row=>[row[0],row]));
  const select = document.querySelector('#goal-choice');
  function lookup(key) {try{return localStorage.getItem(key);}catch{return null;}}
  function pick(value){return profiles.some(p=>p.id===value)?value:null;}
  const incoming = pick(new URL(location.href).searchParams.get('dich'));
  let chosen = incoming || pick(lookup(targetKey)) || profiles[0].id;
  if(incoming) {try{localStorage.setItem(targetKey,incoming);}catch{}}
  function escape(value){const el=document.createElement('span');el.textContent=value;return el.innerHTML;}
  const href = id=>'nhanh-'+id.slice(0,3).toLowerCase()+'.html#'+id;
  function link(url,title,style=''){return '<a class="'+style+'" href="'+url+'">'+escape(title)+'</a>';}
  function model(){
    let records={};
    try{records=JSON.parse(lookup(evidenceKey)||'{}')?.records||{};}catch{}
    const i=profiles.findIndex(p=>p.id===chosen),p=profiles[i];
    const rows=table.map(([code,name,...parts])=>{
      const [weight,id,task]=parts[i],r=records[id];
      const verified=!!r && typeof r.note==='string'&&!!r.note.trim()&&Object.hasOwn(factors,r.level)&&r.level!=='U';
      const level=verified?r.level:'U';
      return {code,name,weight,id,task,level,points:weight*factors[level]};
    });
    const core=rows.filter(r=>r.weight),sum=core.reduce((a,r)=>a+r.points,0);
    const seen=core.filter(r=>r.level!=='U').length;
    return {p,rows,core,sum,seen};
  }
  function nextAction(m){
    const route=m.p.sequence.map(c=>m.core.find(r=>r.code===c));
    const learn=route.find(r=>factors[r.level]<.75),transfer=route.find(r=>factors[r.level]<1);
    const r=learn||transfer;
    if(!r)return '<div class="nextcard"><div><label>Đầu ra tích hợp</label><h3>'+escape(m.p.out)+'</h3><p>Các mốc đại diện đã có bằng chứng chuyển giao. Gom kết quả thành một sản phẩm để người khác có thể kiểm tra.</p></div>'+link(m.p.finish,'Mở dự án','button')+'</div>';
    const title=learn?names[r.id]:'Thử lại với dữ liệu mới';
    const why=learn?r.task:'Chọn bộ dữ liệu hoặc ví dụ mới cho '+names[r.id]+'. Giữ lại kết quả, một lựa chọn đã thay đổi và một giới hạn.';
    const ramps={DAT:['st04.html','Đọc hàng, cột và mã mẫu'],COD:['qt05.html','Ghép hai bảng trên giấy'],STA:['qt02.html','Vẽ đơn vị mẫu'],RNA:['qt05.html','Ghép sample sheet'],BIO:['qt01.html','Tách quan sát và kết luận'],MAT:['st02.html','Tìm mẫu số của một tỉ lệ'],GEN:['st02.html','Kiểm tra mẫu số'],ALG:['nhanh-alg.html#ALG01','Viết quy tắc thành từng bước'],REP:['nhanh-rep.html#REP01','Ghi nguồn và một quyết định'],RES:['qt07.html','Viết một kết luận có giới hạn']};
    const ramp=ramps[r.code],easier=ramp?' · '+link(ramp[0],'Bậc nhẹ hơn: '+ramp[1]):'';
    return '<div class="nextcard"><div><label>Việc tiếp theo · '+escape(m.p.title)+'</label><h3>'+escape(title)+'</h3><p>'+escape(why)+'</p><small>'+r.id+' · '+(r.level==='U'?'Chưa có tự đánh giá':r.level+' đã ghi')+easier+'</small></div>'+link(href(r.id),learn?'Mở bài thực hành':'Mở bài chuyển giao','button')+'</div>';
  }
  function scoreCard(m){
    return '<div class="scorehero"><div class="scoreleaf"><label>Điểm có bằng chứng</label><strong>'+fmt.format(m.sum)+'<small> / 100</small></strong><span>'+m.seen+' / '+m.core.length+' mốc đã đánh giá</span></div><article><label>Sản phẩm đích</label><h2>'+escape(m.p.out)+'</h2><p>'+escape(m.p.why)+'</p><p>'+escape(m.p.bridge)+'</p><div class="chips">'+link(m.p.book,m.p.bookLabel)+link(m.p.finish,'Xem yêu cầu dự án')+'</div></article></div>';
  }
  function cardRow(r){
    const f=fmt.format;
    const detail=r.weight ? '<p>'+escape(r.task)+'</p><p class="credit-levels">Nếu có bằng chứng ở M1: '+f(r.weight*.25)+' điểm · M2: '+f(r.weight*.75)+' điểm · M3 trở lên: '+r.weight+' điểm.</p>' : '<p>'+escape(r.task)+'</p>';
    return '<details class="weight-row" id="can-'+r.code+'"><summary><span class="row-name">'+escape(r.name)+'</span><span class="rowmeter" aria-hidden="true"><i style="width:'+r.weight+'%"><b style="width:'+(100*factors[r.level])+'%"></b></i></span><span class="row-values">'+(r.weight?f(r.points)+' / '+r.weight:'0 · mở rộng')+'</span></summary>'+detail+link(href(r.id),r.id+' · '+names[r.id])+'</details>';
  }
  function branchHint(m){
    const el=document.querySelector('[data-branch-score]');if(!el)return;
    const r=m.rows.find(x=>x.code===el.dataset.branchScore);if(!r)return;
    el.innerHTML='<div><label>'+escape(m.p.title)+'</label><h3>'+(r.weight?r.weight+' / 100 điểm của mục tiêu':'Nhánh mở rộng cho mục tiêu này')+'</h3><p>'+escape(r.task)+'</p></div><div>'+link('dich-hoc.html#can-'+r.code,'Xem cách tính điểm')+'<br>'+link(href(r.id),'Mở mốc '+r.id)+'</div>';
  }
  function mapHint(m){
    const view=document.querySelector('#viewport');if(!view)return;
    const slug=view.dataset.selected;
    const selected=atlasRegions.find(v=>v.slug===slug);
    let r=m.rows.find(v=>'nhanh-'+v.code.toLowerCase()===slug);
    let el=document.querySelector('#node-credit');if(!el){el=document.createElement('div');el.id='node-credit';document.querySelector('#ml').before(el);}
    const line=v=>'<small>'+escape(v)+'</small>';
    if(r){el.innerHTML=line(m.p.title)+'<b>'+r.weight+' / 100 điểm</b><p>'+escape(r.task)+'</p>';return;}
    if(selected?.children.length){
      const inGroup=m.rows.filter(r=>selected.children.some(c=>c.key===r.code));
      el.innerHTML=line(m.p.title)+'<b>'+inGroup.reduce((a,r)=>a+r.weight,0)+' / 100 điểm</b>'+line(inGroup.map(r=>r.code+' '+r.weight).join(' · '));return;
    }
    if(slug==='co-hoi'){el.innerHTML=line('Cửa vào · chọn chỗ luyện tập')+'<p>'+escape(chosen==='alg'?'Rosalind để luyện chuỗi. GitHub để trình bày mã và kiểm thử.':chosen==='rna'?'Galaxy để tập quy trình RNA-seq. GitHub để bàn giao bảng, hình và README.':'Kaggle để luyện đọc bảng. GitHub để trình bày phân tích và giới hạn.')+'</p>';return;}
    el.replaceChildren();
  }
  function revealAnchor(){const anchor=location.hash.slice(1);if(!anchor.startsWith('can-'))return;const d=document.getElementById(anchor);if(d){d.open=true;d.scrollIntoView({block:'center'});}}
  function render(){
    const m=model();if(select)select.value=chosen;
    const summary=document.querySelector('#goal-summary'),chart=document.querySelector('#goal-chart');
    if(summary){
      summary.innerHTML=scoreCard(m);
      const meter=document.createElement('progress');meter.max=100;meter.value=m.sum;meter.setAttribute('aria-label','Điểm có bằng chứng trên tổng 100');
      summary.querySelector('.scoreleaf').append(meter);
      const band=document.createElement('div');band.className='alloc';
      band.setAttribute('aria-label','Phân bổ đủ 100 điểm theo nhánh');
      for(const r of [...m.core].sort((a,b)=>b.weight-a.weight)){
        const cell=document.createElement('a');cell.href='#can-'+r.code;cell.style.flex=r.weight+' 1 0';
        cell.setAttribute('aria-label',r.name+' · '+r.weight+' điểm');cell.title=r.name+' · '+r.weight+' điểm';
        cell.textContent=r.code;band.append(cell);
      }
      summary.querySelector('article').append(band);
    }
    if(chart){
      const open=new Set([...chart.querySelectorAll('details[open]')].map(d=>d.id));
      const sorted=[...m.rows].sort((a,b)=>b.weight-a.weight);
      chart.innerHTML='<div class="chart-caption"><b>Nhánh</b><span>Thang 0–100</span><b>Đã có / tối đa</b></div>'+sorted.map(cardRow).join('');
      open.forEach(id=>{const d=document.getElementById(id);if(d)d.open=true;});
      const pathBox=document.getElementById('huong-di');
      if(pathBox){
        pathBox.innerHTML='<h2>Thứ tự luyện tập</h2><p>Đi theo các mốc dưới đây đến M2. Sau đó thử lại trên ví dụ mới và ghép kết quả thành sản phẩm.</p><ol class="route-list">'+m.p.sequence.map(code=>{
          const r=m.rows.find(r=>r.code===code);
          return '<li>'+link(href(r.id),names[r.id])+'<small>'+r.code+' · '+(r.level==='U'?'chưa đánh giá':r.level)+'</small></li>';
        }).join('')+'</ol><p>'+link(m.p.finish,'Mở dự án đích')+' · '+link('co-hoi.html','Chọn nơi giới thiệu sản phẩm')+'</p>';
      }
    }
    document.querySelectorAll('[data-next-action]').forEach(el=>el.innerHTML=nextAction(m));
    branchHint(m);mapHint(m);
  }
  select?.addEventListener('change',()=>{
    chosen=pick(select.value)||profiles[0].id;
    try{localStorage.setItem(targetKey,chosen);}catch{}
    const u=new URL(location.href);
    if(u.searchParams.has('dich')){u.searchParams.set('dich',chosen);history.replaceState(null,'',u);}
    render();
  });
  document.addEventListener('atlas:selection',()=>mapHint(model()));
  document.addEventListener('atlas:evidence',render);
  window.addEventListener('storage',e=>{if(e.key===targetKey||e.key===evidenceKey){chosen=pick(lookup(targetKey))||profiles[0].id;render();}});
  window.addEventListener('pageshow',()=>{chosen=pick(lookup(targetKey))||chosen;render();});
  render();revealAnchor();window.addEventListener('hashchange',revealAnchor);
})();
