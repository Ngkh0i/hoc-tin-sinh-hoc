/* Mọi phép thử dưới đây dùng dữ liệu giả. Không nhận mã của người đọc để thực thi. */
'use strict';
window.AIO_TRY=(()=>{
 const ids=['WU-01','M08-09','VQA-175-07','VQA-175-12','M08-15','M08-C02','VQA-175-08','M06-10'];
 const format=x=>Number(x.toFixed(4)).toLocaleString('vi-VN',{maximumFractionDigits:4});
 const c=(name,values,pick)=>`<label>${name}<select>${values.map(([x,lab])=>`<option value="${x}"${x===pick?' selected':''}>${lab}</option>`).join('')}</select></label>`;
 const rg=(name,mn,mx,df,unit='')=>`<label>${name} <output>${df}${unit}</output><input type="range" min="${mn}" max="${mx}" value="${df}" data-unit="${unit}"></label>`;
 const table=(th,rs)=>`<div class="scroll"><table><thead><tr>${th.map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${rs.map(r=>`<tr>${r.map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 const meter=(name,v,total,color)=>`<div class="meter"><span>${name}</span><span class="track"><i style="width:${100*v/total}%;background:var(--${color})"></i></span><b>${format(v)} / ${total}</b></div>`;
 const rational=(n,d)=>{
  if(d<0){n=-n;d=-d}
  if(n===0)return ' = 0';
  let a=Math.abs(n),b=d;
  while(b){const r=a%b;a=b;b=r}
  const v=n/d;
  return Number(v.toFixed(4))===v?' = '+format(v):' = '+String(n/a)+'/'+String(d/a)+' ≈ '+format(v)
 };
 const bits=v=>'['+v.join(' ')+']';
 function compute(id,[a,b,d]){
  if(id==='WU-01'){
   const h=b*b-4*a*d;let ans='',note='';
   if(a===0){
    if(!b){ans=d===0?'Mọi số thực':'Vô nghiệm';note=`Ta còn ${d} = 0. ${d===0?'Đẳng thức luôn đúng.':'Không có x để thay đổi điều này.'}`}
    else{ans='Một nghiệm x'+rational(-d,b);note='Phương trình bậc nhất. Chia −c cho b vì b khác 0.'+(ans.includes('≈')?' Dùng phân số để thế ngược. Số thập phân sau dấu ≈ chỉ là giá trị làm tròn.':'')}
   }else{
    ans=h<0?'Không có nghiệm thực':h===0?'Một nghiệm kép x'+rational(-b,2*a):'Hai nghiệm x ≈ '+[(-b-Math.sqrt(h))/(2*a),(-b+Math.sqrt(h))/(2*a)].sort((x,y)=>x-y).map(format).join(' và ');
    note='Đã kiểm a ≠ 0 nên được phép dùng Δ = b² − 4ac = '+h+'.';
   }
   return `<b>${ans}</b><p>${note}</p>`
  }
  if(id==='VQA-175-12'){
   const cells=[a,b],color=x=>x?'Tím':'Vàng',r=cells[d];
   return `<b>Đáp án theo vị trí là ${color(r)}.</b><p>Giữ câu hỏi, đổi ô ${d?'phải':'trái'} thì đáp án thành ${color(1-r)}. Khôi phục rồi đổi ô ${d?'trái':'phải'} thì vẫn là ${color(r)}.</p>`+
    table(['Quy tắc','Trả lời','So với đích'],[['Chỉ hỏi, trái → vàng',color(d),r===d?'Đúng':'Sai'],['Luôn lấy ô trái',color(a),r===a?'Đúng':'Sai'],['Lấy đúng vị trí',color(r),'Đúng']])+
    '<p>Trên cả tám câu của bộ thử cân bằng</p>'+meter('Theo câu hỏi',4,8,'amber')+meter('Theo ô trái',6,8,'muted')+meter('Theo cả hai',8,8,'accent');
  }
  if(id==='M08-09'){
   const truth=[[1,1,0],[1,0,0],[1,0,1],[0,0,0]],scores=[[80,60,10],[70,60,20],[90,30,42],[30,20,15]];
   let exact=0,cells=0;const stat=[[0,0,0],[0,0,0],[0,0,0]];
   const t=scores.map((s,i)=>{
    let pred=s.map((x,k)=>+(x>=(k===2?a:50))),l=truth[i],errors=[];
    pred.forEach((x,k)=>{const y=l[k];if(x===y)cells++;if(x&&y)stat[k][0]++;if(x&&!y)stat[k][1]++;if(!x&&y)stat[k][2]++;if(x!==y)errors.push((x?'Thừa ':'Thiếu ')+'ABC'[k])});
    if(!errors.length)exact++;
    return [i+1,bits(l),bits(pred),errors.join(', ')||'Khớp'];
   });
   const f=([tp,fp,fn])=>2*tp/(2*tp+fp+fn||1),sum=stat.reduce((acc,v)=>acc.map((x,i)=>x+v[i]),[0,0,0]),micro=f(sum),macro=stat.reduce((n,z)=>n+f(z),0)/3;
   return table(['Ảnh','Đích','Dự đoán','Đối chiếu'],t)+`<p><b>${exact}/4</b> ảnh khớp toàn bộ. <b>${cells}/12</b> ô đúng. TP = ${sum[0]}, FP = ${sum[1]}, FN = ${sum[2]}.</p><p>Micro-F1 = ${2*sum[0]}/${2*sum[0]+sum[1]+sum[2]} ≈ <b>${format(micro)}</b>. Macro-F1 ≈ <b>${format(macro)}</b>.</p>`+table(['Thẻ','TP','FP','FN','F1'],stat.map((q,i)=>['ABC'[i],...q,format(f(q))]));
  }
  if(id==='VQA-175-07'||id==='M08-15'){
   const f=m=>Math.max(0,Math.min(m/3,1));const v=(a*f(a-1)+(10-a)*f(a))/10;
   return `<p>Chấm cả nhóm <b>${format(f(a))}</b>. Trung bình mười nhóm chín người <b>${format(v)}</b>.</p><div class="dots">${Array.from({length:10},(_,i)=>`<span class="${i<a?'yes':''}">${i<a?'✓':'–'}</span>`).join('')}</div><p>${a?`Bỏ một người khớp ở ${a} lượt, còn ${a-1} phiếu khớp. `:''}${a<10?`Bỏ người khác ở ${10-a} lượt, còn ${a} phiếu khớp.`:''}</p>`
  }
  if(id==='VQA-175-08'){
   const p=.9*a+.4*(100-a),q=.8*a+.3*(100-a);
   return meter('Hệ A',p,100,'accent')+meter('Hệ B',q,100,'amber')+`<p>Cùng trọng số, chênh lệch là ${format(p-q)} điểm phần trăm. Đây là ước tính nếu các tỷ lệ từng nhóm giữ nguyên.</p>`;
  }
  if(id==='M08-C02'){
   const up=2+a,together=7-a,miss=3-a;
   return table(['Trạng thái của Q','F đúng','F sai'],[['Q đúng',together,a],['Q sai',up,miss]])+`<p>Được ${up}, mất ${a}, chênh lệch ròng là ${up} − ${a} = 2. Số câu cùng sai là ${miss}. Hai tổng 7 và 9 chưa xác định được số câu đã sửa.</p>`;
  }
  if(id==='M06-10'){
   return `<p>Hai lô ngang nhau cho 0,60. Theo từng mẫu, (4 × 0,2 + ${a} × 1) / (4 + ${a}) ≈ <b>${format((.8+a)/(4+a))}</b>.</p><p>${a===4?'Hai lô cùng cỡ nên hai cách trùng nhau.':'Nếu cho mỗi lô một nửa, một mẫu ở lô cuối có trọng số lớn hơn mẫu ở lô đầu.'}</p>`
  }
  return ''
 }
 function inputs(id){
  const ck=(lab,val)=>c(lab,[[0,'Vàng'],[1,'Tím']],val);
  const coeff=(lab,val)=>c(lab,Array.from({length:9},(_,i)=>[i-4,i-4]),val);
  switch(id){
   case 'WU-01':return ['a x² + b x + c = 0. Nếu a bằng 0 thì có được chia cho 2a?',coeff('a',0)+coeff('b',-3)+coeff('c',2)];
   case 'VQA-175-12':return ['Bây giờ phải nhìn ô nào? Thử đổi câu hỏi rồi mới thay màu.',ck('Ô trái',0)+ck('Ô phải',1)+c('Hỏi bên',[[0,'Trái'],[1,'Phải']],1)];
   case 'M08-09':return ['Điểm C của bốn ảnh là 0,10 · 0,20 · 0,42 · 0,15. Chỉ ảnh 3 thật sự có C. A và B giữ ngưỡng 0,50. Dùng dấu ≥. Ảnh nào sẽ đổi?',rg('Ngưỡng C',0,100,50,'%')];
   case 'VQA-175-08':return ['Hệ A đúng 90% câu dễ và 40% câu khó. B đúng 80% và 30%. Đặt cùng tỷ lệ dễ cho cả hai.',rg('Tỷ lệ dễ',0,100,50,'%')];
   case 'M08-C02':return ['Trên cùng 12 câu, Q đúng 7 và F đúng 9. Nếu vài câu đúng của Q bị F làm sai, F đã sửa được bao nhiêu?',rg('Số câu mất',0,3,1)];
   case 'M06-10':return ['Lô đầu có 4 mẫu, mất mát trung bình 0,2. Lô cuối có mất mát trung bình 1. Khi nào hai cách gộp trùng nhau?',rg('Cỡ lô cuối',1,4,1)];
   default:return ['Mười người, mỗi người một phiếu. Máy được mấy điểm nếu chấm chung và nếu bỏ từng người?',rg('Khớp',0,10,3)];
  }
 }
 function render(id){
  if(!ids.includes(id))return '';
  const [q,ctrl]=inputs(id);
  return `<div class="try" data-try="${id}"><div class="kicker">Thử đổi dữ kiện</div><p>${q}</p><div class="tryin">${ctrl}<button type="button" data-a="run" class="primary">Kiểm dự đoán</button></div><div class="see-cells"></div><div class="answer" aria-live="polite" hidden></div></div>`;
 }
 function update(el,show){
  const vs=[...el.querySelectorAll('select,input')].map(v=>+v.value),id=el.dataset.try;
  el.querySelectorAll('input').forEach(r=>r.previousElementSibling.textContent=r.value+r.dataset.unit);
  if(id==='VQA-175-12'){
   el.querySelector('.see-cells').innerHTML=vs.slice(0,2).map((v,i)=>`<div class="spot ${v?'purple':'yellow'}">${i?'Phải':'Trái'} · ${v?'Tím':'Vàng'}</div>`).join('')
  }
  const ans=el.querySelector('.answer');
  if(show||!ans.hidden){
   ans.innerHTML=compute(id,vs);ans.hidden=false;el.querySelector('[data-a="run"]').textContent='Đặt lại';
  }
 }
 return {render,update,compute,ids};
})();
