/* Hình đợt B. Mọi đồ thị được tạo từ số và trạng thái đọc. */
(()=>{
'use strict';
const gold='var(--gold)',mint='var(--mint)',red='var(--red)',ink='var(--ink)',sub='var(--muted)',line='var(--line)',deep='var(--deep)',sec='var(--card)';
const nf=(x,d=2)=>x.toLocaleString('vi-VN',{maximumFractionDigits:d}),f=(x,d=2)=>x.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const path=(xy,col,w=1,fill='none',dash='')=>`<path d="${xy}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" stroke-dasharray="${dash}"/>`;
const L=(x,y,x2,y2,c=line,w=1,dash='')=>path(`M${x} ${y}L${x2} ${y2}`,c,w,'none',dash);
const tx=(x,y,t,c=ink,size=16,a='middle',weight=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${size}" font-weight="${weight}" fill="${c}">${safe(t)}</text>`;
const dot=(x,y,r,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const box=(x,y,w,h,c,r=4,a=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${a}"/>`;
const svg=(h,v,alt,w=560)=>`<svg role="img" aria-label="${safe(alt)}" class="plot" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${v}</svg>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

const seg=(key,opts,val,al='Chọn một tình huống')=>`<div class="seg" role="group" aria-label="${safe(al)}">${opts.map((name,i)=>`<button data-v="${key}" data-n="${i}" aria-pressed="${i===val}">${name}</button>`).join('')}</div>`;
const range=(key,label,num,lo,hi,step=1,unit='')=>`<label class="slider"><span>${label}<b>${nf(num,4)}${unit}</b></span><input type="range" data-s="${key}" aria-label="${label}" value="${num}" min="${lo}" max="${hi}" step="${step}"></label>`;
const stat=(...arr)=>`<div class="metrics">${arr.map(([k,v,c])=>`<div><small>${k}</small><b style="color:${c||ink}">${v}</b></div>`).join('')}</div>`;
const table=(rows,lit=[])=>`<div class="scroll"><table>${rows.map((row,i)=>`<tr>${row.map((a,j)=>{let t=i?'td':'th';return `<${t} class="${lit.includes(i+','+j)?'lit':''}">${a}</${t}>`}).join('')}</tr>`).join('')}</table></div>`;

const sky='var(--sky)',paper='var(--paper)';
const sum=x=>x.reduce((a,b)=>a+b,0),avg=x=>sum(x)/x.length;
const bars=(rows,max=0,unit='')=>{
 max=max||Math.max(...rows.map(x=>x[1]),1);
 return svg(24+rows.length*43,rows.map(([name,val,color],j)=>{
  const y=41+j*43;
  return tx(130,y,name,sub,15.4,'end')+box(144,y-17,310,19,paper)+box(144,y-17,val/max*310,19,color||mint)+tx(465,y,nf(val,2)+unit,color||mint,16,'start',650)
 }).join(''),rows.map(x=>x[0]+' '+nf(x[1])+unit).join(', '))
};
function flow(a,b,pairs){
 const y=(i,n)=>20+(i+.5)*168/n;
 const nodes=(ls,x,c)=>ls.map((v,i)=>box(x-56,y(i,ls.length)-16,112,32,paper,7)+tx(x,y(i,ls.length)+6,v,c,15,'middle',650)).join('');
 return svg(210,pairs.map(([i,j])=>path(`M146 ${y(i,a.length)} C272 ${y(i,a.length)} 270 ${y(j,b.length)} 414 ${y(j,b.length)}`,[gold,mint,sky,red][i%4],2.8)).join('')+nodes(a,89,gold)+nodes(b,471,mint),pairs.map(([i,j])=>a[i]+' liên hệ '+b[j]).join('. '))
}
function grid(x,y,rows,names,cols,mode=0,top=null,cellW=109,cellH=39,labels=true){
 let res=cols.map((t,i)=>tx(x+(i+.5)*cellW,y-10,t,sub,15)).join('');
 let flat=rows.flat().filter(z=>z!==null),mx=top??Math.max(...flat);
 rows.forEach((rr,i)=>{
  res+=tx(x-14,y+(i+.5)*cellH+5,names[i],ink,16,'end',600);
  const min=mode===1?Math.min(...rr):0,max=mode===1?Math.max(...rr):mx;
  rr.forEach((v,j)=>{
   let q=v==null||max===min?null:(v-min)/(max-min);
   const a=x+j*cellW,b=y+i*cellH;
   const c=q===null?paper:mode===2?(v===1?'#196c63':v===0?'#4d4136':'#463953'):paint(q);
   res+=box(a,b,cellW-3,cellH-3,c,4)+tx(a+cellW/2-1,b+cellH*.5+4,v===null?'?':mode===2?(v?'Có':'Không'):q===null?'Hằng':labels?nf(v):'',q===null?sub:(q<.50||mode==2)?'#fff6ed':'#23150f',16,'middle',620);
  });
 });
 return res
}
function paint(q){q=Math.min(1,Math.max(0,q));let a=q<.5?[76,49,61]:[205,92,63],b=q<.5?[205,92,63]:[255,215,135];return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*(q<.5?q*2:q*2-1))).join(',')+')'}
function heat(rows,names,cols,mode=0,top=null,labels=true){
 const hh=rows.length>5?31:42;
 return svg(53+rows.length*hh,grid(109,35,rows,names,cols,mode,top,417/cols.length,hh,labels),rows.map((x,i)=>names[i]+' · '+x.map(k=>k??'thiếu').join(', ')).join('. '))
}
function donut(x,y,r,val,label,word,c){
 let rr=r-13,per=2*Math.PI*rr;
 return `<circle cx="${x}" cy="${y}" r="${rr}" stroke="${line}" stroke-width="23" fill="none"/><circle cx="${x}" cy="${y}" r="${rr}" stroke="${c}" stroke-width="23" fill="none" stroke-dasharray="${val*per} ${per}" transform="rotate(-90 ${x} ${y})"/>`+tx(x,y+7,label,ink,22,'middle',650)+tx(x,y+r+26,word,c,16,'middle',650)
}
function linesPlot(rows,names,xs,cap,bars=0){
 let v='',col=[mint,gold,sky,red];
 const X=i=>62+i*432/(xs.length-1),Y=k=>211-(k*160/cap);
 for(let j=0;j<=4;j++)v+=L(54,Y(cap*j/4),506,Y(cap*j/4),line,1,'2 3')+tx(46,Y(cap*j/4)+5,nf(cap*j/4),sub,14,'end');
 xs.forEach((t,i)=>v+=tx(X(i),236,t,sub,15));
 rows.forEach((row,i)=>{
   const pts=row.map((v,j)=>[X(j),Y(v)]);
   if(bars){let d=160*bars/cap;
     v+=`<polygon points="${pts.map(([x,h])=>[x,h+d].join(',')).concat(pts.slice().reverse().map(([x,h])=>[x,h-d].join(','))).join(' ')}" fill="${col[i]}" opacity=".18"/>`}
   v+=path('M'+pts.map(z=>z.join(' ')).join('L'),col[i],2.4,'none',i===1?'9 4':'')+pts.map(([x,h])=>i===1?box(x-4,h-4,8,8,col[i],1):dot(x,h,4,col[i])).join('');
   v+=tx(280+(i-(names.length-1)*.5)*232,22,(i===1?'■ ':'● ')+names[i],col[i],15,'middle',640);
 });
 return svg(249,v,names.map((k,i)=>k+' · '+rows[i].map(n=>nf(n)).join(', ')).join('. '))
}
const stock=(music=0,finish=0)=>Array.from({length:8},(_,j)=>j===7?(finish===0?[null,null]:finish===1?[0,0]:[0,1]):[Number(j<5),Number(j>=(music?1:2)&&j<=(music?4:5))]);
const list8='A B C D E F G H'.split(' ');
function bookGrid(a,b){
 let rows=stock(a,b);
 return svg(172,grid(116,39,[rows.map(x=>x[0]),rows.map(x=>x[1])],['Tranh','Âm thanh'],list8,2,1,52,46)+tx(318,157,'?  ·  Chưa có dữ kiện',sub,15),'Tám sách, có tranh A đến E. Có âm thanh '+(a?'B đến E':'C đến F')+'. H '+(b===0?'chưa ghi':b===1?'không có':'có âm thanh'))
}
const boxData=[4,12,14,16,18,18,18,20,20,22,22,24,26,26,26,26,27,28,28,31];
function boxRow(y,label,r,swap=0,col=mint,detail=true){
 const [lo,q1,mid,q3,hi,mean]=r,X=x=>76+x*13.7;
 return tx(65,y+6,label,sub,15,'end')+L(X(lo),y,X(hi),y,col,2)+[lo,hi].map(x=>L(X(x),y-11,X(x),y+11,col,2.5)).join('')+
 box(X(q1),y-20,X(q3)-X(q1),40,col,3,.35)+L(X(q1),y+19,X(q3),y+19,col,1.1)+L(X(q1),y-20,X(q3),y-20,col,1.1)+[q1,q3].map(x=>L(X(x),y-20,X(x),y+19,col,1.1)).join('')+
 L(X(swap?mean:mid),y-20,X(swap?mean:mid),y+20,red,3)+(swap===2?box(X(mid)-4.5,y-4.5,9,9,ink,0).replace('<rect ',`<rect transform="rotate(45 ${X(mid)} ${y})" `):dot(X(swap?mid:mean),y,5,ink))+
 (detail?[lo,q1,q3,hi].map((v,i)=>tx(X(v),y+(i===1||i===2?39:-20),v,col,14,'middle',640)).join(''):'')
}
function boxBase(y){return times(7,j=>tx(76+j*68.5,y+18,5*j,sub,14)+L(76+j*68.5,y,76+j*68.5,y+4,sub))+L(76,y,528,y,sub)+tx(305,y+43,'Phút chờ',sub,14)}
function boxWait(a,b,cover=false){
 const m=avg(boxData);
 return svg(224,box(68,16,465,119,b?'#714b9329':'#3e8d8626',6)+boxRow(76,'20 lượt',a?[4,18,22,26,31,m]:[12,18,22,26,28,m],a,gold)+boxBase(134)+tx(288,210,a?'Vạch = trung bình   ·   Chấm = trung vị':'Vạch = trung vị   ·   Chấm = trung bình',ink,15),'Hộp 18–26, trung vị 22, trung bình 21,3. Râu '+(a?'4–31':'12–28')+'.')
}
const hold=(summary,explanation)=>`<details class="think"><summary>${summary}</summary><p>${explanation}</p></details>`;
const dataB=JSON.parse(document.getElementById('noi').textContent);
function render(id,s={}){
 if(DV.all[id])return DV.render(id,s);
 if(CV.all[id])return CV.render(id,s);
 let a=s.a??0,b=s.b??0,inner='',title='',note='',src='Bài thử · Dữ liệu minh họa';
 const choose=(opts,desc)=>seg('a',opts,a,desc);
 switch(id){
 case 'tagOverlap':{
  let j=s.j??2;title='Hai nhãn chạm nhau ở đâu?';
  inner=range('j','Có cả hai nhãn',j,0,4)+svg(169,
   times(18,i=>tx(30+i*29,37,i+1,sub,14)+dot(30+i*29,68,9,i<14?gold:line)+dot(30+i*29,101,9,i>=14-j&&i<18-j?mint:line))+
   tx(275,146,'Nhãn thứ nhất 14   ·   Nhãn thứ hai 4',ink,17),'Hai tập có phần chung '+j+', hợp '+(18-j))+stat(['Lượt gắn nhãn',18],['Có ít nhất một nhãn',18-j,mint]);
  note='Hai dòng luôn có 18 lượt. Trừ đi '+j+' trường hợp bị tính hai lần. Số cột có dấu còn '+(18-j)+'.';break
 }
 case 'reference':{
  let y=a?100:8;title='Cùng tám cuốn trên kệ thấp';inner=choose(['Toàn phòng','Được mượn hôm đó'])+bars([['Tám cuốn',100,gold],['Nền',y]],100,'%')+stat(['Tỷ số so với nền',nf(100/y)+' lần']);
  note=a?'Nếu chỉ được mượn sách nằm ở kệ thấp thì đặc điểm này không giúp phân biệt tám cuốn vừa chọn.':'So với toàn phòng thấy chênh lệch. Hãy đổi nền để kiểm xem điều kiện được chọn đã giải thích được chênh lệch chưa.';break
 }
 case 'known':case 'overlap':case 'tags':{
  let music=id==='overlap'?a:0,fin=id==='overlap'?0:a;
  const rows=stock(music,fin),hits=rows.filter(x=>x.includes(1)).length,same=rows.filter(x=>x.every(v=>v===1)).length;
  title=id==='overlap'?'Giữ tổng, đổi phần giao':id==='known'?'Phiếu trống của H':'Đọc dọc hay đọc ngang?';
  inner=choose(id==='overlap'?['Âm thanh C–F','Âm thanh B–E']:['Chưa rõ H','H không có','H có âm thanh'])+
   bookGrid(music,fin)+stat(['Lượt có nhãn',hits+same],['Giao',same],['Hợp ghi nhận',hits,mint]);
  note=id==='overlap'?'Cả hai tình huống có 5 và 4 lượt. '+same+' cuốn vừa có tranh vừa có âm thanh. Còn '+hits+' mã được ghi có ít nhất một nhãn.':!a?'G được xác nhận không có cả hai. Chưa thể kết luận như vậy với H. Hãy đổi đúng một phiếu.':a===1?'H đã có câu trả lời. Số cuốn có nhãn không đổi, số cuốn đã kiểm tăng.':'H góp thêm một lượt có âm thanh. Có thêm một cuốn trong hợp, phần giao giữ nguyên.';break
 }
 case 'inverse':{
  let k=s.k??20;title='Giữ 5 trong 8, đổi nền';
  inner=range('k','Số cuốn có tranh trong nền 80 cuốn',k,5,77)+bars([['Tập đang xét',62.5,gold],['Nền',100*k/80]],100,'%')+stat(['Chênh lệch',nf(62.5-100*k/80)+' điểm %'],['Tỷ số',nf(50/k,3)+' lần',mint]);
  note='Tập đang xét nằm trong nền, nên nền có ít nhất 5 cuốn có tranh và ít nhất 3 cuốn không được ghi có tranh. '+(k===50?'Hai tỷ lệ bằng nhau.':k<50?'Tỷ lệ này cao hơn mức ở nền. Thử kéo đến 60.':'Tỷ lệ này thấp hơn mức ở nền. Thử kéo về 20.');break
 }
 case 'cross':{
  title='Chọn dòng, đổi câu hỏi';let rs=stock();
  inner=choose(['So hai nhãn','So hai cuốn C và D'])+(a?heat([rs[2],rs[3]],['C','D'],['Tranh','Âm thanh'],2,1):bookGrid(0,0));
  note=a?'C và D đều được ghi đủ hai thuộc tính. Sự giống nhau ở hai ô này không cho biết chúng có chung tác giả.':'Tranh và âm thanh cùng xuất hiện ở C, D, E. Đổi sang hai cuốn để xem hai chiều của cùng một bảng.';break
 }
 case 'tickets':{
  let k=[3,2,1,0][a],dist=[35,63,21,1],num=sum(dist.slice(k));title='120 bộ ba, hạ một mốc';
  inner=choose(['Đủ ba sao','≥ 2 sao','≥ 1 sao','Mọi bộ'])+
  svg(174,times(120,i=>dot(51+i%20*24,21+Math.floor(i/20)*26,7.8,i<num?gold:line)),num+' trên 120 bộ ba')+
  stat(['Số bộ đạt',num+' / 120'],['Xác suất',nf(100*num/120)+'%',gold]);
  note='Lần lượt có 35, 63, 21 và 1 bộ mang 0, 1, 2 và 3 sao. Mỗi chấm là một bộ, không phải một vé. Đây là ví dụ đếm tổ hợp.';break
 }
 case 'kappa':{
  const v=a?17:9,p=(v+1)/20,e=p*p+(1-p)**2;
  title='Cùng 18 lần khớp trong 20';inner=choose(['Hai phía cân bằng','Lệch về một phía'])+table([['A ＼ B','Có','Không'],['Có',v,1],['Không',1,18-v]],['1,1','2,2'])+
  stat(['Khớp thật','90%'],['Theo tỷ lệ biên',nf(e*100)+'%'],['κ',nf((.9-e)/(1-e),3),mint]);
  note='Khớp dự kiến = '+nf(p)+'² + '+nf(1-p)+'². κ đo phần vượt dự kiến chia cho phần còn có thể tăng. Không có chuẩn độc lập để nói bên nào đúng.';break
 }
 case 'mapping':{
  title='Năm mã cũ, mấy đích nhận diện được?';
  inner=choose(['Chỉ quan hệ chắc','Hai khả năng của M4'])+flow(['M1','M2','M3','M4','M5'],['S7','S8','S9'],[[0,0],[1,0],[2,2],...(a?[[3,1],[3,2]]:[])]);
  note=a?'Hai đường từ M4 là các khả năng thay thế. Không được đếm cả hai như hai đối tượng đã xác định.':'Ba mã có đích duy nhất, nhưng chỉ hai đích phân biệt. M5 vẫn chưa có đối chiếu.';break
 }

 case 'ticketsReading':{
  title='Vé bốn ô và lỗi đã đối chiếu';inner=choose(['Chỉ dự báo','Mở vé gốc'])+table([['Ô','1','2','3','4'],['Ước lượng','1%','1%','10%','1%'],['Đối chiếu',...(a?['Đúng','Sai','Đúng','Đúng']:['?','?','?','?'])]],a?['2,2']:['1,3']);
  note=a?'Lần này ô 2 sai, ô 3 đúng. Một lần không kiểm được mức khớp giữa tỷ lệ dự báo và tỷ lệ quan sát lâu dài.':'Ô 3 được gán khả năng nhầm cao hơn. Hãy đoán ô nào bắt buộc sai, rồi mở vé.';break
 }
 case 'calibration':{
  title='Dự báo cùng mức, nhìn lại sau 1.000 lần';let k=s.k??60;
  inner=range('k','Số lỗi của Y',k,0,100)+bars([['Dự báo',1,sky],['X',.8,gold],['Y',k/10,mint]],10,'%')+stat(['X thực tế','8 / 1.000'],['Y thực tế',k+' / 1.000'],['Y trừ dự báo',nf(k/10-1)+' điểm %']);
  note=k===10?'Tỷ lệ trùng dự báo ở tập này. Chưa đủ đánh giá mọi mức điểm và mọi quần thể.':'Tỷ lệ quan sát có thể dao động. Cần biết cách chọn lượt kiểm, quy mô và tính độc lập trước khi phân xử.';break
 }
 case 'axis':{
  title='Giữ chặng hay giữ đội?';
  inner=choose(['Chặng thứ hai','Đội Sông','Trung bình từng đội'])+bars(a===0?[['Sông',18,gold],['Núi',15],['Biển',19,sky]]:a===1?[['Chặng 1',12],['Chặng 2',18,gold],['Chặng 3',12]]:[['Sông',14,gold],['Núi',15],['Biển',13,sky]],20,' s');
  note=['Cùng chặng, ba đội. Chỉ có một giá trị của mỗi đội.','Cùng đội, ba chặng. Số 18 cũng có mặt nhưng hai số khác đã đổi.','Ba trung bình 14, 15, 13 không cho biết chặng nào chậm nhất.'][a];break
 }
 case 'tail':{
  let k=s.k??8;title='Mười lượt đầu đại diện cho ai?';inner=range('k','Mỗi lượt trong 90 lượt còn lại',k,1,15,1,' phút')+svg(119,times(100,i=>box(29+(i%25)*20,11+Math.floor(i/25)*21,15,15,i<10?gold:mint,3,i<10?1:.75)),'10 lượt đầu, 90 lượt sau')+
  stat(['Mười lượt đầu','3 phút',gold],['Cả ngày',nf((30+90*k)/100)+' phút']);
  note='Dòng đầu giữ nguyên tổng 30 phút. Thay phần chưa nhìn thấy, trung bình cả ngày đi theo nhóm lớn hơn.';break
 }
 case 'bin':{
  title='Một đỉnh biến mất khi gộp giờ';inner=choose(['Từng giờ','Gộp năm giờ'])+(a?bars([['Ngày I',4,gold],['Ngày II',4]],12):linesPlot([[2,2,12,2,2],[4,4,4,4,4]],['Ngày I','Ngày II'],['10 giờ','11 giờ','12 giờ','13 giờ','14 giờ'],12));
  note='Mỗi ngày đều có tổng 20 và trung bình 4. Chỉ đường theo giờ cho biết một giá trị giữa lên tới 12.';break
 }
 case 'flags':{
  title='Màu của mục nào?';src='Đếm ký hiệu trên hình · tr. 622';
  inner=choose(['Theo số dấu','Xem theo câu hỏi'])+(a?table([['Bằng chứng','Còn thiếu'],['7 dấu đạt','Số đơn vị trong từng mục'],['2 cảnh báo','Mức độ liên quan với câu hỏi'],['3 dấu đỏ','Nguyên nhân của từng dấu']]):svg(119,times(12,i=>dot(38+i*44,38,15,i<7?mint:i<9?gold:red)+tx(38+i*44,44,i<7?'✓':i<9?'!':'×','#221915',17,'middle',800))+tx(280,98,'12 hạng mục báo cáo',ink,16),'Bảy đạt, hai cảnh báo, ba dấu đỏ'));
  note='Đếm biểu tượng chỉ cho số hạng mục. Ba dấu đỏ trong mười hai mục không có nghĩa một phần tư lượt đọc sai.';break
 }
 case 'boxKey':{
  title='Một bộ số, hai quy ước';
  inner=choose(['Râu P10–P90','Râu nhỏ nhất–lớn nhất'])+seg('b',['Nền xanh','Nền tím'],b,'Đổi nền')+boxWait(a,b)+stat(['Trung vị',22],['Trung bình',nf(avg(boxData))],['Râu',a?'4 · 31':'12 · 28',gold]);
  note=a?'Vạch giờ là trung bình. Râu đã kéo ra hai cực trị nhưng hai mươi thời gian chờ không đổi.':'Theo thứ hạng làm tròn lên, râu ở hạng 2 và 18. Thử chỉ đổi nền, sau đó đổi cả quy ước.';break
 }
 case 'length':{
  let k=s.k??4;title='Mất chi tiết trong một khoảng';
  inner=range('k','Số vé đúng 10 phút',k,0,10)+bars(a?[['10–14 phút',10,gold],['15–19 phút',6]]:[['10 phút',k,gold],['14 phút',10-k,sky],['17 phút',6]],10)+choose(['Thấy từng giá trị','Chỉ có lớp']);
  note=a?'Kéo thanh trượt. Cột đầu vẫn là 10 vé, dù số vé đúng 10 phút đã thay đổi.':'Mười vé đầu chia giữa hai mốc 10 và 14 phút. Thử gộp thành một lớp.';break
 }
 case 'meanRuns':{
  title='Hai đội cùng trung bình 20';
  inner=choose(['Cùng 10 rồi 30','Cùng 20 rồi 20'])+table([['Đội','Chặng I','Chặng II','TB'],...['Sông','Núi'].map(n=>[n,a?20:10,a?20:30,20])])+bars([['Sông',20,gold],['Núi',20]],30);
  note='Hai giá trị trung bình từng đội trùng nhau ở cả hai kịch bản. Vị trí chênh lệch đã biến mất sau phép gộp.';break
 }
 case 'waitCase':{
  title='Hai hộp của bản tin phòng chờ';src='Hình tự đọc · Ca cuối chương';
  inner=choose(['Hình gốc','Hoán đổi màu nền'])+
   svg(279,box(69,12,470,99,a?'#37946e32':'#855ebc32')+box(69,119,470,99,a?'#855ebc32':'#37946e32')+
    boxRow(60,'Sáng',[5,9,12,21,32,16],2,gold)+boxRow(165,'Chiều',[6,10,14,19,26,15],2,mint)+boxBase(225),'Râu sáng 5–32, hộp 9–21, trung vị 12, trung bình 16. Râu chiều 6–26, hộp 10–19, trung vị 14, trung bình 15.')+
    stat(['◆ Trung vị','12 và 14'],['│ Trung bình','16 và 15'],['Lượt','40 và ?']);
  note='Đọc từ trên xuống. Râu là P10 và P90, hai mép hộp là P25 và P75. Thử viết lại câu kết luận khi hai màu đổi chỗ.';break
 }
 case 'contexts':{
  title='Hai mã và ba quan hệ';
  inner=choose(['Cả bảng','Chỉ x','Chỉ T1'])+flow(['x','y'],['T1','T2'],[[[0,0],[0,1],[1,0]],[[0,0],[0,1]],[[0,0],[1,0]]][a])+stat(['Mã',[2,1,2][a]],['Bản',[2,2,1][a]],['Quan hệ',[3,2,2][a],gold]);
  note='Đếm các đầu có đường nối. Cùng hai quan hệ có thể tương ứng một mã hoặc hai mã.';break
 }
 case 'catalog':{
  title='Một phòng với hai cách ghi';
  inner=choose(['Sổ trước','Sổ sau'])+flow(['Phòng A'],['Dùng chung','Câu lạc bộ'],a?[[0,0],[0,1]]:[[0,0]]);
  note=a?'Có hai công dụng được ghi trong một phòng. Chưa có ngày bắt đầu sử dụng.':'Mới biết một công dụng. Việc chưa ghi không loại trừ công dụng thứ hai.';break
 }
 case 'collapse':{
  title='Đổi nhãn đại diện của A';
  inner=choose(['Đầy đủ','A lấy Địa lý','A lấy Lịch sử'])+flow(['A','B','C'],['Địa lý','Lịch sử','Âm nhạc','Hội họa'],a?[[0,a-1],[1,0],[2,2]]:[[0,0],[0,1],[1,0],[2,2],[2,3]])+stat(['Dòng Địa lý',['2/5','2/3','1/3'][a]],['Sách có nhãn gốc','2/3']);
  note='Mã sách vẫn là A, B và C. Mất một đường trên hình rút gọn chưa có nghĩa mất sách.';break
 }
 case 'coverage':{
  let k=s.k??10;title='Bình quân trên tập nào?';
  inner=range('k','Số mã có nhận xét',k,1,17)+svg(96,times(17,j=>dot(42+j*29,32,10,j<k?mint:line))+tx(280,79,'43 nhận xét trên 17 mã',ink,17),k+' mã có nhận xét')+stat(['Trên mọi mã',nf(43/17)],['Trong mã có ghi',nf(43/k),mint],['Bao phủ',nf(100*k/17)+'%']);
  note='Bỏ mã chưa có nhận xét khỏi mẫu số làm mức bình quân không giảm. Trở về 17 để xem khi nào hai phép chia khớp.';break
 }
 case 'ids':{
  title='Đếm dòng hoặc đếm mã';
  inner=choose(['Ghép theo dòng','Dò theo mã'])+flow(['A','B','C','D'],['A','C','C','E'],a?[[0,0],[2,1],[2,2]]:[[0,0],[1,1],[2,2],[3,3]]);
  note=a?'Chỉ A và C là hai mã chung. C có hai dòng nên cần cột ngữ cảnh trước khi quyết định cách ghép.':'Các đường ngang rất gọn. Nhìn dòng thứ hai và dòng cuối để bắt hai cặp sai tên.';break
 }
 case 'three':{
  title='12 nằm trong bao nhiêu?';src='Đọc lại tr. 911 · Giữ ba khung riêng';
  let den=[116,19,20][a];
  inner=choose(['Theo mức','Theo chức năng','Thử chia cho 20'])+svg(148,times(den,j=>box(40+j%24*20,16+Math.floor(j/24)*23,15,16,j<12?(a?gold:mint):line,3))+tx(280,142,'12 / '+den+'   =   '+nf(1200/den,3)+'%',ink,18),'12 trên '+den);
  note=['Khung theo mức có 1 + 7 + 12 + 96 lượt. Nhãn gắn với 12 là MODERATE.','Khung chức năng có 12 + 7 lượt. Nhãn gắn với 12 là MISSENSE.','Phép chia số học cho 60%. Nhưng 20 đếm biến thể. Chưa có bằng chứng 12 nhận xét thuộc 12 biến thể khác nhau.'][a];break
 }
 case 'matrix':{
  title='Giữ vắng mặt khác với thiếu số';
  inner=choose(['Chưa rõ','Giả sử không','Giả sử có'])+heat([[1,1,0],[1,[null,0,1][a],0],[0,1,0]],['A','B','C'],['Lan','Hà','An'],2,1)+stat(['Ô Có',a===2?5:4],['Người từng mượn',2],['Đầu sách',3]);
  note='Thử hai cách điền. Đếm riêng ô, người và sách. Dấu ? chưa phải câu trả lời Không.';break
 }
 case 'revision':{
  title='Bổ sung quan hệ hay chỉ thêm dòng?';
  inner=choose(['Cũ','Bổ sung','Lặp dòng cũ'])+flow(['A','B','C'],['Tranh','Nhạc','Văn'],a===1?[[0,0],[0,1],[1,2],[2,1]]:[[0,0],[2,1]])+stat(['Dòng thô',[2,4,4][a]],['Cặp khác nhau',a===1?4:2],['Mã có nhãn',a===1?'3/3':'2/3']);
  note=a===2?'Các đường bị sao chép trùng lên chính chúng. Thêm dòng thô mà không thêm quan hệ.':'Hãy tìm mã lần đầu được mô tả, rồi tìm mã đã có nhãn từ trước.';break
 }
 case 'twoRings':{
  let k=s.k??55,tot=s.t??5000;title='Mọi thẻ M đều nằm trong một ngăn';
  inner=range('k','Thẻ M trong ngăn 100',k,1,100)+range('t','Tổng thẻ cả kho',tot,100,10000,100)+svg(234,
  donut(142,100,88,k/tot,nf(100*k/tot,2)+'%',nf(tot)+' thẻ',gold)+donut(415,100,88,k/100,k+'%','100 thẻ',gold),'Có '+k+' thẻ M. Kho có '+tot+' thẻ, ngăn có 100 thẻ.');
  note='Tử chung là '+k+'. Chỉ tăng tổng thẻ ngoài ngăn sẽ làm lát bên trái nhỏ lại. Không suy số thẻ thật từ ví dụ này.';break
 }
 case 'editions':{
  title='Đổi trang, giữ tên lát';src='Số đã in · tr. 914 và 915';
  inner=choose(['Tr. 914','Tr. 915','Đặt cạnh nhau'])+(a===2?table([['Nhãn rút gọn','914','915'],['M trong tất cả','1%','1%'],['M trong mã hóa','55%','56%'],['Đồng nghĩa trong mã hóa','43%','42%'],['Upstream trong tất cả','18%','23%']],['2,1','2,2','3,1','3,2','4,1','4,2']):svg(230,donut(142,101,86,.01,'1%','Tất cả',gold)+donut(415,101,86,(55+a)/100,(55+a)+'%','Mã hóa',gold),'Hai tỷ lệ của missense_variant. 1% và '+(55+a)+'%.'));
  note='M là missense_variant. Hai vòng chỉ dựng lại tỷ trọng in cho M theo từng trang, không mô phỏng kích thước mẫu. Kiểm thêm nhãn thứ hai.';break
 }
 case 'rounding':{
  let k=s.k??56;title='Giải ngược một nhãn làm tròn';
  inner=range('k','Số thẻ trong 5.000',k,0,100)+svg(111,L(40,63,520,63,sub,2)+L(160,63,400,63,mint,8)+dot(40+k*4.8,63,8,gold)+tx(160,38,'25 · lấy',ink,15)+tx(400,38,'75 · loại',ink,15)+tx(280,99,'Vùng làm tròn thành 1%',sub,15),'Khoảng từ 25 tới 74 thẻ')+stat(['Phần trăm',nf(k/50)+'%'],['Hiển thị',Math.floor((k+25)/50)+'%',mint]);
  note='Nửa đơn vị làm tròn lên. Đặt 24 rồi 25, tiếp đó 74 rồi 75. Cùng một nhãn có thể đại diện cho nhiều số nguyên.';break
 }

 case 'heat':{
  title='Cùng ba thời điểm, hai cách tô';let k=s.k??100;
  inner=choose(['Chung 0–300','Riêng từng hàng'])+range('k','Nhân hàng B với',k,1,100)+heat([[1,2,3],[k,2*k,3*k],[8,8,8]],['A','B','C'],['Sáng','Trưa','Chiều'],a,300)+stat(['Ô giữa A',2],['Ô giữa B',2*k],['Tỷ số B/A',k,mint]);
  note=a?'Màu theo khoảng riêng của hàng. C giữ nguyên 8 nên khoảng có độ rộng 0. Các ô được ghi Hằng.':'Màu chung từ 0 đến 300, số nhỏ tối và số lớn sáng. Đổi sang thước riêng mà vẫn giữ nguyên ba hàng số.';break
 }
 case 'twoScales':{
  title='Một nửa thước, hai số';let k=s.k??50;
  let u=20*k/100,v=a?u:k,points=[u/20,v/100];
  inner=choose(['Giữ tỷ lệ thước','Giữ số gốc'])+range('k','Vị trí trên thước A',k,0,100,1,'%')+
    svg(184,points.map((q,i)=>tx(42,48+84*i,'AB'[i],ink,19)+times(100,j=>box(75+j*3.56,32+i*84,4.5,20,paint(j/99),0))+dot(76+353*q,42+84*i,7,ink)+tx(75,73+i*84,0,sub,14)+tx(430,73+i*84,i?100:20,sub,14)+tx(493,48+i*84,nf(i?v:u),ink,18)).join(''),'Thước A từ 0 tới 20 ghi '+nf(u)+'. Thước B từ 0 tới 100 ghi '+nf(v)+'.');
  note='Vị trí của B là '+nf(v)+'% thước thứ hai. Đây là hai thước tuyến tính tự dựng. Không lấy số từ màu trên ảnh đã in.';break
 }
 case 'sortRows':{
  title='Đảo hàng, có thêm bằng chứng không?';let m={K:[8,2],L:[3,7],M:[7,3],N:[2,8]},keys=['KLMN','KMNL','NLMK'][a].split(''),data=keys.map(x=>m[x]);
  inner=choose(['Xen kẽ','Gom tương tự','Đảo thứ tự'])+heat(data,keys,['Sáng','Chiều'],0,8)+stat(['Tổng sáng',sum(data.map(v=>v[0]))],['Tổng chiều',sum(data.map(v=>v[1]))],['Hàng thứ hai',keys[1],mint]);
  note='Mỗi bàn giữ đủ hai con số. Điều đổi là thứ tự và những bàn được đặt kề nhau trên hình.';break
 }
 case 'standard':{
  let r=[1,2,s.k??3],mean=avg(r),sd=Math.sqrt(sum(r.map(z=>(z-mean)**2))/2);
  title='Điểm 0 ở đâu?';
  inner=choose(['Nhỏ nhất–lớn nhất','Điểm z mẫu'])+range('k','Số cuối',r[2],3,12)+table([['Ban đầu','Vị trí 1','Vị trí 2','Vị trí 3'],['Số',...r],[a?'Điểm z':'Từ 0 tới 1',...r.map(v=>nf(a?(v-mean)/sd:(v-1)/(r[2]-1),3))]],['2,2'])+stat(['Trung bình',nf(mean,3)],['Độ lệch chuẩn mẫu',nf(sd,3)]);
  note=a?'Điểm âm ở dưới trung bình. Cách này dùng độ lệch chuẩn mẫu với mẫu số n − 1.':'Đầu nhỏ nhất được đặt tại 0 và đầu lớn nhất ở 1. So vị trí của số 2 khi kéo số cuối ra xa.';break
 }
 case 'profile':{
  let rr=a?[4,4,4,4]:[10,2,2,2];title='Cùng đường, khác từng hàng';
  inner=choose(['Một bàn tăng','Cả bốn tăng'])+linesPlot([[2,avg(rr),2]],['Trung bình'],['Trước','Giữa','Sau'],10)+heat(rr.map(v=>[2,v,2]),['K','L','M','N'],['Trước','Giữa','Sau'],0,10)+stat(['Trung bình giữa',avg(rr)],['Trung vị giữa',a?4:2],['Có đỉnh',a?'4/4':'1/4',gold]);
  note='Giữ mắt ở đường trên rồi bấm đổi. Trung bình không phân biệt một bàn tăng mạnh với bốn bàn cùng tăng nhẹ.';break
 }
 case 'peaks':{
  let m=s.k??7;title='Hai câu hỏi về vị trí giữa';
  inner=range('k','Điểm giữa của B',m,1,12)+linesPlot([[2,6,2],[10,m,10]],['A · đường hẹp','B · hai bên 10'],['Trái','Tâm','Phải'],12)+stat(['Cao hơn tại tâm',m===6?'Ngang nhau':m>6?'B':'A'],['Ai có đỉnh riêng tại tâm?',m>10?'A và B':'Chỉ A']);
  note='Trong mô phỏng, đỉnh riêng phải cao hơn cả hai điểm kề. Thử 6 rồi 10 để gặp hai kiểu bằng nhau khác nhau.';break
 }
 case 'uncertainty':{
  let n=[9,36,9][a],v=6/Math.sqrt(n);title='Nhiều dòng hơn hay nhiều quan sát hơn?';
  inner=choose(['9 độc lập','36 độc lập','9 chép bốn lần'])+linesPlot([[4,7,6]],['Trung bình ± 1 SE'],['A','B','C'],10,v)+stat(['Số dòng',a?36:9],['Đơn vị độc lập',n],['SE với s = 6',v+' phút',mint]);
  note='Dải mô phỏng ±1 SE. '+(a===2?'Vẫn chỉ có 9 nguồn độc lập. Quay về chín quan sát gốc, không lấy 36 dòng làm n.':'Chuyển giữa 9 và 36 quan sát độc lập. Đường ở giữa giữ nguyên, chỉ dải thay đổi.');break
 }
 case 'missing':{
  title='Ai còn ở đó tại điểm giữa?';
  let data=[[2,2,2],[8,a===2?0:null,8],[8,a===2?0:null,8]],curve=[[6,2,6],[2,2,2],[6,2/3,6]][a];
  inner=choose(['Ô có số','Đủ ba điểm','Giả sử thiếu = 0'])+heat(a===1?data.slice(0,1):data,a===1?['K']:['K','L','M'],['Trước','Giữa','Sau'],0,8)+linesPlot([curve],['Trung bình'],['Trước','Giữa','Sau'],8)+stat(['Số hàng góp theo cột',['3 · 1 · 3','1 · 1 · 1','3 · 3 · 3'][a]],['Trung bình giữa',nf(curve[1],3)]);
  note=['Chỉ K góp vào cột giữa. Dấu ? giữ lại điều chưa biết.','Ba mốc chỉ mô tả K, không còn thay đổi thành phần.','Hai số 0 là giả sử mới, không phải hai lượt đo.'][a];break
 }
 case 'provenance':{
  title='Hai trang và một sổ';inner=choose(['Chép lại','Đo độc lập'])+flow(a?['Sổ X','Sổ Y']:['Sổ X'],['Trang khoa','Trang trường'],[[0,0],[a,1]])+stat(['Nơi hiển thị',2],['Nguồn gốc giả định',1+a,mint]);
  note=a?'Y được giả định là một đợt đo riêng. Nội dung hai báo cáo còn cần kiểm tính so sánh.':'Chứng cứ vẫn đến từ X dù đường dẫn khác nhau.';break
 }
 case 'verdict':{
  title='Chọn vật để kiểm một nhận định';
  inner=choose(['Đa số hàng có đỉnh','Cao hơn ở giữa','Độc lập'])+[heat([[2,10,2],[2,2,2],[2,2,2],[2,2,2]],['K','L','M','N'],['Trước','Giữa','Sau'],0,10),linesPlot([[2,6,2],[10,7,10]],['A','B'],['Trái','Tâm','Phải'],12),flow(['Sổ X'],['Trang 1','Trang 2'],[[0,0],[0,1]])][a];
  note=['Chỉ một hàng có đỉnh. Nhận định về đa số không đứng vững.','B cao hơn A tại tâm, nhưng chính B lại thấp hơn hai bên.','Nếu hai trang lấy cùng một sổ X, số lần đo độc lập không tăng.'][a];break
 }
 default:{
  let m=dataB.models[id]; if(!m)throw Error('Chưa có hình '+id);
  title=safe(m.title);src=m.source||'Quan sát · BioAtlas';
  let key=Math.min(a,m.states.length-1),view=m.states[key];inner=choose(m.states.map(y=>safe(y.name)))+modelView(view);note=safe(view.note||m.note||''); if(view.show)inner+=`<details class='think'><summary>Thử xong, đối chiếu</summary><p>${safe(view.show)}</p></details>`;
 }}
 return `<div class="fig"><span class="micro">${src}</span><h2>${title}</h2>${inner}<p class="caption">${note}</p></div>`
}
function chams(i){
 const ds=[[6,4,3],[1.5,4,1.5],[.636834,1.60775,.496509]][i],cap=[6,4,2][i];
 const px=x=>70+(x/cap)*385,qty=[6,4,3];
 const msg=['Số thẻ trong nhóm đã chọn','Số gặp / Số trông đợi','−log₁₀(p hiệu chỉnh BH)'][i];
 const alt=msg+' · '+ds.map((v,j)=>'ABC'[j]+' · '+qty[j]+' thẻ · '+nf(v,2)).join(' · ');
 let bar=times((i===2?4:cap)+1,j=>{const step=i===2?j/2:j;return L(px(step),42,px(step),224,line)+tx(px(step),246,nf(step),sub,15)});
 bar+=ds.map((v,j)=>{
  const y=72+58*j,c=j===1?mint:gold;
  return tx(30,y+6,'ABC'[j],ink,18,'middle',700)+L(px(0),y,px(v),y,c,2.5)+dot(px(v),y,8.4*Math.sqrt(qty[j]),c)+tx(px(v)+31,y+5,nf(v,2),ink,17,'start',600)
 }).join('');
 return svg(288,tx(277,22,'Diện tích theo số thẻ gặp · 6, 4, 3',sub,16)+bar+tx(272,277,msg,ink,17,'middle',650),alt)
}
function bands(data,cap,unit){
 const lo=Math.min(0,...data.map(x=>x[1])),hi=Math.max(cap||0,...data.map(x=>x[1]),1);
 const px=v=>158+(v-lo)*300/(hi-lo);
 return svg(35+data.length*42,
 L(px(0),8,px(0),data.length*42+4,sub,1)+data.map(([label,n],i)=>{
 let c=n<0?red:i%2?mint:gold,y=9+i*42;
 return tx(145,y+16,label,ink,16,'end')+box(Math.min(px(n),px(0)),y,Math.max(.8,Math.abs(px(n)-px(0))),20,c,3,.82)+tx(px(Math.max(0,n))+10,y+16,nf(n,3),c,16,'start',650)
 }).join('')+tx(280,42*data.length+24,unit||'',sub,15),data.map(([name,n])=>name+' '+nf(n,4)).join(' · '));
}
function modelView(v){
 if(v.bands)return bands(v.bands,v.cap,v.unit);
 if(v.lines)return trace(v);

 if(v.bubble!=null)return chams(v.bubble);
 if(v.table)return table(v.table.map(r=>r.map(safe)),v.lit||[]);
 if(v.links)return flow(v.from,v.to,v.links);
 if(v.bars)return bars(v.bars.map(([n,z],i)=>[n,z,i%2?mint:gold]),v.cap,v.unit||'');
 if(v.code)return `<pre><code>${safe(v.code)}</code></pre>`;
 if(v.heat)return heat(v.heat,v.names,v.cols,v.mode||0,v.cap);
 if(v.text)return `<div class="bc-quote">${safe(v.text)}</div>`
 return '';
}
function cover(n){
 if(DV.covers[n] && dataB.phase==="D")return DV.covers[n]();
 if(CV.covers[n] && dataB.phase==="C")return CV.covers[n]();
 if(n===54)return bookGrid(0,0)
 if(n===72)return boxWait(0,0,true)
 if(n===112)return svg(240,donut(139,110,94,.01,'1%','Toàn bộ',gold)+donut(415,110,94,.56,'56%','Mã hóa',gold),'Hai tỷ lệ ghi cho cùng nhãn trên trang 915');
 if(n===121)return heat([[1,2,3],[100,200,300]],['A','B'],['Sáng','Trưa','Chiều'],1);
 if(dataB.overview)return modelView(dataB.overview);
 return svg(164,times(5,i=>L(20+i*4,50+i*20,530-i*8,50+i*20,line,1)+dot(80+60*i,50+i*20,5,i%2?gold:mint))+tx(280,27,'Ghi lại điều bạn nhìn thấy',ink,16),'Minh họa đọc các hàng của bảng')
}

// Đợt C. Các hình tính trực tiếp từ dữ kiện. Số nhỏ trong ô mô tả số đếm, không phải tần số tương đối.
const CV=(()=>{
 const all={},covers={};
 const M=(n,u,k,t,q,fn,src='Minh họa · BioAtlas')=>{let id='c'+n+'-'+k; if(all[id])throw Error(id);all[id]={n,u,t,q,fn,src}};
 const arr=(n,fn=i=>i)=>Array.from({length:n},(_,i)=>fn(i)),seq=(n,off=1)=>arr(n,i=>i+off),uniq=x=>[...new Set(x)];
 const st=(a,b,c)=>stat([a[0],a[1],a[2]||gold],[b[0],b[1],b[2]||mint],...c?[c]:[]);
 function render(id,s){
  const {t,q,fn,src}=all[id],a=s.a??0,b=s.b??0;
  const pick=(v,label='Chọn cách đọc')=>seg('a',v,a,label),other=(v,label='Chọn phép so')=>seg('b',v,b,label);
  const [control,body,result,note,more]=fn({s,a,b,pick,other});
  return `<div class="fig cfig"><span class="micro">${src}</span><h2>${t}</h2><p class="ctry">${q}</p>${control}<div class="cview">${body}</div>${result}<p class="caption" aria-live="polite">${note}</p>${more?hold('Thử giải thích thêm',more):''}</div>`
 }
 const bar=(x,y,w,h,m,c=gold,al=1)=>box(x,y-h*m,w,h*m,c,2,al);
 const small=(x,y,t,c=sub,a='middle')=>tx(x,y,t,c,14,a,550);
 function col(y,label,ds,cap=0,c=gold,opt={}){
  const mx=cap||Math.max(...ds.filter(z=>z!==null),1),w=464/ds.length,h=opt.h||72,left=75;
  return L(left,y,left+464,y,sub)+L(left,y-h,left+464,y-h,line,1,'3 5')+tx(10,y-h/2+5,label,typeof c==='string'?c:ink,15,'start',700)+small(62,y+5,'0',sub,'end')+small(62,y-h+4,nf(mx),sub,'end')+
   times(ds.length,i=>{
    const x=left+i*w,v=ds[i],k=opt.lab?.[i]??i+1,clr=v==null?sub:opt.lit&&opt.lit(i)?sky:typeof c==='string'?c:c[i]||gold;
    if(v==null)return box(x+3,y-h,w-6,h,sub,3,.13)+tx(x+w/2,y-h/2+5,'?',sub,20)+(opt.hide?'':small(x+w/2,y+22,k));
    const dh=h*v/mx;
    return (opt.strip?box(x+1,y-h,w-2,h,line,1,.2):'')+box(x+w*.11,y-dh,w*.78,dh,clr,2,.88)+
      tx(x+w/2,y-dh-7,nf(v,2),ink,15,'middle',600)+(opt.hide?'':small(x+w/2,y+22,k,clr))
   })
 }
 const pan=(o,label)=>svg(o.length*122+27,o.map(([a,b,c,d,e],i)=>col(107+i*122,a,b,c,d,e)).join(''),label||o.map(([k,d])=>k+' · '+d.map(v=>v==null?'chưa biết':v).join(', ')).join('. '));
 // row() hiển thị một ô cho mỗi đơn vị, giá trị 0 khác hẳn vùng vắng dữ kiện.
 function row(y,label,vals,c=gold,warn=null,opt={}){
  let w=(opt.w||448)/vals.length,x=opt.x||90;
  return tx(x-11,y+6,label,sub,15,'end',550)+times(vals.length,i=>{
   let v=vals[i],l=x+i*w,m=typeof c==='function'?c(v,i):c,on=v!==''&&v!=null;
   return box(l+2,y-16,w-4,32,on?m:sub,4,on?.19:.05)+
    (warn&&warn(v,i)?L(l+3,y+16,l+w-3,y+16,m,2.8):'')+tx(l+w/2,y+6,v==null?'?':v,on?m:sub,15,'middle',650)
  })
 }
 const rr=(o,cap)=>svg(o.length*45+20,o.map((p,i)=>row(i*45+30,...p)).join(''),cap||o.map(([k,v])=>k+' '+v.join(', ')).join('. '));
 function ring(x,y,r,count,total,label,c){
  let len=Math.PI*2*r;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${line}" stroke-width="11"/><circle transform="rotate(-90 ${x} ${y})" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="butt" stroke-dasharray="${len*count/total} ${len}"/>`+tx(x,y+5,count+'/'+total,ink,19,'middle',650)+tx(x,y+r+31,label,c,16,'middle',550)
 }
 const rings=([i,n,x],[j,m,y])=>svg(168,ring(139,72,51,i,n,x,gold)+ring(418,72,51,j,m,y,mint),x+' '+i+'/'+n+'. '+y+' '+j+'/'+m);
 const cmp=(pairs,maxi,unit='')=>bars(pairs.map(([a,b],j)=>[a,b,[gold,mint,sky,red][j%4]]),maxi,unit);
 function edge(p,q,c=gold,thick=2,gap=18,gap2=gap){
  let [a,b]=p,[x,y]=q,v=x-a,w=y-b,u=Math.hypot(v,w);if(u===0)return '';
  v/=u;w/=u;x-=v*gap2;y-=w*gap2;
  return L(a+v*gap,b+w*gap,x,y,c,thick)+path('M'+(x-8*v+4*w)+' '+(y-8*w-4*v)+' L'+x+' '+y+' L'+(x-8*v-4*w)+' '+(y-8*w+4*v),c,thick)
 }
 function net(pos,edges,lit=[],clr=mint,chosen=null,caption='',height=225){
  let nodes=Object.keys(pos),ls=edges.map(([a,b,col],i)=>edge(pos[a],pos[b],col||(lit.includes(i)?clr:sub),lit.includes(i)?3.2:1.4,20)).join('');
  return svg(height,ls+nodes.map(k=>{
   const [x,y]=pos[k],on=chosen?.includes(k)??edges.some(([a,b],i)=>lit.includes(i)&&(a===k||b===k)),c=on?clr:ink;
   return dot(x,y,17,on?c:line)+dot(x,y,15,deep)+tx(x,y+5,k,c,15,'middle',700)
  }).join(''),caption||edges.map(([a,b])=>a+' → '+b).join(', '));
 }
 const qty=[0,0,6,0,0,0,1,2,3,0,0,0],caA=[0,2,4,2,0,1,2,1],caB=caA.map(v=>2*v);
 const ch=(ar,d)=>arr(Math.ceil(ar.length/d),i=>ar.slice(i*d,(i+1)*d));
 const raw=(n,p)=>'Đọc số · Handbook '+n+' · tr. '+p;
 const off=(x,l,h)=>Math.max(l,Math.min(h,x)),pct=(x,d=1)=>nf(100*x,d)+'%';
 covers[42]=()=>pan([['Ô',qty,6,gold,{hide:true}],['Tổng',[6,0,6,0],6,mint,{lab:['1–3','4–6','7–9','10–12']}]]);
 covers[43]=()=>pan([['A',caA,4,gold],['B',caB,8,mint]]);

 M(42,1,'gop','Gấp thước từ mười hai ô xuống bốn cột','Giữ tổng lượt. Thay số ô trong một cột rồi tìm lúc mất dấu đỉnh ở ô thứ ba.',({s})=>{
  let j=s.j??3,g=ch(qty,j),v=g.map(sum),lab=g.map((a,i)=>a.length===1?j*i+1:(j*i+1)+'–'+(i*j+a.length));
  return [range('j','Số ô trong một cột',j,1,6),pan([['Ô',qty,6,gold,{hide:false}],['Gộp',v,Math.max(6,...v),mint,{lab}]]),st(['Số cột',v.length],['Tổng lượt',sum(v)],['Cột cao nhất',Math.max(...v)]),
   j===3?'Hai cột đều bằng 6. Ở ô 3 có cả sáu lượt, trong ba ô 7–9 số lượt lại lần lượt là 1, 2 và 3.':j===1?'Mỗi cột là một ô. Chỉ ô 3 đạt 6.':'Cột chứa ô 3 gom '+g[Math.floor(2/j)].length+' ô. Vị trí một lượt trong cột đã gộp không còn hiện riêng.',
   'Hãy đổi sang 5. Hai ô ở cuối tạo nhóm ngắn. So số lượt mỗi ô giữa các nhóm còn cần biết số ô đã góp vào cột.']
 })
 M(42,2,'dinh','Khoảng trống bên trong cột','Thay một dãy bằng dãy khác. Tìm cách khiến đồ thị gộp giữ nguyên trong khi đỉnh biến mất.',({s,a,pick})=>{
  let x=s.x??2,v=[x,x,6-2*x],agg=[sum,avg,t=>Math.max(...t)][a];
  return [range('x','Mỗi ô đầu nhận',x,0,3)+pick(['Tổng','Trung bình','Cực đại']),pan([['Đầu',[0,0,6],6,gold],['Sau',v,6,mint]]),
    st(['Ban đầu',nf(agg([0,0,6]))],['Sau đổi',nf(agg(v))]),x===0?'Bạn đang so hai dãy giống hệt nhau. Tăng số lượt được dời đi.':a===2?'Cực đại giữ được dấu hiệu của một nơi đông, nhưng địa chỉ của nơi ấy vẫn cần các ô gốc.':'Hai số tóm tắt bằng nhau. Phóng to ảnh chỉ có số tóm tắt sẽ không phục hồi dãy ban đầu.']
 })
 M(42,3,'buoc','Đo số bước, đếm số vị trí','Một ngón tay đi từ vạch đầu tới vạch cuối. Đầu ngón tay chạm bao nhiêu vạch?',({a,pick,s})=>{
  let w=s.w??4,y=67,x=i=>65+i*54;
  return [pick(['Mô hình nhỏ','Hai đầu trên ảnh'])+(a?'':range('w','Bước đi',w,0,8)),
   !a?svg(132,L(65,y,497,y,line,2)+times(9,i=>L(x(i),y-11,x(i),y+11,i<=w?mint:line,2)+dot(x(i),y,5,i<=w?mint:line)+tx(x(i),101,i+1,i<=w?mint:sub))+times(w,i=>edge([x(i),38],[x(i+1),38],gold,2,4)),'Đi '+w+' bước, chạm '+(w+1)+' vị trí'):table([['Mốc đầu','Mốc cuối','Nhãn độ dài'],['133.252.000','133.280.861','28.862']]),
   st(['Số bước',a?'28.861':w],['Tính hai đầu',a?'28.862':w+1]),
   a?'Hiệu hai số là 28.861. Cộng một khớp nhãn 28.862 trên ảnh. Một thanh 10 kb ngắn hơn khoảng đang hiển thị.':'Ngay cả khi chưa đi bước nào, bạn đã chạm vạch xuất phát.']
 },raw(42,394))
 M(42,4,'thang','Hai lớp có còn thẳng cột?','Giữ hai dấu ở lớp trên. Dịch riêng lớp dưới rồi kiểm nhãn vị trí ngay trên nó.',({a,pick})=>{
  let x=[0,2,-2][a],labs=seq(8),p=cols=>cols.map(i=>[3,7].includes(i)?'◆':'');
  let col2=labs.map(k=>k+x);
  return [pick(['Đồng bộ','Lệch hai ô','Lệch ngược']),rr([['Vị trí',labs,sub],['Lớp I',p(labs),gold],['Vị trí',col2.map(v=>v>0?v:'·'),sub],['Lớp II',p(col2),mint]],'Hai lớp đánh dấu 3 và 7. Điểm đầu lớp II dịch '+x+' ô.'),st(['Đầu lớp I',1],['Đầu lớp II',x<0?'Ngoài dãy':1+x]),a?'Trên cùng một cột hình học, hai lớp đang ghi hai địa chỉ khác nhau. Dải ngoài dãy có dấu chấm. Hãy đưa thước về đồng bộ trước khi so.':'Hai dấu thẳng theo thước. Muốn nói chúng cùng nguồn hay cùng nguyên nhân thì vẫn cần chứng cứ khác.']
 })
 M(42,5,'mau','Cùng từ “số lượng” đã đủ chưa?','Thử ghép ba con số của ảnh vào cùng một phép cộng.',({a,pick})=>{
  return [pick(['Chỉ nhìn số','Đặt lại theo hàng']),rr([['Hàng',['I','II','III'],sub],['Nhãn',['7','95','100'],gold]],'Ba nhãn số 7, 95, 100'),'',a?'Mỗi nhãn ở một lớp có phạm vi so sánh riêng. Chưa biết thành viên giao nhau bao nhiêu và mỗi con số đếm gì. Muốn cộng phải kiểm cả đơn vị lẫn quy tắc bỏ trùng.':'Phép cộng số học cho 202. Dừng ở đó. Nêu tên đại lượng mà bạn định gắn cho 202 rồi đối chiếu lại vị trí của từng nhãn.']
 },raw(42,394))
 M(42,7,'hieu','Một nét ngang cần một chú giải','Cùng một hình chữ nhật, đặt ba quy ước khác nhau. Điều nào còn có thể phát biểu chỉ từ hình?',({a,pick})=>{
  return [pick(['Chưa chú giải','Dải vị trí','Thanh số lượng']),svg(146,box(112,52,336,26,mint,2)+L(56,92,504,92,sub)+times(9,i=>L(56+i*56,92,56+i*56,100,sub)+small(56+i*56,120,a===1?i:a===2?(i-1)*5:'·'))+tx(280,31,['Một thanh dài','Khoảng từ vạch 1 đến 7','Chiều dài so với mốc 0'][a],ink,16),'Thanh từ 112 tới 448 đơn vị trên khung'),'',[
   'Mới biết hình dạng và vị trí tương đối. Thiếu thước, thiếu nghĩa của hai đầu.',
   'Khoảng từ vạch 1 đến 7 phủ sáu ô. Không được suy từ nét đặc rằng từng ô đều có một lượt đo.',
   'Thước mới đặt số 0 ở đầu trái của thanh. Đầu phải là 30. Hình học không đổi, đại lượng đang đọc đã đổi.'][a]]
 })
 M(42,8,'do-cao','Hai cột cùng cao có cùng số?','Đặt lại một thước chung cho hai ô 3 và 9.',({a,pick})=>{
  return [pick(['Thước riêng','Cùng trần 6']),pan([['Ô 3',[6],6,gold,{hide:true}],['Ô 9',[3],a?6:3,mint,{hide:true}]]),
   st(['Ô 3 chiếm','100%'],['Ô 9 chiếm',a?'50%':'100%']),a?'Chung gốc 0, chung trần 6. Ô thứ 9 cao bằng một nửa ô thứ 3.':'Hai cột đều chạm đỉnh khung, nhưng khung trên dừng ở 6, khung dưới ở 3.']
 })
 M(42,9,'trung-binh','Mỗi nhóm một phiếu, hay mỗi ô một phiếu?','Gộp năm ô. So trung bình các nhóm với trung bình trên toàn hành lang.',({s})=>{
  let k=s.j??5,g=ch(qty,k),v=g.map(avg),w=g.map(z=>z.length);
  return [range('j','Số ô tối đa',k,2,6),rr([['Số ô',w,mint],['Lượt',g.map(sum),gold],['TB',v.map(z=>nf(z)),sky]]),st(['Coi nhóm ngang nhau',nf(avg(v),3)],['Tính theo số ô',nf(avg(qty),3)]),
   w.every(v=>v===k)?'Tất cả nhóm có cùng cỡ. Lúc này hai trung bình bằng nhau.':'Nhóm cuối chỉ có '+w.at(-1)+' ô. Để mỗi ô có đúng một phiếu, nhân trung bình từng nhóm với số ô rồi cộng và chia cho 12.']
 })
 M(42,11,'truy','Đổi nơi xem, giữ dấu vết','Chọn phần thông tin được gửi kèm một bức ảnh. Một bạn khác biết kiểm lại điều gì?',({a,pick})=>{
  let r=[['Thông tin','Còn trên ảnh?'],['Hai hàng trùng cột','Có'],['Hệ tọa độ và cửa sổ',a?'Có':'Thiếu'],['Tên lớp và ngày cập nhật',a===2?'Có':'Thiếu'],['Thước, bộ lọc và chú giải',a===2?'Có':'Thiếu']];
  return [pick(['Ảnh nhỏ','Thêm tiêu đề','Thêm ghi chú']),table(r),st(['Đủ thông tin', [1,2,4][a]+'/4'],['Mục còn thiếu',[3,2,0][a]]),['Chỉ nói được điều thấy tại cột đó.','Đã có địa chỉ, nhưng lớp dữ liệu trực tuyến có thể cập nhật.','Đã mô tả được bối cảnh của ảnh. Để xác nhận độc lập, vẫn cần nguồn dữ liệu ở bản ghi và kiểm tra ngoài phần đã cắt.'][a]]
 })

 M(43,1,'hai-ca','Bạn đang so dáng hay so lượt?','Hai ca cùng tám quầy. Lần lượt chọn thước riêng và thước chung.',({a,pick})=>[
  pick(['Dáng trong ca','Số lượt']),pan([['A',caA,a?8:4,gold],['B',caB,8,mint]]),st(['Ca A',sum(caA)+' lượt'],['Ca B',sum(caB)+' lượt']),
  a?'Chiều cao bây giờ so được. Mỗi số dương ở B gấp đôi số ở A. Quầy 1 và 5 cùng ghi 0.':'Cả hai đỉnh đều chạm trần vì trần A là 4, trần B là 8. Vị trí đỉnh trùng nhau.'])
 M(43,2,'thieu','Có tên hàng rồi, dữ liệu đâu?','Thử xem ba trạng thái của quầy 5. Mỗi lần, hãy viết tổng hoặc một cận dưới của tổng.',({a,pick})=>{
  let r=caA.slice();r[4]=[null,0,2][a];
  return [pick(['Chưa hiện','Xác nhận 0','Tìm thấy 2']),pan([['Ca A',r,4,gold]]),st(['Ô có số',a?'8/8':'7/8'],['Tổng',a?sum(r):'Ít nhất 12']),
   ['Dấu hỏi khác với số 0. Biết các số đếm không âm mới cho phép dùng 12 làm cận dưới.','Đây là số đo bằng 0. Nếu cả bảy ô kia đã đầy đủ thì tổng bằng 12.','Có thêm 2 lượt ở quầy này. Tổng lên 14 mà đỉnh vẫn ở quầy 3.'][a]]
 })
 M(43,3,'doi-ban','Dùng tổng để kiểm phiên bản có đủ?','Đổi chỗ hai cột. Tìm một phép kiểm phát hiện điều mà tổng không thấy.',({a,pick})=>{
  let v=caB.slice();if(a)[v[2],v[3]]=[v[3],v[2]];
  return [pick(['B đã chốt','B đổi chỗ']),pan([['A',caA,8,gold],['B',v,8,mint]]),st(['Tổng B',sum(v)],['Đỉnh B','Quầy '+(1+v.indexOf(8))],['Trùng đỉnh A?',a?'Không':'Có']),
   a?'Tên B và tổng 24 giữ nguyên. Chỉ cần kiểm riêng số ở quầy 3 đã phát hiện khác.':'Cả hai cùng đạt đỉnh tại quầy 3. Đừng bỏ nhãn từng cột khi lưu bảng.']
 })
 M(43,4,'cua-so','Dịch phần nhìn thấy','Chỉ để lộ bốn quầy. Cố tìm một khung cho thấy đỉnh mới mà dữ liệu vẫn nguyên.',({s})=>{
  let i=s.j??0,v=caB.slice(i,i+4),j=v.indexOf(Math.max(...v));
  return [range('j','Số quầy nằm ngoài mép trái',i,0,4),svg(243,col(103,'B',caB,8,mint,{hide:true})+box(74+58*i,10,232,106,gold,4,.15)+col(206,'Trích',v,8,gold,{lab:seq(4,i+1)}),'Toàn hàng B và bốn quầy từ '+(i+1)+' tới '+(i+4)),
   st(['Đỉnh trong ảnh','Quầy '+(i===3?'4 và 7':i+j+1)],['Lượt cao nhất',Math.max(...v)]),i<3?'Quầy 3 còn trong ảnh. Đỉnh trong khung cũng là đỉnh của cả dãy.':i===3?'Quầy 4 và 7 đều đạt 4. Đỉnh quầy 3 nằm ngoài ảnh.':'Quầy 7 cao nhất trong bốn quầy cuối. Không có dấu hiệu dữ liệu quầy 3 đã thay đổi.']
 })
 M(43,5,'danh-lai','Cùng số quầy, khác địa điểm','Thêm một quầy ở đầu dãy. Giữ chiếc ghế ở đúng vị trí vật lý cũ.',({a,pick})=>{
  let seat=i=>[3,7].includes(i)?'●':'';
  return [pick(['Bản cũ','Đánh số lại']),rr([['Vị trí',['Mới',...seq(8).map(i=>'Q'+i)],sub],['Số ghi',a?seq(9):['',...seq(8)],gold],['Ghế',['',...seq(8).map(seat)],mint]],'Ghế tại vị trí cũ Q3 và Q7. Số mới là 4 và 8.'),st(['Ghế bên trái','Số '+(a?4:3)],['Ghế bên phải','Số '+(a?8:7)]),a?'Số 3 bây giờ chỉ Q2. Muốn nối hai bản, tra vị trí cũ và số mới trước khi so.':'Ô đầu tiên để dành cho quầy sắp thêm. Ở bản hiện tại, địa điểm Q3 mang số 3.']
 })
 M(43,7,'phien','Chụp lại một hình hay lưu một cách nhìn?','Một tuần sau, nguồn B thay số ở quầy 3 từ 8 thành 5. Bạn tìm lại được điều gì?',({a,pick})=>{
  let r=caB.slice();if(a===1)r[2]=5;
  return [pick(['Ảnh đã chụp','Mở lại với bản mới','Có bản cũ và mô tả']),pan([['B',r,8,mint]]),st(['Quầy 3',r[2]],['Tổng trên hình',sum(r)]),['Ảnh tĩnh còn giữ nét vẽ ngày chụp. Không thể nhờ ảnh đó để xem phần nằm ngoài khung.','Cùng cách nhìn nhưng nguồn thay đổi. Đây là ví dụ về phụ thuộc phiên bản, không khẳng định mọi phiên đều tự cập nhật.','Ở ví dụ này ta còn đủ bảng, quy ước và phần trình bày để kiểm lại cả những quầy không nằm trong một ảnh cắt.'][a]]
 })
 M(43,9,'cong-bang','Có thể so theo chiều cao chưa?','Hai khung được vẽ lại cao bằng nhau. Thử sửa riêng thước hoặc riêng địa chỉ.',({a,b,pick,other})=>{
  let start=b?0:4;
  return [pick(['Thước riêng','Cùng thước'])+other(['B lấy nửa sau','B lấy nửa đầu'],'Chọn đoạn ở ca B'),
   pan([['A',caA.slice(0,4),a?8:4,gold],['B',caB.slice(start,start+4),a?8:b?8:4,mint,{lab:seq(4,start+1)}]]),
   st(['Cùng dãy quầy',b?'Có':'Chưa'],['Cùng thang dọc',a||!b?'Có':'Chưa']),
   !b?'Tên quầy chưa khớp dù các trần có thể giống nhau. Tìm xem cột đầu của B thuộc quầy nào.':a?'Có thể so trực tiếp ở từng quầy nếu hai ca dùng cùng định nghĩa lượt và thời lượng.':'Đã cùng địa chỉ nhưng thang dọc khác nhau. Bằng chiều cao chỉ nói lên tỷ lệ so với từng trần.']
 })
 M(43,11,'chon-anh','Một ảnh có đại diện cho ba khoảng?','Chọn một thời điểm khác và dự đoán dấu của B trừ A trước khi chuyển.',({a,pick})=>{
  let va=[12,18,18,48][a],vb=[24,12,12,48][a];
  return [pick(['Đầu','Giữa','Cuối','Cộng cả ba']),cmp([['Ca A',va],['Ca B',vb]],a===3?48:24),st(['B trừ A',vb-va],['Số phút',a===3?30:10]),
   a===3?'Mỗi ca đều có 48 lượt. Không có khoảng mười phút nào trong ba khoảng cho đúng chênh lệch của cả buổi.':'Trong mười phút này, B '+(vb>va?'nhiều hơn ':'ít hơn ')+Math.abs(vb-va)+' lượt. Giữ mốc thời gian trong câu kết luận.']
 })

 const seats=seq(12),seat=(y,a,b,c=gold,j=0)=>row(y,j?String(j):'Ghế',seats.map(i=>i>a&&i<=b?i:''),c);
 function ruler(a,b){
  let x=i=>90+i*448/12;
  return svg(155,L(90,61,538,61,sub,1.4)+tx(80,49,'Vạch',sub,16,'end')+
   times(13,i=>L(x(i),54,x(i),71,i===a||i===b?gold:line,i===a||i===b?3:1.5)+tx(x(i),44,i,i===a||i===b?gold:sub,15))+
   row(101,'Ghế',seats,(v,i)=>i>=a&&i<b?mint:sub,(v,i)=>i>=a&&i<b)+
   L(x(a),24,x(b),24,gold,2)+L(x(a),18,x(a),29,gold,2)+L(x(b),18,x(b),29,gold,2),'Vạch '+a+' tới '+b+', giữ '+(b-a)+' ghế')
 }
 const blocks44=[[1,2],[5,6],[10,11,12]],ways44=[[0,1,2],[0,1],[1,2]],used44=k=>ways44[k].flatMap(i=>blocks44[i]);
 function scheme44(list,shade=false,dep=false){
  let names=['P','Q','R'],top=31,start=90,wd=448/12;
  let d=seats.map(i=>sum(list.map(j=>+used44(j).includes(i))));
  return svg(70+list.length*49+(dep?44:0),row(top,'Ghế',seats,sub)+list.map((j,k)=>{
   let y=top+48+k*49,u=used44(j),x=start+(u[0]-1)*wd+2,r=start+u.at(-1)*wd-2,c=[mint,gold,sky][j];
   return tx(68,y+5,names[j],c,16,'end',650)+(shade?box(x,y-15,r-x,30,sub,3,.18):'')+
    L(x,y,r,y,c,1.9)+ways44[j].map(g=>{let b=blocks44[g];return box(start+(b[0]-1)*wd+2,y-12,wd*b.length-4,24,c,3)+tx(start+(b[0]-1+b.length*.5)*wd,y+5,'ABC'[g],deep,15,'middle',650)}).join('')
  }).join('')+(dep?row(top+48+49*list.length,'Lượt',d,v=>v>0?gold:sub):''),'Theo từng ghế, số phương án dùng là '+d.join(', '))
 }
 covers[44]=()=>scheme44([0,1,2],false,true);
 M(44,1,'hai-so','Kiểm nhãn 7.512 bằng hai đầu khung','Lần lượt tính số bước rồi số vị trí nếu nhận cả hai đầu. Phần chênh nào còn lại?',({a,pick})=>{
  let d=8087874-8080319+a;
  return [pick(['Hiệu hai mốc','Nhận cả hai đầu']),table([['Mốc trái','Mốc phải','Giữa thước'],['8.080.319','8.087.874','7.512']]),st(['Tính được',nf(d)],['Chênh với nhãn',d-7512]),
   a?'Còn chênh 44. Giả thuyết đếm lệch một đầu mút không đủ giải thích. Hãy giữ cả hai phép đọc và kiểm lại phạm vi của nhãn.':'Có 7.555 bước. Cộng thêm một vị trí nếu tính cả điểm xuất phát.']
 },raw(44,407))
 M(44,2,'vach','Một ghế cần hai vạch','Đặt hai đầu bút lên vạch ngăn ghế. Thử cả trường hợp hai đầu trùng nhau.',({s})=>{
  let i=s.i??3,w=s.w??5,j=Math.min(12,i+w);
  return [range('i','Vạch trái',i,0,12)+range('w','Độ dài muốn lấy',w,0,12),ruler(i,j),st(['Vạch sau giới hạn','['+i+', '+j+')'],['Ghế nhận',i===j?'Không có':(i+1===j?j:i+1+'–'+j)],['Số ghế',j-i]),
   i+w>12?'Phần vượt vạch 12 đã được cắt theo cuối dãy. Xem lại độ dài thực trên thước.':i===j?'Không có khoảng giữa hai vạch trùng nhau.':'Ghế đầu ngay sau vạch '+i+' có tên '+(i+1)+'. Ghế cuối nằm ngay trước vạch '+j+'.']
 })
 M(44,3,'ngoac','Dấu ngoặc đổi cả tập','Chuyển giữa nhận và bỏ đầu phải. Đếm từng số nguyên thật sự được giữ.',({a,pick})=>{
  let d=seq(6,0),k=a?6:5;
  return [pick(['[0, 5)','[0, 5]']),rr([['Số',d,sub],['Nhận',d.map(v=>v<k?'●':''),gold]]),
   st(['Phần tử',k],['Phần tử cuối',k-1]),a?'Ngoặc vuông bên phải nhận cả 5. Nếu muốn năm vị trí tính từ 0 thì cách ghi này thừa một.':'Năm số là 0, 1, 2, 3, 4. Vạch dừng bên phải ở 5. Không nên suy từ hình dạng dấu ngoặc bị in nhầm.']
 },raw(44,409))
 M(44,5,'dia-chi','Có hai dãy cùng ghế số 4','Giấu rồi trả lại tên dãy. Giữ nguyên hai con số 3 và 8 ghi theo vạch.',({a,pick})=>{
  let xs=seats.map(i=>i>3&&i<=8?i:'');
  return [pick(['Chưa có dãy','Bắc','Nam']),rr([['Bắc',a===2?Array(12).fill(''):xs,gold],['Nam',a===1?Array(12).fill(''):xs,mint]]),st(['Địa chỉ phù hợp',a?1:2],['Số ghế mỗi dãy',5]),a?'Đã biết dãy và quy tắc đọc. Nếu còn hai bản sơ đồ, cần thêm mã phiên bản.':'Một cặp số không xác định duy nhất vị trí khi có nhiều hệ quy chiếu.']
 })
 M(44,6,'hai-cach','Chuyển cách ghi mà giữ nguyên vật','Bắt đầu ở ghế 4. Đổi số ghế và kiểm hai cách đọc có còn cùng tập hay không.',({s,a,pick})=>{
  let j=s.j??8,i=[3,4,3][a],k=[j,j,j-1][a];
  return [range('j','Ghế cuối cần giữ',j,4,12)+pick(['Vạch đúng','Giữ nguyên số đầu','Lùi cả hai']),
   svg(141,seat(37,3,j,gold,'Cần')+seat(89,i,k,mint,'Nhận')+small(300,132,'Vạch ['+i+', '+k+')'),'Cần ghế 4 đến '+j+'. Nhận từ vạch '+i+' tới '+k),st(['Cần giữ',j-3],['Đã nhận',k-i]),
   a===0?'Lùi số đầu về vạch ngay trước ghế đầu. Số cuối đã chỉ đúng vạch ngay sau ghế cuối.':a===1?'Ghế đầu bị bỏ sót. Nếu chỉ cần một ghế thì hai vạch trùng nhau.':'Bạn đã bỏ ghế cuối. Hai số đầu cuối không cùng đóng một vai.']
 })
 M(44,8,'lech','Đúng chiều dài mà sai vị trí','Dịch cả hai vạch đi một khoảng bằng nhau. Đếm số ghế vẫn đúng chỗ.',({s})=>{
  let d=s.d??1,l=3+d,r=8+d;
  return [range('d','Dịch về bên phải, âm là sang trái',d,-3,4),svg(132,seat(38,3,8,gold,'Cần')+seat(89,l,r,mint,'Đã giữ'),'Đoạn giữ dịch '+d+' ghế'),
  st(['Cả hai đều có','5 ghế'],['Đúng vị trí',5-Math.abs(d)],['Bị thay',Math.abs(d)]),d?'Chỉ kiểm chiều dài sẽ bỏ qua sai lệch. Chọn một vật mốc ở biên rồi kiểm nó còn thuộc tập hay không.':'Hai vạch thẳng nhau. Cùng dãy và cùng bản sơ đồ mới đủ để nhận là cùng ghế.']
 })
 M(44,9,'ngoai','Trống vì không có hay vì nhìn sai chỗ?','Nguồn có ghi ghế 2 và 3. Dịch cửa sổ bốn ghế.',({s})=>{
  let j=s.j??4,d=seq(4,j),v=d.filter(n=>n===2||n===3);
  return [range('j','Ghế đầu nhìn thấy',j,1,9),rr([['Dãy',seats,sub],['Khung',seats.map(i=>d.includes(i)?i:''),gold],['Thấy',seats.map(i=>v.includes(i)?'◆':''),mint]]),st(['Trong khung',v.length],['Trong nguồn',2]),v.length?'Dấu chỉ hiện ở phần giao với khung. Không thể đếm hết nguồn bằng một khung nhỏ trừ khi biết khung đã bao toàn bộ.':'Khung trắng trong ví dụ này vì vắng phần giao. Ở hình khác còn cần kiểm tên dãy, bộ lọc và dữ liệu đã hiện đủ chưa.']
 })
 M(44,10,'giao','Năm cộng năm có thể chỉ được tám ghế','Giữ X ở 3–7. Dịch Y nhưng giữ đúng năm ghế.',({s})=>{
  let j=s.j??6,u=seq(5,3),v=seq(5,j),g=u.filter(x=>v.includes(x)).length,marks=x=>seats.map(i=>x.includes(i)?i:'');
  return [range('j','Ghế đầu của Y',j,1,8),rr([['X',marks(u),gold],['Y',marks(v),mint],['Lượt',seats.map(i=>(+u.includes(i))+(+v.includes(i))),a=>a===2?sky:a?gold:sub]]),
   st(['Lượt',10],['Giao',g],['Hợp',10-g]),'Có '+g+' ghế bị tính hai lần khi cộng riêng hai hàng. Giữ mỗi ghế một lần thì còn '+(10-g)+' ghế.']
 })
 M(44,11,'huong','Đổi hướng có đổi phần được giữ?','Đọc từ đầu đối diện nhưng giữ cố định các chỗ đã tô.',({a,pick})=>{
  let u=[4,5,6,7,8];if(a)u.reverse();
  return [pick(['Trái qua phải','Phải qua trái']),svg(141,seat(38,3,8,mint,'Vị trí')+edge(a?[385,89]:[201,89],a?[201,89]:[385,89],gold,3,0)+small(290,130,u.join('  →  '),'var(--ink)'),'Giữ ghế 4 đến 8, đọc từ '+u[0]),st(['Ghế đọc trước',u[0]],['Vẫn có',5]),'Thứ tự đi qua đổi. Tập ghế không đổi. Đọc ý nghĩa của hướng riêng với hai biên.']
 })
 M(44,12,'khung','Nét mảnh có được tính không?','Tô cả khung bao ngoài, rồi giữ riêng các khối đặc.',({a,pick})=>[
   pick(['Khung','Các khối']),scheme44([0],!a),st(['Khung',12],['Khối',7],['Bỏ qua',5]),a?'Đếm 2 + 2 + 3. Đường mảnh nối các phần theo một hàng.':'Khung từ ghế 1 đến 12 chứa cả năm ghế không được xếp vào khối. Tô mờ các chỗ đó để thấy phần chênh.'])
 M(44,14,'phuong-an','Một khối xuất hiện mấy lần?','Bỏ từng phương án. Số ghế phân biệt có đổi cùng tổng lượt không?',({a,pick})=>{
  let v=[0,1,2].filter(i=>i!==a-1),ls=v.flatMap(used44);
  return [pick(['Đủ ba','Bỏ P','Bỏ Q','Bỏ R']),scheme44(v,false,true),st(['Ghế phân biệt',uniq(ls).length],['Lượt',ls.length],['Lượt mỗi ghế B',v.length]),a?'Hai phương án còn lại vẫn chạm đủ A, B và C. Số lượt giảm nhưng hợp các vị trí giữ nguyên.':'B có 2 ghế được dùng ở cả ba hàng. Riêng B tạo 6 lượt, trên cả ba hàng có 16 lượt.']
 })
 M(44,15,'thu-tu','Nhận diện bằng khối hay bằng thứ tự?','Đổi vị trí hàng thứ hai và thứ ba. Tìm lại hàng chứa A và B nhưng không có C.',({a,pick})=>[
   pick(['P, Q, R','P, R, Q']),scheme44(a?[0,2,1]:[0,1,2]),st(['Phương án','Q'],['Vị trí hàng',a?3:2]),'Mã và thành phần của Q giữ nguyên. Số thứ tự hàng trong ảnh chỉ là cách bày ở lần xem này.'])

 const books45=[[['Vệt nắng',9],['Ngày nắng',4],['Cửa biển',5],['Gió',2]],[['07',13],['12',5],['19',2]],[['Bắc 07',10],['Nam 07',3],['Bắc 12',5],['Bắc 19',2]]];
 covers[45]=()=>flow(['Vệt nắng','Ngày nắng','Cửa biển','Gió'],['Bắc 07','Nam 07','Bắc 12','Bắc 19'],[[0,0],[0,1],[1,0],[2,2],[3,3]]);
 M(45,1,'so-muon','Ai đứng đầu khi đổi khóa?','Chọn cách cộng dồn. Kiểm tổng lượt sau mỗi lần rồi tìm tên đứng đầu.',({a,pick})=>{
  let r=books45[a],top=r.slice().sort((x,y)=>y[1]-x[1])[0];
  return [pick(['Tên trên sổ','Số trần','Kho và số']),cmp(r,14),st(['Số nhóm',r.length],['Tổng lượt',sum(r.map(z=>z[1]))],['Cao nhất',top[0]]),
   ['Vệt nắng nhận 6 + 3 lượt của hai nơi. Bắc 07 còn 4 lượt nằm ở tên mới.','Hai kho dùng cùng số 07, cộng vào nhau sẽ cho 13. Chưa có bằng chứng hai kho nói cùng đầu sách.','Bắc 07 có 6 + 4 = 10 lượt. Theo giả thiết mã được giữ, lần đổi tên không tạo thêm một đầu sách.'][a]]
 })
 M(45,2,'canh','“Là một” và “là phần của”','Giữ nguyên thứ tự ba nút. Đọc lại câu sau khi thay đúng một chữ nối.',({a,pick})=>{
  let words=[['Bản đồ phố','Bản đồ','Tư liệu'],['Tờ bìa','Tập bản đồ','Tư liệu'],['Tủ','Tập bản đồ','Tư liệu']][a],rel=['là một','là phần của','chứa'][a];
  return [pick(['Phân loại','Bộ phận','Nơi chứa']),svg(118,times(3,i=>box(12+i*194,46,144,43,line,6,.65)+tx(84+i*194,74,words[i],ink,15))+edge([156,68],[206,68],mint,2,3)+edge([350,68],[400,68],gold,2,3)+small(180,30,rel,mint)+small(376,30,'là một',gold),words.join(', ')),'',
   ['Mỗi bản đồ phố là một bản đồ. Nếu mỗi bản đồ là một tư liệu thì bản đồ phố cũng là tư liệu.','Tờ bìa là phần của tập. Chưa suy ra bản thân tờ bìa là một tập bản đồ.','Một chiếc tủ chứa tư liệu không vì thế mà cũng là một tư liệu.'][a]]
 })
 M(45,3,'ranh','Hai người đặt nhãn ở hai biên','Hai người cùng đếm dãy mười ô. B thử thêm một ô ở đầu hoặc cuối. Ghi chính xác ô bất đồng.',({a,pick})=>{
  let v=seq(10),p=v.map(j=>j>=3&&j<=7?j:''),q=v.map(j=>j>=[3,2,3][a]&&j<=[7,7,8][a]?j:''),d=v.filter((j,i)=>p[i]!==q[i]);
  return [pick(['Trùng quy tắc','Nhận thêm bên trái','Nhận thêm bên phải']),rr([['Ô',v,sub],['A',p,gold],['B',q,mint]]),st(['Số ô A',5],['Số ô B',q.filter(Boolean).length],['Bất đồng',d.length?'Ô '+d[0]:'Không']),
   'Chỉ biết hai độ dài chưa chỉ ra được đầu nào lệch. Cần định nghĩa của nhãn và cách tính hai biên trước khi kết luận có lỗi.']
 })
 M(45,5,'cap','Một mã nhìn từ ba tầng','Ở ví dụ G7, mỗi bản ghi đang đếm đối tượng nào? Bật từng tầng.',({a,pick})=>{
  let codes=[['G7'],['R1','R2'],['G7','R1','R2']][a];
  return [pick(['Gene','Bản phiên mã','Cả hai tầng']),net({G7:[280,38],R1:[144,152],R2:[416,152]},[['G7','R1'],['G7','R2']],a?[0,1]:[],mint,codes,'Hồ sơ G7 có liên hệ R1 và R2',194),st(['Mã được tô',codes.length],['Loại đối tượng',a===2?2:1]),['Một mã G7. Đó là cấp đang hỏi nếu cần đếm gene trong mô hình.','Có hai mã cùng liên hệ G7. Chưa có thông tin về số phân tử hay mức hoạt động.','Ba hồ sơ nhưng chỉ một thuộc tầng gene. Mũi tên biểu thị liên hệ trong danh mục, không phải quan hệ phân loại.'][a]]
 })
 M(45,6,'nhan-ban','Vì sao 20 lượt hóa thành 29?','Nối năm hàng theo tên. Thử giữ mọi ứng viên, rồi thêm tên kho hoặc tách phần chưa rõ.',({a,pick})=>{
  let ls=[[[0,0],[0,1],[1,0],[2,0],[2,1],[3,2],[4,3]],[[0,0],[1,0],[2,1],[3,2],[4,3]],[[0,4],[1,0],[2,4],[3,2],[4,3]]][a];
  return [pick(['Ghép mọi tên','Có thêm kho','Tách mơ hồ']),flow(['a · 6','b · 4','c · 3','d · 5','e · 2'],['Bắc 07','Nam 07','Bắc 12','Bắc 19',...a===2?['Chưa rõ']:[]],ls),
  st(['Tổng ghi',a?20:29],['Được gán',a===0?29:a===1?20:11],['Chờ tra',a===2?9:0]),['Mỗi dòng a và c mang hai ứng viên. Chép nguyên số lượt vào từng nơi khiến 9 lượt được cộng thêm.','Trong bảng này cặp kho và tên loại được mơ hồ. Chuyển về mã của từng kho để gộp qua lần đổi tên.','Còn 11 lượt gán được duy nhất. Giữ 9 lượt riêng để tra tiếp, tổng ban đầu vẫn là 20.'][a]]
 })
 M(45,7,'tach','Một mã cũ, hai tập mới','Chia năm lượt của Bắc 12 giữa hai tập. Có chắc tập đầu vượt Gió?',({s})=>{
  let k=s.j??2;
  return [range('j','Lượt cho Bắc 21',k,0,5),cmp([['Bắc 21',k],['Bắc 22',5-k],['Gió',2]],5),st(['Hai tập',5],['Tập đầu so Gió',k>2?'Cao hơn':k<2?'Thấp hơn':'Bằng nhau']),
   'Có sáu cách chia nguyên không âm. Từ tổng cũ không chọn được một cách duy nhất. Trong mọi cách, ít nhất một tập phải có từ ba lượt trở lên.']
 })
 M(45,9,'ruot','Giữ nguyên một phép đo, đổi điều muốn suy','Số ở hai thời điểm là ví dụ đặt mới. Thử che hàng hoạt động rồi kiểm cả hai kịch bản.',({a,pick})=>[
  pick(['Chỉ thấy RNA','Kịch bản I','Kịch bản II']),rr([['Lúc',['Trước','Sau'],sub],['RNA',[4,8],gold],['Hoạt động',a?[3,a===1?6:3]:[null,null],mint]]),
  st(['Tỷ số RNA','2 lần'],['Tỷ số hoạt động',a?(a===1?'2 lần':'1 lần'):'Chưa rõ']),a?'Kịch bản này phù hợp cùng hai giá trị RNA. Chỉ một hàng đã đo không phân xử hai khả năng. Không so số tuyệt đối giữa hai hàng khác đơn vị.':'Kết luận được phép là số đo RNA tăng gấp đôi. Để suy ra hoạt động, phải có bằng chứng nối hai đại lượng.'])
 M(45,10,'thang','Mất thông tin nào làm đổi người thắng?','Giữ lại 4 lượt mang tên mới ở Bắc. Thử xếp hai dòng chưa rõ kho vào từng bên.',({a,b,pick,other})=>{
  let pn=4+6*a+3*b,ps=13-pn;
  return [pick(['6 lượt ở Nam','6 lượt ở Bắc'],'Dòng 6')+other(['3 lượt ở Nam','3 lượt ở Bắc'],'Dòng 3'),
   cmp([['Bắc 07',pn],['Nam 07',ps],['Bắc 12',5],['Bắc 19',2]],13),st(['Tổng',20],['Dẫn đầu',pn>ps?'Bắc 07':'Nam 07']),a===b?'Hai dòng về cùng một kho. Kịch bản này chỉ hợp lệ nếu cho phép tách nhiều dòng một tháng cho một mã.':'Nếu mỗi mã trong một kho chỉ có một dòng mỗi tháng thì cách gán này còn có thể xét. Tìm bằng chứng để phân biệt hai cách chia khác kho.']
 })

 const z46=[7074,6604,484,383,377,352,299,196,91,77];
 const ds46=[['a','K1','L1'],['b','K1','L1'],['c','K2','L1'],['d','K3','L2']];
 covers[46]=()=>svg(185,tx(36,34,'Tần số ghi nhãn trong mười hàng',ink,18,'start',600)+times(10,i=>{
  let x=32+sum(z46.slice(0,i))*496/15937,w=z46[i]*496/15937;return box(x,59,w-.7,40,[gold,mint][i]||(i%2?sky:sub),1)
 })+tx(32,132,'7.074',gold,20,'start',650)+tx(261,132,'6.604',mint,20,'middle',650)+tx(527,132,'2.259',sky,20,'end',650)+small(33,160,'Hàng 1',sub,'start')+small(261,160,'Hàng 2')+small(528,160,'Tám hàng sau',sub,'end'),'Trong 15.937 lượt ghi, hai hàng đầu có 7.074 và 6.604 lượt');
 M(46,1,'dem','Bốn phiếu gắn với mấy vật?','Thử đếm dòng, mã vật, mã loại và cặp vật–loại. Tìm hai cách có cùng kết quả trong bảng nhỏ này.',({a,pick})=>{
  let v=ds46.map(d=>a<3?d[a]:d[1]+'·'+d[2]);
  return [pick(['Dòng','Vật','Loại','Cặp']),rr([['Phiếu',['a','b','c','d'],sub],['Khóa',v,(z,i)=>v.indexOf(z)<i?sky:gold],['Mới?',v.map((z,i)=>v.indexOf(z)<i?'Lặp':'Mới'),mint]]),st(['Dòng',4],['Khóa khác nhau',uniq(v).length]),
   'Hai phiếu a và b cùng vật, cùng loại, khác lần kiểm. Số vật trùng số cặp ở đây vì mỗi vật chỉ có một loại trong bốn phiếu.']
 })
 M(46,2,'muoi','Một tỷ lệ trên hai mẫu số','Chọn số hàng được phép tính vào mẫu số. Dự đoán tỷ lệ của hàng đầu trước khi nhìn con số.',({s})=>{
  let k=s.k??10,den=sum(z46.slice(0,k));return [range('k','Lấy từ hàng 1 đến hàng',k,2,10),
   svg(158,times(10,i=>box(22+52*i,105-67*z46[i]/7074,45,67*z46[i]/7074,i<k?i===0?gold:mint:line,2)+small(44+52*i,98-67*z46[i]/7074,nf(z46[i]),i<k?ink:sub)+small(44+52*i,130,i+1,sub))+L(21,106,536,106,sub),'Mười hàng từ 7.074 đến 77. Đang lấy '+k+' hàng'),
   st(['Mẫu số',nf(den)],['Hàng 1',pct(7074/den,2)]),k===10?'Đây là tỷ lệ trong mười hàng được in. Bộ đếm không cho biết tổng số nhãn ở phần vắng mặt hoặc số thực thể khác nhau.':'Tử vẫn là 7.074. Bỏ các hàng phía sau làm tỷ lệ lớn hơn.']
 },raw(46,424))
 M(46,3,'ten','Chứa một tên có nghĩa là cùng tên?','Chỉ còn chuỗi “bản đồ”. Hãy thử ba quy tắc nhận diện.',({a,pick})=>{
  let labels=['Bản đồ','Bản đồ gấp','Hộp bản đồ'],ls=labels.map(s=>[s.toLowerCase().includes('bản đồ'),s.toLowerCase().startsWith('bản đồ'),s.toLowerCase()==='bản đồ'][a]);
  return [pick(['Chứa','Bắt đầu','Trùng cả tên']),table([['Tên hiện','Kết quả'],...labels.map((v,i)=>[v,ls[i]?'Có':'Không'])],ls.flatMap((v,i)=>v?[i+1+',1']:[])),st(['Tên được giữ',sum(ls)],['Tổng tên',3]),'Điều kiện trên chữ lọc được các ứng viên. Để biết quan hệ phân loại cần xem phiếu định nghĩa hoặc cạnh đã ghi.']
 })
 M(46,4,'dong-tu','Một nút có hai hướng đi','Giữ nút Xr cố định. Chọn câu hỏi phân loại hoặc bộ phận rồi lần theo nét sáng.',({a,pick})=>{
  return [pick(['Là loại gì?','Là phần của gì?']),svg(184,tx(68,97,'Xr',ink,19)+box(347,12,198,48,line)+box(347,119,198,48,line)+tx(446,43,'repeat_region',a?sub:gold)+tx(446,150,'telomere',a?mint:sub)+edge([92,90],[343,36],a?line:gold,2.6,0)+edge([92,94],[343,143],a?mint:line,2.6,0)+small(184,52,'is_a',a?sub:gold)+small(184,137,'part_of',a?mint:sub),'Xr là một loại repeat_region và là bộ phận của telomere'),'',a?'Đi theo part_of trả lời quan hệ bộ phận. Nói Xr là một loại telomere sẽ đổi nghĩa.':'Cạnh is_a cho một lớp rộng hơn. Không thể đọc ngược rằng mọi vùng lặp đều là Xr.']
 },raw(46,426))
 M(46,6,'loc','Đi tới cùng đích có giữ cùng nghĩa?','Giữ từng đường trong bảng đọc hình. Mỗi đường phải có toàn cạnh is_a mới chứng minh được quan hệ phân loại bằng cách này.',({a,pick})=>{
  let edge=['is_a','has_part','part_of','part_of'][a];
  return [pick(['Trái thẳng','Trái vòng','Phải thẳng','Phải vòng']),rr([['Đường',['T1','T2','P1','P2'],sub],['Xét',seq(4,0).map(v=>v===a?'Chọn':''),gold],['Cạnh',['is_a','has_part','part_of','part_of'],(v,i)=>i===a?mint:sub]]),st(['Đường được xét',a+1],['Toàn is_a?',a?'Không':'Có']),a?'Chỉ cần gặp '+edge+' là đường đã mang nghĩa khác. Bảng chỉ ghi một cạnh cần kiểm của mỗi đường.':'Cả hai bước đều là is_a. Riêng đường này trong bốn đường đang xét cho phép đi theo chuỗi loại rộng dần.']
 })
 M(46,7,'doi-bo','Số lượng giữ nguyên, danh mục đổi','Hai lần xuất đều có năm mã. Tìm những mã đã vào và ra.',({s})=>{
  let v=s.k??2,f=seq(5),l=seq(5,1+v),total=seq(5+v);return [range('k','Số mã được thay',v,0,5),rr([['Bản I',total.map(x=>f.includes(x)?'L'+x:''),gold],['Bản II',total.map(x=>l.includes(x)?'L'+x:''),mint]]),
   st(['Giữ lại',5-v],['Vào và ra',v+' + '+v],['Hợp',5+v]),v?'Hai bảng cùng cỡ. Đếm mã còn hiệu lực và lưu bản chụp mới phát hiện tập thành viên đã đổi.':'Mã giống nhau vẫn chưa bảo đảm định nghĩa của từng mục giống nhau.']
 })
 M(46,8,'phieu','Chọn đúng một trường của phiếu','Đâu là tên khác, đâu là mã của lớp cha? Đọc vai trò dòng trước khi đếm.',({a,pick})=>{
   return [pick(['Mã mục','Tên đồng nghĩa','Lớp cha']),table([['Thành phần','Điều được ghi'],['id','SO:0000004'],['synonym','Một cách gọi tương đương trong bản này'],['is_a','SO:0000195']],[a+1+',0',a+1+',1']),'',['Có một mục đang được mô tả. Mã được nhắc ở dòng khác chưa chắc là mã chính.','Tên khác có thể dùng tra ngược về cùng một mục. Đọc phạm vi EXACT của tên đó.','Đây là đích của một quan hệ, có mã của riêng nó. Đó không phải mã thay thế cho SO:0000004.'][a]]
 },raw(46,429))
 M(46,9,'mau','Chữ “nhiều” cần một điểm so','Giữ 2.359 mục của bản được sách nhắc tới. Thử so với hai danh mục giả định.',({a,pick})=>{
  let d=a?5000:1200;
  return [pick(['Danh mục nhỏ','Danh mục lớn']),cmp([['Bản trong sách',2359],['Bản giả định',d]],5000),st(['Số mục trong sách','2.359'],['So về số mục',nf(2359/d,2)+' lần']),
   'Biết số mục chưa nói được từ điển có đủ thuật ngữ cần cho một câu hỏi. Thử liệt kê trước các khái niệm bắt buộc, sau đó xem từng định nghĩa.']
 },'Handbook 46 · tr. 429 và một mốc tự đặt')
 M(46,12,'giao','Tần số có xác định số vật riêng?','Dùng 8 thẻ thử với 6 lần A, 4 lần B, mỗi loại tối đa một lần trên một thẻ. Thay số thẻ có cả hai.',({s})=>{
  let g=s.g??4,nums=seq(8),p=nums.slice(0,6),q=[...nums.slice(6-g,6),...nums.slice(6,10-g)];
  return [range('g','Số thẻ chung',g,2,4),rr([['Thẻ',nums,sub],['A',nums.map(i=>p.includes(i)?'●':''),gold],['B',nums.map(i=>q.includes(i)?'●':''),mint]]),st(['Chỉ A',6-g],['Chỉ B',4-g],['Có nhãn',10-g]),'Hiệu hai tần số vẫn là 2. Hiệu đó cũng là số chỉ A trừ số chỉ B, nhưng hai số riêng đổi theo phần giao. Hiệu 470 ở bảng in cũng cần thêm thông tin trước khi gán cho các vật.']
 })

 const g47={S:[39,118],M:[117,118],L:[205,53],R:[205,179],P:[286,53],Q:[286,179],U:[366,53],V:[366,179],W:[449,53],T:[524,118]},
 e47=['SM','ML','MR','LP','LQ','RQ','PU','QU','QV','UW','VT','WT'];
 function ways(from,to,es){
  let res=[];
  function walk(v,trail){if(v===to){res.push(trail);return}for(let line of es)if(line[0]===v&&!trail.includes(line[1]))walk(line[1],trail+line[1])}
  walk(from,from);return res;
 }
 function draw47(way,es=e47){
  return net(g47,es,arr(es.length).filter(i=>way.includes(es[i])),gold,[...way],'Đường '+[...way].join(' → '),225)
 }
 covers[47]=()=>draw47('SMLQUWT');
 const dia={E:[70,107],B:[271,37],C:[271,175],A:[478,107]};
 M(47,2,'goc','Hai nhánh có cần hai đích?','Giả sử E thuộc B và C, cả B lẫn C đều thuộc A. Bỏ một cách tới A và đếm lại số đích.',({a,pick})=>{
  let edges=['EB','EC',...a===2?[]:['BA'],...a===1?[]:['CA']],ds=ways('E','A',edges);
  return [pick(['Đủ hai','Bỏ C → A','Bỏ B → A']),net(dia,edges,arr(edges.length).filter(i=>ds.some(d=>d.includes(edges[i]))),mint),st(['Đường tới A',ds.length],['Đích A',1],['Nút tới được từ E',3]),
    a?'E vẫn tới được cả A, B và C. Một đường biến mất mà số khái niệm không đổi.':'E là sách minh họa song ngữ. Hai lối qua B và C đều dẫn đến lớp sách A. Không có phép suy ngược từ một cuốn sách bất kỳ về E.']
 })
 M(47,3,'ba-cau','Ba nhãn đặt cạnh một hồ sơ','Chọn điều bạn đang hỏi. Thử thay chữ “hoạt động” bằng “quá trình” và đọc lại ý nghĩa.',({a,pick})=>[
  pick(['Ở đâu?','Làm gì?','Góp vào đâu?']),table([['Trục','Tên chuẩn','Câu hỏi ngắn'],['CC','Cellular Component','Thành phần nào?'],['MF','Molecular Function','Hoạt động nào?'],['BP','Biological Process','Quá trình nào?']],[0,1,2].map(j=>a+1+','+j)),'',
   ['Vị trí gắn với sản phẩm. Ghi nơi chưa chỉ ra tác vụ.','Xét hoạt động ở mức phân tử. Cùng một hoạt động có thể góp vào nhiều quá trình.','BP là Biological Process. Nên kiểm tên cột với định nghĩa chính thức khi sơ đồ ở trang 435 ghi khác.'][a]
 ],'Handbook 47 · tr. 435–436 và tên chuẩn GO')
 M(47,5,'bon-nhan','Bốn dòng thuộc ba phương diện','Bật từng phương diện. Kiểm một sản phẩm có thể góp bao nhiêu dòng.',({a,pick})=>{
  let d=['CC','MF','BP','BP'],sel=['','CC','MF','BP'][a],m=d.map(v=>!a||v===sel?v:'');
  return [pick(['Tất cả','CC','MF','BP']),rr([['Dòng',seq(4),sub],['Trục',m,v=>({CC:mint,MF:sky,BP:gold})[v]||sub]]),st(['Hàng có nhãn',m.filter(Boolean).length],['Sản phẩm trong ví dụ',1]),
   'Theo ví dụ một sản phẩm trên trang 436. Hai nhãn quá trình thuộc cùng một phương diện. Không có quy tắc bắt buộc một sản phẩm chỉ mang ba dòng.']
 },raw(47,436))
 M(47,6,'chung-cu','Phiếu nào chỉ dẫn lại phiếu trước?','Gom theo hoạt động U, rồi kiểm liệu hai dòng về P có phải hai lần quan sát.',({a,pick})=>{
   return [pick(['Giữ bốn phiếu','Chỉ U','U bỏ dẫn lại']),table([['Phiếu','Sản phẩm','Hoạt động','Nguồn'],...['H1 P U Gốc','H2 P U H1','H3 Q V Gốc','H4 R U Riêng'].filter((x,i)=>!(a&&i===2||a===2&&i===1)).map(x=>x.split(' '))]),
    st(['Phiếu',4-a],['Sản phẩm',a?2:3],['Hoạt động',a?1:2]),a===2?'Còn hai phiếu gốc cho hai sản phẩm. Muốn coi chúng độc lập về thiết kế vẫn cần xem xuất xứ.':'H2 thuật lại H1. Hai dòng có thể là hai lần ghi cùng một căn cứ.']
 })
 M(47,8,'duong','Lần từng đường từ túi Golgi','Đi từ S qua M đến T. Hãy thử đếm khi gặp lại Q lần thứ hai. Chữ cái dùng như trong sổ Colab.',({s})=>{
  let i=s.j??1,paths=ways('S','T',e47),way=paths[i-1];
  return [range('j','Đường đang tô',i,1,paths.length),draw47(way),
   st(['Bước trên đường',way.length-1],['Tổng số đường',paths.length],['Nút rộng hơn',uniq(paths.join('').split('')).length-1]),
   [...way].join(' → ')+'. S là 0031985, M là 0098791, T là 0005575. Hình vẽ lại xoay chiều đi lên thành đi sang phải. Không tính ba ô hẹp hơn nằm dưới S.',
   'Thử cộng từ đích. Từ Q có hai đường. L có thêm đường qua P nên có ba. R có hai. Tại M, ba cộng hai thành năm. Đó là số đường, không phải năm sản phẩm.']
 },raw(47,438))
 M(47,8,'mat-nhanh','Có đường biến mất nhưng nút vẫn còn?','Gỡ một cạnh khỏi hình đã đọc. Các ký hiệu giữ như hình trước. Màu sáng đánh dấu phần còn nối từ S đến T.',({a,pick})=>{
  let es=e47.filter(z=>z!==['','LQ','LP','ML'][a]),ls=ways('S','T',es),live=uniq(ls.join('').split('')),lost=Object.keys(g47).filter(i=>!live.includes(i));
  return [pick(['Đủ cạnh','Bỏ L → Q','Bỏ L → P','Bỏ M → L']),net(g47,es,arr(es.length).filter(i=>ls.some(d=>d.includes(es[i]))),mint,live),
   st(['Đường tới T',ls.length],['Nút rộng hơn',live.length-1],['Mất liên hệ',lost.join(', ')||'Không']),a===1?'R vẫn dẫn đến Q. Còn đủ chín nút rộng hơn, dù số đường đã giảm từ năm xuống ba.':'Số nút chỉ giảm khi một nút không còn đường đi tới từ S trong hình này. Hãy so hai lần gỡ ở L.']
 })
 M(47,9,'mai','Từ bốn thẻ về các sản phẩm','Đặt điểm dừng ở túi phía cis, túi Golgi hoặc khoang con. Chỉ đi từ hẹp tới rộng theo các cạnh is_a đã in.',({a,pick})=>{
  let v=[['','','Q',''],['P','P','Q',''],['P','P','Q','R']][a],u=v.filter(Boolean);
  return [pick(['0000137','0031985','0098791']),rr([['Thẻ',['C1','C2','C3','C4'],sub],['Sản phẩm',v,mint]]),st(['Thẻ khớp',u.length],['Mã phân biệt',uniq(u).length]),
   'C2 dẫn lại C1. C4 chỉ ở mức khoang con nên chưa dùng để kết luận R thuộc một loại túi cụ thể. Ô trống ở đây nghĩa là thiếu căn cứ gán vào đích đã chọn.']
 })
 M(47,10,'hai-hinh','Cùng mã, hai cách vẽ','Chỉ tính mỗi mã khái niệm một lần trong từng hình. Tách phần giao rồi mới tính hợp.',({a,pick})=>{
  let values=[[13,20],[3,10],[10,23]][a];return [pick(['Tổng mỗi hình','Chỉ có ở một bên','Giao và hợp']),cmp(a===2?[['Giao',10],['Hợp',23]]:[['Tr. 438',values[0]],['Tr. 440',values[1]]],23),
  st(['Mã cùng hiện',10],['Hợp',23]),'13 + 20 − 10 = 23 mã. Ba mã của trang 438 không hiện ở hình kia. Có 20 ô chưa có nghĩa là hình thứ hai chứa trọn hình thứ nhất.']
 },raw(47,'438, 440'))
 M(47,11,'quan-he','Động từ quyết định câu được giữ','Mỗi lần chọn, đọc câu trước rồi thử gán từ A sang B. Kiểm bạn có đang đổi nghĩa quan hệ với B không.',({a,pick})=>{
  let r=['is_a','part_of','has_part','regulates'][a];return [pick(['is_a','part_of','has_part','regulates']),svg(114,dot(80,58,25,line)+dot(480,58,25,line)+tx(80,64,'A')+tx(480,64,'B')+edge([80,58],[480,58],a<2?mint:gold,2.2,28)+tx(280,39,r,ink,17),'A '+r+' B'),'',['A là một loại B. Gộp theo lớp rộng hơn có thể giữ nghĩa của nhận định phù hợp.','Khi A tất yếu là phần của B, trong ngữ cảnh GO cho phép gộp như vậy, có thể đi từ phần đến toàn thể. Đừng suy ra A là loại B.','Từ toàn thể có một phần không tự suy ra mọi sản phẩm gắn với toàn thể cũng gắn với phần này.','Điều hòa B là một nhận định về quan hệ với B. Gộp như trực tiếp tham gia B có thể đổi nghĩa.'][a]]
 })
 M(47,12,'rut','Bản rút gọn bỏ mất điều gì?','So hai nhóm ở nút cụ thể rồi lùi về nút rộng hơn.',({a,pick})=>[
  pick(['0031985','0098791']),rr([['Sản phẩm',['P','Q','R'],sub],['Nhóm I',['✓','✓',a?'✓':''],gold],['Nhóm II',a?['✓','✓','✓']:['','',''],mint]]),st(['Nhóm I',a?3:2],['Nhóm II',a?3:0]),a?'Cùng ba mã ở mức rộng. Không thể dựng lại cách phân bố ở mức hẹp hơn từ hai tổng này.':'Hai mã có căn cứ ở nhóm I và chưa có mã như vậy ở nhóm II. Vắng căn cứ khác với có bằng chứng phủ định.'])

 const old48=[8694,12512,13011,21186,14693,57417,23636,19656,24109,56695,190351],
 now48=[8298,11904,12234,20021,13701,57967,22617,17677,21792,34328,20934],all48=[5,1748,977,8467,3017,4060,7192,4470,...now48,17857,42252,277681];
 function dot48(sel=5,per=true){
  let del=now48.map((v,i)=>per?(v-old48[i])*100/old48[i]:v-old48[i]),x=j=>46+j*47,y=84,ratio=122/Math.max(...del.map(Math.abs));
  return svg(266,tx(25,28,per?'Thay đổi theo % của bản cũ':'Thay đổi theo số dòng',ink,17,'start',620)+
   box(x(sel)-19,40,38,207,sub,8,.1)+L(20,y,540,y,sub)+times(del.length,i=>{
   let c=del[i]>0?mint:gold,d=del[i],h=Math.abs(d)*ratio,z=y-d*ratio;
   return box(x(i)-10,d<0?y:z,20,h,c,2,.84)+dot(x(i),z,3,c)+
   tx(x(i),235,String(2008+i),i===sel?ink:sub,14,'middle',i===sel?700:450)+
   (i===sel?tx(x(i),59,d>0?'+':'−',c,22,'middle',650):'')
  }),del.map((d,i)=>2008+i+' '+nf(d,2)+(per?'%':' dòng')).join('. '))
 }
 covers[48]=()=>dot48();
 M(48,1,'so-phieu','Phiếu mới hay cuốn mới?','Đổi một chi tiết ở phiếu cuối, giữ nguyên số phiếu.',({a,pick})=>{
  let codes=['P1','P1','P2',a?'P3':'P2'];
  return [pick(['Thêm lời nhận xét','Thêm cuốn mới']),rr([['Phiếu',seq(4),sub],['Cuốn',codes,mint],['Ý',['M','V','V','M'],gold]]),
  st(['Số phiếu',4],['Cuốn riêng',uniq(codes).length],['Loại nhận xét',2]),'M và V giải thích ý nghĩa của nhãn. Bảng gắn nhãn cho biết nó đi với cuốn nào. Số loại nhận xét không đổi trong cả hai lần.']
 })
 M(48,4,'pham-vi','Hai phiếu có thật mâu thuẫn?','Một phiếu ghi có M, phiếu kia phủ định M. Kiểm tên phòng trước khi nối.',({a,pick})=>[
  pick(['Che tên phòng','Mở tên phòng']),table([['Phòng','Mã','Nhận xét'],[a?'Bắc':'…','P1','Có M'],[a?'Nam':'…','P1','Không M']]),'',
  a?'Đây là hai không gian mã. Chưa có bảng ánh xạ thì không ghép hai P1 thành một. Ngay cả với một đối tượng vẫn cần kiểm điều kiện của nhận xét.':'Tạm giữ hai dòng, chưa kết luận chúng mâu thuẫn và cũng chưa được bỏ một dòng.'])
 const claims48=[['P1','A','+M','S1'],['P1','A','+M','S2'],['P1','A','+V','S1'],['P2','A','+M','S1'],['P3','B','+V','S3'],['P3','B','−M','S4'],['P4','C','−V','S4']];
 M(48,5,'bay','Bảy phiếu, bốn phép đếm','Đổi phần tạo khóa. Các phiếu cùng khóa nhận cùng một số nhóm ở hàng dưới.',({a,pick})=>{
  let ls=claims48.map(([p,v,m,s],i)=>[i+1,p+m,p,v][a]),uk=uniq(ls);
  return [pick(['Dòng','Mã và ý','Mã cuốn','Ký hiệu']),rr([['Dòng',seq(7),sub],['Khóa',ls,(v,i)=>ls.indexOf(v)!==i?sky:gold],['Nhóm',ls.map(v=>uk.indexOf(v)+1),mint]]),
   st(['Số khóa',uk.length],['Dòng gộp bớt',7-uk.length]),['Giữ riêng từng dòng nếu muốn xem nguồn của một nhận xét.','P1 và +M có hai nguồn. Gộp thành một cặp làm mất thông tin nguồn nếu vứt bảng ban đầu.','Mỗi mã cuốn được tính một lần dù có nhiều ý.','P1 và P2 cùng ký hiệu A. Dùng ký hiệu để đại diện từng cuốn sẽ gộp hai mã.'][a]]
 })
 M(48,6,'truong','Một dòng có 17 trường','Tìm ô bằng cách đếm cột, cả khi có trường trống. Chọn câu hỏi cần kiểm.',({a,pick})=>{
  let i=[3,4,7,14][a],note=['Ký hiệu ở cột 3, khác với mã đối tượng của cột 2.','Cột 4 lưu quan hệ và có thể có dấu phủ định. Đừng bỏ phần đứng trước quan hệ.','Mã bằng chứng ở cột 7. Dùng nguồn tham chiếu ở cột 6 nếu cần lần ngược tài liệu.','Cột 14 là ngày của chú giải. Không tự đồng nhất với năm xuất bản tài liệu hay năm tạo cả bảng.'][a];
  return [pick(['Ký hiệu','Quan hệ','Bằng chứng','Ngày']),svg(132,times(17,j=>{let x=18+j*31;return box(x,33,28,45,i===j+1?mint:line,3)+tx(x+14,61,j+1,i===j+1?deep:ink,15)+ (i===j+1?edge([x+14,111],[x+14,82],mint,2,0):'')}),'Đang chỉ trường '+i+' trong 17 trường'),'',note]
 },'Handbook 48 · tr. 445 và quy ước GAF 2.2')
 M(48,8,'khong','Không có phiếu về M có nghĩa gì?','Bật từng nhóm. P4 có một phủ định, nhưng phủ định đó dành cho V.',({a,pick})=>{
  let ans=[['Có','Có','Không','?'],['Có','?','Có','Không']][a];return [pick(['Xét M','Xét V']),rr([['Cuốn',['P1','P2','P3','P4'],sub],[a?'V':'M',ans,v=>v==='Có'?mint:v==='Không'?gold:sub]]),
   st(['Có căn cứ thuận',2],['Phủ định',1],['Chưa rõ',1]),a?'P2 có M, chưa rõ V. Dấu hỏi chỉ thiếu chứng cứ cho V trong bảng này.':'P4 có phủ định V. Không được dịch chuyển phủ định ấy sang M.']
 })
 M(48,10,'trung-binh','Có thể đặt ba số vào một phép chia?','Chọn hai số để giữ. Dùng chúng suy ra số thứ ba theo giả định một dòng thuộc đúng một nhóm.',({a,pick})=>{
  let t=474213,m=19712,u=30.785308441558;
  return [pick(['Giữ dòng và nhóm','Giữ nhóm và trung bình','Giữ dòng và trung bình']),
   table([['Đại lượng','In trên trang','Nếu ghép'],['Dòng',nf(t),nf(a===1?Math.round(u*m):t)],['Nhóm giả định',nf(m),nf(a===2?t/u:m,4)],['Trung bình',nf(u,6),nf(a===0?t/m:u,6)]],[[1,2,0][a]+1+',2']),
   '',[ 'Thương khoảng '+nf(t/m,4)+' khác 30,7853. Trước hết kiểm lại đơn vị nhóm và phiên bản.','Tổng suy ra xấp xỉ 606.840, nhiều hơn 132.627. Đây là hệ quả của giả định, chưa phải con số được in.','Kết quả không phải số nguyên. Cần xem lại đối tượng được đếm và độ chính xác công bố. Không tự thay bằng một số nhóm mới.'][a]]
 },raw(48,'447–448'))
 M(48,11,'hang','Nhiều dòng hơn nhưng tụt hạng','Quan sát cùng ký hiệu qua hai bảng. Chọn số đo cần theo dõi.',({a,pick})=>[
  pick(['Số dòng','Thứ hạng']),a?rr([['Bảng',['2019','2021'],sub],['Hạng',[1,2],mint],['Dòng',['724','930'],gold]]):cmp([['Năm 2019',724],['Năm 2021',930]],1102),st(['Dòng tăng',206],['Hạng','1 → 2']),
  'TP53 tăng từ 724 lên 930 dòng. Trong phần in năm 2021, một hàng khác có 1.102, nên 930 xếp thứ hai. Những con số này mô tả hồ sơ ghi nhận.'],raw(48,449))
 M(48,12,'bat-nhat','Khi hai chỗ cùng trang không khớp','Đặt cạnh nhau dòng in kết quả và câu hỏi tiếp theo. Chọn một con số rồi kiểm điều còn thiếu.',({a,pick})=>[
  pick(['Dòng kết quả','Câu hỏi','Giữ cả hai']),table([['Vị trí','Số đọc được'],['Dòng kết quả','75'],['Câu hỏi','48']],a===2?['1,1','2,1']:[(a+1)+',1']),'',
  ['Đây là số ở dòng in. Chưa đủ chứng cứ gọi nó là kết quả hiện hành.','Câu hỏi nêu 48. Không tự thay kết quả in bằng số này.','Nên ghi cả hai vị trí, cần đối chiếu phiên bản và phạm vi đếm trước khi dùng. Sai khác 27 chưa phải biến động theo thời gian.'][a]],raw(48,449))
 M(48,13,'nam','Tìm năm đi ngược xu hướng','Đổi trục từ số dòng sang phần trăm. Trượt đến năm có hiệu dương rồi đọc lại hai số nguồn.',({s,a,pick})=>{
  let y=s.y??2013,i=y-2008,x=old48[i],z=now48[i],d=z-x;
  return [range('y','Năm ghi trên dòng',y,2008,2018)+pick(['Số dòng','Phần trăm']),dot48(i,!!a),st(['Tr. 452',nf(x)],['Tr. 451',nf(z)],['Hiệu',(d>0?'+':'')+(a?pct(d/x,2):nf(d))]),
   'Lấy bản trang 451 trừ bản trang 452 tại cùng năm '+y+'. '+(d>0?'Duy nhất hàng này trong 11 hàng chung tăng. Phản ví dụ bác bỏ chữ “mọi”.':'Hàng này giảm. Hãy tìm một hàng tăng trước khi phát biểu cho cả bảng.'),
   'Mười một hàng chung đủ để so từng cặp trong phạm vi trích. Trang 451 có 22 hàng từ 2000 đến 2021, cộng được '+nf(sum(all48))+'. Những năm không hiện ở phần kia không được tự thay bằng số 0.']
 },raw(48,'451–452'))

 const shelf49=[['T1','Bản đồ'],['T2','Lịch sử bản đồ'],['T3','Đọc bản đồ'],['H1','Bản đồ'],['H2','Tập bản đồ']];
 covers[49]=()=>flow(['Bản đồ','Lịch sử bản đồ','Đọc bản đồ','Tập bản đồ'],['Chủ đề','Hình thức'],[[0,0],[0,1],[1,0],[2,0],[3,1]]);
 M(49,1,'he','Tổng này đếm cái gì?','Giữ lại riêng một từ điển rồi đọc đơn vị của con số.',({a,pick})=>[
  pick(['Cả hai','GO','SO']),cmp([['GO',a===2?0:43878],['SO',a===1?0:2354]],46232),
  st(['Mục được giữ',nf([46232,43878,2354][a])],['Số đối tượng có chú giải','Chưa biết']),
  'Phần bị ẩn không góp vào tổng đang xem. Số 2.354 của bản ở đây khác 2.359 trong ví dụ trang 429. Trước khi so phải kiểm thời điểm và phạm vi của từng công cụ.'],raw(49,453))
 M(49,3,'duoi','Số cuối có đủ để chọn đúng phiếu?','Bổ sung dần mã và tên hệ. Dòng nào cho phép kiểm định nghĩa trên trang 454?',({a,pick})=>[
  pick(['Đuôi 147','SO đầy đủ','GO đầy đủ']),table([['Ứng viên','Căn cứ trong đoạn in'],['SO:0000147','Có phiếu giải nghĩa'],['GO:2000147','Mã ví dụ, cần tra thêm']],a===0?['1,0','2,0']:[a+',0',a+',1']),'',
  ['Cả hai đuôi đều khớp. Trích các chữ số cuối để tìm không cho phép nhận hai mã là một.','Bản in giải thích exon dưới định danh này. Định nghĩa có phạm vi riêng.','Sự có mặt của mã trong một ví dụ không cung cấp định nghĩa. Đừng lấy nghĩa ở hệ bên cạnh điền vào.'][a]],raw(49,454))
 M(49,4,'cum','Một cụm dài bị mất từ nào?','Ghép lại tên của một khái niệm với X là đối tượng minh họa. Đổi chiều tác động rồi xem những phần nào vẫn giống nhau.',({a,b,pick,other})=>{
  let v=[['Điều hòa','',''],['Điều hòa','Biệt hóa','X'],['Điều hòa','Biệt hóa','X']][a],h=b?'âm':'dương';
  return [pick(['Chỉ động từ','Thêm quá trình','Đủ hướng'])+other(['Dương','Âm'],'Chiều giả định'),rr([['Vai trò',['Quan hệ','Hướng','Quá trình','Đối tượng'],sub],['Biết',[v[0],a===2?h:null,v[1]||null,v[2]||null],mint]]),'',
   a<2?'Dấu hỏi là phần tên chưa hiện. Hai hướng đều có thể phù hợp phần chữ còn lại. Tên của X không giải thích được toàn bộ mệnh đề.':'Đang nói đến điều hòa '+h+' sự biệt hóa của X. Cụm từ này nêu một quan hệ với quá trình. Cần đọc cả định nghĩa khi quyết định gán nhãn.']
 })
 const chain49=['sequence_feature','region','biological_region','transcript_region','exon'];
 M(49,6,'bac','Một dòng cách đích mấy bước?','Chọn một điểm trên đường in. Tách số mục khỏi số liên kết từ exon tới đó.',({s})=>{
  let k=s.k??4;
  return [range('k','Số cạnh đi lên',k,0,4),svg(257,times(5,i=>box(16+i*29,7+i*51,268,39,i>=4-k?mint:line,5,.23)+tx(29+i*29,32+i*51,chain49[i],i>=4-k?mint:sub,16,'start',540)+
   (i?edge([57+i*29,6+i*51],[57+i*29,-4+i*51],i>4-k?mint:sub,1.5,0):'')+(i===4-k?tx(537,32+i*51,'Điểm dừng',gold,15,'end',620):'')),
   'Từ exon qua '+k+' cạnh tới '+chain49[4-k]),st(['Bước',k],['Mục đã đi qua',k+1]),'Tính cả ô đầu và ô đích. Đường đang hiển thị không đủ để chứng minh từ điển chỉ có duy nhất một đường.']
 },raw(49,455))
 M(49,7,'con','Bảy hàng có cùng loại quan hệ?','Giữ nguyên bảy kết quả. Tách những dòng có quan hệ in trong ngoặc.',({a,pick})=>[
  pick(['Gộp danh sách','Đọc chữ trong ngoặc']),a?table([['Cách ghi','Số hàng'],['part_of','1'],['non_functional_homolog_of','2'],['Không thấy ghi như vậy','4']]):rr([['Hàng',seq(7),sub],['Hiện',Array(7).fill('✓'),gold]]),
  st(['Số hàng',7],['Có quan hệ nêu riêng',a?'3':'Cần đọc']),a?'Bốn dòng còn lại không vì thiếu phần ngoặc mà đã được xác minh đầy đủ. Cần kiểm quy ước hiển thị.':'Dòng con trong danh sách chỉ là vị trí đang hiện. Xem quan hệ để phân biệt loại, bộ phận và các nghĩa khác.'],raw(49,'454, 456'))
 M(49,8,'ban-do','Một truy vấn, hai hệ','Giữ hai chữ “bản đồ”. Chọn cách khớp rồi chọn phạm vi. Thử tìm lúc chỉ có một kết quả.',({a,b,pick,other})=>{
  let arr=shelf49.filter(([h,v])=>(!b||h.startsWith(b===1?'T':'H'))&&(!a||v.toLowerCase()==='bản đồ'));
  return [pick(['Có chứa','Trùng cả tên'])+other(['Hai hệ','Chủ đề','Hình thức'],'Phạm vi tìm'),table([['Mã','Hệ','Tên'],...arr.map(([m,v])=>[m,m[0]==='T'?'Chủ đề':'Hình thức',v])]),st(['Ứng viên',arr.length],['Tên khác nhau',uniq(arr.map(x=>x[1])).length]),
   b?'Tìm trong một hệ giải quyết được phần mơ hồ do hai từ điển dùng cùng tên. Trước khi chọn vẫn phải kiểm định nghĩa.':'Hai mã T1 và H1 cùng tên, khác vai trò. Một cuốn nói về bản đồ chưa chắc tự nó có hình thức bản đồ.']
 })
 M(49,9,'cat','Ảnh hai dòng có phải cả danh sách?','Đảo thứ tự tìm. Giữ năm kết quả ban đầu, nhưng chỉ chụp hai dòng đầu.',({a,pick})=>{
   let ds=shelf49.slice();if(a)ds.reverse();return [pick(['Xuôi','Ngược']),table([['Mã thấy','Tên'],...ds.slice(0,2)]),st(['Hàng thấy',2],['Tập gốc',5]),
    'Số hàng nhìn được không đổi. Những mã nằm trong ảnh đã đổi. Đừng dùng một phần kết quả để kết luận mã vắng khỏi toàn bộ từ điển.']
 })
 M(49,10,'ban','Mã giữ nguyên có đủ để lập lại kết quả?','Ba cuốn P có bản đồ, Q chỉ có sơ đồ, R có cả hai. Xét lại bằng một phiên bản khác của T1.',({a,pick})=>[
  pick(['Tháng 3','Tháng 9']),rr([['Cuốn',['P','Q','R'],sub],['Bản đồ',['Có','Vắng','Có'],gold],['Sơ đồ',['Vắng','Có','Có'],gold],['T1',['Có',a?'Loại':'Có','Có'],mint]]),st(['Mã','T1'],['Cuốn thỏa',a?2:3]),
  a?'Phiên bản mới yêu cầu có bản đồ. Q bị loại dù bản thân cuốn sách không thay đổi.':'Ở bản này, sơ đồ cũng đủ. Q được nhận. Giữ cả thời điểm và định nghĩa để người sau biết vì sao.'])

 function chooseC(n,k){if(k<0||k>n)return 0;let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return Math.round(z)}
 const count50=(x,K=5)=>chooseC(K,x)*chooseC(20-K,8-x),tail50=(x,K=5)=>sum(seq(K+1,0).slice(x).map(i=>count50(i,K)))/chooseC(20,8);
 const book50=(x=4)=>svg(197,tx(123,26,'8 cuốn chọn',gold,17)+tx(383,26,'12 cuốn còn lại',mint,17)+L(229,12,229,182,line,2)+
  times(20,i=>{let s=i<8,j=s?i:i-8,num=s?4:6,u=(s?27:244)+49*(j%num),v=49+68*Math.floor(j/num),c=s?gold:mint,m=j<(s?x:5-x);return box(u,v,38,51,c,4,m?.94:.08)+L(u+5,v+4,u+5,v+46,m?deep:line,1)+tx(u+21,v+31,m?'M':'·',m?deep:sub,17,'middle',600)}),x+' M trên kệ nhóm chọn. '+(5-x)+' M trên kệ còn lại.');
 covers[50]=()=>book50();
 M(50,2,'nhan','Nhãn được ghi và thuộc tính thật','Trong tám cuốn, bốn có M, hai đã kiểm không có. Hai cuốn cuối ban đầu chưa có phiếu. Thử mở thêm bằng chứng.',({s})=>{
   let k=s.k??0;
   return [range('k','Cuốn được xác nhận thêm là có M',k,0,2),rr([['Cuốn',seq(8),sub],['Phiếu',['M','M','M','M','–','–',k?'M':null,k===2?'M':null],v=>v==='M'?mint:sub]]),
    st(['Chắc chắn có',4+k],['Chưa rõ',2-k],['Cao nhất có thể',6]),'Dấu trừ là đã kiểm và loại, dấu hỏi là chưa biết. Đây là biến thể có thiếu dữ liệu. Trong bài tính bốn ô ở mục sau, mọi trạng thái đều đã biết.']
 })
 M(50,3,'bon-o','Dịch một cuốn giữa hai kệ','Trong 20 cuốn luôn có 5 M. Giữ tám chỗ trưng bày. Khi chuyển một cuốn M vào, một cuốn không M phải ra.',({s})=>{
  let i=s.i??4;return [range('i','M được trưng bày',i,0,5),book50(i)+table([['Kệ','M','Khác','Tổng'],['Chọn',i,8-i,8],['Còn lại',5-i,7+i,12],['Tổng',5,15,20]],['1,1']),st(['Quan sát',i],['Kỳ vọng',2],['Số lần',nf(i/2)]),'Nếu chọn đều tám trong hai mươi, trung bình có 8 × 5/20 = 2 cuốn M. Bốn ô bị ràng buộc bởi tổng hàng và tổng cột.']
 })
 M(50,4,'nen','Bốn trong tám so với ai?','Giữ nguyên tám cuốn đang chọn. Cả năm cuốn M đều nằm trong mỗi nền đang xét. Đổi phạm vi đủ điều kiện.',({a,pick})=>{
  let N=[20,10,9][a],t=40/N;
  return [pick(['Cả phòng','Một tủ','Gần cửa']),rings([4,8,'Trưng bày'],[5,N,'Đủ điều kiện']),st(['Kỳ vọng',nf(t)],['Quan sát chia kỳ vọng',nf(4/t,3)]),['Tỷ lệ ở kệ gấp đôi tỷ lệ cả phòng. Cần biết liệu mọi cuốn trong phòng có cơ hội hay không.','Nếu chỉ chiếc tủ này được mở, hai tỷ lệ bằng nhau.','Ở chín cuốn, tỷ lệ 5/9 cao hơn một nửa. Bốn có thể thấp hơn mốc dù cùng là bốn cuốn đã chọn.'][a]]
 })
 M(50,5,'co-may','2 và 11 có thể cùng đúng?','Phân biệt tỷ lệ trên cả nền với tỷ số có M trên không M ở phần chưa chọn.',({a,pick})=>[
  pick(['So với cả nền','So tỷ số chênh']),a?table([['Kệ','Có M / khác','Tỷ số'],['Đã chọn','4 / 4','1'],['Còn lại','1 / 11','0,0909…']]):table([['Phạm vi','Có M / tổng','Tỷ lệ'],['Đã chọn','4 / 8','50%'],['Tất cả','5 / 20','25%']]),
  st(['Chia hai dòng',a?'11':'2'],['Đại lượng',a?'Tỷ số chênh mẫu':'Số lần so với nền']),
  a?'(4/4) chia (1/11) bằng 11. Con số này không phải xác suất xuất hiện M, cũng không phải hệ số làm giàu của bảng bên.':'(4/8) chia (5/20) bằng 2. Mẫu số của mỗi tỷ lệ ở đây gồm cả M và không M.'])

 M(50,6,'duoi','Từ bốn trở lên gồm những cột nào?','Mỗi cách lấy tám cuốn từ 20 có cùng khả năng. So xác suất đúng x với xác suất từ x trở lên.',({s,a,pick})=>{
  let x=s.x??4,total=chooseC(20,8),d=seq(6,0).map(i=>count50(i)),y=a?d[x]:sum(d.slice(x)),incl=j=>a?j===x:j>=x;
  return [range('x','Số M quan tâm',x,0,5)+pick(['Từ x trở lên','Đúng x']),
   svg(191,L(17,142,543,142,sub)+times(6,i=>{
    let v=d[i],u=55+90*i,h=v*101/Math.max(...d),c=incl(i)?gold:sub;
    return box(u-27,142-h,54,h,c,1)+dot(u,142-h,2.5,c)+tx(u,132-h,nf(v),c,15)+tx(u,169,i,c,16)
   }),'Số nhóm theo x từ 0 đến 5 là '+d.join(', ')),st(['Số nhóm được tô',nf(y)],['Tất cả',nf(total)],['Xác suất',nf(y/total,6)]),
    x===4?(a?'Mỗi nhóm cần bốn trong năm cuốn M và bốn trong mười lăm cuốn khác.':'Có cả 6.825 nhóm đúng bốn lẫn 455 nhóm đủ năm. Đây là đuôi trên trong mô hình lấy đều, chưa kiểm được nguyên nhân.'):
    'Cột ghi số cách, đáy ghi số M. Xác suất là số nhóm thỏa chia cho tổng mọi nhóm. Dấu chấm giúp thấy cột rất thấp.']
 })
 M(50,7,'hai-truc','Một độ cao đọc ra hai đại lượng','Thử hai thước tuyến tính theo khung tr. 461. Kéo vạch ngang, không cần ước đoán nét gốc.',({s})=>{
  let p=s.p??50,y=204-1.5*p,vl=p*60,vr=20+.8*p;
  return [range('p','Độ cao tương đối',p,0,100,5,'%'),svg(250,tx(95,24,'Lượt trích dẫn',gold,16)+tx(449,24,'Độ đầy đủ',mint,16)+L(112,54,112,204,sub,2)+L(448,54,448,204,sub,2)+times(5,j=>{
   let z=204-37.5*j;return small(96,z+5,nf(1500*j),gold,'end')+small(462,z+5,(20+j*20)+'%',mint,'start')+L(110,z,450,z,line)})+L(112,y,448,y,ink,2,'5 3')+dot(112,y,5,gold)+dot(448,y,5,mint)+small(280,235,'Vạch mô phỏng, không gắn với năm cụ thể'),vl+' lượt ngang mức '+nf(vr)+'% trên trục phải'),
   st(['Trục trái',nf(vl)+' lượt'],['Trục phải',nf(vr)+'%']),'Trục phải không bắt đầu từ 0. Ở lưng chừng khung là 60%, không phải 50%. Nét giao nhau không có nghĩa hai đại lượng bằng nhau.']
 },raw(50,461))
 M(50,8,'nguong','0,02 điểm ở đâu làm đổi kết luận?','Bảy cuốn đầu có ba M. Một M ở gần ranh có 7,01 điểm, bên cạnh là cuốn khác có 7,00.',({a,b,pick,other})=>{
  let m=4-(!b&&a?1:0),e=(8+b)/4;
  return [pick(['Giữ 7,01','Giảm còn 6,99'])+other(['Lấy tám','Lấy chín'],'Số được chọn'),rr([['Hạng',['1–7','8','9'],sub],['Loại',['3 M',a?'Khác':'M',a?'M':'Khác'],gold],['Điểm',['Cao hơn',a?'7,00':'7,01',a?'6,99':'7,00'],sub],['Chọn',['Có','Có',b?'Có':'Không'],mint]]),st(['M được chọn',m],['Kỳ vọng',nf(e)],['Số lần',nf(m/e)]),b?'Cả hai cuốn sát ranh đều lọt. Đổi thứ tự của chúng không còn làm đổi số M.':'Hai điểm rất gần nhưng quy tắc chọn tám buộc một cuốn ở ngoài. Ghi cả khoảng cách đến ngưỡng.']
 })
 M(50,9,'xep','Hàng nào đáng chú ý hơn?','Hai nhãn M và H được xét trong cùng 20 cuốn. Đổi tiêu chí xếp và xem hàng nào đứng đầu.',({a,pick})=>{
  let v=[['M',4,2,tail50(4)],['H',2,2.5,tail50(2,2)]];
  v.sort((x,y)=>a===2?x[3]-y[3]:y[1+a]-x[1+a]);
  return [pick(['Nhiều trúng','Tỷ số lớn','p đuôi nhỏ']),table([['Nhãn','Trúng','Số lần','p một phía'],...v.map(([k,i,f,p])=>[k,i,nf(f,2),nf(p,4)])],['1,'+(a+1)]),st(['Đứng đầu',v[0][0]],['Trúng của H','2 trên 2']),
   'Trong mô hình rút đều, H có tỷ số lớn hơn vì kỳ vọng chỉ 0,8. Xác suất đuôi của H lại lớn hơn p của M. Cần nêu mục đích khi gọi một dòng là nổi bật.']
 })

 const score50=[[1,1,1,1,1],[0,0,0,0,0],[2,-2,2,-2,0],[5,0,0,0,0]];
 M(50,10,'giu-diem','Số 0 là đứng yên hay bù trừ?','Đặt hai nhóm cạnh nhau. Chuyển sang trị tuyệt đối rồi kiểm thông tin nào biến mất.',({a,pick})=>{
  let ds=score50.map(s=>a?s.map(Math.abs):s);
  return [pick(['Giữ dấu','Độ lớn']),table([['Nhóm','1','2','3','4','5','TB'],...ds.map((v,i)=>['MQRS'[i],...v,nf(avg(v))])],['3,6','4,6']),st(['R',nf(avg(ds[2]))],['S',nf(avg(ds[3]))]),
   a?'R có độ lớn trung bình 1,6 nhưng bỏ dấu đã làm mất chiều thay đổi. M và S có cùng trung bình dù cách phân bố khác nhau.':'R và Q cùng trung bình 0. Chỉ R có các thay đổi lớn bù nhau. Đây là minh họa cách gộp, chưa phải phép kiểm FCS.']
 })
 M(50,11,'nhieu','Giữ ngưỡng cho một hay cả họ?','Giả sử mọi giả thuyết gốc đúng. Để minh họa, các p độc lập và đều trên đoạn 0–1.',({s,a,pick})=>{
  let j=s.j??10,u=.05/(a?j:1),z=1-(1-u)**j;return [range('j','Số phép thử',j,1,40)+pick(['Mỗi phép 0,05','Chia đều 0,05']),cmp([['Ít nhất một',z*100],['Mốc 5%',5]],100,'%'),st(['Ngưỡng mỗi phép',nf(u,6)],['Có báo động sai',pct(z,2)]),
  'Xác suất minh họa bằng 1 trừ xác suất không có báo động nào. Cần giả định độc lập để nhân ở đây. Riêng chặn trên của Bonferroni dùng tổng các ngưỡng nên không đòi độc lập nếu p hợp lệ.']
 })
 M(50,12,'hai-phong','Hai phòng cùng thấp, gộp lại cao?','Nhóm tám cuốn ban đầu được thay bằng số liệu hai phòng. Giữ nguyên số trong mỗi phòng, đổi phép so.',({a,pick})=>{
  let d=[[31,40,40,50],[1,10,10,50],[32,50,50,100],[32,50,34,50]][a];
  return [pick(['Phòng A','Phòng B','Cả hai','Giữ tỷ trọng chọn']),rings([d[0],d[1],'Được chọn'],[d[2],d[3],a===3?'Mức kỳ vọng':'Nền chung']),st(['Quan sát',d[0]],['Kỳ vọng',nf(d[1]*d[2]/d[3])],['Chênh',nf(d[0]-d[1]*d[2]/d[3])]),
   ['A có 31 thay vì 32. Tỷ lệ chọn thấp hơn nền phòng A.','B có 1 thay vì 2. Tỷ lệ chọn thấp hơn nền phòng B.','Hai phòng có cùng số cuốn nhưng khác số được chọn. Nền chung cho kỳ vọng 25.','Giữ 40 chỗ A và 10 chỗ B. Kỳ vọng 40 × 0,8 + 10 × 0,2 = 34. Cùng 32 nhưng hiệu đổi dấu.'][a]]
 })

 M(42,11,'nhan-truc','Thưa nhãn có làm mất dữ liệu?','Thay khoảng cách ghi số ở đáy, rồi mới đổi số ô được gộp. Vẫn nhìn trọn dãy 12 ô.',({a,b,pick,other})=>{
  let k=b?3:1,ls=ch(qty,k).map(sum),d=[1,3,6][a];
  return [pick(['Mỗi vạch','Cách 3','Cách 6'],'Tần suất ghi số')+other(['Từng ô','Gộp ba ô'],'Dữ liệu'),
   svg(178,L(36,124,516,124,sub)+times(ls.length,i=>bar(36+40*k*i+3,124,40*k-6,77,ls[i]/6,mint)+tx(36+40*k*i+20*k,116-77*ls[i]/6,ls[i],mint,15))+times(13,i=>L(36+40*i,124,36+40*i,132,sub)+(i%d===0?small(36+40*i,153,i):'')),'Ghi số cách '+d+' vạch, '+ls.length+' cột.'),st(['Nhãn ở đáy',12/d+1],['Số cột dữ liệu',ls.length],['Tổng lượt',sum(ls)]),
   b?'Bây giờ một cột thay ba ô. Muốn tìm vị trí đỉnh bên trong nhóm phải lấy lại bảng chi tiết.':'Ẩn bớt số trên thước chỉ thay nhãn ở đây. Cả mười hai cột và số trong mỗi ô vẫn được giữ.']
 })
 const foldPic51=(j)=>svg(232,tx(22,28,'7 chia cho kỳ vọng',ink,17,'start',600)+L(46,185,517,185,sub)+L(46,47,46,185,sub)+
  path(arr(101,i=>[i?'L':'M',46+4.71*i,179-(7/(.075+i/10000)-82)*11].join(' ')).join(' '),mint,2.6)+
  L(46,179-6.01*11,517,179-6.01*11,gold,1.8,'5 3')+
  tx(506,100,'88,01',gold,16,'end',600)+small(48,210,'0,075')+small(281,210,'0,080')+small(512,210,'0,085')+
  dot(46+(j-7500)*.471,179-(7/(j/100000)-82)*11,6,gold)+tx(35,58,93,sub,14,'end')+tx(35,181,82,sub,14,'end'),
  'Kỳ vọng '+nf(j/100000,5)+' cho tỷ số '+nf(700000/j,4));
 covers[51]=()=>foldPic51(7954);
 M(51,3,'xuat-phat','Hai công cụ trả hai số','Giữ danh sách 8 cuốn có 4 M. Thử đổi một bên về cùng nền rồi so lại hai hệ số.',({a,pick})=>{
  let t=[20,10,20][a],v=[10,10,20][a];return [pick(['Hai nền ban đầu','Cùng tủ 10','Cùng phòng 20']),table([['Bên','M ở nền','Kỳ vọng','Số lần'],...[[t,'A'],[v,'B']].map(([k,n])=>[n,'5/'+k,40/k,k/10])]),st(['Số M đã chọn',4],['Hệ số trùng?',v===t?'Có':'Chưa']),
  'Chỉ được chọn nền phù hợp với cơ hội trưng bày. Ép hai bên dùng cùng mẫu số có thể làm kết quả giống nhau nhưng vẫn sai câu hỏi.']
 })
 M(51,4,'mau','“Đồng ý một nửa” theo hướng nào?','Giữ nguyên giao V và W. Đổi mẫu số mà không thêm hoặc bỏ một mã nào.',({a,pick})=>{
  let ls='TUVWXYZQ'.split(''),cap=[4,6,8][a];return [pick(['So với A','So với B','So với hợp']),rr([['Mã',ls,sub],['A',ls.map((x,i)=>i<4?'●':''),gold],['B',ls.map((x,i)=>i>=2?'●':''),mint],['Mẫu',ls.map((x,i)=>a===2||(!a?i<4:i>=2)?x:''),sky]]),st(['Số chung',2],['Mẫu',cap],['Tỷ lệ',pct(2/cap)]),
  'Hai trên '+cap+' cho '+pct(2/cap)+'. Giao chia hợp là chỉ số Jaccard. Hai cách chia theo A và B có hướng, nên đổi vai hai danh sách sẽ đổi ý nghĩa.']
 })
 M(51,5,'ten','Chữ nằm ở đâu trong tên?','Dùng từ khóa BA trên mười mã giả định. Ba tên cuối có BA ở giữa.',({a,pick})=>{
  let ls=['BA1','BA2','BA3','BA4','BA5','BA6','BA7','XBA','YBA','ZBA'],hit=ls.map(t=>a?t.startsWith('BA'):t.includes('BA'));
  return [pick(['Có chứa','Bắt đầu bằng']),rr([['Mã',ls,(v,i)=>hit[i]?gold:sub],['Giữ',hit.map(x=>x?'✓':''),mint]]),st(['Mã giữ',sum(hit)],['Loại',10-sum(hit)]),'Bài minh họa dùng tên mới để thử quy tắc. Trên danh sách in ở trang 468 hãy đếm lại theo đúng vị trí chuỗi, rồi kiểm xem bản thân quy tắc tìm chữ có đúng với nhóm bạn muốn hỏi không.']
 })
 M(51,6,'loc','Mười thẻ qua bốn bước','Dừng ở từng bước và đọc đơn vị cùng con số. Bốn cuốn có M chiếm bao nhiêu trong số sách phân biệt?',({a,pick})=>{
  let k=[10,9,8,4][a];
  return [pick(['Nộp','Ghép được','Bỏ lặp','Có M']),svg(110,times(10,i=>box(15+53*i,24,43,59,i<k?gold:line,5,i<k?.85:.4)+tx(36+53*i,60,i+1,i<k?deep:sub,16)),k+' vị trí đếm, số thứ tự không phải mã vật'),st(['Số đang đếm',k],['Đơn vị',['Dòng nộp','Dòng ghép','Cuốn','Cuốn có M'][a]]),
  'Các số trên thẻ chỉ là vị trí đếm ở từng bước. Trong 8 cuốn phân biệt, 4/8 có M. Đem 4 chia 10 sẽ đổi đơn vị từ cuốn về dòng đầu vào.']
 })

 const trio51=[[2687,8,1.28,6.25],[167,7,.08,88.01],[1557,7,.74,9.44],[99,4,.05,84.83],[101,4,.05,83.15]];
 M(51,7,'bang','Chia lại từ ô số hiện trên hình','Dùng số quan sát chia cho kỳ vọng được in. Hàng nào khớp số lần tới hai chữ số?',({a,pick})=>{
  let [r,o,e,f]=trio51[a];
  return [pick(trio51.map(([n])=>'REF '+nf(n)),'Hàng trong hình'),table([['REF','Trúng','Kỳ vọng in','Số lần in'],[nf(r),o,nf(e),nf(f)]]),
   st(['Chia từ ô in',nf(o/e,4)],['Số lần in',nf(f)],['Kỳ vọng thử',nf(o/f,6)]),
   (a?'Không trùng khi chỉ dùng các chữ số hiện trên màn hình. ':'Trùng cả ở phép chia đơn giản. ')+'Lấy '+o+' chia cho '+nf(f)+' cho một mẫu số khi làm tròn đến hai chữ số sẽ hiện '+nf(e)+'. Đây là một khả năng, chưa xác định được đầu vào chính xác.']
 },raw(51,469))
 M(51,8,'tron','Từ 0,08 đến 88,01','Kéo thật chậm quanh 0,07954. Thử xem có bao nhiêu mẫu số vẫn được in là 0,08.',({s})=>{
  let i=s.i??8000;
  return [range('i','Kỳ vọng × 100.000',i,7500,8499),foldPic51(i),st(['Kỳ vọng thử',f(i/100000,5)],['In hai chữ số','0,08'],['7 / kỳ vọng',f(700000/i,2)]),
   'Đặt 7.954 để thấy 88,01 sau làm tròn. Đặt 8.000 để thấy 87,50. Hai kỳ vọng đều hiện 0,08 theo quy tắc làm tròn gần nhất với nửa lên ở số dương.']
 },raw(51,469))
 M(51,8,'khong','Hai số 0 sau dấu phẩy','Thử chia ba trúng cho một kỳ vọng dương rất nhỏ. So với trường hợp mẫu số thực bằng 0.',({a,pick})=>{
  let v=[.004,.001,0][a];
  return [pick(['0,004','0,001','Đúng 0']),rr([['Kỳ vọng',[nf(v,3)],gold],['Hiển thị',['0,00'],mint]]),st(['Thương',v?nf(3/v):'Không xác định'],['Có thể in > 100?',v?'Có':'Không dùng phép chia']),
   v?'Kỳ vọng dương vẫn có thể hiện 0,00. Khi đầu ra chỉ ghi > 100, không biết thứ tự thật của các hàng đó.':'Nếu biết chắc mẫu số bằng 0 thì dừng phép chia. Phải kiểm nguồn và cách báo giá trị đặc biệt.']
 })
 M(51,9,'ho','Năm dòng nhìn thấy hay hàng nghìn phép?','Với p thô tự đặt bằng 0,00001, chọn số phép thử trong họ. Mức so sau hiệu chỉnh giữ ở 0,05.',({a,pick})=>{
  let m=[5,100,8723][a],p=.00001;return [pick(['5','100','8.723'],'Số phép giả định'),
   table([['So trên','Giá trị','Ngưỡng'],['p thô',nf(p,5),nf(.05/m,9)],['p Bonferroni',nf(p*m,5),'0,05']]),st(['Số phép',nf(m)],['Dưới ngưỡng?',p*m<.05?'Có':'Không']),
   'Hai dòng là hai cách so tương đương. Dùng một trong hai. Hình tr. 469 nêu số đếm 8.723, còn p trong bài thử này do BioAtlas đặt mới. Không lấy lại p đã hiệu chỉnh để nhân thêm.']
 })
 M(51,10,'thanh-vien','Cùng số trúng, trùng mấy cuốn?','Giữ mỗi nhóm ba cuốn. Thay những cuốn thuộc S rồi đếm phần giao.',({a,pick})=>{
  let d='ABCDEF'.split(''),r='ABC',q=['ABC','CDE','DEF'][a],g=d.filter(x=>q.includes(x)&&r.includes(x)).length;
  return [pick(['Trùng hết','Chung một','Rời nhau']),rr([['Mã',d,sub],['R',d.map(x=>r.includes(x)?x:''),gold],['S',d.map(x=>q.includes(x)?x:''),mint]]),st(['Chung',g],['Có ở ít nhất một nhóm',6-g]),'Nếu chỉ nhận hai tổng 3 và 3, không phân biệt được các trường hợp này. Những hàng giống nhau về số không nhất thiết là bằng chứng lặp lại hoặc độc lập.']
 })
 M(51,11,'mot','Mất một trúng ảnh hưởng đến đâu?','Phân biệt thay một cuốn trong nhóm chọn với sửa một nhãn vốn sai trong nguồn.',({a,pick})=>{
  let x=a?1:2,y=a?19:20,E=a===2?.9:1,F=a===2?9.5:10;
  return [pick(['Ban đầu','Đổi một cuốn','Sửa nhãn sai']),cmp([['Nhóm nhỏ',x/E],['Nhóm lớn',y/F]],2),st(['Nhóm nhỏ',x+' / '+nf(E)+' ≈ '+nf(x/E)],['Nhóm lớn',y+' / '+nf(F)+' = '+nf(y/F)]),
   ['Hệ số cùng là 2. Hai nhóm có số trúng và kỳ vọng rất khác nhau.','Giữ nền và kỳ vọng. Một đơn vị bằng một nửa số trúng ban đầu ở nhóm nhỏ.','Thay nhãn của một cuốn trong nhóm cũng làm thay đổi số có nhãn trong cả nền. Kỳ vọng phải tính lại.'][a]]
 })

 return {all,render,covers};
})();

// Đợt D. Các hình tính trực tiếp từ dữ kiện. Số nhỏ trong ô mô tả số đếm, không phải tần số tương đối.
const DV=(()=>{
 const all={},covers={};
 const M=(n,u,k,t,q,fn,src='Minh họa · BioAtlas')=>{let id='d'+n+'-'+k; if(all[id])throw Error(id);all[id]={n,u,t,q,fn,src}};
 const arr=(n,fn=i=>i)=>Array.from({length:n},(_,i)=>fn(i)),seq=(n,off=1)=>arr(n,i=>i+off),uniq=x=>[...new Set(x)];
 const st=(a,b,c)=>stat([a[0],a[1],a[2]||gold],[b[0],b[1],b[2]||mint],...c?[c]:[]);
 function render(id,s){
  const {t,q,fn,src}=all[id],a=s.a??0,b=s.b??0;
  const pick=(v,label='Chọn cách đọc')=>seg('a',v,a,label),other=(v,label='Chọn phép so')=>seg('b',v,b,label);
  const [control,body,result,note,more]=fn({s,a,b,pick,other});
  return `<div class="fig cfig dfig"><span class="micro">${src}</span><h2>${t}</h2><p class="ctry">${q}</p>${control}<div class="cview">${body}</div>${result}<p class="caption" aria-live="polite">${note}</p>${more?hold('Thử giải thích thêm',more):''}</div>`
 }
 const bar=(x,y,w,h,m,c=gold,al=1)=>box(x,y-h*m,w,h*m,c,2,al);
 const small=(x,y,t,c=sub,a='middle')=>tx(x,y,t,c,14,a,550);
 function col(y,label,ds,cap=0,c=gold,opt={}){
  const mx=cap||Math.max(...ds.filter(z=>z!==null),1),w=464/ds.length,h=opt.h||72,left=75;
  return L(left,y,left+464,y,sub)+L(left,y-h,left+464,y-h,line,1,'3 5')+tx(10,y-h/2+5,label,typeof c==='string'?c:ink,15,'start',700)+small(62,y+5,'0',sub,'end')+small(62,y-h+4,nf(mx),sub,'end')+
   times(ds.length,i=>{
    const x=left+i*w,v=ds[i],k=opt.lab?.[i]??i+1,clr=v==null?sub:opt.lit&&opt.lit(i)?sky:typeof c==='string'?c:c[i]||gold;
    if(v==null)return box(x+3,y-h,w-6,h,sub,3,.13)+tx(x+w/2,y-h/2+5,'?',sub,20)+(opt.hide?'':small(x+w/2,y+22,k));
    const dh=h*v/mx;
    return (opt.strip?box(x+1,y-h,w-2,h,line,1,.2):'')+box(x+w*.11,y-dh,w*.78,dh,clr,2,.88)+
      tx(x+w/2,y-dh-7,nf(v,2),ink,15,'middle',600)+(opt.hide?'':small(x+w/2,y+22,k,clr))
   })
 }
 const pan=(o,label)=>svg(o.length*122+27,o.map(([a,b,c,d,e],i)=>col(107+i*122,a,b,c,d,e)).join(''),label||o.map(([k,d])=>k+' · '+d.map(v=>v==null?'chưa biết':v).join(', ')).join('. '));
 // row() hiển thị một ô cho mỗi đơn vị, giá trị 0 khác hẳn vùng vắng dữ kiện.
 function row(y,label,vals,c=gold,warn=null,opt={}){
  let w=(opt.w||448)/vals.length,x=opt.x||90;
  return tx(x-11,y+6,label,sub,15,'end',550)+times(vals.length,i=>{
   let v=vals[i],l=x+i*w,m=typeof c==='function'?c(v,i):c,on=v!==''&&v!=null;
   return box(l+2,y-16,w-4,32,on?m:sub,4,on?.19:.05)+
    (warn&&warn(v,i)?L(l+3,y+16,l+w-3,y+16,m,2.8):'')+tx(l+w/2,y+6,v==null?'?':v,on?m:sub,15,'middle',650)
  })
 }
 const rr=(o,cap)=>svg(o.length*45+20,o.map((p,i)=>row(i*45+30,...p)).join(''),cap||o.map(([k,v])=>k+' '+v.join(', ')).join('. '));
 function ring(x,y,r,count,total,label,c){
  let len=Math.PI*2*r;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${line}" stroke-width="11"/><circle transform="rotate(-90 ${x} ${y})" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="butt" stroke-dasharray="${len*count/total} ${len}"/>`+tx(x,y+5,count+'/'+total,ink,19,'middle',650)+tx(x,y+r+31,label,c,16,'middle',550)
 }
 const rings=([i,n,x],[j,m,y])=>svg(168,ring(139,72,51,i,n,x,gold)+ring(418,72,51,j,m,y,mint),x+' '+i+'/'+n+'. '+y+' '+j+'/'+m);
 const cmp=(pairs,maxi,unit='')=>bars(pairs.map(([a,b],j)=>[a,b,[gold,mint,sky,red][j%4]]),maxi,unit);
 function edge(p,q,c=gold,thick=2,gap=18,gap2=gap){
  let [a,b]=p,[x,y]=q,v=x-a,w=y-b,u=Math.hypot(v,w);if(u===0)return '';
  v/=u;w/=u;x-=v*gap2;y-=w*gap2;
  return L(a+v*gap,b+w*gap,x,y,c,thick)+path('M'+(x-8*v+4*w)+' '+(y-8*w-4*v)+' L'+x+' '+y+' L'+(x-8*v-4*w)+' '+(y-8*w+4*v),c,thick)
 }
 function net(pos,edges,lit=[],clr=mint,chosen=null,caption='',height=225){
  let nodes=Object.keys(pos),ls=edges.map(([a,b,col],i)=>edge(pos[a],pos[b],col||(lit.includes(i)?clr:sub),lit.includes(i)?3.2:1.4,20)).join('');
  return svg(height,ls+nodes.map(k=>{
   const [x,y]=pos[k],on=chosen?.includes(k)??edges.some(([a,b],i)=>lit.includes(i)&&(a===k||b===k)),c=on?clr:ink;
   return dot(x,y,17,on?c:line)+dot(x,y,15,deep)+tx(x,y+5,k,c,15,'middle',700)
  }).join(''),caption||edges.map(([a,b])=>a+' → '+b).join(', '));
 }

 const raw=(n,p)=>'Đọc số · Handbook '+n+' · tr. '+p;
 const pct=(x,d=1)=>nf(100*x,d)+'%', sign=(x,d=2)=>x>0?'+'+nf(x,d):x<0?'−'+nf(-x,d):'0';
 const choose=(n,k)=>k<0||k>n?0:seq(Math.min(k,n-k)).reduce((x,i)=>x*(n+1-i)/i,1);
 const rnd=x=>Math.round(x*1e10)/1e10;
 const hyper=(N,K,n,t)=>seq(n+1,0).map(j=>choose(K,j)*choose(N-K,n-j)/choose(N,n));
 const tail=(N,K,n,t)=>sum(hyper(N,K,n,t).slice(t));
 const num=(q,d=2)=>nf(q,d);
 const note=(t,ma=ink)=>tx(280,28,t,ma,16,'middle',650);
 const chit=(x,y,w,h,m,c,al=.13,sz=16)=>box(x,y,w,h,c,5,al)+tx(x+w/2,y+h/2+6,m,c,sz,'middle',650);
 const pair=(q,x,y,z)=>[q,x,y,z];
 // Đoạn thẳng giữ cả dấu và mốc 0. Cột nhãn và trị số nằm riêng để không che trục.
 function signed(rows,limit,unit=''){
  let zero=302,w=142,sz=rows.length*42+45,scale=w/limit;
  return svg(sz,L(zero,15,zero,sz-30,sub,1.25,'3 3')+rows.map(([k,v,c],j)=>{
   let y=30+j*42;
   return tx(135,y+5,k,sub,15,'end')+box(160,y-10,284,20,sub,3,.09)+
    box(zero+Math.min(v,0)*scale,y-10,Math.abs(v)*scale,20,c||gold,3,.9)+(v===0?dot(zero,y,5,c||gold):'')+
    tx(463,y+6,sign(v)+unit,c||gold,16,'start',650)
  }).join('')+small(160,sz-7,'−'+nf(limit))+small(zero,sz-7,'0')+small(444,sz-7,'+'+nf(limit)),rows.map(([k,v])=>k+' '+sign(v)+unit).join(', '))
 }
 function bounds(lines,max,lo=0){
  let sx=x=>140+(x-lo)*310/(max-lo),h=lines.length*52+52;
  return svg(h,lines.map(([k,a,b,c=gold],i)=>{
   let y=30+i*52;
   return tx(120,y+6,k,sub,15,'end')+L(140,y,450,y,line,1.5)+L(sx(a),y,sx(b),y,c,5)+dot(sx(a),y,6,c)+dot(sx(b),y,6,c)+
    tx(550,y+6,a===b?nf(a):nf(a)+'…'+nf(b),c,15,'end',600)
  }).join('')+L(140,h-32,450,h-32,sub,1)+times(5,i=>small(140+i*77.5,h-11,nf(lo+(max-lo)*i/4,2))),lines.map(v=>v.slice(0,3).join(' ')).join('. '))
 }
 // Một ô là một lần quan sát. Dòng cuối không tự lấp đầy bằng số 0.
 function tiles(ds,width,alt){
  let g=Math.min(54,516/width),x0=280-g*width/2,ht=Math.min(g,44);
  return svg(26+ht*Math.ceil(ds.length/width),ds.map(([k,c,m],j)=>{
   let x=x0+g*(j%width),y=11+ht*Math.floor(j/width);
   return chit(x+2,y+1,g-4,ht-4,k,c||sub,c?.length?.19:.075,Math.min(16,g*.53))+(m?L(x+5,y+ht-3,x+g-5,y+ht-3,ink,2.5):'')
  }).join(''),alt)
 }
 function pop(now,base,alt){
  let y=now.map(([k,v])=>v),m=Math.max(base,...y);
  return bars(now.map(([k,v,c],i)=>[k,v,c||[gold,mint,sky,red][i%4]]),m||1,alt||'')
 }
 function deltaGraph(pairs,low,high,left='Trước',right='Sau',labels=true){
  let Y=v=>192-145*(v-low)/(high-low);
  return svg(245,small(142,24,left)+small(419,24,right)+[low,(low+high)/2,high].map(v=>L(131,Y(v),430,Y(v),line,1,'3 5')).join('')+pairs.map(([k,a,b,c],j)=>{
   let v=c||[gold,mint,sky,red][j%4];
   return L(142,Y(a),419,Y(b),v,2.5)+dot(142,Y(a),5,v)+dot(419,Y(b),5,v)+(labels?tx(127,Y(a)+5,k+'  '+nf(a),v,15,'end',650)+tx(435,Y(b)+5,nf(b),v,15,'start',650):'')
  }).join('')+small(280,229,'Cùng thang từ '+nf(low)+' đến '+nf(high)),pairs.map(([k,a,b])=>k+' '+a+' → '+b).join('. '))
 }
 function dist(ds,t,unit='lần',labels=null){
  let x=504/ds.length,top=Math.max(...ds),sz=ds.length<10?14:12;
  return svg(173,L(28,132,532,132,line,1)+ds.map((v,i)=>{
   let x0=28+i*x,y=132-92*v/top,c=i>=t?gold:sub;
   return box(x0+4,y,x-8,132-y,c,3,i>=t?.93:.45)+tx(x0+x/2,y-6,unit==='%'?pct(v,1):nf(v),ink,sz)+small(x0+x/2,154,labels?.[i]??i,c)
  }).join('')+(t<=ds.length?L(28+t*x,14,28+t*x,134,mint,1.7,'4 3'):''),ds.map((v,i)=>(labels?.[i]??i)+' có '+(unit==='%'?pct(v,2):nf(v)+' '+unit)).join(', '))
 }


 function shelf52(books=3,sel=2){
  const piece=(x,y,c,i)=>box(x,y,36,56,c,4,c===sub?.15:.21)+L(x+7,y+5,x+7,y+51,c,1.5)+box(x+13,y+12,18,3,c,1,.9)+tx(x+21,y+41,i,c,15,'middle',650);
  return svg(210,tx(13,54,'Trên giá',ink,16,'start')+tx(13,159,'Trên bàn',ink,16,'start')+
   times(8,i=>piece(104+55*i,18,i<books?gold:sub,i+1))+L(94,79,542,79,line,4)+
   times(3,i=>{let k=i<sel?i:books+i-sel,x=175+92*i;
    return path('M'+(122+55*k)+' 85 Q'+(x+18)+' 100 '+(x+18)+' 122',i<sel?gold:sub,1.4,'none','4 4')+piece(x,129,i<sel?gold:sub,k+1)
   })+L(116,190,461,190,line,4),books+' trong 8 cuốn trên giá là sách tranh. Bàn có '+sel+' trong 3.')
 }
 covers[52]=()=>shelf52();
 M(52,1,'gia','Chiếc bàn và giá sách','Ba chỗ trên bàn không đổi. Chọn số cuốn tranh rồi thử đọc cả hai mẫu số.',({s})=>{
  let k=s.k??2;
  return [range('k','Sách tranh trên bàn',k,0,3),shelf52(3,k),st(['Trên bàn',k+'/3'],['Trên giá','3/8'],['So với giá',nf(8*k/9)+' lần']),k>=2?'Sách tranh chiếm phần lớn hơn trên bàn. Chưa biết cô giáo chọn bằng cách nào.':'Bàn có tỷ lệ tranh thấp hơn giá. Các số trên gáy là mã cuốn, không phải số lượng.']
 })
 M(52,2,'phieu','Một thẻ đi tới mấy dòng?','Giữ thẻ A ở bên trái. Thêm lần ghi nhận rồi đếm số chủ đề mới.',({a,pick})=>{
  let l=['Tranh','Biển','Thiếu nhi'],ids=[[0],[0,1,2],[0,1,2,1]][a];
  return [pick(['Một dòng','Ba nhãn','Ghi Biển lần nữa']),flow(['Thẻ A'],ids.map(i=>l[i]),ids.map((v,i)=>[0,i])),st(['Thẻ',1],['Dòng',ids.length],['Chủ đề',uniq(ids).length]),a===2?'Dòng mới ghi lại một quan hệ đã có. Muốn kiểm nguồn bằng chứng thì vẫn phải giữ phiếu gốc.':'Mỗi dòng nối một đối tượng và một nhãn. Đếm bên nào tùy câu hỏi.']
 })
 M(52,3,'nen','Cố định bàn, đổi giá','Giữ hai cuốn tranh và một cuốn thường trên bàn. Tìm hai giá liên tiếp cho kết luận trái chiều.',({s})=>{
  let k=s.k??3,E=3*k/8;
  return [range('k','Số cuốn tranh trong tám cuốn',k,2,7),shelf52(k),st(['Đã thấy',2],['Kỳ vọng',nf(E,3)],['Chênh lệch',sign(2-E,3)]),
   'Mỗi cuốn có cơ hội 3/8 khi bốc đều. Với '+k+' cuốn tranh, trung bình có '+nf(E,3)+' cuốn. Hai nằm '+(E<2?'trên':'dưới')+' mức đó.','Thử bước từ năm lên sáu. Câu chuyện về những gì nằm trên bàn không hề đổi.']
 })
 M(52,4,'loai','67 có cho phép đi ngược về đầu?','Bật hai lịch sử cùng phù hợp với dòng cuối ở trang 473.',({a,pick})=>{
  let ds=a?[80,72,67]:[67,67,67];
  return [pick(['Lịch sử A','Lịch sử B']),pop([['Dòng nhận',ds[0]],['Định danh',ds[1]],['Chú giải',67]],80),st(['Dòng bớt',ds[0]-ds[1]],['Chưa chú giải',ds[1]-67]),'Ở đây đã đặt giả thiết '+(a?'tám dòng lặp và năm mã chưa có chú giải.':'mọi dòng đều có một mã riêng và có chú giải.')+' Số 67 đứng một mình chưa chọn được lịch sử nào.']
 })
 M(52,5,'phan','Giữ số trúng, đổi nền','So bốn dòng trên hình. Mẫu số của danh sách và mẫu số của nền đứng yên.',({a,pick})=>{
  let [x,k]=[[13,119],[13,130],[11,86],[11,86]][a],E=67*k/35008;
  return [pick(['Hàng 1','Hàng 2','Hàng 3','Hàng 4']),rings([x,67,'Danh sách'],[k,35008,'Nền']),st(['Tỷ lệ trái',pct(x/67,2)],['Tỷ lệ phải',pct(k/35008,3)],['Gấp',nf(x/E)+' lần']),
   'Nếu lấy tỷ lệ phải làm chuẩn, trong 67 chờ khoảng '+nf(E,4)+' trường hợp. '+(a<2?'Cùng 13, hàng có nền ít gặp hơn sẽ có tỷ số lớn hơn.':'Hai hàng cuối có cùng tỷ số. Ta chưa so được tên từng thành viên.'),'Vòng bên phải mỏng tới mức gần như biến mất. Hãy dùng hai phân số ở giữa để tính, đừng ước bằng bề dày.']
 },raw(52,473))
 M(52,6,'gop','Tám cuốn có tính ba cuốn đã chọn?','Hai cách hiểu cho hai bảng. Phần vàng là khả năng có từ hai tranh trở lên khi bốc đều ba cuốn.',({a,pick})=>{
  let N=a?11:8,K=a?5:3,ds=seq(4,0).map(j=>choose(K,j)*choose(N-K,3-j)),top=sum(ds.slice(2)),total=sum(ds);
  return [pick(['Tám đã gồm ba','Tám đứng riêng']),dist(ds,2,'cách'),st(['Toàn bộ',K+'/'+N],['Thuận lợi',top+'/'+total],['Đuôi phải',pct(top/total,2)]),
   'Trong '+N+' cuốn có '+K+' cuốn tranh. Đếm cả '+ds[2]+' cách có hai và '+ds[3]+' cách có ba. Chỉ xét một phía như câu hỏi đã đặt.']
 })
 M(52,7,'fdr','Lấy trung bình ở đâu?','Giả sử ba kết cục đồng khả năng. Một kết cục không báo mục nào. Đừng chia cho 0.',({a,pick})=>{
  let z=a? (1/2+1/8)/3:2/10;
  return [pick(['Gộp mọi mục','Mỗi lần một phần']),rr([['Lần',['A','B','C'],sub],['Báo',[2,8,0]],['Sai',[1,1,0],red],['Phần sai',['1/2','1/8','0'],mint]]),st(['Phép tính',a?'5/24':'2/10'],['Kết quả',pct(z,2)]),a?'Đặt phần sai của lần không báo mục nào bằng 0. Lấy trung bình ba phần sai với trọng số bằng nhau mới là FDR trong thí dụ.':'Hai mục sai trên mười mục được báo. Lần B đóng góp nhiều mục hơn A. Đây là tỷ lệ khi gộp.']
 })

 M(52,8,'trang','Hai trang đặt cạnh nhau','Chọn bằng tên miền của GO trước khi ghép số vào một câu.',({a,pick})=>{
  let k=a?'Chức năng phân tử':'Quá trình sinh học';
  return [pick(['Bảng tr. 473','Sơ đồ tr. 474']),svg(147,note(k)+chit(30,53,227,54,a?'Gắn kết':'Co cơ',gold)+chit(300,53,227,54,a?'52 trên 67':'13 trên 67',mint)+L(257,80,300,80,sub,1.5)+small(280,136,a?'MF · khả năng thực hiện một chức năng':'BP · quá trình có sự tham gia của nhiều hoạt động'),k),
    st(['Trang',a?474:473],['Nền',a?'10.445 / 35.008':'119 / 35.008']),
    a?'Trang sau minh họa chức năng phân tử. Một ô màu đỏ ở đây không chỉ ngược vào hàng co cơ.':'Đọc tên thuật ngữ và chữ P. Dùng đúng hàng nếu muốn trích số về quá trình này.']
 },raw(52,'473–474'))
 M(52,9,'lon','Nhiều nhất theo thước nào?','Đọc ba ô có nhãn gắn kết. Đổi đại lượng trên trục ngang.',({a,pick})=>{
  let ds=[['Gắn kết',52,10445],['Gắn protein',37,5368],['Gắn actin',10,277]],d=ds.map(([k,x,y])=>[k,a?x*35008/(67*y):x]);
  return [pick(['Số mã','Số lần so nền']),pop(d,a?20:67,a?'×':''),st(['Cao nhất',a?'Gắn actin':'Gắn kết'],['Đơn vị',a?'Lần':'Mã']),a?'Chỉ 10 mã nhưng nhãn này cũng rất hiếm trong nền. Xếp theo mức vượt nền khác xếp theo độ bao phủ.':'52 trên 67 là bao phủ nhiều nhất trong ba hàng. Chưa xét nhãn phổ biến đến đâu trong nền.']
 },raw(52,474))
 M(52,10,'con','Hai nhãn giao nhau ở đâu?','Hàng trên có chín dấu, hàng dưới có mười. Giả sử ta biết chín mã của nhãn hẹp cùng nằm trong cả hai hàng.',({a,pick})=>{
  let v=a?8:9;
  return [pick(['Giữ đúng bao hàm','Thử phá một cặp']),rr([['Trên',seq(11).map(i=>i<=9?i:'')],['Dưới',seq(11).map(i=>i<=v||i>9&&i<=19-v?i:''),mint],['Hẹp',seq(11).map(i=>i<=9?i:''),sky]]),st(['Chung',v],['Đủ cho 9 mã?',a?'Không':'Có']),a?'Hai bên vẫn có chín và mười dấu. Nhưng một mã của nhãn hẹp đã vắng ở hàng dưới. Điều này bác bỏ giả thiết bao hàm trên các mã tự đặt.':'Giao có tối đa chín. Nếu quan hệ và quy tắc gán bảo đảm bao hàm cả chín thì giao có đúng chín. Các số cột chỉ là ví dụ.']
 })
 M(52,11,'cap','Đếm dòng hay đếm cặp?','Giữ nguyên cả năm dòng. Đổi thứ mà bạn muốn đếm.',({a,pick})=>{
  let cols=[['A','A','A','B','C'],['Tranh','Biển','Biển','Biển','Thơ']],z=[1,2,3,4,5].map((v,i)=>a===0?v:a===1?cols[0][i]+cols[1][i]:cols[0][i]);
  return [pick(['Dòng','Cặp thẻ và nhãn','Thẻ']),rr([['Thẻ',cols[0],gold],['Nhãn',cols[1],mint],['Đếm',z.map((v,i)=>z.indexOf(v)===i?1:'·'),sky]]),st(['Dòng gốc',5],['Số đếm',uniq(z).length]),['Từng dòng là một ghi nhận.','A với Biển được lặp một lần. Thẻ B với Biển là một cặp riêng.','Thẻ A có ba dòng nhưng vẫn chỉ là một thẻ.'][a]]
 })
 M(52,12,'kiem','Cần giữ cột nào khi trích báo cáo?','Thử che một cột rồi quyết định còn nói được gì.',({a,pick})=>{
  let v=[[13,67,119,'?'],[13,67,'?',35008],[13,67,119,35008]][a];
  return [pick(['Thiếu cỡ nền','Thiếu số có nhãn','Giữ đủ bốn ô']),rr([['Đại lượng',['Trúng','Tổng'],sub],['Chọn',v.slice(0,2)],['Nền',v.slice(2),mint]]),st(['Danh sách','13/67'],['Tỷ số',a===2?'57,08×':'Còn thiếu']),a===2?'Đã tính được mức vượt nền. Tên nhãn, tập đủ điều kiện và họ phép thử vẫn cần để diễn giải.':'Đọc được 13 trên 67, chưa có đủ tỷ lệ bên phải để so.']
 },raw(52,473))


 const a53=[1,2,3,7,9,11,14,17,18,24,25,26,27,28,30,32,34,35,37,42,43,44,46],b53=a53.filter(x=>![9,34,35,42].includes(x));
 const c53=[1,2,3,11,19,27,31,32,34,41,42,43,51],fixed53=[['4',[24,27]],['5',[24,27]],['7',[2,3]]];
 function mesh53(pairs,at=0,mask=false){
  let st=at?1+9*(at-1):1,cols=at?9:54,w=458/cols,h=30+pairs.length*40+25;
  let obj=tx(63,21,'Hàng',sub,15,'end',600)+times(cols,i=>{
    let v=st+i,x=80+(i+.5)*w;return at||v===1||v%9===0?tx(x,21,v,sub,15):''
  });
  for (let j=0;j<pairs.length;j++){
   let [k,d]=pairs[j],c=[gold,mint,sky][j],y=31+j*40;
   obj+=tx(61,y+20,k,c,17,'end',650);
   obj+=times(cols,i=>{
    let v=st+i,filled=d.includes(v)&&!mask,x=80+i*w;
    return box(x,y,w-(at?4:1),28,filled?c:sub,at?3:1,filled?(at?.23:.99):.13)+(at?tx(x+w/2-2,y+19,filled?'●':mask?'?':'·',filled?c:sub,16):'')
   })
  }
  obj+=small(307,h-4,mask?'Chỉ giữ số đếm':at?'Cột '+st+' đến '+(st+8)+'   ·   dấu tròn là có ký hiệu':'Mỗi vạch màu là một vị trí có ký hiệu');
  return svg(h,obj,pairs.map(([k,d])=>k+': '+(mask?d.length:d.filter(x=>x>=st&&x<st+cols).join(', ')||'trống')).join('. '))
 }
 covers[53]=()=>mesh53(fixed53);
 M(53,1,'moi','Sáu lượt, mấy học sinh?','Đổi cách ba câu lạc bộ dùng chung người, vẫn giữ mỗi nơi đúng hai thành viên.',({a,pick})=>{
  let z=[[['A','B'],['A','B'],['A','B']],[['A','B'],['A','B'],['C','D']],[['A','B'],['C','D'],['E','F']]][a],ids=uniq(z.flat());
  return [pick(['Cùng cặp','Hai cặp','Ba cặp rời']),rr(z.map((x,i)=>['CLB '+(i+1),x,[gold,mint,sky][i]])),st(['Lượt ghi danh',6],['Giấy mời',ids.length]),'Chỉ in cho '+ids.join(', ')+'. Khi không có tên, hai đầu còn có thể là 2 và 6.']
 })
 M(53,2,'top','Cắt ở người thứ hai','Chọn cách xếp. Đặc biệt chú ý hai người cùng có bảy buổi.',({s,a,pick})=>{
  let v=[['A','B','C','D','E'],['D','E','C','A','B'],['D','C','E','A','B']][a],n=s.k??2,r=v.slice(0,n),yes=c=>'DE'.includes(c),c=v=>yes(v)?mint:sub;
  return [pick(['Theo tên','E trước C','C trước E'])+range('k','Số tên giữ',n,1,5),rr([['Bạn',v,c,(v,i)=>i<n],['Buổi',v.map(t=>({A:4,B:2,C:7,D:9,E:7})[t]),(x,j)=>c(v[j])],['Giữ',v.map((x,i)=>i<n?x:''),gold]]),st(['Trong '+n+' tên',r.filter(yes).length],['Cả lớp',2]),'D và E thuộc đội vẽ. '+(n===2?'Cắt ở vị trí hai khiến cách gỡ hòa giữa C và E có thể đổi câu trả lời.':'Thử giữ hai tên để nhìn tác động của chỗ đồng hạng.')]
 })
 M(53,3,'mau','Hai cách hỏi trên cùng phần giao','Đọc hai hàng đầu và thử đổi mẫu số. Cả hai bên đều giữ nguyên các phần giao.',({a,pick})=>{
  let y=[23,19],den=a?[2989,2410]:[54,54],vals=y.map((x,i)=>100*x/den[i]),mx=a?1:50;
  return [pick(['Trong 54','Trong mỗi nhóm']),svg(134,vals.map((v,i)=>{let yy=35+i*48,c=i?mint:gold;return tx(115,yy,y[i]+' / '+nf(den[i]),c,17,'end')+box(130,yy-19,298,21,paper)+box(130,yy-19,298*v/mx,21,c)+tx(448,yy,f(v,3)+'%',c,18,'start',650)}).join('')+small(279,125,'Mỗi thanh dài trọn khung là '+mx+'%'),vals.map(x=>nf(x,3)+'%').join(', ')),st(['Tử số','23 và 19'],['Lớn hơn',a?'Hàng 2':'Hàng 1']),a?'19/2.410 nhỉnh hơn 23/2.989. Trục của hình này chỉ tới 1%.':'Cùng chia cho 54, hàng có 23 thành viên chung đứng trước. Trục tới 50%.']
 },raw(53,478))
 M(53,4,'cot','Một dấu, một vị trí','Chọn hai hàng. Kéo đến nhóm cột 1–9 hoặc 19–27 để soi từng vị trí. Ở 0, xem toàn bộ 54 cột.',({s,a,pick})=>{
  let p=[fixed53.slice(0,2),[fixed53[0],fixed53[2]],[['1',a53],['2',b53]]][a],at=s.k??0,x=p[0][1],y=p[1][1],over=x.filter(v=>y.includes(v)).length;
  return [pick(['4 và 5','4 và 7','1 và 2'])+range('k','Nhóm 9 cột · 0 là toàn cảnh',at,0,6),mesh53(p,at),st(['Chung cả lưới',over],['Có ở ít nhất một',uniq(x.concat(y)).length]),['Hai hàng trùng ở 24 và 27. Nhóm 3 phóng hai cột này.','Hàng 7 có dấu ở 2 và 3, hàng 4 có dấu ở 24 và 27. Không có vị trí chung.','Hàng đầu có thêm dấu ở cột 9, 34, 35, 42. Không có vị trí ngược lại.'][a]+' Hai số trên luôn tính cả lưới.']
 },raw(53,478))
 M(53,5,'giao','Dời những ô trống','Mỗi hàng dùng cùng 54 cột. Kéo để thay đổi số vị trí chung mà không thay đổi hai tổng.',({s})=>{
  let n=s.k??43,x=seq(49),z=[...seq(n),...seq(48-n,50)];
  return [range('k','Số vị trí chung',n,43,48),mesh53([['49',x],['48',z]]),st(['Chỉ hàng 49',49-n],['Chỉ hàng 48',48-n],['Cả hai trống',n-43,sky]),'Lưới tự dựng, đã dồn hàng đầu sang trái. '+(n===43?'Năm dấu của hàng dưới ở ngoài hàng trên, vừa hết chỗ.':n===48?'Toàn bộ 48 dấu của hàng dưới nằm trong hàng trên, đúng cỡ giao đọc được từ sách.':'Cả hai tổng vẫn đúng, chưa xác định vị trí thực khi thiếu lưới.')]
 })
 M(53,6,'trung','Trùng trong danh sách, khác ở bên ngoài','So hai hàng cùng có 13 cột. Hình bên ngoài chỉ cho biết kích thước, không xếp các đối tượng chưa thấy vào cùng cột.',({a,pick})=>{
  return [pick(['Trong 54','Ngoài 54','Cả nhóm']),!a?mesh53([['510',c53],['505',c53]]):pop([['Trên',a===1?497:510],['Dưới',a===1?492:505]],510),st(['Chung đã thấy',13],['Phần riêng tối thiểu',5]),!a?'Hai hàng cùng có 13 dấu ở đúng các vị trí ấy. Jaccard trong 54 bằng 1.':'Hai nhóm đầy đủ khác nhau ít nhất năm đối tượng. Không biết chính xác phần giao ở ngoài danh sách.']
 },raw(53,478))

 M(53,7,'an','Ẩn ô hay không có ai?','So hai tháng với cùng tỷ lệ tham gia. Xem số đếm và xem bảng hiển thị theo hai bộ quy tắc.',({a,pick})=>{
  let v=a===1?['Ẩn','Hiện']:a===2?['Hiện','Hiện']:['5/50','10/100'];
  return [pick(['Đếm người','p dưới 0,05','p dưới 0,10']),rr([['Tháng',['Ba','Tư'],sky],['p',['0,08','0,03'],sub],['Ô',v,x=>x==='Ẩn'?sub:gold]]),st(['Tháng ba','10%'],['Tháng tư','10%']),a===1?'Tháng ba bị ẩn theo quy tắc đã chọn. Tỷ lệ tham gia vẫn là 10%.':'Số p ở đây là giả định. Đây là hai kết quả riêng, chưa có phép kiểm chênh lệch giữa hai tháng.']
 })
 M(53,8,'ten','Năm phiếu có tạo ra năm người?','Thử quyết định tên Minh là ai. Dấu hỏi của Bình vẫn được giữ.',({a,pick})=>{
  let b=['02 / 03','02','03'][a];
  return [pick(['Để mở','Minh là H02','Minh là H03']),rr([['Tên',['An','N. An','Minh','Thu','Bình'],ink],['Mã H',['01','01',b,'04',null],(v,i)=>i===2?sky:i<2?gold:mint]]),st(['Mã ứng viên hoặc chắc',a?3:4],['Mã đã xác nhận',a?3:2]),'Hai cách ghi của An đã cùng trỏ tới H01. '+(!a?'Chỉ H01 và H04 đã được ghép chắc.':'Tên Minh đã xác định. Bình vẫn có thể chỉ người cũ hoặc thêm một người mới.')]
 })
 M(53,9,'day','Giữ thay đổi, bỏ độ cao','Hai dãy ở hai mức khác nhau. Thử thay giá trị mỗi thời điểm bằng chênh lệch với lần trước.',({a,pick})=>{
  let u=a?[1,1]:[1,2,3],v=a?[1,1]:[101,102,103];
  return [pick(['Số từng lần','Bước thay đổi']),rr([['A',u,gold],['B',v,mint]]),st(['Mức cách ban đầu',100],['Số bước bằng nhau','2/2']),a?'Mỗi dãy có hai bước tăng đúng một. Hai dòng thay đổi đã mất dấu mốc xuất phát.':'Hàng B luôn cao hơn 100. Chỉ cần giữ bước thay đổi, ta sẽ không còn thấy khoảng cách ấy.']
 })
 M(53,10,'bien','Chỉ khác ở dấu bằng','Để hai đội ở 80 điểm có cùng nhãn hoặc không, rồi thử hai quy tắc nhận.',({a,b,pick,other})=>{
  let scores=[82,80,80,81,79],has=[1,1-b,1-b,0,0],ok=i=>scores[i]>(a?80:79),N=scores.filter((v,i)=>ok(i)).length,u=sum(has.filter((x,i)=>ok(i)));
  return [pick(['Từ 80','Trên 80'])+other(['Ở 80 có nhãn','Ở 80 không có']),rr([['Điểm',scores,(v,i)=>ok(i)?mint:sub,(_,i)=>ok(i)],['Tranh',has.map(x=>x?'Có':'–'),gold],['Giữ',scores.map((v,i)=>ok(i)?'✓':'–'),mint]]),st(['Đội có nhãn',u+'/'+N],['Tỷ lệ',pct(u/N)]),b?'Hai đội ở biên đều không có nhãn. Bỏ đi làm tỷ lệ tăng từ 25% lên 50%.':'Hai đội ở biên đều mang nhãn. Bỏ đi làm tỷ lệ giảm từ 75% còn 50%.']
 })
 M(53,11,'cat','Chỉ một phần bảng lọt vào khung','Đổi cả số cột và số hàng đang hiện trong ví dụ trường học. Đếm số ô bằng tích của hàng và cột.',({s,a,pick})=>{
  let h=s.k??10,w=a?8:4;
  let art=svg(201,times(40,j=>times(8,i=>box(24+i*29,12+j*4.52,26,3.6,j<h&&i<w?gold:sub,0,j<h&&i<w?.95:.17)))+tx(399,73,h+' / 40 hàng',ink,21)+tx(399,110,w+' / 8 cột',ink,21)+tx(399,150,h*w+' ô trong 320',gold,18),'Đang xem '+h+' hàng và '+w+' cột.');
  return [pick(['Bốn cột','Tám cột'])+range('k','Hàng đang hiện',h,1,40),art,st(['Tỷ lệ hàng',pct(h/40)],['Tỷ lệ ô',pct(h*w/320,2)]),'Giữ mọi hàng vẫn có thể bỏ mất một nửa thông tin theo cột. Số ô nhìn thấy chưa cho biết số phép kiểm đã làm.']
 })
 M(53,12,'kiem','Chép lệch một ô','Giữ hàng 4 và thử đẩy dấu thứ hai của hàng 5 sang phải đúng một ô.',({a,pick})=>{
  let z=a?[24,28]:[24,27];
  return [pick(['Đúng hình in','Giả sử lệch']),mesh53([fixed53[0],['5',z]],3),st(['Tổng từng hàng','2 và 2'],['Giao',a?1:2],['Jaccard',a?'1/3':'1',sky]),a?'Tổng cả hai hàng vẫn đúng. Một cột chung trong ba cột có dấu khiến chỉ số còn 1/3.':'Hai dấu cùng ở cột 24 và 27. Chỉ số bằng một trong phạm vi 54 cột.']
 })


 const links55='XS SG SO GC GQ OQ CI QI QB IA AR BR'.split(' ');
 const plane55={X:[37,116],S:[111,116],G:[194,64],O:[194,166],C:[278,51],Q:[278,141],I:[354,62],B:[433,156],A:[433,53],R:[521,109]};
 function paths55(start='X',links=links55){
  if(start==='R')return ['R'];
  return links.filter(t=>t[0]===start).flatMap(t=>paths55(t[1],links).map(p=>start+p));
 }
 function plot55(links,paths,caption,extra={}){
  let group=links.map((e,i)=>paths.some(p=>p.includes(e))?i:-1).filter(x=>x>=0);
  return net({...plane55,...extra},links.map(x=>x.split('')),group,mint,null,caption)
 }
 covers[55]=()=>plot55(links55,['XSGQBR','XSOQIAR'],'Từ X tới R. Hai lối được tô cần năm hoặc sáu cạnh.');
 M(55,1,'kho','Ba câu hỏi về một tấm áp phích','Chỉ nhìn quan hệ giữa hai nhãn, ta đếm được gì trong kho?',({a,pick})=>{
  let t=['Phân loại','Có ghi nhận','Tỷ lệ'][a],ls=[['Áp phích','Ấn phẩm'],['Phiếu 407','Áp phích'],['Phòng 4/5','Kho 10/50']][a];
  return [pick(['Từ điển','Ghi trên thẻ','Kiểm kê']),svg(132,chit(20,35,172,61,ls[0],gold)+chit(366,35,172,61,ls[1],mint)+tx(279,55,['là một loại','mang nhãn','so với'][a],sub,16)+edge([174,78],[384,78],sub,1.5,22,25),ls.join(' và ')),st(['Điều đã biết',t],['Một nhãn cụ thể',a? 'Có ghi':'Chưa biết']),['Từ điển cho quan hệ giữa hai khái niệm. Có thể trong kho chưa có tấm nào.','Phiếu 407 cho biết ít nhất một hiện vật đã mang nhãn. Chưa có tỷ lệ.','Có bảng kiểm kê thì bắt đầu so được mức phổ biến. Phần được trưng bày có thể đã qua lựa chọn.'][a]]
 })
 M(55,2,'cat','Khi chỉ quan tâm đến lối đi lên','Thử giữ nút X cùng những ô đến được theo chiều mũi tên.',({a,pick})=>{
  let labels=a?{}:{U:[38,27],V:[37,205],T:[105,25]};
  let links=a?links55:links55.concat(['UX','VX','TX']);
  return [pick(['Thêm ba nút','Chỉ giữ từ X']),plot55(links,['XSGCIAR','XSGQBR','XSOQIAR','XSOQBR'],'Lát cắt mười nút và ba nút phụ minh họa.',labels),st(['Nút đang thấy',a?10:13],['Đường X đến R',5]),'U, V và T là ký hiệu minh họa cho ba nút dẫn vào X. Chúng không nằm trên đường rời X đến R. Ẩn chúng không xóa quan hệ trong từ điển.']
 })
 M(55,3,'lan','Lần từng lối từ X về R','Mũi tên chỉ chiều về gốc. Kéo để thử hết năm đường. Đếm số mũi tên của đường sáng.',({s})=>{
  let all=paths55(),k=s.k??1,t=all[k-1],cap=t.split('').join(' → ');
  return [range('k','Lối đang đọc',k,1,5),plot55(links55,[t],cap),st(['Nút',t.length],['Cạnh',t.length-1],['L và D','5 và 6',sky]),cap+'. '+(t.length===6?'Qua Q rồi đi tắt qua B, đây là một trong hai đường ngắn nhất.':'Một trong ba đường dài nhất. Bản thân R chưa tính một bước.') ]
 },raw(55,501))
 M(55,4,'nut','Che một nét, mất mấy đường?','Đặt lại toàn hình trước mỗi lần che. Màu xanh chỉ những cạnh còn thuộc ít nhất một đường từ X về R.',({a,pick})=>{
  let ẩn=['','GQ','QB'][a],links=links55.filter(x=>x!==ẩn),u=paths55('X',links),ds=u.map(t=>t.length-1);
  return [pick(['Đủ hình','Che G → Q','Che Q → B']),plot55(links,u,'Còn các lối '+u.join(', ')),st(['Số lối',u.length],['L',Math.min(...ds)],['D',Math.max(...ds),sky]),['Hai đường năm cạnh và ba đường sáu cạnh. Hãy thử làm mất hai lối.','Mỗi cỡ mất một lối. Vẫn có cả độ dài năm và sáu.','Cả hai lối năm cạnh đều mất. Ba đường còn lại cùng dài sáu. Ô B không còn nằm trên đường nào từ X.'][a],u.map(z=>z.split('').join(' → ')).join('  ·  ')]
 },raw(55,501))
 M(55,5,'duoi','Chỗ mà lát cắt không cho xem','Hai cây nhỏ minh họa giống hệt nhau nếu chỉ nhìn từ X về phía S. Hãy mở phần dưới.',({a,b,pick,other})=>{
  let pos={S:[280,27],X:[280,93]},ed=[['X','S']];
  if(b){Object.assign(pos,a?{U:[167,163],V:[393,163],Y:[167,228],Z:[393,228]}:{U:[148,163],V:[280,163],Y:[412,163]});ed.push(['U','X'],['V','X'],...a?[['Y','U'],['Z','V']]:[['Y','X']])}
  return [pick(['Ba hậu duệ','Bốn hậu duệ'])+other(['Chỉ phần trên','Xem toàn cảnh nhỏ']),net(pos,ed,[0],mint,null,'Ẩn hay hiện các hậu duệ minh họa của X',257),st(['Con trực tiếp hiện ra',b?(a?2:3):0],['Hậu duệ hiện ra',b?(a?4:3):0]),b?(a?'Hai nút con và hai nút sâu hơn.':'Cả ba hậu duệ là con trực tiếp.'):'Cả hai hình cắt đều chỉ còn X và S. Đếm những ô ở đây sẽ không khôi phục được d.']
 })
 M(55,6,'net','Nét đứt làm thay đổi câu hỏi','Theo dõi một đường dài nhất với mỗi quy tắc. Số trên ô lấy theo R của hình rộng trang 502.',({a,pick})=>{
  let ranks=a?[11,10,9,8,7,6,5,4,3,2,1,0]:[11,9,8,6,4,2,0];
  let positions=ranks.map(k=>[37+44*(11-k),85]),dash=[11,8,4,2];
  let line1=positions.map(([x,y],j)=>{if(!j)return '';let xp=positions[j-1][0],pink=a&&dash.includes(ranks[j-1]),c=pink?red:mint;return L(xp+15,y,x-16,y,c,2,pink?'3 3':'')+path('M'+(x-20)+' 81l5 4-5 4',c,1.6)}).join('');
  return [pick(['Chỉ nét liền','Cả hai nét']),svg(154,note('Từ R11 của ô đang đọc đến R0 ở gốc',ink)+line1+positions.map(([x,y],j)=>dot(x,y,14,paper)+tx(x,y+5,ranks[j],ink,14,'middle',700)).join('')+small(280,137,a?'Các cạnh bổ sung có nét đứt màu hồng.':'Một số mũi tên đi qua hơn một bậc R.'),ranks.join(' → ')),st(['Số cạnh',ranks.length-1],['Số bậc R đã giảm',11]),a?'Có một lối đi qua mọi bậc. Mỗi cạnh giảm ít nhất một bậc nên 11 cũng là cận trên.':'Qua các nút X, S, G, C, I, A và gốc có sáu cạnh. Đừng lấy 11 trừ 0 để đếm số mũi tên đã đi.']
 },raw(55,502))

 M(55,7,'nhan','Hồ sơ dài có luôn ghi năm?','Năm hồ sơ đầu đều dài hơn năm hồ sơ sau. Thử xếp chữ “năm” vào các hồ sơ dài rồi chuyển sang năm hồ sơ ngắn.',({a,pick})=>{
  let has=seq(10).map(i=>a===2?i%2===1:a?i>5:i<=5);
  return [pick(['Chỉ nhóm dài','Chỉ nhóm ngắn','Xen kẽ']),rr([['Hồ sơ',seq(10),ink],['Số nhãn',[9,9,8,8,7,4,4,3,3,2],gold],['Có năm',has.map(v=>v?'✓':'·'),mint]]),st(['Có năm ở 5 hồ sơ đầu',has.slice(0,5).filter(Boolean).length],['Tổng có năm',5]),'Cùng dãy số nhãn và cùng năm tấm có ghi năm. Biết độ dài của hồ sơ chưa đủ đoán một nhãn cụ thể.']
 })
 M(55,8,'phieu','Cùng hồ sơ, khác người đứng đầu','Thay cách đếm và kiểm những tấm đồng hạng.',({a,pick})=>{
  let k=['Lam','Thu','Phố'],v=a?[2,4,4]:[6,4,5];
  return [pick(['Số phiếu','Nhãn phân biệt']),pop(k.map((x,i)=>[x,v[i]]),6),st(['Đứng đầu',k.filter((x,i)=>v[i]===Math.max(...v)).join(', ')],['Số lớn nhất',Math.max(...v)]),a?'Cần quy tắc nếu chỉ được chọn một tấm trong hai tấm đồng hạng.':'Lam có tới sáu phiếu nhưng chỉ ghi hai nhãn.']
 })
 M(55,9,'pham','Tử số nào đi cùng 1.206?','Cho phép thay đổi số mục thuộc MF trong 13 mục đạt. Thanh trượt chỉ tạo giả định, không bổ sung dữ kiện cho sách.',({s})=>{
  let k=s.k??9;
  return [range('k','Giả sử đạt trong MF',k,0,13),pop([['Trong MF',k],['Ngoài MF',13-k]],13),st(['Đạt chung',13],['Nếu MF xét 1.206',pct(k/1206,3)]),'Chỉ được lấy '+k+'/1.206 khi 1.206 đếm toàn bộ mục MF được xét cùng phạm vi và có đúng '+k+' mục trong đó đạt. Sách không chia sẵn 13 theo cách này.']
 })
 M(55,10,'nen','Giữ nguyên bốn trên năm','Đổi tập so mà vẫn giữ năm tấm trưng bày trong phép đếm ở tử số.',({a,pick})=>{
  let [x,m,k]=[[10,50,'Cả kho'],[8,10,'Hồ sơ chi tiết'],[6,45,'Phần ngoài phòng']][a];
  return [pick(['Cả kho','Hồ sơ chi tiết','Ngoài phòng']),rings([4,5,'Trên tường'],[x,m,k]),st(['Tỷ lệ nền',pct(x/m,2)],['Hệ số',nf(.8*m/x)+' lần']),['Trên tường gấp bốn lần cả kho theo tỷ lệ.','Nếu chỉ lấy từ hồ sơ chi tiết thì hai bên cùng 80%.','Trong 45 tấm chưa treo chỉ có 6 tấm mang nhãn. Tỷ số lần này là 6.'][a]]
 })
 M(55,11,'chung','Cùng một mã, hai thước','Dò lại hai ô có mặt ở cả hai trang. Đổi từ sơ đồ ở trang 505 sang bảng số trên trang 474.',({a,pick})=>{
  let labels=['Ion','Cation'];
  return [pick(['Trang 505','Trang 474']),a?rr([['Nhãn',labels,ink],['Trong 67',[20,20],mint],['Nền',[3240,3233],gold]]):rr([['Nhãn',labels,ink],['L và D',['2 và 2','3 và 3'],sky],['d',[209,59],gold]]),st(['Nhãn ion',a?'3.240 / 35.008':'209 hậu duệ'],['Nhãn cation',a?'3.233 / 35.008':'59 hậu duệ']),a?'Hai tỷ lệ nền của báo cáo ở chương 52. Chúng đếm đối tượng, khác đơn vị với d của sơ đồ.':'Số sau d nhỏ mô tả hậu duệ trong đồ thị ở ấn bản đang xét. Số này không phải cỡ nhóm trong một báo cáo khác.']
 },'Đọc chéo · Handbook tr. 474 và 505')
 M(55,12,'tu','Từ nào làm đổi số dòng?','Bốn dòng có đủ hai cụm. Bảy dòng chỉ có regulation. Hai mươi sáu dòng không chứa dấu hiệu nào trong hai dấu hiệu đang xét.',({a,pick})=>{
  let v=[11,4,4,11][a];
  return [pick(['regulation','DNA binding','Cả hai','Ít nhất một']),svg(162,note('37 dòng nhìn thấy trước dấu ba chấm')+times(37,j=>{let x=27+j%13*39,y=50+Math.floor(j/13)*35;return box(x,y,30,25,j<4?mint:j<11?gold:sub,3,j<v?.95:.16)})+small(282,158,'Xanh có hai cụm · cam chỉ có regulation'),v+' trong 37 dòng được giữ'),st(['Dòng được giữ',v],['Còn lại',37-v]),'Hai tập lồng nhau trong phần chữ đang nhìn. Đổi “và” thành “hoặc” làm tăng bảy dòng. Số dòng không đếm số gen riêng biệt.']
 },'Đọc số · Handbook tr. 505–506')
 M(55,13,'tat','Hai nhãn có chạm tới cả năm?','Thử thay phần giao, luôn giữ ba dấu chì và hai dấu mực.',({s})=>{
  let i=s.k??1,c=['A','B','C','D','E'],v=[['D','E'],['C','D'],['B','C']][i];
  return [range('k','Tấm có cả hai dấu',i,0,2),rr([['Tấm',c,ink],['Chì',c.map((v,i)=>i<3?'✓':'·'),gold],['Mực',c.map(x=>v.includes(x)?'✓':'·'),mint]]),st(['Đã xác nhận',5-i],['Chưa biết',i]),i?'Không thể khẳng định cả năm chỉ từ tổng 3 và 2. Thiếu dấu trong bảng chưa chứng minh tấm ấy không có hình vẽ tay.':'Khi đã biết hai tập rời nhau và các tấm đều thuộc đúng nhóm năm, cả năm được bao phủ.']
 })


 const classroom=[[10,9,4,1],[8,8,8,8],[10,7,3,0]];
 const classScores=(m=9,mean=false)=>svg(221, classroom.map((a,j)=>{
  const z=69+j*174,h=v=>179-13.3*v;
  return times(4,i=>box(z+i*33,h(a[i]),23,179-h(a[i]),a[i]>=m?gold:sub,3,a[i]>=m?.9:.32)+small(z+i*33+12,h(a[i])-7,a[i],ink))+L(z-7,179,z+129,179,line,1.4)+
    tx(z+61,205,'Tổ '+['A','B','C'][j],ink,16,'middle',600)+(mean?L(z-7,h(avg(a)),z+129,h(avg(a)),mint,3):'')
 }).join('')+L(55,179-m*13.3,543,179-m*13.3,mint,2,'5 5')+tx(39,184-m*13.3,m,mint,16,'end',700),
 'Điểm A 10, 9, 4, 1. B cả bốn điểm bằng 8. C 10, 7, 3, 0. Mốc '+m);
 covers[56]=()=>classScores(9);
 M(56,1,'diem','Đổi vạch thưởng','Giữ cả mười hai bài kiểm tra. Dịch vạch một điểm và nhìn riêng bốn bạn giữa.',({s})=>{
  let m=s.m??9,k=classroom.map(t=>t.filter(x=>x>=m).length);
  return [range('m','Từ điểm',m,6,10),classScores(m),st(['A được thưởng',k[0]],['B được thưởng',k[1]],['C được thưởng',k[2]]),
    m>8?'B có tổng điểm 32 nhưng chưa ai qua vạch. Tổ đứng đầu theo tổng có thể vắng mặt hoàn toàn trong danh sách.':'Mỗi bạn B đều có đúng 8. Cả bốn đi qua cùng lúc khi vạch vừa chạm mức này.']
 })
 M(56,2,'noi','Lần theo thẻ A1','Giữ cùng bốn mã nhưng đảo bảng bên phải. Hai hàng ngang có còn ghép được với nhau?',({a,pick})=>{
  const id=['A1','A2','B1','C1'],v=a?[2,3,0,1]:[0,1,2,3];
  return [pick(['Cùng thứ tự','Đảo bảng phải']),flow(id,v.map(i=>id[i]+' · '+[10,9,8,10][i]),id.map((k,i)=>[i,v.indexOf(i)])),st(['Đúng khi nối ngang',a?0:4],['Nối theo mã',4]),a?'B1 ở hàng thứ nhất bên phải. Dùng số dòng thay khóa sẽ gán điểm 8 cho A1.':'Dùng số dòng tình cờ đúng. Hãy thử đổi thứ tự mà không đổi bất kỳ điểm nào.']
 })
 M(56,3,'giu','Ba cách giữ dữ liệu','Lần lượt chỉ giữ thông tin cần cho mỗi câu hỏi trên ví dụ ba học sinh. Mốc ở đây là 9 của lượt cuối.',({a,pick})=>{
  let d=[[6,8,10],[7,8,9],[10,8,6]],t=d.map(x=>a===0?[x[2]>=9?'Qua':'Chưa']:a===1?[x[2]]:x);
  return [pick(['Qua vạch','Điểm cuối','Ba lượt']),rr(t.map((v,j)=>[['P','Q','R'][j],v,[gold,mint,sky][j]])),st(['Thông tin mỗi bạn',[1,1,3][a]],['Dạng',['Có hoặc chưa','Số điểm','Dãy điểm'][a]]),['Không thấy được khoảng cách giữa 10 và 9.','Giữ được 10 và 9. Không thấy ai đã từ 6 tiến lên.','Đủ thứ tự để xét liệu hai bạn cùng tiến, cùng lùi hay trái chiều.'][a]]
 })
 M(56,4,'nhanh','Hai nhánh cùng sáng do ai?','Đặt bạn đạt 10 ở một hoặc cả hai câu lạc bộ.',({a,pick})=>{
  let v=a?[0,1]:[0,0];
  return [pick(['Chung một bạn','Hai bạn khác']),flow(a?['A1 · 10','C1 · 10']:['A1 · 10'],['Sách','Nhạc'],v.map((j,i)=>[j,i])),st(['Dòng nổi bật',2],['Bài 10',a+1]),a?'Hai bài riêng. Còn phải hỏi hai câu lạc bộ có chung lớp, giáo viên hoặc điều kiện nào.':'Hai dòng có thể là hai lần kể cùng một điểm. Chưa nhân đôi bằng chứng.']
 })
 M(56,5,'lap','Gộp theo bạn hay theo điểm?','Giữ các dòng A1, A1, A2, B1. A1 được ghi ở hai câu lạc bộ.',({a,pick})=>{
  let ma=a?['A1','A2','B1']:['A1','A1','A2','B1'],z=a?[10,9,8]:[10,10,9,8];
  return [pick(['Từng dòng','Từng bạn']),rr([['Mã',ma],['Điểm',z,mint]]),st(['Số hạng',ma.length],['Trung bình',nf(avg(z))]),a?'A1 chỉ được tính một lần khi đơn vị là bạn. Phải kiểm xem hai điểm của A1 có thật sự nhất quán.':'Bạn có hai câu lạc bộ đóng góp gấp đôi. Hãy gộp theo mã để mỗi bạn có phần bằng nhau.']
 })
 M(56,7,'mu','Đọc hai số rất gần 0','Viết lại hai số theo cùng một lũy thừa. Mã ở đây chỉ thứ tự của hai số.',({a,pick})=>{
  let v=a?['0,00526','7,77']:['5,26','7,77'];
  return [pick(['Như đã đọc','Cùng mũ −48']),rr([['Hàng',['1','2'],sub],['Hệ số',v],['Mũ',a?['−48','−48']:['−51','−48'],mint]]),st(['Nhỏ hơn','Hàng 1'],['Chiều thay đổi','Chưa biết']),a?'Với cùng 10⁻⁴⁸, 0,00526 nhỏ hơn 7,77. Chưa có dấu của một hiệu số trong phép so này.':'Cần đọc cả số mũ. Một p rất nhỏ vẫn không cho biết đại lượng nào cao hơn.']
 },raw(56,510))
 M(56,8,'sau','Từ sáu ô đến hai trung bình','Đổi thứ tự phép trừ, giữ y nguyên sáu giá trị ở trang 511.',({a,pick})=>{
  let c=[1207.16,1345.04,1247.69],m=[2222.91,3041.39,2819.01],delta=avg(m)-avg(c);
  return [pick(['M trừ C','C trừ M']),pan([['C',c,3200,gold],['M',m,3200,mint]]),st(['C',f(avg(c))],['M',f(avg(m))],['Hiệu',sign(a?-delta:delta)]),'Cả hai hình dùng chung thước. Đảo chiều phép trừ chỉ đổi dấu. Cần biết đơn vị, quy tắc xử lý và thiết kế trước khi lý giải.']
 },raw(56,511))
 M(56,10,'duoi','Ít nhất hai trong ba chỗ','Thử ngưỡng từ không đến ba. Vạch đứt nằm trước cột đầu tiên được tính.',({s})=>{
  let t=s.t??2,ds=seq(4,0).map(j=>choose(4,j)*choose(8,3-j)),k=sum(ds.slice(t));
  return [range('t','Ít nhất bao nhiêu bạn A?',t,0,3),dist(ds,t,'bộ'),st(['Số cách đạt',k],['Mọi cách',220],['Xác suất',pct(k/220,2)]),t===2?'48 cách có đúng hai, thêm bốn cách có cả ba. Mức gấp đôi vẫn xuất hiện trong 52 bộ trên 220.':'Đang xét số chỗ của A trong ba bạn chọn đều từ lớp mười hai. Đổi câu hỏi làm vùng được tính thay đổi.']
 })

 M(56,11,'bon','Thêm bốn bạn, đổi luôn mẫu số','Tổ A có thêm người đạt không khi đổi từ 9 sang 8? So thêm với số chỗ kỳ vọng của A.',({a,pick})=>{
  let t=a?7:3;
  return [pick(['Từ 9','Từ 8']),pop([['A',2],['B',a?4:0],['C',1],['Mốc mỗi tổ',t/3]],4),st(['Được chọn',t],['Tỷ số A',nf(6/t)+' lần'],['Tỷ số B',nf((a?12:0)/t)+' lần']),a?'A vẫn có hai bạn. Tỷ lệ trong danh sách nay chỉ 2/7, thấp hơn phần 4/12 của tổ A trong lớp.':'Hai trong ba chỗ dành cho A. Khi mọi bộ ba đồng khả năng, mỗi tổ có bốn bạn chỉ kỳ vọng một chỗ.']
 })
 M(56,12,'cot','Đúng số nhưng sai cột','Đọc ba con số trên đúng dòng 0043462. Ô nào cần để nói về kích thước?',({a,pick})=>{
  let t=['Cỡ nhóm','Đa chức năng','ORA đã chỉnh'],z=['28 [29]','0,72','8,90 × 10⁻⁹'];
  return [pick(t),rr([['Cột',t,sub],['Giá trị',z,(_,i)=>a===i?gold:sub]]),st(['Cột đang nhìn',a+1],['Đơn vị',['Đối tượng','Điểm','p hiệu chỉnh'][a]]),['Ghi nguyên cặp số ở cột kích thước. Số ngoài và trong ngoặc mang hai phạm vi.','Không phải tỷ lệ 72% đối tượng trúng. Điểm này giúp để ý ảnh hưởng của các thành viên có nhiều chức năng.','Đọc thêm nhãn phép thử và quy tắc hiệu chỉnh. Số nhỏ không phải số đối tượng hay độ lớn tác động.'][a]]
 },raw(56,515))
 M(56,13,'doi','Hai hàng năm thành viên','Hình sách có hai hàng cùng cỡ và cùng số in. Thử hai danh sách tự đặt có đúng năm thành viên.',({s})=>{
  let m=s.m??5,d=seq(5),z=[...d.slice(0,m),...seq(5-m,6)];
  return [range('m','Số mã chung',m,0,5),rr([['Nhãn X',d,(_,i)=>i<m?mint:gold],['Nhãn Y',z,(_,i)=>i<m?mint:sky]]),st(['Giao',m],['Hợp',10-m],['Cỡ mỗi hàng',5]),m===5?'Tình huống trùng hoàn toàn có thể xảy ra. Muốn xác nhận trên hình đích, phải dò chú thích dấu chấm hoặc tư cách thành viên.':'Cỡ bằng nhau không tự nó quyết định số chung. Đây là ví dụ đếm, không khẳng định các cặp khác nhau cho đúng cùng p.']
 })
 M(56,14,'day','Thứ tự nào bị đảo?','Giữ hai hàng ở trang 516. Lần lượt xếp theo hai cột.',({a,pick})=>{
  const d=a?[.93,.752]:[118,148];
  return [pick(['Số chú giải','Điểm']),svg(106,d.map((v,i)=>tx(107,39+i*41,'Hàng '+(i?'II':'I'),ink,16,'end')+box(120,21+i*41,345,21,paper)+box(120,21+i*41,v/(a?1:160)*345,21,i?mint:gold)+tx(478,38+i*41,a?f(v,3):v,i?mint:gold,17,'start',650)).join(''),d.map(v=>a?f(v,3):v).join(' và ')),st(['Dẫn đầu',a?'Hàng I':'Hàng II'],['Chênh tuyệt đối',nf(Math.abs(d[0]-d[1]),3)]),a?'0,930 lớn hơn 0,752. Điểm còn liên quan đến cỡ những nhóm có mặt. Không suy ra điểm từ riêng số chú giải.':'148 lớn hơn 118. Đừng đọc thứ tự này thành thứ tự của cột điểm bên cạnh.']
 },raw(56,516))
 M(56,15,'mot','Khi một điểm góp mặt sáu lần','Thêm câu lạc bộ cho A1 rồi tạm che riêng người ấy để xem phần phụ thuộc.',({s,a,pick})=>{
  let k=s.k??6;
  return [range('k','Câu lạc bộ của A1',k,1,6)+pick(['Giữ A1','Tạm che A1']),tiles(seq(k).map(i=>[a?'·':'A1',a?null:gold]),k,'A1 góp vào '+(a?0:k)+' dòng'),st(['Dòng có A1',a?0:k],['Bạn tạo các dòng ấy',a?0:1]),a?'Tất cả dòng trên cùng mất điểm đó. Đây là thử độ nhạy có chủ đích, chưa đủ lý do xóa thật một người.':'Một điểm 10 vẫn là một bài kiểm tra dù có nhiều câu lạc bộ cùng ghi tên.']
 })
 function all56(){
  let a=classroom.flat(),ds=[];
  for(let i=0;i<12;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let z=0;z<k;z++)ds.push(a[i]+a[j]+a[k]+a[z]);
  return ds
 }
 const sums56=all56();
 M(56,16,'gsr','Bốn điểm 8 có hiếm?','Giữ 12 điểm và đếm mọi bộ bốn. Thay dấu bằng để xem chính xác ta đã loại những bộ nào.',({a,pick})=>{
  let hit=sum(sums56.map(v=>+(a?v>32:v>=32))),ds=seq(8,30).map(x=>sums56.filter(v=>v===x).length);
  return [pick(['Ít nhất 32','Trên 32']),dist(ds,a?3:2,'bộ',seq(8,30)),st(['Đạt',hit+'/495'],['Đúng 32',ds[2]],['Đuôi',pct(hit/495,2)]),
    'Hình phóng riêng các tổng từ 30 đến 37. Mẫu số vẫn tính tất cả 495 bộ. '+(a?'Bỏ 12 bộ đúng 32. Tổ B cũng nằm đúng ranh giới vừa bị bỏ.':'Tổng 32 tương đương trung bình 8 khi giữ đúng bốn bạn.')]
 })
 M(56,17,'kiem','Ghép hai ảnh theo mã','Giữ đúng mã, đọc cặp kích thước và cột ORA ở hai trang. Cặp nào thay đổi?',({a,pick})=>{
  let [x,y,z,w,p,q]=[[145,150,149,154,'1,26e−8','1,67e−8'],[247,253,251,257,'2,16e−6','2,52e−6'],[28,29,28,29,'8,90e−9','8,90e−9']][a];
  return [pick(['0010927','0070925','0043462']),rr([['Cột',['Cỡ','Trong [ ]','ORA'],sub],['Tr. 515',[x,y,p]],['Tr. 518',[z,w,q],mint]]),st(['Ngoài ngoặc',sign(z-x)],['Trong ngoặc',sign(w-y)]),x===z?'Khớp cả hai số và giá trị ORA in ra. Kiểm thêm mã từng thành viên trước khi nói hai tập giống nhau.':'Cả hai số đều đổi. Không thể gán chênh lệch chỉ cho phương pháp phân tích.']
 },raw(56,'515, 518'))
 M(56,18,'corr','Cùng 8 nhưng đi về phía nào?','Thử đảo thứ tự ba lượt của R. Cột trung bình có báo cho bạn biết?',({a,pick})=>{
  let ds=[[6,8,10],[7,8,9],a?[6,8,10]:[10,8,6]];
  let body=ds.map((t,j)=>{let c=[gold,mint,sky][j];return tx(39,43+58*j,'PQR'[j],c,16)+t.map((v,i)=>{let x=102+i*158,y=39+58*j-(v-8)*8;return (i?L(x-158,39+58*j-(t[i-1]-8)*8,x,y,c,2.2):'')+dot(x,y,5,c)+small(x+21,y+5,v,c)}).join('')+small(511,43+58*j,'TB 8')}).join('');
  return [pick(['R đi xuống','Đảo lượt R']),svg(193,body,'Các dãy '+ds.join(' và ')),st(['Cùng chiều',a?3:1],['Trái chiều',a?0:2],['Trung bình','8']),a?'Tất cả cùng tăng. Ta giữ từng dãy điểm nhưng phá thứ tự ban đầu của R.':'Ba cặp có tương quan lần lượt 1, −1, −1. Trị tuyệt đối của trung bình bằng 1/3, trong khi trung bình các trị tuyệt đối là 1.']
 })

 M(56,6,'so','Từ điển đứng yên, số sách đổi','Một cuốn được ghi nhận ở nhiều phiếu. Thử thêm hai mươi phiếu cho cùng nhãn “tranh”.',({a,pick})=>{
  let values=[1,1,21],count=values[a],total=a?21:1;
  return [pick(['Một phiếu','Ghi lại cùng cuốn','Hai mươi cuốn khác']),pop([['Phiếu',total],['Cuốn riêng',count],['Định nghĩa',1]],21),st(['Số nhãn',1],['Cuốn mang nhãn',count]),'Dù nghĩa của từ “tranh” không đổi, số thành viên phụ thuộc việc các phiếu mới có cùng mã hay không.']
 })
 M(56,9,'truoc','Đọc tới đâu, kết luận tới đó','Một bản in được mở từng phần. Đâu là điểm mô tả, đâu là kết quả của phép so?',({a,pick})=>{
  let show=a?0.18:null;
  return [pick(['Bảng bị cắt','Mở cột cuối']),rr([['Trường',['Nhóm','Cỡ','Đa chức năng','p'],sub],['Giá trị',['T',40,'0,8',a?'0,18':null],(v,j)=>j===3?mint:gold]]),st(['Cỡ nhóm',40],['p ví dụ',show==null?'Chưa biết':nf(show)]),a?'0,18 được đặt cho ví dụ. Chỉ đọc nó khi có nhãn cột và biết phép so.':'Nhập 0,8 vào chỗ p đồng nghĩa với việc chuyển một số sang trường khác.']
 })


 function draw57(k){
  return svg(170,small(22,31,'Ngăn I',gold,'start')+small(302,31,'Ngăn II',mint,'start')+times(8,i=>{
   let x=i<4?15+i*62:297+(i-4)*62;
   return box(x,53,58,86,i<k?ink:sub,4,i<k?.11:.025)+
    tx(x+29,90,i<3?'▧':'○',i<3?gold:sub,24)+small(x+29,121,i+1,i<k?ink:sub)
  })+L(15,148,k===4?259:541,148,gold,3),k+' thẻ có cơ hội được rút. Ba thẻ đầu có bản đồ.')
 }
 covers[57]=()=>draw57(4);
 M(57,1,'xep','Chung đề hay chung dữ kiện?','Đây là mô hình lớp học tự đặt. Kiểm xem hai bài đã đủ điều kiện so trực tiếp chưa.',({a,pick,b,other})=>{
  let v=a?[19,19]:[19,20],w=b?['I','I']:['I','II'];
  return [pick(['Khác danh sách','Cùng danh sách'])+other(['Khác nền','Cùng nền'],'Tập nền'),rr([['Bài',['P','Q'],sub],['Số mã',v,gold],['Nền',w,mint]]),st(['Cùng đầu vào',a?'Có':'Chưa'],['Cùng nền',b?'Có':'Chưa']),a&&b?'Đã giữ hai điều kiện trong ví dụ. Còn phải kiểm cùng định nghĩa, bản chú giải và tiêu chí chấm.':'Khác đầu vào hoặc nền thì khác đầu ra chưa tách riêng được ảnh hưởng của phương pháp.']
 })
 M(57,2,'chung','Ba tiêu đề, mấy nguồn?','Giữ ba tên. Thử cho cùng một phiếu góp mặt ở cả ba.',({a,pick})=>{
  let f1=a?['A']:['A','B','C'];
  return [pick(['Ba phiếu','Một phiếu chung']),flow(f1,['Tên 1','Tên 2','Tên 3'],seq(3,0).map(j=>[a?0:j,j])),st(['Tiêu đề',3],['Phiếu',f1.length]),a?'Tách tiêu đề không tạo thêm ba quan sát. Hỏi đầu tiên là những mã nào đã góp vào từng dòng.':'Ba phiếu khác nhau trong hình giả định. Chưa chắc cả ba là những quan sát độc lập.']
 })
 M(57,3,'phu','Từ phủ định đứng ở đâu?','Thẻ bạn đọc chỉ ghi “chưa mượn sách tranh”. Có mấy tình huống về sở thích vẫn khớp?',({a,pick})=>{
  let k=['Thích','Không thích','Chưa biết'][a];
  return [pick(['Thích','Không thích','Không được hỏi']),rr([['Mượn',['Chưa'],gold],['Sở thích',[k],mint]]),st(['Khớp thẻ?','Có'],['Đã biết sở thích?',a===2?'Chưa':'Trong giả định']),a===0?'Có thể thích nhưng đọc tại chỗ. Phủ định hành động mượn không phủ định sở thích.':a===1?'Không thích cũng phù hợp. Thẻ không giúp chọn giữa hai câu chuyện.':'Thiếu thông tin về sở thích. Không tự gán nhận định phủ định vào ô này.']
 })
 M(57,4,'giao','Một tên chung có nhiều không?','Mỗi phía giữ đúng một tên trùng với phía kia. Thay tổng số tên được xét.',({s})=>{
  let k=s.k??3,d=seq(k),u=[1,...seq(k-1,k+1)],clr=(x,j)=>j?sub:mint;
  return [range('k','Tên mỗi bên',k,1,10),rr([['Bảng A',d,clr],['Bảng B',u,clr]]),st(['Tên chung',1],['Khác nhau',2*k-1],['Giao / hợp',pct(1/(2*k-1),2)]),'Trong mô hình tự đặt, một tên chung chiếm '+pct(1/(2*k-1),2)+' số tên phân biệt. Cần biết độ dài và phạm vi hai bảng thật trước khi diễn giải.']
 })
 M(57,6,'ke','Tất cả đều có cơ hội?','Lấy 20 từ 2.000 thẻ đã được chọn trước. Xem một thẻ có cơ hội được rút ở đâu.',({a,pick})=>{
  let p=a?0:1;
  return [pick(['Trong 2.000 thẻ','Ngoài 2.000 thẻ']),tiles(seq(100).map(i=>[i<=p?'•':'',i<=p?gold:null]),20,'Minh họa xác suất '+p+'%'),st(['Cơ hội mỗi thẻ',p+'%'],['Cỡ mẫu',20]),a?'Tấm thẻ ở ngoài không trở thành ứng viên chỉ vì ta xáo thật kỹ bên trong.':'Một ô trên một trăm biểu diễn xác suất 20/2.000 khi lấy đều. Hình là thang xác suất, không mô tả tổng số thẻ trong kho.']
 })
 M(57,7,'hiem','Một quan sát thêm làm tỷ số nhảy bao xa?','Đặt giả thiết nền có 102 trong 27.581. Giữ 20 chỗ và xem mốc 40 lần.',({s})=>{
  let x=s.x??3,E=20*102/27581;
  return [range('x','Số quan sát',x,0,5),pop([['Hệ số',x/E],['Mốc so',40]],70,'×'),st(['Chờ',nf(E,4)],['Số lần',nf(x/E)]),x/E>40?'Đủ vượt mốc 40 theo giả thiết này. Chưa thể suy ra số đếm chính xác chỉ từ lời “hơn 40 lần”.':'Chưa qua 40. Một đơn vị tăng thêm đã cho khoảng '+nf(1/E)+' lần vì kỳ vọng nhỏ.']
 },raw(57,523))
 M(57,8,'ranh','Hai con số, cùng một quyết định?','Đổi mốc giả định. Vạch so giống nhau ở cả hai hàng.',({a,pick})=>{
  let t=[.05,.0001,.00001][a],d=[.000011,.000177],e=d.map(v=>v<t);
  return [pick(['0,05','0,0001','0,00001']),rr([['Tên',['AgriGO','PANTHER'],sub],['Giá trị',d.map(i=>nf(i,6))],['Dưới mốc',e.map(u=>u?'Có':'Không'),(_,i)=>e[i]?mint:sky]]),st(['Tỷ số hai số',nf(d[1]/d[0])],['Qua mốc',e.filter(Boolean).length+'/2']),e[0]===e[1]?'Cùng phía của mốc. Không vì thế mà hai giá trị bằng nhau hoặc hai phương pháp có cùng thứ hạng.':'Hai giá trị ở hai phía mốc 0,0001. Bài thay mốc để phân biệt cách đọc, không chọn lại tiêu chí cho công bố.']
 },raw(57,523))
 M(57,9,'thieu','Số 114 ở cột nào?','Thử điền một nghĩa giả định cho cụm thiếu đầu cột. Đổi cỡ nền, xem điều còn thiếu.',({a,pick})=>{
  let N=a?30000:15000;
  return [pick(['Giả sử 15.000','Giả sử 30.000']),rings([114,288,'Nếu 114 là số trúng'],[5850,N,'Nền tạm đặt']),st(['Hệ số giả định',nf(114*N/(288*5850))+'×'],['Cỡ nền',nf(N)]),'Giữ 114, 288 và 5.850 mà thay N đã đổi tỷ số. Các cỡ nền chỉ là giả thiết, chưa xác nhận nghĩa của từng số trong cụm chữ ở trang 524.']
 })
 M(57,11,'ngan','Cùng rút ba thẻ có bản đồ','Tất cả ba thẻ bản đồ nằm trong bốn thẻ đầu. Vạch dưới cho biết được mở phần nào.',({a,pick})=>{
  let n=a?4:8;
  return [pick(['Cả hai ngăn','Chỉ ngăn đầu']),draw57(n),st(['Mọi bộ ba',choose(n,3)],['Ba bản đồ',1],['Cơ hội',pct(1/choose(n,3),2)]),'Một bộ thuận lợi ở cả hai trường hợp. Số bộ có cơ hội xuất hiện đổi từ 56 xuống 4 nếu khóa ngăn thứ hai.']
 })
 function valid57(N,x,k,m){let y=200*x*N;return (2*m-1)*20*k<=y&&y<(2*m+1)*20*k}
 M(57,12,'nen','Tìm dải nền đi qua cả hai cửa','Giữ quy tắc làm tròn gần nhất, nâng khi đúng nửa. Thử một số nguyên trong và ngoài vùng giao.',({s})=>{
  let N=s.n??20000,u=valid57(N,4,487,821),v=valid57(N,20,2992,668);
  return [range('n','Nền đang thử',N,19970,20006),bounds([['Hàng 8,21',19980,20003,gold],['Hàng 6,68',19972,20001,mint],['Vùng chung',19980,20001,sky],['Đang thử',N,N,red]],20010,19970),st(['Thứ nhất',f(4*N/(20*487),2)],['Thứ hai',f(N/2992,2)],['Khớp cả hai?',u&&v?'Có':'Không']),u&&v?'Một trong 22 giá trị nguyên phù hợp. Dòng còn lại chỉ yêu cầu lớn hơn 100 lần.':'Ít nhất một hàng làm tròn khác hình in. Đây là phép kiểm nhất quán có điều kiện.']
 })
 M(57,13,'lan','Tỷ lệ cao, tỷ số nhỏ','Thử xếp ba hàng ở trang 526–527 với mẫu số giả định 20.000.',({a,pick})=>{
  let x=[4,20,2],k=[487,2992,19],v=x.map((n,i)=>a?n*1000/k[i]:5*n);
  return [pick(['Phần trăm của 20','Số lần so nền']),pop(v.map((y,j)=>['Nhãn '+(j+1),y]),a?110:100,a?'×':'%'),st(['Lớn nhất',a?'Nhãn 3':'Nhãn 2'],['Số trúng',a?2:20]),a?'Hai chia cho 0,019 đã hơn 105 lần. Phép tính dùng giả định 20.000, không thay cho số đếm ban đầu.':'Hàng có 20 trên 20 đạt 100%. Đổi sang số lần để đưa cả tần suất nền vào phép so.']
 })

 M(57,5,'ho','Một số gốc, hai cách đánh dấu','Nhãn M có p bằng 0,012, các hàng khác có p bằng 0,8. Giữ quy tắc BH và chỉ thay số hàng được xét.',({s})=>{
  let k=s.k??3,v=.012*k,p=x=>126+x*392/.1;
  return [range('k','Số phép kiểm',k,2,8),svg(140,tx(110,44,'Ban đầu',gold,16,'end')+tx(110,86,'Sau BH',mint,16,'end')+box(126,26,p(.012)-126,22,gold)+box(126,68,p(v)-126,22,mint)+L(p(.05),12,p(.05),109,red,2,'4 3')+small(p(.05),130,'0,05',red)+small(126,130,0)+small(518,130,'0,10'),'p ban đầu 0,012. Sau BH '+nf(v,3)),st(['p đã chỉnh',nf(v,3)],['Dưới 0,05',v<.05?'Có':'Không']),k+' × 0,012 = '+nf(v,3)+'. Vì các hàng sau đều là 0,8 nên bước lấy giá trị nhỏ nhất từ bên phải không hạ số này. Không suy ra quy tắc nhân đơn giản cho mọi bảng.']
 })
 M(57,10,'ly','Một câu dài cho biết bao nhiêu?','Đổi loại thông tin đi kèm một nhận xét. Xem mình có quyền nói đến đâu.',({a,pick})=>{
  return [pick(['Đoạn thảo luận','Kèm bảng đếm','Có thêm phép đo']),rr([['Loại',['Văn bản','Đếm nhãn','Đo trực tiếp'],sub],['Đã có',['✓',a?'✓':'–',a===2?'✓':'–'],mint]]),st(['Loại thông tin',a+1],['Kết luận nhân quả','Chưa đủ']),['Có thể ghi “người viết nêu giả thuyết”. Đoạn văn dài thêm không tự tăng số quan sát.','Bây giờ có thể mô tả số thực và mẫu số trong bảng. Vẫn chưa có quan sát riêng về đại lượng quan tâm.','Có thể mô tả biến số được đo ở đúng nhóm và đúng lúc. Chỉ thêm một phép đo chưa đủ để khẳng định nguyên nhân.'][a]]
 })
 M(57,14,'xem','Tìm nhãn sau khi đã bốc','Bốn bộ ba cùng cơ hội. Đổi từ kiểm một nhãn đã định sang chấp nhận một trong hai nhãn.',({a,pick})=>{
  let keys=['ABC','ABD','ACD','BCD'];
  return [pick(['Chỉ ABC','ABC hoặc ABD']),rr([['Bộ ba',keys,ink],['Trúng',keys.map((v,j)=>j<=a?'✓':'–'),mint]]),st(['Số bộ đạt',a+1],['Xác suất',pct((a+1)/4)]),'Hai kết quả trúng ở ví dụ này loại trừ nhau. Nếu một bộ có thể trúng đồng thời hai nhãn, lấy tổng mà bỏ qua giao sẽ đếm lặp.']
 })


 const codes58='ABCDEFGH'.split('');
 function books58(mark='ACE',pick='ABCD'){
  return rr([['Sách',codes58,ink],['Điểm',[10,9,8,8,7,6,5,4],sub],['Bản đồ',codes58.map(x=>mark.includes(x)?'✓':'·'),gold],['Chọn',codes58.map(x=>pick.includes(x)?'✓':'·'),mint,(_,i)=>mark.includes(codes58[i])&&pick.includes(codes58[i])]],'Tám cuốn A tới H. Có bản đồ '+mark+'. Chọn '+pick+'.')
 }
 const repos58=[['Gốc',85,34],['P',85,108],['Q',278,108],['H',455,34],['I',455,177],['J',455,108],['K',85,261],['1',85,177],['2',278,177],['3',391,261],['R',236,261]];
 const paths58=[['Gốc','P'],['Gốc','Q'],['Gốc','H'],['P','1'],['Q','2'],['1','K'],['1','R'],['2','R'],['2','I'],['R','3'],['3','J'],['H','J'],['I','J']];
 // K, H, I, J là bốn đám mây. Đường từ 3 vòng ngoài I.
 function answers58(a=0){
  const pos=Object.fromEntries(repos58.map(([k,x,y])=>[k,[x,y]])),lit=[[0,3,5],[2,11],[1,4,8,12],[0,1,3,4,6,7,9,10]][a],ans='KHIJ';
  let fg=paths58.map(([x,y],i)=>{
   let c=lit.includes(i)?gold:line,w=lit.includes(i)?3:1.8;
   return i===10?path('M412 261 H524 V108 H476 M482 102 L476 108 L482 114',c,w):edge(pos[x],pos[y],c,w,22)
  }).join('');
  return svg(296,fg+repos58.map(([k,x,y])=>{
   let sel=lit.some(j=>paths58[j].includes(k)),c=sel?gold:ans.includes(k)?mint:sub;
   return (ans.includes(k)?box(x-21,y-19,42,38,c,16,.2):box(x-21,y-19,42,38,c,3,.13))+tx(x,y+6,k,c,16,'middle',700)
  }).join(''),['Qua P đến K','Từ gốc đến H rồi J','Qua Q và 2 tới I rồi J','Qua cả P và Q tới R, 3 rồi J'][a])
 }
 covers[58]=()=>answers58(3);
 M(58,1,'doi','Giữ lại điều gì khi làm lại?','Chỉ đổi một phần trong ví dụ kiểm một báo cáo.',({a,pick})=>{
  let t=['Tính lại','Phân tích lại','Kiểm trên số mới'];
  return [pick(t),rr([['Dữ liệu',['Bản đầu',a===2?'Bản khác':'Bản đầu'],gold],['Quy tắc',['Mốc 8',a===1?'Mốc 9':'Mốc 8'],mint]]),st(['Đổi dữ liệu',a===2?'Có':'Không'],['Đổi quy tắc',a===1?'Có':'Không']),['Cố gắng khôi phục đúng vị trí của con số cũ.','Muốn xem kết luận nhạy ra sao với một cách chọn khác có lý do.','Đổi dữ kiện nhưng giữ câu hỏi tương ứng để xem nhận định còn đứng vững ở đâu.'][a]]
 })
 M(58,3,'mau','Cột cao hơn, tỷ lệ thấp hơn','Đọc bốn hồ sơ trong 20, tám hồ sơ trong 80. Chọn đơn vị.',({a,pick})=>{
  return [pick(['Số thiếu','Tỷ lệ thiếu']),pop([['Lần 1',a?20:4],['Lần 2',a?10:8]],a?25:10,a?'%':''),st(['Số lần sau / trước',a?'0,5':'2'],['Đơn vị',a?'Tỷ lệ':'Hồ sơ']),a?'Tỷ lệ trong các hồ sơ đem xem giảm một nửa. Kiểm cách chọn ở hai lần trước khi khái quát.':'Số hồ sơ phát hiện thiếu tăng, nhưng số hồ sơ được xem tăng tới bốn lần.']
 })
 M(58,4,'lop','Sổ công việc có những gì?','Tăng dần số lớp thông tin. Hỏi việc nào vừa trở nên dễ kiểm hơn.',({s})=>{
  let k=s.k??3,t=['Tóm tắt','Chi tiết','Bản giữa','Chạy lại','Thiết lập','Đóng gói'];
  return [range('k','Mức trong thang của sách',k,1,6),svg(159,t.map((v,i)=>chit(19+i%3*178,14+Math.floor(i/3)*70,167,57,(i+1)+' · '+v,i<k?mint:sub,i<k?.16:.045,15)).join(''),t.slice(0,k).join(', ')),st(['Lớp mới',t[k-1]],['Chứng minh đúng?','Chưa']),['Biết mục đích, có thể vẫn thiếu chi tiết chọn dòng.','Hiểu từng quyết định dự định làm.','Có thể tìm bước đầu mà số khác.','Dễ lặp quy trình trên cùng đầu vào hơn.','Giảm mơ hồ về phần mềm và môi trường.','Có thể giảm công dựng môi trường. Vẫn cần kiểm dữ liệu và suy luận.'][k-1]]
 },raw(58,'532–533'))
 M(58,5,'gia','Bốn số phía sau 1,33','Giữ A, B, C, D và lần lượt chọn từng bản danh mục. Dấu gạch chân là phần giao.',({a,pick})=>{
  let t=a?'ADE':'ACE';
  return [pick(['Danh mục 1','Danh mục 2']),books58(t),st(['Chọn','2/4'],['Nền','3/8'],['Gấp','4/3 lần']),'Có hai trong bốn cuốn đạt và ba trên tám trong nền. Hai cuốn trúng ở bản này là '+(a?'A và D.':'A và C.')]
 })
 M(58,6,'sai','Hai danh mục có khớp?','Đổi mức chi tiết trước khi xác nhận khớp.',({a,pick})=>{
  let x=a?['A','C','E']:['3 cuốn','2 trúng'],y=a?['A','D','E']:x;
  return [pick(['Đối chiếu tổng','So từng mã']),rr([['Bản 1',x,(_,i)=>a&&i===1?gold:sub],['Bản 2',y,(_,i)=>a&&i===1?mint:sub]]),st(['Số có bản đồ','3 và 3'],['Sai khác thấy được',a?'C và D':'Chưa thấy']),a?'Chỉ hai mã đổi nhãn mà cả hai tỷ số vẫn như cũ. Chưa có bằng chứng bản nào chính xác.':'Nếu chỉ cất số đếm, khó phát hiện được lúc nhãn chuyển từ cuốn này sang cuốn khác.']
 })
 M(58,7,'moc','Đổi dấu ở điểm 8','Giữ đúng một danh mục. Hai cuốn bằng 8 nằm ở hai phía của dấu bằng ra sao?',({a,pick})=>{
  return [pick(['Từ 8','Trên 8']),books58('ACE',a?'AB':'ABCD'),st(['Trong nhóm',a?'1/2':'2/4'],['Trong nền','3/8'],['Tỷ số','1,33…']),a?'C và D cùng rời nhóm. Một cuốn có bản đồ, một cuốn không. Tỷ lệ vẫn bằng một nửa.':'Bốn cuốn đạt. Số 1,33 không cho biết riêng phép so có dùng dấu bằng hay không.']
 })
 M(58,8,'duong','Đếm mũi tên đi vào câu trả lời','Bốn ô bo tròn H, I, J và K là câu trả lời. Chọn đường rồi lần ngược về ô gốc.',({a,pick})=>{
  return [pick(['Tới K','Qua H','Qua I','Qua bước R']),answers58(a),st(['Ô kết quả',4],['Lối vào J',3],['Nguồn ở đầu',1]),['K nhận thông tin từ nhánh 1, tách khỏi ba lối dẫn đến J.','Câu trả lời H đi vào J từ phía trên.','Câu trả lời I đi vào J từ phía dưới.','R có cả hai đầu vào 1 và 2. Kết quả 3 cũng góp vào J. Cùng nguồn ở đầu nên không thể đếm như ba xác nhận độc lập.'][a],'Hình vẽ lại đặt chữ cho dễ bám. P, Q và R là ba khâu xử lý. Số 1, 2, 3 chỉ bảng trung gian.']
 },raw(58,'534–535'))
 M(58,9,'hoa','Chỉ còn một ghế cho C hoặc D','Đổi một yếu tố mỗi lượt. Tìm bốn cách phối hợp hai danh mục và hai cách gỡ hòa.',({a,b,pick,other})=>{
  let z=a===b?2:1;
  return [pick(['Danh mục 1','Danh mục 2'])+other(['Lấy C','Lấy D'],'Cuốn thứ ba'),books58(a?'ADE':'ACE',b?'ABD':'ABC'),st(['Số trúng',z],['Tỷ số',z===2?'16/9':'8/9'],['So với nền',z===2?'Cao hơn':'Thấp hơn']),z===2?'A và cuốn được giữ ở chỗ thứ ba đều có bản đồ.':'Chỉ cuốn A có bản đồ trong nhóm được chọn. Ngay cả chiều so sánh cũng phụ thuộc quy ước gỡ hòa.']
 })
 M(58,10,'tron','Khớp ở hai chữ số sau dấu phẩy','Hai số nằm ở hai phía mốc 0,05. Giảm chữ số rồi nhìn lại.',({a,pick})=>{
  let q=[.0496,.0504];
  return [pick(['Đủ 4 số lẻ','Hiện 2 số lẻ']),rr([['Hiện',q.map(x=>f(x,a?2:4)),gold],['Gốc < 0,05',['Có','Không'],mint]]),st(['Mốc','0,05'],['Số qua',1]),a?'Hai số đều hiện 0,05. Phải giữ quyết định trên giá trị gốc để không bỏ sót hoặc nhận sai.':'Xét dấu nhỏ hơn, số thứ nhất qua và số thứ hai không qua.']
 })
 M(58,11,'ho-so','Nộp đủ có đồng nghĩa với dùng được?','Trong 10 bộ, 6 đã thử, 5 khớp. Màu nhạt là phần chưa kiểm.',({s})=>{
  let k=s.k??0;
  return [range('k','Giả sử khớp thêm trong 4 bộ',k,0,4),tiles(seq(10).map(i=>i<=5?['✓',mint]:i===6?['×',red]:i<=6+k?['+',gold]:['?',null]),10,'Năm khớp, một lệch và bốn chưa kiểm, trong đó thử thêm '+k+' khớp.'),st(['Khớp đã biết','5/10'],['Sau giả thiết',(5+k)+'/10'],['Tối đa','9/10']),'Dấu cộng là giả thiết. Nếu có '+k+' bộ mới khớp và những bộ chưa thử còn lại đều lệch, tỷ lệ sẽ là '+(5+k)*10+'%.']
 })
 M(58,12,'moi','Gộp có lấp mất khác biệt?','Hai kệ mỗi kệ tám cuốn, ba bản đồ. Đổi kệ rồi gộp, mỗi kệ chọn bốn.',({a,pick})=>{
  let v=[[2,4,3,8],[1,4,3,8],[3,8,6,16]][a],q=v[0]*v[3]/(v[1]*v[2]);
  return [pick(['Kệ đầu','Kệ mới','Gộp hai kệ']),rings([v[0],v[1],'Chọn'],[v[2],v[3],'Cả kệ']),st(['Tỷ số',nf(q)+'×'],['So nền',['Cao','Thấp','Bằng'][a]]),a===2?'Tỷ số gộp là một. Hai chiều trái nhau vẫn cần được trình bày nếu quan tâm tới từng kệ.':'Tính lại đúng trong một kệ chưa cho biết kết luận có giữ được ở kệ khác.']
 })

 M(58,2,'tin','Mười bài bình luận, mấy lần kiểm?','Giữ số bài bình luận cố định, thay số nguồn độc lập mà mỗi bài dẫn đến.',({a,pick})=>{
  let v=a?['A','A','B','A','A','B','B','B','C','C']:Array(10).fill('A');
  return [pick(['Cùng một lần thử','Ba lần thử']),rr([['Bài',seq(10),sub],['Lần',v,x=>({A:mint,B:gold,C:sky})[x]]]),st(['Lượt dẫn',10],['Lần khác nhau',uniq(v).length]),'Mười liên kết đến '+uniq(v).length+' lần kiểm trong ví dụ. Hãy dò về nơi ghi kết quả đầu tiên trước khi đếm.']
 })


 function sky59(m,form=0,show=false){
  let ds=form===0?[12,24]:form===1?[12+m,24-m]:[12,15];
  return svg(219,[0,1].map(j=>{
   let x=16+j*274;
   return box(x,12,254,194,sky,8,.062)+tx(x+19,42,'Đêm '+(j+1),sub,16,'start',650)+tx(x+235,42,ds[j]+(form===2?' vệt':' phiếu'),j?mint:gold,17,'end',650)+
   times(24,i=>{
    let a=x+24+i%6*41,b=75+33*Math.floor(i/6);
    if(i>=ds[j])return dot(a,b,2,line);
    let c=show&&j===0&&i>=12?mint:j?mint:gold;
    return form===2?L(a-8,b+4,a+11,b-8,c,1.7)+dot(a-8,b+4,3.6,c):box(a-12,b-12,24,24,c,4,.18)+L(a-6,b-3,a+6,b-3,c,1.8)+L(a-6,b+3,a+1,b+3,c,1.8)
   })
  }).join(''), (form===2?'Vệt':'Phiếu')+' của hai đêm '+ds.join(' và '));
 }
 covers[59]=()=>sky59(6);
 M(59,1,'dem','Ta đã đếm thứ gì?','Đổi nhãn thời gian trên cùng một chồng phiếu. Sáu phiếu đêm đầu được gửi muộn.',({a,pick})=>{
  return [pick(['Theo đêm nhận','Theo đêm thấy']),sky59(6,a,true),st(['Đêm 1',a?18:12],['Đêm 2',a?18:24],['Cả hai',36]),a?'Sáu phiếu màu xanh bên trái đã về đúng đêm nhìn thấy. Chúng vẫn đến trong đợt gửi thứ hai.':'Đây là lúc nhận thư. Chưa thể nói số sao băng tăng gấp đôi.']
 })
 M(59,2,'ghi','Đã thấy lời ghi đến đâu?','Mở từng lớp thông tin của một hồ sơ giả định. Sau mỗi bước, xác định phát biểu có thể kiểm.',({a,pick})=>{
  let d=['Bài có lời ghi','Đã đọc hồ sơ','Đã khớp số'];
  return [pick(['Đọc bài','Mở hồ sơ','Đối chiếu']),svg(105,times(3,i=>chit(7+i*188,30,166,52,d[i],i<=a?mint:sub,i<=a?.18:.06,15)+(i!==2?L(174+i*188,56,194+i*188,56,line,2):'')),d.slice(0,a+1).join(', ')),st(['Đã kiểm',d[a]],['Bước tiếp',['Tìm tệp','Khớp số','Xét phạm vi'][a]]),['Biết nơi tác giả nói đã đặt hồ sơ. Chưa thể xác nhận nội dung.','Đã nhìn tệp được dẫn. Cần khớp phiên bản và số trên báo cáo.','Khớp con số ở đúng phạm vi. Chưa đủ để bảo vệ mọi diễn giải.'][a]]
 })
 M(59,3,'cua','Ba cửa vào, mấy sổ gốc?','Giữ ba liên kết mà người đọc thấy. Lần tới đầu mối của từng đường.',({a,pick})=>{
  let k=a+1;
  return [pick(['Một sổ','Hai sổ','Ba sổ']),flow(['Trang A','Trang B','Trang C'],seq(k).map(i=>'Sổ '+i),arr(3,i=>[i,i%k])),st(['Liên kết',3],['Sổ gốc',k]),'Đây là những khả năng tự đặt. Ngay cả khi có ba sổ riêng, vẫn cần kiểm chúng có tả cùng sự kiện không.']
 })
 M(59,4,'bang','Bốn hàng không phải bốn sự kiện','Chọn một cột để cộng. Thử cộng cả cột tổng để tìm lỗi đếm hai lần.',({a,pick})=>{
  let z=[[8,4,2,4],[0,0,10,8],[8,4,12,12],[16,8,24,24]][a];
  return [pick(['Thấy đêm 1','Thấy đêm 2','Tổng phiếu','Cộng cả ba']),pan([['Phiếu',z,24,gold,{lab:['Sân 1','Hồ 1','Sân 2','Hồ 2']}]]),st(['Tổng',sum(z)],['Số hàng',4]),a===3?'Mỗi phiếu đã nằm trong một cột đêm và lại có trong cột tổng. 72 là số đếm lặp.':'Nơi gửi và đêm ghi nhận xác định hàng. Một hàng có thể tóm nhiều lời kể.']
 })
 M(59,5,'gui','Một lần chuyển, hai phía cùng đổi','Tăng số phiếu nhận muộn. Quan sát cả hai xấp giấy, rồi tìm lúc hiệu chuyển từ dương qua âm.',({s})=>{
  let m=s.t??6;
  return [range('t','Phiếu đêm 1 nhận trễ',m,0,12),sky59(m,1,true),st(['Đêm thấy 1',12+m],['Đêm thấy 2',24-m],['Đêm 2 − đêm 1',sign(12-2*m)]),m===6?'Hai xấp bằng nhau. Thêm một phiếu chuyển nữa sẽ làm hiệu giảm hai.':'Mỗi phiếu chuyển bớt một bên, thêm một bên. Tổng vẫn bằng 36.']
 })
 M(59,6,'vet','Một vệt được kể hai lần','Sổ có sáu cặp ở đêm đầu và ba cặp ở đêm sau. Xem trước và sau khi gộp.',({a,pick})=>{
  return [pick(['18 phiếu mỗi đêm','Gộp cặp đã khớp']),sky59(6,a+1),st(['Đơn vị',a?'Vệt':'Phiếu'],['Tổng',a?27:36],['Chênh lệch',a?3:0]),a?'Mỗi cặp mất một đơn vị khi chuyển sang đếm vệt. Đêm 1 còn 12, đêm 2 còn 15.':'Đã đưa phiếu về đúng đêm thấy. Cùng một vệt có thể có hai người báo.']
 })
 M(59,7,'nghi','Cặp nào cần xác minh lại?','Giữ 15 vệt của đêm sau. Cho mỗi cặp đang nghi ở đêm đầu có thể tách thành hai.',({s})=>{
  let k=s.k??3;
  return [range('k','Cặp nghi vấn trong sáu cặp',k,0,6),bounds([['Đêm 1',12,12+k,gold],['Đêm 2',15,15,mint]],20,8),st(['Hiệu ít nhất',sign(3-k)],['Nhiều nhất','+3']),k<3?'Dù tách hết các cặp đang nghi, đêm sau vẫn có nhiều vệt hơn.':k===3?'Trường hợp hòa vừa xuất hiện. Chưa có trường hợp đêm một nhiều hơn.':'Có thể đảo chiều. Hãy tìm một cách tách vừa đủ cho đêm 1 đạt 16.']
 })
 M(59,8,'cong','Hai giờ của mấy nhóm?','Hai đêm có cùng thời lượng đồng hồ. Tách riêng số phiếu và thời gian của các nhóm.',({a,pick})=>{
  let d=[[18,18],[6,12],[3,1.5],[12,15]][a];
  return [pick(['Phiếu','Giờ nhóm','Phiếu / giờ nhóm','Vệt']),pop([['Đêm 1',d[0]],['Đêm 2',d[1]]]),st(['Đêm 2 / đêm 1',nf(d[1]/d[0])+'×'],['Đơn vị',['Phiếu','Giờ nhóm','Phiếu / giờ nhóm','Vệt'][a]]),['Số lời kể sau khi chỉnh ngày như nhau.','Ba và sáu nhóm cùng làm hai giờ. Đêm sau bỏ ra gấp đôi công.','Cùng 18 lời kể. Chia cho 6 rồi cho 12, kết quả giảm một nửa.','Đã phân biệt được nhiều vệt hơn trong hồ sơ đêm 2. Còn thiếu căn cứ về toàn bộ bầu trời.'][a]]
 })
 M(59,9,'chot','Thêm thư có chắc thêm vệt?','Bốn phiếu đêm 2 tới sau hạn. Giả sử chỉ một số trong đó nói tới những vệt mới khác nhau.',({s})=>{
  let k=s.k??0;
  return [range('k','Vệt mới phân biệt',k,0,4),tiles(seq(4).map(i=>[i<=k?'Mới':'Cũ',i<=k?mint:gold]),4,'Bốn phiếu, thêm '+k+' vệt phân biệt'),st(['Phiếu',22],['Vệt',15+k],['Khoảng có thể','15–19']),'Hình đang thử một cách gán đơn giản cho bốn phiếu. Trước khi kiểm, chỉ khẳng định được khoảng 15 đến 19 vệt nếu không sửa sổ cũ.']
 })


 function map60(v){
  let xs=[127,277,427],active=xs[v],route=xs.map((x,i)=>{
   let c=i===v?gold:sub;
   return path('M280 208 V129 H'+x+' V80',c,i===v?4:1.5,'none',i===v?'':'5 3')+chit(x-58,12,116,64,'Phòng '+('ABC'[i]),c)+
   tx(x,108,[8,1,1][i]+' lượt',c,14)
  }).join('');
  return svg(241,route+path('M280 208 V129 H'+active+' V80',gold,4)+chit(217,164,126,53,'Từ sảnh',mint,1*.22)+small(280,235,'Cùng điểm xuất phát, ba tuyến'), 'A tám lượt, B và C mỗi tuyến một lượt. Đang theo tuyến '+('ABC'[v]))
 }
 covers[60]=()=>map60(0);
 M(60,1,'moi','Một dòng dẫn đi đâu?','Bốn đầu mối của một hồ sơ hư cấu. So cách đếm lối vào với cách đếm nguồn gốc.',({a,pick})=>{
  let k=a+1;
  return [pick(['Dùng chung','Hai hồ sơ']),flow(['Bài','Phụ lục','Bảng số','Ghi chú'],seq(k).map(x=>'Hồ sơ '+x),arr(4,i=>[i,i%k])),st(['Đầu mối',4],['Hồ sơ',k]),'Bốn đường vào vẫn là bốn. Số hồ sơ không tự suy được từ số đường dẫn. Đây là một khả năng tự đặt.']
 })
 M(60,2,'tuyen','Cùng sảnh nhưng khác tuyến','Đếm lượt ở từng tuyến. Mười lần chọn hướng đại diện cho mấy tuyến?',({a,pick})=>{
  return [pick(['A','B','C']),map60(a),st(['Lượt đến phòng',a===0?8:1],['Giây cũ',[18,12,15][a]],['Giây mới',[14,17,20][a]]),a?'Chỉ một lượt thử. Một con số trung bình chưa cho biết lần tới sẽ dao động ra sao.':'Tám lượt nhìn cùng tuyến gây ảnh hưởng rất lớn nếu cho mỗi lượt một phiếu.']
 })
 M(60,3,'muoi','Dòng chữ “mười lượt”','Thử hai cách phân bổ cùng phù hợp với con số lớn trên bản tóm tắt.',({a,pick})=>{
  let d=a?[4,3,3]:[8,1,1];
  return [pick(['Phân bố trong bài','Phân bố giả định']),pan([['Lượt',d,10,gold,{lab:['A','B','C']}]]),st(['Cộng',10],['Tuyến A',d[0]*10+'%']),a?'Bốn, ba, ba cũng cộng thành mười. Dòng tổng thật to vẫn chưa cho biết trọng lượng của A.':'A nhận tám phần mười số lượt. Nhìn vào con số mười thôi sẽ bỏ qua chi tiết này.']
 })
 M(60,4,'giay','Trung bình trên đơn vị nào?','Ba chênh lệch dùng cùng thứ tự mới trừ cũ. Số âm nghĩa là bớt giây.',({a,pick})=>{
  let d=a?2:-2.2;
  return [pick(['Mỗi lượt ngang nhau','Mỗi tuyến ngang nhau']),signed([['A',-4,gold],['B',5,mint],['C',5,mint],['Tổng hợp',d,sky]],6,' s'),st(['Trọng số',a?'1 · 1 · 1':'8 · 1 · 1'],['Chênh',sign(d)+' giây']),a?'Ba tuyến cùng trọng lượng, tổng là 6 giây chia ba. Mỗi tuyến quan trọng như nhau trong câu hỏi này.':'Bớt 32 giây ở A trong khi thêm 10 giây ở B và C. Chia −22 cho mười lượt.']
 })
 M(60,5,'phieu','Tám lần đi tuyến A','Cho người thứ chín cũng đi A. Một tuyến mới có xuất hiện không?',({s})=>{
  let k=s.k??8;
  return [range('k','Số lượt ở A',k,1,10),tiles([...seq(k).map(i=>['A',gold]),['B',mint],['C',sky]],6,'A có '+k+' lượt, B và C mỗi tuyến một lượt'),st(['Số lượt',k+2],['Số tuyến',3],['Giây / lượt',sign((10-4*k)/(k+2))]),'Số lượt thay đổi trọng lượng của A trong trung bình. Số tuyến phân biệt vẫn là ba.']
 })
 M(60,6,'hoa','Tuyến A phải chiếm bao nhiêu?','Chia tổng thành 45 phần để biểu diễn được cả một phần ba, năm phần chín và bốn phần năm.',({s})=>{
  let k=s.k??25,p=k/45,m=(5-9*p);
  return [range('k','Phần dành cho A trên 45',k,0,45),svg(149,box(56,24,448*p,26,gold,2)+box(56+448*p,24,448*(1-p),26,mint,2)+small(56,78,'A '+pct(p,2),gold,'start')+small(504,78,'B và C '+pct(1-p,2),mint,'end')+L(56,107,504,107,line,2)+L(56+448*5/9,96,56+448*5/9,120,ink,1.4)+dot(56+448*p,107,7,gold)+small(56+448*5/9,141,'Mốc 5/9'),k+' trong 45 phần ở A'),st(['Chênh lệch',sign(m)+' giây'],['Bản mới',k<25?'Chậm hơn':k===25?'Hòa':'Nhanh hơn']),k===25?'Mốc hòa đúng 25/45 = 5/9. Tăng một phần của A làm hiệu đi xuống.':'Hiệu là 5 trừ 9 lần tỷ trọng A. Chia số phần của A cho 45 trước.']
 })
 M(60,7,'quen','Điều gì giúp bớt bốn giây?','Giả sử hai lý do cộng lại vừa đủ bốn giây. Cho một phần mức cải thiện đến từ quen đường.',({s})=>{
  let q=s.t??0;
  return [range('t','Bớt nhờ quen đường',q,0,4,1,' s'),pop([['Quen đường',q],['Đổi sơ đồ',4-q],['Cả hai',4]],4,' s'),st(['Điểm đầu',18],['Sau đổi',14]),'Có thể chia bốn giây bằng nhiều cách trong mô hình minh họa. Thiếu thay đổi về thứ tự thử thì chưa thể tách riêng hai lý do.']
 })
 M(60,8,'loi','Giá của một lần đi nhầm','So tổng thời gian khi chi phí đi nhầm đổi. Hình cũ có 1/10 lượt sai, hình mới 3/10.',({s})=>{
  let k=s.k??30,v=[18+k*.1,14+k*.3];
  return [range('k','Giây trả thêm cho một lỗi',k,0,60,2),pop([['Sơ đồ cũ',v[0]],['Sơ đồ mới',v[1]]],32,' s'),st(['Chọn hướng','−4 giây'],['Tổng mới − cũ',sign(rnd(v[1]-v[0]))+' giây']),k===20?'Chọn hướng bớt bốn giây nhưng phần sai thêm đúng bốn. Cả hai tổng bằng 20 giây.':k>20?'Chi phí sai tăng thêm đã vượt bốn giây tiết kiệm. Tới nơi muộn hơn dù chọn sớm.':'Bớt thời gian chọn còn đủ bù chi phí sai tăng thêm.']
 })
 M(60,9,'ket','Giữ lời nào trên biển chỉ dẫn?','Đổi đối tượng của lời hứa. Kiểm phần đã được đo.',({a,pick})=>{
  return [pick(['Mười lượt','Ba tuyến','Mọi khách']),svg(114,note(['Mỗi lượt có cùng phần','Mỗi tuyến có cùng phần','Ngoài những tuyến đã đo'][a])+chit(104,50,352,48,['−2,2 giây mỗi lượt','+2 giây mỗi tuyến','Chưa có căn cứ'][a],a===2?sky:mint),['Theo lượt giảm 2,2','Theo tuyến tăng 2','Chưa biết'][a]),st(['Tuyến có số',3],['Khái quát?',a===2?'Cần thêm':'Trong bài']),['Chỉ nói về thời gian chọn hướng, đúng thành phần lượt được quan sát.','Mô tả theo tuyến hiện có. Từng tuyến nhận trọng lượng ngang nhau.','Chưa có căn cứ rằng mọi khách ở mọi tuyến sẽ tới sớm hơn. Cần dữ kiện về khách, đường và kết quả thực muốn đo.'][a]]
 })


 function score61(a){
  const z=['?','3','8','9'][a],known=!!a;
  return svg(214,box(206,14,148,81,sub,8,.095)+small(280,37,'Nhãn kiểm tra')+tx(280,77,z,a?mint:gold,33,'middle',700)+[3,8].map((k,i)=>{
   let cx=i?420:140,c=known?(Number(z)===k?mint:gold):sub;
   return L(280,95,cx,123,line,2)+chit(cx-105,125,210,55,(i?'B':'A')+' đọc '+k+'   ·   '+(!known?'chưa chấm':Number(z)===k?'đúng':'sai'),c,.15)
  }).join('')+small(280,205,'Một phiếu cũ, hai cách đọc'), 'A đọc 3. B đọc 8. Nhãn kiểm tra '+z)
 }
 covers[61]=()=>score61(0);
 M(61,1,'nhan','Hai máy đọc khác nhau','Đổi nhãn chuẩn. Quan sát trường hợp cả hai cùng sai.',({a,pick})=>{
  return [pick(['Chưa xét','Nhãn 3','Nhãn 8','Nhãn 9']),score61(a),st(['Máy bất đồng','Có'],['Máy đúng',['Chưa rõ','A','B','Không có'][a]]),a===0?'Biết hai kết quả khác nhau chưa cho biết ai khớp với tờ phiếu.':a===3?'Vì có nhiều hơn hai khả năng, bất đồng vẫn có thể đi với cả hai đều sai.':'Đây là giả định về nhãn. Chất lượng nhãn kiểm tra vẫn cần bằng chứng.']
 })
 M(61,3,'lap','Hai câu hỏi độc lập về hồ sơ','Đổi mức mô tả công việc rồi thay độ đúng của nhãn được chép vào bảng.',({a,b,pick,other})=>{
  let x=1-b;
  return [pick(['Đủ hồ sơ','Thiếu phiên bản'])+other(['Nhãn khớp','Nhãn nhầm'],'Nhãn chuẩn'),rr([['Thuộc tính',['Lặp bảng','Đúng với phiếu'],sub],['Đối chiếu',[a?'Chưa đủ':'Được',x?'Khớp':'Lệch'],(v,i)=>(i?x:!a)?mint:gold]]),st(['Tính lại',a?'Chưa rõ':'Được'],['Nhãn',x?'Đúng':'Sai']),a?'Thiếu dấu vết có thể cản trở tính lại, chưa cho phép kết luận nhãn đúng hay sai.':x?'Ở ví dụ này có hai phép so độc lập, một với bảng cũ và một với phiếu.':'Cả hai người có thể dùng đúng cùng một nhãn bị ghi sai. Sự đồng ý chưa sửa được nhãn.']
 })
 M(61,4,'hiem','Đa số đúng có bỏ lọt cả lớp ít gặp?','Chọn mẫu số cho mỗi cách chấm trên bộ một trăm phiếu.',({a,pick})=>{
  let v=[[90,93],[0,80],[100,100*85/90],[50,50*(85/90+8/10)]][a];
  return [pick(['Tất cả','10 có dấu','90 không dấu','Cân hai lớp']),pop([['Máy R',v[0]],['Máy S',v[1]]],100,'%'),st(['R đúng',pct(v[0]/100,2)],['S đúng',pct(v[1]/100,2)]),['R đoán không dấu mọi lúc, vẫn đúng 90 trên 100. Tách nhóm nhỏ ra xem.','Không nhận được phiếu có dấu nào trong mười phiếu là điều bị điểm tổng che khuất.','R thắng trên riêng 90 phiếu không dấu. Chưa đưa ra khuyến nghị cho mọi bài.','Tính trung bình hai tỷ lệ đúng riêng. Mỗi lớp nhận một nửa trọng lượng.'][a]]
 })
 M(61,5,'nam','Cùng ngày phát hành, khác bộ đáp án','Dùng ngày trên trang 551 để nhận diện công bố. Hai phiên bản đáp án bên dưới hoàn toàn giả định.',({a,pick})=>{
  return [pick(['Còn mỗi ngày','Ghi thêm bản','Thêm danh sách ô']),rr([['Ngày',['16/07/2018','16/07/2018'],sub],['Bản',a?['I','II']:[null,null],gold],['Ô xét',a===2?['1 đến 100','1 đến 95']:[null,null],mint]]),st(['Biết bản?',a?'Có':'Chưa'],['Biết phạm vi?',a===2?'Có':'Chưa']),['Ngày công bố không cho biết bản nhãn và các ô được chấm.','Tên hai bản khác nhau. Còn phải tìm thay đổi nằm ở đâu.','Năm ô cuối không còn nằm trong phép so thứ hai, nên cần báo riêng cả phần giao.'][a]]
 })
 M(61,6,'trong','Khi một phiếu vuông chưa thể chấm','Giữ dự đoán 7, 4, 2. Đổi quy tắc đối với nhãn ở giữa.',({a,pick})=>{
  return [pick(['Chỉ ô có đáp án','Coi thiếu là sai','Giả sử nhãn 4']),rr([['Phiếu',['Tròn','Vuông','Tam giác'],sub],['Dự đoán',[7,4,2],gold],['Đáp án',[7,a===2?4:null,2],mint]]),st(['Số đúng',['2/2','2/3','3/3'][a]],['Đã rõ nhãn',a===2?'3/3':'2/3']),['Hai câu đúng trên hai câu có thể chấm, độ phủ hai phần ba.','Quy ước phạt ô thiếu đổi mẫu số. Không có bằng chứng dự đoán 4 sai.','Xem xét riêng giả thuyết người thẩm định xác nhận 4. Không dùng tình huống giả làm chứng cứ.'][a]]
 })
 M(61,7,'sua','Một nhãn làm điểm chênh dịch hai đơn vị','Trên 99 ô còn lại, A đúng 97 và B đúng 94. Đổi nhãn của ô cuối.',({a,pick})=>{
  let x=97+(a===0),y=94+(a===1);
  return [pick(['Giữ 3','Sửa 8','Giả sử 9']),score61(a+1),st(['A đúng',x],['B đúng',y],['A trừ B',sign(x-y)]),['Chỉ A thêm một điểm so với 99 ô đã chấm.','So với nhãn cũ, A mất một và B được một. Hiệu giảm từ 4 còn 2.','Cả hai cùng sai ở ô xét, phần còn lại quyết định toàn bộ chênh lệch.'][a]]
 })
 M(61,8,'mo','Bộ đề rõ đến đâu?','Giữ bốn tỷ lệ đúng trong hai nhóm. Điều chỉnh phần trăm ô mờ để tìm điểm đổi hạng.',({s})=>{
  const p=s.p??10,A=x=>98-.38*x,B=x=>94-.06*x,X=x=>58+x*4.65,Y=y=>192-3.6*(y-58);
  const graph=svg(240,times(5,i=>{let k=60+i*10;return small(38,Y(k)+4,k)+L(52,Y(k),530,Y(k),line,1,'3 4')})+L(X(p),26,X(p),199,sub,1.8,'3 3')+
    [[A,gold],[B,mint]].map(([fn,c])=>L(X(0),Y(fn(0)),X(100),Y(fn(100)),c,3)+dot(X(p),Y(fn(p)),5.5,c)).join('')+
    small(78,21,'A',gold)+small(140,21,'B',mint)+times(5,i=>small(X(i*25),213,25*i+'%'))+small(276,235,'Phần ô mờ trong bộ đề'), 'Tỷ lệ đúng của A '+nf(A(p))+'%, B '+nf(B(p))+'% khi có '+nf(p)+'% ô mờ');
  return [range('p','Ô mờ',p,0,100,2.5,'%'),graph,st(['A đúng',nf(A(p))+'%'],['B đúng',nf(B(p))+'%'],['A − B',sign(rnd(A(p)-B(p)))+' điểm %',sky]),p===12.5?'Cả hai đạt 93,25%. Mỗi điểm trên đường giả định hiệu năng từng lớp không đổi.':'Trục đứng là phần trăm đúng. Chênh lệch tính bằng điểm phần trăm. A có lợi trên ô rõ, B có lợi trên ô mờ.']
 })
 M(61,9,'chung','Hai khoảng chồng nhau, còn phân định được?','Trên 200 ô đã chấm A đúng 158, B đúng 182. Có 50 ô bỏ ngỏ. Đổi cách sử dụng thông tin chung.',({a,pick})=>{
  return [pick(['Xét từng máy','Ghép theo ô']),a?bounds([['B − A',9,39,mint]],50,-10):bounds([['A',158,208,gold],['B',182,232,mint]],240,140),st(['Hiệu đã biết','+24'],['Cận dưới',a?'+9':'−26'],['Cận trên',a?'+39':'+74']),a?'Có 35 ô cùng dự đoán nên cùng được điểm hoặc cùng mất. Chỉ 15 ô khác nhau làm thay đổi hiệu.':'Các khoảng riêng không xét ràng buộc trên cùng ô. Không thể đồng thời cho A được và B mất ở toàn bộ 50 ô nếu hai máy trùng 35 dự đoán.']
 })
 M(61,10,'chan','Bao nhiêu ô đồng ý thì đủ?','Giữ 50 ô chưa có nhãn. Dịch số ô hai máy trả lời giống nhau để xem cận dưới đi qua 0.',({s})=>{
  let k=s.k??27,m=50-k,l=24-m,h=24+m;
  return [range('k','Số ô cùng dự đoán',k,0,50),signed([['Ít nhất',l,l>0?mint:gold],['Đã chấm',24,sky],['Nhiều nhất',h,mint]],75),st(['Bất đồng',m],['B − A thấp nhất',sign(l)],['B hơn?',l>0?'Chắc chắn':l===0?'Có thể hòa':'Chưa rõ']),l>0?'Kể cả khi mọi ô khác nhau đều có lợi cho A, B vẫn hơn. Không cần cả hai phải cùng đúng ở ô đồng ý.':l===0?'Nếu 24 ô khác nhau đều nghiêng về A thì hai máy hòa. Chỉ thêm một ô giống nhau là đủ giữ ngôi đầu.':'Theo giới hạn này vẫn còn khả năng A lật ngược. Cần biết thêm dự đoán nào trùng nhau hoặc có nhãn đáng tin.']
 })
 M(61,11,'chot','Đọc lại lời hẹn cuối trang','Đánh dấu câu hỏi mình đang đặt và kiểm chứng cứ đang có.',({a,pick})=>{
  let v=['Mất công làm lại','Máy chính xác hơn','Có hứa xét tiếp'][a];
  return [pick(['Công sức','Độ đúng','Dự định']),svg(101,chit(44,23,230,51,v,gold)+L(275,49,314,49,line,2)+chit(315,23,215,51,a===1?'Chưa trả lời':'Có lời nhận xét',mint),v),st(['Trang',554],['Đã xếp hạng?','Chưa']),['Có nhận định về khó khăn khi thử tính lại. Hãy ghi đó là đánh giá của tác giả, ở thời điểm đọc.','Cần mốc chuẩn và phần so độ đúng. Lời phê về khả năng tái tính chưa cho ta bảng xếp hạng.','Một lời hẹn quay lại chỉ định hướng cho phần sau, không thay thế kết quả.'][a]]
 },raw(61,554))

 M(61,2,'kho','Điều gì ở lại khi quản thủ đi vắng?','Có hai ngoại lệ trong 12 mục. Ai có thể tra đủ quy tắc từ hồ sơ?',({a,pick})=>{
  let saved=a===2?12:10,person=a?12:10;
  return [pick(['Chỉ sổ cũ','Quản thủ kể thêm','Bổ sung vào sổ']),rings([person,12,'Người đọc hôm nay'],[saved,12,'Người sau chỉ có sổ']),st(['Biết thêm nhờ kể',person-saved],['Còn thiếu trong sổ',12-saved]),['Cùng thiếu hai quy ước.','Hôm nay có thể hỏi đủ. Người kiểm ở nơi khác chỉ nhận được quy tắc cho mười mục.','Lưu lại hai ngoại lệ giúp người sau áp dụng cùng cách đọc. Việc đó chưa chứng minh quy tắc là hợp lý.'][a]]
 })


 const strip62=(known=[1,2,3,8],ran=[4,7,9])=>svg(206,arr(2,j=>{
  let d=j*6,y=17+j*96;
  return tx(92,y+47, j?'Khối 2':'Khối 1',sub,15,'end')+times(6,i=>{
   let k=d+i+1,x=111+i*73,b=known.includes(k),c=ran.includes(k),h=b?gold:c?mint:sub;
   return small(x+32,y+15,'Ngày '+k)+chit(x,y+27,65,48,b&&c?'Lệch':b?'Nghỉ':c?'Chạy':'?',h,b||c?.19:.055,15)
  })
 }).join(''),'Sổ phà. Ngày nghỉ '+known.join(', ')+'. Ngày chạy '+ran.join(', ')+'. Còn lại chưa rõ.');
 covers[62]=()=>strip62();
 M(62,1,'phien','Dòng nào thuộc nguồn nào?','Phân biệt lời giới thiệu của sách với ví dụ học thêm. Mỗi loại bằng chứng trả lời một câu hỏi khác.',({a,pick})=>{
  let t=['Dòng báo đang viết','Sổ phà 12 ngày','Lưới 24 ô'][a],k=['Trang 556','Bài BioAtlas','Sổ Colab'][a];
  return [pick(['Dòng trạng thái','Sổ phà','Lưới']),svg(109,chit(13,27,220,51,t,gold)+edge([231,52],[323,52],sub,1.6,7)+chit(325,27,222,51,k,mint),t+' từ '+k),st(['Có ở tr. 556?',a?'Không':'Có'],['Vai trò',a?'Tập suy luận':'Phạm vi sách']),a?'Đây là ví dụ BioAtlas tự đặt để thử giới hạn kết luận. Không dùng nó làm bằng chứng lịch sử.':'Cụm báo chưa hoàn tất là một phần phải giữ khi ghi nguồn. Đoạn chưa hoàn chỉnh không tự cho một kết quả.']
 })
 M(62,2,'tu','Chỉ đổi hai chữ','So hai câu tiếng Việt minh họa mức chắc chắn. Chú ý từ đứng trước phần phân loại.',({a,pick})=>{
  let w=a?'chắc chắn':'có thể';
  return [pick(['Giữ độ dè dặt','Nâng lên khẳng định']),svg(123,note('Một cách giải thích về phân loại')+chit(169,47,220,52,w,a?gold:mint,.15,19),w),st(['Mức chắc chắn',a?'Đã tăng':'Được giữ'],['Bằng chứng mới','Không']),a?'Hai chữ mới làm câu mạnh lên dù ta không có dữ kiện thêm. Cần trở về mức dè dặt của nguồn.':'Từ chỉ khả năng gắn với nhận định đang xét. Đừng biến tất cả các mốc khác thành phỏng đoán chỉ vì câu này có độ dè dặt.']
 })
 M(62,3,'moc','Hai thẻ ngày tháng','Hai cụm số cùng xuất hiện trong một câu. Chọn đúng sự kiện mà mỗi số mô tả.',({a,pick})=>{
  let v=a?'Năm 2008':'Khoảng 41.000 năm trước',k=a?'Tìm thấy mảnh xương':'Thời điểm cá thể sống';
  return [pick(['Cá thể','Phát hiện']),svg(134,note(v,gold)+L(280,43,280,65,mint,1.5)+chit(120,66,320,48,k,mint),v+' · '+k),st(['Mốc',a?'Lịch':'Ước lượng'],['Đối tượng',a?'Phát hiện':'Cá thể']),a?'Một hiện vật cổ có thể được tìm thấy rất gần đây. Chưa biết tuổi chỉ từ năm phát hiện.':'Đây là ước lượng như sách đã ghi cho một cá thể. Không lấy làm tuổi thọ hoặc niên đại duy nhất của toàn nhóm.']
 },raw(62,556))
 M(62,4,'mot','Từ một cá thể đến cả nhóm','Trong mô hình giấy, chỉ có hồ sơ thứ nhất xác nhận một dấu. Thử điền những hồ sơ khác.',({a,pick})=>{
  let ds=seq(8).map(i=>i===1?['1',mint]:a===0?['?',null]:[a===1?'0':'1',gold]);
  return [pick(['Giữ khoảng trống','Giả sử đều 0','Giả sử đều 1']),tiles(ds,8,'Hồ sơ một có dấu, bảy hồ sơ còn lại '+['chưa thấy','giả định không','giả định có'][a]),st(['Đã xác nhận','1 hồ sơ'],['Có dấu',a===0?'1–8':a===1?'1/8':'8/8']),a?'Ô màu vàng là giả định. Có thể đổi hoàn toàn phần này trong khi hồ sơ đầu vẫn đúng.':'Tám hồ sơ chỉ là minh họa. Một trường hợp xác nhận đủ cho câu có ít nhất một, chưa đủ cho câu tất cả.']
 })
 M(62,5,'phim','Thời điểm kể và thời điểm tìm','Gắn một nhãn thời gian vào đúng loại vật chứng. Khoảng cách các ô là để đọc, không theo số năm.',({a,pick})=>{
  let d=['1890','1912','1998'],t=['Việc kể lại','Chép xong','Tìm bản chép'];
  return [pick(['Bìa','Lời cuối','Sổ tiếp nhận']),svg(148,L(93,73,467,73,line,2)+times(3,i=>{
   let c=i===a?gold:sub,x=94+i*186;return tx(x,42,d[i],c,17,'middle',650)+dot(x,73,i===a?8:4,c)+small(x,114,t[i],c)
  }),d[a]+' · '+t[a]),st(['Năm',d[a]],['Đang hỏi',t[a]]),['Bìa hướng về tháng sáu năm 1890. Cần căn cứ khác để xác nhận từng ngày trên sổ.','Một bản chép về chuyện 1890 có thể hoàn thành năm 1912.','Năm 1998 định ngày tìm được bản chép, không định ngày bến phà hoạt động.'][a]]
 })
 M(62,6,'pha','Ô mờ có phải ngày nghỉ?','Cho thêm một số ngày nghỉ vào năm ô chưa đọc. Các vị trí được điền từ trái sang phải chỉ là một cách dựng.',({s})=>{
  let k=s.k??0,q=[5,6,10,11,12];
  return [range('k','Ngày nghỉ giả sử thêm',k,0,5),strip62([1,2,3,8,...q.slice(0,k)],[4,7,9,...q.slice(k)]),st(['Nghỉ trên phần rõ','4/7'],['Giả định',(4+k)+'/12'],['Quá nửa?',k>=3?'Có':'Không']),k===2?'Sáu trong mười hai là đúng một nửa. Câu “quá nửa” cần nhiều hơn sáu.':'Thay phần khuyết mà giữ nguyên cả bảy dòng có thể đọc. Tổng số ngày nghỉ có thể từ bốn tới chín.']
 })
 M(62,7,'cach','Biết tổng mà chưa biết ngày','Giữ hai tổng bốn và ba. Lật sáu cách điền. Chú ý ngày 5.',({s})=>{
  let k=(s.t??1)-1,run=[5+Math.floor(k/3),10+k%3],stop=[5,6,10,11,12].filter(v=>!run.includes(v));
  return [range('t','Cách điền',k+1,1,6),strip62([1,2,3,8,...stop],[4,7,9,...run]),st(['Nghỉ khối 1','4/6'],['Nghỉ khối 2','3/6'],['Ngày 5',run.includes(5)?'Chạy':'Nghỉ']),'Ngày 5 và 6 phải có đúng một ngày chạy. Ngày 10, 11 và 12 cũng có đúng một ngày chạy. Hai lựa chọn nhân ba cho sáu cách.']
 })
 M(62,8,'ve','Vé bán khác vé đã dùng','Vé ghi ngày 5, 10, 11. Xác nhận lần lượt từng vé đã dùng rồi kiểm tổng nghỉ ở khối sau.',({s})=>{
  let k=s.k??0,q=[5,10,11].slice(0,k),top=4-Math.max(0,k-1);
  return [range('k','Vé xác nhận đã đi',k,0,3),strip62([1,2,3,8],[4,7,9,...q]),st(['Nghỉ khối 2 tối đa',top],['Khớp tổng 3?',k===3?'Không':'Còn có thể']),['Mới bán chưa chứng minh đã có chuyến ở ba ngày đó.','Ngày 5 đã chạy. Nếu giữ tổng khối đầu thì ngày 6 nghỉ.','Tối đa ba ngày nghỉ ở khối sau. Hai ngày 11, 12 cùng phải nghỉ nếu giữ tổng.','Ngày 11 chạy tạo mâu thuẫn. Không tự ý gạch một nguồn chỉ để khớp số.'][k]]
 })
 M(62,9,'bien','Nới một giả định về bảy dòng rõ','Để riêng tổng khối và các vé. Cho phép một dòng rõ bị chép sai.',({a,pick})=>{
  return [pick(['Đều chính xác','Có thể sai một']),bounds([['Nghỉ',4-a,9+a,mint]],12),st(['Ít nhất',4-a],['Nhiều nhất',9+a],['Đã đóng hồ sơ?','Chưa']),a?'Một dòng nghỉ chuyển thành chạy cho cận dưới. Một dòng chạy chuyển thành nghỉ cho cận trên. Không cần hai lỗi cùng lúc.':'Chưa quan sát năm ngày, chỉ bốn ngày nghỉ là chắc chắn.']
 })

 M(62,3,'tuoi','Hai cách ghi tuổi của cùng một mẫu','Trên cùng một thước thời gian, số 41.000 trong sách nằm ở đâu so với khoảng tuổi của mẫu Denisova 3 trong nghiên cứu năm 2019? Chọn từng cách đọc rồi đặt cạnh nhau.',({a,pick})=>{
  const X=k=>44+(k-35)*10.4,x=X(41),g=X(51.6),h=X(76.2),both=a===2;
  let axis=L(X(35),153,X(80),153,sub,1)+[35,40,45,50,55,60,65,70,75,80].map(k=>L(X(k),150,X(k),160,sub,1)+small(X(k),177,k)).join('')+tx(278,205,'Nghìn năm trước   ·   Xa hơn về quá khứ →',sub,15);
  let point=a===1?'':tx(x,28,'≈ 41.000',gold,18,'middle',700)+L(x,39,x,152,gold,2.4)+tx(x+13,58,'Sách, tr. 556',gold,15,'start');
  let interval=a===0?'':tx((g+h)/2,83,'Mô hình 4 · 95,4%',mint,16,'middle',650)+L(g,101,h,101,mint,6)+L(g,91,g,111,mint,2)+L(h,91,h,111,mint,2)+tx(g,132,'51.600',mint,16)+tx(h,132,'76.200',mint,16);
  return [pick(['Sách','Douka và cộng sự','So trên cùng thước']),svg(222,axis+point+interval,['Sách ghi khoảng 41 nghìn năm trước.','Khoảng từ 51,6 đến 76,2 nghìn năm trước.','Mốc xấp xỉ 41 nghìn nằm ngoài khoảng, gần hiện tại hơn.'][a]),
    both?st(['Đến đầu gần','10.600 năm'],['Độ rộng khoảng','24.600 năm']):a?st(['Đầu gần','51.600'],['Đầu xa','76.200']):st(['Cách ghi','Xấp xỉ'],['Độ bất định','Chưa nêu']),
    ['Vạch vàng đánh dấu số tròn mà sách nhắc tới. Chỉ từ chữ “khoảng” ta chưa thể vẽ một dải sai số.','Thanh ngang nối hai đầu của khoảng tuổi ước lượng. Màu đều chỉ giúp đọc hai đầu. Nó không cho biết mọi tuổi trong khoảng có xác suất như nhau.','Mốc của sách nằm bên trái đầu gần của khoảng. Khoảng cách 10.600 năm ở đây là chênh lệch giữa hai con số được nêu. Ta chưa biết chính xác tuổi thật.'][a]]
 },'BioAtlas vẽ lại trên thước chung · Handbook tr. 556 và Douka và cộng sự (2019), Hình 4')

 return {all,render,covers};
})();
window.Art={cover,render};
})();
