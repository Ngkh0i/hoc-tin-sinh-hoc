/* Bộ tính của bài đọc 24. Các đồ thị do BioAtlas dựng từ số. */
(()=>{'use strict';
const X=[1887.7,8.1,1799.6],Y=[800.2,785.3,800.4],Z=[1887.7,1298.1,1799.6],P2=[800.2,501.3,800.4],U=[24,25,8],V=[11,12,13];
const sum=v=>v.reduce((a,b)=>a+b,0),avg=v=>sum(v)/v.length,variance=v=>sum(v.map(x=>(x-avg(v))**2))/(v.length-1);
const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
const f=(x,d=2)=>Number(x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d}),signed=(x,d=2)=>(x>0?'+':'')+f(x,d),pv=x=>x<.000001?' < 0,000001':f(x,6);
function lng(z){
 const c=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
 let x=.9999999999998099;z--;
 c.forEach((a,i)=>x+=a/(z+i+1));
 const t=z+7.5;
 return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x)
}
function betaInc(x,a,b) {
 if(x<=0||x>=1)return clamp(x);
 if(x>(a+1)/(a+b+2))return 1-betaInc(1-x,b,a);
 let z=Math.exp(lng(a+b)-lng(a)-lng(b)+a*Math.log(x)+b*Math.log1p(-x));
 let c=1,d=1/(1-(a+b)*x/(a+1)),h=d;
 for(let m=1;m<=160;m++){
  let k=a+2*m,v=0;
  for(const t of [m*(b-m)*x/((k-1)*k),-(a+m)*(a+b+m)*x/(k*(k+1))]){
   d=1/(1+t*d||1e-32);c=1+t/c||1e-32;v=d*c;h*=v
  } if(Math.abs(v-1)<1e-14)break
 }
 return clamp(z*h/a)
}
const twoTail=(t,df)=>betaInc(df/(df+t*t),df/2,.5);
function welch(a,b){
 const n=a.length,m=b.length,va=variance(a)/n,vb=variance(b)/m,se=Math.sqrt(va+vb),df=(va+vb)**2/(va*va/(n-1)+vb*vb/(m-1)),diff=avg(a)-avg(b),t=diff/se;
 let l=0,h=100;
 for(let k=0;k<50;k++){let z=(l+h)/2;if(twoTail(z,df)>.05)l=z;else h=z}
 return {a,b,se,df,diff,t,p:twoTail(t,df),lo:diff-h*se,hi:diff+h*se}
}
function norm(x){
 const t=1/(1+.2316419*Math.abs(x)),p=.3989422804014327*Math.exp(-x*x/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
 return x<0?p:1-p
}
const zcrit=a=>a===.01?2.5758293035489004:1.959963984540054;
function power(n,d,alpha){let s=d*Math.sqrt(n/2),z=zcrit(alpha);return norm(-z-s)+norm(s-z)}
function adjust(p){
 const m=p.length,r=p.map((raw,i)=>({raw,i,name:'ABCDE'[i],bon:Math.min(1,raw*m)})).sort((x,y)=>x.raw-y.raw);
 let prev=0;r.forEach((x,j)=>{x.rank=j+1;x.product=x.raw*(m-j);x.holm=prev=clamp(Math.max(prev,x.product));x.mult=x.raw*m/x.rank});
 prev=1;for(let j=m-1;j>=0;j--)prev=r[j].bh=Math.min(prev,r[j].mult);
 return r
}
const combos=[];
for(let a=1;a<=4;a++)for(let b=a+1;b<=5;b++)for(let c=b+1;c<=6;c++)combos.push({pts:[a,b,c],w:a+b+c-6});
const signCases=Array.from({length:32},(_,i)=>i.toString(2).padStart(5,'0'));
const nplus=s=>s.split('1').length-1;
function signTail(k,two){return signCases.filter(s=>two?Math.abs(nplus(s)-2.5)>=Math.abs(k-2.5):nplus(s)>=k)}
function simci(batch){
 let seed=(19283+9301*batch)>>>0;let rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)+.5)/4294967296;
 return Array.from({length:30},()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())/3)
}

// Toàn bộ hình tương tác được dựng từ số, không chuyển hình gốc thành dữ liệu.
const gold='var(--gold)',mint='var(--mint)',red='var(--red)',subtle='var(--muted)',ink='var(--ink)',line='var(--line)';
const div=(html,cl='')=>'<div class="'+cl+'">'+html+'</div>';
const fig=(title,inner,cap,src='BioAtlas · hình tự dựng')=>div('<span class="micro">'+src+'</span><h2>'+title+'</h2>'+inner+'<p class="caption">'+cap+'</p>','fig');
const metrics=(...ls)=>div(ls.map(([name,v,c=ink])=>'<div><small>'+name+'</small><b style="color:'+c+'">'+v+'</b></div>').join(''),'metrics');
const seg=(key,opts,value,aria='Chọn điều kiện')=>'<div class="seg" role="group" aria-label="'+aria+'">'+opts.map((a,i)=>'<button data-v="'+key+'" data-n="'+i+'" aria-pressed="'+(i===value)+'">'+a+'</button>').join('')+'</div>';
const slide=(k,t,v,lo,hi,st=1,show=v)=>'<label class="slider"><span>'+t+' <b>'+show+'</b></span><input aria-label="'+t+'" data-s="'+k+'" type="range" min="'+lo+'" max="'+hi+'" step="'+st+'" value="'+v+'"></label>';
const svg=(h,txt,alt)=>'<svg viewBox="0 0 490 '+h+'" class="plot" role="img" aria-label="'+alt+'" xmlns="http://www.w3.org/2000/svg">'+txt+'</svg>';
const L=(x,y,u,v,c=line,w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
const tx=(x,y,t,c=subtle,a='middle',sz=14,weight=500)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+a+'" font-size="'+sz+'" font-weight="'+weight+'">'+t+'</text>';
const circle=(x,y,r,c,cl='')=>'<circle class="'+cl+'" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const pathD=(v,stroke=mint,fill='none',width=2)=>'<path d="M'+v.join(' L')+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'" stroke-linejoin="round"/>';
const table=(h,r,cl='')=>'<div class="scroll"><table class="'+cl+'"><thead><tr>'+h.map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+r.map(row=>'<tr>'+row.map(k=>'<td>'+k+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const dataRows=[[...X,...Y],[9.9,8.9,7.7,400.1,389.3,403.9],[236.4,8.4,220.9,127.8,156.3,140.2]];
const labelCols=['C1','C2','C3','P1','P2','P3'];
function dots(a,b,miss=-1,means=true){
 const chartVals=[...a,...b],scale=Math.max(...chartVals)<=30?30:2000;
 let x=v=>52+v*354/scale, d='';
 for(let i=0;i<=4;i++){let xx=x(scale*i/4);d+=L(xx,19,xx,251,line,1,'3 4')+tx(xx,272,f(scale*i/4,scale===30?1:0))}
 if(means)for(let i=0;i<2;i++){
  let u=avg(i?b:a.filter((_,j)=>j!==miss)),xx=x(u),yy=i?147:14,c=i?mint:gold;
  d+=L(xx,yy+9,xx,yy+102,c,1.3,'5 4')+tx(xx,yy+3,'TB '+f(u,2),c,'middle',13,650)
 }
 chartVals.forEach((v,i)=>{
  let y=43+34*i+(i>=3?31:0),xx=x(v),c=miss===i?subtle:i<3?gold:mint;
  d+=tx(4,y+5,labelCols[i],c,'start',15,650)+L(x(0),y,x(scale),y,line);
  if(miss===i)d+=L(xx-5,y-5,xx+5,y+5,c,2)+L(xx-5,y+5,xx+5,y-5,c,2);
  else d+='<g opacity=".42">'+L(x(0),y,xx,y,c,3)+'</g>'+circle(xx,y,12,c,'halo')+circle(xx,y,5.5,c);
  d+=tx(487,y+5,miss===i?'ẩn':f(v,1),c,'end',15,650)
 });
 return svg(284,d,'Sáu giá trị '+chartVals.map((x,i)=>labelCols[i]+' '+(i===miss?'tạm ẩn':x)).join(', '));
}
function pair(v,final=false){
 const a=final?U:X,b=final?V:Y;
 const miss=final?(v===0?-1:2):[-1,1,0,2][v],k=welch(a.filter((_,i)=>i!==miss),b);
 return {plot:dots(a,b,miss)+metrics(['Hiệu C − P',signed(k.diff),gold],['SE',f(k.se)],['p hai phía',pv(k.p),mint]),k}
}
function lineNote(s){return '<p class="hint">'+s+'</p>'}
function graph(fn,x0,x1,ymax,cover,alt){
 let d='',xx=x=>26+438*(x-x0)/(x1-x0),yy=y=>207-171*y/ymax;
 for(let i=0;i<4;i++)d+=L(26,207-51*i,464,207-51*i,line,1,'4 5');
 for(let [f0,col,fill]of fn){
  let pts=[],band=[];
  const end=()=>{if(band.length){d+='<g opacity=".36">'+pathD([[band[0][0],207],...band,[band.at(-1)[0],207]],'none',col,0)+'</g>';band=[]}};
  for(let i=0;i<=460;i++){let x=x0+i*(x1-x0)/460,y=f0(x),pt=[xx(x),yy(y)];pts.push(pt);if(fill?.(x))band.push(pt);else end()}
  end();d+=pathD(pts,col,'none',2.6)
 }
 d+=L(25,207,465,207,subtle)+cover(xx,yy);
 return svg(239,d,alt)
}
function threshold(p,alpha){
 const x=v=>28+430*v/.1;
 let d=L(28,76,458,76,subtle,2)+L(28,76,x(alpha),76,mint,4)
 +L(x(alpha),42,x(alpha),90,gold,1.7,'4 3')+tx(x(alpha),26,'α '+f(alpha,2),gold)
 +circle(x(p),76,13,ink,'halo')+circle(x(p),76,6,ink)+tx(x(p),119,'p '+f(p,3),ink)
 +tx(28,59,'0',subtle)+tx(458,59,'0,1',subtle);
 return svg(133,d,'Ngưỡng '+alpha+' và p '+p)
}
const act=(s,key,val,hot=false)=>'<button class="option" data-v="'+key+'" data-n="'+val+'" aria-pressed="'+!!hot+'">'+s+'</button>';
function renderLab(i,s){
 let a=s.a??0,b=s.b??0,cap='',inner='',d='',rows,z,scale,n,p,x,y,h,t;
 const method=welch(X,Y);
 if(i===0||i===15){
  const v=pair(a);
  return fig(i===0?'Cột C2 thay đổi điều gì?':'Thử loại từng điểm ở nhóm C',
   seg('a',i===0?['Đủ 6 số đo','Tạm ẩn C2']:['Giữ đủ','Ẩn C2','Ẩn C1','Ẩn C3'],a)+v.plot+
   (i===15?lineNote('Khoảng Welch 95%  ['+f(v.k.lo)+'  ·  '+f(v.k.hi)+'] · n<sub>C</sub> = '+v.k.a.length):''),
   a===0?'Đường đứt là trung bình mỗi nhóm. C2 nằm rất xa C1 và C3. Thử ẩn một điểm và quan sát cả hiệu lẫn sai số chuẩn (SE).':'Số gốc vẫn được giữ. Dấu × chỉ điểm tạm ẩn. Đây là phép thử độ nhạy, chưa có quyết định loại dữ liệu.',
   'TP53  /  Tr. 244 và 254  ·  Welch hai phía');
 }
 if(i===1||i===13){
  const change=i===13&&a===1,ds=dataRows.map(r=>r.slice());if(change)ds[0][4]=501.3;
  inner=(i===1?seg('a',['Toàn bảng','Hàng TP53','Cột C2'],a):seg('a',['Tr. 244','Tr. 252','So chỗ lệch'],a))+
   table(['Hàng',...labelCols],ds.map((r,k)=>[['TP53','SEZ6L','MICALL1'][k],...r.map((v,j)=>'<span class="'+(i===1?((a===1&&!k)||(a===2&&j===1)?'lit':''):(!k&&j===4&&a===2?'lit':''))+'">'+f(v,1)+'</span>')]),'matrix');
  if(i===13){
   const g=welch(X,change?P2:Y);
   inner+=a===2?table(['TP53','P2','Hiệu C − P','p Welch'],[Y,P2].map((v,j)=>['tr. '+[244,252][j],f(v[1],1),f(welch(X,v).diff),pv(welch(X,v).p)])):metrics(['Trung bình P',f(avg(g.b))],['Hiệu',f(g.diff)],['p',pv(g.p)]);
  }else{
   inner+=lineNote(a===0?'Hãy chọn một hướng đọc bảng.':a===1?'C2 rất thấp so với C1 và C3 của TP53. Thử đổi sang cột.':'C2 ở quanh 8 cả ba hàng. Riêng SEZ6L, cả C1 và C3 cũng gần 8.');
   inner+=div(ds.map((r,k)=>'<div><small>'+['TP53','SEZ6L','MICALL1'][k]+'</small>'+r.map((v,j)=>'<i title="'+labelCols[j]+' · '+f(v,1)+'" style="height:'+Math.max(4,100*v/Math.max(...r))+'%;background:'+(j===1&&a===2?red:j<3?gold:mint)+'"></i>').join('')+'</div>').join(''),'spark');
  }
  return fig(i===1?'Ba hàng, sáu cột':'Truy tìm ô đã thay đổi',inner,i===1?'Mỗi cụm cột bên dưới dùng mức cao nhất của chính hàng đó. Chỉ so chiều cao trong cùng cụm. Màu vàng là C, xanh là P.':'Hai bảng chỉ khác ở P2 của TP53. Ví dụ khi bỏ C2 ở trang 254 trở về mốc trang 244.','Bảng minh họa  /  '+(i===1?'Tr. 244':'Tr. 244 · 252'));
 }
 if(i===2){
  n=s.n??100;let v=X.map(e=>avg(X)+(e-avg(X))*n/100),g=welch(v,Y);
  return fig('Co nhóm C về giữa',slide('n','Độ phân tán còn lại',n,5,100,5,n+'%')+dots(v,Y)+metrics(['Hiệu',f(g.diff)],['SE',f(g.se)],['|t|',f(g.t,3),mint]),'Kéo thanh sang trái. Ba vị trí C đổi, tâm nhóm đứng yên. Đây là các điểm giả định quanh trung bình gốc.');
 }
 if(i===3){
  n=s.n??2;
  for(let j=0;j<3;j++){
   let yy=68+76*j,raw=[1,2,10][j],divisor=[1,2,n][j];
   d+=tx(12,yy,'M'+(j+1),ink,'start')+L(60,yy-4,60+13*raw,yy-4,gold,12)+tx(73+13*raw,yy,raw,gold,'start')+tx(245,yy,'÷ '+f(divisor,1),ink)+L(291,yy-4,291+13*raw/divisor,yy-4,mint,12)+tx(306+13*raw/divisor,yy,f(raw/divisor,2),mint,'start')
  }
  return fig('Cùng một thước đo',svg(249,tx(61,23,'GỐC',gold,'start')+tx(292,23,'ĐÃ CHIA',mint,'start')+d,'So ba cột trước và sau chia')+slide('n','Hệ số của M3',n,1,5,.5,f(n,1))+metrics(['M1','1'],['M2','1'],['M3',f(10/n),mint]),'Hệ số M1 và M2 cố định ở 1 và 2. Đặt M3 bằng 2 để khớp tr. 245. Các mức còn lại giúp kiểm tra giả định.');
 }
 if(i===4){
  return fig('Đổi chiều phép trừ',seg('a',['C trừ P','P trừ C'],a)+dots(X,Y)+metrics(['Số bị trừ',f(avg(a?Y:X),1)],['Số trừ',f(avg(a?X:Y),1)],['Hiệu',signed((a?-1:1)*method.diff,1),gold]),'Dấu của hiệu phụ thuộc thứ tự đã chọn. Độ lớn của t và p hai phía không đổi khi hoán vị hai nhóm.');
 }
 if(i===5){
  n=s.n??Math.abs(method.t);let v=method.df;
  let fn=x=>Math.exp(lng((v+1)/2)-lng(v/2))/Math.sqrt(v*Math.PI)*(1+x*x/v)**(-(v+1)/2);
  inner=graph([[fn,mint,x=>Math.abs(x)>=n]],-6,6,.395,xx=>(n===0?L(xx(0),44,xx(0),207,gold,1.5,'4 4')+tx(xx(0),29,'0',gold):[-n,n].map((u,j)=>L(xx(u),44,xx(u),207,gold,1.5,'4 4')+tx(xx(u)+(j?27:-27),29,(j?'+':'−')+f(n,n<.01?3:2),gold)).join(''))+[-6,0,6].map(v=>tx(xx(v),229,v)).join(''),'Hai đuôi phân phối t');
  return fig('Phần nào của hình là p?',inner+slide('n','Độ lớn |t|',n,0,5,.001,f(n,3))+seg('a',['Mốc TP53','Mốc p ≈ 0,05'],Math.abs(n-.71277)<.001?0:Math.abs(n-4.302)<.003?1:-1)+metrics(['Bậc tự do',f(v,4)],['Mỗi đuôi',f(twoTail(n,v)/2,4)],['Tổng p',f(twoTail(n,v),5),mint]),'Kéo |t| sang phải, nhìn phần xanh ở hai đuôi thu lại. Đường cong giữ nguyên bậc tự do của ví dụ TP53. Hình cắt ở ±6, số tính cả hai đuôi vô hạn.');
 }
 if(i===6){
  let w=s.w??combos.findIndex(e=>e.pts.join(',')==='1,5,6'),cur=combos[w],k=cur.w,ext=g=>Math.abs(g-4.5)>=Math.abs(k-4.5),count=combos.filter(c=>ext(c.w)).length;
  inner=div([1,2,3,4,5,6].map(j=>'<b class="'+(cur.pts.includes(j)?'lit':'')+'">'+j+'<small>'+(cur.pts.includes(j)?'C':'P')+'</small></b>').join(''),'rank')+
  div(combos.map((c,j)=>'<button data-v="w" data-n="'+j+'" class="'+(ext(c.w)?'lit':'')+'" aria-pressed="'+(j===w)+'">'+c.pts.join('·')+'</button>').join(''),'combos')+metrics(['W',k],['Hai đuôi',count+'/20'],['p chính xác',f(count/20),mint]);
  return fig('20 cách chia sáu hạng',inner,'Mỗi ô ghi ba hạng của C. Viền là tổ hợp đang chọn. Các ô tô vàng có W xa tâm 4,5 ít nhất như ô đang chọn. Mốc gốc là 1·5·6.');
 }
 if(i===7){
  n=s.n??12;let effect=s.d??.5,alpha=a?.01:.05,u=effect*Math.sqrt(n/2),c=zcrit(alpha),phi=x=>.39894228*Math.exp(-x*x/2);
  inner=graph([[phi,gold],[x=>phi(x-u),mint,x=>Math.abs(x)>=c]],-4,9,.46,xx=>[-c,c].map(z=>L(xx(z),30,xx(z),207,ink,1,'4 3')+tx(xx(z),229,f(z,2))).join('')+tx(xx(0),21,'H₀',gold)+tx(xx(u),42,'H₁',mint),'Phân phối khi H₀ đúng và khi có hiệu ứng');
  return fig('Lực thay đổi theo thiết kế',seg('a',['α = 0,05','α = 0,01'],a)+inner+slide('n','Số đơn vị mỗi nhóm',n,3,64)+slide('d','Hiệu chuẩn hóa d',effect,.1,1,.1,f(effect,1))+metrics(['Lực',f(100*power(n,effect,alpha),1)+'%',mint],['Bỏ lỡ',f(100*(1-power(n,effect,alpha)),1)+'%']),'Phần tô xanh ngoài hai vạch là xác suất phát hiện trong mô hình z độc lập. Số tính cả phần ngoài khung.');
 }
 if(i===8){
  const alpha=b?.01:.05;n=s.n??.049;
  return fig('Bước qua ranh giới',seg('b',['α = 0,05','α = 0,01'],b)+threshold(n,alpha)+seg('a',['0,049','0,051','Tr. 248'],a)+slide('n','Đổi p',n,.001,.099,.001,f(n,5))+metrics(['Quy ước','p < α'],['Quyết định',n<alpha?'Bác bỏ H₀':'Chưa bác bỏ',mint]),'Chọn ngưỡng trước khi xem dữ liệu. Nút thử p chỉ dùng để quan sát hệ quả của quy tắc.');
 }
 if(i===9){
  const opts=[Z,X,[X[0],X[2]]],v=opts[a],k=welch(v,Y);n=[1,2,10,10000][b||0];
  return fig('Thay giá trị hay bỏ điểm?',seg('a',['Đo lại · 248','Gốc · 244','Bỏ C2 · 254'],a)+table(['C1','C2','C3','n nhóm C'],[[f(X[0],1),a===2?'—':f(v[1],1),f(X[2],1),v.length]])+metrics(['Hiệu',f(k.diff)],['p thô',pv(k.p),gold])+lineNote('Giả sử có m cơ hội. So theo Bonferroni.')+seg('b',['m = 1','2','10','10.000'],b)+metrics(['α / m',f(.05/n,6)],['p hiệu chỉnh',f(Math.min(1,n*k.p),7),mint])+lineNote(k.p<.05/n?'Nhỏ hơn ngưỡng đã chia.':'Chưa nhỏ hơn ngưỡng đã chia.'),'R mặc định dùng Holm. Với một p đưa vào và n = 2 ở tr. 248, kết quả trùng Bonferroni. Chọn m = 2 để tái lập.');
 }
 if(i===10){
  let r=adjust([.1,.2,.3,.4,.5]);
  return fig('Vì sao cuối dãy là ba số 0,9?',seg('a',['Holm','Bonferroni','BH'],a)+table(['Hạng','p','Hệ số','Tạm tính','Sau chỉnh'],r.map(o=>[o.rank,f(o.raw,1),['× '+(6-o.rank),'× 5','× 5/'+o.rank][a],f([o.product,5*o.raw,o.mult][a]),'<span class="lit">'+f([o.holm,o.bon,o.bh][a])+'</span>']))+lineNote(['↓ Giữ số lớn nhất tính đến hàng hiện tại.','Nhân 5 rồi chặn ở 1.','↑ Từ dưới lên, giữ số nhỏ nhất đã gặp.'][a]),'p.adjust(p) của trang 249 dùng Holm. Thay phương pháp và so đầu ra ở ô mã R.');
 }
 if(i===11){
  let r=adjust([.2,.035,.004,.7,.017]),q=s.q??.05,k=Math.max(0,...r.filter(o=>Math.round(o.raw*5000)<o.rank*Math.round(q*1000)).map(o=>o.rank)),sel=s.sel??1;
  let cells=r.map((v,j)=>[act(v.name,'sel',j,j===sel),v.rank,f(v.raw,3),f(q*v.rank/5,3),f(v.bh,4),v.rank<=k?'<b class="good">Giữ</b>':'—']);
  if(a)cells.sort((u,v)=>r[u[1]-1].i-r[v[1]-1].i);
  return fig('Bậc cuối cùng của BH',seg('a',['Xếp tăng theo p','Trả về mã A–E'],a)+slide('q','Mục tiêu q',q,.01,.15,.005,f(q,3))+table(['Mã','i','p','iq/m','p BH','Chọn'],cells)+lineNote('Bấm mã để soi phép tính. '+r[sel].name+' có 5p/i = '+f(r[sel].mult,5)+'. Lấy nhỏ nhất từ hạng '+(sel+1)+' đến 5, chặn ở 1, được '+f(r[sel].bh,5)+'.')+metrics(['Hạng cuối',k||'Không có'],['Danh sách',r.filter(o=>o.rank<=k).map(o=>o.name).join(' · ')||'Rỗng',mint]),'Năm mã mới, không suy ra từ ảnh chụp tr. 251. Đối chiếu với cách đọc bốn cột trên tr. 251.');
 }
 if(i===12){
  let data=simci(b),margin=zcrit(.05)/3,count=data.filter(x=>Math.abs(x)<=margin).length;
  if(!a){
   let vals=[method,welch([X[0],X[2]],Y)],x=z=>35+(z+2500)*420/5800;
   d+=L(x(0),7,x(0),239,subtle,1,'4 3')+tx(x(0),256,0);
   vals.forEach((o,i)=>{
    let y=72+i*109,c=i?gold:mint;d+=tx(14,y-38,['Đủ 6 số đo','Tạm ẩn C2'][i],ink,'start',16,650)+L(x(o.lo),y,x(o.hi),y,c,3)+circle(x(o.diff),y,6,c)+tx(x(o.diff),y-14,signed(o.diff),c)+[o.lo,o.hi].map(v=>L(x(v),y-7,x(v),y+7,c,2)+tx(x(v),y+27,f(v,1),c)).join('');
   });
   inner=svg(265,d,'Khoảng đầy đủ chứa 0. Khi bỏ C2, khoảng nằm bên dương.')+lineNote('Trục ngang là hiệu C − P. Điểm là ước lượng. Hai đầu vạch là cận của khoảng Welch 95%.');
  }else{
   let x=v=>245+v*103;
   d+=L(245,12,245,337,subtle,1.4,'3 2')+tx(245,355,'μ = 0');
   data.forEach((v,j)=>{let y=17+10.8*j,c=Math.abs(v)<=margin?mint:red;d+=L(x(v-margin),y,x(v+margin),y,c,1.8)+circle(x(v),y,3,c)});
   inner=svg(362,d,'Có '+count+' trong 30 khoảng chứa 0')+div(act('Lấy 30 mẫu khác','b',b+1)+ '<b>'+count+' / 30 chứa 0</b>','inline')
  }
  return fig('Điều gì được lặp lại?',seg('a',['Hai khoảng Welch','30 lần lấy mẫu'],a)+inner,a?'Mỗi mẫu gồm 9 số chuẩn độc lập, σ = 1 đã biết. Tâm mô phỏng trực tiếp theo N(0, 1/9). Vạch cam đỏ trượt khỏi 0. Dùng dãy giả ngẫu nhiên cố định để xem lại.':'Mở ô mã R để kiểm hai cặp cận. Đổi sang mô phỏng để hiểu mức 95%.');
 }
 if(i===14){
  n=s.n??8.1;let v=[X[0],n,X[2]],med=[...v].sort((a,b)=>a-b)[1];
  let xx=x=>50+405*x/2000,yy=y=>215-165*(y-1100)/900;
  d=L(50,31,50,215,subtle)+L(50,215,455,215,subtle);
  for(let x of [0,1000,2000])d+=tx(xx(x),236,f(x,0))+L(xx(x),30,xx(x),215,line,1,'3 3');
  for(let y of [1200,1500,1800])d+=tx(41,yy(y)+4,f(y,0),subtle,'end',12)+L(50,yy(y),455,yy(y),line,1,'3 3');
  d+=pathD([0,2000].map(x=>[xx(x),yy(avg([X[0],x,X[2]]))]),gold)+pathD([0,X[2],X[0],2000].map(x=>[xx(x),yy(clamp(x,X[2],X[0]))]),mint)+L(xx(n),24,xx(n),215,ink,1,'4 4')+circle(xx(n),yy(avg(v)),5,gold)+circle(xx(n),yy(med),5,mint);
  return fig('Kéo riêng giá trị C2',svg(245,d,'Giá trị trung bình và trung vị theo C2')+slide('n','C2 giả định',n,0,2000,.1,f(n,1))+metrics(['Trung bình C',f(avg(v)),gold],['Trung vị C',f(med),mint]),'Trục ngang là C2, trục dọc cùng đơn vị bảng. C1 và C3 đứng yên. Trung vị đổi ở đoạn ngắn khi C2 đi qua hai điểm còn lại.');
 }
 if(i===16){
  n=s.n??20;p=a?.01:.05;let prob=j=>1-(1-p)**j,xx=m=>28+m*432/100,yy=z=>211-z*181;
  d=L(28,211,460,211,subtle)+L(28,29,460,29,line,1,'5 4')+tx(30,18,'100%',subtle,'start')+tx(28,233,'0')+tx(460,233,'100')+pathD(Array.from({length:101},(_,j)=>[xx(j),yy(prob(j))]),mint)+L(xx(n),211,xx(n),yy(prob(n)),gold,1.8,'4 3')+circle(xx(n),yy(prob(n)),6,gold);
  return fig('Ít nhất một lần báo nhầm',seg('a',['α = 0,05','α = 0,01'],a)+svg(246,d,'Xác suất có ít nhất một báo nhầm từ 1 đến 100 phép thử')+slide('n','Số phép thử độc lập',n,1,100)+metrics(['Xác suất ≥ 1 lần',f(100*prob(n))+'%',gold],['Số lần kỳ vọng',f(n*p),mint]),'Mô hình giả định tất cả H₀ đều đúng và p phân bố đều. Trục dọc là xác suất. Số lần kỳ vọng có thể lớn hơn 1.');
 }
 if(i===17){
  return fig('Dựng lại nhật ký',div(['Chốt câu hỏi C − P','Xem C2 sau khi có kết quả','Kiểm tra độc lập trong tương lai'].map((t,i)=>'<button class="logrow" data-v="a" data-n="'+i+'" aria-pressed="'+(i===a)+'"><span>0'+(i+1)+'</span><b>'+t+'</b><small>'+['Kế hoạch','Khám phá','Chưa có số'][i]+'</small></button>').join(''),'logrows')+lineNote(['Ghi giả thuyết, phép kiểm, chiều và tiêu chí loại trước khi xem dữ liệu.','Giữ cả p = 0,550 và p = 0,025. Nêu thời điểm nghĩ tới vấn đề và cách giải thích cạnh tranh.','Giữ ô kết quả trống. Xác định trước dữ liệu nào sẽ được coi là bằng chứng độc lập.'][a]),'Bấm từng thời điểm. Nếu đưa nhận xét về C2 vào kế hoạch ban đầu sau khi đã nhìn bảng, câu chuyện đã thay đổi.');
 }
 if(i===18){
  const ds=s.ds??'11111',k=nplus(ds),tail=signTail(k,!!a);
  return fig('Trong 32 chuỗi dấu',seg('a',['Một phía dương','Hai phía'],a)+table(['Nhóm','Hiệu','p trong sách','Đổi dấu'],[.5,.3,1.1,.7,.4].map((v,j)=>[j+1,signed(ds[j]==='1'?v:-v,1),f([.23,.89,.12,.66,.34][j]),'<button data-sign="'+j+'" aria-label="Đảo dấu nhóm '+(j+1)+'">'+(ds[j]==='1'?'+':'−')+'</button>']))+div(signCases.map(s=>'<span class="'+(tail.includes(s)?'lit':'')+(s===ds?' here':'')+'">'+s.replaceAll('0','−').replaceAll('1','+')+'</span>').join(''),'cases')+metrics(['Số dấu +',k],['Chuỗi tô',tail.length+'/32'],['p theo dấu',f(tail.length/32,5),mint]),'Viền là chuỗi đang chọn. Các ô màu thuộc đuôi cần đếm. Đảo dấu là giả định để thử, cột p gốc chỉ để tra.');
 }
 if(i===19){
  n=[1,10,10000][a];
  return fig('Xác định phạm vi tìm kiếm',seg('a',['1 đích','10 đích','10.000 đích'],a)+lineNote(['Một giả thuyết duy nhất chốt từ trước.','Đã xem cả 10 đích để chọn kết quả.','Đã sàng toàn bảng rồi chọn một dòng.'][a])+metrics(['Ngưỡng Bonferroni',f(.05/n,6)],['Số sai kỳ vọng¹',f(.05*n,2)])+table(['p thô','p Bonferroni','Ở mức 5%'],[.000004,.003,.04].map(v=>[f(v,6),f(Math.min(1,n*v),6),v*n<.05?'Đạt':'Chưa'])),'¹ Nếu mọi H₀ đúng, p đều và vẫn áp dụng 0,05 thô cho mỗi dòng. Ba ví dụ p bên dưới là các kịch bản riêng. Cột cuối áp dụng Bonferroni.');
 }
 if(i===20){
  return fig('Các con số cần bàn giao',seg('a',['Che p','Che hiệu','Xem đủ'],a)+table(['Bảng','n C','Hiệu','p Welch'],[['Tr. 244',3,X,Y],['Tr. 248',3,Z,Y],['Tr. 252',3,X,P2],['Tr. 254',2,[X[0],X[2]],Y]].map(([t,n,c,p])=>[t,n,a===1?'?':f(welch(c,p).diff),a===0?'?':pv(welch(c,p).p)]))+lineNote('Dòng 1 là mốc. Dòng 2 là lần khác. Dòng 3 khác ô P2. Dòng 4 chỉ tạm bỏ C2 của mốc.')+div([['Thiết kế và đơn vị',2],['Hai đuôi của t',5],['Danh sách phát hiện',11],['Xử lý C2',15],['Kiểm tra bằng số mới',21]].map(([t,n])=>'<button data-go="'+n+'">'+t+' ↗</button>').join(''),'morelinks'),'Giữ cột p được che. Thử giải thích thứ tự của bốn hiệu rồi mở cả hai cột. Hiệu lớn nhất có cho p nhỏ nhất không?');
 }

}

window.Stats={renderLab,welch,adjust,signTail,power,set:(i,s,k,v)=>{
s[k]=v;
if(k==='a'&&i===5)s.n=v?4.302:Math.abs(welch(X,Y).t);
if(k==='a'&&i===8)s.n=[.049,.051,welch(Z,Y).p][v];
}};})();