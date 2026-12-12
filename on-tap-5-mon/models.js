/* QTSH | four independent quantitative models. Inputs in displayed units. */
(function () {
  'use strict';
  const ink='#192f34', muted='#496467', teal='#08776c', clay='#bd4c24', mist='#d2e3df';
  const fmt=(x,p=1)=>Number(x.toFixed(p)).toLocaleString('vi-VN',{maximumFractionDigits:p});
  const pct=x=>fmt(100*x,2)+'%';
  const sign=x=>x>1e-9?1:x< -1e-9?-1:0;
  const line=(x,y,u,v,c=mist,w=1,attr='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" ${attr}/>`;
  const rect=(x,y,w,h,fill,r=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="2"/>`;
  const label=(x,y,str,c=ink,a='middle',size=15,b=650)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${size}" font-weight="${b}">${str}</text>`;
  const path=(d,c,w=3,attr='')=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${attr}/>`;
  const curve=(x,y)=>Array.from({length:81},(_,i)=>(i?'L':'M')+x(i/80).toFixed(2)+' '+y(i/80).toFixed(2)).join(' ');
  const flow=(d,c,w=5,reverse=false)=>path(d,c,w)+path(d,'white',Math.max(1,w/5),`opacity=".76" stroke-dasharray="4 20" class="q-stream${reverse?' q-back':''}"`);
  const svg=(title,body)=>`<svg viewBox="0 0 430 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const styles=`
    .qlab{color:${ink};font:inherit;line-height:1.55;container-type:inline-size;text-align:left;overflow-wrap:anywhere}
    .qlab *{box-sizing:border-box}
    .qlab .q-flex{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:center}
    .qlab .q-chart{background:#f5f9f7;border:1px solid #d9e7e2;border-radius:18px;overflow:hidden;padding:8px}
    .qlab svg{display:block;width:100%;height:auto;max-width:570px;margin:auto;font-family:inherit}
    .qlab svg text{font-family:inherit;text-transform:none;letter-spacing:normal}
    .qlab .q-legend{text-align:center;color:${muted};font-size:13px;line-height:1.45;margin:2px 0 4px}
    .qlab .q-stream{animation:q-stream 1.4s linear infinite}
    .qlab .q-back{animation-direction:reverse}
    @keyframes q-stream{to{stroke-dashoffset:-24}}
    @media(prefers-reduced-motion:reduce){.qlab .q-stream{animation:none}}
    .qlab .q-knob{display:block;margin:0;color:${ink};font-size:14px;font-weight:550}
    .qlab .q-knob+.q-knob{margin-top:8px}
    .qlab .q-pair,.qlab .q-actions{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px 9px}
    .qlab .q-pair b{font-size:14px;letter-spacing:0;font-weight:700;white-space:nowrap;color:${teal};font-variant-numeric:tabular-nums}
    .qlab input[type=range]{display:block;padding:0;margin:0;accent-color:${teal};width:100%;height:32px;cursor:pointer;background:transparent;box-shadow:none;border:0}
    .qlab button{appearance:none;background:white;border:1px solid #bbd1cb;color:${ink};font:inherit;font-size:14px;font-weight:650;text-transform:none;letter-spacing:normal;white-space:normal;box-shadow:none;height:auto;text-align:center;line-height:1.3;cursor:pointer;border-radius:10px;padding:8px 13px;min-height:40px}
    .qlab button:hover{background:#f1f9f5;border-color:${teal};color:${teal}}
    .qlab button:focus-visible,.qlab input:focus-visible,.qlab summary:focus-visible{outline:3px solid #4caaa1;outline-offset:3px}
    .qlab button[aria-pressed=true],.qlab button.q-next{color:white;background:${teal};border-color:${teal}}
    .qlab .q-actions{justify-content:flex-start;gap:6px;margin-top:9px}
    .qlab .q-actions button{flex:1 1 auto}
    .qlab .q-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:16px 0 12px;gap:6px}
    .qlab .q-metrics span{display:block;font-size:13px;line-height:1.43;color:${muted}}
    .qlab .q-metrics strong{font-size:clamp(16px,3.9cqw,23px);line-height:1.35;color:${ink};letter-spacing:-.025em;font-variant-numeric:tabular-nums}
    .qlab .q-metrics div:first-child strong{color:${teal}}
    .qlab .q-context,.qlab .q-calc,.qlab .q-read,.qlab .q-quiz{font-size:15px;line-height:1.55;margin:0}
    .qlab .q-context{margin-bottom:13px;color:${muted}}
    .qlab .q-calc{margin:8px 0 0;padding:0;border:none;background:transparent}
    .qlab .q-calc summary{display:list-item;cursor:pointer;font-weight:650;color:${teal};padding:6px 0}
    .qlab .q-calc ol{margin:5px 0 12px;padding:0 0 0 24px}
    .qlab .q-calc li{padding:2px 0 2px 3px}
    .qlab .q-calc li::marker{font-weight:700;color:${teal}}
    .qlab .q-quiz{padding:15px 16px;border-radius:14px;background:#f8f4ec;margin-top:16px}
    .qlab .q-quiz b{color:#8b431e}
    .qlab .q-quiz .q-good{color:#076b5d}
    .qlab .q-reset{min-height:36px;border-color:transparent;font-size:13px;color:${muted};background:transparent;padding:5px 2px}
    @container (min-width:665px){.qlab .q-flex{grid-template-columns:minmax(0,1.6fr) minmax(245px,1fr);gap:24px}}
    @container (max-width:350px){.qlab .q-metrics{display:flex;flex-direction:column}.qlab .q-metrics div{display:flex;align-items:center;justify-content:space-between}}
  `;
  // Each prediction applies a reversible, controlled change to the same live model.
  function model(spec) {
    const {id,subject,title,subtitle,route,context,inputs,render,trial}=spec;
    return {id,subject,title,subtitle,href:'index.html#'+route,mount(el) {
      const initial=Object.fromEntries(inputs.map(([key,,,value])=>[key,value]));
      let state={...initial}, turn=0, last=null, quiz;
      el.innerHTML=`<section class="qlab"><style>${styles}</style>
        <div class="q-context">${context}</div>
        <div class="q-flex">
          <div class="q-chart"></div>
          <div class="q-controls">${inputs.map(([key,name,unit,value,min,max,step])=>Array.isArray(min)?
            `<div class="q-actions" role="group" aria-label="${name}">${min.map((v,i)=>`<button type="button" data-mode="${key}" data-num="${i}">${v}</button>`).join('')}</div>`:
            `<label class="q-knob"><span class="q-pair">${name}<b data-val="${key}"></b></span><input type="range" aria-label="${name}" data-param="${key}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
          ).join('')}</div>
        </div>
        <div class="q-metrics"></div><div class="q-read"></div>
        <details class="q-calc"><summary>Xem phép tính theo từng bước</summary><ol></ol></details>
        <div class="q-quiz" aria-live="polite"></div>
        <button class="q-reset" type="button" data-act="reset">↺ Đặt lại số liệu ban đầu</button></section>`;
      const root=el.querySelector('.qlab'), get=s=>root.querySelector(s);
      function draw(feedback='') {
        const {image,metrics,read,steps}=render(state);
        get('.q-chart').innerHTML=image+'<div class="q-legend">'+spec.legend+'</div>';
        get('.q-metrics').innerHTML=metrics.map(([name,value])=>`<div><span>${name}</span><strong>${value}</strong></div>`).join('');
        get('.q-read').innerHTML=read;
        get('.q-calc ol').innerHTML=steps.map(x=>`<li>${x}</li>`).join('');
        inputs.forEach(([key,,unit,,,max])=>{
          if(max===undefined) return;
          const v=fmt(state[key],3)+(unit?' '+unit:'');
          const slider=get('[data-param="'+key+'"]');
          slider.value=state[key];slider.setAttribute('aria-valuetext',v);
          get('[data-val="'+key+'"]').textContent=v;
        });
        root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.num===state[b.dataset.mode])));
        quiz=trial(state,turn);
        get('.q-quiz').innerHTML=feedback?
          `${feedback}<div class="q-actions"><button type="button" data-act="undo">Quay lại trước khi đổi</button><button class="q-next" type="button" data-act="next">Dự đoán tiếp →</button></div>`:
          `<b>Dự đoán trước khi đổi</b><br>${quiz.ask}<div class="q-actions">${quiz.choices.map((c,i)=>`<button type="button" data-answer="${i}">${c}</button>`).join('')}</div>`;
      }
      root.addEventListener('input',e=>{
        const key=e.target.dataset.param;
        if(key){state[key]=+e.target.value;draw();}
      });
      root.addEventListener('click',e=>{
        const btn=e.target.closest('button');
        if(!btn) return;
        const {act,answer,mode,num}=btn.dataset;
        if(mode){state[mode]=+num;draw();return;}
        if(act==='reset'){state={...initial};turn=0;draw();return;}
        if(act==='undo'){state=last;turn--;draw();}
        if(act==='next')draw();
        if(answer!==undefined){
          last={...state};state={...state,...quiz.adjust};turn++;
          const head=+answer===quiz.correct?'<b class="q-good">Dự đoán đúng.</b>':'<b>Đáp án đúng là “'+quiz.choices[quiz.correct]+'”.</b>';
          draw(quiz.ask+'<br>'+head+' '+quiz.note);
        }
        get('.q-quiz button').focus({preventScroll:true});
      });
      draw();
    }};
  }
  function change(ask,adjust,a,b,unit,note,precision=2) {
    while(sign(b-a)&&fmt(a,precision)===fmt(b,precision)&&precision<7)precision++;
    return {ask,adjust,choices:['Tăng','Giảm','Không đổi'],correct:sign(b-a)>0?0:sign(b-a)<0?1:2,
      note:`${fmt(a,precision)} → ${fmt(b,precision)}${unit==='%'?'':' '}${unit}. ${note}`};
  }
  // Ideal single-pass heat exchanger. Axial coordinate follows the hot fluid.
  function heat({hot,cold,ua,parallel}) {
    const min=Math.min(hot,cold), z=min/Math.max(hot,cold), n=ua/min;
    const e=Math.exp(-n*(1-z));
    const eps=parallel?-Math.expm1(-n*(1+z))/(1+z):z===1?n/(1+n):(1-e)/(1-z*e);
    const q=80*min*eps;
    return {min,z,n,eps,q,th:100-q/hot,tc:20+q/cold};
  }
  const ntu=model({
    id:'ntu',subject:'N',route:'N5/doc-dang/4',title:'Trao đổi nhiệt ε–NTU',
    subtitle:'Dòng nào quyết định công suất cực đại?',
    legend:'Đường trên là dòng nóng. Mũi tên chỉ chiều chuyển động của từng dòng.',
    context:'Dòng nóng vào ở 100 °C, dòng lạnh vào ở 20 °C. Hai dòng qua thiết bị một lượt, không đổi pha, không thất thoát nhiệt. Thử đảo chiều dòng lạnh.',
    inputs:[['hot','C nóng','kW/K',3,1,6,.5],['cold','C lạnh','kW/K',2,1,6,.5],['ua','Tích UA','kW/K',4,.5,9,.5],['parallel','Kiểu bố trí','',0,['Ngược chiều','Cùng chiều']]],
    render(s){
      const {hot,cold,ua,parallel:p}=s,{min,z,n,eps,q,th,tc}=heat(s);
      const a=ua*(1/hot+(p?1:-1)/cold);
      const f=t=>a===0?t:Math.expm1(-a*t)/Math.expm1(-a);
      const X=t=>53+t*324,Y=t=>169-1.5*(t-20);
      const eq=p?'ε = [1 − exp(−NTU × (1 + z))] / (1 + z)':z===1?'Khi z = 1, ε = NTU / (1 + NTU)':'Đặt E = exp[−NTU × (1 − z)]. Khi đó ε = (1 − E) / (1 − zE)';
      const graph=[20,40,60,80,100].map(v=>line(53,Y(v),377,Y(v))+label(36,Y(v)+5,v,muted,'end',14,500)).join('')+
        label(15,25,'°C',muted,'start',14)+label(53,25,'Nóng vào 100°',clay,'start')+label(377,25,'Ra '+fmt(th)+'°',clay,'end')+
        flow(curve(X,t=>Y(100+(th-100)*f(t))),clay)+
        flow(curve(X,t=>Y(p?20+(tc-20)*f(t):tc+(20-tc)*f(t))),teal,5,!p)+
        dot(53,Y(100),clay)+dot(377,Y(th),clay)+dot(X(p?0:1),Y(20),teal)+dot(X(p?1:0),Y(tc),teal)+
        label(53,196,p?'Lạnh vào 20°':'Ra '+fmt(tc)+'°',teal,'start')+label(377,196,p?'Ra '+fmt(tc)+'°':'Lạnh vào 20°',teal,'end')+
        label(215,25,'→',clay,'middle',20)+label(215,196,p?'→':'←',teal,'middle',20)+label(215,219,'Vị trí dọc thiết bị',muted,'middle',13,500);
      return {image:svg('Nhiệt độ dọc thiết bị. Dòng nóng ra '+fmt(th)+' °C, dòng lạnh ra '+fmt(tc)+' °C.',graph),
        metrics:[['Tải nhiệt',fmt(q,2)+' kW'],['Hiệu quả ε',pct(eps)],['NTU',fmt(n,2)]],
        read:(hot===cold?'Hai suất nhiệt dung bằng nhau nên hai dòng đổi nhiệt độ một lượng như nhau.':
          'Dòng '+(hot<cold?'nóng':'lạnh')+' có C nhỏ hơn. Cùng nhận hoặc nhả một lượng nhiệt, dòng này đổi nhiệt độ nhiều hơn.')+
          (tc>th?' Hai cửa ra ở hai đầu khác nhau. Tại từng vị trí, đường nóng vẫn ở trên đường lạnh.':' Đọc hai nhiệt độ trên cùng một đường thẳng đứng để so sánh tại một vị trí.'),
        steps:[`C = ṁcₚ. C nhỏ nhất bằng ${fmt(min)} kW/K. Nếu dòng này đổi đủ 80 K thì Q̇ₘₐₓ = ${fmt(min)} × 80 = ${fmt(80*min)} kW.`,
          `NTU = UA / Cₘᵢₙ = ${fmt(ua)} / ${fmt(min)} ≈ ${fmt(n,3)}. Tỉ số z = Cₘᵢₙ / Cₘₐₓ ≈ ${fmt(z,3)}.`,
          `${eq} ≈ ${fmt(eps,4)}. Công suất Q̇ = εQ̇ₘₐₓ ≈ ${fmt(q,2)} kW.`,
          `T nóng ra = 100 − Q̇ / ${fmt(hot)} ≈ ${fmt(th,2)} °C. T lạnh ra = 20 + Q̇ / ${fmt(cold)} ≈ ${fmt(tc,2)} °C.`]};
    },
    trial(s,i){
      if(i%2===0){
        const adjust={parallel:1-s.parallel};
        return change('Giữ nguyên cả ba thanh trượt và đổi sang '+(s.parallel?'ngược':'cùng')+' chiều. Tải nhiệt sẽ thế nào?',adjust,heat(s).q,heat({...s,...adjust}).q,'kW','Ngược chiều giữ chênh lệch nhiệt độ hữu ích tốt hơn dọc thiết bị ở cùng UA và hai suất nhiệt dung này.');
      }
      const key=s.hot>s.cold?'hot':'cold';
      const adjust={[key]:s[key]<6?s[key]+.5:s[key]-.5};
      return change('Nếu đổi C '+(key==='hot'?'nóng':'lạnh')+' thành '+fmt(adjust[key])+' kW/K, công suất cực đại Q̇ₘₐₓ sẽ thế nào?',adjust,heat(s).min*80,heat({...s,...adjust}).min*80,'kW','Q̇ₘₐₓ phụ thuộc C nhỏ nhất và nhiệt độ hai cửa vào. Tải thực còn phụ thuộc ε.');
    }
  });
  // A long cylindrical wire, fixed surface temperature. Resistances per metre.
  function wire({d,k,h}){
    const r=3+d,rc=1000*k/h,cond=Math.log(r/3)/(2*Math.PI*k),conv=1000/(2*Math.PI*r*h);
    return {r,rc,cond,conv,q:60/(cond+conv)};
  }
  const insulation=model({
    id:'cach-nhiet',subject:'N',route:'N3/doc-dang/6',title:'Bán kính cách nhiệt tới hạn',
    subtitle:'Khi nào bọc thêm lại làm dây mất nhiệt nhanh hơn?',
    legend:'Chấm xanh là điểm đang xét. Chấm cam là cực đại. Nét ngang đứt là mức tỏa nhiệt của dây trần.',
    context:'Dây trụ dài có bán kính 3 mm, mặt dây ở 85 °C, không khí ở 25 °C. Xét truyền nhiệt ổn định, bỏ qua bức xạ và giữ h không đổi khi bọc.',
    inputs:[['d','Bề dày lớp bọc','mm',2,0,20,.5],['k','Hệ số dẫn nhiệt k','W/(m·K)',.06,.04,.08,.005],['h','Đối lưu ngoài h','W/(m²·K)',10,4,20,1]],
    render(s){
      const {d,k,h}=s,{r,rc,cond,conv,q}=wire(s),bare=wire({...s,d:0}).q;
      const qAt=t=>wire({...s,d:t*20}).q;
      const peak=Math.max(0,(rc-3)/20),qmax=qAt(peak),qmin=Math.min(bare,qAt(1));
      const X=t=>182+220*t,Y=v=>160-95*(v-qmin)/(qmax-qmin);
      const radii=7+(r-3)*2.35;
      const diagram=label(80,29,'Mặt cắt',ink)+label(182,29,'Nhiệt mất trên 1 m',ink,'start')+
        '<circle cx="80" cy="111" r="'+radii+'" fill="#c7e8df" stroke="'+teal+'" stroke-width="2"/>'+
        '<circle cx="80" cy="111" r="7" fill="'+clay+'"/>'+
        '<circle cx="80" cy="111" r="'+(7+(rc-3)*2.35)+'" stroke="'+clay+'" fill="none" stroke-dasharray="3 3" stroke-width="1.8"/>'+
        line(80,111,80+radii,111,ink,2)+dot(80+radii,111,ink,3)+
        label(80,197,'r = '+fmt(r)+' mm',teal)+label(80,217,'r tới hạn = '+fmt(rc,2),clay,'middle',13)+
        line(182,48,182,176)+line(182,176,402,176)+
        line(182,Y(bare),402,Y(bare),muted,1,'stroke-dasharray="4 4"')+
        line(X(peak),Y(qmax),X(peak),176,clay,1.6,'stroke-dasharray="4 4"')+
        path(curve(X,t=>Y(qAt(t))),teal,3.5)+dot(X(peak),Y(qmax),clay)+
        label(X(peak),Y(qmax)-13,fmt(qmax,2)+' W/m',clay,peak<.2?'start':peak>.7?'end':'middle',14)+
        line(X(d/20),Y(q),X(d/20),176,teal,1.8)+dot(X(d/20),Y(q),teal,6)+
        [0,5,10,15,20].map(n=>label(X(n/20),196,n,muted,'middle',13)).join('')+
        label(292,217,'Bề dày lớp bọc (mm)',muted,'middle',13);
      return {image:svg('Hình cắt dây và đồ thị tổn thất. Cực đại tại bề dày '+fmt(peak*20,2)+' mm.',diagram),
        metrics:[['Tỏa nhiệt',fmt(q,2)+' W/m'],['Dây trần',fmt(bare,2)+' W/m'],['Bán kính tới hạn',fmt(rc,2)+' mm']],
        read:(rc<=3?'Ngay khi chưa bọc, bán kính dây đã bằng hoặc lớn hơn bán kính tới hạn. Bọc thêm sẽ làm giảm tổn thất.':sign(r-rc)<0?'Diện tích ngoài đang tăng đủ nhanh để phần giảm trở đối lưu lớn hơn phần tăng trở dẫn. Bọc dày thêm một chút sẽ làm tổn thất tăng.':sign(r-rc)===0?'Tổng trở nhỏ nhất tại điểm này. Nhiệt tỏa ra mạnh nhất.':'Đã qua cực đại. Bọc thêm làm giảm tổn thất, nhưng cần so với đường ngang nét đứt để biết dây có tỏa ít nhiệt hơn khi chưa bọc hay chưa.')+
          ' Nét đứt màu cam đánh dấu bán kính tới hạn trên mặt cắt.',
        steps:[`Bán kính ngoài r = 3 + ${fmt(d)} = ${fmt(r)} mm. Bán kính tới hạn k/h = ${fmt(k,3)} / ${h} m ≈ ${fmt(rc,2)} mm.`,
          `Trên đoạn dài 1 m, trở dẫn qua lớp bọc bằng ln(${fmt(r)} / 3) / (2πk) ≈ ${fmt(cond,3)} K/W.`,
          `Đổi bán kính ra mét. Trở đối lưu ngoài bằng 1 / (2πrh) ≈ ${fmt(conv,3)} K/W.`,
          `Chia 60 K cho tổng hai trở, thu được ${fmt(q,2)} W trên 1 m dây. Với dây trần, chỉ còn trở đối lưu tại r = 3 mm.`]};
    },
    trial(s,i){
      const d=i%2===0?(s.d<17?s.d+3:s.d-3):(s.d===0?8:0);
      const adj={d};
      return change('Đổi bề dày lớp bọc thành '+fmt(d)+' mm. Nhiệt mất trên mỗi mét dây sẽ thế nào?',adj,wire(s).q,wire({...s,...adj}).q,'W/m','So sánh hai tổng trở ở hai bán kính ngoài. Điểm cao nhất của đường cong ứng với tổng trở nhỏ nhất.',4);
    }
  });

  // Two-product material balance, mole fractions supplied in percent.
  function column({f,z,xd,xw}){
    const d=f*(z-xw)/(xd-xw), w=f-d,ad=d*xd/100,aw=w*xw/100;
    return {d,w,ad,aw,recovery:ad/(f*z/100)};
  }
  const distill=model({
    id:'chung-cat',subject:'K',route:'K6/doc-dang/1',title:'Cân bằng tháp chưng cất',
    subtitle:'Tăng độ tinh khiết đỉnh có giúp thu được nhiều A hơn?',
    legend:'Thanh màu cho biết phần mol A trong mỗi dòng. Mũi tên dày hơn ứng với lưu lượng lớn hơn.',
    context:'Tháp hai cấu tử ở trạng thái ổn định. A dễ bay hơi hơn. Mọi lưu lượng tính bằng kmol/h, các thành phần là phần trăm mol A. Dòng hồi lưu nằm trong biên cân bằng.',
    inputs:[['f','Dòng cấp F','kmol/h',100,50,200,10],['z','A trong dòng cấp zꜰ','%',40,25,75,1],['xd','A ở đỉnh xᴅ','%',90,80,99,1],['xw','A ở đáy xᴡ','%',10,1,20,1]],
    render(s){
      const {f,z,xd,xw}=s,{d,w,ad,aw,recovery}=column(s);
      const pipe=(v,y,c,h)=>flow('M253 '+y+' H300',c,4+v*.07)+`<path fill="${c}" d="M300 ${y-h} l16 ${h} -16 ${h}Z"/>`;
      const bar=(x,y,v,c)=>rect(x,y,91,8,'#dce7e4',4)+rect(x,y,.91*v,8,c,4);
      const diagram=rect(167,16,95,196,'#e4efed',28,'stroke="'+muted+'" stroke-width="1.7"')+
        rect(176,27,77,174,'white',25)+rect(177,34,75,159,'#dcf0ec',23)+
        rect(177,136,75,57,'#f6e5d8',18)+
        Array.from({length:7},(_,i)=>line(i%2?190:177,59+i*19,i%2?252:239,59+i*19,muted,2.4)+
          path('M'+(i%2?190:239)+' '+(59+i*19)+'v9',muted,2.4)).join('')+
        Array.from({length:14},(_,i)=>dot(196+((17*i)%40),49+(i%7)*19+(i>6?3:0),i<7?teal:clay,3.2)).join('')+
        flow('M23 114H147',ink,4+.07*f)+'<path fill="'+ink+'" d="M146 101l20 13-20 13Z"/>'+
        pipe(d,49,teal,11)+pipe(w,179,clay,11)+
        label(23,65,'F · Dòng cấp',ink,'start')+label(23,89,fmt(f)+' kmol/h',ink,'start',16)+bar(23,141,z,ink)+label(23,168,z+'% A',ink,'start')+
        label(321,29,'D · Đỉnh',teal,'start')+label(321,55,fmt(d,2),teal,'start',19)+bar(321,68,xd,teal)+label(321,96,xd+'% A',teal,'start')+
        label(321,136,'W · Đáy',clay,'start')+label(321,160,fmt(w,2),clay,'start',19)+bar(321,174,xw,clay)+label(321,202,xw+'% A',clay,'start');
      return {image:svg('Dòng cấp '+f+' chia thành đỉnh '+fmt(d,2)+' và đáy '+fmt(w,2)+' kmol/h.',diagram),
        metrics:[['Thu hồi A ở đỉnh',pct(recovery)],['A ra đỉnh',fmt(ad,2)+' kmol/h'],['A ra đáy',fmt(aw,2)+' kmol/h']],
        read:`Trong 100 mol sản phẩm đỉnh có ${xd} mol A. Còn trong 100 mol A đưa vào tháp, có ${fmt(recovery*100,2)} mol đi ra ở đỉnh. Hai tỉ lệ dùng hai mẫu số khác nhau.`,
        steps:[`Kiểm tra ${xw}% < ${z}% < ${xd}%. Cân bằng tổng F = D + W và cân bằng A là Fzꜰ = Dxᴅ + Wxᴡ.`,
          `Khử W, được D = ${f} × (${z} − ${xw}) / (${xd} − ${xw}) ≈ ${fmt(d,2)} kmol/h. W = F − D ≈ ${fmt(w,2)} kmol/h.`,
          `A vào là ${fmt(f*z/100,2)} kmol/h. A ra đỉnh bằng D × ${xd}% ≈ ${fmt(ad,2)} kmol/h. Thu hồi = Dxᴅ / (Fzꜰ) ≈ ${pct(recovery)}.`,
          'Cân bằng vật chất cho biết cách chia dòng nếu đạt các thành phần đã chọn. Muốn kiểm tra khả năng phân tách còn cần dữ liệu cân bằng pha và thông số vận hành.']};
    },
    trial(s,i){
      const key=['xd','f','xw'][i%3],adjust={xd:{xd:s.xd>=95?85:98},f:{f:s.f>=150?80:180},xw:{xw:s.xw>=12?5:18}}[key];
      const target={xd:'độ tinh khiết đỉnh thành '+adjust.xd+'%',f:'lưu lượng cấp thành '+adjust.f+' kmol/h',xw:'hàm lượng A ở đáy thành '+adjust.xw+'%'}[key];
      const note={xd:'Khi đỉnh tinh khiết hơn, D giảm và W tăng. Do xᴡ vẫn dương, đáy mang theo nhiều A hơn.',f:'Lưu lượng A vào và ra cùng nhân với một hệ số nên tỉ lệ thu hồi giữ nguyên.',xw:'Tăng phần mol A ở đáy làm tăng phần A thất thoát qua đáy ở các điều kiện này.'}[key];
      return change('Chỉ đổi '+target+'. Tỉ lệ thu hồi A ở đỉnh sẽ thế nào?',adjust,100*column(s).recovery,100*column({...s,...adjust}).recovery,'%',note);
    }
  });

  // Two stationary films. Both resistances on the gas mole-fraction basis.
  function film({y,x,ky,kx}){
    const rg=1/ky,rl=2/kx,delta=(y-2*x)/100,n=delta/(rg+rl);
    return {delta,n:1000*n,xi:x+100*n/kx,yi:y-100*n/ky,rg,rl,share:rg/(rg+rl)};
  }
  const films=model({
    id:'hai-mang',subject:'K',route:'K2/doc-dang/3',title:'Hai màng khí và lỏng',
    subtitle:'Đảo chiều truyền chất bằng cách thay đổi nồng độ.',
    legend:'Hai dải đậm là hai màng. Độ cao trên hình biểu diễn phần mol A ở mỗi vị trí.',
    context:'Tại mặt phân pha, yᵢ = 2xᵢ. Hai màng ổn định, không phản ứng, không tích lũy. Kí hiệu y và x là phần mol A trong lòng khí và lòng lỏng. Quy ước chiều dương từ khí sang lỏng.',
    inputs:[['y','A trong khí y','%',12,1,16,1],['x','A trong lỏng x','%',4,1,8,1],['ky','Hệ số kᵧ','mol/(m²·s)',1,.5,3,.25],['kx','Hệ số kₓ','mol/(m²·s)',1,.5,3,.25]],
    render(s){
      const {x,y,ky,kx}=s,{n,xi,yi,delta,share,rg,rl}=film(s),a=sign(n);
      const Y=v=>168-6*v;
      const clabel=a>0?'Hấp thu':a<0?'Giải hấp':'Cân bằng';
      const diagram=rect(12,13,203,202,'#f8e9de',14)+rect(215,13,203,202,'#dff1ec',14)+
        rect(137,13,78,202,'#f5dfcd')+rect(215,13,78,202,'#cde9e2')+
        label(61,38,'Khí',clay)+label(369,38,'Lỏng',teal)+
        (a?flow('M157 34H273',ink,3.5,a<0)+path(a>0?'M263 26L275 34L263 42':'M167 26L155 34L167 42',ink,3):label(215,38,'Cân bằng'))+
        line(215,50,215,177,muted,1.8,'stroke-dasharray="3 4"')+
        line(29,Y(y),137,Y(y),clay,3.7)+line(137,Y(y),215,Y(yi),clay,3.7)+
        line(215,Y(xi),293,Y(x),teal,3.7)+line(293,Y(x),401,Y(x),teal,3.7)+
        dot(137,Y(y),clay)+dot(293,Y(x),teal)+dot(215,Y(yi),clay)+dot(215,Y(xi),teal)+
        label(32,Y(y)-10,'y = '+y+'%',clay,'start')+label(398,Y(x)-10,'x = '+x+'%',teal,'end')+
        label(198,198,'yᵢ = '+fmt(yi,2)+'%',clay,'end')+label(232,198,'xᵢ = '+fmt(xi,2)+'%',teal,'start');
      return {image:svg('Hai màng với y tại mặt '+fmt(yi,2)+'%, x tại mặt '+fmt(xi,2)+'%. '+clabel+'.',diagram),
        metrics:[['Chiều truyền',clabel],['Nₐ, mmol/(m²·s)',fmt(n,2)],['Trở phía khí',pct(share)]],
        read:`Khí cân bằng với lỏng khối có y* = 2x = ${2*x}%. `+(a>0?'Vì y > y*, A đi từ khí vào lỏng.':a<0?'Vì y < y*, A đi từ lỏng ra khí.':'Hai pha đã cân bằng nên dòng thuần bằng 0.')+
          ' Hai điểm sát mặt thỏa yᵢ = 2xᵢ. Nét đứt là mặt phân pha.',
        steps:[`Đổi phần trăm ra phần mol. Động lực theo khí là y − 2x = ${fmt(delta,3)}.`,
          `Quy về cùng cơ sở khí. Trở phía khí 1/kᵧ ≈ ${fmt(rg,3)}, trở phía lỏng 2/kₓ ≈ ${fmt(rl,3)} m²·s/mol. ${sign(rg-rl)===0?'Hai màng đóng góp bằng nhau.':'Màng '+(rg>rl?'khí':'lỏng')+' chiếm phần trở lớn hơn.'}`,
          `Nₐ = (y − 2x) / (1/kᵧ + 2/kₓ) ≈ ${fmt(n/1000,6)} mol/(m²·s). Nhân 1 000 để đổi sang mmol/(m²·s).`,
          `Từ cùng một dòng Nₐ tính bằng mol/(m²·s), yᵢ = y − Nₐ / ${fmt(ky,2)} ≈ ${fmt(yi,2)}% và xᵢ = x + Nₐ / ${fmt(kx,2)} ≈ ${fmt(xi,2)}%.`]};
    },
    trial(s,i){
      if(i%2===0){
        const y=s.y===2*s.x? (s.y<16?s.y+1:15) : (s.y>2*s.x?2*s.x-1:Math.min(16,2*s.x+1));
        const n=film({...s,y}).n;
        return {ask:'Nếu chỉ đổi y thành '+y+'%, A sẽ đi theo chiều nào?',choices:['Khí → lỏng','Lỏng → khí','Không có dòng thuần'],correct:n>0?0:n<0?1:2,
          adjust:{y},note:'So sánh y = '+y+'% với y* = '+2*s.x+'%. Dòng Nₐ mới bằng '+fmt(n,2)+' mmol/(m²·s).'};
      }
      const adj={kx:s.kx>=2?1:3};
      return change('Chỉ đổi kₓ thành '+adj.kx+' mol/(m²·s). Độ lớn |Nₐ| sẽ thế nào?',adj,Math.abs(film(s).n),Math.abs(film({...s,...adj}).n),'mmol/(m²·s)',s.y===2*s.x?'Động lực bằng 0 nên thay đổi trở lực vẫn cho dòng bằng 0.':'Khi kₓ tăng, trở phía lỏng 2/kₓ giảm. Động lực khác 0 giữ nguyên nên độ lớn dòng tăng.');
    }
  });
  window.StudioLabs=[...(window.StudioLabs||[]),ntu,insulation,distill,films];
})();

;
/* Six conceptual biology models. No libraries or persistent state required. */
(() => {
  'use strict';
  const ink='#192f34', sea='#08776c', orange='#bc4b24', lilac='#7651a3', gold='#f4b344';
  const css=`
  .blab{color:#192f34;font:inherit;line-height:1.5;container-type:inline-size;min-width:0;text-align:left}
  .blab *{box-sizing:border-box}
  .blab .bl-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-items:center}
  .blab .bl-art{background:#f4f8f6;border:1px solid #d9e7e2;border-radius:18px;padding:10px 8px;overflow:hidden}
  .blab .bl-art svg{display:block;width:100%;height:auto;max-width:490px;margin:0 auto;overflow:visible}
  .blab .bl-art svg text{font-family:inherit;letter-spacing:normal;text-transform:none}
  .blab .bl-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:5px 15px;font-size:12px;line-height:1.45;color:#3d5a59;padding:7px 4px 2px}
  .blab .bl-legend span{display:inline-flex;align-items:center;gap:6px}
  .blab .bl-legend i{display:inline-block;flex-shrink:0;width:10px;height:10px;border-radius:50%;background:var(--swatch)}
  .blab .bl-legend .bl-square{border-radius:2px}
  .blab .bl-controls{display:grid;gap:12px}
  .blab .bl-label{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:3px 8px;color:#304d4d;font-size:13px;font-weight:680;line-height:1.5;padding-bottom:5px}
  .blab .bl-label output{color:#00665d;font-weight:750;font-variant-numeric:tabular-nums}
  .blab .bl-buttons{display:flex;gap:6px;flex-wrap:wrap}
  .blab button{appearance:none;cursor:pointer;font:inherit;font-size:14px;line-height:1.3;min-height:40px;height:auto;margin:0;text-transform:none;letter-spacing:normal;font-weight:610;white-space:normal;box-shadow:none;border:1px solid #b9d0c9;border-radius:10px;padding:9px 12px;background:white;color:#214641;transition:background .16s ease,border-color .16s ease}
  .blab .bl-buttons button{flex:1 1 auto}
  .blab button:hover{background:#eff7f3;border-color:#08776c}
  .blab button[aria-pressed="true"],.blab button.bl-next{background:#08776c;border-color:#08776c;color:white}
  .blab button:focus-visible,.blab input:focus-visible{outline:3px solid #bb663f;outline-offset:2px}
  .blab input[type=range]{width:100%;min-height:30px;cursor:pointer;display:block;accent-color:#08776c;margin:0}
  .blab .bl-read{margin:14px 0 0;padding:0;border-top:1px solid #d7e5df}
  .blab .bl-result{color:#00655c;font-weight:730;font-size:19px;letter-spacing:-.025em;line-height:1.35;margin:11px 0 6px;display:block}
  .blab .bl-copy{font-size:14px;line-height:1.55;margin:0;color:#294644}
  .blab .bl-tiny,.blab .bl-source{font-size:12.5px;line-height:1.5;color:#536965;margin:10px 0 0}
  .blab .bl-source a{color:#087166;text-underline-offset:3px;text-decoration:underline}
  .blab .bl-test{margin:18px 0 0;padding:14px 16px;background:#fff8ed;border-radius:15px;border:1px solid #f0dfc7}
  .blab .bl-index{display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:#914220}
  .blab .bl-query{font-weight:650;font-size:15px;line-height:1.52;margin:6px 0 10px;color:#192f34;outline:none}
  .blab .bl-test button[aria-disabled="true"]{cursor:default}
  .blab .bl-test button.bl-yes{border-color:#08776c;background:#e5f6ed;color:#005c53}
  .blab .bl-test button.bl-no{border-color:#b94124;background:#fce5dc;color:#963719}
  .blab .bl-feedback:not(:empty){display:grid;gap:10px;margin-top:12px}
  .blab .bl-tools{display:flex;flex-wrap:wrap;gap:8px}
  .blab .bl-tools button{font-size:13px}
  .blab .bl-set{min-width:0}
  .blab .bl-art svg .bl-fade{animation:bl-in .25s ease both}
  @keyframes bl-in{from{opacity:.35}to{opacity:1}}
  @container (min-width:650px){.blab .bl-grid{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px}.blab .bl-art{padding:14px}}
  @container (max-width:340px){.blab .bl-test{padding:12px}.blab button{font-size:13px;padding:8px 9px}.blab .bl-art{padding:8px 3px}}
  @media (prefers-reduced-motion:reduce){.blab .bl-art svg .bl-fade{animation:none}.blab button{transition:none}}
  `;
  const span=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,s,size=14,color=ink,w=640,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${a}" fill="${color}">${s}</text>`;
  const circle=(x,y,r,c,edge='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
  const rect=(x,y,w,h,c,r=4,edge='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}"/>`;
  const path=(d,c,w=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const figure=(label,h,art)=>`<svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${art}</svg>`;
  const key=(...entries)=>`<div class="bl-legend">${entries.map(([color,t,sq])=>`<span><i style="--swatch:${color}" class="${sq?'bl-square':''}"></i>${t}</span>`).join('')}</div>`;
  const b=(k,label,options)=>({k,label,options});
  const q=(question,answers,correct,why,set)=>({question,answers,correct,why,set});
  function model(subject,id,title,subtitle,spec) {
    return {subject,id,title,subtitle,href:'',mount(el) {
      const {start,controls,draw,questions,source}=spec;
      const state={...start};
      let questionIndex=0, answered=false;
      const root=document.createElement('div');
      root.className='blab';
      root.innerHTML=`<style>${css}</style><div class="bl-grid">
        <div class="bl-art"></div><div class="bl-set">
        <div class="bl-controls">${controls.map(({k,label,options,range})=>range?
          `<label><span class="bl-label">${label}<output></output></span><input aria-label="${label}" type="range" min="${range[0]}" max="${range[1]}" step="${range[2]}" value="${state[k]}" data-range="${k}"></label>`:
          `<div role="group" aria-label="${label}"><div class="bl-label">${label}</div><div class="bl-buttons">${options.map((v,i)=>`<button type="button" data-key="${k}" data-value="${i}">${v}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="bl-read" aria-live="polite" aria-atomic="true"></div></div></div>
        <div class="bl-test"></div><div class="bl-source">Đọc thêm · <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]}</a></div>`;
      el.replaceChildren(root);
      const get=s=>root.querySelector(s);
      function refresh() {
        root.querySelectorAll('[data-key]').forEach(btn=>btn.setAttribute('aria-pressed',state[btn.dataset.key]===+btn.dataset.value?'true':'false'));
        root.querySelectorAll('[data-range]').forEach(input=>{
          input.value=state[input.dataset.range];
          input.parentElement.querySelector('output').textContent=input.value+' mOsm/L';
          input.setAttribute('aria-valuetext',input.value+' mOsm/L');
        });
        const [art,result,copy,note]=draw(state);
        get('.bl-art').innerHTML=art;
        get('.bl-read').innerHTML=`<strong class="bl-result">${result}</strong><p class="bl-copy">${copy}</p><p class="bl-tiny">${note}</p>`;
      }
      function ask() {
        answered=false;
        const item=questions[questionIndex];
        get('.bl-test').innerHTML=`<div class="bl-index">Thử dự đoán <span>${questionIndex+1} / ${questions.length}</span></div>
        <div class="bl-query" tabindex="-1">${item.question}</div>
        <div class="bl-buttons">${item.answers.map((v,i)=>`<button type="button" data-pick="${i}">${v}</button>`).join('')}</div>
        <div class="bl-feedback" role="status"></div>`;
      }
      function check(n) {
        if(answered) return;
        answered=true;
        const item=questions[questionIndex], ok=n===item.correct;
        root.querySelectorAll('[data-pick]').forEach((btn,i)=>{
          btn.setAttribute('aria-disabled','true');
          if(i===item.correct||i===n){
            btn.classList.add(i===item.correct?'bl-yes':'bl-no');
            btn.textContent=(i===item.correct?'✓ ':'× ')+item.answers[i];
          }
        });
        get('.bl-feedback').innerHTML=`<p class="bl-copy"><strong>${ok?'Chính xác.':'Đáp án đúng là “'+item.answers[item.correct]+'”.'}</strong> ${item.why}</p>
          <div class="bl-tools"><button type="button" data-show>Xem trên hình</button>
          <button type="button" class="bl-next" data-next>${questionIndex===questions.length-1?'Luyện lại':'Câu tiếp theo'} →</button></div>`;
      }
      root.addEventListener('input',e=>{
        if(e.target.dataset.range){state[e.target.dataset.range]=+e.target.value; refresh();}
      });
      root.addEventListener('click',e=>{
        const btn=e.target.closest('button');
        if(!btn) return;
        const d=btn.dataset;
        if(d.key){state[d.key]=+d.value;refresh();}
        if('pick' in d) check(+d.pick);
        if('show' in d){
          Object.assign(state,questions[questionIndex].set); refresh();
          get('.bl-grid').scrollIntoView({block:'nearest'});
        }
        if('next' in d){questionIndex=(questionIndex+1)%questions.length;ask();get('.bl-query').focus({preventScroll:true});get('.bl-test').scrollIntoView({block:'nearest'});}
      });
      refresh(); ask();
    }};
  }
  const models=[];

  // Fixed inventory of impermeant particles. The drawing scales radii with V^(1/3).
  models.push(model('T','tham-thau','Nước đi đâu khi có urê?',
    'Giữ nguyên tổng nồng độ bên ngoài, thay một phần chất tan bằng urê rồi so thể tích tế bào.',{
    start:{total:300,u:1},
    controls:[{k:'total',label:'Tổng nồng độ thẩm thấu ngoài tế bào',range:[250,450,10]},b('u','Trong tổng đó, urê chiếm bao nhiêu mOsm/L?',['0','50','100'])],
    draw({total,u}) {
      const ce=total-50*u, ratio=300/ce, r=53*Math.cbrt(ratio);
      const tone=ce>300?'Ưu trương':ce<300?'Nhược trương':'Đẳng trương';
      function cell(x,radius,insideU) {
        const dots=span(12,i=>{
          const a=i*Math.PI/6,d=radius*(i%2?.79:.57);
          return circle(x+Math.cos(a)*d,112+Math.sin(a)*d,3.2,orange);
        });
        const ure=span(insideU,i=>{
          const a=i*2.4,d=radius*(.08+.065*i);
          return rect(x+Math.cos(a)*d-3,109+Math.sin(a)*d,6,6,lilac,1.4);
        });
        return circle(x,112,radius,'#c5e9de',sea,3)+circle(x,112,radius-5,'#e7f8f1','#75b7ac',1.2)+dots+ure;
      }
      const bath=span(Math.round(ce/13),i=>{
        const p=(i*13)%35;
        return circle(14+(p%7)*52,39+Math.floor(p/7)*36,2.4,'#d47c52');
      })+span(u*5,i=>rect(19+(i*117)%300,28+(i*37)%164,5,5,lilac,1));
      const art=figure('Tế bào trước và sau khi cân bằng. Thể tích sau bằng '+ratio.toFixed(2)+' lần ban đầu.',232,
        text(80,20,'Lúc đầu',15)+text(260,20,'Khi cân bằng',15)+bath+
        cell(80,53,0)+cell(260,r,Math.round(2*u*ratio))+
        '<circle cx="260" cy="112" r="53" fill="none" stroke="#40585c" stroke-width="1.4" stroke-dasharray="4 5"/>'+
        path('M153 112H183M176 105l7 7-7 7',ink,2.4)+
        text(80,208,'100% V₀',18,sea,740)+text(260,208,Math.round(100*ratio)+'% V₀',18,sea,740)+
        text(80,226,'300 mOsm/L',13)+text(260,226,total+' mOsm/L',13))+
        key([orange,'Chất không qua màng'],[lilac,'Urê',true]);
      const change=ce>300?'Tế bào mất nước và co lại.':ce<300?'Tế bào nhận thêm nước và trương lên.':'Thể tích cuối bằng thể tích ban đầu.';
      const help=u?'Urê qua màng và cân bằng ở hai phía. ':'Chỉ có chất tan không qua màng. ';
      return [art,tone+' · '+(ce===300?'Giữ nguyên':(ce>300?'Giảm ':'Tăng ')+Math.round(Math.abs(100*ratio-100))+'% thể tích'),
        help+'Phần không qua màng ở ngoài là <b>'+total+' − '+(50*u)+' = '+ce+' mOsm/L</b>. Bên trong ban đầu có 300 mOsm/L chất không qua màng. '+change+'<br><b>V / V₀ = 300 / '+ce+' ≈ '+ratio.toFixed(2).replace('.',',')+'</b>.',
        'Viền đứt là kích thước ban đầu. Mô hình lý tưởng giả sử bể ngoài rất lớn, màng cho nước và urê đi qua, bỏ qua chênh áp, vỡ màng và điều hòa thể tích. Các hạt chỉ để minh họa.'];
    },
    questions:[
      q('Ngoài tế bào có tổng cộng 300 mOsm/L, trong đó 100 mOsm/L là urê. Nếu bên trong ban đầu có 300 mOsm/L chất không qua màng, thể tích cuối là bao nhiêu?',['0,67 V₀','V₀','1,5 V₀'],2,'Bên ngoài chỉ còn 200 mOsm/L chất không qua màng. Lấy 300 chia 200 được 1,5. Hai dung dịch cùng nồng độ thẩm thấu ban đầu vẫn có thể khác trương lực.',{total:300,u:2}),
      q('Ngoài tế bào có tổng cộng 350 mOsm/L, gồm 50 mOsm/L urê. So với tế bào ban đầu, dung dịch này thế nào?',['Ưu trương','Đẳng trương','Nhược trương'],1,'Trừ urê đi, nồng độ chất không qua màng là 300 mOsm/L, bằng phía trong ban đầu. Thể tích cuối không đổi.',{total:350,u:1}),
      q('Ngoài tế bào có 400 mOsm/L chất không qua màng, không có urê. Thể tích cuối thay đổi thế nào?',['Giảm 25%','Tăng 25%','Giảm ⅓'],0,'Tỉ số thể tích bằng 300/400 = 0,75. Thể tích còn 75%, tức giảm 25%.',{total:400,u:0})
    ],
    source:['Vujovic, Chirillo & Silverthorn · Learning (by) Osmosis','https://journals.physiology.org/doi/full/10.1152/advan.00094.2018']
  }));

  const genotypes=['AA','Aa','aa'];
  models.push(model('D','phan-li','Từ giao tử đến màu hoa',
    'Ghép hai kiểu gen vào bảng Punnett. Đổi quan hệ trội để xem tỉ lệ nào thay đổi.',{
    start:{p:1,m:1,mode:0},
    controls:[b('p','Cây thứ nhất · cột',genotypes),b('m','Cây thứ hai · hàng',genotypes),b('mode','Quan hệ giữa hai alen',['Trội hoàn toàn','Trội không hoàn toàn'])],
    draw({p,m,mode}){
      const a=genotypes[p],d=genotypes[m],count=[0,0,0];
      const flower=(x,y,color,stroke)=>`<g transform="translate(${x} ${y})">`+
        span(5,i=>`<ellipse cx="0" cy="-9" rx="6.5" ry="10" fill="${color}" stroke="${stroke}" stroke-width="1" transform="rotate(${i*72})"/>`)+circle(0,0,5,'#ffcf68','#b67322')+'</g>';
      const cells=span(4,i=>{
        const j=i%2, k=Math.floor(i/2),x=69+133*j,y=54+84*k;
        const gt=[a[j],d[k]].sort().join(''),ix=genotypes.indexOf(gt);
        count[ix]++;
        const col=ix===2?'#fff':(ix===1&&mode)?'#c6ace9':'#7651a3';
        return rect(x,y,125,77,'#fff',12,'#d1e1d9')+flower(x+32,y+38,col,ix===2?'#91a7a0':'#61438e')+text(x+85,y+38,gt,22,ink,740)+text(x+85,y+58,'25%',13,'#506866');
      });
      const prob=count.map(v=>v*25);
      const art=figure('Bảng Punnett cho phép lai '+a+' và '+d+'. '+genotypes.map((gt,i)=>gt+' '+prob[i]+'%').join(', '),233,
        text(33,35,'×',21,sea)+cells+
        span(2,i=>rect(69+133*i,9,125,38,'#d9eee7',10)+text(131+133*i,35,a[i],20,sea,740)+
          rect(9,54+84*i,51,77,'#d9eee7',10)+text(34,99+84*i,d[i],20,sea,740)))+
        key([lilac,'Tím'],...(mode?[['#c6ace9','Tím nhạt']]:[]),['#aebfb9','Trắng']);
      const phen=mode?`Tím ${prob[0]}% · Tím nhạt ${prob[1]}% · Trắng ${prob[2]}%`:`Tím ${prob[0]+prob[1]}% · Trắng ${prob[2]}%`;
      return [art,phen,`<b>AA ${prob[0]}% · Aa ${prob[1]}% · aa ${prob[2]}%</b><br>${mode?'Aa có màu trung gian nên ba kiểu gen cho ba kiểu hình khác nhau.':'Cây Aa cũng tím như AA. Cộng xác suất hai kiểu gen này để tính xác suất hoa tím.'}`,
        'Ví dụ giả định một gen, hai alen phân li đều, thụ tinh ngẫu nhiên. Mỗi ô có xác suất ¼, kể cả khi hai hàng hoặc hai cột giống nhau. Bốn ô không đại diện cho bốn cây con cụ thể.'];
    },
    questions:[
      q('Aa × aa, A trội hoàn toàn. Xác suất một cây con có hoa trắng là bao nhiêu?',['25%','50%','75%'],1,'Cây aa luôn cho alen a. Cây Aa cho a với xác suất ½, nên xác suất aa là ½.',{p:1,m:2,mode:0}),
      q('Aa × Aa. Nếu chuyển từ trội hoàn toàn sang trội không hoàn toàn, tỉ lệ kiểu gen Aa thay đổi ra sao?',['Giảm còn 25%','Tăng lên 75%','Vẫn là 50%'],2,'Cách ghép giao tử giữ nguyên. Chỉ có biểu hiện màu của kiểu gen Aa thay đổi.',{p:1,m:1,mode:1}),
      q('Hai cây Aa sinh cây con tím trong trường hợp trội hoàn toàn. Biết cây con đã tím, xác suất nó là Aa bằng bao nhiêu?',['⅔','½','¾'],0,'Trong ba ô có hoa tím, hai ô là Aa và một ô là AA. Khi đã biết cây tím, bỏ ô aa khỏi mẫu số.',{p:1,m:1,mode:0}),
      q('AA × aa và trội không hoàn toàn. Bao nhiêu phần trăm cây con có màu trung gian?',['0%','50%','100%'],2,'Mọi giao tử của cây thứ nhất đều mang A và mọi giao tử của cây thứ hai đều mang a. Toàn bộ đời con là Aa.',{p:0,m:2,mode:1})
    ],
    source:['OpenStax Biology 2e · Laws of Inheritance','https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance']
  }));


  models.push(model('V','vo-te-bao','Bên ngoài màng sinh chất có gì?',
    'Đọc hai lát cắt từ dưới lên. Chọn từng lớp để đối chiếu cấu trúc Gram dương và Gram âm.',{
    start:{layer:0},
    controls:[b('layer','Làm nổi bật trên cả hai lát cắt',['Toàn bộ','Màng sinh chất','Peptidoglycan','Màng ngoài','Polymer bề mặt'])],
    draw({layer}){
      const show=(n,art)=>`<g opacity="${!layer||layer===n?1:.16}">${art}</g>`;
      function membrane(x,y,c){
        return rect(x,y,144,23,'#dceae3',2)+span(16,i=>{
          const a=x+i*9+4.5;
          return path(`M${a-1.5} ${y+5}v13M${a+1.5} ${y+5}v13`,c,1.2)+circle(a,y+3,3.5,c)+circle(a,y+20,3.5,c);
        });
      }
      const wall=(x,y,num)=>span(num,row=>{
        const offset=y+row*13;
        return (row?span(6,i=>path(`M${x+7+22*i} ${offset-7}l5 8`,'#b9572b',1.9)):'')+
          span(12,i=>rect(x+12*i,offset,11,8,i%2?'#c7572d':'#ee994b',2));
      });
      const polymer=(x,y,h,c)=>path(`M${x} ${y}q-5 -10 0 -${h/2}t0 -${h/2}`,c,2.4)+
        span(4,i=>circle(x+(i<2?-2:2),y-h+2+7*i,3.3,c,'#fff',.6));
      const panel=(x,negative)=>{
        const color=negative?lilac:sea;
        return rect(x,34,144,200,'white',11,'#d6e4df')+
          text(x+72,22,negative?'Gram âm':'Gram dương',16,ink,720)+
          rect(x,189,144,44,'#d9eee7',8)+text(x+72,220,'Tế bào chất',13,sea)+
          show(1,membrane(x,174,sea))+show(2,wall(x,negative?138:89,negative?1:6))+
          (negative?show(3,membrane(x,83,lilac)):'')+
          show(4,span(6,i=>polymer(x+12+i*24,negative?86:110+(i%2)*13,negative?36:57+(i%2)*13,color)));
      };
      const art=figure('Hai cấu trúc điển hình. Gram dương có peptidoglycan dày, Gram âm có lớp mỏng giữa hai màng.',247,panel(12,false)+panel(184,true))+
        key([sea,'Màng sinh chất',true],[orange,'Peptidoglycan',true],[lilac,'Màng ngoài',true]);
      const [title,copy]=[
        ['Một màng hay hai màng?','Bắt đầu từ tế bào chất. Cả hai đều có màng sinh chất và lớp peptidoglycan phía ngoài. Ở Gram âm còn có một màng ngoài, nằm xa tế bào chất hơn.'],
        ['Cả hai đều có màng sinh chất','Lớp màu xanh sát tế bào chất kiểm soát trao đổi chất qua màng. Ở Gram âm, lớp này còn được gọi là màng trong.'],
        ['Cùng một loại lưới, khác độ dày','Lưới peptidoglycan góp phần giữ hình dạng tế bào. Lưới này dày ở Gram dương và mỏng hơn ở Gram âm, nơi nó nằm trong khoang chu chất giữa hai màng.'],
        ['Màng ngoài ở Gram âm','Dải tím nằm ngoài lớp peptidoglycan. Mặt ngoài của màng này thường có lipopolysaccharide (LPS). Ở Gram dương điển hình, lưới peptidoglycan dày nằm bên ngoài màng sinh chất và không có màng ngoài.'],
        ['Cùng nhô ra, khác nơi gắn','Bên trái, acid teichoic của thành gắn với peptidoglycan. Bên phải, phần đường của LPS hướng ra ngoài, còn lipid A neo phân tử vào màng ngoài.']
      ][layer];
      return [art,title,copy,'Hai kiểu cấu trúc điển hình. Số hàng và độ dày trên hình chỉ mang tính minh họa. Màu biểu thị thành phần của lớp vỏ.'];
    },
    questions:[
      q('Một lớp peptidoglycan mỏng nằm giữa hai màng. Lát cắt này phù hợp với kiểu nào?',['Gram dương','Gram âm','Cả hai'],1,'Ở Gram âm điển hình, lưới peptidoglycan thuộc khoang chu chất giữa màng sinh chất và màng ngoài.',{layer:2}),
      q('Xét từ tế bào chất ra ngoài, lớp đầu tiên ở cả hai kiểu là gì?',['Màng sinh chất','Peptidoglycan','Màng ngoài'],0,'Peptidoglycan nằm ngoài màng sinh chất ở cả hai kiểu. Thành tế bào và màng sinh chất là hai cấu trúc riêng.',{layer:1}),
      q('Trong hình, phần lipid A của LPS nằm ở đâu?',['Lưới peptidoglycan','Màng sinh chất','Màng ngoài'],2,'Lipid A neo LPS vào lớp lá ngoài của màng ngoài Gram âm. Phần đường vươn ra môi trường.',{layer:4})
    ],
    source:['Silhavy, Kahne & Beckwith · The Bacterial Cell Envelope','https://pubmed.ncbi.nlm.nih.gov/20452953/']
  }));

  models.push(model('T','giam-phan','Đếm nhiễm sắc thể qua giảm phân',
    'Theo dõi một tế bào có 2n = 4. Đổi giai đoạn rồi đếm nhiễm sắc thể và phân tử DNA trong từng tế bào.',{
    start:{step:1},
    controls:[b('step','Thời điểm quan sát',['Trước pha S','Sau pha S','Sau giảm phân I','Sau giảm phân II'])],
    draw({step}){
      const doubled=step===1||step===2, count=[1,1,2,4][step], n=step<2?4:2, dna=n*(doubled?2:1);
      const chromosome=(x,y,h,c)=>{
        const strand=s=>path(`M${x-8*s} ${y-h}Q${x-9*s} ${y-h*.45} ${x} ${y}T${x+8*s} ${y+h}`,c,7);
        return (doubled?strand(-1)+strand(1):path(`M${x-2} ${y-h}Q${x+3} ${y-h*.3} ${x} ${y}T${x+2} ${y+h}`,c,7))+
          circle(x,y,3.9,'#fff',c,2);
      };
      const art=figure('Tế bào có 2n bằng 4. Hiện có '+count+' tế bào, mỗi tế bào có '+n+' nhiễm sắc thể và '+dna+' phân tử DNA.',239,
        span(count,i=>{
          const x=count===1?170:i%2?249:91,y=count===4?(i<2?64:175):117,r=count===4?49:count===2?74:101;
          return circle(x,y,r,'#e0f2ec','#78b5a7',2.2)+circle(x,y,r-6,'#fff','#c8e3d9')+
            (count===1?chromosome(x-62,y,39,sea)+chromosome(x-20,y,39,orange)+chromosome(x+23,y,24,sea)+chromosome(x+61,y,24,orange):
            chromosome(x-18,y,count===4?25:32,i%2?orange:sea)+chromosome(x+18,y,count===4?15:20,i%2?sea:orange));
        }))+
        key([sea,'Nguồn gốc từ mẹ'],[orange,'Nguồn gốc từ bố']);
      const reason=[
        'Hai chiếc dài là một cặp tương đồng. Hai chiếc ngắn là cặp còn lại. Mỗi nhiễm sắc thể (NST) đơn chứa một phân tử DNA.',
        'DNA đã nhân đôi. Hai chromatid chị em còn gắn với nhau tạo thành một NST kép, nên số NST không tăng dù số phân tử DNA gấp đôi.',
        'Các NST tương đồng đã về hai tế bào khác nhau. Mỗi tế bào chỉ còn một chiếc dài và một chiếc ngắn. Cả hai NST đều còn ở dạng kép.',
        'Hai chromatid chị em đã tách ra và trở thành các NST đơn. Mỗi tế bào vẫn có một bộ đơn bội, nhưng lượng DNA giảm một nửa so với sau lần phân bào I.'
      ][step];
      return [art,count+' tế bào · '+['2n, 2C','2n, 4C','n, 2C','n, 1C'][step],
        `<b>Mỗi tế bào có ${n} NST ${doubled?'kép':'đơn'} và ${dna} phân tử DNA.</b> ${reason}`,
        'n là số NST trong một bộ đơn bội. 1C là lượng DNA của bộ đơn bội chưa nhân đôi. Hình chỉ xét DNA trên NST trong nhân, lược bỏ trao đổi chéo và minh họa một cách phân li.'];
    },
    questions:[
      q('Với 2n = 4, tế bào mẹ sau pha S có bao nhiêu NST và phân tử DNA?',['4 và 4','4 và 8','8 và 8'],1,'DNA nhân đôi tạo hai chromatid chị em trên mỗi NST. Có bốn NST kép với tám phân tử DNA.',{step:1}),
      q('Sau giảm phân I, vì sao mỗi tế bào đã đơn bội nhưng lượng DNA vẫn là 2C?',['NST còn ở dạng kép','DNA vừa nhân đôi lần hai','Hai bộ tương đồng còn đủ'],0,'Mỗi cặp tương đồng chỉ còn một đại diện, nhưng hai chromatid chị em vẫn đi cùng nhau.',{step:2}),
      q('Khi kết thúc giảm phân II, mỗi tế bào con của mô hình chứa bao nhiêu phân tử DNA trên NST?',['8','4','2'],2,'Một tế bào có hai NST đơn. Cả bốn tế bào mới chứa tổng cộng tám phân tử DNA.',{step:3})
    ],
    source:['OpenStax Biology 2e · The Process of Meiosis','https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis']
  }));


  models.push(model('D','cat-noi','Một tiền mRNA, hai cách cắt nối',
    'Theo dõi các exon từ đầu 5′ đến đầu 3′. Thử bỏ qua exon giữa rồi tính lại chiều dài mRNA.',{
    start:{skip:0},
    controls:[b('skip','Cách xử lý exon 2',['Giữ exon 2','Bỏ qua exon 2'])],
    draw({skip}){
      const exons=[{n:1,x:25,w:69.6,c:sea},{n:2,x:129.4,w:52.2,c:orange},{n:3,x:228,w:87,c:lilac}];
      const total=skip?270:360, left=170-total*.29;
      let cursor=left;
      const exon=(x,y,e)=>rect(x,y,e.w,34,e.c,5)+text(x+e.w/2,y+22,'E'+e.n,15,'#fff',710);
      const ribbons=exons.map(e=>{
        if(skip&&e.n===2) return '';
        const x=cursor; cursor+=e.w;
        return path(`M${e.x} 82 C${e.x} 125 ${x} 125 ${x} 171 h${e.w} C${x+e.w} 125 ${e.x+e.w} 125 ${e.x+e.w} 82Z`,'none',0,e.c+'26')+
          exon(x,171,e);
      }).join('');
      const art=figure('Tiền mRNA gồm ba exon. Sản phẩm cắt nối dài '+total+' nucleotide.',245,
        text(170,19,'Tiền mRNA · 500 nt',16,ink,720)+
        text(12,70,'5′',14)+text(328,70,'3′',14)+
        path('M92 65H132M180 65H230','#a4b1b1',4)+
        text(112,57,'60',13,'#526968')+text(205,57,'80',13,'#526968')+
        ribbons+
        exons.map(e=>text(e.x+e.w/2,41,Math.round(e.w/.58),14,e.c)+exon(e.x,48,e)).join('')+
        (skip?path('M147 94l16 16M147 110l16-16',orange,2.8)+text(155,131,'Bỏ E2',13,orange):'')+
        text(left-14,194,'5′',14)+text(354-left,194,'3′',14)+
        text(170,232,'mRNA · '+total+' nt',17,sea,730))+
        key([sea,'Exon 1',true],[orange,'Exon 2',true],[lilac,'Exon 3',true],['#a4b1b1','Intron',true]);
      return [art,(skip?'120 + 150':'120 + 90 + 150')+' = '+total+' nt',
        (skip?'Exon 1 nối trực tiếp với exon 3. Ngoài hai intron, 90 nucleotide của exon 2 cũng bị loại khỏi sản phẩm này.':'Hai intron dài 60 và 80 nucleotide được loại bỏ. Cả ba exon nối lại theo thứ tự ban đầu.')+
        ' Hai cách cắt nối có thể tạo các mRNA khác nhau từ cùng một loại tiền mRNA.',
        'nt là nucleotide. Mô hình chỉ tính phần phiên mã, bỏ qua mũ 5′ và đuôi poly(A). Các exon có thể chứa vùng không dịch mã, nên chưa thể lấy tổng số nt chia ba để suy ra số amino acid.'];
    },
    questions:[
      q('Tiền mRNA dài 500 nt. Bỏ hai intron dài 60 và 80 nt, đồng thời bỏ exon 2 dài 90 nt. Phần còn lại dài bao nhiêu?',['270 nt','360 nt','410 nt'],0,'500 − 60 − 80 − 90 = 270 nt. Cũng có thể cộng trực tiếp exon 1 và exon 3.',{skip:1}),
      q('Nếu giữ cả ba exon, mRNA dài hơn dạng bỏ exon 2 bao nhiêu?',['140 nt','90 nt','230 nt'],1,'Hai intron đều bị bỏ ở cả hai dạng. Chỉ có 90 nt của exon 2 tạo nên chênh lệch.',{skip:0}),
      q('Biết mRNA gồm 360 nt của ba exon, có thể kết luận protein dài chính xác 120 amino acid không?',['Có','Chỉ khi không có intron','Chưa đủ dữ kiện'],2,'Cần xác định vùng dịch mã và vị trí các codon khởi đầu, kết thúc. Exon có thể chứa cả vùng không dịch mã.',{skip:0})
    ],
    source:['OpenStax Biology 2e · Eukaryotic Post-transcriptional Gene Regulation','https://openstax.org/books/biology-2e/pages/16-5-eukaryotic-post-transcriptional-gene-regulation']
  }));

  models.push(model('V','dinh-duong','Năng lượng và carbon đến từ đâu?',
    'Đổi riêng từng nguồn để phân biệt quang dưỡng với hóa dưỡng, tự dưỡng với dị dưỡng.',{
    start:{energy:0,carbon:1},
    controls:[b('energy','Nguồn năng lượng',['Ánh sáng','Phản ứng hóa học']),b('carbon','Nguồn carbon chính',['CO₂','Chất hữu cơ'])],
    draw({energy,carbon}){
      const name=(energy?'Hóa':'Quang')+(carbon?' dị dưỡng':' tự dưỡng'),
        en=(energy?'Chemo':'Photo')+(carbon?'heterotroph':'autotroph');
      const sun=circle(83,67,16,gold,'#dc8b1e',2)+span(10,i=>`<g transform="rotate(${36*i} 83 67)">`+path('M83 43v-5','#de8f20',3)+'</g>');
      const chem=path('M54 74H110M101 66l9 8-9 8',orange,2.5)+
        path('M83 40l-13 20h10l-3 10 18-21H84l4-9Z','#c57f23',1,gold)+
        circle(54,74,8,'#fae7c1',orange,2)+circle(116,74,8,gold,orange,2);
      const organic=path('M239 54l18-10 18 10v22l-18 11-18-11Z',sea,3)+
        [[239,54],[257,44],[275,54],[275,76],[257,87],[239,76]].map(([x,y])=>circle(x,y,5,sea)).join('')+text(257,71,'C',14,sea);
      const co2=path('M233 62h48M233 69h48',sea,2)+span(3,i=>circle(227+i*30,65,12,i===1?sea:'#c4e5d9')+text(227+i*30,70,i===1?'C':'O',13,i===1?'#fff':sea));
      const art=figure('Phân loại theo hai trục nguồn năng lượng và nguồn carbon. Kết quả là '+name,240,
        rect(6,6,154,116,'#fff4de',12,'#efdcba')+rect(180,6,154,116,'#e1f2ec',12,'#c1e4d6')+
        text(83,28,'Năng lượng',15,'#904623')+text(257,28,'Carbon',15,sea)+
        (energy?chem:sun)+(carbon?organic:co2)+
        text(83,111,energy?'Phản ứng hóa học':'Ánh sáng',14,'#904623')+text(257,111,carbon?'Chất hữu cơ':'CO₂',14,sea)+
        path('M83 128v12q0 12 12 12h44l-7-7m7 7-7 7',orange,2.5)+
        path('M257 128v12q0 12-12 12h-44l7-7m-7 7 7 7',sea,2.5)+
        circle(170,152,18,'#fff','#c7ded5',1.8)+text(170,159,'+',22)+
        rect(32,182,276,48,'#fff',12,'#d1e1d9')+
        text(158,213,energy?'Hóa':'Quang',21,orange,740,'end')+text(166,213,carbon?'dị dưỡng':'tự dưỡng',21,sea,740,'start'));
      return [art,name+' · '+en,
        (energy?'Phần “hóa” cho biết năng lượng đến từ các phản ứng hóa học. ':'Phần “quang” cho biết năng lượng đến từ ánh sáng. ')+
        (carbon?'Phần “dị dưỡng” cho biết tế bào nhận carbon từ chất hữu cơ.':'Phần “tự dưỡng” cho biết tế bào sử dụng nguồn carbon vô cơ, ở đây là CO₂.'),
        'Hai tiêu chí này độc lập. Để phân loại sâu hơn còn cần biết nguồn cho electron. Một số vi sinh vật có thể thay đổi kiểu dinh dưỡng theo điều kiện.'];
    },
    questions:[
      q('Dùng ánh sáng làm nguồn năng lượng và chất hữu cơ làm nguồn carbon. Đây là kiểu nào?',['Quang tự dưỡng','Quang dị dưỡng','Hóa dị dưỡng'],1,'Ánh sáng quyết định phần “quang”. Chất hữu cơ làm nguồn carbon quyết định phần “dị dưỡng”.',{energy:0,carbon:1}),
      q('Một vi sinh vật lấy năng lượng từ phản ứng hóa học và cố định CO₂ làm nguồn carbon chính. Tên gọi là gì?',['Hóa tự dưỡng','Hóa dị dưỡng','Quang tự dưỡng'],0,'Năng lượng hóa học cho phần “hóa”. Carbon từ CO₂ cho phần “tự dưỡng”.',{energy:1,carbon:0}),
      q('Chỉ biết nguồn năng lượng là ánh sáng. Còn thiếu dữ kiện nào để phân biệt quang tự dưỡng và quang dị dưỡng?',['Có màng ngoài không','Kích thước tế bào','Nguồn carbon'],2,'Năng lượng ánh sáng có thể đi cùng CO₂ hoặc chất hữu cơ. Hình minh họa trường hợp carbon đến từ CO₂.',{energy:0,carbon:0})
    ],
    source:['OpenStax Microbiology · Energy, Matter, and Enzymes','https://openstax.org/books/microbiology/pages/8-1-energy-matter-and-enzymes']
  }));
  window.StudioLabs=[...(window.StudioLabs||[]),...models];
})();
