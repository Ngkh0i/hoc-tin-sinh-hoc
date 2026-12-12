(function labMore() {
  'use strict';
  // Mỗi mô hình chỉ giữ trạng thái trong phần tử của lần mở hiện tại.
  const css = `
    #model:has(.mx-lab){background:var(--sheet);color:var(--ink);color-scheme:inherit}
    .mx-lab{container-type:inline-size;overflow-wrap:anywhere;line-height:1.55;font-size:15px;
      --mx-n:#156c84;--mx-a:#ac552a;--mx-v:#6c4d9d;--mx-w:#9bd5e5;--mx-y:#efb574;--mx-p:#ccb8ed;--mx-s:#b5dece}
    :root[data-mode=dark] .mx-lab{--mx-n:#8fd9ef;--mx-v:#d7bafd;--mx-a:#ffbb90;--mx-w:#396e81;--mx-y:#945832;--mx-p:#715491;--mx-s:#386457}
    .mx-lab *{box-sizing:border-box}
    .mx-lab .mx-wrap{display:grid;gap:20px;align-items:center}
    .mx-lab .mx-art{background:var(--paper);padding:8px;border:1px solid var(--edge);border-radius:15px;text-align:center}
    .mx-lab svg{display:block;width:100%;height:auto;max-width:510px;margin:auto;font-variant-numeric:tabular-nums}
    .mx-lab svg text{font-family:inherit;letter-spacing:0}
    .mx-lab .mx-caption{color:var(--muted);font-size:13px;margin:3px 4px 6px}
    .mx-lab .mx-knobs{display:grid;gap:10px}
    .mx-lab label,.mx-lab .mx-label{display:block;font-weight:600;line-height:1.4;font-size:14px}
    .mx-lab .mx-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .mx-lab .mx-label output{font-weight:700;color:var(--green);font-variant-numeric:tabular-nums}
    .mx-lab input[type=range]{display:block;padding:0;margin:0;height:32px;accent-color:var(--green);width:100%;cursor:pointer;border:0;background:transparent;box-shadow:none}
    .mx-lab .mx-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
    .mx-lab button{flex:auto;cursor:pointer;min-height:40px;background:var(--sheet);color:var(--ink);border-radius:9px;padding:8px 12px;border:1px solid var(--edge);line-height:1.35;font-size:14px;font-weight:600}
    .mx-lab button:hover{border-color:var(--green)}
    .mx-lab button[aria-pressed=true],.mx-lab .mx-primary{background:var(--green);color:var(--sheet);border-color:var(--green)}
    .mx-lab :is(input,button,summary):focus-visible{outline:3px solid var(--green);outline-offset:3px}
    .mx-lab .mx-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:18px 0 12px}
    .mx-lab .mx-facts div{font-size:13px;color:var(--muted)}
    .mx-lab .mx-facts b{display:block;color:var(--ink);font-size:clamp(16px,3.2cqw,21px);font-variant-numeric:tabular-nums}
    .mx-lab .mx-facts div:first-child b,.mx-lab .mx-good,.mx-lab summary{color:var(--green)}
    .mx-lab details{margin:10px 0 0;padding:0;border:0}
    .mx-lab summary{cursor:pointer;font-weight:650;padding:4px 0;display:list-item}
    .mx-lab ol{padding-left:22px;margin:6px 0 12px}
    .mx-lab li{margin-bottom:5px}
    .mx-lab .mx-trial{margin:12px 0;border-radius:14px;background:var(--light);padding:16px}
    .mx-lab .mx-count{color:var(--clay);display:block;margin-bottom:4px;font-size:14px}
    .mx-lab .mx-proof{margin-top:7px}
    .mx-lab .mx-end{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px}
    .mx-lab .mx-reset{flex:none;background:none;padding:6px 0;border-color:transparent;color:var(--muted)}
    .mx-lab .mx-end a{color:var(--green);text-decoration:underline;text-underline-offset:3px}
    .mx-lab .mx-drift{animation:mx-drift 1.7s linear infinite}
    @keyframes mx-drift{to{stroke-dashoffset:-20}}
    @media(prefers-reduced-motion:reduce){.mx-lab .mx-drift{animation:none}}
    @container(min-width:638px){.mx-lab .mx-wrap{grid-template-columns:minmax(0,1.5fr) minmax(234px,1fr)}}
    @container(max-width:405px){.mx-lab .mx-facts{display:block}.mx-lab .mx-facts div{display:flex;align-items:baseline;justify-content:space-between;gap:6px}.mx-lab .mx-trial{padding:12px}.mx-lab .mx-art{padding:4px}}
  `;
  const ink='var(--ink)', muted='var(--muted)', green='var(--green)', edge='var(--edge)', paper='var(--paper)';
  const blue='var(--mx-n)', amber='var(--mx-a)', purple='var(--mx-v)', water='var(--mx-w)', ochre='var(--mx-y)', violet='var(--mx-p)', mint='var(--mx-s)';
  const fmt=(x,n=2)=>Number(x.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
  const pct=x=>fmt(x)+'%';
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,t,c=ink,size=15,a='middle',w=630)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="${w}" font-size="${size}" text-anchor="${a}">${t}</text>`;
  const box=(x,y,w,h,fill,r=0,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const disc=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const path=(d,s,w=2,f='none',extra='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const trail=(d,c=paper,w=2)=>path(d,c,w,'none','class="mx-drift" stroke-dasharray="3 17" opacity=".9"');
  const svg=(title,h,body)=>`<svg role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 ${h}">${body}</svg>`;
  const range=(k,label,init,min,max,step,unit='',names)=>({k,label,init,min,max,step,unit,names});
  const buttons=(k,label,init,opts)=>({k,label,init,opts});
  const test=(ask,choices,answer,note,next)=>({ask,choices,answer,note,next});
  const compare=(ask,old,value,unit,reason,next)=>test(ask,['Tăng','Giảm','Không đổi'],
    Math.abs(old-value)<1e-7?2:(value>old?0:1),`${fmt(old)} → ${fmt(value)} ${unit}. ${reason}`,next);
  const models=[];
  function add({subject,id,title,subtitle,href,controls,source,render,quiz,summary='Xem cách suy luận'}) {
    models.push({subject,id,title,subtitle,href,mount(el){
      const root=document.createElement('div');
      root.className='mx-lab';
      const init=Object.fromEntries(controls.map(c=>[c.k,c.init]));
      let s={...init},i=0,prev=null,chosen=null,q;
      root.innerHTML=`<style>${css}</style>
        <div class="mx-wrap"><div class="mx-art"></div>
          <div class="mx-knobs">${controls.map(c=>c.opts?
            `<div role="group" aria-label="${c.label}"><div class="mx-label">${c.label}</div>
              <div class="mx-actions">${c.opts.map((v,n)=>`<button type="button" data-mx-tab="${c.k}" data-val="${n}">${v}</button>`).join('')}</div></div>`:
            `<label><span class="mx-label">${c.label}<output data-mx-out="${c.k}"></output></span>
              <input type="range" aria-label="${c.label}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.init}" data-mx-range="${c.k}"></label>`).join('')}
          </div>
        </div>
        <div class="mx-facts"></div>
        <div class="mx-read"></div>
        <details><summary>${summary}</summary><ol></ol></details>
        <div class="mx-trial" aria-live="polite" aria-atomic="true"></div>
        <div class="mx-end"><button class="mx-reset" type="button" data-mx="reset">↺ Đặt lại mô hình</button>
        <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]} ↗</a></div>`;
      el.replaceChildren(root);
      const get=x=>root.querySelector(x);
      function draw(){
        const {art,caption,facts,read,steps}=render(s);
        get('.mx-art').innerHTML=art+`<div class="mx-caption">${caption}</div>`;
        get('.mx-facts').innerHTML=facts.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('');
        get('.mx-read').innerHTML=read;
        get('ol').innerHTML=steps.map(v=>`<li>${v}</li>`).join('');
        controls.forEach(c=>{
          if(c.opts)return;
          const slider=get(`[data-mx-range="${c.k}"]`);
          const val=c.names?c.names[s[c.k]]:fmt(s[c.k])+c.unit;
          slider.value=s[c.k];
          slider.setAttribute('aria-valuetext',val);
          get(`[data-mx-out="${c.k}"]`).textContent=val;
        });
        root.querySelectorAll('[data-mx-tab]').forEach(b=>b.setAttribute('aria-pressed',String(s[b.dataset.mxTab]===+b.dataset.val)));
        if(chosen===null)q=quiz[i](s);
        const head=`<strong class="mx-count">Dự đoán · ${i+1}/${quiz.length}</strong>${q.ask}`;
        get('.mx-trial').innerHTML=head+(chosen===null?
          `<div class="mx-actions">${q.choices.map((v,j)=>`<button type="button" data-mx-pick="${j}">${v}</button>`).join('')}</div>`:
          `<div class="mx-proof"><b class="${chosen===q.answer?'mx-good':''}">${chosen===q.answer?'Dự đoán đúng.':'Bạn chọn “'+q.choices[chosen]+'”. Đáp án là “'+q.choices[q.answer]+'”.'}</b> ${q.note}</div>
          <div class="mx-actions"><button type="button" data-mx="undo">Thử lại</button><button type="button" class="mx-primary" data-mx="next">${i===quiz.length-1?'Quay lại câu đầu':'Câu tiếp theo'} →</button></div>`);
      }
      root.addEventListener('input',e=>{
        const key=e.target.dataset.mxRange;
        if(key){s[key]=+e.target.value;chosen=null;draw()}
      });
      root.addEventListener('click',e=>{
        const b=e.target.closest('button');if(!b)return;
        const {mx,mxTab,mxPick,val}=b.dataset;
        if(mxTab){s[mxTab]=+val;chosen=null;draw();return}
        if(mx==='reset'){s={...init};chosen=null;i=0;draw();return}
        if(mx==='undo'){s={...prev};chosen=null}
        if(mx==='next'){i=(i+1)%quiz.length;chosen=null}
        if(mxPick!==undefined&&chosen===null){prev={...s};chosen=+mxPick;s={...s,...q.next}}
        draw();
        get('.mx-trial button').focus({preventScroll:true});
      });
      draw();
    }});
  }


  // Chất khô không bay hơi, nhiệt dung riêng không đổi, không có tổn thất.
  const evaporate=({f,x,y,t})=>{
    const dry=f*x/100,p=f*x/y,e=f-p,qs=4*f*(100-t)/3600,ql=2257*e/3600;
    return {dry,p,e,qs,ql,q:qs+ql};
  };
  add({
    subject:'N',id:'co-dac',title:'Cô đặc một nồi',subtitle:'Đặt nồng độ sản phẩm rồi theo dõi phần nước rời dòng dịch. Hâm nóng dòng cấp trước có làm thay đổi lượng nước cần tách?',
    href:'index.html#N6/doc-dang/2',
    controls:[range('f','Dòng cấp F',1000,500,3000,100,' kg/h'),range('x','Chất khô đầu vào',15,5,30,1,'%'),range('y','Chất khô đầu ra',50,35,65,1,'%'),range('t','Nhiệt độ dòng cấp',40,20,100,5,' °C')],
    source:['LearnChemE · Cô đặc một nồi','https://learncheme.com/quiz-yourself/interactive-self-study-modules/single-effect-evaporators/single-effect-evaporators-screencast/'],
    summary:'Từ cân bằng vật chất đến tải nhiệt',
    render(s){
      const {f,x,y,t}=s,{dry,p,e,qs,ql,q}=evaporate(s);
      const d=96*x/100,h=96*p/f,w=96-h;
      // Lưu lượng toàn phần được chuẩn hóa theo F. Ba dải giữ bề dày qua vị trí phân nhánh.
      function band(a,b,v,c){
        const upper=`M14 ${a} H111 C185 ${a} 184 ${v} 267 ${v} H362`;
        const lower=`V${v+b} H267 C184 ${v+b} 185 ${a+b} 111 ${a+b} H14Z`;
        const mid=`M16 ${a+b/2} H111 C185 ${a+b/2} 184 ${v+b/2} 267 ${v+b/2} H359`;
        return path(upper+lower,'none',0,c)+trail(mid,paper,Math.min(b/3,2.5));
      }
      const graphic=band(77,w,41,water)+band(77+w,h-d,212-h,water)+band(173-d,d,212-d,ochre)+
        path(`M14 ${77+w}H111 C185 ${77+w} 184 ${41+w} 267 ${41+w} H362`,blue,1.2,'none','opacity=".6"')+
        text(14,48,'Dòng cấp',ink,15,'start')+text(14,68,fmt(f)+' kg/h',green,16,'start')+
        text(364,29,'Hơi thứ · '+fmt(e,1)+' kg/h',blue,15,'end')+
        text(364,233,'Dịch đặc · '+fmt(p,1)+' kg/h',amber,15,'end')+
        text(14,197,'Chất khô',amber,14,'start')+text(14,216,fmt(dry)+' kg/h',amber,15,'start')+
        path('M40 186V173',amber,1.5)+
        text(14,266,'Gia nhiệt',amber,14,'start')+text(364,266,'Hóa hơi',blue,14,'end')+
        box(14,274,350,10,water,5)+box(14,274,350*qs/q,10,ochre,3)+
        text(14,305,fmt(qs,1)+' kW',amber,15,'start')+text(364,305,fmt(ql,1)+' kW',blue,15,'end');
      return {art:svg(`Dòng cấp ${f} kg mỗi giờ cho ${fmt(p)} kg dịch đặc và ${fmt(e)} kg hơi thứ mỗi giờ.`,316,graphic),
        caption:'Bề dày dải là phần lưu lượng so với dòng cấp. Màu cam đi cùng chất khô, màu xanh đi cùng nước. Thanh dưới chia tải nhiệt thành hai phần.',
        facts:[['Tải nhiệt',fmt(q,1)+' kW'],['Nước bay hơi',fmt(e,1)+' kg/h'],['Dịch đặc',fmt(p,1)+' kg/h']],
        read:`Dòng cấp mang vào <b>${fmt(dry)} kg chất khô mỗi giờ</b>. Toàn bộ lượng này nằm trong dịch đặc. `+
          (t===100?'Dịch đã ở nhiệt độ sôi nên nồi chỉ còn cấp nhiệt hóa hơi.':`Nồi phải làm nóng cả ${fmt(f)} kg/h dịch đến 100 °C. Chỉ ${fmt(e)} kg/h nước chuyển pha.`),
        steps:[
          `Xét nồi làm việc ổn định, chất tan không bay hơi và hơi thứ không cuốn theo dịch. Nồng độ tính theo khối lượng. Giả sử dịch sôi ở 100 °C, cₚ = 4 kJ/(kg·K), nhiệt hóa hơi r = 2 257 kJ/kg và bỏ qua tổn thất.`,
          `Bảo toàn chất khô F x = P y. Lưu lượng dịch đặc P = ${fmt(f)} × ${x}/${y} ≈ ${fmt(p)} kg/h.`,
          `Hơi thứ E = F − P ≈ ${fmt(f)} − ${fmt(p)} ≈ ${fmt(e)} kg/h. Hơi đốt phía bên kia vách nằm ngoài cân bằng này.`,
          `Q̇₁ = F cₚ (100 − t) / 3 600 = ${fmt(f)} × 4 × (100 − ${t}) / 3 600 ≈ ${fmt(qs)} kW.`,
          `Q̇₂ = E r / 3 600 ≈ ${fmt(e)} × 2 257 / 3 600 ≈ ${fmt(ql)} kW. Tổng Q̇ ≈ ${fmt(q)} kW. Chia cho 3 600 để đổi từ kJ/h sang kW.`
        ]};
    },
    quiz:[
      s=>{const y=s.y<=55?s.y+10:s.y-10;return compare(`Đổi nồng độ đích từ ${s.y}% sang ${y}%, giữ nguyên dòng cấp. Lượng nước phải tách sẽ thế nào?`,evaporate(s).e,evaporate({...s,y}).e,'kg/h','Với lượng chất khô cố định, nồng độ đích càng cao thì khối lượng dịch đặc càng nhỏ.',{y})},
      s=>{const t=s.t===100?60:100;return compare(`Nếu dòng cấp vào nồi ở ${t} °C thay vì ${s.t} °C, lượng nước phải tách sẽ thế nào?`,evaporate(s).e,evaporate({...s,t}).e,'kg/h','Hâm trước làm đổi nhiệt hiện. Cân bằng chất khô và nước vẫn giữ nguyên.',{t})},
      s=>{const t=s.t>=80?s.t-20:s.t+20;return compare(`Giữ nguyên F và hai nồng độ, thay nhiệt độ vào bằng ${t} °C. Tải nhiệt của nồi sẽ thế nào?`,evaporate(s).q,evaporate({...s,t}).q,'kW','Nhiệt hóa hơi không đổi. Dòng vào càng nóng thì nồi càng ít phải cấp nhiệt để đưa dịch tới điểm sôi.',{t})},
      ()=>test('Dòng cấp 1 000 kg/h chứa 12% chất khô, cần cô lên 40%. Mỗi giờ nồi thu được bao nhiêu dịch đặc?', ['120 kg','300 kg','700 kg'],1,'Có 120 kg chất khô trong 300 kg dịch đặc. 700 kg còn lại là nước đã tách.',{f:1000,x:12,y:40,t:40})
    ]
  });
  // Độ ẩm ướt u và độ ẩm khô X = u / (1 - u) đều tính trên cùng một mẫu.
  function drying({m,a,b}){
    const dry=m*(1-a/100),end=dry/(1-b/100);
    return {dry,end,evap:m-end,xa:a/(100-a),xb:b/(100-b)};
  }
  add({
    subject:'K',id:'say',title:'Sấy và hai cơ sở ẩm',subtitle:'Đổi mẫu số từ khối lượng toàn mẫu sang khối lượng chất khô. Theo dõi cùng một mẻ vật liệu trước và sau sấy.',
    href:'index.html#K8/doc-dang/3',
    controls:[range('m','Khối lượng đầu',100,50,500,10,' kg'),range('a','Ẩm đầu theo cơ sở ướt',60,30,85,1,'%'),range('b','Ẩm cuối theo cơ sở ướt',20,5,25,1,'%'),buttons('basis','Hiển thị trên hình',0,['Cơ sở ướt','Cơ sở khô'])],
    source:['FAO · Hai cách biểu thị độ ẩm','https://www.fao.org/4/s1250e/S1250E0u.htm'],
    summary:'Đặt mẫu số và tính lượng nước tách',
    render(s){
      const {m,a,b,basis}=s,{dry,end,evap,xa,xb}=drying(s);
      const yy=210-148*dry/m;
      function stack(x,mass,z,n){
        const y=210-148*mass/m;
        return text(x,24,n,ink,16)+text(x,47,fmt(mass)+' kg',green,16)+
          box(x-49,62,98,148,'none',3,edge,1.4)+box(x-49,y,98,yy-y,water)+box(x-49,yy,98,210-yy,ochre)+
          path(`M${x-49} ${yy}h98`,amber,1.5)+
          path(`M${x+55} ${basis?yy:y}h6V210h-6`,purple,2.4)+
          text(x,235,`${basis?'X':'u'} = ${pct(z)}`,purple,17)+
          text(x,256,`${fmt(mass-dry)} / ${fmt(basis?dry:mass)}`,muted,14);
      }
      const graphic=stack(83,m,basis?xa*100:a,'Trước sấy')+stack(295,end,basis?xb*100:b,'Sau sấy')+
        path(`M132 ${yy} H246`,amber,1.5,'none','stroke-dasharray="4 5"')+
        path('M164 92 H220 M211 83L220 92L211 101',green,2.8)+
        text(192,71,'Sấy',green,15);
      return {art:svg(`Chất khô ${fmt(dry)} kg không đổi. Khối lượng sau sấy ${fmt(end)} kg.`,271,graphic),
        caption:`Xanh là nước, cam là chất khô. Ngoặc tím đánh dấu mẫu số ${basis?'chỉ gồm phần khô':'gồm cả nước và chất khô'}.`,
        facts:[['Nước đã tách',fmt(evap)+' kg'],['Chất khô',fmt(dry)+' kg'],['Nước còn lại',fmt(end-dry)+' kg']],
        read:basis?`Cứ 1 kg chất khô ban đầu đi cùng <b>${fmt(xa,3)} kg nước</b>. Sau sấy tỉ số này còn ${fmt(xb,3)} kg/kg. Khi nước nặng hơn phần khô, X vượt 100% là hợp lý.`:
          `Nước chiếm ${a}% của <b>${fmt(m)} kg</b> ban đầu rồi còn ${b}% của <b>${fmt(end)} kg</b> sau sấy. Hai tỉ lệ có mẫu số khác nhau, nên lấy chênh lệch phần trăm nhân với khối lượng đầu sẽ sai.`,
        steps:[
          `Giả sử chỉ nước rời vật liệu. Gọi u là phần khối lượng nước trên toàn mẫu, X là số kg nước trên 1 kg chất khô. Khi thay vào công thức, ${a}% = ${fmt(a/100)}.`,
          `Chất khô S = ${fmt(m)} × (1 − ${fmt(a/100)}) = ${fmt(dry)} kg. Khối lượng cuối G₂ = S / (1 − u₂) = ${fmt(dry)} / (1 − ${fmt(b/100)}) ≈ ${fmt(end)} kg.`,
          `Nước tách W = G₁ − G₂ ≈ ${fmt(m)} − ${fmt(end)} ≈ ${fmt(evap)} kg.`,
          `Kiểm tra theo cơ sở khô. X = u / (1 − u), nên X₁ ≈ ${fmt(xa,4)} và X₂ ≈ ${fmt(xb,4)}. Tính W = S (X₁ − X₂) cũng thu được ${fmt(evap)} kg.`
        ]};
    },
    quiz:[
      s=>test(`Chuyển sang cơ sở ${s.basis?'ướt':'khô'} trên hình. Khối lượng nước tách được thay đổi thế nào?`,['Tăng','Giảm','Không đổi'],2,`Vẫn tách ${fmt(drying(s).evap)} kg nước. Chỉ mẫu số biểu thị độ ẩm thay đổi.`,{basis:1-s.basis}),
      ()=>test('Một mẫu nặng 100 kg có 60% nước theo cơ sở ướt. Độ ẩm theo cơ sở khô bằng bao nhiêu?', ['40%','150%','60%'],1,'Lấy 60 kg nước chia 40 kg chất khô được 1,5 kg/kg, tức 150% theo cơ sở khô.',{m:100,a:60,b:20,basis:1}),
      ()=>test('Sấy 100 kg vật liệu từ 60% xuống 20% ẩm theo cơ sở ướt. Bao nhiêu kg nước rời mẫu?', ['50 kg','40 kg','60 kg'],0,'40 kg chất khô chiếm 80% khối lượng cuối. Mẫu sau sấy nặng 50 kg, nên lượng nước tách bằng 100 − 50 = 50 kg.',{m:100,a:60,b:20,basis:0}),
      s=>{const b=s.b>15?s.b-10:s.b+10;return compare(`Đổi ẩm cuối theo cơ sở ướt từ ${s.b}% sang ${b}%. Khối lượng vật liệu thu được sẽ thế nào?`,drying(s).end,drying({...s,b}).end,'kg','Ở cùng khối lượng chất khô, phần nước giữ lại càng lớn thì sản phẩm càng nặng.',{b})}
    ]
  });


  // Minh họa theo thứ tự tương đối, không gắn từng khung với khoảng thời gian thật.
  const stageNames=['Trước nảy chồi','Chồi nhú','Chồi lớn','Hai nhân','Tách tế bào'];
  const notes=[
    'Một tế bào mẹ có nhân được bao bởi màng. Chưa thấy phần lồi trên đường viền bên phải.',
    'Một phần lồi nhỏ xuất hiện ở một phía tế bào mẹ. Chồi còn thông với mẹ qua vùng cổ.',
    'Chồi tăng kích thước trong khi vẫn nối với mẹ qua một eo hẹp. Ở khung này, nhân chưa phân chia xong.',
    'Sau khi nhân phân chia, mỗi phía có một nhân. Hai tế bào chưa tách rời dù vùng cổ đã hình thành vách ngăn.',
    'Tế bào con đã tách khỏi mẹ. Hai tế bào có kích thước khác nhau, mỗi tế bào mang một nhân.'
  ];
  add({
    subject:'V',id:'nam-men',title:'Theo dấu một chồi nấm men',subtitle:'Kéo qua năm thời điểm và đổi lớp quan sát. Lúc nào có hai nhân? Lúc nào hai tế bào tách rời?',
    href:'vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-1',
    source:['OpenStax · Nảy chồi ở nấm men','https://openstax.org/books/biology/pages/24-1-characteristics-of-fungi'],
    controls:[range('t','Thời điểm',1,0,4,1,'',stageNames),buttons('layer','Làm nổi bật',0,['Nhân','Vách','Màng'])],
    summary:'Đọc hình từ ngoài vào trong',
    render({t,layer}){
      const bud=[0,22,43,53,53][t],cx=t===4?297:197+bud,top=132-bud;
      const nuc=layer===0?purple:muted,wall=layer===1?amber:ochre,mem=layer===2?green:blue;
      // Ba đường bao riêng cho vách, khoảng sát màng và màng sinh chất.
      const shell=d=>path(d,wall,14,mint)+path(d,paper,7,mint)+path(d,mem,layer===2?3.8:1.9,mint);
      const nucleus=(x,y,r)=>disc(x,y,r,violet,nuc,layer===0?3.4:1.5)+disc(x+r*.24,y-r*.2,r*.29,nuc);
      const body='M192 116 C177 40 39 45 39 132 C39 219 177 224 192 148';
      const blob=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
      const connected=`C${197+bud*.28} ${132+bud} ${cx+bud} ${132+bud*1.6} ${cx+bud} 132 C${cx+bud} ${132-bud*1.6} ${197+bud*.28} ${top} 192 116Z`;
      const separated=t===4||t===0;
      let graphic=shell(body+(separated?'Q197 132 192 116Z':connected))+(t===4?shell(blob(cx,132,bud)):'');
      graphic+=disc(82,152,18,'none',green,1.4)+disc(110,172,5,water,green,1.2)+disc(87,102,7,water,green,1.2)+
        nucleus(t===2?155:122,125,18)+(t>=3?nucleus(cx,126,14):'');
      if(t===3)graphic+=path('M192 116V148',wall,7)+path('M187 116V148 M197 116V148',mem,2.3);
      graphic+=text(114,27,'Tế bào mẹ',ink,17)+(t>0?text(t===4?297:267,27,t===4?'Tế bào con':'Chồi',green,17):'');
      if(t>0&&t<4)graphic+=path(`M${cx+bud*.58} 45V${132-bud*.68}`,green,1.6)+disc(cx+bud*.58,132-bud*.68,3.8,green);
      const ext=[t===2?155:122,37,42][layer],ey=[125,116,116][layer];
      const desc=['Nhân','Vách ngoài','Màng sinh chất'][layer];
      graphic+=path(`M${ext} ${ey} V223 H112`,[purple,amber,green][layer],1.4)+disc(ext,ey,3.4,[purple,amber,green][layer])+
        text(112,244,desc,[purple,amber,green][layer],16);
      if(t>0&&t<4)graphic+=path('M193 153 L224 223 H273',muted,1.4)+text(273,244,t===3?'Vách ngăn':'Cổ chồi',muted,15);
      graphic+=series(5,j=>disc(114+j*38,271,j===t?6.5:4,j===t?green:edge));
      return {art:svg(notes[t],289,graphic),caption:'Sơ đồ nảy chồi. Các chấm dưới hình biểu thị thứ tự khung, không biểu thị thời lượng.',
        facts:[['Khung hình',`${t+1} / 5`],['Số nhân',t<3?'1':'2'],['Khối rời nhau',t<4?'1':'2']],
        read:`<b>${notes[t]}</b> `+['Nhân có màng bao là dấu hiệu tổ chức tế bào nhân thực.','Vách ở phía ngoài cùng, giúp tế bào chịu lực.','Màng sinh chất ở phía trong vách, kiểm soát sự trao đổi chất qua màng.'][layer],
        steps:[
          'Theo đường viền qua nhiều khung. Phần lồi xuất hiện cục bộ rồi lớn dần thành chồi.',
          'So khung 3 với khung 4 để thấy sự khác nhau giữa một nhân và hai nhân. Vách ngăn ở cổ chồi xuất hiện trước lúc hai phần tách hẳn trên hình.',
          'So khung 4 với khung 5. Đếm nhân và đếm các khối đã tách rời là hai cách đếm khác nhau. Số nhân không cho biết số bộ nhiễm sắc thể trong mỗi nhân.',
          'Hình lược giản một kiểu sinh sản của nấm men. Kích thước và màu của vách, màng và bào quan chỉ mang tính minh họa.'
        ]};
    },
    quiz:[
      ()=>test('Khi một chồi vừa nhú, dấu hiệu nào xuất hiện sớm nhất trong chuỗi hình?', ['Hai khối rời nhau','Một chỗ lồi trên mẹ','Hai nhân đã tách'],1,'Khung 2 cho thấy chỗ lồi ở bên phải. Chồi còn nối với tế bào mẹ.',{t:1,layer:1}),
      ()=>test('Trong khung có hai nhân nhưng mẹ và chồi vẫn dính nhau, đếm theo số khối rời nhau được bao nhiêu?', ['Một khối','Hai khối','Ba khối'],0,'Ở khung 4 có vách ngăn tại cổ chồi, nhưng chỉ đến khung 5 mới thấy hai khối rời.',{t:3,layer:0}),
      ()=>test('Từ bên ngoài đi vào, cấu trúc nào giúp chịu lực và cấu trúc nào kiểm soát chất qua màng?', ['Nhân rồi vách','Màng rồi vách','Vách rồi màng'],2,'Đường viền dày bên ngoài là vách. Đường mảnh phía trong biểu diễn màng sinh chất.',{t:2,layer:2}),
      ()=>test('Khi mẹ và con vừa tách, nhìn thấy mỗi tế bào có một nhân. Biết được bội thể của chúng chưa?', ['Chắc chắn n','Chưa đủ dữ kiện','Chắc chắn 2n'],1,'Đơn bội và lưỡng bội nói về số bộ nhiễm sắc thể trong nhân. Cả hai dạng đều có thể chỉ mang một nhân.',{t:4,layer:0})
    ]
  });


  // Mô hình phân bổ thông lượng chuẩn hóa. Không suy ra nồng độ hay điện thế từ lưu lượng.
  const flux=({j,r})=>({pump:j,leak:j*r/100,active:j*(100-r)/100});
  add({
    subject:'T',id:'ho-hap',title:'H⁺ trở về chất nền bằng đường nào?',subtitle:'Tách dòng proton qua ATP synthase khỏi dòng rò. So sánh hai trường hợp tạo ít ATP dù dòng bơm H⁺ khác nhau.',
    href:'sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-6',
    source:['Jastroch và cộng sự · Dòng rò proton','https://pmc.ncbi.nlm.nih.gov/articles/PMC3122475/'],
    controls:[range('j','Dòng H⁺ bơm ra',100,20,100,10,' đv'),range('r','Tỉ lệ rò',20,0,80,5,'%')],
    summary:'Tách hai dòng H⁺ và đọc giới hạn mô hình',
    render(s){
      const {pump,active,leak}=flux(s);
      function arrow(x,y,end,w,c){
        if(!w)return path(`M${x} ${y}V${end}`,muted,1.5,'none','stroke-dasharray="4 6"');
        const dir=end>y?1:-1,b=3+.14*w,u=end-11*dir;
        return path(`M${x} ${y}V${u}`,c,b)+
          path(`M${x-b*.6-3} ${u}L${x} ${end}L${x+b*.6+3} ${u}Z`,c,1,c)+
          trail(`M${x} ${y}V${u}`,paper,Math.min(b*.38,3));
      }
      const diagram=text(190,22,'Khoang gian màng',ink,16)+
        text(62,56,`↑ ${fmt(pump)}`,blue,18)+text(193,56,`↓ ${fmt(active)}`,green,18)+text(322,56,leak?`↓ ${fmt(leak)}`:'0',amber,18)+
        box(12,110,356,39,mint,3)+
        series(23,i=>{const x=19+i*15.45;return path(`M${x-2} 117v10 M${x+2} 117v10 M${x-2} 142v-10 M${x+2} 142v-10`,green,1)+disc(x,114,4.5,paper,green,1.3)+disc(x,145,4.5,paper,green,1.3)})+
        box(36,96,52,67,water,12,blue,2)+box(172,96,42,61,mint,12,green,2)+box(185,150,16,34,mint,4,green,2)+
        box(160,170,66,32,mint,16,green,2)+
        arrow(62,191,72,pump,blue)+arrow(193,72,193,active,green)+arrow(322,72,191,leak,amber)+
        text(62,221,'Bơm H⁺',blue,15)+text(193,221,'ATP synthase',green,15)+text(322,221,'Rò H⁺',amber,15)+
        text(62,243,'Chuỗi hô hấp',muted,13)+text(193,243,'ADP + Pᵢ → ATP',green,14)+text(322,243,'Tỏa nhiệt',muted,13)+
        text(190,273,'Chất nền ty thể',ink,16);
      return {art:svg(`Bơm ra ${pump}, trở về qua ATP synthase ${fmt(active)}, rò ${fmt(leak)} đơn vị dòng proton.`,286,diagram),
        caption:'Dải ngang là màng trong ty thể. Mũi tên biểu diễn hướng và độ lớn tương đối của dòng H⁺. Đơn vị dòng được quy ước cho bài này.',
        facts:[['Qua ATP synthase',fmt(active)+' đv'],['Đi đường rò',fmt(leak)+' đv'],['Qua enzyme / tổng',pct(100-s.r)]],
        read:`Cứ ${fmt(pump)} đơn vị H⁺ được bơm ra, <b>${fmt(active)} đơn vị trở về qua ATP synthase</b>. `+
          (leak?`Phần còn lại đi đường rò, làm tiêu tán năng lượng của gradient dưới dạng nhiệt.`:'Toàn bộ dòng về đi qua ATP synthase trong trường hợp lý tưởng này.')+
          ' Số trên hình đo dòng proton, không phải số phân tử ATP.',
        steps:[
          'Năng lượng từ dòng electron đi tới O₂ giúp bơm H⁺ từ chất nền qua màng trong vào khoang gian màng. Các mũi tên trên hình chỉ mô tả H⁺.',
          `Giả sử ổn định, H⁺ chỉ trở về theo hai đường. Dòng rò = ${pump} × ${s.r}% = ${fmt(leak)}. Dòng qua ATP synthase = ${pump} − ${fmt(leak)} = ${fmt(active)}.`,
          'Nếu số H⁺ cần cho mỗi ATP giữ nguyên, tốc độ tạo ATP nhờ phosphoryl hóa oxy hóa tỉ lệ với dòng qua ATP synthase. Không tính ATP tạo trực tiếp ở các phản ứng khác.',
          'Hai thanh trượt biểu diễn các giả định để so sánh. Trong tế bào thật, dòng bơm và dòng rò phụ thuộc cả gradient điện hóa. Hai số này chưa đủ để tính điện thế màng hoặc tốc độ tiêu thụ O₂.'
        ]};
    },
    quiz:[
      s=>{const r=s.r<=60?s.r+20:s.r-20;return compare(`Giữ dòng bơm ở ${s.j} đơn vị và đổi phần rò từ ${s.r}% sang ${r}%. Dòng qua ATP synthase sẽ thế nào?`,flux(s).active,flux({...s,r}).active,'đơn vị','Ở cùng dòng bơm, mỗi đơn vị rò thêm làm giảm một đơn vị đi qua enzyme.',{r})},
      s=>{const j=s.j<=80?s.j+20:s.j-20;return compare(`Chuyển dòng bơm từ ${s.j} sang ${j} đơn vị, giữ tỉ lệ rò. Tỉ lệ H⁺ trở về qua ATP synthase thay đổi thế nào?`,100-s.r,100-s.r,'%','Tỉ lệ qua enzyme bằng 100% trừ tỉ lệ rò. Lượng tuyệt đối qua enzyme vẫn đổi.',{j})},
      ()=>test('Dòng bơm là 80 đơn vị, có 25% đi đường rò. Bao nhiêu đơn vị qua ATP synthase?', ['20','60','80'],1,'20 đơn vị đi đường rò và 80 − 20 = 60 đơn vị qua ATP synthase.',{j:80,r:25}),
      ()=>test('Mô hình A bơm 100 đơn vị, rò 50%. Mô hình B bơm 50 đơn vị, không rò. Nếu chi phí H⁺ cho mỗi ATP bằng nhau, bên nào tổng hợp ATP qua enzyme nhanh hơn?', ['A','B','Bằng nhau'],2,'Cả hai đều có 50 đơn vị qua ATP synthase. Hình hiện mô hình A. Cùng một mức sản xuất ATP có thể đi kèm những dòng bơm khác nhau.',{j:100,r:50})
    ]
  });


  // Phép lai phân tích ba điểm với N = 1 000 cá thể, nhập r theo đơn vị phần trăm.
  function linkage({ab,bc,d}){
    const left=ab*10-d,right=bc*10-d,parent=1000-left-right-d;
    return {left,right,parent,ac:(left+right)/10,total:ab+bc};
  }
  add({
    subject:'D',id:'ban-do-gen',title:'Khoảng nào bị bỏ sót trên bản đồ gen?',subtitle:'Đọc 1 000 con lai theo ba dấu chuẩn A, B, C. Che điểm giữa để xem vì sao hai đầu có thể đánh lừa ta.',
    href:'sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-3',
    source:['TRU · Bản đồ di truyền ba điểm','https://opengenetics.pressbooks.tru.ca/chapter/summary-11/'],
    controls:[range('ab','Tái tổ hợp A–B',10,5,20,1,'%'),range('bc','Tái tổ hợp B–C',15,5,20,1,'%'),range('d','Số con tái tổ hợp kép',20,0,40,1,' con'),buttons('hide','Điểm quan sát',0,['A, B và C','Chỉ A và C'])],
    summary:'Đếm các lớp rồi cộng khoảng',
    render(s){
      const {ab,bc,d,hide}=s,{left,right,parent,ac,total}=linkage(s);
      const middle=30+320*ab/total;
      const rows=[
        ['Bố mẹ','ABC / abc','AC / ac',parent,muted],
        ['Đơn A–B','Abc / aBC','Ac / aC',left,green],
        ['Đơn B–C','ABc / abC','Ac / aC',right,green],
        ['Kép','AbC / aBc','AC / ac',d,purple]
      ];
      const graphic=path('M30 48H350',edge,9)+
        (hide?path('M30 48H350',green,4)+text(190,23,`Tái tổ hợp A–C · ${pct(ac)}`,green,16):
          path(`M30 48H${middle}`,green,4)+path(`M${middle} 48 H350`,blue,4)+
          text((30+middle)/2,24,ab+' cM',green,14)+text((middle+350)/2,24,bc+' cM',blue,14)+
          disc(middle,48,7,purple)+text(middle,76,'B',purple,17))+
        disc(30,48,7,green)+text(30,76,'A',ink,17)+disc(350,48,7,blue)+text(350,76,'C',ink,17)+
        text(16,106,'Lớp gốc',muted,14,'start')+text(181,106,hide?'Hai đầu':'Giao tử',muted,14)+text(360,106,'Số con',muted,14,'end')+
        series(4,i=>{
          const [group,alleles,outer,count,col]=rows[i],y=131+i*40;
          const c=hide&&(i===0||i===3)?purple:col;
          return box(9,y-18,361,35,hide&&(i===0||i===3)?violet:paper,6)+
            text(16,y+4,group,ink,15,'start')+text(181,y+4,hide?outer:alleles,hide&&(i===0||i===3)?ink:c,16)+
            text(360,y+4,count,ink,16,'end')+box(15,y+12,340*count/1000,3,c,1.5);
        });
      return {art:svg(`Pha ABC trên abc. ${parent} con thuộc lớp bố mẹ, ${left} đơn A–B, ${right} đơn B–C, ${d} kép.`,278,graphic),
        caption:hide?'Hai hàng tô tím cho cùng cặp dấu ở hai đầu. Tên lớp gốc được giữ để đối chiếu.':'Mỗi hàng gộp hai lớp giao tử đối ứng. Bề dài mỗi vạch dưới hàng tỉ lệ với số con.',
        facts:[['Bản đồ cộng',total+' cM'],['Tái tổ hợp A–C',pct(ac)],['Kép / tổng',pct(d/10)]],
        read:`Pha bố mẹ là <b>ABC / abc</b>. `+
          (hide?'Khi chỉ nhìn A và C, cả ABC và AbC đều cho AC. Cặp abc và aBc cũng giống hệt nhau ở hai đầu.':'Trong lớp kép AbC và aBc, alen giữa đã đổi so với tổ hợp bố mẹ trong khi hai đầu vẫn đi cùng nhau.')+
          (d?` Bỏ qua ${d} con tái tổ hợp kép làm tần số tính qua hai đầu thấp hơn tổng hai tần số từng khoảng ${fmt(d/5)} điểm phần trăm.`:' Khi không có lớp kép, hai cách tính trùng nhau trong mô hình này.'),
        steps:[
          'Phép lai phân tích giả định ABC/abc × abc/abc, các lớp có sức sống như nhau. Xét các khoảng đủ ngắn để bỏ qua nhiều trao đổi trong cùng một khoảng. Khi đó 1% tái tổ hợp trong một khoảng xấp xỉ 1 cM.',
          `Mỗi con tái tổ hợp kép được tính vào cả hai khoảng. Lớp đơn A–B có ${ab} × 10 − ${d} = ${left} con. Lớp đơn B–C có ${bc} × 10 − ${d} = ${right} con.`,
          `Nhìn riêng A và C, chỉ hai lớp đơn cho tổ hợp mới. rAC = (${left} + ${right}) / 1 000 = ${pct(ac)}.`,
          `Bản đồ cộng hai khoảng dài xấp xỉ ${ab} + ${bc} = ${total} cM. Khi đếm trực tiếp, lấy (${left} + ${right} + 2 × ${d}) / 1 000 × 100 = ${total}.`,
          'Thanh trượt số con kép giữ nguyên tổng từng khoảng và thay đổi các lớp đơn tương ứng. Đây là bảng giả định để luyện cách đếm, không áp đặt hai khoảng độc lập.'
        ]};
    },
    quiz:[
      s=>{const d=s.d<=30?s.d+10:s.d-10;return compare(`Giữ nguyên tần số từng khoảng, đổi số con kép từ ${s.d} sang ${d}. Tỉ lệ tái tổ hợp A–C sẽ thế nào?`,linkage(s).ac,linkage({...s,d}).ac,'%','Mỗi con kép thay thế một lượt ở từng lớp đơn. Hai đầu của nó vẫn mang tổ hợp bố mẹ.',{d,hide:1})},
      ()=>test('Với pha ABC / abc, tổ hợp nào trông giống lớp bố mẹ nếu che B nhưng thực ra tái tổ hợp ở cả hai khoảng?', ['AbC','Abc','ABc'],0,'AbC giữ A và C, chỉ đổi alen giữa. Che B sẽ không phân biệt được AbC với ABC.',{ab:10,bc:15,d:20,hide:1}),
      ()=>test('Có 80 con đơn A–B, 130 con đơn B–C và 20 con kép trên 1 000 con. Khoảng cách cộng A–B–C là bao nhiêu?', ['21 cM','23 cM','25 cM'],2,'Tính (80 + 130 + 2 × 20) / 1 000 × 100 = 25 cM. Đếm 20 con kép một lần chỉ cho 23, sai vì mỗi con kép góp vào hai khoảng.',{ab:10,bc:15,d:20,hide:0}),
      ()=>test('Hai khoảng có tần số tái tổ hợp 10% và 15%. Nếu độc lập, kỳ vọng bao nhiêu con tái tổ hợp kép trong 1 000 con?', ['25 con','15 con','150 con'],1,'Nhân hai xác suất rồi nhân cỡ mẫu. 0,10 × 0,15 × 1 000 = 15 con. Đây là số kỳ vọng, số quan sát trong bảng có thể khác.',{ab:10,bc:15,d:15,hide:0})
    ]
  });
  window.StudioLabs=[...(window.StudioLabs||[]),...models];
})();
