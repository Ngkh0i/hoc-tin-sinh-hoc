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
 if(DV.covers[n] && /^[D-H]$/.test(dataB.phase))return DV.covers[n]();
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


// Thước, thẻ hồ sơ và dòng thời gian dùng chung ở phần đọc bằng chứng.
const Hv=(()=>{
 const rect=(x,y,w,t,c=gold,h=40)=>box(x,y,w,h,c,4,.12)+tx(x+w/2,y+h/2+6,t,c,16,'middle',600);
 const seam=(a,b,y,c=sub)=>L(a,y,b,y,c,1.6)+path('M'+(b-7)+' '+(y-4)+'l7 4 -7 4',c,1.5);
 function stage(names,hi=-1,vals=[],cs=[]){
  const w=544/names.length;
  return svg(vals.length?143:112,names.map((k,j)=>{
   const x=8+j*w+w/2,c=cs[j]||(hi===j?gold:hi>j?mint:sub);
   return (j?seam(x-w+24,x-25,36,c):'')+dot(x,36,20,c)+dot(x,36,18,deep)+tx(x,42,j+1,c,16)+tx(x,85,k,c,16,'middle',650)+(vals.length?tx(x,116,vals[j]??'?',ink,15):'')
  }).join(''),names.map((a,i)=>a+' '+(vals[i]||'')+(i===hi?' · đang xét':'')).join('. '))
 }
 function grid(head,rows,lits=[],colors=[gold,mint,sky,red],widths=null){
  const wd=widths||head.map(()=>536/head.length);
  return svg(53+39*rows.length,[head,...rows].map((r,i)=>r.map((v,j)=>{
   const x=12+sum(wd.slice(0,j)),y=8+39*i,ix=lits.findIndex(([a,b])=>(a===i||a===-1)&&(b===j||b===-1)),c=ix<0?i?ink:sub:colors[ix%colors.length]||gold;
   return box(x+1,y,wd[j]-3,36,c,4,ix>=0?.16:i?.025:.08)+tx(x+wd[j]/2,y+23,v,c,15,'middle',ix<0?520:700)+(ix>=0?L(x+6,y+35,x+wd[j]-9,y+35,c,1.7):'')
  }).join('')).join(''),[head,...rows].map(r=>r.join(' ')).join('. ')+'. '+lits.map(([a,b])=>(a>0?'Dòng '+a:'')+(b>=0?' cột '+head[b]:'')).join(', '));
 }
 function join(ls,rs,pairs,la='A',lb='B',flag=0){
  let h=Math.max(ls.length,rs.length)*44+53,Y=(i,ns)=>42+(i+.5)*(h-50)/ns.length;
  return svg(h,tx(97,26,la,gold,16)+tx(463,26,lb,mint,16)+pairs.map(([i,j,c],m)=>{
   let a=Y(i,ls),b=Y(j,rs);return path('M180 '+a+' C258 '+a+' 300 '+b+' 380 '+b,c||[mint,sky,gold,red][i%4],flag===m?3:2,'none',flag===m?'':'5 3')
  }).join('')+[ls,rs].map((ns,k)=>ns.map((v,i)=>{
   let c=pairs.some(p=>p[k]===i)?(k?mint:gold):sub;return rect(k?380:15,Y(i,ns)-16,165,v,c,32)
  }).join('')).join(''),la+': '+ls.join(', ')+'. '+lb+': '+rs.join(', ')+'. '+(pairs.map(([i,j])=>ls[i]+' ↔ '+rs[j]).join('. ')||'Chưa nối cặp'))
 }
 function pad(y,c,names,note,lead=0){
  const W=480/names.length,x=40;
  return tx(280,y-13,note,c,16,'middle',650)+names.map((t,i)=>{
   const b=x+i*W,s=Array.isArray(t)?t:[t,c];return rect(b+1,y,W-2,s[0],s[1],37)+tx(b+W/2,y+57,i+1+lead,sub,14)
  }).join('');
 }
 function strip(t,n,from,to,cap='Từ vạch tới vạch'){
  const x=35,w=490/n;
  return svg(161,tx(280,18,cap,ink,15)+times(n+1,i=>L(x+i*w,50,x+i*w,100,sub,1.2)+tx(x+i*w,42,i,sub,14))+times(n,i=>{
   const c=i>=from&&i<to?gold:sub;return box(x+w*i+2,54,w-4,40,c,3,.16)+tx(x+w*(i+.5),80,t[i]??'',c,16,'middle',650)+small(x+w*(i+.5),119,i+1,c);
  })+L(x+from*w,49,x+to*w,49,gold,4)+tx(280,147,'Số ô đếm từ một',sub,15),cap+' · các ô được chọn '+t.slice(from,to).join(', '))
 }
 function fraction(z,alt=''){
  return svg(z.length*59+13,z.map(([k,num,den,c=gold],i)=>{
   const w=288/den,y=29+i*59;
   return tx(124,y+5,k,ink,15,'end',600)+times(den,j=>box(138+j*w,y-12,w-1.8,24,j<num?c:sub,2,j<num?.85:.19))+tx(548,y+5,num+' / '+den,c,16,'end',650)
  }).join(''),alt||z.map(([k,a,b])=>k+' '+a+' trên '+b).join('. '))
 }
 function book(x,y,t,c=gold,tag='',h=90,w=60){
  return box(x,y,w,h,c,4,.18)+L(x+6,y+3,x+6,y+h-3,c,1.8)+box(x+11,y+9,w-19,4,c,1,.8)+tx(x+w/2+2,y+h*.54,t,c,16,'middle',650)+tx(x+w/2+2,y+h-10,tag,ink,14)
 }
 return {rect,seam,stage,grid,join,pad,strip,fraction,book};
})();

;(()=>{
// Cùng sáu phiếu có thể phù hợp với nhiều cách gắn mã cây.
const names=['Mơ','Mơ','Lan','Cúc','Cúc','Cúc'], counts=[2,4,6,9,9,9];
const flower=(x,y,c)=>L(x,y+7,x,y+24,c,2)+path('M'+x+' '+(y+21)+' Q'+(x+2)+' '+(y+10)+' '+(x+12)+' '+(y+14)+' Q'+(x+8)+' '+(y+22)+' '+x+' '+(y+21),c,1,c)+times(6,i=>dot(x+7*Math.cos(i*Math.PI/3),y+7*Math.sin(i*Math.PI/3),4,c))+dot(x,y,4,paper);
function six(ids){
 return svg(188,times(6,i=>{
  const c=[gold,gold,sky,mint,mint,mint][i],x=11+90*i;
  return box(x,10,83,166,c,9,.095)+box(x+18,6,47,9,c,4,.56)+small(x+41,35,'0'+(i+1),sub)+flower(x+41,59,c)+tx(x+41,106,names[i],c,18,'middle',700)+small(x+41,129,counts[i]+' nụ')+chit(x+10,137,63,31,ids?ids[i]:'?',c,.17);
 }).trim(),names.map((v,i)=>'Phiếu '+(i+1)+' ghi '+v+', '+counts[i]+' nụ, mã '+(ids?ids[i]:'chưa lộ')).join('. '));
}
covers[1]=()=>six();
M(1,1,'chong-phieu','Dưới mỗi tên còn một thẻ','Giữ nguyên cả sáu số nụ. Chọn một cách gắn mã giả định rồi đếm mã khác nhau trong từng chồng.',({a,pick})=>{
 const d=[['M1','M1','L1','C1','C1','C1'],['M1','M2','L1','C1','C1','C1'],['M1','M2','L1','C1','C2','C3']][a];
 return [pick(['Mỗi tên một cây','Mơ có hai cây','Mỗi phiếu một cây']),six(d),st(['Phiếu',6],['Tên',3],['Mã cây',uniq(d).length,sky]),['Các lần ghi dưới cùng một tên đều về cùng mã. Đây là một cách giải thích được sáu phiếu.','Hai phiếu Mơ giờ thuộc hai cây riêng. Tổng nụ qua các lượt vẫn là 39.','Cả ba số 9 vẫn đứng cạnh nhau nhưng đến từ ba cây Cúc khác nhau. Giá trị bằng nhau chưa chứng minh cùng một cây.'][a],'Một thay đổi chỉ ở hàng cuối cũng đủ làm thay đổi câu trả lời về số cây. Muốn chọn trong các giả định này, cần chứng cứ nhận dạng từ vườn.'];
});
M(1,2,'hoc-lieu','Chọn nguồn cho điều còn khuyết','Đổi điều bạn muốn làm. Lần theo mũi tên đến nguồn giúp giải quyết nó rồi đọc giới hạn.',({a,pick})=>{
 const tasks=['Hiểu trung bình','Tập nhiều lần','Biết M1 là cây nào'],books=['Mục trong sách','Bài tập theo lớp','Sổ mã của vườn'],v=tasks[a],d=books[a];
 const y=42+a*60;
 return [pick(['Hiểu một ý','Cần luyện tập','Tra mã thực địa']),svg(208,chit(10,75,194,56,v,gold)+edge([204,103],[333,y],mint,2.5,5,8)+times(3,i=>chit(333,i*60+21,216,42,books[i],i===a?mint:sub,i===a?.2:.065)),v+' → '+d),st(['Cần',v],['Tìm ở',d]),['Đọc định nghĩa rồi tự tính trên hai phiếu. Chương sách không thể xác nhận nguồn gốc thẻ cây thật.','Bài có trình tự giúp ta tập lại khi đổi dữ kiện. Hãy ghi điều mình còn giải được sau khi gấp bài mẫu.','Thông tin liên kết M1 với một cây cụ thể nằm ở nơi cấp mã. Sau đó mới cần cách tính.'][a]];
});
M(1,3,'nam','Năm tên đứng trên ba mốc','Lần lượt đánh dấu tên khóa, năm xuất hiện lần đầu và những dòng thuộc năm giữa. Mỗi vạch dưới ô đóng góp một đơn vị.',({a,pick})=>{
 const y=[2017,2018,2018,2019,2019],mark=y.map((v,i)=>+(!a||a===1&&y.indexOf(v)===i||a===2&&v===2018));
 return [pick(['Theo từng tên','Theo năm riêng','Riêng 2018']),rr([['Dòng',seq(5),sub],['Năm',y,(v,i)=>mark[i]?gold:sub,(v,i)=>!!mark[i]],['Cộng',mark,mint]]),st(['Số dòng',5],['Dấu đếm',sum(mark)]),['Từng tên khóa là một đơn vị. Năm trùng vẫn có thể đi với hai tiêu đề khác nhau.','Khi đếm năm, lần lặp thứ hai của 2018 và 2019 không tạo mốc mới.','Chỉ hai dòng ở giữa thuộc 2018. Cả hai vẫn là hai tên riêng.'][a]];
},raw(1,47));
M(1,4,'trang','Đi tìm cùng hai nhãn khi đổi cỡ chữ','Ba mảnh nội dung A, B và C dài bằng nhau trong ví dụ. B chứa hai nhãn định dạng. Hãy dàn lại để xem B đổi trang ra sao.',({a,pick})=>{
 const span=[3,2,1][a],idx=Math.floor(1/span)+1,pages=Math.ceil(3/span);
 return [pick(['Ba mảnh mỗi trang','Hai mảnh mỗi trang','Một mảnh mỗi trang']),svg(214,times(3,i=>{
  const x=13+181*i+(3-pages)*90.5;
  if(i>=pages)return '';
  return box(x,10,169,192,sub,8,.09)+small(x+85,33,'Trang '+(i+1))+times(span,j=>{
   const k=i*span+j;if(k>=3)return '';
   let h=153/span;
   return chit(x+7,39+j*h,155,h-7,['A · Tựa mục','B · PDF, eBook','C · Ghi chú'][k],k===1?mint:sub,k===1?.21:.08,15);
  });
 }), 'Tài liệu giả có '+pages+' trang. Mảnh B ở trang '+idx),st(['Số trang',pages],['Trang chứa B',idx],['Mục cố định','1.4',sky]),'B vẫn đi sau A và trước C. '+(idx===2?'Chỉ vị trí theo trang của B đã đổi. Dùng số mục cùng nhãn PDF và eBook để tìm lại.':'B còn nằm ở trang đầu trong cách dàn này. Tăng cỡ chữ thêm có thể đẩy cả mảnh sang trang khác.')];
});
M(1,5,'xac-nhan','Tua lại ô nhập theo dấu gửi','Kéo vạch qua ba mốc đã quan sát. Con số ở ô gõ đi sang phía máy vào lúc nào?',({s})=>{
 const i=(s.k??1)-1,t=[2,5,7][i],v=[408,48,48][i];
 let visual=L(65,47,495,47,line,3)+times(3,j=>{let x=65+j*215,c=j<=i?gold:sub;return dot(x,47,j===i?10:5,c)+small(x,27,[2,5,7][j]+' giây',c)+small(x,74,['Đã gõ','Đã sửa','Đã gửi'][j],c)});
 visual+=chit(12,102,183,54,'Ô gõ · '+v,gold)+(i===2?edge([195,129],[355,129],mint,2.8,11,12):L(207,129,341,129,sub,2,'5 6'))+chit(355,102,192,54,i===2?'Máy trả · 96':'Máy chưa nhận',i===2?mint:sub);
 return [range('k','Mốc quan sát',i+1,1,3),svg(171,visual,t+' giây, ô gõ '+v+(i===2?', đã gửi, máy trả 96':', chưa gửi')),st(['Đã qua',t+' giây'],['Gửi tới máy',i===2?48:'Chưa gửi']),['408 đang ở ô gõ. Nếu gửi ngay, nhân đôi sẽ cho 816.','Số 0 đã được xóa, nhưng chưa xác nhận nên chưa thể coi 48 là đầu vào đã nhận.','Gửi 48 và nhận 96. Một lần này chưa tách được nhân đôi khỏi cộng 48.'][i]];
});
M(1,6,'trong-so','Điều chỉnh số phiếu của Cúc','Mỗi phiếu của Cúc cùng ghi một số nụ. Thay số phiếu rồi đổi cả số nụ. Khi nào hai trung bình đổi thứ tự?',({s,a,pick})=>{
 const k=s.k??3,c=a?1:9,m=(12+c*k)/(3+k),p=(9+c)/3;
 return [range('k','Số phiếu của Cúc',k,1,8)+pick(['Mỗi phiếu ghi 9','Mỗi phiếu ghi 1']),pop([['Theo phiếu',m],['Theo cây',p]],10,' nụ'),st(['Cúc theo phiếu',k+'/'+(k+3)],['Cúc theo cây','1/3'],['Phiếu trừ cây',sign(m-p),sky]),'Theo phiếu lấy '+(12+c*k)+' chia '+(k+3)+'. Theo cây lấy '+(9+c)+' chia 3. '+(m>p?'Cách theo phiếu cao hơn.':m<p?'Cách theo cây cao hơn.':'Hai cách trùng nhau ở lựa chọn này.'),'Riêng Mơ có hai lượt trung bình 3 và Lan một lượt ghi 6. Dù số phiếu Cúc thay đổi, trung bình của từng cây vẫn giữ nguyên khi cố định số nụ của Cúc.'];
});
M(1,7,'nhoe','Ai nhận phiếu có hoa bị nhòe?','Giữ ba mã cây đã biết, gán thử phiếu nhòe cho từng mã. Dấu cộng là một lần có hoa, dấu trừ là một lần chưa thấy.',({a,pick})=>{
 const keys=['M','N','P'],d=[['+','−'],['−'],['−']];d[a].push('+');
 const ok=d.map(x=>x.includes('+')?'Có':'Chưa');const n=ok.filter(t=>t==='Có').length;
 return [pick(['Thuộc M','Thuộc N','Thuộc P']),rr([['Cây',keys,sub],['Phiếu',d.map(x=>x.join(' ')),gold,(v,i)=>i===a],['Từng có',ok,(v,i)=>v==='Có'?mint:sub]]),st(['Lượt có hoa','2/5'],['Cây từng có',n+'/3']),keys[a]+' nhận thêm một phiếu có hoa. '+(!a?'M đã có ghi nhận nên tử số theo cây giữ nguyên.':'Có thêm một mã đạt. Thử đặt vào cây chưa có hoa còn lại, số đếm có thể giữ nguyên nhưng tên cây sẽ đổi.')];
});
M(1,8,'ba-mien','Đi qua ba câu hỏi trước khi báo số','Xem ba vai trò trong sổ vườn. Tạm che một phần rồi tìm điều không thể kiểm từ hai phần còn lại.',({s})=>{
 const a=(s.k??1)-1;
 const labs=['Cây hay chậu?','Mã của ai?','Chia cho mấy?'],types=['Sinh học','Lập trình','Thống kê'];
 const text=a?['','Đơn vị thật','Mã gắn với lượt','Trọng số'][a]:'Đủ ba góc';
 return [range('k','Góc nhìn',a+1,1,4),svg(214,times(3,i=>{
  const x=12+i*181,c=i===a-1?sub:[mint,sky,gold][i];
  return chit(x,11,173,43,types[i],c,.14)+small(x+86,82,i===a-1?'Chưa kiểm':labs[i],c)+edge([x+86,93],[280,158],c,2,3,10);
 })+chit(170,159,220,43,a?'Còn thiếu bằng chứng':'Kiểm lại báo cáo',a?sub:mint,.13,15),a?'Còn thiếu '+text:'Cùng xác nhận đối tượng, cách lưu và cách bình quân'),st(['Đã xét',a?'2/3':'3/3'],['Điều cần nhớ',text]),['Nhận diện cây, lưu được liên kết rồi mới chọn trọng số. Cùng một người có thể làm cả ba việc.','Một chậu có thể có hai cây. Mã chậu đúng chưa bảo đảm đang đếm đúng cây.','Biết có ba cây vẫn chưa cho biết từng phiếu thuộc cây nào.','Biết đúng từng cây chưa chọn hộ ta giữa cơ hội đều theo phiếu và đều theo cây.'][a]];
});

})();

;(()=>{
// Vai trò, nguồn của tuyên bố và giới hạn của thời điểm quan sát.
function leafPair(){
 const specs=[['S1','7 ngày',gold],['S2','8 ngày',mint]];
 return svg(176,specs.map(([k,val,c],i)=>{
  const x=18+290*i;
  return box(x,11,234,152,c,9,.09)+box(x,11,9,152,c,4,.61)+times(4,l=>dot(x+23,33+l*36,3,c))+tx(x+47,40,k,c,17,'start',650)+L(x+43,51,x+222,51,c,1)+tx(x+129,92,val,ink,26,'middle',700)+small(x+128,133,'Đã ghi trong sổ',c);
 }).join('')+tx(280,98,'?',sub,30,'middle',700),'Hai tờ ghi 7 và 8 ngày. Cần xem hai bản của cùng sổ.');
}
covers[2]=()=>leafPair();
M(2,1,'nguoi','Ba lời trên cùng một diễn đàn','Hãy lần từ một lời giải đến người viết. Chuyển sang tiêu đề hoặc phần mềm, tên cần ghi có đổi không?',({a,pick})=>{
 const d=[['Lời 1','Lời 2','Lời 3'],['Bản sửa 1','Bản sửa 2'],['Diễn đàn']][a],e=[['M','N'],['K'],['T']][a],links=[[[0,0],[1,0],[2,1]],[[0,0],[1,0]],[[0,0]]][a];

 return [pick(['Lời giải','Hai lần sửa tựa','Hệ thống']),flow(d,e,links),st(['Vai trò',['Viết lời','Sửa tựa','Phát triển'][a]],['Người có dấu',e.join(', ')]),['M viết hai lời, N viết một. Không vì dùng cùng diễn đàn mà ba lời có một tác giả.','Trong giả định này, cả hai lần sửa tiêu đề đều mang tên K. Chưa có dấu gắn K với nội dung lời giải.','T phát triển nơi trao đổi. Muốn ghi công một lời giải cụ thể, quay về dấu người viết ở chính lời đó.'][a]];
});
M(2,2,'vang','Bảy bài đúng và hai chỗ trống','Tám trong mười người dự kiểm tra. Nếu dự đoán khả năng của hai người vắng, hãy tách nó khỏi kết quả thực thấy.',({a,pick})=>{
 const rows=arr(10,i=>[i<7?'Đ':i===7?'S':a===0?'?':a===1?'S*':'Đ*',i<7?mint:i===7?red:a===0?sub:a===1?red:sky,i>=8]);
 return [pick(['Giữ chưa rõ','Giả sử cả hai sai','Giả sử cả hai đúng']),tiles(rows,5,rows.map(t=>t[0]).join(', ')),st(['Đúng trong số dự','7/8'],['Nếu cả lớp dự',['7/10 tới 9/10','7/10','9/10'][a]]),'Đ là đúng, S là sai. Hai ô gạch chân là người vắng. '+['Tỷ lệ đã làm đúng trong số dự là 87,5%. Chỉ bảy người trong cả mười đã thể hiện được bài đúng.','Dấu sao chỉ giả định. Nếu cả hai cũng làm sai, toàn lớp sẽ có bảy bài đúng.','Dấu sao chỉ giả định. Hai người vắng vẫn có thể làm đúng nếu dự, khi đó có chín bài đúng.'][a]];
});
M(2,3,'vai','Nguồn gần nhất với điều cần ghi công','Bỏ dần các tầng thông tin chung. Chọn đúng phần mình định trích và xem dấu nào còn thiếu.',({a,pick})=>{
 const levels=['Toàn sách','Một chương','Một hình'],src=['Biên tập','Tác giả mục','Nguồn ảnh'];
 let layers=times(3,i=>box(12+39*i,12+51*i,306-50*i,170-51*i,i===a?mint:sub,7,i===a?.22:.07)+tx(34+39*i,42+51*i,levels[i],i===a?mint:sub,16,'start',650));
 const y=37+51*a;
 return [pick(levels),svg(196,layers+edge([319-11*a,y],[382,97],mint,2,2,6)+chit(382,73,164,48,src[a],gold),levels[a]+' cần kiểm dấu '+src[a]),st(['Phạm vi',levels[a]],['Tìm trước',src[a]]),['Một tên ghi vai trò biên tập toàn bộ chưa định tác giả từng câu nhỏ.','Đối chiếu ghi công trong chương và bản đang đọc. Một người có chuyên môn phù hợp vẫn chưa chắc viết phần ấy.','Hãy lần từ chú thích hình về nơi hình xuất hiện ban đầu. Tên người biên tập chung không làm rõ nguồn ảnh.'][a]];
});
M(2,4,'doi-chieu','Dòng nào đã thực sự đổi?','Giữ S1 ở trên. So theo vị trí rồi đặt mã giống nhau thẳng cột. Cuối cùng thử một bản khác cũng có trung bình 8.',({a,pick})=>{
 const d=[['C 8','A 4','D 14','B 6'],['A 4','B 6','C 8','D 14'],['A 6','B 8','C 8','D 10']][a],diff=d.map((t,i)=>+t.split(' ')[1]-(4+2*i));
 return [pick(['S2 theo dòng','S2 theo mã','S3 theo mã']),rr([['S1',['A 4','B 6','C 8','D 10'],sub],[a===2?'S3':'S2',d,(v,i)=>diff[i]?gold:sub],['Hiệu',diff.map(v=>sign(v)),(v,i)=>diff[i]?mint:sub]]),st(['Cột lệch',diff.filter(Boolean).length],['Tổng hiệu',sign(sum(diff))],['Đổi trung bình',sign(sum(diff)/4)]),['Có bốn cột lệch số nhưng từng cột đang so hai cây khác nhau. Chưa thể gọi đó là bốn lần sửa.','Sau khi ghép mã, chỉ D đổi từ 10 lên 14. Tổng tăng bốn ngày, trung bình tăng một ngày.','Ở bản giả định này A và B cùng tăng hai ngày. Phần tăng trung bình không cho ta biết đã sửa ở cây nào.'][a],'Tổng các hiệu vẫn bằng hiệu hai tổng khi mỗi bên dùng đủ bốn hàng. Đó là lý do tính ra cùng một trung bình chưa bảo đảm ghép đúng.'];
});
M(2,5,'chung','Chín cây và mười một cây','Thay số cây chung. Những mã có ở cả hai báo cáo chỉ xuất hiện một lần trên thanh dưới.',({s})=>{
 const k=s.k??6,x=25,h=25.5;
 const band=(left,len,c,y)=>len?box(x+left*h,y,len*h-3,28,c,4,.86):'';
 const tic=(left,len,y)=>times(len,i=>L(x+(left+i)*h-1.5,y,x+(left+i)*h-1.5,y+28,deep,2));
 const v=small(26,24,'Bản A · 9',gold,'start')+small(534,24,'Bản B · 11',mint,'end')+band(0,9-k,gold,39)+band(9-k,k,sky,39)+tic(0,9,39)+band(9-k,k,sky,74)+band(9,11-k,mint,74)+tic(9-k,11,74)+small(26,128,'Gộp theo mã · '+(20-k)+' cây',ink,'start')+band(0,9-k,gold,143)+band(9-k,k,sky,143)+band(9,11-k,mint,143)+tic(0,20-k,143);
 return [range('k','Mã chung của hai báo cáo',k,0,9),svg(191,v,'Riêng A '+(9-k)+', chung '+k+', riêng B '+(11-k)),st(['Riêng A',9-k],['Riêng B',11-k],['Có ở ít nhất một',20-k,sky]),'Cùng vị trí trên hai thanh là cùng mã. Chỉ một bên có '+(20-2*k)+' cây. Tính cả phần chung một lần được '+(20-k)+' cây. Chưa biết người quan sát có độc lập không.'];
});
M(2,6,'ban-doc','Một ghi chú có những thành phần nào?','Chọn từng phần của tờ học giả định. Nên giữ điều gì để người có bản sách riêng kiểm lại được?',({a,pick})=>{
 const d=['Phép tính tự đặt','Tên mục sách','Hình từ sách'],k=['Ghi dữ kiện','Dẫn vị trí','Đối chiếu tại chỗ'];
 return [pick(['Phép tính','Dẫn mục','Hình gốc']),svg(187,times(3,i=>chit(12,12+58*i,198,44,d[i],i===a?gold:sub,i===a?.2:.065,15))+edge([210,34+a*58],[336,92],mint,2.2,8,8)+chit(336,65,210,54,k[a],mint),d[a]+' → '+k[a]),st(['Thành phần',['Tự viết','Dấu nguồn','Bản trích'][a]],['Ghi chú',k[a]]),['Có thể ghi bốn số tự đặt cùng cách cộng. Nêu rõ ai đặt dữ kiện để tránh bị hiểu là số liệu gốc.','Thêm ấn bản, trang và số mục để người có sách tìm được đúng câu.','Trong bản học này, giữ hình ở phần xem riêng. Tờ giải độc lập vẫn cần mô tả bằng lời điều muốn người đọc quan sát.'][a]];
});
M(2,7,'can-cu','Từ câu ghi ngày 14 đến số 8','Chọn một mắt xích để biết tờ ghi chú đang kiểm dữ liệu, tiêu chuẩn hay phép tính.',({a,pick})=>{
 const d=['D còn nụ','D ghi nở','Trung bình'],v=['Ngày 10','Ngày 14','32 ÷ 4 = 8'],k=['Phiếu quan sát','Ô D trong S2','Cộng bốn cây'];
 return [pick(['Bỏ ngày cũ','Ghi ngày mới','Tính lại']),svg(174,times(3,i=>{
   const c=i===a?gold:sub,x=13+i*180;
   return small(x+87,26,d[i],c)+chit(x,43,174,45,v[i],c,i===a?.2:.06)+L(x+87,88,x+87,117,c,1.8)+chit(x,117,174,41,k[i],i===a?mint:sub,i===a?.22:.08,15);
 }),d[a]+', '+v[a]+', '+k[a]),st(['Cần kiểm',v[a]],['Căn cứ',k[a]]),['Ghi chú quan sát phân biệt nụ và hoa nở. Nếu muốn đếm ngày có nụ, không thể tự động bỏ ngày 10.','S2 ghi 14 cho D. Đó là ngày đầu có ghi nhận nở trong sổ.','Số 8 do cộng 4, 6, 8, 14 rồi chia bốn. Không tìm được nó trong phần Handbook hướng dẫn ghi công.'][a]];
});
M(2,8,'chuyen','Giữa hai lần người quan sát ghé qua','Giả sử xét cùng một giờ mỗi ngày và trạng thái nở được giữ. Đổi ngày D chuyển trạng thái rồi so với hai phiếu còn lại.',({s})=>{
 const d=s.k??11,m=(18+d)/4;
 return [range('k','Ngày D bắt đầu nở',d,11,14),rr([['Ngày',seq(5,10),sub],['Sổ',['Nụ','?','?','?','Nở'],gold],['Giả sử',seq(5,10).map(v=>v>=d?'Nở':'Nụ'),(v,i)=>i+10>=d?mint:sub,(v,i)=>i+10===d]]),st(['Ngày chuyển',d],['Bình quân chuyển',nf(m)],['Bình quân ghi',8]),'A, B và C chuyển ở các ngày 4, 6, 8. D chuyển vào ngày '+d+' thì trung bình là '+nf(m)+'. Sổ vẫn chỉ ghi đã nở ở ngày 14.','Chọn lần lượt cả bốn ngày. Dữ kiện đã ghi giống nhau trong bốn lịch sử. Nếu cho phép nở rồi biến mất, hai mốc này còn ít giá trị hơn để xác định lần đầu.'];
});

})();

;(()=>{
// Lịch có đủ mười vị trí kể cả buổi vắng ảnh.
const A=[1,1,null,0,null,1,null,1,null,0],B=[0,1,1,0,1,0,1,1,1,0];
const tags=z=>z==null?'?':z===1?'1':'0', clr=z=>z==null?gold:z===1?mint:sub;
function tide(focus=-1){
 const bird=(x,y,c)=>path('M'+(x-14)+' '+y+' Q'+(x-6)+' '+(y-6)+' '+x+' '+(y+5)+' Q'+(x+6)+' '+(y-6)+' '+(x+14)+' '+y,c,2.8);
 return svg(182,times(10,i=>{
  const x=63+49*i;
  return (i===focus?box(x-2,6,48,141,sky,7,.16):'')+small(x+21,30,i+1,i===focus?sky:sub)+[A[i],B[i]].map((v,j)=>{
   const y=40+55*j,c=clr(v);
   return box(x,y,43,46,c,6,.12)+(v===1?bird(x+21,y+19,c):tx(x+21,y+26,tags(v),c,18,'middle',650))+L(x+8,y+36,x+35,y+36,c,1.8);
  }).join('');
 })+small(29,30,'Ngày')+tx(29,69,'A',ink,18)+tx(29,123,'B',ink,18)+small(280,168,'Cánh chim · Thấy       0 · Không thấy       ? · Thiếu ảnh'), 'Từ ngày 1 đến 10. A '+A.map(tags).join(' ')+'. B '+B.join(' ')+(focus<0?'':'. Đang xét ngày '+(focus+1)));
}
covers[3]=()=>tide();
M(3,1,'lich','Hai bãi đều có một ngày thấy chim','Đổi chỗ hai tấm của B. Đếm các cột có hai dấu 1, rồi đếm những cột có ít nhất một dấu 1.',({a,pick})=>{
 const b=a?[0,1]:[1,0];
 return [pick(['Cùng buổi','Khác buổi']),rr([['Ngày',[1,2],sub],['Bãi A',[1,0],clr],['Bãi B',b,clr],['Cùng có',[b[0],0],gold]]),st(['Ảnh có chim','2/4'],['Ngày cùng có',1-a],['Ít nhất một',1+a,sky]),a?'Khi hai ảnh có chim ở hai ngày khác nhau, cả hai ngày đều có ít nhất một ảnh thấy chim.':'Hai ảnh có chim cùng ở ngày đầu. Ngày sau cả hai bãi đều không thấy. Gộp bốn ảnh sẽ mất quan hệ này.'];
});
M(3,2,'bo-anh','Mỗi ngày dự kiến hai ảnh','Chọn một ngày. Phân biệt ảnh còn nhưng không thấy chim với vị trí chưa có ảnh để đọc.',({s})=>{
 const d=s.k??3,i=d-1,z=[A[i],B[i]];
 return [range('k','Ngày trên lịch',d,1,10),tide(i),st(['Đọc được',z.filter(v=>v!=null).length+'/2'],['Thấy chim',z.filter(v=>v===1).length],['Không thấy',z.filter(v=>v===0).length]),A[i]==null?'Ở A chưa thể ghi có hay không. Ảnh ở B có chim, nhưng B không thể điền hộ một kết quả cho A.':'Có cả hai ảnh. '+(A[i]===B[i]?A[i]?'Cả hai cùng thấy.':'Cả hai ảnh đều đọc được và đều không thấy chim.':'Chỉ ảnh A có chim.')];
});
M(3,3,'coi-lai','Cùng một tỷ lệ từ hai tập ngày','Một cách dùng sáu ảnh A, cách kia chỉ lấy ngày 1, 2, 4. Hãy đổi một dấu 1 thành 0 trong lần đọc lại giả định.',({a,pick})=>{
 const d=[0,2,6][a],v=A.map((x,i)=>i+1===d?0:x),all=v.filter(z=>z!=null),part=[v[0],v[1],v[3]],pa=sum(all),pb=sum(part);
 return [pick(['Giữ nguyên','Sửa ngày 2','Sửa ngày 6']),rings([pa,6,'Đủ sáu ảnh A'],[pb,3,'Ngày 1, 2, 4']),st(['Sáu ảnh',pct(pa/6)],['Ba ảnh',pct(pb/3)],['Hiệu theo điểm %',sign((pa/6-pb/3)*100,1)]),['Cả hai phân số cùng bằng hai phần ba. Chỉ đối số phần trăm chưa thể biết những ngày nào đã được dùng.','Ngày 2 đi vào cả hai phép tính. Cả hai tử số cùng giảm một nhưng tỷ lệ giảm nhiều hơn trong nhóm ba ảnh.','Ngày 6 chỉ có ở cách dùng đủ sáu ảnh. Tỷ lệ của ba ngày kia giữ nguyên dù kết quả chung đã đổi.'][a]];
});
M(3,4,'mat-dau','Dấu hỏi biến mất ở đâu?','Từ hai ảnh đã phân loại và một ảnh thiếu, thử ba cách chuyển thành bảng rồi thành hình. Lần ngược từ hàng cuối.',({a,pick})=>{
 const z=[1,0,'?'],w=a===1?[1,0,0]:z,vis=a?[1,0,0]:z,c=v=>v==='?'?gold:clr(v);
 return [pick(['Giữ đủ dấu','Sai khi ghi','Sai khi vẽ']),rr([['Ảnh gốc',['Thấy','Không thấy','Chưa rõ'],sub],['Ô số',w,c],['Ký hiệu',vis,c,(v,i)=>i===2]]),st(['Số 0 ở bảng',w.filter(v=>v===0).length],['Số 0 trên hình',vis.filter(v=>v===0).length]),['Giữ dấu hỏi qua cả hai bước giúp người xem phân biệt chưa rõ với không thấy.','Khi nhìn vào dữ liệu để vẽ đã thấy hai số 0. Chỉnh màu riêng ở hình chưa khôi phục được ô trống.','Bảng còn dấu hỏi nhưng ký hiệu cuối lại là 0. Kiểm quy tắc biến đổi từ số sang hình.'][a]];
});
M(3,5,'buoi-chung','Một lịch, ba cách giữ ngày','Dấu chấm là vị trí không được tính. So riêng từng bãi, rồi chỉ giữ buổi có cặp và cuối cùng chỉ giữ cặp bất đồng.',({a,pick})=>{
 const ok=i=>A[i]!=null&&(a<2||A[i]!==B[i]),x=A.map((v,i)=>ok(i)?v:'·'),y=B.map((v,i)=>!a||ok(i)?v:'·');
 const n=x.filter(v=>v!=='·').length,m=y.filter(v=>v!=='·').length,u=x.filter(v=>v===1).length,v=y.filter(v=>v===1).length;
 const c=v=>v==='·'?sub:v?mint:gold;
 return [pick(['Từng bãi','Đủ cặp','Chỉ bất đồng']),rr([['Ngày',seq(10),sub],['Bãi A',x,c],['Bãi B',y,c]]),st(['A',u+'/'+n],['B',v+'/'+m],['A trừ B',sign(100*(u/n-v/m),1)+' điểm %']),['B còn bốn ngày A không có ảnh. Cả bốn ngày ấy đều thấy chim ở B.','Hai bãi được đối trên cùng sáu ngày. Ngày 1 và 6 chỉ A thấy, không có ngày nào chỉ B thấy trong sáu cặp.','Còn đúng hai ngày. A thắng ở cả hai, nhưng đây là tỷ lệ trong nhóm cặp có kết quả khác nhau.'][a],'Buổi A không có ảnh vẫn phải ở trên lịch gốc. Dấu chấm trên hình chỉ báo không dùng trong phép tính vừa chọn, không thay đổi dữ liệu ban đầu.'];
});
M(3,6,'kich-ban','Bốn ảnh vắng cho năm tổng có thể có','Thay số ảnh thấy chim trong bốn ảnh chưa đọc. Kéo qua mốc hòa rồi kiểm hai đầu.',({s})=>{
 const k=s.k??2,h=4+k;
 return [range('k','Ảnh thấy chim trong bốn chỗ trống',k,0,4),rings([h,10,'Bãi A · giả định'],[6,10,'Bãi B · đã biết']),st(['Tỷ lệ A',pct(h/10)],['A trừ B',sign(10*(k-2))+' điểm %'],['So với B',k===2?'Hòa':k<2?'Thấp hơn':'Cao hơn']),'A đã thấy bốn ngày. Thêm '+k+' ngày thấy trong bốn chỗ chưa rõ thì tổng là '+h+'. '+(k===2?'Hòa là một khả năng, chưa có cơ sở coi nó là kết quả có nhiều khả năng nhất.':'Cùng những ảnh đang giữ vẫn có thể cho kết luận theo hướng ngược lại.')];
});
M(3,7,'du-dung','Mỗi ảnh tìm lại thu hẹp một phía','Giả sử có bốn ảnh được tìm lại theo một trong ba thứ tự. Đi từng bước và tìm lúc có thể dừng nếu chỉ hỏi A có vượt B hay không.',({a,pick,s})=>{
 const k=s.k??2,seqA=[[1,1,1,0],[0,0,0,1],[1,0,1,0]][a],kept=seqA.slice(0,k),lo=4+sum(kept),hi=lo+4-k,won=lo>6,lost=hi<6;
 const y=107,x=v=>60+(v-4)*110;
 return [pick(['Ba thấy trước','Ba lần không thấy','Xen kẽ kết quả'])+range('k','Ảnh A đã tìm lại',k,0,4),svg(181,row(31,['Lịch 1','Lịch 2','Lịch 3'][a],seqA.map((v,i)=>i<k?v:'?'),v=>v==='?'?sub:v?mint:gold)+L(55,y,505,y,line,2)+L(x(lo),y,x(hi),y,mint,6)+times(5,j=>dot(x(j+4),y,9,(j+4>=lo&&j+4<=hi)?mint:line)+small(x(j+4),y+32,j+4))+L(x(6),76,x(6),118,gold,2,'4 3')+small(x(6),70,'B · 6',gold)+small(280,168,'Số ngày A có thể thấy trên cả mười'), 'Lịch '+(a+1)+', tìm lại '+(kept.join(', ')||'chưa có')+'. A từ '+lo+' đến '+hi+' ngày, B sáu ngày'),st(['A ít nhất',lo],['A nhiều nhất',hi],['A vượt B?',won?'Có':hi<=6?'Không':'Chưa biết']),won?'Dù phần chưa rõ đều không thấy chim, A vẫn cao hơn B.':lost?'Dù mọi chỗ chưa rõ đều thấy chim, A vẫn thấp hơn B.':hi===6?lo===6?'Đã đủ dữ liệu và hai bên bằng nhau.':'A không thể vượt sáu ngày. Chưa tách được thấp hơn với hòa.':lo===6?'A thấp nhất đã hòa. Vẫn cần phân biệt hòa với cao hơn.':'Cả thấp, ngang và cao đều còn có thể xảy ra.','Mỗi ảnh thấy chim nâng cận dưới một ngày. Mỗi ảnh không thấy hạ cận trên một ngày. Với mọi thứ tự, độ rộng còn lại đúng bằng số ảnh chưa tìm được.'];
});
M(3,8,'ban-sao','Một nghìn tập hay một nghìn bản sao?','Mỗi tệp có đủ lịch 10 ngày và 16 ảnh đọc được. Đếm ngày quan sát gốc khi các tệp là lịch riêng hoặc chỉ là nhiều bản của một lịch.',({a,pick,s})=>{
 const k=[1,10,100,1000][(s.k??4)-1],n=a?1:k;

 return [pick(['Các lịch riêng','Sao cùng lịch'])+range('k','Bậc số tập · 1, 10, 100, 1.000',s.k??4,1,4),svg(166,chit(12,49,160,64,nf(k)+' tệp',gold)+edge([175,81],[315,81],sub,2,6,8)+small(244,61,a?'Chép lại':'Ngày riêng')+chit(316,49,232,64,nf(n*10)+' ngày gốc',mint)+small(280,145,'Mỗi tệp · 20 vị trí, 16 ảnh đọc được'),nf(k)+' tệp, '+nf(n*10)+' ngày quan sát khác nhau'),st(['Vị trí theo tệp',nf(k*20)],['Ảnh đọc theo tệp',nf(k*16)],['Ngày gốc',nf(n*10)]),a?'Đếm theo tệp có thể lên tới hàng nghìn nhưng tất cả vẫn chỉ kể về mười ngày.':'Mỗi tập là mười ngày khác với mọi tập trước. Muốn bảo vệ giả định này cần đối mã buổi và nguồn, ngoài việc đếm tệp.'];
});

})();

;(()=>{
// Dữ kiện tự đặt, chiều cao tính bằng cm. Mỗi vạch trong dải là một cây hoặc một suất trọng số.
const shade=sky,sun=gold;
function lineOfTrees(r,n){
 const measure=(k,idx)=>{
  const x0=84,c=idx?sun:shade,y=113+idx*139,v=12+idx+k;
  return tx(13,y-49,idx?'Nắng':'Râm',c,16,'start',650)+L(80,y,438,y,sub,1.4)+times(10,i=>{
   const x=x0+17+35*i,z=12+idx+(i>=10-k?10:0),top=y-3.6*z;
   return L(x,y,x,top+8,c,2.4)+dot(x,top+10,9,c)+path('M'+x+' '+(y-8)+' Q'+(x-10)+' '+(y-8)+' '+(x-11)+' '+(y-18)+' Q'+x+' '+(y-18)+' '+x+' '+(y-8),c,1,c)+small(x,top-5,z,c);
  })+L(438,y-3.6*v,537,y-3.6*v,ink,1.2,'4 4')+tx(455,y-3.6*v-10,v+' cm',c,17,'start',680)+small(455,y-3.6*v+20,'bình quân',sub,'start')+small(256,y+23,(10-k)+' thấp · '+k+' cao lúc đầu',c);
 };
 return svg(292,measure(r,0)+measure(n,1),'Từng cây vẽ ở mức trung bình của nhóm. Râm có '+r+' cây cao lúc đầu, cuối tuần bình quân '+(12+r)+' cm. Nắng có '+n+' cây cao, bình quân '+(13+n)+' cm.');
}
covers[4]=()=>lineOfTrees(8,2);
M(4,1,'chi-giu-so','Cùng một trung bình, khác cây cao nhất','Giữ tổng chiều cao hai cây bằng 40 cm. Đổi mức chênh giữa chúng và tìm điều bản tóm tắt đã giấu.',({s})=>{
 const k=s.k??4,z=[20-k,20+k];
 return [range('k','Mỗi cây lệch so với 20 cm',k,0,12,1,' cm'),svg(211,L(40,173,522,173,sub,1)+times(2,i=>bar(122+i*242,173,76,128,z[i]/32,i?mint:gold)+tx(160+i*242,163-4*z[i],z[i]+' cm',ink,16)+small(160+i*242,198,'Cây '+(i+1)))+L(213,93,350,93,sub,1.2,'4 4')+small(280,115,'Mốc 20 cm'), 'Hai cây cao '+z.join(' và ')+' cm, tổng 40 cm'),st(['Trung bình','20 cm'],['Cao nhất',z[1]+' cm'],['Khoảng cách',2*k+' cm']),'Từ hai số cộng lại bằng 40, bình quân là 20. '+(k?'Cây cao nhất hơn cây thấp nhất '+(2*k)+' cm, một điều tổng đơn thuần chưa cho biết.':'Cả hai đồng hạng. Nếu chỉ lưu số 20, ta không biết đã có đồng hạng hay không.')];
});
M(4,2,'hai-don-vi','Hai mảng tán cây trong ba vùng','Giữ hai vùng dưới tán rộng 1 và 2 m². Đổi diện tích vùng còn lại để tách tỷ lệ theo số vùng khỏi tỷ lệ theo diện tích.',({s})=>{
 const k=s.k??7,w=500/(3+k),v=3/(3+k);
 const bands=([a,b,c],y)=>{let x=30;return [a,b,c].map((len,i)=>{let z=chit(x,y,len-3,41,i<2?'Tán':'Trống',i<2?mint:sub,.16,14);x+=len;return z}).join('')};
 return [range('k','Vùng trống',k,1,7,1,' m²'),svg(184,small(30,25,'Mỗi vùng một phần',ink,'start')+bands([500/3,500/3,500/3],37)+small(30,110,'Theo diện tích từng vùng · 1, 2 và '+k+' m²',ink,'start')+bands([w,2*w,k*w],123),'Theo vùng 2/3. Theo diện tích 3/'+(3+k)),st(['Theo vùng','2/3'],['Theo diện tích','3/'+(3+k)],['Tán che',pct(v)]),'Theo số vùng, phần có tán luôn chiếm đa số. Theo diện tích, ba mét vuông '+(v===.5?'vừa bằng một nửa.':v>.5?'nhiều hơn nửa sân.':'ít hơn nửa sân.')];
});
M(4,3,'ngan-ke','Cùng mười tờ vào sáng và chiều','Buổi sáng có 10 tờ. Cho vào và lấy ra cùng một số tờ trong ngày. Mức nào trên hình đổi còn mức nào không?',({s})=>{
 const k=s.k??4;
 return [range('k','Số tờ mỗi lượt thêm hoặc bớt',k,0,10),svg(182,chit(12,60,121,58,'Sáng · 10',gold)+edge([133,89],[220,89],mint,2.2,7,7)+small(177,62,'Thêm '+k,mint)+chit(220,60,121,58,'Giữa · '+(10+k),sky)+edge([341,89],[428,89],red,2.2,7,7)+small(384,62,'Bớt '+k,red)+chit(428,60,120,58,'Chiều · 10',gold)+small(280,154,'Tính mỗi tờ một lần cho mỗi lượt qua ngăn'), 'Sáng 10, thêm '+k+', bớt '+k+', chiều 10'),st(['Còn lại',10],['Tổng lượt qua',2*k],['Tăng ròng',0]),k?'Hai ảnh đầu và cuối đều cho thấy mười tờ. Số lượng ở một thời điểm chưa đo được các lượt ra vào.':'Khi không có tờ nào vào ra, hai đầu cũng bằng nhau. Tăng số lượt để dựng một lịch sử khác cùng hai đầu.'];
});
M(4,4,'mat-tieu-de','Đưa đầu trang vào từng dòng','Hai góc cùng đánh số từ 01. Ghép theo mã đơn rồi dùng cặp góc và mã. Dò đường nối từ từng chiều cao cuối tuần.',({a,pick})=>{
 const keys=a?['Râm 01','Râm 02','Nắng 01','Nắng 02']:['01','02'];
 return [pick(['Chỉ giữ mã','Giữ cả tên góc']),flow(['12 cm','22 cm','13 cm','23 cm'],keys,arr(4,i=>[i,a?i:i%2])),st(['Hàng đã ghi',4],['Khóa riêng',keys.length]),a?'Trong lần ghi này, cả bốn cây có khóa riêng. Qua lần chuyển góc có thể cần một mã ổn định hơn.':'Hai đường đi vào khóa 01, hai đường khác đi vào khóa 02. Cột số không thể chữa phần tiêu đề đã bị bỏ.'];
});
M(4,5,'mot-dong','Một dòng chưa rõ làm thứ tự đổi ra sao?','Râm có 12 và 22 cm. Nắng có 13 cm cùng một dòng cần kiểm. Thử bỏ dòng rồi đặt các giá trị đã xác minh khác nhau.',({a,pick,s})=>{
 const k=s.k??23.5,avgN=a?13:(13+k)/2;
 return [pick(['Dùng giá trị đã kiểm','Tạm bỏ dòng'])+range('k','Giả sử dòng cần kiểm ghi',k,18,24,.5,' cm'),svg(167,small(280,22,'Dòng đang xét · '+nf(k)+' cm'+(a?' (bỏ)':' (giữ)'))+row(53,'Râm',[12,22,'Bình quân 17'],shade)+row(96,'Nắng',[13,a?'Bỏ':nf(k),'Bình quân '+nf(avgN)],sun)+small(280,151,'Trung bình mỗi góc tính bằng cm'),'Dòng Nắng '+nf(k)+' cm. Râm 17, Nắng '+nf(avgN)+' cm.'),st(['Cây bên nắng',a?1:2],['Nắng trừ Râm',sign(avgN-17)+' cm']),a?'Dù đổi giá trị trên phiếu, một báo cáo đã bỏ phiếu ấy chỉ còn đúng 13 cm ở góc nắng.':'Muốn trung bình của Nắng bằng 17 cần tổng 34. Khi đó dòng thứ hai phải có 21 cm. Ở đây Nắng '+(avgN===17?'vừa bằng Râm.':avgN>17?'cao hơn.':'thấp hơn.')];
});
M(4,6,'co-cau','Từng nhóm đều kém một, cả hàng thì sao?','Giữ các trung bình riêng 12, 22 ở Râm và 13, 23 ở Nắng. Thay cơ cấu hai hàng. Mỗi cây hình vẽ mang giá trị trung bình của nhóm nó.',({s})=>{
 const r=s.r??8,n=s.n??2,d=r-n-1;
 return [range('r','Râm · số cây cao lúc đầu',r,0,10)+range('n','Nắng · số cây cao lúc đầu',n,0,10),lineOfTrees(r,n),st(['Râm',12+r+' cm',shade],['Nắng',13+n+' cm',sun],['Râm trừ Nắng',sign(d)+' cm']), 'Đường đứt chỉ trung bình. '+(d>0?'Râm có hơn Nắng ít nhất hai cây xuất phát cao. Khi gộp, lợi thế cơ cấu đã vượt chênh một cm của từng mức.':d===0?'Hơn đúng một cây xuất phát cao giúp Râm bù đúng một cm.':'Phần hơn do cơ cấu chưa đủ bù hoặc còn kéo trung bình Râm xuống thêm.'),'Thay một cây từ nhóm thấp sang nhóm cao làm tổng tăng 10 cm và trung bình mười cây tăng 1 cm. Nếu một nhóm biến mất, mức của nhóm ấy chỉ là giả định giữ lại cho những lần thử khác.'];
});
M(4,7,'moc','Nằm đúng một phần năm có được tính?','Mỗi hàng là một kỹ thuật, mỗi ô là một dự án trong 25 dự án giả định. Đổi số dự án dùng L. Đếm các hàng dưới 20%.',({s})=>{
 const k=s.k??5,ds=[4,k,6],ok=ds.filter(v=>v<5).length;
 return [range('k','Số dự án dùng L',k,0,10),svg(192,times(3,i=>{
  const y=40+51*i,d=ds[i],c=d<5?mint:gold;
  return tx(21,y+4,['K','L','M'][i],ink,16)+times(25,j=>box(45+j*17.5,y-13,14,26,j<d?c:line,3,j<d?.91:.4))+tx(547,y+5,pct(d/25),c,15,'end',650);
 })+L(131,17,131,161,sub,1.6,'4 4')+small(280,184,'Vạch sau 5 trên 25 dự án · 20%'), 'Số dự án dùng K, L, M là '+ds.join(', ')+'. Dưới 20% có '+ok+' kỹ thuật.'),st(['L',k+'/25'],['Dưới ngưỡng',ok+'/3'],['Tỷ lệ kỹ thuật',pct(ok/3)]),'Mẫu số bên trong là 25 dự án, mẫu số bên ngoài là ba kỹ thuật. '+(k===5?'L vừa bằng 20% nên nằm ngoài nhóm dưới ngưỡng.':k<5?'K và L cùng dưới ngưỡng.':'Chỉ K ở dưới 20%.')];
});
M(4,8,'cung-co-cau','So trên một cơ cấu chung','Cho cả hai nơi cùng tỷ lệ cây xuất phát cao. Số liệu giữ nguyên là các trung bình riêng theo mức ban đầu. Câu hỏi về cùng một cây còn thiếu gì?',({s})=>{
 const p=s.p??50,r=12+p/10,n=13+p/10;
 return [range('p','Cây xuất phát cao ở cả hai nơi',p,0,100,5,'%'),svg(181,small(25,27,'Cùng trọng số cho hai thành phần',ink,'start')+times(20,i=>box(25+i*25.5,41,22,21,i<20-p/5?sub:mint,3,i<20-p/5?.36:.93))+small(26,86,(100-p)+'% thấp',sub,'start')+small(533,86,p+'% cao',mint,'end')+small(25,119,'Nếu cùng một cây ở cả hai nơi?',ink,'start')+chit(25,131,202,40,'Ở Râm · biết',shade)+chit(287,131,248,40,'Ở Nắng · chưa quan sát',sun,.13,15),'Cơ cấu chung '+p+'% cây cao. Ví dụ cây quan sát ở Râm thiếu kết quả giả định ở Nắng.'),st(['Râm',nf(r)+' cm',shade],['Nắng',nf(n)+' cm',sun],['Râm trừ Nắng',sign(r-n)+' cm']), 'Tăng 5 điểm phần trăm làm cả hai tăng 0,5 cm. Hiệu vẫn là −1 cm. Cân bằng độ cao đầu tuần chưa cho biết điều sẽ xảy ra với chính cây đó nếu đổi chỗ.'];
});
M(4,9,'sai-so','Trung bình bằng nhau, sai ở đâu nhiều nhất?','P, Q thuộc Râm và R, S thuộc Nắng. Giữ ba mức tăng 1, 2, 3 của P, R, S. Đổi riêng mức tăng của Q và so hai cách chấm.',({s,a,pick})=>{
 const q=s.q??4,z=[1,q,2,3],G=z.map((v,i)=>Math.abs(v-(i<2?2:3))),C=z.map(v=>Math.abs(v-2.5)),u=x=>a?Math.max(...x):avg(x),g=u(G),c=u(C);
 return [range('q','Mức tăng thật của Q',q,1,5,.5,' cm')+pick(['Sai số trung bình','Sai số lớn nhất']),rr([['Cây',['P','Q','R','S'],sub],['Tăng',z.map(v=>nf(v)),ink],['Sai G',G.map(v=>nf(v)),gold,(v,i)=>!!a&&G[i]===g],['Sai C',C.map(v=>nf(v)),mint,(v,i)=>!!a&&C[i]===c]]),st(['G',nf(g,3)+' cm'],['C',nf(c,3)+' cm'],['Sai ít hơn',g===c?'Hòa':g<c?'G':'C']),'Mỗi ô sai là khoảng cách tính bằng cm. G dự báo 2 cho Râm và 3 cho Nắng, C dự báo 2,5 cho mọi cây. '+(a?'Gạch chân là mức sai lớn nhất của từng hàng.':'Cộng bốn số rồi chia đều. Nếu hai bên hòa, xem thử sai số lớn nhất có còn hòa không.')];
});
M(4,10,'cung-tong','Tám cây cùng bình quân 22 cm','Mỗi bước đổi một cặp 22 và 22 thành 21 và 23. So số cây vượt 22 với số cây đạt ít nhất 22.',({s,a,pick})=>{
 const k=s.k??2,z=arr(8,i=>i<2*k?i%2?23:21:22),hit=t=>a?t>=22:t>22;
 return [range('k','Số cặp đã đổi',k,0,4)+pick(['Cao hơn 22','Từ 22 trở lên']),svg(236,small(280,20,a?'Đạt từ 22 cm trở lên':'Đạt khi cao hơn 22 cm',ink)+L(24,119,536,119,sub,1.5,'4 5')+times(8,i=>{
  const y=119-49*(z[i]-22),x=56+64*i,c=hit(z[i])?mint:sub;
  return L(x,119,x,y,c,2)+dot(x,y,7,c)+tx(x,y-15,z[i],c,16,'middle',700)+small(x,211,'C'+(i+1),c);
 }), 'Chiều cao '+z.join(', ')+' cm. Đạt '+z.filter(hit).length+' trên tám.'),st(['Tổng',sum(z)+' cm'],['Đạt',z.filter(hit).length+'/8'],['Đúng 22',8-2*k]),'Vạch ngang đứt ở 22 cm. '+(a?'Khi tách một cặp, cây 23 vẫn đạt và cây 21 ra khỏi nhóm.':'Mỗi cặp được tách tạo đúng một cây vượt 22.')+' Trung bình vẫn bằng 22 cm.'];
});
M(4,11,'mot-hay-tam','Sửa một số là sửa mấy cây?','Góc Râm có hai cây 12 cm và một nhóm tám cây trung bình 22 cm. Tăng một trong các số đo hoặc tăng trung bình của cả nhóm tám.',({a,pick,s})=>{
 const k=s.k??2,n=a?8:1,z=k*n;
 return [pick(['Sửa riêng một cây','Sửa trung bình nhóm tám'])+range('k','Mức tăng ghi thêm',k,1,5,1,' cm'),svg(148,small(26,26,a?'Minh họa tăng đều để tăng trung bình nhóm':'Chỉ một giá trị cá nhân đổi',ink,'start')+times(10,i=>chit(24+51*i,48,45,44,i>=2&&i<2+n?'+'+k:'0',i>=2&&i<2+n?mint:sub,.15,15))+L(128,104,525,104,sub,1.5)+small(329,130,'Nhóm tám cây · số ghi thêm tính bằng cm'), 'Cộng thêm '+z+' cm vào tổng của mười cây'),st(['Tăng tổng',z+' cm'],['Tăng bình quân',nf(z/10)+' cm'],['Bình quân mới',nf(20+z/10)+' cm']),a?'Tăng trung bình tám cây thêm '+k+' cm đòi tổng nhóm tăng '+z+' cm. Chia đều phần tăng trên hình là một cách minh họa, còn nhiều cách khác.':'Chỉ một cây thêm '+k+' cm. Chia cho cả mười cây để tìm tác động lên trung bình góc.'];
});
M(4,12,'tu-cham','Tìm ranh giới giữa ba kết luận','Vườn X có hai mức 11 và 21 cm. Y có 12 và 22 cm. Giữ ở Y năm cây mỗi mức trong mười cây, rồi đổi số cây có mức cao ở X.',({s})=>{
 const k=s.k??6,d=k-6;
 const lab=['X thấp hơn','Ngang nhau','X cao hơn'],signAt=j=>j<0?0:j===0?1:2;
 return [range('k','Số cây thuộc mức cao ở X',k,0,10),svg(178,small(280,24,'Số cây ở mức cao trong mười cây X')+times(11,i=>{
  const x=18+48*i,c=[sun,sub,shade][signAt(i-6)];
  return chit(x,37,43,32,i,i===k?ink:c,i===k?.33:.105,15)+small(x+21,107,sign(i-6),c)+(k===i?L(x+2,73,x+41,73,c,3):'');
 })+small(280,134,'Hiệu trung bình X trừ Y, đơn vị cm')+tx(280,162,lab[signAt(d)],ink,16,'middle',650), 'X có '+k+' cây mức cao, X trừ Y là '+sign(d)+' cm'),st(['X',11+k+' cm',shade],['Y','17 cm',sun],['X trừ Y',sign(d)+' cm']), 'X có '+(10-k)+' cây ở mức 11 và '+k+' cây ở mức 21. Y trung bình 17 cm. '+(d===0?'Một cây mức cao nhiều hơn bên Y vừa đủ đưa hai trung bình về bằng nhau.':'Thử dự đoán vị trí đổi dấu trước khi đọc dọc các ô.'),'Mức cao ở X kém mức cao ở Y một cm, tương tự ở mức thấp. Đổi số cây của X làm đổi cơ cấu chung. Những con số này chưa cho phép quy nguyên nhân cho vị trí.'];
});

})();

;(()=>{
const id6=i=>'A'+String(i).padStart(2,'0');
// Vạch dưới A05, A06 là các ảnh ở đúng điểm 8.
function lightBoard(keep,txt){
 return svg(248,times(25,i=>{
  const k=i+1,x=12+108*(i%5),y=11+43*Math.floor(i/5),chosen=keep.includes(k),c=chosen?mint:sub;
  return box(x,y,101,35,c,5,chosen?.19:.065)+tx(x+9,y+23,id6(k),c,15,'start',650)+tx(x+88,y+23,chosen?'Giữ':'Bỏ',c,14,'end',600)+(k===5||k===6?L(x+5,y+34,x+96,y+34,gold,3):'');
 })+small(280,240,txt),txt+'. Mã giữ '+keep.map(id6).join(', '));
}
covers[6]=()=>lightBoard(seq(19,7),'Gạch dưới hai mã đúng 8 · hiện giữ 19 trên 25');
M(6,1,'bien','Khoanh hai ảnh ở biên','Bốn ảnh đầu dưới 8. Hai ảnh gạch dưới đúng 8, các ảnh sau trên 8. Thử hai quy tắc và xem nơi thay đổi.',({a,pick})=>{
 const ids=seq(19+2*a,7-2*a);
 return [pick(['Cao hơn 8','Từ 8 trở lên']),lightBoard(ids,a?'Nhận cả hai ảnh gạch dưới':'Để riêng hai ảnh gạch dưới'),st(['Giữ',ids.length],['Bỏ',25-ids.length],['Giữ ở mốc 8',2*a]),a?'Hai mã A05 và A06 được thêm vào. Mọi ảnh A07 tới A25 đều phải còn trong tập chọn nếu ngoài dấu bằng không có gì khác đổi.':'Hai ảnh điểm đúng 8 nằm cạnh nhau trong thứ tự mã nhưng ở hai hàng khác nhau trên hình. Hãy tìm cả hai trước khi đổi điều kiện.'];
});
M(6,2,'cau-hoi','Sổ điểm, ảnh gốc hay vài thẻ thử?','Một ảnh gốc chiếm 4 MB. Chọn việc cần làm với bộ 25 ảnh. Bao nhiêu MB ảnh gốc thực sự phải đọc nếu sổ điểm đáng tin cho phép đếm?',({a,pick})=>{
 const vals=[['7, 8, 9','3 thẻ thử'],['A01 tới A25','25 điểm'],['A01 tới A25','25 ảnh gốc']][a];
 return [pick(['Hiểu quy tắc','Đếm theo sổ','Chấm lại cả bộ']),svg(165,chit(14,15,181,41,vals[0],gold)+edge([195,35],[350,35],sub,1.8,7,8)+chit(350,15,194,41,vals[1],mint)+times(25,i=>box(17+i*21,79,17,35,a===2?sky:sub,2,a===2?.78:.12))+small(280,145,'Mỗi ô là một ảnh gốc · tô đậm khi cần đọc'),vals.join(', ')+'. Ảnh gốc cần đọc '+(a===2?100:0)+' MB'),st(['Ảnh gốc cần đọc',a===2?25:0],['Dung lượng ảnh',a===2?'100 MB':'0 MB']),['Ba điểm ở ba phía của điều kiện đủ để thử sự khác nhau ngay mốc 8. Chưa có số đếm cho cả bộ.','Đối chiếu đủ 25 mã và điểm. Ta đang kiểm phép đếm dựa trên điểm, chưa chấm lại chất lượng ảnh.','Chấm lại cần tiêu chí và từng ảnh. Số 100 MB chưa bao gồm bảng điểm, phần mềm hoặc công người xem.'][a]];
});
M(6,3,'phien','Một kết quả cũ đi qua ba lần mở sổ','Theo dõi đồng thời điều kiện đang hiện, lần thực hiện cuối và kết quả còn ghi trên trang. Chỗ nào dễ đọc nhầm?',({a,pick})=>{
 const g=a?'Trên 8':'Từ 8',last=a===2?'Trên 8':'Từ 8',out=a===2?19:21;
 return [pick(['Mở sổ đã lưu','Sửa câu chữ','Tính lại đủ 25']),svg(199,row(28,'Thấy',[g,out+' ảnh'],gold)+row(78,'Đã tính',[last,a===2?'Vừa tính':'Lần trước'],mint)+L(105,110,527,110,line,1)+small(280,138,'Phiên hiện tại')+chit(120,150,320,39,a===2?'Có dữ kiện cho lần tính':'Chưa xác nhận dữ kiện',a===2?mint:sub,.13,15),g+' trên trang, lần tính dùng '+last+', đầu ra '+out),st(['Đang hiện',g],['Đã dùng',last],['Kết quả',out]),['Hai dòng chữ còn khớp. Chưa biết phiên hiện tại đã có điểm của 25 ảnh hay chỉ mở bản lưu.','Đổi chữ trên trang không tự thay lịch sử. Con số 21 vẫn thuộc quy tắc cũ.','Đã dùng lại đủ 25 điểm và kiểm mốc 8. Số mới 19 phù hợp với việc bỏ hai ảnh đúng biên.'][a]];
});
M(6,4,'thu-tu','Trước hay sau khi làm tròn?','Mỗi nấc đổi một phần trăm điểm. So trực tiếp và sau khi làm tròn tới một chữ số. Quy ước đúng nửa làm tròn lên.',({a,pick,s})=>{
 const k=s.k??796,j=10*Math.floor((k+5)/10),yes=t=>a?t>=800:t>800,hit=t=>yes(t)?'Giữ':'Bỏ',a0=yes(k),a1=yes(j);
 return [pick(['Cao hơn 8','Từ 8 trở lên'])+range('k','Điểm gốc nhân 100',k,790,810),svg(190,small(280,22,a?'Điều kiện · từ 8 trở lên':'Điều kiện · cao hơn 8',ink)+row(58,'So gốc',[f(k/100,2),hit(k)],gold)+row(105,'Làm tròn',[f(j/100,1),hit(j)],mint)+small(280,164,a0===a1?'Cùng quyết định':'Đổi quyết định',a0===a1?sub:red),'So gốc '+f(k/100,2)+' '+hit(k)+'. Làm tròn '+f(j/100,1)+' '+hit(j)),st(['Điểm gốc',f(k/100,2)],['Hiển thị',f(j/100,1)],['Kết luận',a0===a1?'Giống':'Khác']),a0===a1?'Ở điểm này, cùng một dấu so cho hai quyết định giống nhau. Dò tiếp những điểm hai bên 8.':a?'Điểm gốc chưa tới 8 nhưng sau khi làm tròn lại thành đúng 8. Thêm dấu bằng và đổi thứ tự đều đáng kiểm.':'Điểm gốc đã vượt 8 nhưng khi làm tròn lại chỉ còn 8, mất điều kiện cao hơn.','Từ 7,95 tới 8,04 đều hiện 8,0 theo quy ước vừa nêu. Nhìn giá trị đã hiện không thể phục hồi chính xác điểm gốc.'];
});
M(6,5,'kiem-doc-lap','Cùng số lượng có chắc cùng danh sách?','P và Q dùng cùng chương trình X. R dùng Y. Thử đối P với từng báo cáo rồi thay một mã ở R mà không đổi số ảnh.',({a,pick})=>{
 const t=['Q','R','R'][a],v=a===2?['A06','A08–A25']:['A07','A08–A25'];
 return [pick(['P và Q','P và R','R đổi một mã']),rr([['Bản',['Cách tính','Mã đầu','Phần sau'],sub],['P',['X bản 3','A07','A08–A25'],gold],[t,[a?'Y':'X bản 3',...v],mint,(z,i)=>i===1&&a===2]]),st(['Chương trình',a?2:1],['Số mã chung',a===2?18:19],['Mã riêng hai bên',a===2?2:0]),['Hai giao diện có thể cùng lặp một lỗi của X. Khớp đầu ra chưa phải hai lần xây dựng phép tính độc lập.','X và Y cho cùng danh sách trong giả định. Cả hai vẫn có thể cùng dựa vào một sổ nhập sai điểm.','R nhận A06 nhưng không nhận A07. Hai bên đều báo 19. Chỉ đối mã mới thấy chỗ đổi.'][a]];
});
M(6,6,'noi-nhan','Khi A và B đổi hàng','Bên trái là mã cạnh điểm, bên phải là mã trên thẻ nhóm. Đổi cách nối và xem hai con số đi vào nhóm Sáng.',({a,pick})=>{
 const links=a?[[0,1],[1,0],[2,2]]:[[0,0],[1,1],[2,2]];
 return [pick(['Theo vị trí','Theo mã']),flow(['B · 9','A · 7','C · 8'],['A · Sáng','B · Chiều','C · Sáng'],links),st(['Sáng',a?'7 và 8':'9 và 8'],['Bình quân Sáng',a?'7,5':'8,5'],['Chiều',a?9:7]),a?'Đường nối đúng mã phải cắt nhau vì hai bảng có thứ tự khác nhau. Trái và phải đều nhận đúng tên A, B, C.':'Các nét thẳng trông gọn mắt nhưng B đã đến thẻ A. Nhóm Sáng vẫn có hai điểm nên kiểm số lượng chưa bắt được chỗ sai.'];
});
M(6,7,'ba-cot','Đọc ba cột của một ảnh chụp','Theo nhãn trong hình 6.1, chọn một vùng. Đâu là chỗ tìm công cụ, đâu là việc đang xem, đâu là chỗ tìm lịch sử?',({a,pick})=>{
 const x=[19,189,385],w=[155,181,155],head=['Tools','Edit Attributes','History'],roles=['Danh mục','Sửa thuộc tính','Lịch sử'];
 return [pick(['Bên trái','Vùng giữa','Bên phải']),svg(187,times(3,i=>{
  const c=i===a?mint:sub;
  return box(x[i],12,w[i],154,c,7,i===a?.17:.06)+tx(x[i]+w[i]/2,43,head[i],c,16,'middle',650)+L(x[i]+12,59,x[i]+w[i]-12,59,c,1)+small(x[i]+w[i]/2,94,roles[i],c)+(a===i?L(x[i]+28,127,x[i]+w[i]-28,127,c,4):'');
 }),head[a]+' · '+roles[a]),st(['Cột đang đọc',a+1],['Ý nghĩa',roles[a]]),['Chỗ tìm công cụ chưa cho biết công cụ nào đã được dùng ở lần trước.','Tên ở giữa chỉ tác vụ đang hiển thị khi chụp, chưa làm rõ quy tắc đã dùng trước đó.','Cần đọc tiếp chi tiết của lần thực hiện nếu còn lưu. Chỉ thấy chữ History chưa xác nhận được dữ liệu nào đã đi vào.'][a]];
},raw(6,'86–87'));
M(6,8,'hinh-sau','Câu chuyện qua một lần lật trang','Đọc lần lượt từ tiêu đề gần nhất tới nhãn trên ảnh và dòng chú thích. Khi nào có thể nối hình về mục trước?',({a,pick})=>{
 const x=[['6.10','BaseSpace'],['6.1','Galaxy'],['6.1','Galaxy Interface']];
 return [pick(['Vị trí trang 86','Thêm thanh tên','Thêm chú thích']),rr([['Dấu',['Ở đâu','Ghi gì'],sub],...x.map((v,i)=>[['Mục gần','Trên ảnh','Chú thích'][i],i<=a?v:['·','·'],i===0?gold:mint])]),st(['Đã đọc',a+1+'/3'],['Gắn với',a?'Galaxy':'Chưa chắc']),['Mục 6.10 đứng gần, chưa nói hết hình thuộc về đâu.','Trên chính ảnh có chữ Galaxy. Chi tiết này hướng ta về phần mô tả ba cột của mục 6.9.','Ngay dưới hình 6.1 là tên Galaxy Interface. Tên và bố cục cùng dẫn về mục 6.9 đọc ở trang trước.'][a]];
},raw(6,'86–87'));
M(6,9,'gio-hoc','Một giờ phải trả mấy lần?','Cách quen 16 phút một bộ. Cách mới cần 6 phút làm, 4 phút kiểm mỗi bộ và mỗi người học 60 phút. Đổi số người phải học.',({a,pick,s})=>{
 const k=s.k??15,m=a+1,old=16*k,now=60*m+10*k;
 return [pick(['Một người','Hai người','Ba người'])+range('k','Số bộ của cả nhóm',k,3,35),cmp([['Cách quen',old],['Cách mới',now]],600,' phút'),st(['Học',60*m+' phút'],['Bớt công',sign(old-now)+' phút'],['Hòa ở',10*m+' bộ']), 'Đơn vị là phút công, các bộ chia cho cả nhóm và mỗi bộ làm một lần. '+(old>now?'Cách mới đã bù đủ công học và còn tiết kiệm.':old===now?'Hai tổng vừa bằng nhau. Thêm một bộ mới bắt đầu có lợi.':'Cách mới còn tốn thêm '+(now-old)+' phút công. Học đồng thời có thể đổi thời gian chờ.')];
});
M(6,10,'gia-tri','Một cách nói, hai đơn giá','Đổi số đơn vị của phép nhân minh họa. So 2,50 đô la với 250 đô la mỗi đơn vị, rồi tìm lời xác nhận ở trang 89.',({s})=>{
 const k=s.k??10;
 return [range('k','Số đơn vị giả định',k,1,20),svg(163,small(280,21,'Minh họa số tiền theo giai thoại trong sách',ink)+row(60,'Cách 1',['2,50',k+' đơn vị',f(2.5*k,2)],gold)+row(103,'Cách 2',['250',k+' đơn vị',f(250*k,2)],mint)+small(280,148,'Đơn giá và tổng đều tính bằng đô la'),k+' đơn vị. Hai tổng '+nf(2.5*k)+' và '+nf(250*k)+' đô la.'),st(['Cách đọc đầu',nf(2.5*k)],['Đã xác nhận',nf(250*k)],['Tỷ số','100 lần']),'Dù làm phép nhân với '+k+' đơn vị, tỷ số hai tổng vẫn bằng tỷ số hai đơn giá. Lời xác nhận trong chuyện là 250 mỗi đơn vị, không dùng làm giá hiện hành.'];
},raw(6,'88–89'));
M(6,11,'dong-diem','Có 20 chỗ, nên nhận ảnh thứ hai mươi theo cách nào?','Giữ cả 19 ảnh trên 8 và chỉ có thêm một chỗ. Thử hai quy ước phụ công khai để xử lý đồng điểm.',({a,pick})=>{
 const chosen=a?[a===1?5:6,...seq(19,7)]:seq(21,5);
 return [pick(['Chỉ xét từ 8','Mã nhỏ ưu tiên','Mã lớn ưu tiên']),lightBoard(chosen,a?'Chọn một trong hai ảnh gạch dưới':'Hai mã đồng điểm đều đạt'),st(['Đủ điểm',21],['Đang chọn',chosen.length],['So với chỗ',a?'Vừa đủ':'Dư 1']),a?'Quy tắc phụ chỉ dùng ở mức đồng điểm 8. Ảnh '+id6(chosen[0])+' được chọn, nhưng không có cơ sở nói nó rõ nét hơn ảnh kia.':'Mốc từ 8 xác định ai đủ điều kiện. Mốc ấy riêng lẻ chưa giúp giữ đúng 20 mà vẫn phân biệt được hai ảnh đồng điểm.','Đổi quy tắc phụ giữ nguyên số ảnh mà thay một mã. Cần ghi cả tiêu chuẩn chấm điểm và thứ tự ưu tiên trước khi chọn.'];
});

})();

;(()=>{
// Thời gian giả định tại hội sách. Phần xám là chờ, vạch nhỏ chia từng thùng.
function deliveries(n,repeat){
 const cap=20*Math.ceil((18*n)/20),x=v=>66+399*v/cap;
 const slot=(v,dt,y,c,opacity=.84)=>box(x(v),y,x(dt)-x(0),29,c,2,opacity);
 const band=(idx,y)=>{
  const t=idx?(repeat?18*n:15+3*n):12*n,c=idx?mint:gold;
  return tx(19,y+20,idx?'B':'A',c,17,'start',650)+box(x(0),y,399,29,line,3,.19)+
   (idx&&!repeat?slot(0,15,y,sub,.42):'')+times(n,j=>{
    const start=idx?(repeat?18*j+15:3*j+15):12*j,dt=idx?3:12;
    return (idx&&repeat?slot(start-15,15,y,sub,.42):'')+slot(start,dt,y,c)+L(x(start+dt),y,x(start+dt),y+29,paper,1.7);
   })+tx(478,y+21,t+' phút',c,15,'start',650);
 };
 return svg(206,small(66,24,n+' thùng · '+(repeat?'chờ lại từng thùng':'chờ một lần'),ink,'start')+band(0,42)+band(1,87)+L(66,132,465,132,sub,1.2)+times(5,j=>small(x(j*cap/4),154,nf(j*cap/4)))+small(280,188,'Phút từ lúc gửi · phần xám trước mỗi lượt là chờ'),n+' thùng. A '+(12*n)+' phút. B '+(repeat?18*n:15+3*n)+' phút. Thùng đầu lần lượt ở phút 12 và 18.');
}
covers[7]=()=>deliveries(2,false);
M(7,1,'loi-bo-nho','Còn lõi mà không đủ chỗ trong RAM','Máy có 8 lõi và 16 GB, trong đó 2 GB đã có việc khác. Mỗi việc mới cần hai lõi. Thử thay phần bộ nhớ cần cho từng việc.',({s})=>{
 const m=s.k??5,n=Math.min(4,Math.floor(14/m));
 const blocks=(y,c,k,start,total)=>times(total,i=>{const j=Math.floor((i-start)/k),x=92+28*i;return chit(x,y,25,37,i<start?'H':j<n?j+1:'·',i<start?sub:j<n?c:sub,j>=n?.06:.19,14)});
 return [range('k','Bộ nhớ cho mỗi việc',m,1,10,1,' GB'),svg(178,small(78,50,'Lõi',ink,'end')+blocks(25,gold,2,0,8)+small(78,108,'GB',ink,'end')+blocks(83,mint,m,2,16)+small(280,156,'H · hệ thống       Số · việc đang chạy       Dấu chấm · còn trống'),n+' việc, còn '+(8-2*n)+' lõi, '+(14-n*m)+' GB trống'),st(['Chạy cùng lúc',n],['Dư lõi',8-2*n],['Dư bộ nhớ',14-n*m+' GB']), 'Việc kế cần hai lõi và '+m+' GB. '+(n===4?'Không còn cặp lõi nào. '+(14-n*m<m?'Bộ nhớ cũng không đủ.':'Bộ nhớ vẫn đủ cho một việc nữa.'):'Còn lõi, nhưng bộ nhớ không đủ cho cả việc.')];
});
M(7,2,'qua-thung','Hai thùng đều không trùng, ghép lại thì sao?','Mỗi thùng có ba tựa khác nhau. Giữ tên trong thùng đầu rồi thay số tựa cũng có ở thùng thứ hai.',({s})=>{
 const k=s.k??1,left=['A','B','C'],right=[...left.slice(0,k),...['D','E','F'].slice(k)];
 return [range('k','Tựa chung giữa hai thùng',k,0,3),flow(left,right,arr(k,i=>[i,i])).replace('aria-label=""','aria-label="Hai thùng rời A, B, C và D, E, F"'),st(['Thẻ sách',6],['Tựa riêng biệt',6-k],['Đường nối',k]),k?'Nét nối chỉ cùng một tựa ở hai thùng. Đọc riêng từng thùng vẫn có thể trả về không trùng.':'Không có nét nối. Hai thùng này không trùng cả trong từng thùng lẫn khi ghép. Cần xem cả hai phía mới biết.'];
});
M(7,3,'tu-so','Hai tỷ số nằm sát một bảng','Đặt 16 làm mốc. Đổi số ở tử theo hàng cuối bảng hoặc theo phép chia trong ngoặc ở trang 94. Thử nhân ngược.',({a,pick})=>{
 const v=a?3600:3200,q=v/16;
 return [pick(['Hàng cuối bảng','Trong ngoặc']),svg(162,small(280,24,'Cùng đơn vị triệu, cùng mốc 16',ink)+chit(27,43,129,44,'16',sub)+tx(180,72,'×',sub,20)+chit(205,43,139,44,nf(q),gold)+tx(371,72,'=',sub,20)+chit(397,43,136,44,nf(v),mint)+box(27,111,506,20,line)+box(27,111,506*v/3600,20,mint)+L(27+506*3200/3600,102,27+506*3200/3600,142,ink,1.6,'3 4'),nf(v)+' chia 16 bằng '+q+'. Vạch tại 3.200.'),st(['Số đem chia',nf(v)],['Tỷ số',q+' lần']), a?'Tử trong ngoặc đi qua vạch 3.200 của bảng. Nhân ngược 225 × 16 trả 3.600, không phải hàng cuối.':'Vạch ở 3.200. Nhân 200 với 16 trở về đúng số in ở hàng cuối. Cả hai thương cần được giữ cùng chỗ đọc.'];
},raw(7,94));
M(7,4,'tra-cuu','Làm mục lục một lần hay phải làm lại?','Mỗi lượt tra thẳng mất 6 phút. Tạo mục lục cần 20 phút, sau đó chỉ 1 phút mỗi lượt. Nếu xếp lại sau ba lượt, khi nào phải dựng mới?',({s,a,pick})=>{
 const k=s.k??6,n=a?Math.ceil(k/3):1,prep=20*n,quick=prep+k,slow=6*k;
 return [pick(['Dùng đến hết','Đổi sau ba lượt'])+range('k','Số lượt tra',k,1,12),cmp([['Tuần tự',slow],[a?'Đổi mỗi ba':'Dùng lại',quick]],100,' phút'),st(['Lần dựng',n],['Tổng công dựng',prep+' phút'],['Tiết kiệm',sign(slow-quick)+' phút']), 'Tổng có mục lục là '+prep+' phút dựng cộng '+k+' phút tra. '+(quick===slow?'Vừa bằng cách tuần tự.':quick<slow?'Đã bù công chuẩn bị.':'Vẫn tốn thêm công so với tuần tự.'),'Nếu cứ ba lượt lại cần làm mới, lượt thứ ba chưa phát sinh phí lần hai. So lượt 3 và 4 để thấy bước nhảy.'];
});
M(7,5,'cot-giay','Một hàng khác hay năm lần lặp?','Chọn từng cặp số cùng hàng theo thứ tự ở trang 96 và 97. Hai hàng cuối đã được quy về giây theo mức in.',({s})=>{
 const j=(s.k??1)-1,p=[23,34,44,120,60],q=[22,31,43,120,60],on=(z,i)=>i===j;
 return [range('k','Hàng cần đối chiếu',j+1,1,5),rr([['Hàng',seq(5),sub,on],['Máy nhỏ',p,gold,on],['Cụm',q,mint,on],['Hiệu',p.map((v,i)=>v-q[i]),sky,on]]),st(['Máy nhỏ',p[j]+' giây'],['Cụm',q[j]+' giây'],['Hiệu',p[j]-q[j]+' giây']), 'Vạch dưới cột của hàng '+(j+1)+'. '+(p[j]===q[j]?'Hai mức in trùng nhau. Chưa biết những phần nhỏ hơn đơn vị được in.':'Chênh '+(p[j]-q[j])+' giây ở hàng này. Mỗi hàng ứng với một việc khác, nên chưa có độ dao động của cùng một phép đo.')];
},raw(7,'96–97'));
M(7,6,'dau-duoi','Dấu “hoặc hơn” làm thay đổi phép so','Trang 98 kể 4 phút sau lúc nghỉ và ít nhất 30 phút vào cuối một chuỗi việc. Giữ 4, thử vài mức có thể ở đầu còn lại.',({s})=>{
 const k=s.k??30;
 return [range('k','Giả sử thời gian cuối chuỗi',k,30,48,1,' phút'),svg(177,small(40,29,'Mốc sau nghỉ',ink,'start')+small(520,29,'Khoảng thử từ 30 phút',ink,'end')+L(40,83,520,83,line,3)+L(340,83,520,83,mint,5)+dot(80,83,8,gold)+dot(40+10*k,83,9,mint)+small(80,60,4,gold)+small(40+10*k,60,k,mint)+[0,12,24,30,36,48].map(v=>small(40+10*v,115,v)).join('')+small(280,151,'Phút · 48 là mép hình thử, dữ liệu chưa cho cận trên'), 'Bốn phút sau nghỉ và '+k+' phút giả định ở cuối chuỗi. Cận dưới thực được kể là 30.'),st(['Mức tăng',k-4+' phút'],['Tỷ số',nf(k/4)+' lần']),'Ở mức '+k+' phút, thời gian gấp '+nf(k/4)+' lần mức vừa nghỉ. '+(k===30?'Đây mới là tỷ số nhỏ nhất theo lời kể.':'Đây là giả định để thử ý nghĩa của cận dưới, chưa phải lần đo mới.')];
},raw(7,'97–99'));
M(7,7,'doi-co','Tổng thời gian và thời gian cho một phần','Bài giả định thứ nhất mất 4 phút cho một phần việc. Bài sau mất 10 phút. Đổi khối lượng bài sau và so lại theo một phần.',({s})=>{
 const k=s.k??2;
 return [range('k','Số phần ở lần sau',k,1,5),svg(188,small(100,26,'Một ô màu là một phần việc',ink,'start')+small(85,64,'Đầu',sub,'end')+chit(100,41,168,35,'4',gold)+small(85,111,'Sau',sub,'end')+times(k,i=>chit(100+i*420/k,88,420/k-3,35,nf(10/k),mint))+small(307,158,'Số ghi trong ô là phút cho mỗi phần nếu chia đều'), 'Lần đầu một phần 4 phút. Lần sau '+k+' phần, mỗi phần '+nf(10/k)+' phút.'),st(['Tổng sau/đầu','2,5 lần'],['Mỗi phần',nf(2.5/k,3)+' lần']), 'Mười phút cho '+k+' phần là '+nf(10/k,3)+' phút mỗi phần. '+(k>2?'Tổng dài hơn nhưng thời gian theo đơn vị nhỏ hơn.':'Thời gian mỗi phần vẫn cao hơn ở lần sau.')+' Thay cả máy lẫn khối lượng chưa tách được tác dụng của quạt.'];
});
M(7,8,'thang-quat','Hai quạt trên hai thước','Giữ số vòng mỗi phút 6.024 và 6.493. Chuyển từ thang riêng sang thang cùng giới hạn để xem hai thanh thay đổi.',({a,pick})=>{
 const v=[6024,6493],hi=[a?7128:6600,7128],r=v.map((x,i)=>(x-2500)/(hi[i]-2500));
 return [pick(['Thang trong hình','Chung mốc 7.128']),svg(220,times(2,i=>{
  const y=56+97*i,c=i?mint:gold;
  return small(18,y-26,(i?'Quạt phải':'Quạt trái')+' · '+nf(v[i])+' vòng mỗi phút',ink,'start')+box(70,y-11,406,23,line)+box(70,y-11,406*r[i],23,c)+small(70,y+35,'2.500')+small(476,y+35,nf(hi[i]))+small(549,y+6,pct(r[i],2),c,'end');
 }),v.map((x,i)=>nf(x)+' trên thang từ 2.500 tới '+nf(hi[i])+', tô '+pct(r[i],2)).join('. ')),st(['Trái',pct(r[0],2)],['Phải',pct(r[1],2)],['Chênh số vòng','469/phút']),a?'Hai thanh nay dùng cùng thang nên độ dài so trực tiếp được. Chỉ phần trăm của quạt trái thay đổi.':'Trừ 2.500 ở cả tử và mẫu trước khi chia. Vị trí tương đối sát nhau vì cả số vòng và giới hạn trên của quạt phải đều lớn hơn.','Đây là cách đọc hai thước tuyến tính từ mốc nhỏ nhất đến lớn nhất. Một ảnh ở một thời điểm chưa cho thấy thời gian máy giữ được mức ấy.'];
},raw(7,100));
M(7,9,'mau-so','Cùng 60 đơn vị mỗi tháng','Một tháng 30 ngày, dùng máy trong ba ngày. Thay số báo cáo hoàn tất trong ba ngày đó và giữ phí cố định.',({s})=>{
 const k=s.k??12;
 return [range('k','Báo cáo hoàn tất',k,1,30),svg(184,times(30,i=>{
  const x=12+36*(i%15),y=13+44*Math.floor(i/15),on=[2,13,27].includes(i);
  return chit(x,y,32,36,i+1,on?mint:sub,on?.28:.065,14)+(on?L(x+4,y+36,x+28,y+36,mint,2.7):'');
 })+small(280,124,'Gạch chân · ba ngày có dùng máy')+small(280,156,'Trong ba ngày hoàn tất '+k+' báo cáo'),k+' báo cáo trên ba ngày sử dụng trong tháng 30 ngày.'),st(['Ngày lịch',2],['Ngày có việc',20],['Mỗi báo cáo',nf(60/k)]),'Mỗi số là chi phí bình quân theo mẫu số ghi bên trên. Làm thêm một báo cáo trong thời gian còn trống có thể giảm bình quân mỗi báo cáo mà phí thuê vẫn giữ nguyên.'];
});
M(7,10,'cung-luc','Bao nhiêu GB cùng tồn tại?','Tệp gốc 60 GB giữ suốt buổi. Tệp tạm 40 GB tồn tại từ phút 0 tới ngay trước phút 5. Đổi lúc tạo kết quả 25 GB được giữ tới cuối buổi.',({s})=>{
 const k=s.k??6,peak=k<5?125:100;
 const z=[['Gốc 60',0,10,gold],['Tạm 40',0,5,sub],['Kết quả 25',k,10,mint]];
 return [range('k','Phút kết quả xuất hiện',k,1,9),svg(215,z.map(([m,u,v,c],i)=>{
  const y=30+i*43;return small(108,y+6,m,ink,'end')+box(128+40*u,y-13,40*(v-u),26,c,4,.76);
 }).join('')+L(128,144,528,144,sub,1)+L(328,13,328,148,ink,1.4,'4 4')+times(11,j=>small(128+40*j,166,j))+small(280,201,'Phút trôi qua · các số cạnh tên tệp tính bằng GB'), 'Kết quả từ phút '+k+'. Cùng lúc nhiều nhất '+peak+' GB.'),st(['Cộng danh sách','125 GB'],['Cùng tồn tại',peak+' GB'],['Chồng nhau',Math.max(0,5-k)+' phút']), k<5?'Kết quả xuất hiện trước khi tệp tạm biến mất. Trong phần chồng có đủ cả ba tệp.':'Tệp tạm và kết quả không cùng tồn tại. Cần lớn nhất giữa 60 + 40 và 60 + 25.'];
});
M(7,11,'chia-gio','Tính phần của bảy giờ máy','Chia giá mua 27.000 đô la cho 43.800 giờ lịch. Thử hai phần tài nguyên và thay tỷ lệ thời gian có việc để phân bổ đủ giá mua.',({a,pick,s})=>{
 const t=s.k??100,p=a?36/96:1/3,h=43800*t/100,cost=27000/h;
 return [pick(['Một phần ba','36 trên 96'])+range('k','Tỷ lệ giờ có việc',t,25,100,5,'%'),svg(186,small(22,27,'Giờ dùng để phân bổ · '+nf(h),ink,'start')+box(22,39,516,27,line)+box(22,39,516*t/100,27,mint)+small(22,97,'Phần tài nguyên giả sử duy trì suốt bảy giờ',ink,'start')+times(24,j=>chit(22+21.5*j,112,18.5,27,'',j<24*p?gold:sub,j<24*p?.86:.12))+small(280,166,nf(p*24)+'/24 = '+pct(p,2)),'Có việc '+nf(h)+' giờ, phần tài nguyên '+pct(p,2)+', chi phí bảy giờ '+nf(cost*7*p)+' đô la.'),st(['Mỗi giờ trọn',nf(cost,3)+' USD'],['Phần bảy giờ',f(cost*7*p,2)+' USD']),'Giá mua được chia cho '+nf(h)+' giờ có việc. '+(a?'36/96 bằng 3/8.':'Một phần ba của 24 ô là 8 ô.')+' Chưa gồm chi phí khác hay thay đổi mức dùng giữa các giai đoạn.'];
},raw(7,103));
M(7,12,'bao-gia','Một ngày thuê và một thùng đã kiểm','Thuê bàn 2 đơn vị mỗi ngày, làm được ba thùng mỗi ngày. Nơi khác báo 9 đơn vị mỗi thùng đã kiểm. Điều chỉnh số thùng và công hoàn thiện còn thiếu.',({s})=>{
 const k=s.k??3,c=s.c??8,d=Math.ceil(k/3),here=2*d+c*k,there=9*k;
 return [range('k','Số thùng cần làm',k,1,10)+range('c','Chi phí thêm mỗi thùng',c,0,12),cmp([['Thuê và kiểm',here],['Giao trọn',there]],130),st(['Ngày thuê',d],['Tự làm mỗi thùng',nf(here/k)],['Giao mỗi thùng',9]),'Nếu phải trả cả ngày, '+k+' thùng cần '+d+' ngày. Thuê rồi tự kiểm '+(here===there?'vừa bằng báo giá trọn.':here<there?'ít hơn '+(there-here)+' đơn vị cho cả lô.':'nhiều hơn '+(here-there)+' đơn vị cho cả lô.')+' Chỉ so khi phần hoàn thiện cho kết quả như nhau.'];
});
M(7,13,'tang-toc','Mười phút gồm những phần nào?','Một việc ban đầu mất 10 phút. Đổi số phút chờ rồi tăng tốc riêng phần tính. Khi nào nâng tốc độ tính ít giúp ích nhất?',({a,pick,s})=>{
 const k=s.k??9,t=[2,5,10][a],v=k+(10-k)/t;
 return [pick(['Tính nhanh gấp 2','Gấp 5','Gấp 10'])+range('k','Phút chờ cố định',k,0,9),svg(176,times(2,i=>{
  const y=31+i*45,total=i?v:10;
  return small(62,y+6,i?'Mới':'Cũ',sub,'end')+box(82,y-12,360,24,line)+box(82,y-12,36*k,24,sub,3,.48)+box(82+36*k,y-12,36*(total-k),24,mint,2,.85)+tx(459,y+6,nf(total)+' phút',ink,15,'start',650);
 })+small(280,120,'Xám · chờ cố định        Xanh · phần tính')+small(280,152,'Mỗi hàng đầy rộng 10 phút'),k+' phút chờ. Tổng mới '+nf(v)+' phút.'),st(['Giảm thời gian',pct(1-v/10)],['Nhanh gấp',nf(10/v,3)],['Dù tính tức thì',k+' phút']), 'Phần tính cũ là '+(10-k)+' phút. Chia riêng phần này cho '+t+' rồi cộng lại '+k+' phút chờ. '+(k?'Thời gian chờ giữ nguyên làm tốc độ toàn việc tăng ít hơn.':'Toàn bộ công việc là phần được tăng tốc, nên hệ số chung bằng hệ số của phần tính.')];
});
M(7,14,'lo-sach','Ai trả mục lục đầu tiên, ai trả cả lô?','A làm ngay, mỗi thùng 12 phút. B chờ 15 phút rồi làm 3 phút một thùng. Giữ số thùng và thử phải chờ lại trước từng thùng.',({s,a,pick})=>{
 const k=s.k??10,ta=12*k,tb=a?18*k:15+3*k;
 return [pick(['Chờ một lần','Chờ lại từng thùng'])+range('k','Số thùng',k,1,12),deliveries(k,!!a),st(['Thùng đầu','A · 12 phút'],['Đủ lô trước',ta<tb?'A':'B'],['Sớm hơn',Math.abs(ta-tb)+' phút']),'B trả mục lục đầu ở phút 18. '+(a?'Mỗi thùng còn lại ở B cũng cần 18 phút nối tiếp. A luôn kết thúc trước.':k===1?'Chỉ một thùng nên kết quả đầu và kết quả cuối là một.':'Sau chi phí chờ chung, mỗi thùng B tiết kiệm 9 phút tính. '+k+' thùng đã đủ bù 15 phút chờ.'),'Cùng tổng thời gian đợi không quyết định ai được phục vụ sớm. Muốn chọn cho người cần đúng thùng thứ năm, cần biết thứ tự thùng ở từng máy.'];
});

})();

;(()=>{
// Dòng góp và phòng được giữ riêng ngay cả khi hai tổng bằng nhau.
function tickets(){
 const cards=[['A','X',2,gold],['B','Y',5,mint],['C','Z',1,sky]];
 return svg(218,cards.map(([id,key,count,c],i)=>{
  const x=16+180*i;
  return box(x,14,167,122,c,8,.13)+small(x+84,42,'Phiếu '+id+' · cửa '+key,c)+L(x+12,58,x+155,58,c,1.5,'4 4')+tx(x+84,92,count+' lượt',c,21,'middle',680)+times(count,j=>dot(x+84+22*(j-(count-1)/2),113,6,c));
 }).join('')+chit(16,155,216,49,'Tổng phiếu · 8',ink)+tx(280,186,'?',sub,22)+chit(328,155,215,49,'Theo phòng · 10',red), 'Số lượt A, B, C là 2, 5, 1. Tổng từ phiếu là 8, từ phòng là 10.');
}
covers[8]=tickets;
M(8,1,'khach','Nếu khách quay lại thì sao?','Cùng số trong hai phiếu là cùng người. Mỗi nhóm lúc đi qua cửa không đếm lặp một người. Đổi số người của A và C cũng có trong B.',({s})=>{
 const k=s.k??2,u=[k>=1?1:6,k>=2?2:7],v=k===3?3:8,z=uniq([...u,1,2,3,4,5,v]);
 const make=r=>arr(8,i=>r.includes(i+1)?i+1:'');
 return [range('k','Trong A và C, số người cùng có mặt ở B',k,0,3),rr([['Phiếu A',make(u),gold],['Phiếu B',make([1,2,3,4,5]),mint],['Phiếu C',make([v]),sky],['Người',make(z),ink]],'A gồm '+u.join(', ')+'. B từ 1 đến 5. C là '+v+'. Có '+z.length+' người riêng.'),st(['Phiếu',3],['Lượt qua',8],['Người riêng',z.length]),'Đây là cách gắn số người giả định, trong đó A và C không chung người. Có '+k+' cột mang hai lượt. Mỗi cột ấy vẫn chỉ góp một người vào hàng cuối.'];
});
M(8,2,'qua-phong','Đổi phiếu mà tổng không đổi','A và C thuộc Lá, B thuộc Đá. Thử đổi phòng A và B. Sau đó cho A cùng số với B để kiểm xem tổng riêng có đủ phát hiện sai không.',({a,b,pick,other})=>{
 const v=b?5:2,links=[[0,a],[1,1-a],[2,0]],x=a?6:v+1,y=a?v:5;
 return [pick(['Đúng phòng','Đảo A và B'])+other(['A ghi 2','A ghi 5'],'Số lượt của A'),flow(['A · '+v,'B · 5','C · 1'],['Lá · '+x,'Đá · '+y],links),st(['Lá',x],['Đá',y],['Cộng cả hai',x+y]),a?(b?'A và B đều ghi 5 nên cả hai tổng phòng cũng không lộ lỗi. Lần đường từ A sang Đá sẽ thấy đi sai.':'Lá nhận thêm 3, Đá mất 3. Hai sai lệch bù nhau khi tính tổng toàn buổi.'):'Theo danh bạ, Lá nhận A và C, Đá nhận B. Hãy giữ nguyên các số rồi đổi phòng, đọc cả đường nối lẫn tổng.'];
});
M(8,3,'mot-phieu','Thu nhỏ còn một phiếu X','Giả định mỗi dòng khớp trong danh bạ đều sinh một dòng kết quả. Đổi số dòng X, rồi đặt số lượt trên phiếu về 0.',({a,pick,s})=>{
 const n=a+1,k=s.k??2;
 return [pick(['Một dòng X','Hai dòng X','Ba dòng X'])+range('k','Lượt ghi trên A',k,0,6),flow(['A · '+k],seq(n).map(i=>'X'+i+' · '+k),arr(n,i=>[0,i])),st(['Số dòng',n],['Tổng sau ghép',n*k],['Lượt dư',k*(n-1)]), 'X1, X2, X3 là số thứ tự các dòng của cùng cửa X. '+(n===1?'Có một dòng khớp, số lượt được giữ.':k?'Mỗi dòng thừa mang thêm '+k+' lượt vào tổng.':'Dòng thừa vẫn còn dù nhân số 0 bao lần cũng chỉ cho 0.')];
});
M(8,4,'hop','Một phép thử để tách hai chiếc hộp','Một hộp tính trung bình của 1 và số ở thanh kéo. Hộp kia luôn trả 4. Tìm giá trị khiến ta chưa phân biệt được hai hộp.',({s})=>{
 const k=s.k??7,x=(1+k)/2;
 return [range('k','Số thứ hai',k,1,13),svg(166,chit(14,57,157,50,'1 và '+k,gold)+edge([171,82],[314,42],sub,1.8,8,8)+edge([171,82],[314,121],sub,1.8,8,8)+chit(314,15,233,54,'Trung bình · '+nf(x),mint)+chit(314,94,233,54,'Cố định · 4',sky), 'Đầu vào 1 và '+k+'. Hộp tính trung bình cho '+nf(x)+', hộp cố định cho 4.'),st(['Trung bình',nf(x)],['Hằng số',4],['Tách được?',x===4?'Chưa':'Có']), x===4?'Với 1 và 7, cả hai hộp cho 4. Một lần trả đúng chưa cho biết hộp dùng quy tắc nào.':'Hai dự đoán cách nhau '+nf(Math.abs(x-4))+' đơn vị. Đã có một phép thử mà quan sát đầu ra có thể loại ít nhất một cách giải thích.'];
});
M(8,5,'moc','Khoanh mốc đầu thấy lệch','Trên ba phiếu có tổng tám lượt. Giả sử lỗi có thể phát sinh lúc đọc, lúc ghép hoặc chỉ lúc in. Chọn một tình huống và tìm cột đầu sai.',({a,pick})=>{
 const each=arr(4,i=>i>=[0,1,3][a]?10:8),rows=[[4,4,2,1],[3,4,2,1],[3,3,2,1]][a],ok=[3,3,2,1],mark=[0,1,3][a];
 return [pick(['Lặp A khi đọc','Lặp A khi ghép','Cộng 2 khi in']),rr([['Mốc',['Đọc','Ghép','Gộp','In'],sub],['Cần dòng',ok,sub],['Có dòng',rows,(v,i)=>v===ok[i]?mint:red],['Lượt',each,v=>v===8?mint:red,(v,i)=>i===mark]]),st(['Mốc đầu lệch',['Đọc','Ghép','In'][a]],['Mốc tổng là 10',4-mark]),'Gạch chân chỗ tổng được thấy là 10 lần đầu. '+['Bảng ngay sau đọc đã có bốn dòng. Ghép đúng từng dòng vẫn mang theo số lặp.','Sau ghép mới thấy bốn dòng. Cần mở lại cả danh bạ vì có thể đã chứa bản sao từ trước.','Đúng số hàng ở mọi bước, thậm chí tổng còn đúng đến lúc gộp. Kiểm phần lập dòng toàn buổi.'][a]];
});
M(8,6,'du-doan','Đặt ba dự đoán cạnh nhau','Chọn thứ tự phiếu. B có 5, C có 1, riêng A đi cửa X. Đổi số của A. Tìm một lượt có ba dự đoán lỗi khác hẳn nhau.',({s,a,pick})=>{
 const k=s.k??2,v=k+6,d=[v+[k,5,1][a],v+k,v+2],n=uniq(d).length,ls=['A, B, C','B, A, C','C, A, B'];
 return [pick(ls)+range('k','Lượt trên phiếu A',k,0,6),svg(213,small(280,27,'Thứ tự '+ls[a]+' · A ghi '+k+' · tổng đúng '+v,ink)+times(3,i=>{
  const y=67+54*i,c=[gold,mint,sky][i];
  return small(135,y,[ 'Lặp đầu','Lặp X','Cộng 2'][i],ink,'end')+box(149,y-15,321,22,line,3,.46)+box(149,y-15,321*d[i]/18,22,c)+small(512,y,d[i],c);
 })+L(149+321*v/18,40,149+321*v/18,193,ink,1.3,'4 4'),'Tổng đúng '+v+'. Theo thứ tự lặp đầu, lặp X, cộng 2 có ba dự đoán '+d.join(', ')),st(['Mức khác nhau',n],['Đầu và X',d[0]===d[1]?'Trùng':'Khác']), 'Vạch đứng là tổng đúng. '+(n===3?'Chỉ một lần quan sát đã có thể tách ba lỗi đang xét.':n===2?'Hai cách vẫn cho cùng một số. Thử đặt B đầu và tránh đặt A bằng 2 hoặc 5.':'Cả ba cột đều dự đoán như nhau. Nhận lại số này chưa tách được nguyên nhân.'),'Nếu A ghi 0, lặp A có thể không thay tổng. Muốn loại hẳn lỗi nhân dòng, hãy kiểm cả mã phiếu và số lần mỗi mã xuất hiện.'];
});
M(8,7,'them-x','Hai phiếu thật đi qua X','Mỗi phiếu cần góp đúng một lần. A và D cùng cửa X, có 2 và 3 lượt. So hai cách xử lý nhầm với cách giữ đúng cả hai phiếu.',({a,pick})=>{
 const d=[[1,1,1,1],[1,1,1,0],[2,1,1,2]][a],v=[2,5,1,3],p=v.map((x,i)=>x*d[i]),z=sum(p);
 return [pick(['Mỗi phiếu một lần','Bỏ phiếu X sau','Nhân cả hai phiếu X']),rr([['Phiếu',['A · X','B · Y','C · Z','D · X'],sub],['Lượt',v,gold],['Số lần',d,v=>v===1?mint:red],['Góp',p,sky]]),st(['Lượt sau ghép',z],['So với 11',sign(z-11)]),['A và D là hai lần vào cửa riêng. Dùng chỉ dẫn của cửa một lần cho mỗi phiếu giữ được tổng đúng.','Bỏ lần thứ hai của X đã loại D thật. Số 8 tình cờ giống tổng ba phiếu trước khi có D.','Gặp hai dòng bản sao X, cả A và D đều bị nhân. Báo cáo tăng thêm 2 + 3 = 5 lượt.'][a]];
});
M(8,8,'cho-phan','Mỗi xác nhận chuyển bao nhiêu lượt?','B đã góp 5 vào Đá, C góp 1 vào Lá. Cho biết riêng phòng của hai phiếu A và D, hoặc tạm để chờ. Nhìn tổng cả ba phần.',({a,b,pick,other})=>{
 const h=['Chờ','Lá','Đá'],v=[0,1,5];v[a]+=2;v[b]+=3;
 return [pick(h.map(x=>'A · '+x),'A có 2 lượt')+other(h.map(x=>'D · '+x),'D có 3 lượt'),svg(188,small(280,22,'A có 2 lượt · '+h[a]+'      D có 3 lượt · '+h[b],ink)+times(3,i=>{
  const y=47+i*46,c=[gold,mint,sky][i];
  return small(78,y+20,h[i],c,'end')+times(10,j=>box(93+40*j,y,35,28,j<v[i]?c:line,4,j<v[i]?.82:.21))+small(524,y+20,v[i],c);
 }), 'Chờ '+v[0]+', Lá '+v[1]+', Đá '+v[2]+'. Tổng 11.'),st(['Đã phân',11-v[0]],['Chưa rõ',v[0]],['Cộng',sum(v)]),v[0]?'Vẫn còn '+v[0]+' lượt chờ. Một tổng đúng 11 chưa bảo đảm từng phòng được chốt.':'Đã phân xong, Lá nhận '+v[1]+', Đá nhận '+v[2]+'. Muốn xác nhận còn cần giờ phiếu cùng lịch đổi lối.','Giữ cả A và D nguyên nhóm. Lá luôn có 1 từ C rồi được thêm 0, 2, 3 hoặc 5 lượt tùy hai phiếu. Không thể có đúng 2 hay 5 lượt ở Lá khi mọi phiếu đã phân.'];
});
M(8,9,'doc-ma','Một mã hợp lệ có thể bật nhầm hai ô','Cần màu và cỡ lớn, không bìa. Đi qua tám mã. Ô gạch dưới là chỗ khác với nhu cầu.',({s})=>{
 const k=s.k??5,val=[1,2,4],want=[1,1,0],got=val.map(v=>+(!!(v&k))),diff=got.filter((v,i)=>v!==want[i]).length,word=v=>v?'Có':'Không';
 return [range('k','Mã đã ghi',k,0,7),rr([['Ô',['Màu · 1','Lớn · 2','Bìa · 4'],sub],['Cần',want.map(word),gold],['Đọc lại',got.map(word),(v,i)=>got[i]===want[i]?mint:red,(v,i)=>got[i]!==want[i]],['Góp mã',got.map((v,i)=>v*val[i]),sky]]),st(['Hợp lệ','Có'],['Mã cần',3],['Ô lệch',diff]),'Mã '+k+' được tạo từ '+got.map((v,i)=>v*val[i]).join(' + ')+'. '+(diff?'Mã nằm trong dải nhưng có '+diff+' lựa chọn khác nhu cầu.':'Cả ba ô đều khớp ý định.')];
});

})();

;(()=>{
// So công ban đầu, công còn lại và cam kết cho từng kỳ.
function weekly(n){
 let x=109,m=3.24;
 return svg(211,small(25,27,'Lịch '+n+' tuần · số phút cộng từ đầu',ink,'start')+small(94,80,'Bằng tay',gold,'end')+small(94,134,'Dùng mẫu',mint,'end')+
  box(x,56,m*132,31,line,4,.22)+box(x,110,m*132,31,line,4,.22)+box(x,110,m*60,31,sky,4,.75)+times(n,i=>box(x+12*m*i,56,12*m-2,31,gold,3,.9)+box(x+60*m+2*m*i,110,2*m-1,31,mint,1,.94))+
  tx(x,46,12*n+' phút',gold,15,'start',650)+tx(x,102,(60+2*n)+' phút',mint,15,'start',650)+
  small(107,167,'Xanh lam · 60 phút chuẩn bị',sky,'start')+small(107,192,'Mỗi tuần · tay 12 phút, kiểm mẫu 2 phút',sub,'start'),n+' tuần. Làm tay '+(12*n)+' phút, dùng mẫu '+(60+2*n)+' phút kể cả chuẩn bị.');
}
covers[9]=()=>weekly(4);
M(9,1,'khoi-dau','Đặt một giờ lên cùng thước đo','Kéo thêm từng tuần. Tách phần chuẩn bị một lần khỏi những phần lặp lại. Khi nào hai thanh bằng nhau?',({s})=>{
 const n=s.k??4,z=10*n-60;
 return [range('k','Bảng tuần cần giao',n,1,11),weekly(n),st(['Làm tay',12*n+' phút'],['Mẫu',60+2*n+' phút'],['Dùng mẫu bớt',sign(z)+' phút']), z>0?'Đã bù giờ chuẩn bị. Chỉ so được như vậy nếu hai cách cùng cho kết quả đạt yêu cầu.':z===0?'Sáu khoản bớt mười phút vừa bù 60. Cần làm thêm một lần để thực sự tiết kiệm.':'Còn thiếu '+(-z)+' phút để bù phần đã dành chuẩn bị mẫu.'];
});
M(9,2,'them-luot','Cùng một cây S, thêm bao nhiêu lần ghé?','Ban đầu S có hai lượt thấy hoa, T và W mỗi cây một lượt thấy, U và V mỗi cây một lượt không thấy. Thử thêm các lượt S, vẫn thấy hoa.',({s})=>{
 const k=s.k??1;
 return [range('k','Lượt S ghi thêm',k,0,8),rings([3,5,'Theo cây'],[4+k,6+k,'Theo lượt']),st(['Từng thấy',pct(3/5)],['Lượt thấy',pct((4+k)/(6+k))],['Mã cây',5]),'S đã nằm trong ba cây có ghi nhận. Mỗi lần S xuất hiện thêm làm cả tử và mẫu theo lượt tăng một. Phần theo cây không thay đổi.'];
});
M(9,3,'phu-thuoc','Khi hai vườn cùng có cây S','Đông và Tây cấp mã riêng. Đông S có hoa, Tây S không thấy. Nhìn cách nhận diện thay đổi khi giữ thêm tên nơi cấp.',({a,pick})=>{
 const names=a?['Đông S','Tây S']:['S'];
 return [pick(['Theo chữ S','Cả vườn và mã']),flow(['Đông · có','Tây · không'],names,[[0,0],[1,a]]),st(['Đối tượng',names.length],['Có ghi nhận','1/'+names.length]),a?'Giữ cả nơi cấp tách được hai cây. Điều kiện là mã ổn định trong mỗi vườn và hai cây khác nhau.':'Quên tên vườn khiến hai đường gặp ở một nút. Vì có một lần thấy hoa, nút gộp ấy được xếp vào nhóm có ghi nhận.'];
});
M(9,4,'thiet-lap','Cùng một phân số có hai cách ghi','Cả hai bản đều tính đúng 3 trên 5 và dùng chung nhân K. Thử giữ riêng một trong hai yếu tố ở thư viện vẽ và cấu hình hiển thị.',({a,pick})=>{
 const v=a===1?'Bản 2':'Bản 5',q=a===2?'0 tới 1':'Phần trăm',t=a===2?'0,60':'60%';
 return [pick(['Đổi cả hai','Giữ thư viện','Giữ cách hiện']),rr([['Bản',['A','B'],sub],['Thư viện',['Bản 2',v],gold],['Cách hiện',['0 tới 1',q],mint],['Nhãn',['0,60',t],sky]]),st(['Giá trị A','3/5'],['Giá trị B','3/5'],['Cùng nhãn',a===2?'Có':'Không']),['Phiên bản thư viện và lựa chọn định dạng cùng khác. Không thể đổ riêng cho phiên bản.','Đây là phép thử giả định khi thư viện hỗ trợ cả hai cách ghi. Với cùng phiên bản, đổi cách hiện đã đủ tạo nhãn khác.','Hai phiên bản giả định cùng nhận cách hiện từ 0 tới 1. Nhãn trùng ở phép thử này chưa bảo đảm mọi chức năng giống nhau.'][a]];
});
M(9,5,'tu-hom-nay','Từ hôm nay và từ ngày đầu','Đã dùng mẫu bốn tuần, tốn 68 phút. Cần sửa 17 phút một lần nếu dùng tiếp. Thay số tuần còn lại, rồi đổi vị trí đứng để so.',({s,a,pick})=>{
 const k=s.k??2,m=12*k,v=17+2*k,base=a?68:0;
 const rows=[['Làm tay tiếp',m+base],['Sửa mẫu',v+base]];if(a)rows.push(['Tay từ đầu',12*(4+k)]);
 return [pick(['Chỉ phần còn lại','Tổng kết cả kỳ'])+range('k','Tuần còn lại',k,1,8),cmp(rows,170,' phút'),st(['Làm tay thêm',m+' phút'],['Sửa và dùng',v+' phút'],['Sửa giúp bớt',sign(m-v)+' phút']),a?'Hai hàng đầu đều đã chi 68 phút. Hàng cuối chỉ là mốc để nhìn lại nếu ban đầu chưa làm mẫu.':'Đã qua bốn tuần. '+(v<m?'Sửa rồi dùng ít phút hơn cho phần việc còn lại.':'Dùng tay ít phút hơn vì chỉ còn một lần.'),'Phần 68 phút xuất hiện ở cả hai lựa chọn nên không làm đổi thứ tự. So với làm tay ngay từ đầu lại là một câu hỏi khác.'];
});
M(9,6,'so-lo','Tám bảng xếp mấy lô?','Máy phòng cần 4 phút mỗi bảng. Máy xa chờ 15 phút một lần mỗi lô rồi 1 phút một bảng. Giữ tám bảng, chia thành những lô đều nhau và cộng thời gian các lần đợi.',({a,pick})=>{
 const n=[1,2,8][a],k=8/n,m=15*n+8;
 return [pick(['Một lô','Hai lô','Tám lô']),svg(191,small(30,29,'Máy xa · '+n+' lô, mỗi lô '+k+' bảng',ink,'start')+times(n,i=>{
  const x=30+i*(15+k)*3.9;
  return box(x,44,57,31,sub,3,.46)+box(x+58.5,44,3.9*k,31,mint,2,.91);
 })+small(30,111,'Máy phòng · tám lần bốn phút',ink,'start')+times(8,i=>box(30+i*15.6,123,14.6,31,gold,2,.9))+small(280,179,'Xám · đợi thiết lập        Màu · tính từng bảng'), 'Máy xa '+m+' phút, máy phòng 32 phút.'),st(['Phòng','32 phút'],['Máy xa',m+' phút'],['Riêng phần chờ',15*n+' phút']), 'Mọi phương án của máy xa đều tính tám phút. '+(m<32?'Nhờ chỉ trả một lần thiết lập, máy xa sớm hơn chín phút cho cả lô.':'Có thêm lần thiết lập làm thứ tự đổi. Chỉ một phút cho từng bảng không bù được phần chờ.')];
});
M(9,7,'cay-x','Một ô trống trên cây X','Năm cây đã có kết quả gồm ba có và hai không. X cũng được xem nhưng chưa rõ. Thử hai cách xác minh rồi nhìn lại từng mẫu số.',({a,pick})=>{
 const q=['?','Không','Có'][a],v=3+(a===2),m=a?6:5;
 return [pick(['Chưa rõ','X không thấy','X có thấy']),svg(183,row(30,'Cây',['S','T','W','U','V','X'],sub)+row(75,'Ghi',['Có','Có','Có','Không','Không',q],v=>v==='?'?gold:v==='Có'?mint:sub)+row(120,'Đủ dữ liệu',[1,1,1,1,1,a?1:0],sky)+small(280,164,'Hàng cuối · cây có thông tin được tính vào mẫu số'),q+' cho X, có '+v+' cây đã ghi nhận trên 6 và '+m+' cây đủ thông tin.'),st(['Trên tất cả',v+'/6'],['Trên nhóm đủ',v+'/'+m],['Chưa rõ',6-m]),['X nằm trong sáu cây đã xem. Thiếu thông tin vẫn khác với biết chắc người xem chưa thấy hoa.','Giờ có thêm một cây đủ thông tin mà số cây thấy hoa vẫn là ba. Hai tỷ lệ về cùng 50%.','X đi vào cả nhóm đủ thông tin lẫn nhóm có ghi nhận. Hai tỷ lệ cùng là bốn phần sáu.'][a]];
});
M(9,8,'khong-du','Năm lời bị bác, ba lời được xác nhận','Trong hai mươi lời tự đặt còn mười hai lời chưa phân loại. Thử giả định một số bị bác thêm và số còn lại đều được xác nhận.',({s})=>{
 const k=s.k??4,d=arr(20,i=>i<5?['B',red]:i<8?['Đ',mint]:i<8+k?['B*',red,true]:['Đ*',mint,true]);
 return [range('k','Bị bác thêm trong 12 lời',k,0,12),tiles(d,10,'Ban đầu 5 bị bác, 3 được xác nhận. Nếu thêm '+k+' bị bác thì tỷ lệ là '+pct((5+k)/20)),st(['Đã xét ban đầu','5/8'],['Giả sử cuối kỳ',(k+5)+'/20'],['Tỷ lệ bị bác',pct((5+k)/20)]),'B là bị bác, Đ là được xác nhận. Dấu sao và gạch chân là phần giả định. '+(k===12?'Ba lời đã xác nhận giữ nguyên nên cao nhất là 85%.':k===0?'Không thêm lời nào bị bác, thấp nhất là 25%.':'Tỷ lệ đầu tiên tính trên tám lời và giữ nguyên suốt phép thử. Chưa có căn cứ chọn một mức cuối.')];
});
M(9,9,'quy-uoc','Bản mô tả cần được dùng lại bao lần?','Cần 24 phút soạn. Giả sử tiết kiệm thời gian hỏi lại ở mỗi bàn giao, lần đầu và các lần sau như nhau. Thay mức tiết kiệm thực tế.',({s,a,pick})=>{
 const k=s.k??3,v=[8,4,6][a],t=k*v;
 return [pick(['Bớt 8 phút','Bớt 4 phút','Bớt 6 phút'])+range('k','Lần giao cho người mới',k,1,9),svg(166,times(k,i=>chit(19+i*58,32,53,39,'+'+v,mint))+small(21,103,'Tổng bớt trao đổi · '+t+' phút',mint,'start')+small(21,135,'Soạn một lần · 24 phút',gold,'start')+chit(392,94,146,47,sign(t-24)+' phút',t<24?red:mint),k+' lần bớt '+v+' phút, trừ 24 còn '+sign(t-24)),st(['Hòa ở',24/v+' lần'],['Thực sự bớt','Từ lần '+(24/v+1)]), 'Tổng bớt ròng sau khi trừ công soạn là '+sign(t-24)+' phút. '+(t<=24?'Thử kéo qua mốc hòa để thấy phần công còn bớt được.':'Nếu bản mô tả phải viết lại, ngưỡng này cần tính lại.')];
});
M(9,10,'ky-tu','Một khoảng trắng và hai điểm khác','Đặt hai thông điệp in ở trang 122 và 123 cạnh nhau. Dấu chấm giữa ô thay cho khoảng trắng, gạch dưới chỉ nơi khác nhau. Thử hai quy tắc riêng và kết hợp.',({a,b,pick,other})=>{
 let x='Hello World',y='Hello world!';
 if(a){x=x.toLowerCase();y=y.toLowerCase()}
 if(b)y=y.slice(0,-1);
 const show=t=>arr(12,i=>t[i]===' '?'·':t[i]||''),diff=(v,i)=>x[i]!==y[i];
 return [pick(['Phân biệt kiểu chữ','Bỏ phân biệt hoa thường'])+other(['Giữ dấu cuối','Bỏ dấu chấm than cuối'],'Quy tắc về dấu cuối'),rr([['Vị trí',seq(12),sub],['Tr. 122',show(x),gold,diff],['Tr. 123',show(y),mint,diff]],'So “'+x+'” với “'+y+'”. '+(x===y?'Trùng':'Khác')),st(['Độ dài trên',x.length],['Độ dài dưới',y.length],['Chỗ khác',2-a-b]), x===y?'Hai phép đổi mới cho cùng cách ghi. Chỉ dùng khi người nhận thực sự chấp nhận cả hai thay đổi.':a?'Còn dấu chấm than ở vị trí 12.':b?'Còn khác chữ hoa và thường ở vị trí 7.':'Khác chữ W ở vị trí 7 và dấu cuối ở vị trí 12. Thành công khi thực hiện mỗi yêu cầu không tự bảo đảm hai đầu vào giống nhau.'];
},raw(9,'122–123'));
M(9,11,'bang-chung','Từ độ dài tới kết quả học','Hai nhóm thử hai bản mô tả A và B do BioAtlas tự đặt. Mở thêm số phút và số câu đúng trong một bài khác, rồi xét câu hỏi nào còn bỏ ngỏ.',({a,pick})=>{
 const v=a?[14,12]:['?','?'],u=a===2?['3/5','3/5']:['?','?'];
 return [pick(['Chỉ biết độ dài','Thêm thời gian','Thêm bài mới']),rr([['Bản',['A','B'],sub],['Số dòng',[6,18],gold],['Phút',v,mint],['Bài mới',u,sky]]),st(['Dài hơn','B'],['Ít phút hơn',a?'B':'Chưa rõ'],['Điểm',a===2?'Cùng 3/5':'Chưa rõ']),['Dài hơn ba lần chỉ mô tả số dòng. Chưa đo thời gian để khẳng định tốn công.','Ở lần thử giả định, B có nhiều dòng hơn nhưng nhóm đó dùng ít hơn hai phút. Còn thiếu kết quả học.','Số đúng trùng nhau trên năm câu. Chưa biết có phải cùng câu đúng, chưa có dữ kiện về các nhóm khác hoặc lần nhớ lại sau đó.'][a]];
});
M(9,12,'muc-tran','Ít phút trung bình, có luôn kịp hạn?','Mười kỳ, mỗi kỳ bảy tuần và một mẫu mới. Tính số kỳ phải sửa thêm 17 phút. Hạn 85 phút áp riêng cho từng kỳ.',({s})=>{
 const k=s.k??4,total=740+17*k;
 return [range('k','Kỳ cần sửa trong mười kỳ',k,0,10),svg(212,small(26,24,'Mỗi cột một kỳ · giới hạn 85 phút',ink,'start')+L(25,164,537,164,sub,1.4)+times(10,i=>{
   const v=i<k?91:74,x=25+51*i,c=i<k?red:mint;
   return bar(x+6,164,39,112,v/100,c,.84)+small(x+25,53,v,c)+small(x+25,190,i+1);
 })+L(24,164-1.12*85,537,164-1.12*85,ink,1.7,'4 4'), k+' kỳ 91 phút, '+(10-k)+' kỳ 74 phút, bình quân '+nf(total/10)+' phút.'),st(['Mẫu bình quân',nf(total/10)+' phút'],['Tay bình quân','84 phút'],['Trễ nếu dùng mẫu',k+'/10']), 'Từng kỳ làm tay hết 84 phút. '+(k===0?'Khi không phải sửa, mẫu vừa ít phút vừa kịp hạn.':total<840?'Dùng mẫu vẫn bớt tổng phút, nhưng có '+k+' kỳ vượt hạn sáu phút.':'Mẫu vừa tốn nhiều phút hơn theo trung bình vừa có lần trễ hạn.'),'Với mười kỳ, tối đa năm kỳ phải sửa để trung bình còn thấp hơn 84 phút. Chỉ cần một kỳ phải sửa là đã không còn bảo đảm đúng hạn 85 cho mọi kỳ.'];
});

})();

;(()=>{
// Từng miền có một đồng hồ riêng. Sửa văn bản, gửi yêu cầu và lưu là các việc khác nhau.
function page10(v=9,mem=6,stored=12) {
 const real=mem==null?null:mem+6;
 const cell=(x,i,value)=>chit(x,59,51,38,value,i===2?gold:ink);
 const txt=mem===null?'Chưa có x':'2 + 4 + '+mem;
 return svg(171,
   box(12,12,203,145,sky,10,.08)+tx(25,39,'Ô A trong tệp',sky,17,'start',650)+
   [2,4,v].map((t,i)=>cell(26+i*60,i,t)).join('')+tx(113,132,'Tổng cần có  '+(6+v),ink,16)+
   box(233,12,164,145,mint,10,.08)+tx(315,39,'Phiên hiện tại',mint,17,'middle',650)+
   tx(315,84,txt,ink,19)+tx(315,132,real==null?'Chưa tính được':'B sẽ cho  '+real,mint,16)+
   box(415,12,133,145,gold,10,.12)+tx(481,39,'B đã lưu',gold,17,'middle',650)+
   tx(481,96,stored,gold,36,'middle',700)+small(481,132,'ảnh'),
   'Ô A ghi 2, 4, '+v+'. Phiên '+(real==null?'chưa có x':'còn 2, 4, '+mem)+'. B đã lưu '+stored+' ảnh.')
}
covers[10]=()=>page10();
M(10,1,'trang-luu','Thử tẩy một chữ trong ô A','Chỉ sửa số ảnh của ngăn cuối trên trang. Điều gì còn đứng yên?',({s})=>{
 const v=s.v??6,d=v-6;
 return [range('v','Số cuối đang viết',v,0,12,1,' ảnh'),page10(v),st(['Tổng theo chữ',6+v],['Tổng đã lưu',12],['Chênh mới − cũ',sign(d),d?red:mint]),d?'Tổng cần đổi '+sign(d)+' ảnh. Cả biến x lẫn số đã lưu vẫn giữ dữ kiện của lượt đầu vì chưa gửi A đi.':'Bản chữ và số lưu khớp ở lượt này. Thử kéo sang 9, rồi xem ngăn nào còn giữ 6.']
})
M(10,2,'du-lieu','Sổ còn hai ô, biến có còn một?','So riêng phần đã lưu và trạng thái x. Chuyển sang phiên mới mà không xóa bản sổ.',({a,pick})=>{
 const mem=[6,null,9][a];
 return [pick(['Phiên cũ','Phiên sạch','Tạo lại x']),page10(9,mem),st(['Ô mã trong sổ',2],['Biến x trong phiên',+(mem!==null)],['Kết quả lưu',1]),['x vẫn giữ số cuối 6. Phiên có biến chưa đủ để nói biến đã khớp bản chữ.','Chỉ biến riêng của bài biến mất. Số 12 nằm trên trang không tự tạo lại x.','Đã cho phiên mới nhận A. Bây giờ B có thể tính 15, dù vùng lưu cũ vẫn hiện 12.'][a]]
})
M(10,3,'noi-nhan','Một trang có thể gửi đi hai nơi','Trang trái luôn dùng P đã biết x. Đổi nơi nhận của trang phải và lần theo đường nối.',({a,pick})=>{
 const k=a?0:1;
 return [pick(['Phải sang Q','Phải cùng P']),flow(['Trái','Phải'],['P có x','Q sạch'],[[0,0],[1,k]]),st(['Phiên được hỏi',a?1:2],['Phải thấy x',a?'Có':'Chưa']),a?'Hai mũi nối cùng về P. Nếu x ở P thay đổi, cả hai trang có thể nhận giá trị mới khi hỏi lại.':'Cùng bản sổ nhưng trang phải hỏi Q. Phải cung cấp x cho Q trước khi cộng.','Hai nơi cùng trả một tổng chưa chứng minh chúng dùng chung phiên. Hai phiên độc lập có thể nhận cùng dữ kiện.']
})
M(10,4,'dinh-dang','Từ thứ được trao đến khả năng thực hiện','Chọn loại tệp. Mắt xích giữa có nhiệm vụ gì trước khi có kết quả?',({a,pick})=>{
 const [l,m,r]=[['Bản thực thi','Đích tương thích','Gọi được bản'],['Mã nguồn','Biên dịch','Có bản đích'],['Tệp Python','Phiên hiểu mã','Đánh giá mã']][a];
 const body=chit(10,51,135,53,l,gold)+edge([145,78],[190,78],sub,2,4)+chit(190,51,177,53,m,mint)+edge([367,78],[412,78],sub,2,4)+chit(412,51,138,53,r,sky)+small(77,32,'Nhận được')+small(278,32,'Điều cần xét')+small(481,32,'Mốc tiếp theo');
 return [pick(['Bản đã dịch','Nguồn cần dịch','Chữ Python']),svg(127,body,[l,m,r].join(' → ')),st(['Đang có',l],['Phải kiểm',m]),['Còn tùy hệ đích và thư viện. Nhìn thấy tệp chưa thay được phép thử chức năng.','Sản phẩm cần kiểm ở đây là bản đã tạo cho đích. Có được bản ấy rồi vẫn cần thử.','Trình soạn có thể hiện chữ mà không đánh giá biểu thức. Một phiên đúng ngôn ngữ mới giúp kiểm được kết quả.'][a]]
},'Ba dạng phân phối · Handbook tr. 126')
M(10,5,'danh-sach','Đánh dấu có bằng chứng','Kéo theo số chặng đã xác nhận. Khi nào mới biết chương trình làm đúng bài nhỏ?',({s})=>{
 const k=s.k??2,ls=['Máy đích','Nơi gõ','Bộ cần dùng','Thử số'];
 let body=times(4,i=>{
  let x=73+i*138,c=i<k?mint:sub;
  return (i?L(x-111,51,x-27,51,i<k?mint:line,3):'')+dot(x,51,23,c)+dot(x,51,21,deep)+tx(x,57,i+1,c,18)+tx(x,102,ls[i],c,16)+small(x,130,i<k?'Đã kiểm':'Còn thiếu',c);
 });
 return [range('k','Số chặng đã xác nhận',k,0,4),svg(150,body,k+' chặng đầu có chứng cứ trong bốn chặng.'),st(['Mốc đã kiểm',k+'/4'],['Bài số',k===4?'Có kết quả':'Chưa biết']),k===4?'Đã thử trên một đầu vào cụ thể. Những dữ liệu khác vẫn cần được xét riêng.':'Mốc tiếp cần bằng chứng là “'+ls[k]+'”. Một dấu xác nhận phía trước không xác nhận thay phần sau.']
})
M(10,6,'doi','Cùng mười hai phút, khác thời gian chờ','Một phiên đã dùng 12 phút. Thay riêng số phút chờ người trả lời.',({s})=>{
 const w=s.w??5;let body=times(12,i=>chit(16+44*i,32,41,46,i+1,i<12-w?mint:gold,.21,15))+small(150,109,'Máy làm việc  '+(12-w)+' phút',mint)+small(410,109,'Chờ  '+w+' phút',gold);
 return [range('w','Thời gian chờ',w,0,12,1,' phút'),svg(136,body,'12 phút gồm '+(12-w)+' phút làm việc và '+w+' phút chờ.'),st(['Đã qua','12 phút'],['Làm việc',12-w+' phút'],['Chờ',w+' phút']),w?'Trong mô hình này, phút chờ không cho biết tốc độ tính. Tổng thời gian trôi qua giữ nguyên dù phần làm việc thay đổi.':'Cả 12 phút đều dành cho việc xử lý ở lựa chọn này. Không suy rằng mọi phiên khác đều thế.']
})
M(10,7,'he-dich','Ba nơi không nhất thiết cùng máy','Giữ màn hình ở máy bàn. Tìm lượt nào phiên không thể đọc trực tiếp tệp ở máy bàn khi hai kho tách biệt.',({a,pick})=>{
 const k=[0,1,1][a],h=+(a===2),ok=k===h;
 return [pick(['Tất cả tại bàn','Chỉ tính từ xa','Tệp cùng nơi tính']),flow(['Màn hình','Nơi tính','Tệp nháp'],['Máy bàn','Máy lớp'],[[0,0],[1,k],[2,h]]),st(['Phiên',k?'Máy lớp':'Máy bàn'],['Cùng nơi với tệp',ok?'Có':'Không']),ok?'Nơi tính và tệp cùng máy trong giả định này. Cần kiểm thêm đúng thư mục và đúng tệp.':'Biết tên tệp ở máy bàn chưa cung cấp dữ liệu cho máy lớp. Trong bài gốc, tạo dãy ở A tránh phụ thuộc tệp ngoài.']
})
M(10,8,'gui','Tổng nào vừa được tính?','Giữ chữ cuối của A bằng 9. Đổi thứ tự thực hiện và theo dõi dãy mà B thực sự nhận.',({a,pick})=>{
 let x=[6,9,null][a],b=x==null?'Thiếu x':x+6;
 return [pick(['Chỉ gửi B','Gửi A rồi B','B ở phiên sạch']),rr([['Chữ A',[2,4,9],sky],['x khi hỏi',x==null?[null,null,null]:[2,4,x],x===9?mint:gold],['B mới',['Tổng','→',b],x===9?mint:red]]),st(['Cần nhận',15],['B trả',b]),['12 là phản hồi mới nhưng vẫn lấy số cũ trong phiên.','Gửi lại A làm dãy trong bộ nhớ khớp với chữ. B cộng đúng 15.','Dấu hỏi biểu diễn chưa có dãy. B không thể tính khi thiếu tên x.'][a]]
})
M(10,9,'bu','Hai ngăn lệch ngược chiều','Chuyển một số ảnh giữa hai ngăn cuối của bản bàn giao. Tổng có đủ phát hiện nhầm chỗ không?',({s})=>{
 const d=s.d??1,v=[2,4+d,9-d];
 return [range('d','Số ảnh chuyển từ C sang B',d,0,9),pan([['Gốc',[2,4,9],14,gold,{lab:['A','B','C']}],['Nhận',v,14,mint,{lab:['A','B','C']}]]),st(['Tổng nhận',sum(v)],['Ngăn lệch',d?2:0],['Tăng ở B',sign(d)]),d?'B tăng '+d+' trong khi C giảm đúng '+d+'. Hãy đối chiếu từng ngăn dù cả hai tổng bằng 15.':'Mọi ngăn đang khớp. Kéo một bước để xem vì sao kiểm tổng còn thiếu.','Tổng của các chênh lệch có dấu bằng 0. Tổng độ lớn các chênh lệch là '+(2*d)+' ảnh, vì mỗi ảnh chuyển gây lệch ở hai ngăn.']
})

})();

;(()=>{
// Mỗi nhánh bên dưới là bản ghi giả, không gửi lệnh cho máy thật.
function folders11(a=2){
 let body=tx(280,25,'Cùng máy · thư mục /so',ink,17,'middle',650)+L(280,35,280,52,sub)+L(139,52,421,52,sub);
 ['ba','tu'].forEach((d,i)=>{
  const lit=a===2||i===a,x=15+282*i,c=lit?[gold,mint][i]:sub;
  body+=L(x+124,52,x+124,69,c,2)+box(x,65,91,20,c,5,lit?.33:.14)+box(x,77,248,84,c,7,lit?.16:.06)+
  tx(x+16,101,'/'+d+'/',c,17,'start',700)+tx(x+230,101,'ngay.txt',ink,16,'end')+
  times(3,j=>chit(x+14+j*77,113,66,35,j===2?11-i:10,c,lit?.18:.09))+
  tx(x+124,188,(31-i)+' dòng',c,17,'middle',650);
 });
 return svg(203,body,'Hai ngăn ba và tu đều có ngay.txt. Ba đoạn tương ứng 10, 10, 11 và 10, 10, 10. Đang đọc '+['ba','tu','cả hai'][a]+'.')
}
covers[11]=()=>folders11();
M(11,1,'nguoi-nhan','Ba chữ đi tới đâu?','Giữ nguyên chữ pwd rồi đổi chương trình nhận. Lúc nào có một địa chỉ thư mục?',({a,pick})=>{
 const dest=['Vùng soạn','Bash','Chưa gửi'][a],v=['pwd','/so/ba','Đang gõ'][a];
 const text=['Chữ trong bài','Địa chỉ trả về','Chưa có phản hồi'][a];
 const body=chit(12,44,111,52,'pwd',gold)+edge([125,70],[184,70],sub,2,5)+chit(185,44,157,52,dest,sky)+
  (a===2?L(353,70,382,70,sub,2,'3 5'):edge([343,70],[393,70],sub,2,5))+chit(393,44,155,52,v,a===1?mint:sub)+
  small(68,29,'Ba chữ')+small(263,29,'Nơi nhận')+small(471,29,'Thấy gì?');
 return [pick(['Tệp văn bản','Phiên lệnh','Còn soạn']),svg(120,body,'pwd · '+dest+' · '+v),st(['Vai trò',text],['Biết vị trí',a===1?'Có':'Chưa']),['Trong vùng soạn, ba chữ là nội dung văn bản. Chưa có địa chỉ nào được hỏi.','Ở phiên Bash minh họa, pwd yêu cầu in thư mục làm việc. Chữ /so/ba là kết quả.','Mới có thao tác gõ chưa đủ để nói chương trình đã nhận lệnh.'][a]]
})
M(11,2,'hai-may','Đường dẫn giống nhau, kho có chung?','Đổi giả định về nơi lưu. Giữ nguyên hai dòng địa chỉ trên màn hình.',({a,pick})=>{
 return [pick(['Hai đĩa riêng','Kho dùng chung']),flow(['Máy bàn','Máy lớp'],a?['Kho chung']:['Đĩa A','Đĩa B'],[[0,0],[1,a?0:1]]),st(['Hai đường dẫn','/so/ba'],['Kho trong mô hình',a?1:2]),a?'Cùng /so/ba và có thêm căn cứ rằng cả hai đường tới cùng một ngăn.':'Cả hai đều có /so/ba nhưng đó là hai ngăn độc lập. Đường dẫn một mình chưa phân biệt được hai sơ đồ.']
})
M(11,3,'tach','Cửa sổ ghi lại một cuộc trao đổi','Tô lần lượt phần có sẵn, phần người học nhập và câu trả lời.',({a,pick})=>{
 let data=['$','pwd','/so/ba'],colors=[gold,mint,sky];
 let body=box(18,15,524,118,deep,8)+box(18,15,524,24,line,6)+[0,1,2].map(i=>dot(37+16*i,27,4,colors[i])).join('')+
  times(3,i=>{let x=[38,85,38][i],y=i===2?89:46,w=[38,75,124][i],c=colors[i];return box(x,y,w,37,c,4,i===a?.22:.03)+tx(x+12,y+25,data[i],i===a?c:sub,20,'start',650)})+
  tx(516,a===2?113:71,['Phần có sẵn','Người dùng nhập','Bash trả về'][a],colors[a],17,'end',650);
 return [pick(['Dấu nhắc','Yêu cầu','Kết quả']),svg(148,body,'Dấu nhắc $, yêu cầu pwd, kết quả /so/ba. Đang xét '+data[a]),st(['Phần được xét',data[a]],['Nguồn',a===1?'Người học':'Phiên']),['Ký hiệu này đã hiện trước khi nhập. Không tự đưa nó vào yêu cầu.','Đây là phần cần chép khi ghi lại lệnh được gửi đi.','Bash trả về tên thư mục. Đừng chép nó thành lệnh trên dòng kế.'][a]]
})
M(11,4,'be-rong','Khi nào một dòng chiếm hai hàng?','Thử hai cỡ lưới. Thanh vàng thuộc dấu nhắc, xanh là chuỗi 60 ký tự mỗi ký tự một ô.',({s,a,pick})=>{
 const width=a?48:79,k=s.k??0,n=60,total=k+n,h=Math.ceil(total/width),cell=510/width;
 const head=tx(25,25,'Bề rộng '+width+' cột',ink,16,'start')+tx(535,25,'Dùng '+total+' ô',sub,16,'end');
 const blocks=times(2,j=>times(width,i=>{let u=j*width+i;return box(25+i*cell,40+j*39,cell-1,29,u<k?gold:u<total?mint:line,1,u<total?.92:.32)}));
 return [pick(['79 cột','48 cột'])+range('k','Phần nhắc chiếm',k,0,30,1,' ô'),svg(155,head+blocks+small(280,141,'Một dòng dữ liệu · '+h+' hàng nhìn thấy'),'Phần nhắc '+k+' ô rồi 60 ô dữ liệu trên lưới '+width+' cột.'),st(['Trống hàng đầu',Math.max(0,width-total)],['Ô tràn',Math.max(0,total-width)],['Hàng dùng',h]),h===1?'Cả phần nhắc lẫn dữ liệu vừa trên một hàng theo mô hình đếm ô.':'Có '+(total-width)+' ký tự ở hàng sau. Việc dàn xuống hàng không thêm lệnh.','Số cột lấy từ hai góc tiêu đề trong sách. Phần nhắc và chuỗi 60 ô là dữ kiện BioAtlas. Mô hình đếm hàng có chữ, không đếm vị trí con trỏ sau cùng.']
},'Hai lưới hiển thị · Handbook tr. 130–131 và ví dụ BioAtlas')
M(11,5,'ghim','Một lối mở, hai chỗ làm việc','Giữ phiên phải tại /so/tu. Chuyển riêng vị trí của phiên trái.',({a,pick})=>{
 let dirs=['/so/ba','/so/tu','/so'];
 const body=chit(183,12,194,38,'Biểu tượng đã ghim',sky)+edge([246,51],[145,95],sub,2,5)+edge([314,51],[415,95],sub,2,5)+
  [dirs[a],'/so/tu'].map((k,i)=>chit(30+i*270,96,230,47,k,i?mint:gold)+small(145+i*270,170,i?'Phiên phải':'Phiên trái')).join('');
 return [pick(['Ngăn ba','Ngăn tư','Ngăn cha']),svg(190,body,'Phiên trái ở '+dirs[a]+', phiên phải ở /so/tu.'),st(['Trái',dirs[a]],['Phải','/so/tu'],['Cùng vị trí',a===1?'Có':'Không']),a===1?'Hai phiên có thể cùng vị trí nhưng vẫn là hai phiên riêng.':'Cùng lối mở ứng dụng không làm cho hai phiên tự đứng cùng chỗ.']
})
M(11,6,'ba-nhan','Ba phần của dấu nhắc','Chỉ đổi một phần trong mỗi lượt so với dòng gốc. Nhận ra phần khác ở đâu?',({a,pick})=>{
 const roots=['Máy A','/so/ba','Bộ màu'],alt=['Máy B','/so/tu','Bộ ảnh'],v=roots.map((k,i)=>i===a?alt[i]:k);
 return [pick(['Đổi máy','Đổi thư mục','Đổi bộ']),rr([['Đọc gì',['Máy','Thư mục','Môi trường'],sub],['Lúc đầu',roots,sky],['Lượt sau',v,(_,i)=>i===a?gold:mint,(_,i)=>i===a]]),st(['Phần đổi',roots[a]+' → '+alt[a]],['Phần giữ',2]),['Cùng đường dẫn có thể trỏ sang kho khác khi đổi máy.','Tên tệp tương đối được giải lại từ thư mục mới.','Cùng máy và cùng đường dẫn nhưng thành phần dùng để đọc có thể khác.'][a]]
})
M(11,7,'ngan','Một tên tệp tại hai ngăn','Tên ngay.txt không đổi. Chọn chỗ đứng rồi chỉ hai đoạn khiến ta dễ lầm.',({a,pick})=>{
 let v=31-a;
 return [pick(['Từ /so/ba','Từ /so/tu']),folders11(a),st(['Tệp','/so/'+(a?'tu':'ba')+'/ngay.txt'],['Số dòng',v]),'Hai đoạn đầu đều 10 dòng. Ngăn đang chọn có '+(v-20)+' dòng sau ngày 20. Địa chỉ được hiểu từ thư mục của chính phiên.']
})
M(11,8,'so-ngay','Ba mươi mốt dòng, mấy ngày khác nhau?','Giữ nguyên số dòng. Thử thay nhãn ngày cuối bằng một ngày đã ghi.',({s})=>{
 let d=s.d??31,ls=seq(30).concat(d),uniqN=uniq(ls).length;
 return [range('d','Ngày ghi ở dòng cuối',d,21,31),tiles(ls.map((v,j)=>[v,j===30?gold:v===d?red:mint,j===30]),8,ls.join(', ')),st(['Dòng',31],['Ngày khác nhau',uniqN],['Ngày thiếu',d===31?'Không':'31']),d===31?'Dòng cuối là ngày 31. Mỗi ngày có đúng một dấu.':'Ngày '+d+' có hai dòng. Đường gạch dưới chỉ lần ghi cuối, còn ngày 31 đã mất dù tổng dòng vẫn là 31.']
})
M(11,9,'doi-chieu','Kiểm cả hai tệp trong từng cửa sổ','Giả sử riêng Q bỏ dòng đầu. So theo cột rồi theo hàng, chiều nào phát hiện khác biệt?',({a,pick})=>{
 let vals=[31-a,30-a];
 return [pick(['Cùng quy tắc','Q bỏ dòng đầu']),rr([['Cùng tệp',['Tháng ba','Tháng tư'],sub],['P',[31,30],gold],['Q',vals,a?red:mint],['P − Q',[a,a],sky]]),st(['Lệch dọc',a+' dòng'],['Ba − tư',vals[0]-vals[1]+' dòng']),a?'So dọc mới lộ Q ít hơn một ở từng tệp. Chênh ngang vẫn một, không phát hiện quy tắc đọc lệch.':'Cố định từng tệp thì không thấy chênh giữa hai phiên. Cố định phiên thì hai tệp lệch một dòng.']
})

})();

;(()=>{
// Mọi đơn vị khối lượng trong chương là gam. Không dùng số đã làm tròn để quyết định.
const mass12=(nom,seen)=>{
 const steps=nom/25;
 let body=box(44,56,172,11,sub,4,.8)+box(77,68,106,19,line)+box(41,83,178,65,sky,9,.17)+box(68,94,124,42,deep,5)+tx(130,122,nf(seen)+' g',mint,23,'middle',700)
  +times(steps,i=>box(130-(steps*34-3)/2+34*i,26,31,29,gold,3,.8)+box(130-(steps*34-3)/2+34*i+9,19,13,8,gold,3,.8))
  +tx(261,42,'Khối lượng chuẩn',sub,16,'start')+tx(537,42,nf(nom)+' g',gold,17,'end',650)
  +box(261,53,276,12,line)+box(261,53,276*nom/110,12,gold)+tx(261,98,'Số chỉ',sub,16,'start')+tx(537,98,nf(seen)+' g',mint,17,'end',650)
  +box(261,109,276,12,line)+box(261,109,276*seen/110,12,mint)+small(399,148,'Mỗi quả chuẩn nặng 25 g');
 return svg(164,body,'Chuẩn '+nf(nom)+' g, cân chỉ '+nf(seen)+' g. Mỗi quả chuẩn 25 g.')
};
covers[12]=()=>mass12(100,95);
M(12,1,'thong-bao','Màn hình đã sáng','Cùng một chiếc cân báo hoàn tất. Đặt thêm từng quả 25 g rồi đọc hai số trên cùng thang.',({s})=>{
 let m=(s.k??0)*25,v=m*.95;
 return [range('k','Số quả chuẩn',m/25,0,4),mass12(m,v),st(['Chuẩn',m+' g'],['Số chỉ',nf(v)+' g'],['Lệch',sign(v-m)+' g',v===m?mint:red]),m?'Màn hình vẫn sáng nhưng cân chỉ thấp hơn chuẩn '+nf(m-v)+' g. Dòng hoàn tất chưa kiểm được điều này.':'Cân rỗng cho đúng 0. Đây là một điểm khớp, còn các mức có tải thì sao?']
})
M(12,2,'hai-kieu','Hỏng một chức năng, việc nào còn dùng?','Bộ hiển thị đã qua thử, máy in chưa có phản hồi. Đổi mục tiêu bàn giao.',({a,pick})=>{
 let body=chit(17,56,134,43,'Số ở cân',sky)+edge([151,77],[233,40],mint,2,5)+edge([151,77],[233,121],a?red:sub,2,5)+
   chit(233,18,150,43,'Màn hình',mint)+chit(233,99,150,43,'Bộ in',a?red:sub)+chit(401,18,144,43,'Đã kiểm',mint)+chit(401,99,144,43,a?'Thiếu phiếu':'Ngoài yêu cầu',a?red:sub);
 return [pick(['Ghi tay','Cần cả bản in']),svg(160,body,'Màn hình đã kiểm. Phiếu in '+(a?'cần có nhưng còn thiếu.':'không cần cho việc ghi tay.')),st(['Phần cần kiểm',a?2:1],['Đã đủ',a?'Chưa':'Có']),a?'Một phần còn thiếu chặn việc cần cả hai đầu ra. Không điền số màn hình vào chỗ chưa có phiếu.':'Có thể tiếp tục ghi chép bằng tay trong bài giả định này. Chức năng in vẫn chưa được xác nhận.']
})
M(12,3,'thiet-lap','Cùng chữ Cân, hai danh bạ','Bản danh bạ thay đổi giữa lúc P và Q mở. Chuyển thời điểm P nhận lại thiết lập.',({a,pick})=>{
 let blocks=[['P mở',1,1],['Đổi bản',1,2],['Q mở',a?2:1,2]];
 return [pick(['P giữ cũ','P đọc lại trước Q']),rr([['Mốc',blocks.map(t=>t[0]),sub],['Danh bạ',blocks.map(t=>t[2]),gold],['P dùng',blocks.map(t=>t[1]),(v,i)=>v===blocks[i][2]?mint:red],['Q dùng',['—','—',2],sky]]),st(['P cuối',a?2:1],['Q cuối',2]),a?'Bản mới đã đi tới P trước lúc Q mở. Cả hai phiên dùng bản 2 trong mô hình.':'Q lấy bản mới khi mở, còn P giữ bản 1. Dấu gạch ngang chỉ thời gian chưa có Q.']
})
M(12,4,'tap-ban','Giao hai yêu cầu về bộ Đọc','Cân chấp nhận bản 3 hoặc 4. Tăng mức thấp nhất mà In chấp nhận.',({s})=>{
 const k=s.k??4,ds=seq(4,2),acc=ds.filter(v=>v>=3&&v<5&&v>=k);
 const body=rr([['Bản',ds,sub],['Cân',ds.map(v=>v>=3&&v<5?'Có':'—'),gold],['In',ds.map(v=>v>=k?'Có':'—'),sky],['Cùng dùng',ds.map(v=>acc.includes(v)?v:'—'),(v)=>v==='—'?sub:mint]]);
 return [range('k','Bản tối thiểu của In',k,2,5),body,st(['Bản chung',acc.join(', ')||'Không có'],['Số lựa chọn',acc.length]),acc.length?'Cần cả hai hàng cùng có chữ Có trong một cột. Tên công cụ quản lý không thay điều kiện này.':'Không có giao vì Cân cần dưới 5 còn In cần ít nhất 5.']
})
M(12,5,'luot-ok','Qua chỗ lật trang mới đủ số lượt','Đếm những dòng kết thúc bằng OK. Thử dừng ở cuối trang 136 hoặc đọc sang phần tiếp.',({a,pick})=>{
 const l=a?16:13;
 const body=times(16,i=>{let x=21+(i%8)*65,y=18+Math.floor(i/8)*53;return chit(x,y,58,42,i<l?i+1:'?',i<13?gold:a?mint:sub)})+small(154,150,'Tr. 136 · 13 lượt',gold)+small(420,150,a?'Tr. 137 · 3 lượt':'Phần chưa đọc',a?mint:sub);
 return [pick(['Hết trang 136','Đọc cả hai trang']),svg(173,body,'Đang thấy '+l+' dòng OK, gồm 13 ở trang 136 và '+(l-13)+' ở trang 137.'),st(['Lượt đã đếm',l],['Trang đã đọc',a+1]),a?'Đủ 16 lượt nhưng một tên có thể xuất hiện nhiều lần. Muốn đếm thành phần phải ghép tên trước.':'Dừng ở trang đầu bỏ sót phần cuối phiếu. Dấu hỏi biểu diễn vùng chưa đọc.']
},'Đếm dòng OK · Handbook tr. 136–137')
M(12,6,'dau-ra','Tách số thật khỏi phần còn trống','Chuẩn 100 g, màn hình luôn chỉ 95 g. Đổi trạng thái phiếu mà không đổi số màn hình.',({a,pick})=>{
 const v=[null,95,100][a],vtxt=v==null?'Chưa có':v+' g';
 return [pick(['Chưa có phiếu','Phiếu 95','Phiếu 100']),rr([['Nơi xem',['Chuẩn','Màn hình','Phiếu'],sub],['Khối lượng',['100 g','95 g',vtxt],(_,i)=>[gold,mint,sky][i]],['Lệch chuẩn',['—','−5 g',v===null?'Chưa biết':sign(v-100)+' g'],(_,i)=>i===1||i===2&&a===1?red:sub]]),st(['Màn hình','95 g'],['Phiếu',vtxt],['Khớp nhau',v==null?'Chưa rõ':v===95?'Có':'Không']),['Số còn thiếu không phải một số đo bằng 0.','In giống màn hình vẫn có thể cùng lệch chuẩn 5 g.','Phiếu khớp chuẩn nhưng không khớp số trên màn hình. Cần xác định nó lấy số từ đâu.'][a]]
})
M(12,7,'sai-so','Hai phía của dung sai','Đổi độ lệch cho phép rồi chuyển quy tắc tại đúng biên. Mỗi dấu tròn là sai số có dấu, tính bằng gam.',({s,a,pick})=>{
 const k=s.k??2.5,es=[0,-2.5,-5],ok=e=>a?Math.abs(e)<k:Math.abs(e)<=k,good=es.filter(ok).length,X=v=>308+33*v;
 const body=box(X(-k),27,66*k,123,mint,2,.11)+[-k,k].map(v=>L(X(v),24,X(v),151,mint,2,a?'4 4':'')).join('')+
   es.map((e,i)=>{let y=47+43*i,c=ok(e)?mint:red;return tx(75,y+5,[0,50,100][i]+' g',ink,15,'end')+L(X(-6),y,X(6),y,line,1)+dot(X(e),y,7,c)+tx(540,y+5,ok(e)?'✓':'×',c,18)}).join('')+
   L(X(-6),158,X(6),158,sub)+[-5,-2.5,0,2.5,5].map(v=>small(X(v),181,sign(v))).join('')+small(308,207,'Sai số (g) · xanh là vùng cho phép');
 return [range('k','Dung sai',k,0.5,6,0.5,' g')+pick(['Nhận cả biên','Loại đúng biên']),svg(224,body,'Sai số 0, −2,5 và −5 g. Dung sai '+nf(k)+' g. Qua '+good+' mức.'),st(['Dung sai',nf(k)+' g'],['Điểm đạt',good+'/3'],['Cả bộ',good===3?'Đạt':'Chưa đạt']),a?'Hai vạch đứt biểu thị biên bị loại. Điểm nằm đúng trên vạch không đạt.':'Hai vạch liền thuộc vùng được nhận. Một điểm trượt đủ để cả bộ chưa đạt.','Biên đang thay là một thí nghiệm trên giấy. Hồ sơ ban đầu vẫn cần giữ kết quả theo ngưỡng 2,5 g nhận cả biên.']
})
M(12,8,'du-bao','Đúng dung sai hay đúng mô hình?','Chuẩn 25 g. Di chuyển số chỉ theo bước một phần tư gam rồi so với hai mốc.',({s})=>{
 let v=s.k??23.75,p=23.75,fit=v===p,pass=Math.abs(v-25)<=2.5,X=x=>55+(x-21)*56;
 let body=box(X(22.5),63,X(27.5)-X(22.5),35,mint,4,.15)+L(X(21),81,X(29),81,sub)+
  L(X(p),42,X(p),98,gold,2)+tx(X(p),30,'Dự báo 23,75',gold,15)+L(X(25),63,X(25),117,sky,2)+tx(X(25),141,'Chuẩn 25',sky,15)+dot(X(v),81,9,pass?mint:red)+
  [22.5,27.5].map(x=>tx(X(x),119,nf(x),mint,14)).join('')+tx(280,174,'Số chỉ  '+nf(v)+' g',ink,17,'middle',600);
 return [range('k','Số chỉ',v,21,29,0.25,' g'),svg(191,body,'Cho phép từ 22,5 đến 27,5 g. Dự báo 23,75 g. Số chỉ '+nf(v)+' g.'),st(['Số chỉ',nf(v)+' g'],['Trong biên',pass?'Có':'Không'],['Đúng 95%',fit?'Có':'Không']),fit?'Điểm này thỏa cả hai câu hỏi, nhưng chưa xác nhận quy luật ở mọi mức.':'Độ lệch so với mô hình là '+sign(v-p)+' g. '+(pass?'Số chỉ vẫn đạt dung sai của người dùng.':'Điểm đang ở ngoài vùng dung sai của chuẩn 25 g.')]
})
M(12,9,'rang-buoc','Đã thử và bắt buộc là hai chuyện','Giữ phiếu mới cần Đọc 4. Xem từng cách hiểu hồ sơ cũ.',({a,pick})=>{
 const v=['Chưa thử','Không nhận','Đã đạt'][a];
 return [pick(['Mới thử ở 3','Chỉ nhận 3','Cũng nhận 4']),rr([['Bản',['Đọc 3','Đọc 4'],sub],['Hồ sơ cũ',['Đã đạt',v],(_,i)=>i?[gold,red,mint][a]:mint],['Phiếu mới',['Không nhận','Đã đạt'],(_,i)=>i?mint:red]]),st(['Cùng dùng 4',['Chưa rõ','Không','Có thể'][a]],['Cần tách',['Chưa rõ','Có','Chưa cần'][a]]),['Được thử ở 3 chưa loại 4. Hãy tìm bằng chứng về ô chưa thử.','Một bộ chỉ có một bản không đáp ứng đồng thời hai điều kiện này.','Với hai tiêu chí đang xét, 4 là ứng viên chung. Còn phải kiểm các yêu cầu khác.'][a]]
})
M(12,10,'kenh','Một kho với nhiều lựa chọn','Kho K có cả Đọc 3 và 4. Giữ kho đứng yên, thay riêng phiên đang xem.',({a,pick})=>{
 const versions=[3,4,4],v=versions[a],u=['P','Q','R'][a];
 return [pick(['Phiên P','Phiên Q','Phiên R']),flow(['Kho K'],['Đọc 3','Đọc 4'],[[0,v-3]]).replace('</svg>',tx(280,196,'Phiên '+u+' nhận Đọc '+v,sky,16)+'</svg>'),st(['Nguồn','K'],['Phiên',u],['Bản dùng',v]),'Kho K có hai lựa chọn. '+(a===2?'R trùng bản với Q nhưng vẫn là một phiên khác.':'Ghi thêm phiên và bản đã nhận để đối chiếu kết quả.')]
})
M(12,11,'dung-o-dau','Ba lần dừng cạnh cùng một chiếc cân','Chọn dấu hiệu cuối đã quan sát. Dòng nào còn chưa có số để so?',({a,pick})=>{
 let v=['Thiếu tên','Chỉ thử 0','Thử 100'][a];
 return [pick(['Không tìm thấy','Đã nhận 0','Đã nhận 95']),rr([['Mốc',['Tìm tên','Mức 0 g','Mức 100 g'],sub],['Quan sát',[a?'Có':'Không',a?'0 g':'—',a===2?'95 g':'—'],(t,i)=>t==='—'?sub:i===2||!a?red:mint]]),st(['Đến đâu',v],['Có số ở 100 g',a===2?'Có':'Chưa']),['Kiểm cách viết tên và bộ đang hoạt động. Chưa đủ cơ sở kết luận thiếu phần mềm trên cả máy.','Chưa tới phép thử có tải. Số 0 đúng ở cân rỗng chưa xác minh mức 100 g.','Đã gọi được chương trình nhưng 95 g trượt tiêu chí 100 ± 2,5 g. Lỗi hiện tại khác lỗi tìm tên.'][a]]
})

})();

;(()=>{
const base13=[2,3,4,1],ls13=['Đọc','Vẽ','Tính','In'];
function deck13(v=4,m=4){
 let now=[2,v,m,1],good=v+1===m;
 let body=times(4,i=>{
  let x=11+i*138,c=base13[i]===now[i]?mint:gold;
  return box(x,9,124,106,c,9,.09)+tx(x+62,34,ls13[i],ink,16,'middle',650)+
   tx(x+12,61,'Sổ',sub,14,'start')+tx(x+103,61,base13[i],sub,17,'end',650)+
   tx(x+12,95,'Phiên',c,15,'start')+tx(x+103,95,now[i],c,23,'end',700)
 });
 body+=path('M211 118 V135 H349 V118',good?mint:red,2)+tx(280,160,'Vẽ '+v+' cần Tính '+(v+1)+'  ·  '+(good?'đúng cặp':'lệch cặp'),good?mint:red,17,'middle',650);
 return svg(180,body,'Sổ cần Đọc 2, Vẽ 3, Tính 4, In 1. Phiên có '+now.join(', ')+'. Vẽ '+v+' cần Tính '+(v+1)+'.')
}
covers[13]=()=>deck13();
M(13,1,'can-gi','Lật mặt sau thẻ Vẽ','Giữ Tính 4 trong bộ. Đổi yêu cầu ở thẻ Vẽ và xem hai thẻ còn nhận nhau không.',({a,pick})=>{
 return [pick(['Vẽ 3','Vẽ 4']),deck13(a+3,4),st(['Cần Tính',a+4],['Có Tính',4],['Tổ hợp',a?'Lệch':'Khớp']),a?'Hai thẻ đều ghi số 4 nhưng quan hệ không đạt. Mỗi thành phần có cách đánh số riêng.':'Số 3 và 4 khác nhau nhưng phù hợp yêu cầu. Đọc quan hệ giữa hai thành phần thay vì so hai nhãn bằng nhau.']
})
M(13,2,'khoa','Ghép theo cột hay theo tên?','Giữ cùng một bản kê của phiên. Chuyển từ xếp theo vị trí sang ghép đúng tên.',({a,pick})=>{
 const ix=a?[0,1,2,3]:[3,0,1,2],vs=[2,4,4,1],matches=ix.map((j,i)=>base13[i]===vs[j]);
 const ds=base13.map((v,i)=>ls13[i]+' '+v),ys=ix.map(j=>ls13[j]+' '+vs[j]);
 return [pick(['So theo vị trí','Xếp cùng tên']),rr([['Trong sổ',ds,sky],['Phiên',ys,(_,i)=>ix[i]!==i?red:matches[i]?mint:gold],['So số',matches.map(x=>x?'Bằng':'Khác'),sub]]),st(['Cột khác số',matches.filter(x=>!x).length],['Ghép sai tên',ix.filter((v,i)=>v!==i).length]),a?'Chỉ Vẽ lệch. Trước khi so phiên bản hãy ghép khóa bằng tên.':'Ở cột thứ ba hai số 4 bằng nhau nhưng một số thuộc Tính, số kia thuộc Vẽ. Cả bốn cặp tên đều lệch.']
})
M(13,3,'bon-cap','Bốn tổ hợp, hai điều kiện','Chọn từng thẻ Vẽ và Tính. Thử tìm một cặp tự khớp mà khác sổ ở cả hai ô.',({a,b,pick,other})=>{
 let v=3+a,m=4+b,ok=m===v+1;
 return [pick(['Vẽ 3','Vẽ 4'])+other(['Tính 4','Tính 5']),deck13(v,m),st(['Lệch sổ',a+b+'/4'],['Quan hệ',ok?'Thỏa':'Không thỏa']),ok?(a?'Bộ mới khác hai ô nhưng không vi phạm ràng buộc nội bộ đã đặt.':'Vừa khớp sổ vừa thỏa quan hệ. Thử tăng riêng một thẻ.'):'Vẽ '+v+' yêu cầu Tính '+(v+1)+', trong khi Tính đang là '+m+'.','Đây là bốn cách ghép trên giấy. Nếu bộ quản lý không cho phép cặp lệch, hãy kiểm lại bản kê và thời điểm ghi các ô.']
})
M(13,4,'hai-nhom','Hai dự án có thể dùng chung không?','Mỗi bộ chỉ có một cặp. Nhóm Mới cần cặp 4 và 5. Thay quy định của nhóm Cũ.',({a,pick})=>{
 let whole=[['Vẽ 3','Tính 4'],['Vẽ 4','Tính 5']];
 let body=times(2,i=>{let x=24+i*272;return box(x,10,240,153,i?mint:sky,10,.1)+tx(x+120,37,'Bộ '+(i+1),i?mint:sky,17)+chit(x+15,52,94,37,whole[i][0],gold)+chit(x+126,52,99,37,whole[i][1],mint)+tx(x+120,126,a?(i?'Cũ và Mới':'Dự phòng'):(i?'Mới':'Cũ'),ink,18,'middle',650)});
 return [pick(['Cũ buộc đúng bản','Cũ nhận cả hai cặp']),svg(176,body,a?'Cũ và Mới cùng dùng Vẽ 4 và Tính 5.':'Cũ dùng cặp 3, 4. Mới dùng cặp 4, 5.'),st(['Bộ cần giữ',2-a],['Dùng chung',a?'Có thể':'Không']),a?'Số bộ tối thiểu giảm vì nhóm Cũ chấp nhận thêm một lựa chọn. Điều này giả định các phép kiểm cần thiết đã thỏa.':'Hai yêu cầu loại trừ nhau. Có thể chỉ ra hai bộ phù hợp, một bộ duy nhất không đủ.']
})
M(13,5,'hang-sao','Tên nào đi cùng dấu sao?','Thử chuyển hàng được chọn lên đầu, rồi che dấu sao để xem thông tin nào mất đi.',({a,pick})=>{
 const ls=['base','bioinfo','heatshock','test'],ix=a?[2,0,1,3]:[0,1,2,3],j=ix.indexOf(2);
 let body=times(4,i=>{let c=i===j&&a<2?mint:sub;return box(58,12+43*i,444,38,c,5,.11)+tx(87,37+43*i,i+1,sub,15)+tx(149,37+43*i,ls[ix[i]],c,17,'start',650)+(i===j&&a<2?tx(451,41+43*i,'*',mint,25,'middle',700):'')});
 return [pick(['Thứ tự sách','Đưa lên đầu','Che dấu']),svg(191,body,ix.map(k=>ls[k]+(k===2&&a!==2?' có sao':'')).join(', ')),st(['Dòng có sao',a===2?'Bị che':j+1],['Đọc được tên chọn',a===2?'Chưa đủ':'heatshock']),a===2?'Người chỉ nhận hình đã che chưa thể đọc lựa chọn. Không thấy sao trên ảnh mất cột chưa chứng minh không có bộ hiện hành.':'Khi xếp lại cả hàng, vị trí dấu đổi cùng tên. Đừng dùng thứ tự để đoán trạng thái.']
},'Đọc bảng và thử đổi hàng · Handbook tr. 144')
M(13,6,'dung-dau','Ai vừa tạo hình?','Thay bộ ở cửa sổ P. Chỉ khi nào N cũng đổi thì mới có lượt vẽ bằng bản khác.',({a,pick})=>{
 let p=a?4:3,n=a===2?4:3;
 return [pick(['Chưa đổi','Chỉ P đổi','N cũng đổi']),flow(['P lệnh','N tạo hình'],['Vẽ 3','Vẽ 4'],[[0,p-3],[1,n-3]]),st(['P','Vẽ '+p],['N','Vẽ '+n],['Hình do','Vẽ '+n]),['Cả hai nơi cùng bản 3, nhưng chỉ N thực sự tạo hình.','Danh sách ở P báo bản khác trong khi N còn dùng 3. Hình mới chưa thử bản 4.','N đã đổi và có thể thử bằng cặp mới. Nếu Tính cũng đổi, chưa quy được mọi chênh lệch cho riêng Vẽ.'][a]]
})
M(13,7,'thieu-ten','Một triệu chứng, hai lời giải thích','Không thấy Vẽ ở phiên P. Thử đối chiếu danh mục của bộ cũ và vị trí của P.',({a,pick})=>{
 const t=a?'Cũ':'Đọc chữ',has=a?'Thiếu':'Có Vẽ 3';
 return [pick(['P chọn bộ khác','Bộ cũ thiếu Vẽ']),rr([['Danh mục',['Cũ','Đọc chữ'],sky],['Vẽ',[has,'Thiếu'],(v,i)=>!a&&!i?mint:red],['P ở đây',a?['Có','—']:['—','Có'],gold]]),st(['Phiên P',t],['Vẽ trong bộ cũ',has]),a?'Theo bản kê, P đang ở bộ cần đối chiếu nhưng bộ ấy thiếu thành phần. Cần kiểm đúng bản kê và phạm vi.':'P đang ở bộ đọc chữ, nơi không có Vẽ. Một bộ khác lại có. Báo thiếu tên chưa đủ để yêu cầu đổi hệ thống.']
})
M(13,8,'ke-hoach','Đề nghị thêm một mục, tác động tới mấy hàng?','Xét cùng một kế hoạch. Chọn mẫu số là thành phần cũ hay toàn bộ các hàng có trong đề nghị.',({a,pick})=>{
 const now=['2','4','5','1','—'],plan=['2','3','4','1','1'],inc=[false,true,true,false,!!a],count=inc.filter(Boolean).length;
 return [pick(['Chỉ bộ cũ','Cả kế hoạch']),rr([['Tên',['Đọc','Vẽ','Tính','In','Ghi chú'],sub],['Đang có',now,sky],['Đề nghị',plan,(_,i)=>inc[i]?gold:sub,(_,i)=>inc[i]]]),st(['Khác',count+'/'+(4+a)],['Tỉ lệ',pct(count/(4+a),0)],['Hạ bản',2]),a?'Có hai hàng hạ bản và một hàng thêm trong năm hàng đề nghị. Đây chưa phải hồ sơ đã thực hiện.':'Mẫu số chỉ có bốn hàng cũ, hai trong số đó bị đổi phiên bản. Mục mới chưa có trong mẫu số.']
})
M(13,9,'dong-tay','Hình có bảo toàn đúng hai nhãn?','Tổng luôn bằng bảy. Thử đổi thứ tự nguyên hàng, rồi thử đổi riêng nhãn.',({a,pick})=>{
 let lab=a?['Tây','Đông']:['Đông','Tây'],v=a===1?[5,2]:[2,5];
 return [pick(['Bản gốc','Đảo cả hàng','Đảo riêng nhãn']),pan([['Ảnh',v,6,a===2?red:mint,{lab}]]),st(['Tổng',sum(v)],['Đông',v[lab.indexOf('Đông')]],['Tây',v[lab.indexOf('Tây')]]),a===2?'Hai mã cùng sai số ảnh dù tổng đúng. Cần ghép mã với từng số trước khi duyệt.':'Giá trị theo tên được giữ. Đảo nguyên hàng làm đổi thứ tự nhìn, không đổi dữ liệu từng nơi.','Một bộ đạt bài tổng vẫn cần được thử với yêu cầu riêng của phần hình.']
})

})();

;(()=>{
const mau14=['A↹3↹đỏ','B↹4····lam','C↹5↹xanh·lá','D↹↹đỏ','E↹6·xanh↹lá'];
const tach14=(r,g)=>r.split(g?/[↹·]+/:'↹');
const cot14=r=>r.map(x=>x||'Rỗng');
function kinh14(mode){
 const char='hello   world';
 let body=times(2,i=>{
  let y=48+58*i;
  return tx(35,y+6,i+2,sub,17)+times(13,j=>{let x=72+j*32;
   return box(x,y-20,30,40,char[j]===' '&&mode?(i?mint:gold):sky,3,.1)+tx(x+15,y+7,char[j]===' '?(mode&&!i?'·':''):char[j],char[j]===' '?gold:ink,20,'middle',650)
  })+(mode&&i?edge([235,y],[324,y],mint,2.5,6):'')+(mode===2?tx(524,y+6,i?'11':'13',i?mint:gold,17,'middle',650):'')
 });
 body+=tx(280,154,mode===2?'Số ký tự ở mép phải, chưa kể kết thúc dòng':mode?'· là dấu cách, mũi tên là tab':'Cùng nhìn thấy hai từ trên mỗi dòng',sub,15);
 return svg(171,body,mode?'Dòng 2 có ba dấu cách, dòng 3 có một tab. Các chữ world bắt đầu ở cùng cột.':'Hai chữ hello và world trên mỗi dòng được đặt thẳng cột.')
}
covers[14]=()=>kinh14(1);
M(14,1,'ranh-gioi','Máy sẽ cắt dòng ở đâu?','Chọn từng dấu giữa ba mẩu chữ. Mỗi mũi tên hai đầu là một tab, mỗi chấm là một dấu cách.',({a,b,pick,other})=>{
 let r='A'+(a?'·':'↹')+'3'+(b?'·':'↹')+'đỏ',v=tach14(r,0);
 return [pick(['Sau A dùng tab','Sau A dùng cách'])+other(['Sau 3 dùng tab','Sau 3 dùng cách']),rr([['Ký tự',[...r],k=>k==='↹'?mint:k==='·'?gold:sub],['Ô nhận',v,sky]]),st(['Tab',v.length-1],['Số ô',v.length]),a+b?'Dấu cách thuộc nội dung một ô. Hai ô kề nhau dính lại ở nơi bạn vừa bỏ tab.':'Bộ đọc dùng đúng hai tab để đặt A, 3 và đỏ vào ba ô riêng. Các nét kẻ trên hình chỉ giúp nhìn.']
})
M(14,2,'ten-ghep','Cho trợ lý một ví dụ khó hơn','Giữ hai tab. Thay riêng tên màu và quan sát bộ đọc nào cho ra thêm trường.',({a,pick})=>{
 const r='A↹3↹'+(a?'xanh·lá':'đỏ'),t=tach14(r,0),g=tach14(r,1);
 return [pick(['Màu đỏ','Màu xanh lá']),rr([['Dòng',[r],sub],['Chỉ tab',t,mint],['Gộp',g,(_,i)=>a&&i>1?red:sky]]),st(['Chỉ tab',t.length+' ô'],['Gộp trắng',g.length+' ô']),a?'Bộ gộp khoảng trắng đã tạo thêm một ô. Hãy chỉ vào dấu cách vốn nằm trong tên màu.':'Cả hai cách cho cùng kết quả khi tên màu có một tiếng. Một lần khớp chưa phân biệt được hai quy tắc.']
})
M(14,3,'so-le','Dòng bên lề khác số thứ tự bản ghi','Giữ đủ năm bản ghi. Chèn thêm dòng đầu rồi lần theo mã bị đánh dấu.',({s,a,pick})=>{
 const k=s.k??3,ls=['A','B','C','D','E'],rows=[...['Ghi chú','Tiêu đề'].slice(2-a),...ls];
 let body=rows.map((v,i)=>{let is=i===k+a-1,y=i*29+6;
  return box(73,y,414,26,is?gold:sky,3,is?.25:.07)+tx(49,y+18,i+1,sub,14)+tx(112,y+18,v,ink,15,'start',is?700:500)+tx(461,y+18,i<a?'Bỏ qua':'Bản ghi '+(i+1-a),is?gold:sub,15,'end')
 }).join('');
 return [pick(['Chỉ dữ liệu','Có tiêu đề','Thêm ghi chú'])+range('k','Bản ghi được báo',k,1,5),svg(rows.length*29+13,body,'Bản ghi '+k+' có mã '+ls[k-1]+' ở dòng '+(k+a)+'.'),st(['Mã',ls[k-1]],['Dòng vật lý',k+a],['Bản ghi',k]),'Bộ đọc này bỏ qua '+a+' dòng trước bảng. Hãy ghi cả mã và số dòng để người đọc nhận ra hàng cần xem khi tiêu đề thay đổi.']
})
M(14,4,'luu-lai','Tìm lại một ô chưa có số','Dòng D có hai tab liền nhau. So bản đọc lại với bản ghi trên giấy.',({a,pick})=>{
 const v=tach14([mau14[3],'D↹đỏ','D↹0↹đỏ'][a],0);
 return [pick(['Giữ nguyên','Gộp hai tab','Điền số 0']),rr([['Giấy',['D','Rỗng','đỏ'],sky],['Đọc lại',cot14(v),(k,i)=>i===1&&a?red:mint]]),st(['Còn',v.length+' ô'],['Ô thứ hai',cot14(v)[1]],['Giữ ý',a?'Không':'Có']),['Chưa ghi số có một vị trí riêng. Hai dấu phân cách cạnh nhau giữ được thông tin đó.','Màu đỏ chuyển vào vị trí đáng lẽ dành cho số.','Số trường vẫn đúng, nhưng bây giờ người đọc có thể hiểu đã đếm và thấy không có lần nào.'][a]]
})
M(14,5,'muoi-ba','Cùng bề rộng trên màn hình','Thử đọc cặp dòng ở trang 149 khi tắt rồi bật dấu trắng. Tìm chữ w và đếm từ đầu dòng.',({a,pick})=>{
 return [pick(['Ẩn dấu','Hiện dấu','Đếm ký tự']),kinh14(a),st(['Cột thấy w',9],['Vị trí w dòng 2',a?9:'Chưa rõ'],['Vị trí w dòng 3',a?7:'Chưa rõ']),['Cột nhìn thấy được tính từ 1 trong sơ đồ. Che dấu đi, mỗi khe có thể do nhiều loại ký tự tạo thành.','Ở dòng 3, tab chiếm một vị trí trong chuỗi mà đi hết ba ô trên thước. Vị trí của w là 5 + 1 + 1.','Tính cả world, dòng 2 có 5 + 3 + 5 ký tự, dòng 3 có 5 + 1 + 5.'][a],'Sơ đồ vẽ lại theo lưới đều và mốc tab bốn ô. Nó giải thích hai dòng có thể trông giống nhau khi các ký tự khác nhau.']
},'Mô phỏng hai dòng · Handbook tr. 149')
M(14,6,'moc-tab','Tab sẽ dừng ở mốc nào?','Thay độ dài phần đi trước. So một tab thật với dãy dấu cách đi tới cùng điểm.',({a,s,pick})=>{
 let k=s.k??5,d=a?8:4,w=d-k%d,m=k+w,x=i=>64+i*29;
 let body=times(17,j=>L(x(j),34,x(j),143,j%d===0?mint:line,j%d===0?1.5:1,'3 3')+(j%d===0?small(x(j),26,j,mint):''));
 body+=times(2,i=>{let y=52+i*49;
  return tx(55,y+6,i?'Cách':'Tab',sub,15,'end')+times(k,j=>box(x(j)+2,y-14,25,28,sky,2,.4))+
   (i?times(w,j=>chit(x(k+j)+2,y-14,25,28,'·',gold,.2,19)):edge([x(k),y],[x(m),y],mint,2.5,3))
 });
 body+=small(280,164,'Một ô xanh dương là một chữ đã có, vạch đậm là mốc tab.');
 return [pick(['Mốc mỗi 4 ô','Mốc mỗi 8 ô'])+range('k','Đã viết',k,1,8,1,' chữ'),svg(181,body,'Từ ô '+k+' đến mốc '+m+' dùng một tab hoặc '+w+' dấu cách.'),st(['Mốc kế',m],['Cần dấu cách',w],['Cần tab',1]),k%d?'Từ vị trí '+k+' còn '+w+' ô đến mốc kế tiếp. Hai cách đi cùng quãng đường nhưng bộ đọc chỉ nhận tab làm ranh giới.':'Đang ở đúng mốc. Theo quy ước của thước, tab đưa tới mốc kế tiếp, đi trọn '+w+' ô.']
})
M(14,7,'ba-mau','Hàng nào bị đổi số cột?','Đổi quy tắc đọc cho cả A, B và C. Xem dấu chấm giữa tên màu ở dòng C đi đâu.',({a,pick})=>{
 let ds=mau14.slice(0,3).map(r=>tach14(r,a)),ok=ds.map(r=>r.length===3);
 return [pick(['Giữ tab','Gộp trắng']),rr(ds.map((r,i)=>['Dòng '+(i+1),r,ok[i]?mint:red])),st(['Độ rộng',ds.map(r=>r.length).join(' · ')],['Đủ ba ô',ok.filter(Boolean).length+'/3'],['Lệch',ds[ok.indexOf(false)][0]]),a?'B đủ ba trường nhưng xanh và lá bị chia đôi ở C. Hai hàng đạt lần này là A và B.':'B còn hai trường, bốn dấu cách nằm cùng ô với 4 và lam. Hai hàng đạt là A và C.']
})
M(14,8,'du-o','Đúng số ô, sai nội dung','Lấy D hoặc E so với bản đã được xác nhận riêng. Đọc cả ô thứ hai lẫn ô cuối.',({a,b,pick,other})=>{
 const ref=a?['E','6','xanh·lá']:['D','','đỏ'],r=mau14[3+a],v=tach14(r,b),ok=v.length===3&&v.every((k,i)=>k===ref[i]);
 return [pick(['D thiếu số','E sai vị trí tab'])+other(['Chỉ tab','Gộp trắng']),rr([['Dòng',[r],sub],['Chuẩn',cot14(ref),sky],['Nhận',cot14(v),(_,i)=>ref[i]===v[i]?mint:red]]),st(['Độ rộng',v.length],['Ô số khớp',v[1]===ref[1]?'Có':'Không'],['Cả hàng',ok?'Khớp':'Lệch']),a?(b?'Ô số đã đúng, nhưng tên màu bị gãy thành hai ô.':'Vẫn ba ô nhưng xanh đi theo 6, ô cuối chỉ còn lá.'):(b?'Gộp hai tab làm mất ô chưa ghi số.':'Hai tab bao lấy một ô không chứa ký tự nào. Đây là cách giữ ô thiếu trong bảng này.'),'Cột thứ hai có thể rỗng ở D vì có căn cứ riêng. Chỉ nhìn các ký tự không thể biết một giá trị thiếu có được phép hay không.']
})
M(14,9,'duoi-dong','Còn gì sau chữ đỏ?','Thay phần kết thúc dòng, rồi chọn bộ đọc. Mỗi ô biểu diễn một ký tự.',({a,b,pick,other})=>{
 const v=['đ','ỏ',...(a?['CR']:[]),'LF'],out=v.slice(0,a&&b?3:2);
 return [pick(['Có LF','Có CRLF'])+other(['X hiểu cả hai','Y chỉ bỏ LF']),rr([['Gốc',v,(_,i)=>i<2?sky:gold],[b?'Bộ Y':'Bộ X',out,(_,i)=>i===2?red:mint],['Mẫu',['đ','ỏ'],sub]]),st(['Ký tự gốc',v.length],['Ký tự còn',out.length],['Khớp',a&&b?'Không':'Có']),a&&b?'CR vẫn nằm cuối ô. Bộ so từng ký tự nhận ba ký tự thay vì hai, dù nhìn thoáng qua chỉ thấy chữ đỏ.':'Ô đã đọc có đúng hai ký tự như mẫu. Đổi dạng kết thúc để kiểm tiếp hành vi của cùng bộ đọc.']
})
M(14,10,'khe-dong','Đếm ranh giới hay đếm bản ghi?','Tệp gồm các dòng có chữ, không có tiêu đề. So bốn cách đặt dấu kết thúc.',({a,b,s,pick,other})=>{
 let k=s.k??5,h=k-1+b,step=520/k;
 let body=times(k,i=>{let x=20+i*step;return chit(x,23,step-7,38,String.fromCharCode(65+i),sky)+
  (i<h?chit(x,77,step-7,40,a?'CR LF':'LF',gold,.16,14):chit(x,77,step-7,40,'—',sub))});
 body+=tx(280,151,'Mỗi thẻ vàng ghi các ký tự sau bản ghi phía trên.',sub,15);
 return [pick(['Dùng LF','Dùng CRLF'])+other(['Thiếu dấu cuối','Có dấu cuối'])+range('k','Số bản ghi',k,2,7),svg(173,body,'Tệp có '+k+' bản ghi và '+h+' dấu kết thúc dạng '+(a?'CRLF':'LF')+'.'),st(['Ký tự LF',h],['Ký tự CR',a*h],['Bản ghi',k]),b?'Ký tự LF xuất hiện đúng một lần sau mỗi bản ghi. CR nếu có là một phần của cùng dấu kết thúc.':'Chỉ có '+h+' dấu kết thúc. Bộ đọc này nhận cả đoạn có chữ còn lại ở cuối tệp, đủ '+k+' bản ghi.']
})

})();

;(()=>{
function trace15(labels,v,stop,desc){
 const w=536/labels.length;
 const body=labels.map((k,j)=>{
   let x=12+j*w,clr=j<stop?mint:j===stop?red:sub;
   return box(x+4,17,w-8,100,clr,7,.09)+tx(x+w/2,44,k,ink,16,'middle',650)+
     tx(x+w/2,73,v[j],clr,17,'middle',650)+tx(x+w/2,101,j<stop?'Đã qua':j===stop?'Dừng':'Chưa tới',clr,14)+
     (j<labels.length-1?L(x+w/2,133,x+w*1.5,133,j<stop?mint:line,2):'')
 }).join('')+times(labels.length,j=>dot(12+w*(j+.5),133,6,j<stop?mint:j===stop?red:line));
 return svg(156,body,desc)
}
const run15=g=>trace15(['Nhận chữ','Đổi số','Lập bảng','Vẽ hình'],g?['2.5','2,5 cm','Có bảng','Có hình']:['2,5','Sai dạng','—','—'],g?4:1,g?'Đọc chuỗi 2.5, đổi được thành hai rưỡi, có bảng và hình.':'Nhận được văn bản 2,5, dừng ở đổi số, chưa lập bảng và vẽ.');
covers[15]=()=>run15(false);
M(15,1,'trong-khung','Đã tới chỗ vẽ hình chưa?','Bộ A chỉ nhận dấu chấm thập phân. Thay một ký tự và theo dõi chấm đỏ đầu tiên.',({a,pick})=>{
 return [pick(['Phiếu 2,5','Phiếu 2.5']),run15(a),st(['Qua',a?'4/4':'1/4'],['Chưa tới',a?0:2],['Chỗ dừng',a?'Hết bài':'Đổi số']),a?'Số hai rưỡi được ghi theo cách viết Việt Nam ở ô thứ hai. Dấu chấm ở chuỗi gốc là quy ước của bộ đọc.':'Lỗi ở khâu đổi số đã đủ giải thích cả bảng lẫn hình bị thiếu. Ta chưa có lần vẽ nào để đánh giá riêng phần vẽ.']
})
M(15,2,'chua-doc','Cùng chưa thấy số, hai nơi dừng','Một chương trình mẫu cần thư viện Đo. Đọc dọc nhật ký từ trái qua phải để xem tên nào cần đối chiếu.',({a,pick})=>{
 const labels=['Tìm tên','Nạp Đo','Đọc chữ','Đổi số'],stop=[1,0,3][a],v=['Đã thấy','Đã nạp','2,5','Sai dạng'].map((x,i)=>i>stop?'—':i===stop?['Thiếu tên','Lỗi nạp','','Sai dạng'][i]:x);
 return [pick(['Thiếu thư viện','Vắng tên chương trình','Lỗi dữ liệu']),trace15(labels,v,stop,'Dừng ở '+labels[stop]+'. '+v.join(', ')+'.'),st(['Đã đọc chữ',a===2?'Có':'Chưa'],['Kiểm trước',['Thư viện Đo','Tên gọi','Chuỗi gốc'][a]]),['Đã tìm thấy chương trình. Chưa mở được Đo có thể do nhiều nguyên nhân, cần xem nơi tìm và phiên bản được đòi hỏi.','Chương trình chưa được gọi. Chưa có dữ kiện về việc nạp Đo.','Mốc đọc chữ đã qua, lần này mới có căn cứ thử thay riêng dấu phẩy.'][a]]
})
M(15,3,'hai-truc','Đổi một thứ bằng cách đi ngang hay dọc','Hai kết quả đầu nằm trên đường chéo. Mở từng ô còn lại để so khi giữ nguyên một điều kiện.',({a,b,pick,other})=>{
 const cap=['2,5','2.5'],vals=[['Lỗi',a?'2,5 cm':'?'],[b?'2,5 cm':'?','2,5 cm']];
 return [pick(['Chưa thử A với 2.5','Thử A với 2.5'])+other(['Chưa thử B với 2,5','Thử B với 2,5']),rr([['Chuỗi',cap,sky],...vals.map((v,i)=>['Bộ '+'AB'[i],v,x=>x==='?'?sub:x==='Lỗi'?red:mint])]),st(['Đã thử',(2+a+b)+'/4'],['Cách qua từ ô lỗi',a+b||'Chưa rõ']),a+b===2?'Có hai lối từ ô lỗi đến một ô đạt bằng một thay đổi. Một lối đổi chuỗi, một lối đổi bộ.':a?'Giữ bộ A, thay dấu đã đủ. Chưa biết thay bộ có đủ khi giữ chữ 2,5.':b?'Giữ nguyên 2,5, chỉ đổi bộ đã đủ. Chưa biết A xử lý dấu chấm ra sao.':'Đường chéo đổi cả bộ lẫn dấu. Dấu hỏi là chưa có quan sát, không tính là lỗi.','Mỗi ô ở đây là một kết quả giả định trong đúng điều kiện ghi ở hàng và cột. Kết quả hai rưỡi được in theo quy ước tiếng Việt.']
})
M(15,4,'ngat-quang','Nếu dừng ghi ở lượt thứ hai','Mở thêm từng hàng của nhật ký tra cùng một thẻ. Theo dõi cả vị trí và tỉ lệ lần gặp lỗi.',({s})=>{
 const k=s.k??2,x=['Lỗi','Có thẻ','Lỗi'].slice(0,k),f=x.filter(v=>v==='Lỗi').length;
 const body=times(3,i=>{let c=i>=k?sub:i===1?mint:red;return (i!==2?L(106+i*174,79,280+i*174,79,line,2):'')+tx(106+i*174,36,'Lượt '+(i+1),sub,16)+dot(106+i*174,79,14,c)+tx(106+i*174,127,x[i]||'Chưa mở',c,18,'middle',650)});
 return [range('k','Đã xem',k,1,3,1,' lượt'),svg(154,body,x.join(', ')),st(['Thấy lỗi',f+'/'+k],['Tỉ lệ đã thấy',pct(f/k)]),['Một lần lỗi chưa cho biết có phải lần nào cũng lỗi.','Có lúc nhận đúng thẻ. Chưa đủ để kết luận lỗi sẽ không quay lại.','Hai lỗi ở hai đầu dãy. Tỉ lệ chỉ mô tả ba lượt vừa thấy, không dự báo lần sau.'][k-1]]
})
M(15,5,'o-nao','Ba mức khi chưa biết chiều dài','Chọn một thông báo, tìm chỗ có bằng chứng cuối cùng. Có mở được tủ không? Có lấy được thẻ không?',({a,pick})=>{
 const v=[['Lỗi','—','—'],['Đã mở','Thiếu thẻ','—'],['Đã mở','Đã có','Trống']][a];
 return [pick(['Lỗi kết nối','Thiếu mục K','Trường rỗng']),trace15(['Mở tủ','Tìm thẻ K','Tìm số đo'],v,a,v.join(', ')),st(['Đã thấy K',a===2?'Có':'Chưa'],['Số đo thực','Chưa biết']),['Chưa kiểm được nội dung tủ. Không thể từ đây kết luận thẻ K đã mất.','Không tìm thấy mục trong lần tra này. Chưa có thẻ để đọc trường chiều dài.','Trên thẻ K có vị trí dành cho chiều dài nhưng chưa điền. Không thay bằng 0 cm.'][a]]
})
M(15,6,'hai-so','Cùng một chuỗi trong hai phiên','P từ chối 2,5. Q trả đúng hai rưỡi. Xem hai cách ghi bối cảnh của một phép thử giả để biết điều nào được giữ nguyên.',({a,pick})=>{
 const p=['1','Chấm','Theo tên'],q=[['2','Cả hai','Theo số'],['1','Cả hai','Theo số'],['1','Cả hai','Theo tên']][a],dif=q.map((x,i)=>x!==p[i]);
 return [pick(['Khác ba chỗ','Cùng bản','Cùng bản và cách lấy cột']),rr([['Điểm',['Bản','Nhận dấu','Chọn cột'],sub],['P lỗi',p,sky],['Q đạt',q,(_,i)=>dif[i]?gold:mint,(_,i)=>dif[i]]]),st(['Điểm khác',dif.filter(Boolean).length],['Giá trị Q','2,5 cm']),a===2?'Trong ba điểm đã ghi, chỉ cách nhận dấu còn khác. Đầu vào và các điều kiện khác cũng cần được giữ nguyên để thử giải thích đó.':'Thấy Q đọc được chưa chỉ ra thay đổi nào tạo ra khác biệt. Các ô có gạch dưới đều là ứng viên cần tách ra.']
})
M(15,7,'thu-ngan','Lược đến đâu còn cùng một lỗi?','Bóc từng phần mã giả khỏi biên bản. Dừng khi lần thử đã hỏi một câu khác.',({a,pick})=>{
 let v=[[22,11,17],[22,11,0],[1,1,0],[0,1,0]][a],t=sum(v);
 return [pick(['Toàn bộ','Bỏ vẽ','Giữ hai dòng','Bỏ cả dòng đặt x']),pan([['Dòng',v,22,[sky,gold,mint],{lab:['Chuẩn bị','Xử lý','Vẽ']}]]),st(['Dòng còn',t],['Bỏ',pct(1-t/50,0)],['Cùng lỗi',a===3?'Không':'Có']),a===3?'Trong phiên sạch, thiếu cả x nên chương trình dừng trước khi thử dấu phẩy. Bản ngắn nhất ở đây không còn tái hiện lỗi ban đầu.':a===2?'Dòng thứ nhất đặt chuỗi, dòng thứ hai thử đổi số. Cả hai vẫn cần. Thử bỏ một dòng để thấy điều gì mất.':'Bản này còn chuỗi 2,5 và phép đổi số gây lỗi. Cột vẽ cho biết số dòng có trong bản nháp, không nói phần nào đã thực sự chạy.','Độ gọn tính bằng số dòng bỏ đi chia cho 50. Muốn kiểm đúng hiện tượng, hãy giữ thêm ca đổi riêng dấu phẩy thành dấu chấm.']
})
M(15,8,'phieu','Một phiếu đủ để so hai lượt','Hãy nhớ ba ký tự của chuỗi trước khi mở chi tiết. Thêm từng mảnh để xem người khác còn phải đoán gì.',({s})=>{
 const k=s.k??3,ds=[['Bối cảnh','Phiên sạch, bộ A bản 1'],['Đầu vào','Chuỗi 2,5 gồm ba ký tự'],['Mục tiêu','Hai rưỡi, đơn vị cm'],['Quan sát','Dừng ở bước chuyển số'],['Đối chiếu','Chỉ đổi thành 2.5, nhận 2,5 cm']];
 const show=ds.map(([n,v],i)=>{let c=i<k?i===k-1?mint:sky:sub;return box(12,4+i*38,536,34,c,5,.1)+tx(35,27+i*38,n,c,15,'start',650)+tx(181,27+i*38,i<k?v:'…',i<k?ink:sub,16,'start')}).join('');
 return [range('k','Phần đã điền',k,1,5),svg(201,show,ds.slice(0,k).flat().join(', ')),st(['Đã có',k+'/5'],['Thiếu tiếp',ds[k]?.[0]||'Đủ phiếu']),['Còn thiếu dữ kiện để thử lại.','Chưa thấy yêu cầu về giá trị và đơn vị.','Chưa biết điều nào thật sự đã xảy ra.','Chưa có ca đối chiếu thay một ký tự.','Phiếu đủ cho ca thử nhỏ này. A theo đặc tả chỉ nhận dấu chấm nên việc từ chối dấu phẩy phù hợp với quy tắc đã nêu.'][k-1]]
})
M(15,9,'hai-ten','Tên ở đâu trên trang?','Che từng nửa của cặp tên. Đọc kỹ trước khi gộp thành một tên chung.',({a,pick})=>{
 let v=[a===1?'…':'bioinfo',a===0?'…':'foo'];
 return [pick(['Chỉ câu dẫn','Chỉ ví dụ','Cả hai']),rr([['Vị trí',['Câu dẫn','Ví dụ'],sub],['Tên',v,(k,i)=>k==='…'?sub:i?gold:sky]]),st(['Tên thấy',a===2?2:1],['So nhãn',a===2?'Khác':'Chưa đủ']),a===2?'Hai nhãn khác nhau trên cùng trang. Chưa có bằng chứng hai tên này trỏ tới cùng một bộ.':'Một đoạn riêng không cho thấy độ lệch. Giữ cả vị trí của đoạn khi trích ghi chú.']
},'Đối chiếu tên · Handbook tr. 157')
M(15,10,'phay','Đọc chữ 1,250 theo quy tắc nào?','Một nhóm dùng dấu phẩy cho phần thập phân. Nhóm kia dùng dấu phẩy tách các nhóm ba chữ số từ phải qua.',({a,b,pick,other})=>{
 const r=['1,250','2,5'][b],ok=!a||!b,x=a?1250:b?2.5:1.25;
 return [pick(['Phần thập phân','Phân nhóm hàng nghìn'])+other(['1,250','2,5']),rr([['Chuỗi',[...r],v=>v===','?gold:sky],['Vai trò',[a?'Ngăn nhóm ba chữ số':'Trước phần lẻ'],sub],['Kết quả',[ok?nf(x):'Sai dạng'],ok?mint:red]]),st(['Chữ số sau dấu',b?1:3],['Giá trị',ok?nf(x):'Bị từ chối']),b?(a?'Quy tắc chặt này đòi đủ ba chữ số sau dấu. Chỉ xóa dấu sẽ vô tình tạo 25.':'Đây là hai rưỡi nếu dấu phẩy được đặt trước phần lẻ.'):'Hai cách hợp lệ theo hai quy ước khác nhau cho số cách nhau một nghìn lần. Cần biết quy ước của tệp.']
})
M(15,11,'doi-bo','Đếm lỗi dừng và sai số bị bỏ lọt','Mục tiêu là đọc cả hai cách viết và từ chối chữ lá. So hai bộ cùng đạt hai trên ba.',({a,pick})=>{
 const ref=['2,5','2,5','Từ chối'],v=['2,5',['Từ chối','2,5','25'][a],'Từ chối'];
 return [pick(['Bộ A','Bộ B','Bộ C']),rr([['Chuỗi',['2.5','2,5','lá'],sub],['Mục tiêu',ref,sky],['Bộ '+'ABC'[a],v,(x,i)=>x===ref[i]?mint:red]]),st(['Khớp',v.filter((x,i)=>x===ref[i]).length+'/3'],['Trả số',v.filter(x=>x!=='Từ chối').length],['Sai giá trị',a===2?1:0]),['A từ chối một chuỗi hợp với mục tiêu của nhóm, nhưng không trả số sai.','B thỏa đúng ba ca này. Các dạng dấu khác, trường rỗng và dấu phân nhóm chưa được thử.','C trả 25 thay vì 2,5. Một giá trị gấp mười lần có thể đi thẳng vào bảng dù không có lời báo.'][a]]
})

})();

;(()=>{
const moc16=['Nhập','Chọn','Cộng','In'],goc16=['A và B','A','5','5 ảnh'];
function phieu16(v,limit=4){
 const names=['1. Nhập','2. Chọn','3. Cộng','4. In'];
 let body=times(4,i=>{
  const x=91+i*112,c=v[i]===goc16[i]?mint:red;
  return tx(x+55,27,names[i],ink,15,'middle',650)+chit(x+2,42,106,36,goc16[i],sky)+chit(x+2,95,106,36,i<limit?v[i]:'?',i<limit?c:sub)+
   (i<limit?L(x+26,144,x+85,144,c,3):'')
 });
 body+=tx(79,65,'Cần',sub,15,'end')+tx(79,118,'Nhận',sub,15,'end');
 return svg(161,body,'Cần nhập A và B, chọn A, cộng 5 và in 5 ảnh. Đã đọc '+v.slice(0,limit).join(', ')+'.')
}
const trong16=['A và B','Rỗng','0','0 ảnh'];
covers[16]=()=>phieu16(trong16);
M(16,1,'tung-viec','Mở từng phần của một biên bản','Người gửi chỉ nói bản in ghi 0 ảnh. Mở nhật ký từ đầu và tìm chỗ đầu tiên khác điều đã dự đoán.',({s})=>{
 const k=s.k??1;
 return [range('k','Số mốc đã mở',k,1,4),phieu16(trong16,k),st(['Thấy khớp',1],['Thấy lệch',k-1],['Chưa xem',4-k]),['Đã thấy đủ hai mã ở đầu. Chưa kiểm được ai đã được chọn.','Ngay sau chọn đã mất A. Đây là mốc đầu khác dự kiến.','Phép cộng trả 0 từ tập rỗng. Theo quy tắc đã đặt, nó có thể làm đúng phần việc của mình.','Bản in đúng với tổng nó nhận, dù không đúng mục tiêu. Hãy quay về mốc chọn.'][k-1]]
})
M(16,2,'nhan-buoc','Trượt qua mười hai địa chỉ','Mỗi cột là một đề mục. Đọc hàng trên để tra địa chỉ, hàng dưới để tìm số bước. Dấu gạch là không có nhãn bước.',({s})=>{
 const k=s.k??2,l=seq(12,2),v=l.map(i=>i===2?1:i===13?'—':i);
 let body=times(12,i=>{
   const x=58+41*i,c=l[i]===k?gold:sky;
   return chit(x,22,39,35,'16.'+l[i],c,.14,14)+
   L(x+19.5,60,x+19.5,81,c,l[i]===k?3:1)+chit(x,84,39,35,v[i],l[i]===k?gold:mint,.14,15)
 });
 body+=tx(51,45,'Mục',sub,14,'end')+tx(51,107,'Bước',sub,14,'end')+tx(280,154,'Mục 16.'+k+'   ·   '+(k===13?'chuyển về xác minh':'nhãn bước '+v[k-2]),ink,16,'middle',650);
 return [range('k','Số sau 16.',k,2,13),svg(176,body,'Các mục 16.2 đến 16.13 lần lượt có nhãn '+v.join(', ')+'. Đang chọn mục 16.'+k+'.'),st(['Số mục đã qua',k-1],['Nhãn đã gặp',Math.min(k-1,11)],['Nhãn hiện tại',v[k-2]]),k===2?'Mục 16.2 mang bước 1. Thử sang cột liền kề.':k===3?'Mục kế tiếp mang nhãn 3. Không tự thêm nội dung cho một nhãn vắng mặt.':k===13?'Đến cột thứ mười hai vẫn chỉ có mười một nhãn vì 16.13 không đề bước.':'Từ 16.3 đến 16.12, số sau dấu chấm trùng nhãn. Số thứ tự trong dãy đã xét vẫn nhỏ hơn một.']
},'Đọc tiêu đề · Handbook tr. 159–163')
M(16,3,'nap-khi-mo','Một bản ghi mới, hai phiên đang giữ gì?','Thay đổi quy định sau khi P mở. Phiên Q mở sau và đọc bản vừa ghi. Thử cả khi hai mã có số ảnh bằng nhau.',({a,b,pick,other})=>{
 let v=b?5:7,t=a?'Trong':'Ngoài';
 return [pick(['Chưa sửa','Đã đổi thành Trong'])+other(['B có 7','B có 5']),rr([['Phiên',['P cũ','Q mới'],sub],['Giữ',['Ngoài',t],sky],['Chọn',['B',a?'A':'B'],(_,i)=>i&&a?gold:mint],['Ảnh',[v,a?5:v],mint]]),st(['Bản ghi',t],['Hai mã',a?'Khác':'Trùng'],['Hai tổng',a&&!b?'Khác':'Trùng']),a?(b?'Cả hai tổng đều là 5 nhưng hai mã khác nhau. Cần kiểm từng phiên đang giữ điều kiện gì.':'P vẫn giữ nhãn đã nhận khi mở. Sửa tài liệu chưa thay đổi điều kiện trong P.'):'Hai phiên cùng lấy Ngoài nên giữ B. Trong mô hình này, mỗi phiên chỉ nạp quy định một lần lúc mở.']
})
M(16,4,'dau-nhac','Màu của dấu nhắc cho biết gì?','Giữ nguyên tên cần tra trong một phiên mới. Đổi riêng màu giao diện và kết quả tra tên.',({a,b,pick,other})=>{
 let c=a?gold:sky,g=b?mint:red;
 let body=box(35,14,490,132,sub,9,.07)+tx(57,44,'Phiên mới',ink,17,'start',650)+
  L(57,55,498,55,line)+tx(66,94,'›',c,28,'start',700)+tx(94,90,'Dấu nhắc '+(a?'màu mới':'màu cũ'),c,16,'start',650)+
  chit(303,67,191,35,b?'Đã thấy tên':'Chưa thấy tên',g)+tx(280,129,'Chưa kiểm chức năng đếm ảnh',sub,15);
 return [pick(['Màu cũ','Màu mới'])+other(['Chưa nhận tên','Nhận tên']),svg(161,body,'Dấu nhắc '+(a?'đổi màu':'màu cũ')+', '+(b?'đã':'chưa')+' nhận tên. Chưa kiểm số ảnh.'),st(['Đổi màu',a?'Có':'Không'],['Nhận tên',b?'Có':'Không'],['Đếm đúng','Chưa thử']),b?'Phiên nhận được tên, nhưng còn cần biết đúng bản và kiểm bằng bảng A, B.':'Chưa thấy tên ở phiên này. Màu sắc không xác nhận tên công cụ đã được nhận diện.']
})
M(16,5,'hai-kho','Một bản có thể đến từ đâu?','Chọn bản Đọc bắt buộc rồi đổi thứ tự hai kho. Mô hình lấy kho đầu tiên có đúng bản và cho phép tìm tiếp.',({a,b,pick,other})=>{
 let want=a+2,n=b?['L','K']:['K','L'],sets=n.map(k=>k==='K'?[2,3]:[3,4]),ok=sets.map(x=>x.includes(want)),j=ok.indexOf(true);
 let r=sets.map((v,i)=>['Kho '+n[i],v.map(x=>'Đọc '+x),(_,k)=>v[k]===want?i===j?mint:gold:sub,(_,k)=>v[k]===want&&i===j]);
 return [pick(['Đọc 2','Đọc 3','Đọc 4'])+other(['Xét K trước','Xét L trước']),rr([...r,['Giữ',['Đọc '+want+' từ '+n[j]],mint]]),st(['Kho có bản',ok.filter(Boolean).length],['Kho chọn',n[j]],['Số kho cần xem',j+1]),a===1?'Cùng Đọc 3, nguồn được chọn có thể thay khi đổi thứ tự. Nhãn phiên bản chưa nói nguồn thực nhận.':'Chỉ một kho có bản '+want+'. Thứ tự có thể làm đổi số nơi phải xét, không làm xuất hiện bản còn thiếu.','Gạch dưới kho được chọn. Hai kho giả đều đã biết danh sách, còn trong một phiên cụ thể cần xem hồ sơ thực nhận và các ràng buộc khác.']
})
M(16,6,'lay-dau','Có đang chọn nhãn hay chỉ lấy dòng đầu?','Đảo nguyên hàng trước. Sau đó thử đổi riêng nhãn, giữ số theo mã. So hai cách chọn trên cùng bảng.',({a,b,pick,other})=>{
 let ids=a?['B','A']:['A','B'],lab=ids.map(x=>(x==='A')!==!!b?'Trong':'Ngoài'),v=ids.map(x=>x==='A'?5:7),j=lab.indexOf('Trong');
 return [pick(['A trước','B trước'])+other(['Nhãn gốc','Đảo riêng nhãn']),rr([['Mã',ids,sky],['Nhãn',lab,(_,i)=>j===i?mint:sub],['Ảnh',v,sub],['Lấy đầu',['Giữ','—'],gold],['Lọc',ids.map((_,i)=>i===j?'Giữ':'—'),mint]]),st(['Hàng đầu',ids[0]+' · '+v[0]],['Lọc Trong',ids[j]+' · '+v[j]],['Hai cách',j?'Khác':'Giống']),j?'Hai cách chọn đã cho hai mã và hai tổng khác nhau. Chỉ cách đọc nhãn theo đúng yêu cầu.':'Hai cách tình cờ trùng. Thử một thay đổi duy nhất để buộc hai cách bộc lộ khác biệt.']
})
M(16,7,'ghi-dau','Một dấu xác nhận đang đếm gì?','Giữ bốn yêu cầu. Mở kết quả thử sạch rồi đối chiếu với chữ dùng để đặt tên cho từng hàng.',({a,pick})=>{
 let flags=[1,0,0,0],v=a?flags:['?','?','?','?'];
 return [pick(['Chỉ sổ yêu cầu','Kèm thử sạch']),rr([['Việc',moc16,sub],['Yêu cầu',[1,1,1,1],gold],['Khớp',v,k=>k==='?'?sub:k?mint:red]]),st(['Yêu cầu','4/4'],['Đã biết khớp',a?'1/4':'Chưa rõ'],['Hỏi trước',a?'Chọn':'Cần thử']),a?'Số 0 ở dòng Khớp là không đạt đối chiếu, không phải giá trị đầu ra. Cũng chưa thể cộng thành ba nguyên nhân lỗi.':'Dòng yêu cầu xác nhận bốn việc được đề nghị. Các ô chưa xem cần giữ dấu hỏi.']
})
M(16,8,'so-nguyen','Năm hay sáu ký tự?','Chấm cuối biểu thị một dấu cách. Chọn nhãn thật của A rồi chọn chuỗi hỏi. B luôn mang nhãn Ngoài.',({a,b,pick,other})=>{
 let x='Trong'+(a?'·':''),q='Trong'+(b?'·':''),ok=x===q;
 return [pick(['A ghi Trong','A ghi Trong·'])+other(['Hỏi Trong','Hỏi Trong·']),rr([['Vị trí',seq(6),sub],['A',[...x,...(a?[]:['—'])],(_,i)=>i<5?sky:a?gold:sub],['Hỏi',[...q,...(b?[]:['—'])],(_,i)=>i<5?sky:b?gold:sub],['Khớp',arr(6,i=>i===5?ok?a?'Có':'Đều vắng':'Không':'Có'),(_,i)=>i===5&&!ok?red:mint]]),st(['Độ dài A',x.length],['Độ dài hỏi',q.length],['Kết quả',ok?'A · 5 ảnh':'Rỗng · 0']),ok?(a?'Hai chuỗi có thể khớp vì cùng có thêm dấu cách. Dù cho đúng 5 ảnh, cả hai đều lệch so với nhãn chuẩn năm chữ.':'Đây là cặp đúng cả chuỗi chuẩn lẫn kết quả. Không có ký tự thứ sáu.'):'Năm chữ đầu giống hệt, vị trí thứ sáu chỉ một bên có dấu cách. Bộ so nguyên văn không giữ hàng nào.','Thử đoán trước kết quả khi đổi cả hai chuỗi cùng lúc. Muốn xác minh lỗi ở bên nào, cần có chuỗi chuẩn độc lập.']
})
M(16,9,'khong-anh','Số 0 này từ đâu tới?','Vùng hiển thị đều cho thấy 0. Đọc dấu vết về số hàng, lần tính và mẫu số trước khi chép kết quả.',({a,pick})=>{
 const x=[['Rỗng',0,'Đã tính','0'],['A',1,'Đã tính','0'],['?', '?','Chưa tính','?']][a];
 return [pick(['Không có hàng','A có 0 ảnh','Số cũ còn trên màn hình']),rr([['Dấu',['Mã','Hàng','Lượt mới','Tổng mới'],sub],['Thấy',x,a===2?gold:sky],['Hiển thị',['0 ảnh'],ink]]),st(['Số hàng',x[1]],['Tổng mới',x[3]],['Trung bình',a===1?'0':a===2?'Chưa biết':'Không có']),['Quy ước bộ cộng cho tập rỗng là 0. Trung bình cần chia cho số hàng, ở đây không có mẫu số dương.','Một hàng đã được đo và có 0 ảnh. Tổng lẫn trung bình đều bằng 0.','Chưa có kết quả mới để chép vào sổ. Số cũ không xác nhận cả việc đã cộng lẫn số hàng lần này.'][a]]
})
M(16,10,'phieu-cuoi','Tìm chỗ đầu tiên cần đối chiếu lại','Chỉ nhìn dòng in có thể bỏ sót một phép chọn sai. Dò cả bốn mốc trên từng phiếu giả định.',({a,pick})=>{
 const v=[goc16,trong16,['A và B','A','5','7 ảnh'],['A và B','B','7','5 ảnh']][a],same=v.map((x,i)=>x===goc16[i]),j=same.indexOf(false);
 return [pick(['Đúng dự báo','Chọn rỗng','In sai','In tình cờ khớp']),phieu16(v),st(['Khớp',same.filter(Boolean).length+'/4'],['Lệch đầu',j<0?'Không':moc16[j]],['Phiếu',v[3]]),['Đã khớp các mốc ghi ở đây. Còn cần kiểm riêng trường hợp một hàng có 0 ảnh.','Từ mốc chọn đã vắng A. Tìm điều kiện chọn trước khi quy lỗi cho bước cộng.','Dữ liệu ngay trước lúc in đúng 5. Tìm bằng chứng về phiên và số đã chuyển sang phiếu.','B bị giữ thay A. Tổng 7 phù hợp với hàng B nhưng bản in 5 lại tình cờ đúng dự báo. Chỉ kiểm phiếu sẽ bỏ sót cả hai chỗ lệch.'][a]]
})

})();

;(()=>{
const tap17=['A','B','C'],old17=[3,4,8];
function anh17(ds=old17,ls=tap17){
 const x=i=>64+(i+.5)*397/ds.length,y=v=>175-12*v,m=avg(ds);
 let body=L(62,175,464,175,sub,1.5)+L(62,30,62,175,sub,1.5)+tx(19,17,'Ảnh',sub,14)+
   times(5,i=>small(48,y(i*3)+5,i*3,sub,'end')+L(60,y(i*3),464,y(i*3),line,1,'3 4'));
 body+=ds.map((v,i)=>times(v,j=>dot(x(i),y(j+.5),4.6,i<2?sky:mint))+tx(x(i),197,ls[i]+' · '+v,ink,15,'middle',650)).join('');
 body+=times(ds.length,i=>L(x(i)-175/ds.length,y(m),x(i)-7,y(m),gold,2,'8 5')+L(x(i)+7,y(m),x(i)+175/ds.length,y(m),gold,2,'8 5'))+tx(506,y(m)+5,nf(m),gold,18,'middle',700)+small(506,y(m)+27,'TB',gold);
 return svg(215,body,ls.map((x,i)=>x+' có '+ds[i]+' ảnh').join(', ')+'. Trung bình '+nf(m)+' ảnh trên tập.')
}
covers[17]=()=>anh17();
M(17,1,'dau-cham','Chia đều mười lăm chấm cho bao nhiêu tập?','Mỗi chấm là một ảnh đủ chú thích. Thử chia đều bằng tay, sau đó tách tập C thành hai tập riêng.',({a,pick})=>{
 let v=[old17,[5,5,5],[3,4,2,6]][a],ls=a===2?['A','B','C1','C2']:tap17;
 return [pick(['Bản đầu','Chia đều để hiểu','Tách C']),anh17(v,ls),st(['Ảnh',sum(v)],['Tập',v.length],['Ảnh mỗi tập',nf(avg(v))]),['Đường ngang màu vàng ở mức 5 ảnh một tập. C có nhiều hơn mức này ba ảnh.','Hai chấm sang A và một chấm sang B. Đây là hình dung phép chia đều, không mô tả việc di chuyển ảnh thật.','Hai cộng sáu vẫn bằng tám. Chia cùng tổng cho bốn tập thay vì ba nên trung bình giảm.'][a]]
})
M(17,2,'tang-o-dau','Thêm ảnh hay thêm một tập mới?','Tăng số của C khi giữ ba tập. Sau đó đưa C về 8 và thử thêm tập D chỉ có 3 ảnh.',({s,a,pick})=>{
 const k=s.k??8,v=[3,4,k,...(a?[3]:[])],m=avg(v);
 return [pick(['Chỉ A B C','Thêm D có 3'])+range('k','Ảnh của C',k,8,11),anh17(v,a?['A','B','C','D']:tap17),st(['Tổng',sum(v)],['Trung bình',nf(m,3)],['So với 5',sign(m-5,3)]),a?'Cùng mức C, thêm D làm tăng tổng nhưng giảm trung bình vì D thấp hơn trung bình ba tập đầu. Mẫu số bây giờ là bốn.':'Mỗi ảnh thêm vào C làm mức trung bình tăng một phần ba. Chênh trung bình so với lúc đầu là ('+k+' − 8) chia 3.','Số in trên đường trung bình làm tròn đến hai chữ số sau dấu phẩy. Dùng tổng và số tập nếu cần tính tiếp.']
})
M(17,3,'vi-tri-na','Vị trí thứ ba còn đó dù thiếu số','Thử bỏ qua vị trí chưa có giá trị rồi thay bằng một số 0 đã đo. Gạch dưới các số thực sự được dùng để chia.',({a,pick})=>{
 const v=[[3,4,8],[3,4,'NA'],[3,4,'NA'],[3,4,0]][a],use=a===1?[]:v.filter(x=>x!=='NA');
 return [pick(['Đủ ba số','Có NA','Bỏ NA khi tính','C có 0']),rr([['Tên',tap17,sub],['Vectơ',v,x=>x==='NA'?gold:sky,(_,i)=>i<use.length],['Tính',[use.length?sum(use)+' chia '+use.length:'Chưa đủ số theo cách mặc định'],use.length?mint:sub]]),st(['Độ dài',v.length],['Đã biết',v.filter(x=>x!=='NA').length],['Trung bình',use.length?nf(avg(use),3):'NA']),['Ba vị trí, ba giá trị, mức trung bình 5.','Vẫn ba vị trí. Trung bình mặc định của vectơ số có NA chưa cho một số xác định.','3,5 là trung bình hai tập đã biết. Chưa xác định trung bình cả ba tập.','Số 0 tham gia với tư cách một số đã đo. Bảy chia ba nhỏ hơn bảy chia hai.'][a]]
})
M(17,4,'dong-tu','Mỗi động từ trả lại bảng nào?','Mỗi lần chọn đều bắt đầu từ bảng ba hàng, ba cột. Đếm lại số hàng và tìm xem mã tập còn ở đâu.',({a,pick})=>{
 const goc=[['A',3,'Sáng'],['B',4,'Sáng'],['C',8,'Chiều']],h=['Mã','Ảnh','Buổi'];
 let data=[goc,goc.slice(1),goc.map(r=>r.slice(0,2)),[...goc].reverse(),goc.map(r=>[...r,sign(r[1]-5)]),[[avg(old17)]]][a];
 let cols=a===2?h.slice(0,2):a===4?[...h,'Lệch']:a===5?['Ảnh trung bình trên một tập']:h;
 let r=[['Trường',cols,sub],...data.map((v,i)=>['Hàng '+(i+1),v,(_,j)=>a===4&&j===3?gold:a===5?mint:sky])];
 return [pick(['Gốc','filter','select','arrange','mutate','summarize']),rr(r),st(['Hàng',data.length],['Cột',cols.length],['Đơn vị hàng',a===5?'Cả bảng':'Một tập']),['Mã, số ảnh và buổi đi cùng nhau. Bây giờ chọn một việc để xem kết quả riêng.','Giữ B và C vì có ít nhất bốn ảnh. Cả ba cột theo hai hàng còn lại.','Bỏ cột khu, còn đủ ba mã.','Sắp theo số ảnh giảm dần. Khu Chiều phải đi cùng C lên hàng đầu.','Thêm một cột bằng số ảnh trừ 5. Cộng ba độ lệch được 0.','Gộp toàn bảng không chia nhóm. Số 5 mô tả cả ba tập và hàng duy nhất không có mã riêng.'][a]]
},'Động từ tr. 167 · Bảng ảnh do BioAtlas đặt')
M(17,5,'bien-bon','Ai đứng đúng ngưỡng?','Đổi điều kiện giữ hàng. Dò từng tập ở cả hai phía của mốc và tính lại trung bình các tập được giữ.',({a,s,pick})=>{
 let k=s.k??4,v=old17.map(x=>a?x>k:x>=k),ds=old17.filter((_,i)=>v[i]);
 return [pick(['Từ mốc trở lên','Lớn hơn mốc'])+range('k','Mốc',k,3,8,1,' ảnh'),rr([['Tập',tap17,sub],['Ảnh',old17,(x,i)=>x===k?gold:v[i]?mint:sub],['Giữ',v.map(x=>x?'Đúng':'Sai'),(_,i)=>v[i]?mint:red],['Mốc',[a?'Trên '+k:'Từ '+k],sky]]),st(['Tập giữ',ds.length],['Trung bình',ds.length?nf(avg(ds),3):'Không có']),ds.length?(old17.includes(k)?'Có tập đúng bằng '+k+' ảnh. Tập đó '+(a?'bị loại khi buộc lớn hơn.':'được giữ vì điều kiện gồm cả mốc.'):'Không có tập đúng mốc. Hai điều kiện cho cùng kết quả khi dùng dữ kiện này.'):'Không có tập nào trên tám ảnh. Mẫu số bằng 0 nên không ghi trung bình là 0.']
})
M(17,6,'lap-lai','Dãy ngắn ghép tới đâu?','Chọn mức cộng chung hoặc chu kỳ hai số. Thử đổi ba tập thành bốn tập, giữ thứ tự.',({a,b,pick,other})=>{
 let v=b?[3,4,8,11]:old17,y=a?[1,2]:[1],repeat=v.map((_,i)=>y[i%y.length]),z=v.map((x,i)=>x+repeat[i]),warn=v.length%y.length!==0;
 return [pick(['Cộng 1','Cộng dãy 1 rồi 2'])+other(['Ba tập','Thêm D có 11']),rr([['x',v,sky],['Cộng',repeat,(_,i)=>i>=y.length?gold:sub,(_,i)=>i>=y.length],['Kết quả',z,mint]]),st(['Dài',v.length],['Ngắn',y.length],['Cảnh báo lặp',warn?'Có':'Không']),warn?'Ba không chia hết cho hai. Giá trị thứ nhất của dãy ngắn được dùng lại ở cột thứ ba.':a?'Bốn chia hết cho hai. Không có cảnh báo độ dài, dù vị trí ba và bốn đều dùng lại số.':'Một giá trị chung được dùng ở mọi vị trí. Thử làm dãy ngắn dài thêm một phần tử.','Ô gạch dưới là vị trí phải quay lại đầu dãy ngắn. Quy tắc đang xét là cộng hai vectơ số thông thường trong R.']
})
M(17,7,'dau-vet','Dòng chữ thuộc về phần nào?','Tìm bằng chứng về bản R trong hình của sách. Chọn một vùng để xem điều gì có thể biết từ vùng đó.',({a,pick})=>{
 let names=['Tệp đang soạn','R Console','Giao diện'],txt=['Mã đã viết','R 3.3.2','RStudio'],body=times(3,i=>{let x=12+180*i,c=a===i?mint:sub;return box(x,15,171,107,c,8,a===i?.16:.06)+tx(x+85,45,names[i],c,15,'middle',650)+tx(x+85,82,txt[i],ink,17,'middle',650)+(i===1?small(x+85,107,'2016-10-31',c):'')});
 body+=tx(280,153,['Nội dung muốn tính','Bản R trong Console','Ứng dụng bao quanh'][a],mint,16,'middle',650);
 return [pick(names),svg(174,body,'Chú ý '+names[a]+'. '+txt[a]+'.'),st(['Vùng',names[a]],['Đọc được bản R ở đây',a===1?'Có':'Chưa']),['Có nội dung mã chưa cho biết phiên nào đã đánh giá nó.','3.3.2 và ngày ở gần đó đi cùng R. Không suy ra ngày chụp màn hình hoặc bản RStudio.','RStudio tổ chức các vùng làm việc. Tên ứng dụng chưa xác định chương trình R được giao tính.'][a]]
},'Đọc thông tin phiên · Handbook tr. 169')
M(17,8,'bon-vung','Một số đổi, số kia có tự đổi theo?','So tên ở tệp với tên đối tượng trong phiên. Từ hình sách, thử đổi riêng b ở Console rồi tính lại a.',({a,pick})=>{
 let b=a?12:10,v=a===2?24:20;
 let body=times(4,i=>{let x=11+272*(i%2),y=6+98*Math.floor(i/2),c=i===1?mint:i===2?gold:sky;
  let t=[['Tệp','b ← 10','a ← 2 × b'],['Đối tượng','a     '+v,'b     '+b],['Console',a?'b ← 12':'Đã tính từ tệp',a===2?'a ← 2 × b':''],['Tệp, hình, trợ giúp','Chưa xét hình','']][i];
  return box(x,y,264,91,c,8,.09)+tx(x+19,y+24,t[0],c,15,'start',650)+tx(x+19,y+52,t[1],ink,16,'start',600)+tx(x+19,y+76,t[2],ink,16,'start',600)
 });
 return [pick(['Theo sách','Chỉ đổi b','Tính lại a']),svg(202,body,'Tệp gốc đặt b là 10 rồi tính a. Phiên hiện có a bằng '+v+', b bằng '+b+'.'),st(['a',v],['b',b],['2 lần b',2*b]),a===1?'Giá trị a vẫn là 20, kết quả của lần tính trước. Đổi b không tự gửi lại dòng đã tạo a.':a===2?'Lần tính mới đọc b bằng 12 nên a thành 24. Tệp góc trái vẫn giữ b bằng 10.':'Tệp viết b trước a. Danh sách đối tượng hiển thị a trước b, vì vậy cần đối chiếu theo tên.']
},'Sơ đồ theo tr. 168–169 · Đổi b là giả định')
M(17,9,'luu-va-tinh','Hai nơi cùng có một số cuối','Từ bản đầu, chọn nội dung đã lưu và trạng thái hiện tại của x. So với một phiên sạch chỉ đọc lại tệp.',({a,b,pick,other})=>{
 let file=a?11:8,live=b?11:8;
 let row17=(t,v,c)=>[t,[3,4,v,(7+v)/3],c,(_,i)=>i===2];
 return [pick(['Tệp lưu 8','Tệp lưu 11'])+other(['x giữ 8','x giữ 11']),rr([['Mốc',['A','B','C','TB'],sub],row17('Hiện tại',live,sky),row17('Từ tệp',file,mint)]),st(['TB phiên',(live+7)/3],['TB làm lại',(file+7)/3],['Khớp',live===file?'Có':'Không']),a===b?'Hai nơi cùng giữ C bằng '+file+'. Chỉ khi C bằng 11 thì cả hai mới phản ánh lần sửa mong muốn.':a?'Tệp đã có số mới nhưng x vẫn cũ. Tính lại trên x cũ cho 5. Đọc cả hai dòng từ tệp trong phiên sạch mới có 6.':'Số 11 chỉ có ở phiên làm việc. Từ tệp cũ, phiên sạch sẽ tạo x với C bằng 8.']
})
M(17,10,'bang-cot','Số hai đang đếm gì?','Giữ hai giá trị 1 và 2. Từ bảng trong sách, thử đặt chúng trong cùng một cột của một bảng khác.',({a,pick})=>{
 const col=a?1:2,m=a?2:1,body=times(col,j=>{let w=400/col,x=80+w*j;return chit(x,8,w-6,33,a?'giá trị':'ab'[j],sky)+times(m,i=>chit(x,48+40*i,w-6,34,j+i+1,mint))})+tx(280,155,'typeof và mode cùng trả list   ·   lớp data.frame',sub,15);
 return [pick(['Bảng trong sách','Đặt dọc một cột']),svg(175,body,m+' hàng, '+col+' cột trong một data.frame gồm hai giá trị.'),st(['nrow',m],['ncol',col],['length',col]),a?'Hai quan sát ở một cột. Danh sách bên trong chỉ có một thành phần nên length cho 1.':'Một hàng, hai cột a và b. length đếm số cột của data.frame này, khác với số hàng.']
},'Bảng x tr. 169–170 · Đặt dọc là ví dụ mới')
M(17,11,'kieu-chung','Khi trong dãy xuất hiện một chuỗi','Đặt ngoặc kép quanh số 8 rồi quan sát cả ba phần tử của vectơ do c tạo ra.',({a,pick})=>{
 const v=a?[3,4,'"8"']:old17,z=a?['"3"','"4"','"8"']:old17;
 return [pick(['Ba số','Phần tử cuối là chữ']),rr([['Đưa vào',v,(_,i)=>i===2&&a?gold:sub],['Vectơ',z,a?gold:sky],['Kiểu',[a?'character':'double'],ink]]),st(['Độ dài',3],['mean',a?'NA':5],['Cảnh báo',a?'Có':'Không']),a?'Vectơ thường nhận một kiểu chung là ký tự. Cả 3 và 4 thành chữ. Cảnh báo khi hỏi trung bình gợi kiểm lại kiểu, không đủ nói thiếu số đo.':'Các số viết theo cách thông thường trong ví dụ R này có kiểu double. Ba giá trị có thể cộng và chia.']
})
M(17,12,'ghep-ma','Cùng tăng ba nhưng ở đâu?','So phiên bản đổi đúng C với bản đổi nhầm B. Sau đó thử đọc một bản mới đổi thứ tự rồi xếp lại theo mã.',({a,pick})=>{
 const now=[[3,4,11],[3,7,8],[11,3,4],[3,4,11]][a],ls=a===2?['C','A','B']:tap17,d=now.map((v,i)=>v-old17[i]),keys=ls.map((v,i)=>v===tap17[i]);
 const val=(v,l)=>v.map((x,i)=>l[i]+' · '+x);
 return [pick(['Đổi C','Đổi nhầm B','Lệch thứ tự','Xếp lại theo mã']),rr([['Cũ',val(old17,tap17),sub],[a===3?'Đã xếp':'Mới',val(now,ls),(_,i)=>keys[i]?sky:red],['Hiệu',d.map(x=>sign(x)),(_,i)=>keys[i]?d[i]?gold:mint:red]]),st(['TB mới',avg(now)],['Tổng hiệu',sum(d)],['Cặp cùng mã',keys.filter(Boolean).length+'/3']),['Hiệu 0, 0, +3 khớp yêu cầu ban đầu. Kiểm tiếp bằng một bản sửa nhầm.','Trung bình vẫn bằng 6 nhưng phần tăng thuộc B. Cần giữ cả ba hiệu để kiểm.','Đang trừ theo vị trí. Mọi cặp đều khác mã, tổng hiệu vẫn là 3. Không dùng từng hiệu này để diễn giải thay đổi theo tập.','Khi đã biết mỗi mã đúng một lần ở mỗi bảng, xếp C, A, B về A, B, C khôi phục các cặp cần so.'][a]]
})

})();

;(()=>{
// BS-140 · giá trị ở từng thời điểm, chỉ mô phỏng trong bộ nhớ
function desks140(q){
 return svg(183, [6.5,7.5].map((u,i)=>{
 let x=15+273*i,c=q>=u?mint:red;
 return box(x,10,255,161,sky,8,.08)+box(x,10,255,32,sky,8,.14)+times(3,j=>dot(x+16+j*13,26,3.4,[red,gold,mint][j]))+tx(x+151,32,'Bàn '+(i?'B':'A'),sky,16)+tx(x+127,72,'Mốc '+nf(u),ink,17,'middle',630)+L(x+22,101,x+233,101,sub,2)+L(x+22+211*u/10,90,x+22+211*u/10,110,gold,2)+dot(x+22+211*q/10,101,7,c)+tx(x+127,146,nf(q)+' · '+(q>=u?'Đạt':'Chưa đạt'),c,17,'middle',650);
 }).join(''),'Điểm '+nf(q)+' so mốc 6,5 và 7,5. '+(q>=6.5?'A đạt. ':'A chưa đạt. ')+(q>=7.5?'B đạt.':'B chưa đạt.'));
}
covers[140]=()=>desks140(7);
M(140,1,'hai-ban','Đặt cùng một điểm vào hai phiên','Kéo điểm qua hai vạch mốc. Mỗi đoạn thẳng đi từ 0 tới 10. Đúng bằng mốc vẫn được nhận.',({s})=>{
 let k=s.k??7,m=k>=6.5&&k<7.5;
 return [range('k','Điểm đem xét',k,0,10,.5),desks140(k),st(['Điểm',nf(k)],['Hai quyết định',m?'Khác':'Giống']),m?'Điểm nằm từ 6,5 tới dưới 7,5. Hai bàn áp dụng cùng cách so nhưng khác mốc.':k<6.5?'Điểm thấp hơn cả hai mốc, chưa phân biệt được phiên.':'Cùng đạt không chứng minh hai bàn giữ cùng giá trị.'];
});
M(140,2,'doc-luc-nao','Bản lưu đi tới bàn nào?','Gạt giờ trên tờ lịch. So bàn chỉ đọc lúc mở và bàn hỏi lại tờ chung ở mỗi lần xét.',({s,a,pick})=>{
 let h=s.k??11,stored=h<9?6.5:7.5,A=a?stored:6.5,B=h>=10?7.5:null;
 let stamps=['Mở A','Lưu mới','Mở B','Xét 7'];
 let body=times(4,i=>{
 let x=70+140*i,c=i+8===h?gold:i+8<h?mint:sub;
 return (i?L(x-130,45,x-10,45,line,2):'')+dot(x,45,8,c)+small(x,23,(i+8)+' giờ',c)+small(x,75,stamps[i],c);
 })+times(3,i=>{
 let q=[stored,A,B][i];
 return chit(16+183*i,103,161,44,['Tờ chung','A','B'][i]+' · '+(q===null?'Chưa mở':nf(q)),[gold,mint,sky][i]);
 })+small(280,175,a?'Giả sử luôn hỏi tờ chung khi xét':'Chỉ nhận lúc mở');
 return [pick(['Đọc lúc mở','Hỏi trước mỗi lượt'])+range('k','Giờ quan sát',h,8,11),svg(195,body,h+' giờ. Tờ '+nf(stored)+', A '+nf(A)+', B '+(B===null?'chưa mở':nf(B))),st(['Nếu A xét 7',A<=7?'Đạt':'Chưa đạt'],['Nếu B xét 7',B===null?'Chưa mở':'Chưa đạt']),h<9?'Chưa thay tờ chung. Hai cách đều cho A mốc 6,5.':a?'Nếu xét ngay, A sẽ hỏi lại và dùng 7,5.':'Bản lưu đã là 7,5 nhưng A còn giữ 6,5.'];
});
M(140,3,'tep-dau','Gặp tệp nào trước?','Theo thứ tự ba ứng viên của ví dụ đăng nhập. Lần cuối so với một lối vào khác.',({a,pick})=>{
 let labels=['.bash_profile','.bash_login','.profile'],j=a===3?-1:a;
 let body=note(j<0?'Tương tác không đăng nhập':'Đăng nhập · chỉ xét tệp cá nhân')+times(3,i=>{
 let c=i===j?mint:j>=0&&i<j?red:sub;
 return chit(15+i*182,49,166,44,labels[i],c)+small(98+i*182,119,i===j?'Chọn':i<j?'Không đọc được':'Chưa xét',c);
 })+chit(185,144,190,37,j<0?'.bashrc':'Dừng ở tệp chọn',j<0?mint:sky);
 return [pick(['Cả ba có','Bỏ tệp đầu','Chỉ tệp ba','Lối khác']),svg(199,body,j<0?'Lối khác thường xét .bashrc':'Chọn '+labels[j]),st(['Tệp đăng nhập đã xét',j+1],['Vị trí được chọn',j<0?'Lối khác':j+1]),j<0?'Ví dụ tương tác không đăng nhập thường có điểm vào cá nhân khác.':'Đã gặp tệp đầu đọc được. Chưa giả sử nó dẫn tiếp đến bất kỳ tệp nào khác.','Hình giả định Bash thông thường và tệp cá nhân trong phạm vi bài. Cách gọi khác có thể làm thay đổi đường đi.'];
});
M(140,4,'tro-ve','Đọc R xong rồi sao?','Đi theo các mũi tên. Thử đổi giá trị trên R và quan sát đoạn có đặt lại mốc sau khi trở về P.',({a,s,pick})=>{
 let m=s.k??7.5,start=a!==1,read=a!==3,v=[m,m,6,6.5][a],ds=[start?'P · 6,5':'Bỏ qua P',read?'R · '+nf(m):'Bỏ qua R',a===2?'P · 6':'Không đặt lại'];
 let body=note('R lưu '+nf(m)) + times(3,i=>{
 let c=[start?gold:sub,read?mint:sub,a===2?sky:sub][i],x=15+185*i;
 return (i?edge([x-34,82],[x-4,82],sub,2,1):'')+chit(x,59,147,46,ds[i],c);
 })+tx(280,151,'Kết thúc · '+nf(v),ink,18,'middle',650);
 return [pick(['P qua R','Chỉ R','P đặt lại','P bỏ qua R'])+range('k','Số trên R',m,5,9,.5),svg(176,body,ds.join(' rồi ')+'. Mốc cuối '+nf(v)),st(['Đã đọc R',read?'Có':'Không'],['Mốc cuối',nf(v)]),['P nhận giá trị của R và không còn chỉ dẫn thay mốc.','Lối trực tiếp đến R giữ số đang lưu ở đó.','Đã đọc R, rồi P đặt lại 6. Đổi R không làm đổi mốc cuối ở lối này.','Điều kiện đọc R không thỏa. Số ban đầu của P còn nguyên.'][a]];
});
M(140,5,'doc-lap','Một tờ được đọc mấy lần?','Mỗi lần đặt lại mốc thành 7,5 và thêm Mới ở đầu. Hãy đếm cả mục lặp.',({s})=>{
 let k=s.k??1,ls=Array(k).fill('Mới').concat(['Trực','Kho']);
 return [range('k','Số lần đọc',k,0,4),svg(208,row(30,'Lượt',seq(k+1,0),sub)+row(72,'Mốc',seq(k+1,0).map(i=>i?'7,5':'6,5'),gold)+L(26,106,534,106,line,1.4)+small(280,132,'Toàn danh sách sau lượt '+k)+row(169,'Nơi hỏi',ls,v=>v==='Mới'?mint:sky),'Mốc '+(k?'7,5':'6,5')+'. Nơi hỏi sau lượt '+k+' là '+ls.join(', ')),st(['Mốc cuối',k?'7,5':'6,5'],['Số mục',ls.length],['Mục khác',uniq(ls).length,sky]),k>1?'Đặt lại cùng số giữ nguyên mốc, còn danh sách tiếp tục dài thêm. Hàng cuối ghi toàn bộ nơi hỏi ở thời điểm cuối.':k?'Cả mốc lẫn danh sách đều vừa thay đổi.':'Ban đầu có hai nơi và mốc 6,5.'];
});
M(140,6,'mau','Màu khác có buộc mốc khác?','Đổi riêng cách hiển thị và mốc của cửa sổ bên phải. Hãy xét điểm 7 ở mỗi bên.',({a,b,pick,other})=>{
 let body=times(2,i=>{
 let x=16+i*273,c=i&&a?mint:gold,u=i&&b?7.5:6.5;
 return box(x,13,251,126,c,8,.13)+L(x+15,52,x+236,52,c,1.5)+tx(x+20,39,'$ ▮',c,18,'start')+tx(x+128,83,'Mốc '+nf(u),ink,16)+tx(x+128,115,u>7?'7 chưa đạt':'7 đạt',ink,17,'middle',650);
 });
 return [pick(['Cùng màu','Đổi màu phải'])+other(['Cùng mốc','Đổi mốc phải']),svg(155,body,(a?'Khác màu':'Cùng màu')+(b?', hai mốc khác nhau':', cùng mốc 6,5')),st(['Dấu nhắc',a?'Khác màu':'Giống màu'],['Quyết định',b?'Khác':'Giống']),b?'Kết quả khác do đổi mốc. Dấu nhắc có thể trông hệt nhau.':'Hai mốc cùng 6,5. Đổi màu không làm thay đổi điều kiện so.'];
});
M(140,7,'o-lenh','Chữ trên ô và giá trị còn nhớ','Bắt đầu khi ô đã chạy với mốc 6,5. Theo từng mốc sửa, chạy phần so, rồi mới thực hiện lại ô gán.',({s})=>{
 let step=s.k??2,saved=step?7.5:6.5,memory=step>=3?7.5:6.5,out=step===4?'Sai':'Đúng';
 let body=note(['Gán và xét 7','Sửa ô đặt mốc','Chạy lại phép so','Chạy ô đặt mốc','Chạy lại phép so'][step])+times(5,i=>dot(110+85*i,53,6,i===step?gold:i<step?mint:line))+times(3,i=>chit(18+i*181,82,163,42,['Ô lưu · '+nf(saved),'Nhớ · '+nf(memory),'Đã in · '+out][i],[gold,mint,sky][i]))+small(280,156,'Điều kiện · điểm 7 từ mốc trở lên');
 return [range('k','Bước trong sổ',step,0,4),svg(175,body,'Ô lưu '+nf(saved)+', bộ nhớ '+nf(memory)+', câu đã in '+out),st(['Nếu so ngay',memory>7?'Sai':'Đúng'],['Lần in gần nhất',out]),['Cả chữ và bộ nhớ cùng 6,5.','Mới sửa phần chữ, bộ nhớ vẫn ở lần chạy cũ.','Phép so vẫn đọc 6,5 nên còn đúng.','Bộ nhớ đã đổi nhưng lần in trước chưa cập nhật.','Đến khi thực hiện lại phép so mới có phản hồi sai với mốc 7,5.'][step]];
});
M(140,8,'ten-bien','Từ DANH hay nội dung của DANH?','Tìm quyển tại Kho. Thử giữ nguyên tên biến rồi cho xuất hiện một bàn thật mang tên ấy.',({a,pick})=>{
 let q=a?['Mới','DANH']:['Mới','Trực','Kho'],find=a===2?'DANH':a===1?'Không có':'Kho';
 return [pick(['Dùng giá trị','Ghi chữ DANH','Có bàn tên DANH']),rr([['Giá trị',['Trực','Kho'],sky],['Đã ghi',q,gold],['Tìm thấy',[find],a===1?red:mint]]),st(['Mục tra',q.length],['Còn Kho',a?'Không':'Có']),['Hai mục cũ vẫn xuất hiện phía sau Mới.','DANH chỉ là bốn chữ. Không có nơi nào như vậy trong lượt này.','Bàn có tên DANH tình cờ có một quyển. Việc tìm thấy không chứng minh còn Kho.'][a]];
});
M(140,9,'phien-moi','Một lượt phân xử hai giả thuyết','Đổi lối mở và dữ kiện. Giả thuyết II cho P đặt lại 6,5 sau R, còn I dừng sau R.',({a,s,pick})=>{
 let q=s.k??7,m=[7.5,a?6.5:7.5],v=m.map(z=>q>=z?'Đạt':'Chưa đạt');
 return [pick(['Đi riêng R','Mở theo P'])+range('k','Điểm',q,5,9,.5),rr([['Cách',['I','II'],sub],['Đường',a?['P → R','P → R → P']:['R','R'],sky],['Mốc',m.map(x=>nf(x)),gold],['Điểm '+nf(q),v,u=>u==='Đạt'?mint:red]]),st(['Hai mốc',m[0]===m[1]?'Giống':'Khác'],['Phân biệt',v[0]===v[1]?'Không':'Có']),a?(v[0]!==v[1]?'Điểm đã tách hai dự đoán trong chính lối đang nghi ngờ.':'Đúng lối mở nhưng điểm này chưa tách được hai quy định.'):'Đi riêng R bỏ qua phần khác nhau. Thêm điểm thử vẫn không đủ.'];
});

})();

;(()=>{
// BS-141 · danh sách giả định, không xem hay đổi đường tìm của máy
function shelves141(a){
 let title=['Chỉ hỏi A','Chỉ hỏi B','Chỉ hỏi C','Nhìn cả tủ'][a];
 let body=note(title+' · cần bản 3')+times(3,i=>{
 let x=15+181*i,on=a===3||i===a,c=on?[red,gold,mint][i]:sub;
 return box(x,46,167,107,c,6,on?.14:.04)+box(x+10,56,10,65,c,2,.7)+L(x+7,124,x+160,124,c,2)+tx(x+92,76,'Ngăn '+'ABC'[i],c,15)+tx(x+92,105,'Bản '+(i+1),c,18,'middle',650)+small(x+84,146,['Chưa duyệt','Dùng được','Dùng được'][i],c);
 });
 return svg(174,body,title+'. A có bản 1 chưa duyệt, B có bản 2 và C có bản 3 dùng được. Cần bản 3.');
}
covers[141]=()=>shelves141(3);
M(141,1,'pham-vi','Ba quyển cùng tên','Chỉ được hỏi một ngăn. Đổi ngăn để xét riêng hai điều kiện được dùng và đúng bản.',({a,pick})=>{
 return [pick(['Hỏi A','Hỏi B','Hỏi C']),shelves141(a),st(['Dùng được',a?'Có':'Không'],['Đúng bản 3',a===2?'Có':'Không']),['Lượt này không lấy được quyển dù các ngăn khác có thể đáp ứng.','Ngăn B có quyển hợp lệ nhưng là bản 2. Chỉ hỏi đã tìm được chưa sẽ bỏ qua điều này.','C thỏa cả hai điều kiện trong chuyện ở thư viện.'][a]];
});
M(141,2,'dia-chi','Đi từ đâu trên cây địa chỉ?','Đổi chỗ đứng rồi thay cách viết địa chỉ. Chú ý nhánh nào được đi qua sau dấu gạch chéo đầu tiên.',({a,b,pick,other})=>{
 let j=a&&b?1:0,addr=(j?'/kho':'/tu')+'/C/bang';
 let body=note((a?'C/bang':'/tu/C/bang')+' · đang ở '+(b?'/kho':'/tu'))+chit(18,86,63,38,'/',a?sub:gold)+times(2,i=>{
 let y=67+76*i,c=i===j?mint:sub;
 return (!a||j!==i?edge([82,105],[153,y],c,2,5):'')+chit(155,y-19,96,38,i?'kho':'tu',c)+edge([256,y],[309,y],c,2,2)+chit(316,y-19,60,38,'C',c)+edge([381,y],[433,y],c,2,2)+chit(440,y-19,92,38,'bang',c)+(i===b?L(162,y+24,244,y+24,gold,3):'');
 })+small(280,198,'Gạch dưới nơi đứng · tô sáng đường đã chọn');
 return [pick(['Từ gốc','Tương đối'])+other(['Đứng ở tu','Đứng ở kho']),svg(216,body,'Đang ở '+(b?'/kho':'/tu')+'. Chỉ đến '+addr),st(['Địa chỉ',addr],['Đúng nhánh tu',j?'Không':'Có']),a?'Cùng phần C/bang, đổi nơi đứng dẫn đến một địa chỉ khác trên cây không có liên kết.':'Đã bắt đầu từ gốc. Nơi đang đứng không làm đổi địa chỉ được chỉ.','Cây chỉ biểu diễn địa chỉ giả định. Nó chưa kiểm quyển có ở đó, dùng được hay đúng phiên bản.'];
});
M(141,3,'truoc-khi-do','Có cần dò tên mới?','Ba đường nhận câu hỏi. Chọn cách xử lý trước khi bàn tới ngăn nào đứng đầu.',({a,pick})=>{
 let names=['Chỉ rõ địa chỉ','Trả lời ngay','Tìm tên ngoài'],dest=['Kiểm nơi chỉ','Quy tắc tại bàn','Xét danh sách'];
 let body=chit(10,77,112,40,'Yêu cầu',gold)+times(3,i=>{
 let c=i===a?mint:sub,y=34+i*63;
 return edge([124,97],[184,y],c,2,4)+chit(188,y-20,143,40,names[i],c)+edge([335,y],[377,y],c,2,3)+chit(383,y-20,165,40,dest[i],c);
 });
 return [pick(['Có địa chỉ','Có câu trả lời riêng','Chỉ có tên ngoài']),svg(195,body,names[a]+' dẫn đến '+dest[a]),st(['Dò tên mới',a===2?'Có':'Không'],['Bước kế',dest[a]]),['Kiểm trực tiếp nơi được giao. Thứ tự danh sách không chọn hộ một địa chỉ khác.','Một quy tắc đã giải quyết yêu cầu trước bước tra tên ngoài. Đổi ngăn đầu chưa chắc có tác dụng.','Giả sử không có kết quả nhớ sẵn hay quy tắc riêng. Lúc này mới dùng mô hình dò mới từ đầu.'][a]];
});
function trace141(path,valid){
 let ls=path.split(''),j=ls.findIndex(x=>valid.includes(x)),steps=j<0?ls.length:j+1;
 return {ls,j,steps,found:ls[j]||'Không',used:ls.slice(0,steps).join(' → ')};
}
M(141,4,'ghep-ten','Ghép tên sau từng địa chỉ ngăn','Chọn một thứ tự rồi theo đường ghép tên bang. A chưa duyệt, B và C đều dùng được.',({a,pick})=>{
 let {ls,j,steps,found,used}=trace141(['ABC','ACB','CAB','BCA'][a],'BC');
 let body=note(ls.map(x=>'/tu/'+x).join(':'))+ls.map((x,i)=>{
 let y=65+i*51,c=i===j?mint:i<j?red:sub;
 return small(29,y+5,i+1,c)+chit(51,y-18,89,36,'/tu/'+x,c)+small(159,y+5,'+',c)+chit(177,y-18,72,36,'bang',c)+edge([255,y],[290,y],c,2,1)+chit(296,y-18,143,36,'/tu/'+x+'/bang',c)+small(495,y+5,i===j?'Chọn':i<j?'Đi tiếp':'Chưa xét',c);
 }).join('');
 return [pick(['A B C','A C B','C A B','B C A']),svg(203,body,'Thứ tự '+ls.join(', ')+'. Đã xét '+used+'. Chọn '+found),st(['Số nơi xét',steps],['Đã chọn',found],['Chưa xét',3-steps,sky]),'Đã xét '+used+'. Tên ở '+found+' đủ điều kiện nên các địa chỉ sau đó chỉ được minh họa, chưa cần kiểm trong lượt này.'];
});
M(141,5,'chen-c','Chèn C vào đâu?','Danh sách ban đầu là A rồi B. Chọn vị trí cho C. Thử thêm tình huống A được phép dùng.',({a,b,pick,other})=>{
 let {ls,j,steps,found}=trace141(['CAB','ACB','ABC'][a],b?'ABC':'BC');
 let body=note('Vị trí theo người đọc · A '+(b?'được dùng':'chưa duyệt'))+times(3,i=>{
 let x=101+i*179,c=i===j?mint:i<j?red:sub;
 return small(x,55,i+1,c)+chit(x-71,68,142,40,ls[i]+' · bản '+('ABC'.indexOf(ls[i])+1),c)+(i===a?L(x-60,112,x+60,112,gold,3):'')+small(x,136,i,c);
 })+small(280,164,'Chỉ số trong Python · gạch dưới ngăn mới thêm');
 return [pick(['Chèn đầu','Chèn giữa','Chèn cuối'])+other(['A chưa duyệt','Duyệt cả A']),svg(183,body,'Danh sách '+ls.join(', ')+'. Chọn '+found+' ở chỉ số '+j),st(['Chọn',found],['Lượt dừng',steps],['Chỉ số',j,sky]),found==='C'?'Không có ứng viên hợp lệ nào trước C. Quyển mới đưa vào được dùng.':'Đã gặp '+found+' hợp lệ trước khi đến C. Thêm C mà để sau điểm dừng không thay đổi lựa chọn.'];
});
M(141,6,'doi-dieu-kien','Cùng số ngăn đã xét, cùng kết quả?','Giữ nguyên A B C. A chưa duyệt. Đổi điều kiện của B và C, rồi so dòng kiểm với dòng tình trạng tủ.',({a,b,pick,other})=>{
 let valid=(a?'':'B')+(b?'':'C'),{ls,steps,j,found}=trace141('ABC',valid);
 let status=ls.map(x=>valid.includes(x)?'Dùng được':'Chưa được'),seen=ls.map((x,i)=>i===j?'Chọn':i<steps?'Bỏ qua':'Chưa xét');
 return [pick(['B dùng được','B đang kiểm'])+other(['C dùng được','C đang kiểm']),rr([['Ngăn',ls,sky],['Tủ',status,v=>v==='Dùng được'?mint:red],['Lượt dò',seen,v=>v==='Chọn'?mint:v==='Bỏ qua'?red:sub]]),st(['Đã xét',steps],['Chọn được',found],['Chưa xét',3-steps,sky]),steps===2?'B đã đủ điều kiện. Đổi riêng trạng thái C không thay đổi kết quả lượt này.':j<0?'Đã hỏi đến ngăn cuối nhưng không có quyển nào dùng được.':'C đã giúp lượt tìm thành công ngay tại ngăn cuối. Chỉ nhìn số 3 sẽ bỏ sót thông tin này.'];
});
M(141,7,'the-chi','Thẻ và bản sao thay đổi khác nhau','Giữ tấm thẻ ở A và một quyển đã chép riêng từ C. Đổi nội dung tại C rồi quan sát hai con đường đọc.',({a,pick})=>{
 let target=['Bản 3','Bản 4','Trống'][a],q=['Bản 3','Bản 4','Không đọc được'][a],c=a===2?red:mint;
 let body=chit(16,19,137,47,'A · thẻ tới C',gold)+edge([162,42],[213,42],c,2,2)+chit(221,19,118,47,'C · '+target,c)+edge([346,42],[379,42],c,2,2)+chit(385,19,159,47,q,c)+chit(16,107,195,47,'Bản sao riêng · bản 3',sky)+edge([218,130],[379,130],sky,2,3)+chit(385,107,159,47,'Bản 3',sky)+small(280,188,'Bản sao đã hoàn tất trước khi C thay đổi');
 return [pick(['Giữ bản 3','Thay bằng bản 4','C trống']),svg(207,body,'Qua thẻ nhận '+q+'. Bản riêng vẫn là bản 3.'),st(['Qua A',q],['Bản sao','Bản 3']),['Hai ngả cùng cho nội dung bản 3. Chưa biết chúng có phụ thuộc cùng một nơi hay không nếu chỉ đọc kết quả.','Tấm thẻ không đổi một chữ. Đích mới đã làm đổi nội dung người đi qua A đọc được.','Thẻ vẫn tồn tại. Theo thẻ không lấy được quyển, trong khi bản sao riêng vẫn đọc được.'][a],'Thẻ trong bài có địa chỉ đích đầy đủ. Bản sao là một quyển đã chép trọn nội dung và giữ độc lập.'];
});
M(141,8,'hai-khau','Tìm tên trước, theo thẻ sau','B trống, A có thẻ ghi địa chỉ đầy đủ đến C. Chọn danh sách của phiên, rồi thử cất quyển ở C.',({a,b,pick,other})=>{
 let path=['AB','B','BC'][a],reachable=a!==1,ok=reachable&&!b,x=a===0?'Thấy thẻ A':a===1?'B trống':'Hỏi trực tiếp C';
 let body=note('Danh sách '+path.split('').join(' → '))+chit(12,50,157,45,x,reachable?gold:sub)+(reachable?edge([173,72],[213,72],sky,2,3):'')+chit(218,50,130,45,b?'C trống':'C có bản 3',reachable?sky:sub)+(reachable?edge([351,72],[389,72],ok?mint:red,2,3):'')+chit(394,50,153,45,ok?'Đọc bản 3':'Không lấy được',ok?mint:red)+small(280,130,a===0?'Theo địa chỉ ghi trên thẻ':a===1?'Không gặp A hay C trong lượt tìm tên':'B trống rồi đến C, không qua thẻ');
 return [pick(['A B','Chỉ B','B C'])+other(['C có quyển','C trống']),svg(151,body,'Danh sách '+path+'. '+x+'. '+(ok?'Có bản 3':'Không đọc được')),st(['C trong danh sách',a===2?'Có':'Không'],['Có tới C',reachable?'Có':'Không'],['Đọc được',ok?'Có':'Không',sky]),a===1?'Cất hay đặt lại quyển ở C không thay đổi chuyện chỉ hỏi B.':b?(a===0?'Thẻ có địa chỉ nhưng thiếu quyển đích. Xét tiếp B cũng trống.':'Người đi tìm đã đến đúng địa chỉ nhưng không có quyển ở đó.') :a===0?'Không cần đưa C vào danh sách tên ngắn nếu đã gặp thẻ dẫn đến C.':'Đọc được quyển ở C qua dò trực tiếp. Bản 3 không tự kể nó được tìm theo lối nào.'];
});
M(141,9,'thu-muon','Yêu cầu nào tách các phiên bản?','Kéo số cuốn cần mượn. Mỗi hàng là một bản có mức tối đa cố định. Ô gạch dưới là lượt đang hỏi.',({a,s,pick})=>{
 let k=s.k??3,limits=a?[2,3,4]:[2,3],yes=limits.filter(x=>x>=k);
 let rows=limits.map(t=>['Bản '+t,seq(5).map(v=>v<=t?'Được':'Từ chối'),v=>v==='Được'?mint:red,(v,i)=>i+1===k]);
 return [pick(['Hai bản','Ba bản'])+range('k','Số cuốn mượn',k,1,5),rr([['Cuốn',seq(5),sky,(v,i)=>i+1===k],...rows],'Hỏi '+k+' cuốn. Các bản cho phép là '+(yes.join(', ')||'không có')),st(['Cho mượn',yes.length],['Từ chối',limits.length-yes.length],['Số bản',limits.length,sky]),!yes.length?'Tất cả từ chối. Chưa loại riêng được bản nào chỉ nhờ thấy một lần từ chối.':yes.length===limits.length?'Mọi bản đều đồng ý. Một lần nhận cho mượn chưa cho biết đã dùng bản nào.':'Câu hỏi chia các bản thành hai nhóm. Nếu một nhóm còn nhiều bản, cần một số cuốn khác để phân biệt tiếp.'];
});

})();

;(()=>{
// BS-018 · nhật ký, từng đối số và từng luồng
function terminal(h,ds,subtitles,active=-1){
 const colors=[gold,mint,sky,red];
 let result=box(12,9,536,h-18,deep,11)+box(12,9,536,32,sub,9,.1)+times(3,j=>dot(32+16*j,25,4,[red,gold,mint][j]))+tx(284,31,'Sổ trực · hai khay',sub,15);
 ds.forEach(([v,k],i)=>{
  let c=colors[k],y=66+37*i;
  result+=(active===i?box(24,y-22,512,31,c,4,.14):'')+tx(38,y,v,active===-1||i===active?ink:sub,17,'start',600)+tx(516,y,subtitles[i],c,15,'end',650);
 });
 return svg(h,result,subtitles.map((u,i)=>u+' · '+ds[i][0]).join('. '));
}
covers[18]=()=>terminal(205,[["$ echo 'Ke 2'",0],['Ke 2',1],["$ echo 'Ke 5'",0],['Ke 5',1]],['Hỏi lần 1','Đáp lần 1','Hỏi lần 2','Đáp lần 2']);
M(18,1,'hoi-dap','Chữ nào do bạn đưa vào?','Đọc lần lượt từng hàng. Số 2 nằm ở phía nào của cuộc trao đổi?',({a,pick})=>{
 let names=['Lời yêu cầu','Kết quả','Chờ nhập'];
 return [pick(names,'Soi từng dòng'),terminal(165,[["$ echo 'Ke 2'",0],['Ke 2',1],['$ ▮',2]],names,a),st(['Dòng soi',a+1],['Đã có kết quả',a?'Có':'Chưa'],['Lời đã gõ',1,sky]),
 ['Dấu đô la do giao diện thêm. Phần bạn viết bắt đầu tại tên lệnh echo.','Số 2 xuất hiện lại vì lệnh in đúng nhãn yêu cầu. Đây là lần trả lời đầu tiên.','Khối sẫm đánh dấu vị trí chờ. Dấu nhắc này chưa thêm một lời yêu cầu.'][a]];
});
M(18,2,'ngat','Hai nhãn, có mấy dấu xuống dòng?','Đổi phần kết của mỗi nhãn. Bộ đếm bên phải chỉ nhận ký tự LF.',({a,pick})=>{
 const n=[2,1,0,0][a],z=[['Ke 2','LF','Ke 5','LF'],['Ke 2','·','Ke 5','LF'],['Ke 2','·','Ke 5','·'],['Ke 2','∅','Ke 5','∅']][a];
 const body=note('Luồng chữ trước bước đếm')+z.map((v,j)=>chit(16+j*92,54,81,48,v,v==='LF'?gold:['·','∅'].includes(v)?sub:mint)).join('')+edge([380,78],[449,78],sub,2,0)+chit(453,54,89,48,n+' LF',gold)+small(280,137,'Dấu · chỉ một khoảng trắng, dấu ∅ nghĩa là không thêm ký tự');
 return [pick(['Hai lần LF','Chỉ cuối dải','Dùng dấu cách','Bỏ hẳn dấu']),svg(154,body,z.join(' ')+' cho '+n+' dấu xuống dòng.'),st(['Nhãn',2],['Số LF',n]),['Hai dấu LF khép hai dòng, mỗi dòng chứa một nhãn.','Dấu cách đầu giữ hai nhãn trên cùng một dòng. Chỉ LF cuối dải được đếm.','Mỗi nhãn kèm một dấu cách. Dải có chữ nhưng không có LF.','Bỏ hẳn phần kết mỗi lượt. Ke 2Ke 5 dính liền mà số LF vẫn bằng 0.'][a]];
});
M(18,3,'doi-thu-tu','Điều kiện nào làm đổi quyết định?','Tách đúng thứ tự khỏi đủ hai nhãn. Thử nới một điều kiện.',({a,b,pick,other})=>{
 let ds=[['Ke 2','Ke 5'],['Ke 5','Ke 2'],['Ke 2','Ke 2']][a],hit=['Ke 2','Ke 5'].map((v,i)=>b?ds.includes(v):ds[i]===v),k=hit.filter(Boolean).length;
 return [pick(['Bản chuẩn','Đảo hai nhãn','Trùng nhãn'])+other(['So vị trí','Cho phép đảo']),rr([['Nhận',[ds.join(' rồi ')],gold],['Yêu cầu',b?['Có Ke 2','Có Ke 5']:['Đầu · Ke 2','Sau · Ke 5'],sky],['Kiểm',hit.map(x=>x?'Đủ':'Thiếu'),(v,i)=>hit[i]?mint:red]]),st(['Thỏa điều kiện',k+'/2'],['Hai nhãn',k===2?'Đạt':'Chưa đạt']),a===2?'Thiếu Ke 5 dù vẫn có hai nhãn. Mỗi tên được dùng một lần.':a===1?(b?'Đã đủ hai tên. Quy tắc lần này không buộc thứ tự.':'Cả hai vị trí đều trái thứ tự đã giao.'):'Hai tên xuất hiện đúng một lần và đúng thứ tự.'];
});
M(18,4,'nhanh','Hai nhánh cùng có nhan.txt','Chọn nơi đang đứng. So đường tương đối với địa chỉ luôn chỉ về nhánh sáng.',({a,b,pick,other})=>{
 let choice=b?0:a,paths=['sang','chieu'],labels=['2 và 5','2 và 8'];
 let body=small(66,47,b?'Từ gốc':'Tại chỗ',gold)+chit(16,69,101,46,'/phong',gold)+[0,1].map(i=>{
 let y=20+97*i,c=i===choice?mint:sub;
 return edge([118,92],[201,y+22],c,2,0)+chit(206,y,119,44,paths[i],c)+edge([326,y+22],[377,y+22],c,2,0)+chit(380,y,155,44,'nhan.txt',c)+small(456,y+65,labels[i],c)+(a===i?small(266,y+65,'Đang đứng',gold):'');
 }).join('');
 return [pick(['Đứng ở sáng','Đứng ở chiều'])+other(['Tên tương đối','Chỉ thẳng sáng']),svg(197,body,'Đang ở '+paths[a]+', đọc '+paths[choice]+', hai nhãn '+labels[choice]),st(['Phiếu',paths[choice]],['Khay sau',choice?8:5]),b?'Địa chỉ tính từ gốc có nhánh sáng. Đổi vị trí bắt đầu không đổi phiếu.':'Tên tương đối được hiểu theo chính nơi đang đứng.'];
});
M(18,5,'lop','Một câu đi qua những đâu?','Theo thứ tự từ phím gõ tới chữ trả về. Ở khâu nào ta biết được cách chia nhóm?',({a,pick})=>{
 let labels=['Terminal','Bash','Lệnh in'],values=['Phím gõ','Một đối số','Ke 2'],cl=[gold,mint,sky];
 let body=times(3,i=>{
 let x=16+i*186,c=i===a?cl[i]:sub;
 return (i?edge([x-37,84],[x-5,84],sub,1.7,1):'')+box(x,23,145,115,c,9,i===a?.18:.05)+tx(x+72,56,labels[i],c,17,'middle',700)+L(x+18,76,x+127,76,c)+tx(x+72,110,values[i],i===a?ink:sub,16);
 });
 return [pick(['Nhận phím','Đọc yêu cầu','Trả chữ']),svg(156,body,labels[a]+' · '+values[a]),st(['Khâu',a+1],['Đang xét',labels[a]]),['Hình nền thuộc nơi hiển thị. Nó không quyết định cách chia nhãn.','Nháy đơn giúp phần Ke 2 tới lệnh echo trong một đối số.','Dữ liệu nhìn thấy chỉ là Ke 2. Từ dòng này không biết chắc số đối số ban đầu.'][a]];
});
function argview(args){

 return svg(157,note('Sau tên lệnh · mẫu và các giá trị')+chit(18,52,92,41,'[%s]\\n',gold)+times(4,i=>{
 let x0=128+105*i;
 return i<args.length?chit(x0,52,96,41,args[i],mint)+small(x0+48,127,'['+args[i]+']',sky):box(x0,52,96,41,sub,4,.055);
 }),args.join(', ')+' · '+args.length+' lần dùng mẫu.');
}
M(18,6,'doi-so','Bao nhiêu lượt điền mẫu?','Thay nháy ở hai nhãn. Đếm cả đối số mẫu trước khi chỉ đếm dòng in.',({a,pick})=>{
 let v=[['Ke 2','Ke 5'],['Ke 2','Ke','5'],['Ke','2','Ke','5']][a];
 return [pick(['Giữ cả hai','Tách nhãn sau','Tách cả hai']),argview(v),st(['Đối số sau tên',1+v.length],['Giá trị chữ',v.length],['Dòng in',v.length,sky]),'Ô đầu là mẫu. Mỗi ô xanh ở bên phải tạo một dòng có ngoặc riêng.','Thử đếm số 2 và số 5. Cả hai số vẫn xuất hiện một lần dù số dòng thay đổi.'];
});
M(18,7,'hai-luong','Dòng nào đến bộ đếm?','Cứ mỗi yêu cầu có một dòng phản hồi. Chuyển vài dòng sang luồng chẩn đoán.',({s})=>{
 let n=s.k??1,labels=seq(4).map(i=>i<=4-n?'Nhãn':'Báo');
 let body=times(4,i=>{
 let y=31+i*43,c=i<4-n?mint:red;
 return chit(18,y-16,99,32,labels[i]+' '+(i+1),c)+path('M120 '+y+' C215 '+y+' 235 '+(i<4-n?54:134)+' 338 '+(i<4-n?54:134),c,2);
 })+chit(340,32,200,44,(4-n)+' dòng dữ liệu',mint)+chit(340,112,200,44,n+' chẩn đoán',red);
 return [range('k','Dòng chẩn đoán',n,0,4),svg(192,body,(4-n)+' dòng dữ liệu, '+n+' chẩn đoán.'),st(['Tất cả',4],['Được đếm',4-n],['Đi riêng',n,red]),'Bộ đếm chỉ nhận đầu ra chuẩn. '+(n?'Các chẩn đoán không tự chuyển sang luồng ấy.':'Cả bốn dòng đều là dữ liệu trong lượt này.')];
});
M(18,8,'loi-chao','Bốn lời chào và ngữ cảnh của chúng','Đổi mốc đọc. Dòng nào cùng có nháy kép và dấu chấm than mà kết quả khác?',({a,pick})=>{
 const v=[['Đơn','Có','Ảnh','Lời chào'],['Kép','Có','Ảnh','Báo lỗi'],['Kép','Không','Ví dụ','Lời chào'],['Kép','Có','Kịch bản','Lời chào']][a];
 return [pick(['178','179 · ảnh','179 · chữ','180'],'Trang sách'),rr([['Nhìn',['Nháy','Có !','Nguồn','Phản hồi'],sub],['Ghi lại',v,(v,i)=>i===3?(a===1?red:mint):gold]]),st(['Trang',[178,179,179,180][a]],['Có lỗi',a===1?'Có':'Không']),['Nháy đơn trên ảnh giữ cả dấu chấm than.','Hình chụp ghi lỗi tra lịch sử. Không suy mọi Bash đều sẽ báo lỗi.','Tác giả bỏ dấu chấm than, vẫn giữ cặp nháy kép.','Cách minh họa kịch bản giữ nháy kép lẫn dấu chấm than.'][a],'Cần biết bản Bash, cách gọi và trạng thái xử lý lịch sử ở phiên cụ thể.'];
},raw(18,'178–180'));
M(18,9,'bien-ban','Bằng chứng nào nên giữ?','Giữ cùng yêu cầu hai khay, so từng dòng ngay khi đổi cách ghi.',({a,pick})=>{
 let d=[['[Ke 2]','[Ke]','[5]'],['[Ke 2]','[Ke 5]',''],['[Ke 5]','[Ke 2]','']][a],v=['[Ke 2]','[Ke 5]',''],j=d.findIndex((x,i)=>x!==v[i]);
 return [pick(['Sai cách chia','Sửa nháy','Đảo hai dòng']),rr([['Dòng',['1','2','3'],sub],['Cần',v,gold],['Có',d,(x,i)=>x===v[i]?mint:red,(x,i)=>i===j]]),st(['Số dòng',d.filter(Boolean).length],['Lệch đầu',j<0?'Không':j+1]),['Dòng hai đã đóng ngoặc trước số 5. Phải kiểm cách chia từ.','Cả hai cặp ngoặc đều khép đúng chỗ và đúng thứ tự.','Hai dòng đủ nhưng sai ngay vị trí thứ nhất.'][a]];
});

})();

;(()=>{
// BS-020 · Đọc dấu vết từ trái qua phải
function trail(n,marks,values,foot){
 let core=times(3,i=>{
  let x=15+i*185,c=i<n?mint:i===n?red:sub;
  return (i?edge([x-33,67],[x-4,67],i<=n?ink:line,1.5,0):'')+box(x,16,148,95,c,7,.12)+tx(x+74,48,marks[i],ink,16,'middle',600)+tx(x+74,86,values[i],c,16,'middle',650);
 });
 return svg(165,core+small(280,144,foot),marks.map((x,i)=>x+' · '+values[i]).join('. ')+' '+foot);
}
covers[20]=()=>trail(1,['Tìm tên','Đọc sổ','In thẻ'],['Có tên','Thiếu sổ','Chưa đủ'],'Chỗ dừng ở đâu trong ba việc?');
M(20,1,'day','Theo dấu từ dòng thiếu','Đặt điểm dừng ở ba nơi khác nhau. Trước khi đọc chẩn đoán, xem ai đã có đầu vào.',({a,pick})=>{
 let labels=['Mở sổ','Đọc tên','Gắn thẻ'],states=[['Sai nơi','Không có','Thiếu thẻ'],['Đã mở','Sổ rỗng','Thiếu thẻ'],['Đã mở','Đủ 2 tên','Thiếu thẻ']][a];
 return [pick(['Không mở','Sổ rỗng','Khâu cuối']),trail(a,labels,states,'Chỗ lệch đầu tiên · '+labels[a]),st(['Đã qua',a+'/3'],['Khâu vướng',a+1]),['Hai khâu sau chưa có dữ kiện. Chưa cần giả định cả ba cùng hỏng.','Đã mở được nhưng không có nhãn. Phản hồi cuối vẫn y hệt.','Cả hai tên đều vào được khâu cuối. Tập trung kiểm lúc gắn thẻ.'][a]];
});
M(20,2,'tien-to','Thêm một chữ để chọn tên','Đọc ba đuôi sau phần chung trang_m. Chọn một đoạn tên và tìm những bản còn có thể khớp.',({a,pick})=>{
 let names=['ot_nhap.txt','ot_chot.txt','uoi_chot.txt'],q=['','o','ot_c','u'][a],ds=names.filter(t=>t.startsWith(q));
 let body=note('Đã nhập   trang_m'+q,gold)+times(3,i=>{
 let y=63+i*45,ok=names[i].startsWith(q),c=ok?mint:sub;
 return box(36,y-23,485,35,c,5,ok?.15:.06)+tx(58,y,'trang_m'+names[i],c,16,'start',600)+tx(495,y,ok?'Còn khớp':'Loại',c,15,'end',600);
 });
 return [pick(['m','mo','mot_c','mu'],'Đoạn sau trang_'),svg(184,body,'Còn khớp '+ds.map(v=>'trang_m'+v).join(', ')),st(['Ứng viên',ds.length],['Đúng bản chốt',a===2?'Đã rõ':a===3?'Sai tháng':'Chưa rõ']),['Ba tên có cùng phần đầu, chưa thể chọn.','Còn hai bản tháng một. Điểm tách tiếp là nháp hay chốt.','Tên đã tách được bản chốt tháng một trong đúng thư mục này.','Chỉ có một tên khớp, nhưng là tháng mười.'][a]];
});
M(20,3,'tim-lenh','Dò tên trước khi dò dữ liệu','Sửa một trong hai chi tiết. Đổi tên hay đổi phiên có làm công cụ xuất hiện?',({a,b,pick,other})=>{
 let cmd=a?'docso':'docs',has=!!b,ok=a&&has;
 return [pick(['Gõ docs','Gõ docso'])+other(['Phiên không có','Phiên có docso']),rr([['Gõ',[cmd],gold],['Có sẵn',[has?'docso':'Chưa có tên nào'],sky],['Khớp',[ok?'Có lệnh':'Chưa tìm được'],ok?mint:red]]),st(['Tên đúng',a?'Có':'Không'],['Tìm thấy',ok?'Có':'Không']),ok?'Hai điều kiện đều khớp. Vẫn chưa kiểm tệp dữ liệu.':a?'Tên đã đúng, phiên này chưa có tên đó trong phạm vi tìm.':b?'Có sẵn docso nhưng tên đang hỏi thiếu chữ o cuối.':'Cả chữ được gõ và phạm vi tìm đều cần được kiểm.'];
});
M(20,4,'ten-tep','Có thẻ, đúng thẻ hay chưa?','Mỗi nhánh chứa một số bản khác nhau. Đổi chỗ và tên độc lập để kiểm đúng tháng một.',({a,b,pick,other})=>{
 let names=['mot_chot','mot_nhap','muoi_chot'],p=b?'cu':'moi',files=b?[1,2]:[0],ok=files.includes(a),labels=['1 và 2','1','1 và 3'],status=ok?(a===0?'Đúng':'Khác bản'):'Không có';
 let body=note('/dem/'+p+'/trang_'+names[a]+'.txt',gold)+chit(30,57,103,46,'/dem',sky)+edge([135,80],[181,80],sub,2,0)+chit(184,57,98,46,p,sky)+edge([285,80],[330,80],sub,2,0)+chit(333,57,196,46,status,ok?(a?gold:mint):red)+small(280,139,'Có trong nhánh · '+files.map(i=>names[i]).join(' và '));
 return [pick(['Một · chốt','Một · nháp','Mười · chốt'])+other(['Nhánh mới','Nhánh cũ']),svg(157,body,'Nhánh '+p+' · '+names[a]+' · '+status),st(['Mở được',ok?'Có':'Không'],['Mã sân',ok?labels[a]:'Chưa biết']),ok?(a?'Tệp có thật nhưng không phải bản chốt của tháng một.':'Có cả hai thẻ đúng theo danh mục.'):'Tìm không ra ở nhánh đang đứng chưa bác được sự tồn tại nơi khác.'];
});
M(20,5,'hai-loi','Tệp hay lệnh báo trước?','Giữ hai tên trên giấy. Đổi ai chịu trách nhiệm mở đầu vào rồi sửa riêng một tên.',({a,b,pick,other})=>{
 let wanted=b?['Mở tệp','Tìm lệnh']:['Tìm lệnh','Mở tệp'],pass=b?[a===2,a===1]:[a===1,a===2],first=pass[0]?1:0;
 let body=note(b?'Shell chuẩn bị tệp':'Công cụ tự mở tệp')+times(2,i=>{
 let x=39+i*278,c=i<first?mint:i===first?red:sub;
 return box(x,56,205,91,c,7,.14)+tx(x+102,88,wanted[i],c,17,'middle',650)+tx(x+102,128,i>first?'Chưa kiểm':pass[i]?'Qua':'Dừng',ink,15)+(i?edge([250,100],[311,100],sub,2,2):'');
 });
 return [pick(['Cả hai sai','Chỉ sửa tên lệnh','Chỉ sửa tên tệp'])+other(['Công cụ mở','Shell mở trước']),svg(186,body+small(280,174,['Dữ kiện · hai tên sai','Dữ kiện · chỉ tên lệnh đã đúng','Dữ kiện · chỉ tên tệp đã đúng'][a]),wanted.join(' rồi ')+' · Dừng tại '+wanted[first]),st(['Chỗ dừng',wanted[first]],['Chưa kiểm',1-first]),first?'Sửa được khâu trước làm vấn đề sau có dịp lộ ra.':'Bị chặn ngay đầu. Trạng thái khâu sau chưa thể đọc từ chẩn đoán này.','Hình mô phỏng thứ tự kiểm trong hai cách giao tệp của bài. Trường hợp thực tế cần xem ai phát thông báo.'];
});
M(20,6,'xuong-dong','Ký tự thứ sáu ở đâu?','Đổi kiểu kết dòng và quy tắc loại phần kết. Ô rỗng nhạt không chứa ký tự.',({a,b,pick,other})=>{
 let base=['S','a','n','Cách','2'],input=base.concat(a?['CR','LF']:['LF']),left=base.concat(a&&!b?['CR']:[]),pad=v=>v.concat(Array(7-v.length).fill('')),c=(v,i)=>i<5?mint:v==='CR'?red:sky;
 return [pick(['LF','CR rồi LF'])+other(['Chỉ bỏ LF','Nhận cả hai kiểu']),rr([['Vị trí',seq(7),sub],['Tệp',pad(input),c],[b?'Bỏ đuôi':'Bỏ LF',pad(left),c],['Mẫu',pad(base),mint]],(b?'Xét cả cặp. ':'Chỉ bỏ LF. ')+input.join(' ')+' còn '+left.join(' ')),st(['Ký tự còn',left.length],['Khớp',left.length===5?'Có':'Không']),left.length===5?'Năm vị trí của tên đã khớp. Không có ký tự điều khiển còn sót.':'CR vẫn thuộc giá trị dùng để so, dù khi trình bày bạn có thể không nhìn thấy nó.'];
});
M(20,7,'chao','Mắt mình có bỏ sót gì?','Dấu gạch chân chỉ các vị trí đang khác theo phép so đã chọn.',({a,pick})=>{
 let u=[...'Hello World!'],v=[...'hello world',''],neq=(x,i)=>a?x.toLowerCase()!==v[i]:x!==v[i],ids=u.map((x,i)=>neq(x,i)?i+1:0).filter(Boolean),marks=z=>z.map(k=>k===' '?'·':k||'∅'),bad=(_,i)=>ids.includes(i+1);
 return [pick(['Từng ký tự','Bỏ qua hoa thường']),rr([['Ô',seq(12),sub],['Mẫu',marks(u),gold],['In ra',marks(v),(x,i)=>bad(x,i)?red:mint,bad]],'Vị trí không khớp '+ids.join(', ')),st(['Mẫu',12],['In ra',11],['Vị trí lệch',ids.length,red]),'Dấu · là khoảng trắng, ∅ chỉ chỗ thiếu. '+(a?'Bỏ qua dạng chữ vẫn còn thiếu dấu cuối.':'Chữ H, W đổi dạng, dấu cuối vắng mặt.'),'Hai khối trong sách được đối chiếu như bản in. Không thể dùng chúng để quy mọi sai khác cho ký tự xuống dòng.'];
},raw(20,213));
M(20,8,'khoang','Cùng năm vị trí, khác một mã','Thử đổi riêng ký tự 4, riêng chữ số cuối hoặc cả hai. Chỗ lệch được gạch dưới.',({a,b,pick,other})=>{
 let src=['S','a','n','0020','2'],v=['S','a','n',a?'00A0':'0020',b?'3':'2'],diff=(z,i)=>z!==src[i],n=v.filter(diff).length;
 return [pick(['Cách thường','Cách không ngắt'])+other(['Sân 2','Sân 3']),rr([['Vị trí',seq(5),sub],['Cần',src,gold],['Nhận',v,(z,i)=>diff(z,i)?red:mint,diff]]),st(['Độ dài',5],['Chỗ lệch',n]),'Ô 4 ghi phần sau U+ của mã Unicode. '+['Đã khớp cả năm vị trí.',a?'Chỉ dạng khoảng trắng khác.':'Chỉ số sân khác.','Số sân và dấu cách cùng đổi, không còn là phép thử một yếu tố.'][n]];
});

})();

;(()=>{
// BS-021 · giữ dấu từng tấm phiếu khi đổi cách đếm
const cases21=['AABACB','AAABBC','ABACAB','AABBAC'],tint=x=>({A:mint,B:gold,C:sky})[x]||sub;
const groups21=d=>[...d].reduce((z,c)=>{if(!z.length||z[z.length-1][0]!==c)z.push(c);else z[z.length-1]+=c;return z},[]);
function tickets(j=6){
 let body=note('Dừng ở phiếu thứ '+j)+times(2,i=>{
 let q=cases21[i],y=64+57*i;
 return tx(92,y+5,i?'Hành lang':'Cửa sổ',sub,15,'end',600)+times(6,k=>{
 let x=105+k*73,ok=k<j,d=q[k],c=ok?tint(d):sub;
 return box(x,y-19,63,37,c,5,ok?.17:.04)+tx(x+31,y+6,ok?d:'·',c,18,'middle',650)+(ok&&q[k]!==cases21[1-i][k]?L(x+6,y+19,x+57,y+19,c,3):'');
 });
 });
 return svg(167,body,'Hai sổ tới vị trí '+j+' · '+cases21.slice(0,2).map(x=>x.slice(0,j).split('').join(' ')).join(' và '));
}
covers[21]=()=>tickets(6);
M(21,1,'vi-tri','Bắt đầu từ hai tên đầu','Xem thêm từng lượt. Vạch dưới đánh dấu những vị trí đã thấy khác nhau giữa hai quầy.',({s})=>{
 let j=s.k??2,x=cases21[0].slice(0,j),y=cases21[1].slice(0,j),diff=[...x].filter((k,i)=>k!==y[i]).length;
 return [range('k','Số phiếu đã đọc mỗi quầy',j,1,6),tickets(j),st(['Vị trí khác',diff],['Đợt cửa sổ',groups21(x).length],['Đợt hành lang',groups21(y).length,sky]),diff?'Tới phiếu thứ ba đã có thể phân biệt hai bản cụ thể. Đếm đủ sáu sẽ lại thấy tần số theo người giống nhau.':'Phần đầu trùng nhau chưa đủ kết luận hai sổ giống nhau.'];
});
M(21,2,'cuon','Một phiếu có thể mang nhiều sách','An đến hai lượt. Lượt đầu có một cuốn, lượt sau thay đổi được. Hãy so ba cách ghi.',({s})=>{
 let k=s.k??3,body=note('Cùng một người, hai phiếu')+times(2,i=>{
 let y=47+65*i;
 return chit(18,y,107,40,'Phiếu '+(i+1),gold)+edge([129,y+20],[180,y+20],sub,1.6,3)+times(i?k:1,j=>box(193+j*54,y,38,43,mint,5,.24)+L(200+j*54,y+5,200+j*54,y+39,mint,2)+tx(215+j*54,y+27,(i?j+2:1),mint,15));
 });
 return [range('k','Cuốn ở lượt sau',k,1,6),svg(177,body,'An có hai lượt trả, tổng '+(1+k)+' cuốn.'),st(['Người',1],['Lượt',2],['Cuốn',1+k,sky]),k===1?'Cùng hai lượt và hai cuốn. Mỗi hàng mang nghĩa nào vẫn cần mô tả.':'Thêm cuốn ở lượt sau tăng tổng sách mà số phiếu vẫn là hai.'];
});
M(21,3,'xem-thu','Đổi dạng liệt kê hay đọc đầu tệp?','So các yêu cầu dành cho cùng một sổ giả. Kiểm những chữ thật sự hiện ra.',({a,pick})=>{
 let view=[['Tệp',['luot.txt','mo-ta.txt']],['Tệp',['luot.txt','mo-ta.txt']],['Thứ tự',['1','2']],['Đếm',['6 LF']]][a],body=a===1?[view,['Cỡ tệp',['12 byte','45 byte'],mint]]:a===2?[view,['Mã',['A','A'],sky]]:[view];
 return [pick(['Tên','Kèm cỡ','Hai dòng đầu','Đếm LF']),rr(body),st(['Đối tượng',a<2?'Thư mục':'Sổ'],['Phiếu lộ mã',a===2?2:0]),['Tên trong danh sách chưa cho biết ai đứng trên từng dòng.','Cỡ tệp do BioAtlas đặt. Kích thước khác với số phiếu.','Hai tên trên cùng đều A. Các lượt còn lại vẫn chưa thấy.','Sáu dấu xuống dòng, không có mã người nào được in.'][a]];
});
M(21,4,'lf','Các dấu nằm giữa sáu mã','Mỗi ô là một byte trong dải ASCII này. Tìm các ô LF quyết định số đếm dòng.',({a,pick})=>{
 let z=[...cases21[0]].flatMap((x,i)=>[x,a===2&&i<5?'·':'LF']);if(a===1)z.pop();
 let n=z.filter(k=>k==='LF').length;
 return [pick(['Mỗi mã một dòng','Bỏ LF cuối','Chỉ LF cuối']),rr([['Byte',seq(z.length),sub],['Nội dung',z,v=>v==='LF'?gold:v==='·'?sub:mint,v=>v==='LF']]),st(['Byte',z.length],['Từ',6],['LF',n,sky]),['Mỗi chữ đi cùng một dấu kết thúc dòng.','Mã B cuối còn nguyên. Chỉ dấu xuống dòng sau nó biến mất.','Năm dấu cách được ký hiệu · và chỉ chiếm một byte mỗi dấu.'][a]];
});
M(21,5,'dung-cot','An xuất hiện trong cột nào?','Cho phép ghi chú nhắc An hai lần. Chọn phạm vi để đếm dòng và lần xuất hiện.',({a,b,pick,other})=>{
 let q=['An','An','Bình','An','Chi','Bình'],m=q.map((x,i)=>i===2?(b?'An, An':'An'):'—'),h=q.map((x,i)=>Number(x==='An')+(i===2&&!a?b+1:0));
 return [pick(['Toàn hàng','Chỉ tên'])+other(['Một lần ở ghi chú','Hai lần ở ghi chú']),rr([['Phiếu',seq(6),sub],['Tên',q,k=>k==='An'?mint:sub],['Ghi chú',m,k=>k==='—'||a?sub:gold],['Khớp',h,v=>v?mint:sub]]),st(['Dòng khớp',h.filter(Boolean).length],['Lần thấy',sum(h)],['Người là An',3,sky]),a?'Ghi chú không tham gia. Các lượt đúng tên ở vị trí 1, 2 và 4.':b?'Phiếu ba góp hai lần thấy An trong một hàng.':'Phiếu ba nhắc An dù người đến là Bình.'];
});
function runs21(q,cut=0){
 let n=q.length,w=504/n,body=times(n,i=>{
 let x=28+i*w,c=tint(q[i]);
 return small(x+w/2,28,i+1)+chit(x+3,43,w-6,42,q[i],c,.18,18)+(i&&q[i]!==q[i-1]?L(x,40,x,89,red,2.5):'');
 });
 let j=0;
 groups21(q).forEach(k=>{
 let x=28+j*w,z=k.length*w;
 body+=box(x+3,110,z-6,35,tint(k[0]),8,.18)+tx(x+z/2,133,k[0]+' × '+k.length,tint(k[0]),15,'middle',650);j+=k.length;
 });
 if(cut)body+=L(28+w*cut,10,28+w*cut,164,ink,1.7,'5 5');
 return svg(179,body,q.split('').join(' ')+' · '+groups21(q).length+' đợt'+(cut?', cắt sau '+cut:''));
}
M(21,6,'cat','Một đường chia, hai người đếm','Kéo vạch chia qua từng cặp kề nhau. Hàng dưới là đợt thật khi đọc liên tục.',({s,a,pick})=>{
 let v=cases21[a],k=s.k??1,n=groups21(v).length,t=groups21(v.slice(0,k)).length+groups21(v.slice(k)).length;
 return [pick(['Cửa sổ','Hành lang'])+range('k','Chia sau phiếu',k,1,5),runs21(v,k),st(['Cộng hai bên',t],['Toàn trang',n],['Số lần đổi',n-1,sky]),t>n?'Cùng mã ở hai đầu giáp nhau. Cộng thẳng đếm trùng một đợt.':'Vạch cắt đúng nơi đổi tên. Cộng số đợt hai bên lần này cho kết quả đúng.','Vạch đỏ đánh dấu chỗ hai lượt đổi mã. Dãy có ít nhất một phiếu nên số lần đổi bằng số đợt trừ một.'];
});
M(21,7,'khoa','Giữ thứ tự gốc bên cạnh mỗi phiếu','Xem hai cách xếp. Đổi khóa từ chỉ tên sang cả cặp tên và số lượt.',({a,b,pick,other})=>{
 const ds=[...cases21[0]].map((x,i)=>[x,i+1]);if(a)ds.sort((p,q)=>p[0].localeCompare(q[0]));
 let keys=ds.map(([x,i])=>b?x+i:x),count=keys.filter((x,i)=>x!==keys[i-1]).length;
 return [pick(['Thứ tự gốc','Xếp theo tên'])+other(['Gộp tên','Gộp cả cặp']),rr([['Phiếu',ds.map(z=>z[1]),sub],['Mã',ds.map(z=>z[0]),tint],['So theo',keys,sky,(v,i)=>v!==keys[i-1]],['Mở đợt',keys.map((x,i)=>x===keys[i-1]?'·':1),gold]]),st(['Đợt',count],['Khóa khác',uniq(keys).length]),b?'Mỗi lượt có số khác nhau. Đưa số ấy vào khóa ngăn các lượt cùng tên nhập lại.':a?'Xếp tên trước khi gộp tạo đúng một đợt cho mỗi người.':'Cần nhìn mã đứng ngay trước. Hai đợt A cách nhau bởi B.'];
});
M(21,8,'thu-hang','Mười có đứng trên hai?','Giữ ba tần số 1, 2, 10 ở ca phụ. Chọn tiêu chí rồi đọc nhãn gắn với từng thanh.',({a,pick})=>{
 let vals={A:1,B:2,C:10},v=[...['ABC','BCA','CBA'][a]];
 return [pick(['Theo tên','Theo chữ giảm','Theo số giảm']),bars(v.map(x=>['Mã '+x,vals[x],tint(x)]),10,' lượt'),st(['Đầu bảng',v[0]],['Tần số đầu',vals[v[0]]],['Tổng lượt',13,sky]),['A trước vì xét tên. Thanh dài nhất vẫn là C.','So dãy chữ số theo thứ tự từ điển giảm, chữ 2 đứng trước 1 đầu số 10.','So theo giá trị số, mười đứng trước hai rồi một.'][a]];
});
M(21,9,'phan-khuat','Phần chưa thấy trong 16.454 lượt','Bắt đầu với mười hạng đầu. Đưa thêm sáu nhãn ngoài bảng xếp hạng vào phần đã biết. Thử đổi giả định ngang hạng.',({a,b,pick,other})=>{
 let t=[7074,6604,484,383,377,352,299,196,91,77],off=[50,2,32,28,3,19],left=16454-sum(t)-(a?sum(off):0),cap=77-b,lo=Math.ceil(left/cap);
 let body=note('Mỗi ô phía dưới chứa tối đa '+cap+' lượt')+chit(13,45,164,39,'10 hạng · 15.937',mint)+chit(192,45,174,39,a?'6 nhãn · 134':'6 nhãn chưa xét',a?gold:sub)+chit(381,45,166,39,'Còn '+left,sky)+times(7,i=>{
 let h=Math.min(cap,Math.max(0,left-i*cap)),x=35+i*71;
 return box(x,111,57,67,sub,4,.09)+box(x,178-h/cap*67,57,h/cap*67,sky,4,.32)+tx(x+28,155,h||'·',h?ink:sub,16,'middle',650);
 })+small(280,204,'Một cách lấp đầy trước các ô bên trái');
 return [pick(['Chỉ mười hạng','Thêm sáu nhãn'])+other(['Cho phép bằng hạng 10','Giả sử thấp hơn hạng 10']),svg(224,body,left+' lượt với tối đa '+cap+' lượt mỗi loại cần ít nhất '+lo+' loại nữa.'),st(['Đã thấy',a?16:10],['Thêm ít nhất',lo],['Tổng tối thiểu',(a?16:10)+lo,sky]),(b?'BioAtlas thử thêm điều kiện loại ngoài có dưới 77 lượt. ':'Cho phép loại ngoài cùng có 77 lượt như hạng mười. ')+left+' vượt mức '+(lo-1)*cap+' của '+(lo-1)+' ô.','Giả sử mỗi hàng có một nhãn và hai bảng dùng cùng quy tắc. Bốn nhãn trùng đã nằm trong mười hạng. Các ô dưới minh họa sức chứa, chưa cho con số thật của từng loại.'];
},raw(21,'221, 225–227'));
M(21,10,'xem-dau','Cắt đầu vào ở đâu?','Kéo số phiếu giữ lại trước khi đếm. So với bảng đủ sáu phiếu.',({s})=>{
 let n=s.k??2,d=[...cases21[0]],counts=[...'ABC'].map(k=>d.slice(0,n).filter(v=>v===k).length);
 return [range('k','Phiếu giữ từ đầu',n,1,6),rr([['Giữ',d.map((k,i)=>i<n?k:'·'),tint],['Mã',['A','B','C'],tint],['Tạm',counts,gold,(k,i)=>k!==3-i],['Đầy đủ',[3,2,1],mint]]),st(['Lượt',n],['Tên đã có',counts.filter(Boolean).length],['Thiếu lượt',6-n,red]),n===6?'Đã đưa đủ sáu phiếu vào phép đếm.':n===5?'Có đủ cả ba tên mà còn thiếu một lượt B.':'Gạch dưới phần tần số còn thiếu. Không dùng một đoạn xem thử để kết luận cho toàn sổ.'];
});
M(21,11,'dang-chu','A và a có chung một mã?','Giữ nguyên ba lượt. Đổi quy ước so chữ của hai dòng đầu đã ở cạnh nhau.',({a,pick})=>{
 let links=a?[[0,0],[1,0],[2,1]]:[[0,0],[1,1],[2,2]];
 return [pick(['Tách hoa thường','Coi là một']),flow(['A','a','B'],a?['A và a · 2','B · 1']:['A · 1','a · 1','B · 1'],links),st(['Tổng lượt',3],['Số nhóm',a?2:3]),a?'Hai mã đi cùng một nhóm. Chỉ dùng được nếu câu hỏi cho phép gộp như vậy.':'Hai dạng chữ được tính riêng, đúng với quầy đã đặt mã riêng.'];
});
const allOrders=[];
function vary(prefix,w){if(!w)allOrders.push(prefix);else for(const k of uniq([...w]))vary(prefix+k,w.replace(k,''))}
vary('','AAABBC');
allOrders.sort((x,y)=>groups21(x).length-groups21(y).length);
M(21,12,'doi-luot','Sáu mươi thứ tự, cùng ba tần số','Thử các thứ tự được xếp theo số lần đổi tăng dần. Mỗi dãy giữ ba A, hai B và một C.',({s})=>{
 let k=s.k??1,d=allOrders[k-1],z=groups21(d).length;
 return [range('k','Dãy đang xem',k,1,allOrders.length),runs21(d),st(['Lượt',6],['Đợt',z],['Lần đổi',z-1,sky]),'Dãy này có '+(z-1)+' lần đổi trên năm ranh giới. Bảng theo người không đổi.','Chọn ba trong sáu chỗ cho A được 20 cách. Chọn hai trong ba chỗ còn lại cho B được 3 cách. C nhận chỗ cuối, tổng 60 thứ tự.'];
});

})();

;(()=>{
// BS-022 · tệp, vật chứa và dung lượng
const weather=[['Sáng',24,mint],['Chiều',24,gold],['Ký hiệu',32,sky]];
function layers22(a){
 let body=times(3,i=>{
 let x=[23,173,323][i],v=weather[i],y=a?47:37;
 return box(x,y,135,60,v[2],6,.16)+tx(x+67,y+23,v[0],v[2],15,'middle',600)+tx(x+67,y+46,v[1]+' kB',ink,15);
 });
 if(a)body=box(11,14,457,108,sub,8,.09)+body+small(239,36,'Gói · 4 kB thêm cho thông tin và đệm');
 if(a===2)body+=edge([471,76],[498,76],sub,1.7,1)+box(500,33,47,87,gold,6,.18)+tx(524,73,'21',gold,19,'middle',700)+small(524,94,'kB',gold);
 return svg(169,body+tx(277,151,['Ba tệp · 80 kB','Một gói · 84 kB','Gói 84 kB được nén còn 21 kB'][a],ink,16,'middle',620),['Ba tệp nội dung 24, 24, 32 kB','Một gói chứa ba tệp và 4 kB phụ','Gói 84 kB nén thành 21 kB'][a]);
}
covers[22]=()=>layers22(2);
M(22,1,'ba-lop','Một gói đi qua ba mốc','Tách số vật phải gửi khỏi số tệp cần lấy lại. Các khung thể hiện cấu trúc, không theo tỷ lệ byte.',({a,pick})=>[
 pick(['Tệp riêng','Đóng gói','Nén gói']),layers22(a),st(['Vật để gửi',a?1:3],['Dung lượng',[80,84,21][a]+' kB'],['Tệp gốc',3,sky]),
 ['Cộng đúng phần nội dung. Hai sổ có cùng kích thước nhưng khác nhau.','Mô hình thêm 4 kB khi đóng gói. Vật để gửi ít hơn nhưng số byte tăng.','Mốc ngay trước nén là 84 kB, khác với 80 kB của phần chữ.'][a]
]);
M(22,2,'moc','Phần nào đã bớt đi?','Chọn mẫu số. Kéo kích thước nhận rồi thử đưa phần tiết kiệm qua ngưỡng 74%.',({s,a,pick})=>{
 let n=s.k??21,m=a?80:84,w=496*n/m,q=(m-n)/m;
 let b=note('Mốc ban đầu · '+m+' kB')+box(32,63,496,36,mint,5,.2)+box(32,63,w,36,gold,5,.76)+L(32+w,59,32+w,103,ink,1.5)+tx(32+w/2,53,n+' kB',gold,15)+tx((32+w+528)/2,53,(m-n)+' kB',mint,15)+small(32,126,'Còn '+pct(n/m,2),gold,'start')+small(528,126,'Giảm '+pct(q,2),mint,'end')+small(280,155,'So phần giảm với 74% · '+(q>=.74?'đạt':'chưa đạt'),ink);
 return [pick(['Gói 84 kB','Ba tệp 80 kB'])+range('k','Sau nén',n,15,35,1,' kB'),svg(174,b,'Mốc '+m+' kB, còn '+n+', giảm '+pct(q,2)),st(['Phần giảm',pct(q,2)],['Trước / sau',nf(m/n,2)+' lần']),q>=.74?'Phần còn lại không vượt 26% của mốc đang chọn.':'Phần còn vượt 26%. Hãy kiểm lại đã dùng mẫu số mà điều kiện yêu cầu chưa.','Dùng cùng giá trị 21 kB rồi đổi mẫu số. Một quyết định theo ngưỡng có thể thay dù tệp nhận nguyên vẹn.'];
});
const divisions22=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
M(22,3,'ranh','Năm chữ chia thành ba tệp','Đổi hai vị trí ngăn. Chữ có thay khi bạn chuyển một vạch không?',({s})=>{
 let j=s.k??4,[p,q]=divisions22[j-1],k=[0,p,q,5],lens=[p,q-p,5-q],letters='ABCDE',x=30,w=100;
 let body=times(5,i=>chit(x+100*i+7,38,86,45,letters[i],ink))+[p,q].map(i=>L(x+i*w,17,x+i*w,144,red,2.4)).join('')+times(3,i=>{
 let c=weather[i][2],a=k[i],n=lens[i];
 return chit(x+a*w+7,102,n*w-14,42,letters.slice(a,a+n),c)+small(x+a*w+n*w/2,170,weather[i][0],c);
 });
 return [range('k','Cách đặt hai vạch',j,1,6),svg(189,body,'ABCDE chia thành '+lens.join(', ')+' byte.'),st(['Sáng',lens[0]],['Chiều',lens[1]],['Ký hiệu',lens[2],sky]),j===4?'Độ dài 2, 1, 2 byte trùng danh mục cần khôi phục.':'Dải ABCDE vẫn đúng trọn vẹn, nhưng vị trí ngăn khác bộ 2, 1, 2 byte.'];
});
M(22,4,'danh-muc','Cùng một tên ZIP, ba danh mục','Giữ tên ngoài. Đổi các mục bên trong rồi đếm riêng thư mục và tệp.',({a,pick})=>{
 let ds=[['sang.txt'],['sang.txt','chieu.txt','chu.txt'],['ngay/','ngay/sang.txt','ngay/chieu.txt','ngay/chu.txt']][a];
 let body=chit(21,68,127,46,'mua.zip',gold)+ds.map((v,i)=>{
 let y=94+(i-(ds.length-1)/2)*43;
 return path('M149 91 C204 91 203 '+y+' 270 '+y,sub,1.6)+chit(271,y-17,243,34,v,v.endsWith('/')?sky:mint);
 }).join('');
 return [pick(['Một tệp','Ba tệp','Có thư mục']),svg(191,body,ds.join(', ')),st(['Mục',ds.length],['Tệp',a?3:1],['Thư mục',a===2?1:0,sky]),a===2?'Dòng có dấu gạch chéo cuối được dùng cho thư mục. Bốn dòng ứng với ba tệp.':'Tên ngoài vẫn là mua.zip. Phải xem danh mục để biết số thành viên.'];
});
M(22,5,'khoi','Ngày cần và khối phải đọc','Mỗi khối có mười ngày theo thứ tự. Chọn một ngày hoặc tám ngày liền nhau, dừng ở ngày 100.',({s,a,pick})=>{
 let i=s.k??73,j=Math.min(100,i+(a?7:0)),lo=Math.floor((i-1)/10),hi=Math.floor((j-1)/10);
 let body=note((a?'Hỏi 8 ngày':'Hỏi 1 ngày')+' · còn từ ngày '+i+' đến '+j,gold)+times(10,k=>{
 let x=16+53*k,c=k>=lo&&k<=hi?mint:sub;
 return box(x,47,47,89,c,5,.13)+times(10,t=>{let d=10*k+t+1;return box(x+6,54+t*7.6,35,5.6,d>=i&&d<=j?gold:c,1,d>=i&&d<=j?1:.28)})+tx(x+23,159,k+1,c,15,'middle',650);
 })+small(280,186,'Khối 1 đến 10 · mỗi vạch là một ngày');
 return [pick(['Một ngày','Tám ngày'])+range('k','Ngày bắt đầu',i,1,100),svg(204,body,'Từ '+i+' tới '+j+', khối '+(lo+1)+' tới '+(hi+1)),st(['Ngày có',j-i+1],['Khối chạm',hi-lo+1],['Vị trí đầu trong khối',(i-1)%10+1,sky]),a&&j-i<7?'Sổ hết ở ngày 100. Chỉ tính phần còn thực sự có.':hi>lo?'Đã qua một đường ranh. Cần tới hai khối dù chưa hỏi trọn mười ngày.':'Các ngày được hỏi nằm gọn trong một khối. Chưa đo số byte hay thời gian đọc.'];
});
M(22,6,'chin-byte','Đủ chín byte có nghĩa khớp?','So phần đi vào và phần nhận lại. Tìm ô đầu tiên sai khi đảo hai dòng hoặc mất LF.',({a,pick})=>{
 let x=[...'Nang','LF',...'Mua','LF'],y=a===1?[...'Mua','LF',...'Nang','LF']:a===2?x.slice(0,8):x;
 let diff=(v,i)=>v!==x[i],z=x.map((v,i)=>y[i]??'∅'),k=z.findIndex(diff);
 return [pick(['Đúng dải','Đảo dòng','Thiếu cuối']),rr([['Byte',seq(9),sub],['Ban đầu',x,gold],['Nhận',z,(v,i)=>diff(v,i)?red:mint,diff]]),st(['Byte về',y.length],['Số LF',y.filter(v=>v==='LF').length],['Lệch đầu',k<0?'Không':k+1]),['Cả chín ô khớp từng vị trí trong ví dụ này.','Số byte và LF đều khớp mà thứ tự đã sai từ ô đầu.','Ký hiệu ∅ đánh dấu thiếu đúng một LF ở cuối.'][a]];
});
M(22,7,'hai-nhanh','Còn bao nhiêu tên riêng?','Lấy thư mục chung ngay làm gốc. Thu gọn từng đường về phần tên cuối rồi xem hai sổ đổi thế nào.',({a,pick})=>{
 let left=['Sáng','Chiều','Chú giải'],right=a?['so.txt','chu.txt']:['sang/so.txt','chieu/so.txt','chu.txt'];
 let body=times(3,i=>{
 let y=35+61*i,v=a?[60,60,140][i]:y,c=weather[i][2];
 return chit(15,y-19,166,38,left[i]+' · '+weather[i][1]+' kB',c)+path('M183 '+y+' C255 '+y+' 249 '+v+' 316 '+v,c,2.4);
 })+right.map((v,i)=>chit(318,(a?60+i*80:35+i*61)-19,221,38,v,a&&i===0?red:mint)).join('');
 return [pick(['Giữ nhánh','Chỉ tên cuối']),svg(197,body,left.join(', ')+' tới '+right.join(', ')),st(['Tệp nguồn',3],['Tên khác nhau',right.length]),a?'Hai tệp 24 kB vừa trùng tên. Không thể ghép đúng nhánh chỉ bằng tên và độ dài.':'Giữ nhánh giúp tách hai tệp có tên cuối và kích thước giống nhau.'];
});
M(22,8,'dinh','Dung lượng nào phải có thêm?','Ổ đã lưu gói 21 kB. Kéo số chỗ còn trống rồi quyết định có giữ đồng thời bản trung gian không.',({a,s,pick})=>{
 let space=s.k??90,need=80+84*a,delta=space-need;
 return [pick(['Chỉ thành viên','Thêm bản tar'])+range('k','Còn trống',space,50,190,2,' kB'),bars([['Cần thêm',need,gold],['Còn trống',space,delta<0?red:mint],['Tổng lưu',need+21,sky]],200,' kB'),st(['Cần thêm',need+' kB'],[delta<0?'Thiếu':'Dư',Math.abs(delta)+' kB',delta<0?red:mint]),'Thanh tổng gồm cả gói đã có. So hai thanh đầu để biết '+(delta<0?'còn thiếu chỗ.':'đủ theo mô hình.'),'Tính theo dung lượng nội dung giả định, chưa kể cách ổ thực tế dành chỗ và phần tạm khác.'];
});
M(22,9,'ky','Đọc nhãn đầu của từng tệp','Giữ hai kích thước bằng nhau. Đổi thông tin dòng đầu ở máy nhận.',({a,pick})=>{
 let x=['Sáng','Chiều','Ký hiệu'],y=[x,['Chiều','Sáng','Ký hiệu'],['Sáng','?','Ký hiệu']][a],k=x.filter((t,i)=>y[i]===t).length;
 return [pick(['Đúng nhãn','Đổi vị trí','Thiếu quan sát']),rr([['Mục',[1,2,3],sub],['kB',[24,24,32],sky],['Cần',x,gold],['Đầu tệp',y,(v,i)=>v===x[i]?mint:v==='?'?sub:red]]),st(['Đã xác nhận khớp',k+'/3'],['Tổng','80 kB'],['Chưa đọc',a===2?1:0,sky]),['Dòng đầu đã phù hợp cả ba. Chưa kiểm toàn nội dung.','Hai dấu đầu trái với biên bản. Chưa biết đã tráo cả tệp hay riêng nhãn.','Chưa được coi nhãn chưa đọc là sai hoặc đúng.'][a]];
});

})();

;(()=>{
// BS-023 · ví dụ của BioAtlas, trang sách không chứa các số này
function twoRates(m){
 let total=m+3,body=times(2,i=>{
 let n=i?total:3,x=143+274*i;
 return ring(x,69,45,2,n,i?'Đã xác nhận / đăng ký':'Đạt / đã chấm',i?mint:gold);
 });
 return svg(161,body,'Đạt 2 trên 3 đã chấm, xác nhận 2 trên '+total+' đăng ký.');
}
covers[23]=()=>twoRates(1);
M(23,1,'hai-mau','Một tử số, hai câu hỏi','Giữ hai bài đạt và một bài dưới mốc. Thêm những phiếu chưa có kết quả.',({s})=>{
 let n=s.k??1;
 return [range('k','Bài chưa chấm',n,0,6),twoRates(n),st(['Trong số đã chấm',pct(2/3)],['Trong cả lớp',pct(2/(3+n))]),n?'Tỷ lệ theo bài đã chấm đứng yên. Bên phải chỉ cho phần đăng ký đã xác nhận đạt.':'Không còn bài chờ nên hai mẫu số bằng nhau.'];
});
function scale23(z,low=0,high=10,at=5){
 let X=v=>59+442*(v-low)/(high-low);return L(59,90,501,90,sub,1.5)+times(11,i=>L(X(i),84,X(i),96,sub)+small(X(i),117,i))+L(X(at),37,X(at),83,gold,2,'3 4')+dot(X(z),90,9,sky)+small(X(z),27,'Điểm '+z,sky);
}
M(23,2,'bien','Tìm nơi hai quy định bất đồng','Kéo điểm từ 0 đến 10. Mốc nằm ở 5. Khi nào hai kết quả khác nhau?',({s})=>{
 let v=s.k??4,x=v>=5,y=v>5,body=scale23(v)+chit(42,136,216,42,'Từ 5 · '+(x?'Đạt':'Chưa đạt'),x?mint:sub)+chit(302,136,216,42,'Trên 5 · '+(y?'Đạt':'Chưa đạt'),y?mint:sub);
 return [range('k','Điểm chính thức',v,0,10),svg(197,body,'Điểm '+v+'. Từ 5 '+(x?'đạt':'chưa đạt')+', trên 5 '+(y?'đạt':'chưa đạt')),st(['Điểm',v],['Hai cách',x===y?'Cùng ý':'Khác ý']),v===5?'Đúng điểm 5, chỉ quy định từ 5 nhận bài.':'Cả hai đều '+(x?'nhận':'loại')+' ở điểm này. Chưa kiểm được dấu bằng.'];
});
M(23,3,'so-khong','Giữ đúng vai trò từng phiếu','Cho X3 một điểm hoặc để trống. Hai lượt cuối thay cả bộ. Đọc số góp vào tử và mẫu.',({a,pick})=>{
 let vals=[[0,5,null,9],[0,5,0,9],[0,5,5,9],[null,null,null,null],[0,4,null,0]][a],k=vals.map(x=>+(x!==null&&x>=5)),n=vals.map(x=>+(x!==null));
 return [pick(['Gốc','X3 có 0','X3 có 5','Đều trống','Đều dưới mốc']),rr([['Mã',['X1','X2','X3','X4'],sub],['Điểm',vals.map(x=>x??'Trống'),(v,i)=>n[i]?sky:sub],['Đã chấm',n,v=>v?gold:sub],['Đạt',k,v=>v?mint:sub]]),st(['Tỷ lệ',sum(n)?sum(k)+'/'+sum(n):'Chưa có'],['Còn chờ',4-sum(n)]),['X1 vẫn ở mẫu dù không đạt.','X3 vào mẫu nhưng chưa vào tử.','X3 vào cả hai vì điểm đúng mốc.','Không có bài đã chấm nên chưa tính tỷ lệ.','Không có bài đạt trong ba bài đã chấm. Đây là tỷ lệ bằng không.'][a]];
});
M(23,4,'ma-phieu','Nhận một hàng, tăng mấy bài?','Chọn điều vừa được người chấm xác nhận, hoặc thử đưa lại tờ X2.',({a,pick})=>{
 let key=['X5','X2','X2','X3'][a],point=[5,5,4,5][a],ok=a===0||a===3;
 let body=note('Ban đầu · X1 có 0, X2 có 5, X3 chờ, X4 có 9')+chit(17,63,133,45,key+' có '+point,gold)+edge([157,86],[207,86],sub,2,1)+chit(215,63,151,45,['Đăng ký mới','Mã đã có','Điểm mâu thuẫn','Trả điểm'][a],ok?mint:red)+edge([373,86],[418,86],sub,2,1)+chit(423,63,119,45,ok?'3 / 4':'Dừng',ok?mint:red)+small(280,145,['5 bài, chờ 1','Kiểm lại nguồn của X2','Chưa chọn giữa 4 và 5','4 bài, hết chờ'][a]);
 return [pick(['X5 mới','X2 lặp','X2 ghi 4','Chấm X3']),svg(166,body,key+' có '+point+(ok?' · 3/4':' · phải đối chiếu')),st(['Thêm mã',a===0?1:0],['Xác nhận',ok?'Có':'Cần kiểm']),['Thêm một mã mới. Bài X3 cũ vẫn ở trạng thái chờ.','Lặp đúng điểm không làm phát sinh một bài mới.','Cùng mã, hai điểm. Chưa biết thứ tự chính thức nên không chọn theo vị trí hàng.','Không có mã mới. Tỷ lệ khớp trường hợp thêm X5 nhưng số bài khác.'][a]];
});
M(23,5,'loc-diem','Theo từng điểm qua điều kiện lọc','Đổi phép lọc. So cách máy nhìn số 0 và giá trị chưa có.',({a,b,pick,other})=>{
 let v=[[0,5,null,9],[0,0,null,null],[5,5,null,9]][b],q=v.map(x=>a?!!x:x!==null),n=q.filter(Boolean).length,k=v.filter((x,i)=>q[i]&&x>=5).length;
 let body=rr([['Điểm',v.map(x=>x??'None'),sky],[a?'if x':'Có điểm',q.map(t=>t?'Giữ':'Bỏ'),(z,i)=>q[i]?mint:v[i]===0?red:sub],['Góp tử',v.map((x,i)=>q[i]?(x>=5?1:0):'·'),gold]]);
 return [pick(['Chỉ bỏ None','Kiểm if x'])+other(['Có một 0','Có hai 0','Không có 0']),body,st(['Được giữ',n],['Đạt',k],['Tỷ lệ',n?pct(k/n):'Chưa có',sky]),b===2?'Không có số 0 nên bộ này chưa phân biệt hai cách lọc.':a?'Điều kiện if x làm mất cả điểm 0 hợp lệ.':'Mọi điểm số hợp lệ dù bằng 0 đều được giữ.','Khác với điểm cá nhân, n là số lượng không âm. Dùng điều kiện n trước phép chia chặn đúng tình huống mẫu bằng không.'];
});
M(23,6,'kiem-tong','Đủ tổng có giữ đúng điểm 5?','Thử bốn cặp điều kiện đạt và trượt. Mỗi cột là một bài, hàng cuối cho số nhóm nhận bài đó.',({a,pick})=>{
 let flags=[[true,false],[false,false],[false,true],[true,true]][a],hi=[0,+flags[0],1],lo=[1,+flags[1],0],both=hi.map((x,i)=>x+lo[i]),total=sum(both);
 return [pick(['Đúng mốc','Bỏ cả hai','5 vào trượt','5 vào cả hai']),rr([['Điểm',[0,5,9],sub],['Đạt',hi,mint],['Trượt',lo,gold],['Số nhóm',both,v=>v===1?sky:red,(v,i)=>i===1]]),st(['Tổng nhận',total],['Khớp tổng',total===3?'Có':'Không'],['Đúng mốc',a?'Không':'Có',a?red:mint]),['Điểm 5 thuộc đúng một nhóm và chính là nhóm đạt.','Tổng thiếu một vì 5 ở ngoài cả hai nhóm.','Ba bài đều có đúng một nhóm mà điểm 5 bị đưa nhầm sang nhóm trượt.','Tổng thừa một vì 5 được tính hai lần.'][a]];
});
M(23,7,'moc-gio','Từ X3 tới kết quả trường','So bản tám giờ với lúc nhận thêm điểm. Lần cuối giữ nguyên dữ liệu cũ, chỉ thay quy định.',({a,pick})=>{
 let dx=[2,3,2,1][a],nx=[3,4,4,3][a],y=a===3?0:1,k=dx+y,n=nx+6;
 let body=chit(16,18,150,43,'X · '+dx+'/'+nx,gold)+chit(205,18,150,43,'Y · '+y+'/6',a===3?gold:mint)+chit(394,18,150,43,'Z · chưa có',sub)+[91,280,469].map((x,i)=>edge([x,66],[217+i*62,115],i===2?sub:sky,1.8,2)).join('')+chit(167,120,225,50,'Cả trường · '+k+'/'+n,sky)+small(280,197,['Từ 5 · X3 chưa chấm','Từ 5 · X3 được 5','Từ 5 · X3 được 4','Trên 5 · X3 chưa chấm'][a]);
 return [pick(['8 giờ','X3 có 5','X3 có 4','Đổi ngưỡng']),svg(216,body,'X '+dx+'/'+nx+', Y '+y+'/6, Z chưa có. Gộp '+k+'/'+n),st(['Đạt',k],['Đã chấm',n],['Chờ',12-n,sky]),['Hai lớp có điểm. Z chưa góp bài vào mẫu.','X3 tăng cả tử lẫn mẫu. Y không phải tính khác.','Tử giữ nguyên nhưng mẫu tăng.','Đổi cách xét điểm 5 làm cả X lẫn Y thay đổi.'][a]];
});
M(23,8,'trong-so','Chia chiều dài cho từng lớp','Tổng chiều dài giữ nguyên. Vệt đậm là phần đạt trong đoạn dành cho lớp đó.',({a,pick})=>{
 let x=a?1/2:1/3,v=2*x/3+(1-x)/6;
 let body=note(a?'Mỗi lớp một nửa':'Ba bài X và sáu bài Y')+[[0,x,2/3,mint,'X'],[x,1-x,1/6,gold,'Y']].map(([offset,u,q,c,k])=>{
 let l=39+482*offset,w=u*482;
 return box(l,75,w,42,c,0,.16)+box(l,75,w*q,42,c,0,.86)+tx(l+w/2,60,k+' · '+(k==='X'?'2/3':'1/6'),c,16)+small(l+w/2,146,'Trọng số '+pct(u),c);
 }).join('');
 return [pick(['Theo bài','Theo lớp']),svg(167,body,'Trọng số X '+pct(x)+', Y '+pct(1-x)+'. Chung '+pct(v)),st(['X',pct(x)],['Y',pct(1-x)],['Chung',pct(v),sky]),a?'Hai lớp có trọng số như nhau, trung bình thành 5/12.':'Trọng số của Y gấp đôi X nên kết quả gộp chỉ còn 3/9.'];
});
M(23,9,'con-cho','Ba kết quả cuối thay đổi điều gì?','Chọn số bài chờ đã có điểm mới và xem cả trường hợp tất cả điểm mới đạt hoặc đều trượt.',({s,a,pick})=>{
 let t=s.k??1,lo=3+(a?0:t),hi=lo+3-t;
 let body=note('12 bài · giả sử điểm mới đều '+(a?'dưới mốc':'đạt'))+times(12,i=>{
 let v=i<lo?'Đ':i<lo+6+(a?t:0)?'X':'?',c=v==='Đ'?mint:v==='X'?gold:sub;
 return chit(17+44*i,57,39,43,v,c);
 })+small(280,133,'Đ là đạt · X là dưới mốc · ? là chờ')+small(280,163,'Cần từ bốn bài đạt để đủ một phần ba',sky);
 return [pick(['Điểm mới đều đạt','Điểm mới đều trượt'])+range('k','Bài mới có điểm',t,0,3),svg(181,body,'Từ '+lo+' tới '+hi+' bài đạt trong mười hai, '+(3-t)+' đang chờ.'),st(['Ít nhất',lo+'/12'],['Nhiều nhất',hi+'/12'],['Đủ 1/3?',lo>=4?'Chắc đủ':hi<4?'Không':'Chưa rõ',sky]),lo>=4?'Đã có ít nhất bốn đạt. Những bài còn chờ không thể làm giảm số này.':hi<4?'Đã hết bài chờ. Ba bài đạt chưa đủ một phần ba.':'Kết quả cuối còn tùy những bài chưa chấm.'];
});

})();

;(()=>{
const n=26,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const bloom=(x,y,c,o=1)=>times(5,j=>{let a=j*2*Math.PI/5;return dot(x+Math.sin(a)*7,y+Math.cos(a)*7,5,c)})+dot(x,y,4,deep);
function flower(a){
 return svg(194,tx(140,27,'Hôm qua · 8 bông',ink,17)+tx(420,27,'Hôm nay · 12 bông',ink,17)+
  times(2,i=>box(16+280*i,42,247,114,mint,10,.07)+times(i?12:8,j=>bloom(70+i*280+j%4*47,65+35*Math.floor(j/4),i?(j<8-a?mint:gold):j<8-a?mint:red)))+
  tx(140,182,a+' bông đã khép',red,15)+tx(420,182,(4+a)+' bông mới mở',gold,15),'Hai mốc 8 và 12, '+a+' bông khép, '+(4+a)+' bông mới mở, '+(8-a)+' bông cũ còn mở.')
}
covers[n]=()=>flower(2);
m(1,'hoa','Bông mới mở hay số đang mở?','Giữ nguyên hai lần đếm. Nếu giữa hai lần có thêm bông đã khép thì phải có bao nhiêu bông mới?',({s})=>{
 let k=s.k??0;return [range('k','Bông cũ đã khép',k,0,8),flower(k),st(['Còn mở',8-k],['Mới mở',4+k],['Thay đổi ròng','+4']),k?'Những bông màu vàng bù cả phần đã khép rồi mới làm số đang mở tăng bốn.':'Bốn bông mới mở là trường hợp không bông nào khép.', 'Giả sử mỗi bông cũ chỉ có thể còn mở hoặc đã khép, bông mới không kịp khép giữa hai lần. Nếu bỏ giả định cuối, ta còn có thể bỏ sót cả một lượt mở rồi khép.']
})
m(2,'so','Một bảng, hai hướng đọc','Bạn cần theo từng cây hay so cả vườn theo ngày?',({a,pick})=>{
 const t=a?['Thứ hai','Thứ ba']:['Cây A','Cây B'];
 return [pick(['Một cây qua hai ngày','Một ngày qua hai cây']),grid(['Cây','Thứ hai','Thứ ba'],[['A',8,12],['B',4,4]],a?[[-1,1],[-1,2]]:[[1,-1],[2,-1]]),st([t[0],a?'12 bông':'+4 bông'],[t[1],a?'16 bông':'0 bông']),a?'Cộng dọc mỗi ngày, không gộp hai lần nhìn thành số bông phân biệt.':'So ngang từng cây. Bất biến ở B không chứng minh từng bông đều còn nguyên.']
})
m(3,'tong','Một đầu vào bị bỏ quên','Thử cho bảng chỉ giữ cây nhiều hoa nhất trong mỗi ngày. Phần thay đổi có lộ lỗi thiếu cây không?',({a,pick})=>{
 const v=a?[8,12]:[12,16];return [pick(['Cả A và B','Chỉ A']),pan([['Bông',v,16,gold,{lab:['Thứ hai','Thứ ba']}]]),st(['Tổng đầu',v[0]],['Tổng sau',v[1]],['Hiệu','+4']),a?'Cả hai tổng đều hụt bốn nhưng hiệu giữ nguyên. Chỉ kiểm hiệu sẽ bỏ sót lỗi.':'Mỗi cây một dòng. Cộng theo từng cột ngày và ghi phạm vi gồm hai cây.']
})
m(4,'nhanh','Cộng rồi trừ, hay trừ rồi cộng?','Theo dõi hai đường đến cùng phép kiểm. Đổi cách gán mức tăng cho từng cây.',({a,b,pick,other})=>{
 const x=b?9:12,y=b?7:4,d=x-8,e=y-4;
 return [pick(['Gom theo ngày','Tính từng cây'])+other(['A tăng 4','Chia lại phần tăng'],'Thử sổ khác'),join(['A · 8 → '+x,'B · 4 → '+y],a?['A · '+sign(d),'B · '+sign(e)]:['Đầu · 12','Sau · 16'],a?[[0,0],[1,1]]:[[0,0],[1,0],[0,1],[1,1]],'Hai lần ghi',a?'Hiệu từng cây':'Tổng hai ngày'),st(['Phép tính',a?d+' + '+e:'16 − 12'],['Hiệu chung','+4']),b?'A tăng một, B tăng ba. Hai tổng không cho biết cây nào đã thay đổi bao nhiêu.':'Khi cùng xét A và B, thứ tự cộng và trừ không đổi kết quả tổng.']
})
m(5,'vuon','Gọi A chưa đủ','Hãy kiểm từng dòng mô tả trước khi xếp hai phiếu vào cùng một cột.',({a,pick})=>{
 let u=['Luống','Cây','Cây'][a],v=a===2?'Có':'Chưa rõ';
 return [pick(['Chỉ cùng tên','Cùng đơn vị','Xác nhận cả quy tắc']),grid(['Sổ','Đơn vị','Lúc ghi','Hoa hé'],[['Nhà','Cây','7 giờ','Có'],['Bên',u,'7 giờ',v]],[[2,a===0?1:3]],a===2?[mint]:[gold]),st(['Thời gian','Trùng'],['Cần kiểm',a===2?'Nguồn, mã':a?'Hoa hé':'Cả đơn vị']),['Một luống có thể có nhiều cây. Đặt hai số ngang nhau chưa đúng cấp.','Hai sổ đã cùng đếm cây. Nếu một bên bỏ hoa hé, số đếm vẫn khác nghĩa.','Ba điều kiện trên khớp. Đó chưa phải bằng chứng hai vườn ghi cùng một cây.'][a]]
})
m(6,'luong','Cùng ba mươi luống chính','Thử đổi phạm vi từ ba mươi luống chính sang cả ba luống xen.',({a,pick})=>{
 let b=a===1;return [pick(['Hỏi riêng luống chính','Hỏi cả luống xen']),tiles(seq(33).map(i=>[i<31?i:b?'?':'·',i<=30?mint:b?gold:sub]),11,'30 luống có hồ sơ, 3 luống xen '+(b?'chưa có':'ngoài phạm vi')),st(['Có hồ sơ',30],['Trong yêu cầu',b?33:30],['Tỷ lệ',pct(30/(b?33:30))]),b?'Ba ô cuối thuộc câu hỏi nhưng chưa có trong sổ.':'Ba ô mờ nằm ngoài phạm vi. Đủ cho câu hỏi hẹp chưa bảo đảm đủ cho vườn.']
})
m(7,'muoi','Hai ô bị che','Thử đổi riêng từng ô chưa biết. Có bao giờ tỷ lệ trên cả mười ô vượt 80%?',({a,b,pick,other})=>{
 const d=[1,1,a?a-1:null,0,1,b?b-1:null,1,0,1,1],z=d.filter(x=>x===1).length,k=d.filter(x=>x==null).length;
 return [pick(['Ô 3 chưa rõ','Ô 3 không','Ô 3 có'])+other(['Ô 6 chưa rõ','Ô 6 không','Ô 6 có'],'Dấu ở ô 6'),svg(134,pad(40,ink,d.map(v=>v==null?['?',gold]:v?['Có',mint]:['0',sub]),'Có hoa, không có hoặc chưa rõ'),z+' ô có, '+k+' ô chưa rõ'),st(['Ô biết rõ',10-k],['Chắc có',z],['Tối đa',z+k]),k?'Tỷ lệ cả vườn nằm từ '+pct(z/10)+' đến '+pct((z+k)/10)+'. Không cần đoán giá trị ở chỗ chưa nhìn.':'Đã điền đủ theo giả định này. Tỷ lệ là '+pct(z/10)+'.']
})
m(8,'tyle','Đi qua mốc 22,5%','Thử thay cặp số nguyên bằng hai mốc triệu ghi gọn. Giữ thanh đo ở cùng thang.',({a,pick})=>{
 const p=a?22:11658691/50818468*100,X=v=>50+(v-21.5)*230;
 return [pick(['Hai số nguyên','11 trên 50']),svg(157,tx(280,25,'Tỷ lệ tính bằng phần trăm',ink,16)+L(50,101,510,101,sub,1.5)+[21.5,22,22.5,23,23.5].map(x=>L(X(x),x===22.5?38:89,X(x),111,x===22.5?red:sub,1.8)+small(X(x),133,nf(x))).join('')+dot(X(p),101,7,gold)+tx(X(p),73,pct(p/100,4),gold,18),'Tỷ lệ '+pct(p/100,4)+' so với ngưỡng 22,5%'),st(['Tỷ lệ',pct(p/100,4)],['Gần nhất',Math.round(p)+'%']),a?'Đổi cả hai số trước khi chia làm kết quả rơi dưới 22,5%. Đây chỉ là cách tái tạo số tròn, chưa biết tác giả đã tính ra sao.':'Giữ 11.658.691 trên 50.818.468, chỉ làm tròn kết quả cuối.']
},raw(26,'276–277'))
m(9,'noi','Bức ảnh có cứu được ô trống?','Một bông nhìn thấy trên ảnh. Cho hiện dần những trường còn thiếu.',({a,pick})=>{
 return [pick(['Chỉ ảnh','Biết là ô 3','Đúng ô và giờ']),join(['Ảnh có hoa'],['Ô 3','Ô 6'],a?[[0,0,a===2?mint:gold]]:[],'Ảnh lúc '+(a===2?'7 giờ':'chưa rõ giờ'),'Phiếu lúc 7 giờ'),st(['Biết vị trí',a?'Có':'Chưa'],['Xác nhận thêm',a===2?'1 ô':'0 ô']),['Chưa biết ảnh thuộc ô nào. Có thể chụp một ô đã đếm.','Đúng ô, nhưng nếu giờ khác ta chưa biết bông có mở ở thời điểm đếm không.','Giả sử ảnh đã xác minh và đúng trạng thái cần ghi, số chắc có tăng từ sáu lên bảy.'][a]]
})
m(10,'bao','75% của những ô nào?','Thử gửi ba phiên bản câu kết cho người chưa từng đến vườn.',({a,pick})=>[pick(['Chỉ 75%','Cho biết 6/8','Kèm hai ô thiếu']),fraction(a===0?[['Tỷ lệ',3,4]]:a===1?[['Đã thấy',6,8]]:[['Đã thấy',6,8],['Ít nhất',6,10,mint],['Nhiều nhất',8,10,sky]]),st(['Phạm vi',a===2?'Cả 10 ô':a?'8 ô':'Chưa biết'],['Tỷ lệ',a===2?'60–80%':'75%']),['Thanh 3/4 là một cách biểu diễn 75%. Không thể suy ra sổ chỉ có bốn ô.','Câu đúng trên tám ô nhìn được. Còn thiếu phạm vi dự kiến.','Câu đủ thông tin nêu hai ô chưa rõ và cả khoảng có thể cho toàn vườn.'][a]])

})();

;(()=>{
const n=27,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const tree=a=>net({'6:40':[51,108],P:[200,44],A:[200,169],K:[350,44],B:[350,125],C:[350,198],G:[508,44]},[['6:40','P'],['6:40','A'],['P','K'],['A','K'],['A','B'],['A','C'],['K','G']],[[0,1],[0,1,2,3,6],[1,4],[1,5]][a],mint,null,['Một lần thấy đi tới P và A','K nhận P và A, G sao K','B là ảnh thu nhỏ của A','Nhận xét C dựa trên A'][a],231)
covers[n]=()=>tree(1)
m(1,'the','Theo đường đi của một lần thấy chim','Chọn thẻ cuối rồi lần ngược những mũi tên sáng. Thử đếm các lần quan sát đầu tiên.',({a,pick})=>[pick(['P và A','Bản sao G','Ảnh báo B','Nhận xét C']),tree(a),st(['Số thẻ',6],['Sự kiện gốc',1]),['Phiếu và ảnh được lập cùng buổi. Sáu nút mang chữ kể về cùng một sự kiện.','Qua G ta còn kiểm được nội dung K đã chép, chưa thêm buổi thấy chim.','B nhỏ hơn ảnh A. Hai kích thước khác nhau vẫn kể về cùng lúc 6 giờ 40.','C có thể là một cách diễn giải mới của ảnh cũ. Đếm thêm nhận xét, giữ nguyên số sự kiện.'][a]])
m(2,'cua','Chọn quầy theo câu muốn hỏi','Tới đúng quầy để xem ảnh, xác minh tên hay xem thư viện nhận lúc nào?',({a,pick})=>[pick(['Màu lông','Lần nhận','Ý kiến sửa']),join(['Cổng chung'],['Ảnh gốc A','Thẻ nhận K','Nhận xét C'],[[0,a]],'Nơi mở','Hồ sơ cần đọc'),st(['Cần đối',['Ảnh','Ngày nhận','Căn cứ sửa'][a]],['Cấp',['Hình','Lưu trữ','Diễn giải'][a]]),['Vẫn phải xem ánh sáng và góc chụp có cho phép đọc màu hay không.','Thẻ nhận phản ánh sự kiện thư viện nhập ảnh. Đừng đổi thành giờ thấy chim.','C cho biết người sau giải thích thế nào, có thể cần mở A để đánh giá căn cứ.'][a]])
m(3,'ban','K và G khớp ở ngày nào?','Cho bản dự phòng nhận thêm tin trễ. Việc cập nhật có tạo thêm nguồn quan sát?',({s})=>{
 const k=s.k??6,v=k>=9;
 return [range('k','Đã đồng bộ tới ngày',k,6,10),svg(156,tx(283,26,'Ngày trong cùng tháng',sub,15)+['K','G'].map((name,i)=>tx(41,70+56*i,name,ink,17)+seq(5,6).map((d,j)=>rect(73+j*95,43+i*56,90,d,i===1&&d>k?sub:d===9?gold:mint)).join('')).join(''),'K được sửa ngày 9, G có tin tới ngày '+k),st(['G còn thiếu',v?'Không':'Bản sửa'],['Lượt gốc',1]),v?'G đã có bản sửa ngày 9. Việc sao chép thay độ mới của thẻ, chưa tạo lượt quan sát khác.':'G đã ghi phần cũ nhưng không thể xác nhận nội dung thay đổi ngày 9.']
})
m(4,'anh','Vệt màu và lời gắn tên','Giữ hình chim, thay độ rõ của ảnh. Xem lại sức nặng của lời chú.',({a,pick})=>{
 const bird=dot(223,115,56,mint)+dot(268,74,40,mint)+path('M302 62 L346 77 L302 81Z',gold,2,gold)+dot(279,68,6,deep)+path('M248 51 Q267 40 291 50',a===0?'#ffffff':mint,7)+path('M196 110 Q163 153 104 159 L140 123 Z',gold,1,gold)+L(207,152,199,181,gold,3)+L(235,154,229,181,gold,3)+L(60,184,357,184,sub,3)
 return [pick(['Vệt rõ','Vùng bị che','Chỉ còn lời']),svg(205,(a===2?rect(74,62,246,'Ảnh chưa có',sub,79):bird)+(a===1?box(211,24,98,38,deep,1,.98)+small(260,49,'Bị che'):'')+rect(365,84,178,'C · Có vệt',gold),'Chim minh họa. '+['Vệt nhìn rõ','Phần trên mắt bị che','Chỉ còn nhận xét'][a]),st(['Lời C','Có vệt'],['Hình',a?'Chưa xác nhận':'Thấy vệt']),a?'Chưa xác nhận bằng hình cũng không bác được lời C.':'Một vệt trắng hỗ trợ mô tả. Một đặc điểm chưa chắc đủ để định tên loài.']
})
m(5,'vai','Mỗi chỗ có một thế mạnh','Nếu chỉ giữ một dấu vết, điều gì còn kiểm được trực tiếp?',({a,pick})=>[pick(['Danh pháp','Ảnh ngày đầu','Lịch xem lại']),join(['Hồ sơ tên','Kho ảnh','Thẻ duyệt'],['Tên đổi','Đặc điểm','Ngày sửa'],[[a,a]],'Phần còn giữ','Điều cần kiểm'),st(['Trả lời được',1],['Phần cần tìm',2]),['Biết tên nào từng được dùng. Chưa kiểm cách nhận ra con chim.','Có thể đối vệt lông, chưa giải thích quy tắc đổi tên sau này.','Biết lúc nào người ta xem lại. Cần tìm phiếu tên và ảnh để biết vì sao.'][a]])
m(6,'lich','Một địa chỉ đổi và một nơi mới','Thử cộng các địa chỉ mới. Tách trường hợp thay địa chỉ khỏi mở thêm nguồn.',({a,pick})=>{
 const z=a>0,k=a===2;return [pick(['Lúc chốt','Địa chỉ đổi','Thêm thư viện']),tiles(seq(21).map(j=>[j===21?k?'+1':'·':j===20&&z?'20′':j,j===21?k?gold:sub:j===20&&z?sky:mint]),7,'Có '+(k?21:20)+' nơi'+(z?', nơi 20 đổi địa chỉ':'')),st(['Nơi khác nhau',k?21:20],['Địa chỉ từng thấy',20+Number(z)+Number(k)]),k?'Giả sử mỗi nơi có một địa chỉ lúc đầu. Hai địa chỉ mới chỉ tăng một nơi khác.':z?'Nơi 20 đã chuyển. Cần giữ mối nối từ địa chỉ cũ.':'Bảng ghi nhận 20 nơi ở thời điểm trước.']
})
m(7,'ma','Một số 07, mấy hồ sơ?','Chọn khóa rồi nhìn hai hàng của khu A và một hàng của khu B.',({a,pick})=>{
 const r=[['A','07','Mây'],['A','07','Mây Trắng'],['B','07','Mây']],k=r.map(x=>a===0?x[1]:a===1?x[2]:x[0]+x[1]);
 return [pick(['Chỉ số','Tên thẻ','Khu và số']),grid(['Khu','Số','Tên','Nhóm'],r.map((x,i)=>[...x,1+uniq(k).indexOf(k[i])]),a===2?[[-1,0],[-1,1]]:[[-1,a?2:1]]),st(['Khóa khác',uniq(k).length],['Hàng',3]),['Gộp nhầm cả hai khu.','Hai khóa, nhưng tách sai lịch sử đổi tên và trộn hai khu cùng tên. Tổng đúng chưa đủ.','Hai tên nối về cùng hồ sơ khu A. Mã 07 của khu B là một hồ sơ riêng.'][a]]
})
m(8,'so-do','Đọc V–C–P–016 trên sơ đồ','Thử đổi từng phần của mã. Giữ số cuối và quan sát vị trí thay đổi.',({a,b,pick,other})=>{
 const j=[0,1,2,3][a],k=b?'T':'P',t='V–'+('ABCD'[j])+'–'+k+'–016',id=j*2+(b?0:1);
 return [pick(['Dãy A','Dãy B','Dãy C','Dãy D'])+other(['Phải','Trái'],'Phía của lối đi'),svg(229,tx(160,19,'Trái',sub,15)+tx(400,19,'Phải',sub,15)+L(280,23,280,223,sub,2,'5 6')+times(8,i=>rect(49+256*(i%2),30+49*Math.floor(i/2),206,'ABCD'[Math.floor(i/2)]+'  ·  '+(i%2?'P':'T')+'  ·  016',i===id?gold:sub)),t),st(['Mã bảng',t],['Số cuối','016']),j===2&&!b?'Đây là mã ở bài. Có thể đọc nhờ quy ước V là vườn, C dãy ba và P ở phải.':'Số cuối vẫn là 016. Đổi dãy hoặc phía thì không còn trỏ đúng tấm biển của bài.']
})
m(9,'bang','Một câu có bằng chứng gần nhất nào?','So ba phát biểu của bản tin. Chỉ nối các thẻ thực sự hỗ trợ đúng cấp.',({a,pick})=>{
 const ps=[[[0,0],[1,0]],[[2,1]],[]][a];return [pick(['Một lượt','Đã xem lại','Ba lần thấy']),join(['Phiếu P','Ảnh A','Ý kiến C'],['Một lượt','Đã xem lại','Ba lần thấy'],ps,'Dấu vết','Phát biểu'),st(['Thẻ hỗ trợ',ps.length],['Lượt ghi nhận',1]),['Cần P và A cùng lúc để đối bối cảnh. Hai thẻ vẫn là một sự kiện.','Thẻ C ghi rõ đã xem A. Hỏi thêm lý do và tiêu chí nhận dạng.','Không có ba sự kiện trong sổ đã cho. Không suy rằng ngoài sổ không có sự kiện nào.'][a]]
})

})();

;(()=>{
const n=28,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
function photos(a){
 return svg(178,tx(280,23,['Bốn bồn trên sơ đồ','Bốn ảnh trong sổ','Ba ảnh trong bản tin'][a],ink,17)+
 times(4,i=>{
  const x=20+132*i,on=a!==2||i!==3,c=on?a===0?sky:a===1?mint:gold:sub;
  return box(x,41,123,99,c,7,.13)+(a===0?box(x+28,61,67,58,c,11,.25):on?path('M'+(x+10)+' 126l32 -48 26 34 19 -17 27 31Z',c,1,c)+dot(x+86,69,11,c):L(x+27,63,x+98,118,red,2.5)+L(x+27,118,x+98,63,red,2.5))+tx(x+62,163,a?'MNPQ'[i]:'Bồn '+(i+1),c,15)
 }),['Bốn bồn trước buổi','Bốn ảnh M N P Q','Q bị loại theo quy tắc của bản tin'][a])
}
covers[n]=()=>photos(2);
m(1,'bon','Từ bản vẽ tới bản tin','Đi qua từng thời điểm. Phần nào mới cho thấy có một ảnh không được in?',({a,pick})=>[pick(['Trước buổi','Trong buổi','Sau khi duyệt']),photos(a),st(['Vai trò',['Nền','Ghi nhận','Kết quả'][a]],['Số thấy',a===2?'3 ảnh':a?'4 ảnh':'4 bồn']),['Chưa có bằng chứng mỗi bồn sẽ được chụp.','M, N, P và Q là bốn mã ảnh, chưa biết kết quả duyệt.','Q vắng khỏi bản tin. Chưa thể nói máy không ghi ảnh hoặc ảnh bị mờ.'][a]])
m(2,'the','Một ảnh có thể chiếm mấy dòng?','Tách thẻ M ra nhiều dòng mà giữ cùng mã.',({s})=>{
 const k=s.k??2;return [range('k','Số dòng của M',k,1,5),svg(232,times(k+1,i=>tx(52,32+i*35,i+1,sub,16)+rect(74,9+i*35,114,i===0?'M':i===k?'N':'tiếp',i===k?gold:mint,30)+rect(199,9+i*35,321,i===k?'Ảnh thứ hai':i?'Chi tiết thứ '+i:'Dòng mở đầu',i===k?gold:mint,30)),'M chiếm '+k+' dòng, N một dòng.'),st(['Dòng',k+1],['Hồ sơ',2]),k===1?'Mỗi thẻ một dòng là trường hợp đặc biệt.':'Đếm được hai dấu mở đầu M và N. Dòng nối tiếp chỉ bổ sung chi tiết.']
})
m(3,'chu','Đọc biển MƯA7','Giữ nguyên bốn ký tự. Độ rõ được chấm cho đúng vị trí nào?',({a,pick})=>[pick(['Giữ đủ','Chỉ chữ','Lệch một ô']),grid(['Vị trí','1','2','3','4'],[['Đọc','M','Ư','A','7'],['Độ rõ',...a===1?['?','?','?','?']:a===2?['Thấp','Cao','Cao','Cao']:['Cao','Cao','Cao','Thấp']]],[[2,a===2?1:4]]),st(['Ký tự',4],['Kém rõ',a===1?'Không rõ':a===2?'M ?':'7']),['Bốn vị trí có bốn nhãn theo đúng trật tự.','Chữ vẫn còn nhưng không biết nơi cần xem lại.','Có đủ bốn nhãn. Xô sai vị trí khiến ta nghi nhầm chữ M.'][a]])
m(4,'vach','Bắt đầu ở vạch mấy?','Kéo vạch trái, giữ vạch phải ở 4. So với số của ô đầu.',({s})=>{
 const k=s.k??1;return [range('k','Vạch trái',k,0,3),strip([...('ABCDEF')],6,k,4,'Vạch bắt đầu từ 0'),st(['Ô đầu',k+1],['Ô cuối',4],['Số ô',4-k]),'Từ vạch '+k+' tới vạch 4 bao các ô '+(k===3?'4':(k+1)+' đến 4')+'. Khi dùng số ô phải cộng một sau khi trừ.']
})
m(5,'lop','Mỗi ô có được tính hai lần?','Tô dải mẹ hoặc hai mảnh con. Đặt chồng rồi phân biệt bề ngang với tổng ghi theo hàng.',({a,pick})=>{
 const t=[...('ABCDEFGH')],p=a!==1,q=a!==0;
 const active=(y,set,on,c,tag)=>row(y,tag,t.map((l,i)=>set.includes(i+1)&&on?i+1:''),c);
 return [pick(['Dải lớn','Hai phần','Đặt chồng']),svg(162,active(29,seq(7,2),p,gold,'R')+active(79,[2,3],q,mint,'R1')+active(129,[6,7,8],q,sky,'R2'),'Các ô được phủ '+(p?'từ 2 đến 8':'2, 3, 6, 7, 8')),st(['Cộng từng hàng',[7,5,12][a]],['Ô khác nhau',p?7:5]),['Dải lớn có bảy ô.','Hai phần rời nhau, có năm ô. Ô 4 và 5 ở giữa chưa thuộc mảnh nào.','Tổng hàng 12 đã lặp năm ô. Gộp vị trí chỉ còn bảy.'][a]]
})
m(6,'vi-tri','Hai nơi đều có thể là cảnh chụp','Thử thêm mốc dễ nhận ra ở rìa ảnh. Đừng âm thầm chọn bồn gần nhất.',({a,pick})=>{
 const p=[[[0,0],[0,1]],[[0,1]],[]][a];
 return [pick(['Chỉ màu hoa','Có biển số','Quá tối']),join(['Ảnh M'],['Bồn 1','Bồn 2'],p,'Vật quan sát','Nơi gợi ý'),st(['Ứng viên',p.length],['Quan hệ',['Mơ hồ','Một nơi','Chưa có'][a]]),['Hai bồn có cùng màu. Mỗi đường là một khả năng, không phải một lần chụp khác.','Giả sử biển số đáng tin và còn nguyên vị trí, nó phân biệt được bồn 2.','Chưa định vị được ảnh. Điều này không xóa việc có ảnh M.'][a]]
})
m(7,'mat','Hai phiếu cùng co về một dòng','Thử giữ lại hoặc bỏ đúng cột nói về góc trái.',({a,pick})=>[pick(['Bỏ cột','Giữ cả cột']),join(['A · Góc bị che','B · Góc rõ'],a?['M · 2 · Che','M · 2 · Rõ']:['M · 2'],[[0,0],[1,a]],'Trước','Sau'),st(['Đầu vào',2],['Phân biệt',a?2:1]),a?'Hai giá trị tách ra được khi giữ đặc điểm cần kiểm.':'Chỉ đọc M và bồn 2 thì không phục hồi được tình trạng góc ảnh.'])
m(8,'ghe','Bao nhiêu phần sân đã vào khung?','Trên sơ đồ cũ có ghế ở ô 4. Hãy thử thay phạm vi ảnh chụp mới.',({s})=>{
 let k=s.k??3;return [range('k','Số ô đầu lối đã chụp',k,1,6),rr([['Bản cũ',['·','·','·','Ghế','·','·']],['Bản mới',seq(6).map(i=>i<=k?'Trống':null),mint]]),st(['Ô 4',k>=4?'Đã thấy':'Ngoài ảnh'],['Vị trí',k+'/6']),k<4?'Không có ghế trong phần ảnh nhưng chưa thấy đúng chỗ cũ.':'Giả sử các ô hiện rõ, ô 4 trống ở lần này. Muốn kết luận ghế bị dời đi đâu cần thêm căn cứ.']
})
m(9,'ban','Một lần chèn rồi một lần bỏ','Theo dõi C và E qua hai lần đổi. Chúng có dịch giống nhau mãi không?',({a,pick})=>{
 const k=['ABCDEF','XABCDEF','XABCEF'][a];
 return [pick(['Bản I','Bản II','Bản III']),svg(208,pad(30,sub,[...'ABCDEF'],'Bản I')+pad(130,ink,[...k].map(x=>[x,x==='C'?gold:x==='E'?mint:sub]),'Đang xem · '+['I','II','III'][a]),'C ở ô '+(k.indexOf('C')+1)+', E ở ô '+(k.indexOf('E')+1)),st(['Ô của C',k.indexOf('C')+1],['Ô của E',k.indexOf('E')+1]),['So ngay trên chính bản gốc.','Chèn X phía trước đẩy cả C và E sang phải.','Khi D biến mất, E về vị trí cũ, C vẫn sang phải một ô.'][a]]
})
m(10,'gio','Chụp lúc nào, nhận lúc nào?','Giả sử có đúng một ảnh. Mở nhãn sự kiện để đọc hai giờ khác nhau.',({a,pick})=>[pick(['Bỏ tên trường','Giữ đúng tên']),stage(a?['Chụp ảnh','Thư viện nhận']:['Giờ','Giờ'],1,['9 giờ 10','9 giờ 45']),st(['Khoảng cách','35 phút'],['Ảnh',1]),a?'Cùng một ảnh có hai sự kiện. Dùng giờ nhận thay giờ chụp sẽ dịch thời gian 35 phút.':'Thiếu tên trường, chưa biết hai giờ tả hai việc gì.'])
m(11,'duyet','Cả giờ và chữ ký','Tạo bốn phiếu kiểm. Thử lần lượt từng quy tắc và đếm những phiếu lọt nhầm.',({a,pick})=>{
 const d=[[1,1],[1,0],[0,1],[0,0]],v=d.map(([t,c])=>!!(a===1?t:a===2?c:t&&c));
 return [pick(['Cần cả hai','Chỉ giờ','Chỉ ký']),grid(['Phiếu','Có giờ','Có chữ ký','Kết quả'],d.map(([t,c],j)=>['ABCD'[j],t?'Có':'Thiếu',c?'Có':'Thiếu',v[j]?'Giữ':'Loại']),v.map((x,i)=>x?[i+1,3]:null).filter(Boolean),[mint,red]),st(['Đã giữ',v.filter(Boolean).length],['Lọt nhầm',a?1:0]),['Dùng cả hai điều kiện chỉ giữ phiếu A trong bộ thử này.','B có giờ nhưng không có chữ ký.','C có chữ ký nhưng thiếu giờ. Đây là trường hợp giúp phát hiện lỗi.'][a]]
})

})();

;(()=>{
const n=29,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const days=[15,35,60,null,10,40],ids=['A₁','A₂','B','C','D₁','D₂'],colors=[gold,gold,mint,sub,sky,sky];
function hall(d,sel=''){
 return svg(244,tx(23,22,'Phút',sub,15,'start')+[0,15,30,45,60].map(v=>L(59,194-v*2.6,533,194-v*2.6,line,1.5,'4 4')+small(46,199-v*2.6,v,sub,'end')).join('')+
  d.map((p,j)=>{let x=68+80*j,v=p??0,c=p==null?sub:j===3?red:colors[j];
   return box(x,194-v*2.6,55,v*2.6,c,4,.4)+tx(x+27,185-v*2.6,p==null?(sel&&j!==3?'×':'?'):p,c,16)+tx(x+27,220,ids[j],c,16)
  }).join(''),'Phút mỗi lượt. '+d.map((v,i)=>ids[i]+' '+(v??'thiếu')).join(', '))
}
covers[n]=()=>hall(days);
m(1,'cua','Cửa vào và quầy mượn','Thử bỏ hai lượt không mượn cuốn nào. Những người nào vừa khuất khỏi phép tính?',({a,pick})=>{
 let d=days.map((v,i)=>a&&[2,5].includes(i)?null:v),z=d.filter(x=>x!=null);return [pick(['Dựa vào sổ cửa','Giữ lượt có mượn']),hall(d,a),st(['Có giờ',z.length],['Phút',sum(z)],['Trung bình',nf(avg(z))]),a?'Dấu × chỉ hai lượt bị bỏ, gồm cả lượt 60 phút. Dấu ? của C là thiếu giờ.':'Năm lượt có đủ giờ. Mẫu số vẫn chưa bao gồm lượt C.']
})
m(2,'mau','Cùng 160 phút, đổi mẫu số','Một lượt của D có thể được ghi tách thành hai. Thử thay cả cách gộp lẫn cách ghi.',({a,b,pick,other})=>{
 let v=a?[50,60,50]:[15,35,60,10,...(b?[10,30]:[40])],t=a?['A','B','D']:['A','A','B','D',...(b?['D','D']:['D'])];
 return [pick(['Chia theo lượt','Gom theo người'])+other(['Giữ lượt 40','Tách 10 và 30'],'Lượt cuối'),pan([['Phút',v,60,t.map(x=>({A:gold,B:mint,D:sky})[x]),{lab:t}]]),st(['Tổng',sum(v)],['Mẫu số',v.length],['Phút',nf(avg(v))]),a?'Tổng mỗi người giữ nguyên. Tách bớt một lượt không đổi trung bình các tổng theo người.':b?'Sáu lượt có số, thời gian trung bình giảm dù tổng không đổi.':'Hai lượt A, một B và hai D. C chưa có số nên được báo riêng.']
})
m(3,'tang','Từ năm lượt trở về hai mẫu','Thử tô từng cấp trên cùng một cây. Tại cấp nào bạn chưa biết số cá thể?',({a,pick})=>{
 const p={'L1':[72,26],'L2':[72,70],'L3':[72,115],'L4':[72,160],'L5':[72,205],M1:[278,48],M2:[278,160],N1:[479,104]},e=seq(5).map(i=>['L'+i,i<=2?'M1':'M2']).concat([['M1','N1'],['M2','N1']]),k=[['L1','L2','L3','L4','L5'],['M1','M2'],['N1'],[]][a];
 return [pick(['Lượt','Mẫu','Nghiên cứu','Cá thể']),net(p,e,[],mint,k,k.length?k.join(', '):'Thiếu khóa cá thể',234),st(['Có thể đếm',k.length||'Chưa rõ'],['Từ',a===3?'Thiếu khóa':'Mã trên hình']),['Mỗi lượt có một mã riêng.','Mẫu M2 có ba lượt và M1 có hai.','Một nghiên cứu không có nghĩa một mẫu.','Sơ đồ không có đường nối từ mẫu tới cá thể, nên chưa chốt được.'][a]]
})
m(4,'ban','Đi về sổ gốc','Một tài liệu thứ hai lấy lại cùng bảng cũ hay ghi một lần mới?',({a,pick})=>[pick(['Dẫn lại','Đo độc lập']),join(a?['Bảng I','Bảng II']:['Bảng I'],['Bài A','Bài B'],[[0,0],[a,1]],'Số liệu gốc','Tài liệu'),st(['Bài',2],['Bảng khác',1+a]),a?'Hai nguồn chỉ độc lập theo giả định có đo riêng trong ví dụ này. Ít nhất phải kiểm cách chúng thu và chọn mẫu.':'Hai đường dẫn quay về cùng một bảng. Số lần đo không tự nhân hai.'])
m(5,'ke','Tìm giá Thiếu nhi qua hai đợt','Giữ nguyên số 07, rồi thử giữ nguyên vật.',({a,pick})=>[pick(['Cùng số','Cùng giá sách']),join(['07 · Thiếu nhi'],['07 · Báo','19 · Thiếu nhi'],[[0,a]],'T1','T2'),st(['Số sau',a?'19':'07'],['Nơi đặt',a?'Tầng hai':'Trệt']),a?'Phiếu chuyển kệ xác nhận giá Thiếu nhi sang tầng hai và được đánh 19.':'07 không đổi nhưng tên phòng khác. Cần kiểm sự kiện đổi mã.'])
m(6,'hien','Cùng thấy năm, khác một lượt','X ẩn lượt 4. Thử cho Y đổi điều kiện ẩn sang lượt 3.',({a,pick})=>{
 const v=a?3:4,ls=k=>seq(6).map(i=>i===k?'×':i);return [pick(['Y ẩn 4','Y ẩn 3']),rr([['X',ls(4),gold],['Y',ls(v),mint]]),st(['Mỗi bên','5 lượt'],['Chung',5-a]),a?'Còn cùng 1, 2, 5 và 6. Chỉ nhìn độ dài danh sách sẽ bỏ sót lệch này.':'Cùng năm mã, còn phải so giá trị gắn với từng mã.']
})
m(7,'lich','Cùng 50 phút, ai từng ngồi hơn nửa giờ?','Chuyển cách chia tổng qua từng lượt. Đọc mốc 30 trên cùng một thước.',({a,pick})=>{
 let q=a?[5,15,30]:[15,35];return [pick(['Lịch sử I','Lịch sử II']),pan([['Phút',q,40,gold]]),st(['Tổng',sum(q)],['Dài nhất',Math.max(...q)],['Hơn 30',q.some(x=>x>30)?'Có':'Không']),a?'30 phút vừa tới ngưỡng, chưa vượt.':'Lượt 35 phút đủ bác câu không bao giờ ở hơn nửa giờ.']
})
m(8,'quyet','Lượt chưa ghi giờ quyết định thế nào?','Kéo thời gian C, thử ở 19, 20 và 21 phút. Chuyển giữa vượt và đạt ít nhất.',({a,s,pick})=>{
 let x=s.x??20,d=days.slice();d[3]=x;const m=sum(d)/6,k=a?m>=30:m>30;
 return [range('x','Thời lượng của C',x,0,60,1,' phút')+pick(['Vượt 30','Từ 30 trở lên']),hall(d),st(['Sáu lượt',sum(d)],['Trung bình',nf(m)],['Tiêu chí',k?'Đạt':'Chưa',k?mint:red]),x===20?'Đúng bằng 30. Dấu bằng của điều kiện là toàn bộ khác biệt.':x>20?'Tổng trên 180. Đủ cho cả hai cách đặt tiêu chí.':'Tổng dưới 180. Trung bình 32 phút ban đầu chỉ đúng ở năm lượt đủ giờ.']
})
m(9,'chot','Cập nhật riêng C hay sửa cả A?','Thử giữ riêng năm mã cũ để xem trung bình đổi do đâu.',({a,pick})=>{
 let old=160+Number(a===2)*6,total=old+(a?32:0),d=a?6:5;
 return [pick(['Bản I','Thêm C = 32','C = 32, A thêm 6']),grid(['Sổ','Phút','Số lượt','TB'],[['Năm mã cũ',old,5,nf(old/5)],['Đã điền',total,d,nf(total/d)]],[[1,1],[2,1]]),st(['Mã cũ',nf(old/5)],['Mọi lượt đủ',nf(total/d)]),['Giữ một dòng trống cho C.','Thêm đúng bằng trung bình cũ nên tỷ số giữ nguyên dù phạm vi tăng.','Ngay năm mã cũ cũng đổi số. Đừng quy mọi khác biệt cho C.'][a]]
})

})();

;(()=>{
const n=30,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const timeline=a=>{
 const y=['2004','2006','2009','2013'],labs=['NCBI35','NCBI36','GRCh37','GRCh38'],names=['hg17','hg18','hg19','hg38'];
 return svg(213,L(71,99,489,99,sub,2)+times(4,i=>{let x=71+139*i,c=i===a?gold:sub;
 return book(x-47,6,labs[i],c,'',73,94)+L(x,78,x,145,c,1.5)+dot(x,99,6,c)+rect(x-43,126,86,names[i],c,36)+tx(x,193,y[i],c,16)}),y[a]+' · '+labs[a]+' và '+names[a])
}
covers[n]=()=>timeline(2);
m(1,'nam','Đi bằng năm, đừng đoán bằng số','Chọn năm trên bốn hàng lịch sử trong sách. Hai tên nào đi cùng nhau?',({a,pick})=>[pick(['2004','2006','2009','2013']),timeline(a),st(['Thế hệ',35+a],['Nhãn',['hg17','hg18','hg19','hg38'][a]]),a===3?'Ở hàng cuối hai số trùng nhau. Quy tắc cộng 18 của ba hàng trước sẽ sai.':'Số trên hai nhãn lệch 18 ở hàng này. Đó là ghi nhận, chưa phải luật.'],raw(30,298))
m(2,'sach','Phiếu cũ còn chỉ đúng chỗ?','Đặt phiếu bìa xanh bên hai bản in. Xem lại theo số dòng rồi theo nội dung.',({a,pick})=>{
 const o=['39 · Đá','40 · Biển','41 · Lá'],v=a?['41 · Đá','42 · Biển','43 · Lá']:['39 · Lời','40 · Bìa','41 · Đá'];
 return [pick(['Giữ số 40','Tìm nội dung']),join(o,v,a?[[0,0],[1,1],[2,2]]:[[1,1,red]],'Bìa xanh','Bìa nâu',a?1:0),st(['Trích dòng','40 cũ'],['Tìm thấy',a?'42 mới':'40 mới']),a?'Ví dụ chỉ chèn thêm hai dòng phía trước. Dòng có chữ Biển nay là 42.':'Cùng địa chỉ 40 chỉ hai nội dung khác nhau.']
})
m(3,'va','Thêm một tờ có hai cách','So tờ kẹp cuối với lần dàn trang lại. Địa chỉ thứ ba đang chỉ trang nào?',({a,pick})=>{
 let x=['T1','T2','T3','T4'],q=a===2?['T1','T2','Mới','T3','T4']:x.concat(a===1?['Phụ']:[]);
 return [pick(['Bản cũ','Đính kèm','Chèn vào giữa']),svg(205,pad(33,sub,x,'Bốn trang đầu')+pad(127,ink,q.map(v=>[v,v==='T3'?mint:gold]),'Sau thay đổi'),'Trang T3 ở vị trí '+(q.indexOf('T3')+1)),st(['Số tờ',q.length],['T3 ở vị trí',q.indexOf('T3')+1]),['Chưa có phần bổ sung.','Phụ lục được kẹp cuối. Mọi địa chỉ cũ còn nguyên.','Bổ sung nằm trong thân bài, T3 dịch từ 3 sang 4. Đây là một ví dụ đổi bản lớn.'][a]]
})
m(4,'cap','Chỗ trống và chỗ có hai ứng viên','Chọn một dòng cũ. Đếm số đích có thể trước khi chọn một đích.',({a,pick})=>{
 let p=[[0,0],[1,1],[3,2],[3,4],[4,3]].filter(([i])=>i===a);
 return [pick(['39','40','41','42','43'],'Dòng cũ'),join(['39 · Đá','40 · Biển','41 · Bỏ','42 · Sồi','43 · Kết'],['41 · Đá','42 · Biển','43 · Sồi','44 · Kết','70 · Sồi'],p,'Bản cũ','Bản mới'),st(['Dòng cũ',39+a],['Ứng viên',p.length]),p.length===2?'Cả 43 và 70 có cụm cần tìm. Dùng ngữ cảnh để phân biệt.':!p.length?'Dòng 41 đã bỏ, không tự chuyển tới một số gần nhất.':'Có một cặp xác nhận theo bảng giả.']
})
m(5,'hieu','Hai hiệu trên cùng một thước','Xem số in, rồi thử cho người chép sai đầu phải một đơn vị. Có còn giữ độ rộng?',({a,pick})=>{
 const p=65886334,q=66103176,r=65420651,v=65637493+a;
 return [pick(['Như in','Sửa thử +1 ở cuối']),grid(['Lần','Trái','Phải','Rộng'],[['Đầu',nf(p),nf(q),nf(q-p)],['Sau',nf(r),nf(v),nf(v-r)],['Trước − sau',nf(p-r),nf(q-v),nf(q-p-v+r)]],[[3,1],[3,2],[3,3]]),st(['Trái giảm',nf(p-r)],['Phải giảm',nf(q-v)]),a?'Đây là bản thử lỗi chép, hai độ dịch lệch nhau đúng một và độ rộng tăng một.':'Hai độ dịch bằng nhau và hai hiệu ngang cùng 216.842. Chưa biết nội dung có giống nhau.']
},'Số in trang 301 và bản tự thử sai một đơn vị')
m(6,'ten','Cùng tên hay cùng thẻ?','Hai tên cũ và mới có thể thuộc một thẻ. Đổi khóa để thấy cả lỗi tách lẫn lỗi nhập.',({a,pick})=>[pick(['Gom theo tên','Gom theo mã']),join(['K1 · Mai ơi','K1 · Mùa hè','K2 · Mùa hè'],a?['K1','K2']:['Mai ơi','Mùa hè'],a?[[0,0],[1,0],[2,1]]:[[0,0],[1,1],[2,1]],'Lịch sử','Nhóm'),st(['Hàng',3],['Nhóm',2]),a?'K1 có lịch sử hai tên. Tên Mùa hè xuất hiện ở hai mã.':'Hai nhóm nghe có vẻ đúng. Nhưng lịch sử K1 bị tách và hai thẻ nhập lại theo tên.'])
m(7,'tap','Ba trong bốn hay ba trong năm?','So hai lớp R1–R4 và R1–R3 kèm R5. Chọn tập đang đứng ở mẫu số.',({a,pick})=>[pick(['Chia trên A','Chia trên hợp']),fraction([['Chung',3,a?5:4,gold],['Riêng A',1,a?5:4,sky],...(a?[['Riêng B',1,5,mint]]:[])]),st(['Giao',3],['Mẫu',a?5:4],['Phần chung',pct(3/(a?5:4))]),a?'Có năm khóa từng xuất hiện. Mỗi khóa chung chỉ được đếm một lần.':'Chỉ xét bốn khóa của A. R4 vắng ở B.'])
m(8,'lop','Trích nguồn ở lớp nào?','Chọn câu bạn muốn xác nhận. Xác định đúng lớp trước khi đọc thêm.',({a,pick})=>[pick(['Vị trí','Nguồn nhãn','Bộ lọc']),svg(185,['Bản nền · V1','Chú giải · nhóm K','Cửa sổ · phiên T'].map((v,i)=>rect(48+i*28,130-i*60,395,v,i===a?gold:sub,43)).join(''),'Đang chọn '+['bản nền','chú giải','cửa sổ'][a]),st(['Kiểm',['Hệ mốc','Bên tạo','Lần xem'][a]],['Đã tách','3 lớp']),['Vị trí cần đúng hệ nền, không chỉ tên loài.','Nơi tạo chú giải có thể khác nơi cho xem.','Hai người mở cùng lớp với bộ lọc khác vẫn có thể nhìn số mục khác nhau.'][a]])
m(9,'chat','Hai tiêu chí đảo thứ tự','Giữ 100 mục chuẩn. A nêu 120 trúng 90. B nêu 95 trúng 85. Đổi phía làm mẫu.',({a,pick})=>{
 const x=90/(a?120:100),y=85/(a?95:100);
 return [pick(['Trong tập chuẩn','Trong số đã nêu']),cmp([['A',x*100],['B',y*100]],100,'%'),st(['A',pct(x)],['B',pct(y)],['Cao hơn',x>y?'A':'B']),a?'85 trong 95 có tỷ lệ đúng cao hơn 90 trong 120.':'A tìm ra thêm năm mục đúng trong tập chuẩn.']
})
m(10,'ma','Một bộ đi với ba tập','Khi chỉ có mã bộ, bạn còn chọn được bao nhiêu ứng viên?',({a,pick})=>[pick(['Chỉ bộ K','Thêm mã tập T2']),join(['Bộ K'],['Tập T1','Tập T2','Tập T3'],a?[[0,1]]:[[0,0],[0,1],[0,2]],'Cấp bộ','Thành phần'),st(['Bộ',1],['Còn lại',a?1:3]),a?'Có thêm T2 mới xác định được tập. Muốn trích còn cần đúng lần in.':'Hãy đọc lại phần đính chính về cấp nhận diện ở trang 304.'])
m(11,'moc','Tải sau có phải bản mới hơn?','Đổi trường ngày. Có lúc hai thứ tự trái ngược nhau.',({a,pick})=>[pick(['Ngày công bố','Ngày sao chép']),grid(['Bản','Công bố','Sao chép'],[['A','Tháng 2','Tháng 8'],['B','Tháng 4','Tháng 7']],[[a?1:2,a?2:1]]),st(['Muộn hơn',a?'A':'B'],['Đang xét',a?'Sao chép':'Công bố']),a?'A được chép lại vào tháng 8 nhưng đã phát hành từ tháng 2.':'Ở cùng năm giả định, B được phát hành sau A hai tháng.'])
m(12,'phieu','Từ năm dòng tới ba dòng được so','Thử giữ lại toàn bộ mẫu số ban đầu rồi lọc theo tiêu chí.',({a,pick})=>[pick(['Tất cả','Có ứng viên','Duy nhất']),rr([['Dòng',[39,40,41,42,43]],['Số đích',[1,1,0,2,1],sky],['Giữ',[1,1,0,2,1].map(x=>a===0||a===1&&x>0||a===2&&x===1?'Có':'×'),mint]]),st(['Giữ',[5,4,3][a]],['Còn phải xét',a]),['Năm dòng là phạm vi ban đầu.','Loại dòng 41. Dòng 42 vẫn cần phân xử.','Dòng 41 và 42 đã ra khỏi phần được so. Hãy giới hạn lời kết ở ba dòng.'][a]])

})();

;(()=>{
const n=31,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
function kit(a){
 return svg(224,tx(272,25,'B1 và B2 · hai bản của T8',ink,17)+[0,1].map(i=>{const x=17+i*271;return box(x,45,255,154,line,12,.4)+book(x+13,65,'B'+(i+1),a===2&&i?sub:gold,'T8',112,91)+[0,1].map(j=>rect(x+111,65+j*61,133,j?'Giấy nhận':'Mục lục',a?sub:mint,51)).join('')}).join(''),'Hai cuốn và bốn giấy tờ. Đang đếm '+['mọi vật','cuốn','mã đầu'][a])
}
covers[n]=()=>kit(0);
m(1,'hop','Mở một kiện có hai cuốn','Đếm lại theo ba đơn vị. Màu sáng chỉ các vật đại diện đang đếm.',({a,pick})=>[pick(['Mọi món','Cuốn sách','Đầu sách']),kit(a),st(['Kết quả',[6,2,1][a]],['Đơn vị',['Món','Cuốn','Mã đầu'][a]]),['Hai sách, hai mục lục và hai giấy giao.','Hai cuốn vật lý dù cùng tựa.','B2 mang cùng T8. Chỉ tính T8 một lần, còn cần sổ cũ để biết có mới không.'][a]])
m(2,'can','Tóm tắt cỡ nào?','Mỗi phiếu tóm tắt có 100 chữ. Tăng số cuốn mà giữ riêng độ dài phiếu.',({s})=>{
 const x=s.x??3;return [range('x','Nghìn phiếu',x,1,10),cmp([['Một cuốn mẫu',80],['Tóm tắt gộp',x*100]],1000),st(['Đơn vị trục','Nghìn chữ'],['Gộp',nf(x*100000)]),'Bản tóm tắt riêng thì ngắn. Gộp '+nf(x*1000)+' bản dài gấp '+nf(x*100/80)+' lần cuốn tự đặt 80 nghìn chữ.']
})
m(3,'byte','Đổi riêng quy ước dung lượng','Lấy 284.739 dòng như trong sách. So một đơn vị thập phân với một đơn vị nhị phân.',({a,pick})=>{
 const z=(a?2**30:1e9)/284739;return [pick(['1 GB','1 GiB']),cmp([['Bình quân',z]],4000,' B'),st(['Mẫu số','284.739'],['Byte mỗi dòng','≈ '+nf(z,1)]),a?'GiB là giả định thay thế, không khẳng định tác giả dùng nó.':'1 GB thập phân xấp xỉ 3.512 byte một dòng ở mức dung lượng được báo. Không suy mọi dòng bằng nhau.']
},'Handbook tr. 307 · thử hai quy ước')
m(4,'luot','Cuốn không có lượt ở đâu?','Xem bảng phiếu và bảng chỉ giữ lượt. V2 có còn ở kết quả khi không có ai mượn?',({a,pick})=>{
 const z=a?[0,0,0]:[0,0,0,1];return [pick(['V2 có một lượt','V2 không có lượt']),join(['V1','V2'],['Thứ hai','Thứ tư','Thứ sáu','Thứ năm'].slice(0,z.length),z.map((u,i)=>[u,i]),'Kệ','Lượt mượn'),st(['Cuốn trên kệ',2],['Dòng lượt',z.length],['Mã trên bảng',uniq(z).length]),a?'V2 vẫn còn trên kệ. Dùng bảng lượt thay bảng kê sẽ bỏ quên nó.':'Tên V1 được ghi ba lần khi mỗi dòng là một lượt.']
})
m(5,'lan','Đọc chênh lệch và tỷ số','Chuyển đại lượng. Chọn mức gốc là 1 trên tệp hoặc 4 trên thời gian.',({a,pick})=>{
 const x=a?4:1,y=a?10:9,t=a?'phút':'GB';return [pick(['Dung lượng','Thời gian']),cmp([['Đầu',x],['Sau',y]],10),st(['Tăng',(y-x)+' '+t],['Bằng',nf(y/x)+' lần'],['Tỷ lệ tăng',pct((y-x)/x)]),a?'Hai khoảng thời gian dành cho hai việc khác nhau. Chưa thể kết luận tốc độ cùng một nhiệm vụ.':'Mức sau bằng 900% mốc đầu, phần tăng là 800%.']
},raw(31,307))
m(6,'may','Ca kiểm nào phân biệt được hai quy tắc?','Quầy I đếm theo cuốn, quầy II theo đầu. Đặt một cuốn rồi thêm bản trùng mã.',({a,pick})=>{
 const ls=[['S'],['S','T'],['S','S','T']][a];
 return [pick(['Một cuốn','Hai đầu khác','Thêm bản trùng']),svg(167,ls.map((v,i)=>book(115+i*121,20,v,[gold,mint,sky][i],'Bản '+(i+1),117,96)).join(''),'Mã đầu '+ls.join(', ')),st(['Quầy I',ls.length],['Quầy II',uniq(ls).length]),a===2?'3 cuốn nhưng chỉ 2 đầu. Ca này phân biệt hai cách đếm.':'Hai cách đếm trùng nhau trong ca này. Chưa phân biệt được chúng.']
})
m(7,'giay','Hai giấy, hai cuốn, đủ chưa?','Giữ cả hai giấy. Thử đổi riêng giấy P2 đang trỏ tới ai.',({a,pick})=>[pick(['Mỗi cuốn một giấy','Cả hai cùng B1']),join(['Giấy P1','Giấy P2'],['Cuốn B1','Cuốn B2'],[[0,0],[1,a?0:1]],'Giấy xác nhận','Cuốn thực'),st(['Tờ',2],['Cuốn có giấy',2-a]),a?'Đủ tờ theo tổng nhưng B2 chưa có giấy đi cùng.':'Hai mã đều có một tờ gắn với chính nó.'])
m(8,'ten','Ba lần nhận cùng tên','Đổi cách gộp, giữ nguyên cả ba thời điểm.',({a,pick})=>{
 const r=[['Sáng','Bản nhận','I','B1'],['Trưa','Bản nhận','I','B1'],['Chiều','Bản nhận','II','B1']];return [pick(['Lần nhận','Tên','Nội dung','Vật']),grid(['Lần','Tên','Dấu','Vật'],r,[[-1,a]]),st(['Dòng',3],['Giá trị riêng',uniq(r.map(x=>x[a])).length]),['Ba lần giao nhận dù có trùng nội dung.','Cùng một nhãn mặc định.','Sáng và trưa có cùng nội dung, chiều có bản sửa.','Cả ba đều mô tả B1, không tự tạo thêm cuốn.'][a]]
})
m(9,'dau','Tăng thêm bao nhiêu đầu sách?','Thay mã trên B2 rồi thay sổ cũ. Nhìn hàng mới còn lại sau khi đối.',({a,b,pick,other})=>{
 const old=b?['T8','T9']:['T8'],arr=['T8',a?'T9':'T8'],k=uniq(arr).filter(v=>!old.includes(v)).length;
 return [pick(['B2 vẫn T8','B2 là T9'])+other(['Đã có T8','Đã có cả hai'],'Sổ cũ'),join(arr.map((v,i)=>'B'+(i+1)+' · '+v),old,arr.flatMap((v,i)=>old.includes(v)?[[i,old.indexOf(v)]]:[]),'Trong hộp','Sổ cũ'),st(['Cuốn',2],['Mã trong hộp',uniq(arr).length],['Đầu mới',k]),k?'B2 mang T9 chưa nối về sổ cũ nên tăng một đầu.':'Cả hai cuốn đều thuộc đầu đã có. Có thêm cuốn, chưa thêm đầu.']
})

})();

;(()=>{
const n=32,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const levels=['Tập','Trang cần đọc','Bảng tra'];
function shelves(mode){
 return svg(176,times(5,i=>book(25+i*62,31,['K','L','M','N','O'][i],i===2&&mode===1?red:gold,'',100,56))+rect(360,31,180,'Bảng tra  ?',mode===2?sky:sub,43)+rect(360,91,180,'M · 3 trang trắng',mode===1?red:sub,40)+tx(280,159,'Một đoạn trong bộ A–Z',ink,16),'Năm tập liền nhau từ K đến O. M có ba trang trắng, bảng tra chưa có thông tin. Đang xét '+levels[mode])}
covers[n]=()=>shelves(1)
m(1,'du','Cùng bộ A–Z, ba lời hứa','Bạn có thể ký xác nhận dòng nào?',({a,pick})=>[pick(levels),shelves(a),st(['Bằng chứng',['26 nhãn','Thiếu trang có chữ','Chưa có phiếu'][a]],['Kết luận',['Đủ tên','Cần kiểm M','Chưa rõ'][a]]),['Đối đúng từng tên trong danh sách giao trước khi đếm.','Biết trang trống. Phải biết trang ấy có bắt buộc có chữ trước khi gọi là lỗi in.','Có đủ tên tập vẫn chưa nói gì về bảng tra.'][a]])
m(2,'ten','Một số trên hai giá sách','Hiện thêm nhãn bộ sách. Đâu là ứng viên đã đối đúng?',({a,pick})=>[pick(['Chỉ số tập','Có mã bộ và đợt']),join([a?'A · v2 · Tập 22':'Tập 22'],a?['A · v2 · 22','B · v2 · 22']:['22','22'],a?[[0,0]]:[[0,0],[0,1]],'Sổ','Gáy sách'),st(['Ứng viên',a?1:2],['Cần biết',a?'Quy ước tên':'Bộ và đợt']),a?'Đã thu hẹp tới một cuốn. Sổ quy ước sẽ cho biết hai nhãn có thật sự tương ứng.':'Chỉ số 22 có thể thuộc nhiều bộ.'])
m(3,'dong','Đóng gáy lại','Mỗi số tạp chí có 40 trang. Điều gì đổi nếu đóng chung mà không bỏ trang?',({a,pick})=>[pick(['Năm gáy','Một gáy']),svg(155,times(5,i=>book(a?106+i*68:42+i*98,12,'40',a?gold:[gold,sky,mint,gold,sky][i],'tr.',90,a?68:80))+(a?L(106,108,446,108,gold,4):'')+tx(280,137,'5 số × 40 trang',ink,16),'Năm số, mỗi số bốn mươi trang, '+(a?'chung một gáy':'đóng riêng')),st(['Số cuốn',a?1:5],['Tổng trang',200],['Trang / cuốn',a?200:40]),'Tổng trang bất biến vì giữ nguyên từng trang. Trung bình đổi do mẫu số là số cuốn.'])
m(4,'bay','Bảy hàng đã đủ chưa?','Thử cộng bảy hàng hiện trên mỗi cách nhóm. Đối kết quả với tổng dòng ở trang trước.',({a,pick})=>{
 let z=a?[1486754,827935,247541,165544,164643,110310,88542]:[260686,211594,185122,172067,170613,168949,164447],x=sum(z),d=3091269;
 return [pick(['Theo nơi','Theo loại']),cmp([['Bảy hàng',x],['Tổng dòng',d]],d),st(['Cộng',nf(x)],['Còn lệch',nf(d-x)],['Tỷ lệ',pct(x/d)]),a?'Cộng khớp tuyệt đối. Chỉ suy đủ dòng khi mỗi dòng vào đúng một loại và cùng bản nguồn.':'Còn '+nf(d-x)+' ngoài bảy hàng nếu đây là các nhóm rời. Không thể gán phần chênh cho một nơi cụ thể.']
},raw(32,'312–313'))
m(5,'trang','Một trang nằm trong ba thẻ','Nhích số trang qua mốc 60, 61 và 62. Bao nhiêu dòng cùng mô tả trang này?',({s})=>{
 let q=s.q??61,z=[[51,80],[60,62],[61,61]],k=z.map(([x,y])=>q>=x&&q<=y)
 return [range('q','Trang',q,51,80),svg(173,z.map(([x,y],i)=>tx(112,43+46*i,['Chương','Ví dụ','Chú thích'][i],ink,15,'end')+box(123+14*(x-51),24+46*i,14*(1+y-x),28,k[i]?gold:sub,2,k[i]?.73:.22)).join('')+L(130+(q-51)*14,15,130+(q-51)*14,153,mint,3),'Trang '+q+' đi qua '+k.filter(Boolean).length+' thẻ'),st(['Dòng chứa trang',k.filter(Boolean).length],['Trang đang xét',1]),q===61?'Ba thẻ lồng vào nhau cùng nói tới trang 61. Đếm thẻ sẽ phóng đại số trang.':'Khoảng 60–62 có cả hai đầu. Chỉ duy nhất trang 61 có chú thích này.']
})
m(6,'tu','Tìm đúng một cặp','Trong cặp của X, thử lấy B ở ngăn khác. Còn giữ được cả hai điều kiện không?',({a,pick})=>[pick(['B ở X · V1','B ở X · V2','B ở Y · V2']),grid(['Đầu / đợt','Loại A','Loại B'],[['X · V1','Có','Có'],['X · V2','Có','?'],['Y · V2','Có','Có']],[[2,1],[a+1,2]]),st(['Cùng đầu',a===2?'Không':'Có'],['Cùng đợt',a?'Có':'Không'],['Cặp chắc chắn','Chưa']),['Khác đợt. Có thể tìm đủ A và B ở V1, nhưng đây là câu hỏi về V2.','Cùng đầu, đúng đợt. Ô B cần bằng chứng bổ sung.','Có B ở V2 nhưng lại của Y.'][a]])
m(7,'ke','Khớp chữ hay khớp vị trí?','Khoanh những cuốn ghi 22. Sau đó xác định mình thật sự hỏi trường nào.',({a,pick})=>{
 const hits=[[1,2,3,4],[1,3,4],[1,4]][a];return [pick(['Ở đâu cũng được','Trong tên kệ','Đúng kệ 22']),grid(['Cuốn','Kệ','Ghi chú'],[['A','22','Mới nhận'],['B','31','Rời kệ 22'],['C','122','Chờ trả'],['D','22','Đã kiểm']],hits.map(i=>[i,i===2?2:1])),st(['Cuốn',hits.length],['Đúng hiện tại',2]),['B đã rời đi. C ở kệ 122.','Đã bỏ B. Nhưng 122 vẫn chứa 22.','A và D có giá trị kệ bằng 22.'][a]]
})
m(8,'ngay','Bản nhận có chậm một ngày?','Giữ cố định bản nhận của thứ hai, thay ngày của nguồn để xem lại từng chỗ lệch.',({a,pick})=>[pick(['Thứ hai','Thứ ba · giả định thêm D']),grid(['Mã','Bản nhận','Nguồn'],[['A','v1','v1'],['B','v1',a?'v2':'v1'],['C','?','v1'],['D','—',a?'v1':'—']],a?[[2,-1],[3,-1],[4,-1]]:[[3,-1]]),st(['Khác phiên bản',a?1:0],['C chưa rõ',1],['Mới về sau',a?1:0]),a?'Không lấy thay đổi của B và D để kết tội bản sao ngày hôm trước. C đã có ở nguồn từ đầu.':'C mới là việc cần kiểm trong đúng ngày. D chưa có ở cả hai.'])
m(9,'dia','Năm bản hay mấy đầu?','Xếp lại cùng năm cuốn theo hạng mục muốn báo.',({a,pick})=>{
 let k=[['A1','A2','A3','B1','C1'],['A','A','A','B','C'],['Địa lý','Địa lý','Địa lý','Địa lý','Bản đồ']][a],h=uniq(k);
 return [pick(['Theo bản','Theo đầu','Theo kệ']),join(['A1','A2','A3','B1','C1'],h,k.map((v,i)=>[i,h.indexOf(v)]),'Năm cuốn','Gom theo khóa'),st(['Nhóm',h.length],['Cuốn',5]),a===2?'Địa lý gom cả A và B. Cùng kệ không bảo đảm cùng đầu.':a?'A có ba đợt, vẫn chỉ một đầu A.':'Mỗi bản ở đây khác mã.']
})
m(10,'co','Có sẵn ở đâu?','Một cuốn đang cho mượn, một cuốn ở kho phụ. Kho có chuyển sách lên bàn chưa?',({a,pick})=>[pick(['Chưa chuyển','Đã chuyển']),grid(['Mã','Danh mục','Trên bàn','Đang mượn'],[['X','Có','Không','Có'],['Y','Có',a?'Có':'Không','Không']],[[1,1],[2,1],[2,2]]),st(['Trong sổ',2],['Tại bàn',a],['Bên ngoài',1]),a?'Trên bàn có Y. Cần biết điều kiện sử dụng nếu định sao lại.':'Có trong kho là thông tin về nơi giữ. Chưa nhận tại chỗ.'])
m(11,'sau-muoi','Để hai báo cáo cùng thước','Chọn tổng, trung bình hoặc phần dài nhất. Vì sao không thể nhân phần lớn nhất với 60?',({a,pick})=>{
 let x=[42746242,712437.4,31264301][a],y=50818468;return [pick(['Tổng','Trung bình','Lớn nhất']),cmp([['60 phần',x],['Một phần',y]],y),st(['Tỷ số',pct(x/y,2)],['Chênh',nf(y-x,1)]),['Hiệu 8.072.226 không bằng 11.658.691 ở chương 26. Hai cách mô tả có thể khác nhiều điều kiện.','Chỉ trung bình chưa làm tròn nhân số phần mới hoàn lại tổng.','Phần dài nhất chiếm '+pct(x/42746242,2)+' của tổng bên 60 phần, còn 59 phần chia nhau phần còn lại.'][a]]
},raw(32,321))
m(12,'dong-ho','Bốn chỗ ghi mốc','Phiếu có bốn trường độc lập. Chỉ đổi một trường giữa hai lần ghi.',({a,pick})=>{
 let cols=['Phần mềm','Bộ nền','Chú giải','Ngày xem'];return [pick(cols),grid(['Thuộc tính','Lần trước','Lần này'],cols.map((t,i)=>[t,['2.0','K · 4','R7','12/5'][i],a===i?['2.1','K · 5','R8','13/5'][i]:['2.0','K · 4','R7','12/5'][i]]),[[a+1,-1]]),st(['Mốc đổi',cols[a]],['Mốc giữ',3]),['Phần mềm mới có thể vẫn đọc cùng bộ cũ.','Thay nền khiến cách hiểu vị trí cần được đối lại.','Một cập nhật miêu tả chưa nói bộ nền đổi.','Xem sau một ngày không buộc nội dung phải khác.'][a]]
})
m(13,'chia','Phần khớp đứng về phía nào?','Giữ nguyên 231.819 mục chung. Chọn phía được dùng để chia.',({a,pick})=>{
 let x=231819,y=a?236920:232645;return [pick(['Mốc','Đem so']),grid(['Phía','Đã khớp','Chưa khớp','Tổng'],[['Mốc','231.819','826','232.645'],['Đem so','231.819','5.101','236.920']],[[a+1,3],[a+1,2],[a+1,1]]),st(['Tỷ lệ khớp',pct(x/y,3)],['Phần dư',nf(y-x)]),a?'Phía đem so có mẫu số lớn hơn. Chưa biết mỗi chỗ lệch vì lý do gì.':'Mốc có 826 mục chưa khớp. Không dùng con số này thay cho số dư của phía kia.']
},raw(32,324))
m(14,'zero','Rọi vào số không','Thay số chữ số sau dấu phẩy của phần trăm. Dòng nào vẫn có thể trông như số không?',({a,pick})=>{
 let z=[[64,638389],[45,388538],[6,56635],[11,56614]],k=[1,2,4][a],hit=z.filter(([x,y])=>Number((100*x/y).toFixed(k))===0).length;return [pick(['Một chữ số','Hai chữ số','Bốn chữ số']),grid(['Tử','Mẫu','Tỷ lệ in'],z.map(([x,y])=>[x,nf(y),((100*x/y).toFixed(k)).replace('.',',')+'%']),[[-1,2]]),st(['Nhìn như 0',hit],['Tử bằng 0',0]),a?'Làm tròn chậm hơn cho thấy chênh lệch. Muốn tính tiếp, quay về tử và mẫu.':'Không có dòng nào thực sự bằng không, dù cả bốn đều hiện 0,0%.']
},raw(32,325))
m(15,'cap','Một chữ sửa, bao nhiêu phần khác?','Một đoạn có bốn câu bằng nhau, mỗi câu 25 chữ. Sửa đúng một chữ trong câu thứ hai.',({a,pick})=>{
 let z=[100,4,1][a];return [pick(['Chữ','Câu','Đoạn']),svg(175,times(100,j=>{const c=a===2||(a===1&&Math.floor(j/25)===1)||j===34?red:mint;return box(20+21*(j%25),12+32*Math.floor(j/25),18,26,c,2,j===34?1:.35)})+tx(280,162,'Mỗi hàng là một câu. Chữ sửa được tô đậm.',ink,15),'Một chữ thay đổi ở hàng thứ hai. '+(z-1)+' trên '+z+' đơn vị giữ nguyên.'),st(['Giữ nguyên',(z-1)+' / '+z],['Tỷ lệ',pct((z-1)/z)]),'Cùng một bản sửa. Đổi định nghĩa một đơn vị khớp hoàn toàn sẽ đổi cả tử và mẫu.']
})

})();

;(()=>{
const n=33,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const l=['A1','B1','C1','D1'],r=['D1','B2','E1','A1'];
const cp=a=>join(l,r,a===0?l.map((_,i)=>[i,i]):a===1?[[0,3],[1,1],[3,0]]:[[0,3],[3,0]],'Thứ hai','Thứ sáu')
covers[n]=()=>cp(1)
m(1,'thu','Hai tờ kết quả','Nối theo chỗ trên giấy, mã đầu bài hoặc đúng cả phiên bản. Đường nào mất?',({a,pick})=>[pick(['Vị trí','Mã','Mã và bản']),cp(a),st(['Cặp theo luật',4-a],['Dòng mỗi tờ',4]),['Cùng vị trí trên tờ giấy có thể thuộc hai bài khác nhau.','Chỉ hai dòng A và D giữ nguyên bản, còn B đổi.','D vẫn giữ nguyên nhãn dù chuyển từ cuối lên đầu.'][a]])
m(2,'vai','Một lần hỏi có những vai nào?','Theo mẩu phiếu của Mai từ câu hỏi đến trang kết quả. Một tên quen thuộc đã đủ để lặp lại chưa?',({a,pick})=>{
 let h=['Ý định','Điều kiện','Nơi tra','Kết quả'];return [pick(h),stage(h,a,['Tìm lá','Mùa hè','Bản tin','Bốn thẻ']),st(['Vị trí',a+1],['Vai',h[a]]),['Mai chưa nêu thời kỳ hay năm.','Cần biết cách hiểu “mùa hè” của người lập phiếu.','Thay nơi tra có thể đổi những bài được biên mục.','Giữ đầu ra cùng ngày hỏi để đối lại.'][a]]
})
m(3,'thoi','Sửa mục nào trên phiếu?','Đổi chính tả trên kệ, rồi sửa một câu trong bài. Khi nào bản nội dung đổi?',({a,pick})=>[pick(['Ban đầu','Sửa kệ','Sửa bài']),grid(['Ngày','Nhãn','Bản','Buổi'],[['Hai','Bản tni','1',3],['Ba','Bản tin','1',3],['Sáu','Bản tin','2',4]],[[a+1,-1]]),st(['Mã bài','B'],['Bản nội dung',a===2?'v2':'v1'],['Số buổi',a===2?4:3]),['Nhãn có lỗi đánh máy cố ý.','Tên kệ đã sửa, con số trong bài y nguyên.','Bài thay đổi quan sát từ ba sang bốn. Biết mỗi mã B chưa đủ để dẫn con số.'][a]])
m(4,'va','Phải thỏa cả hai?','Đặt cạnh nhau các bài đúng chủ đề và các bài đúng năm. Đổi một chữ trong yêu cầu.',({a,pick})=>{
 let k=a?[1,2,3]:[1];return [pick(['Cả hai','Ít nhất một']),grid(['Bài','Đúng chủ đề','Đúng năm'],[['M','Có','Có'],['N','Có','Không'],['P','Không','Có'],['Q','Không','Không']],k.map(i=>[i,0])),st(['Được chọn',k.length],['Chưa chọn',4-k.length]),a?'N và P quay lại, Q vẫn ngoài vì không đạt điều kiện nào.':'Chỉ M đáp ứng cả hai câu hỏi cùng lúc.']
})
m(5,'truong','Đổi cách trình bày hay bỏ cột?','Đọc thẻ B và D dưới từng dạng. Còn biết bài nào do hai người cùng viết không?',({a,pick})=>{
 let z=[['B','Thư và Lan','v2'],['D','Lan','v1']];return [pick(['Nguyên thẻ','Đổi thứ tự','Rút tên']),grid(a===1?['Mã','Bản','Người viết']:['Mã','Người viết','Bản'],z.map(([x,y,t],i)=>a===1?[x,t,y]:[x,a===2&&i===0?'Thư…':y,t]),[[-1,a===1?2:1]]),st(['Thẻ',2],['Tên đầy đủ',a===2?1:2]),a===2?'Dấu ba chấm không cho biết còn bao nhiêu người, cũng không cho phép loại tên Lan.':'Cột người viết còn đủ tên. Chuyển vị trí cột vẫn tra được theo nhãn.']
})
m(6,'trang','Thẻ E ở chỗ tiếp giáp','Danh mục báo 12. Thay tờ giấy thứ hai và đếm số mã đã thực sự thấy.',({a,pick})=>{
 let x='ABCDE'.split(''),y=(a?'FGH':'EFG').split(''),k=uniq([...x,...y]).length;return [pick(['E F G','F G H']),join(x,y,a?[]:[[4,0]],'Trang đầu','Trang sau'),st(['Dòng nhận',8],['Mã khác nhau',k],['Chưa thấy',12-k]),a?'Vẫn chưa đủ 12 mục, nhưng lần này không có mã lặp giữa hai trang.':'Số mã khác nhau chỉ là 7. Khoảng thiếu 5 chỉ đúng nếu tổng là 12 mã cùng danh mục và cùng đợt.']
})
m(7,'mot','Ghi mấy ngày?','Cả 12 mục đều đưa ra ngày 9/5. Đếm theo ngày có thể làm mất thông tin nào?',({a,pick})=>{
 const h=['Buổi','Ngày thấy','Ngày đăng'],v=[['S1','S1','S2'],['2/5','2/5','4/5'],['9/5','9/5','9/5']][a],k=uniq(v);return [pick(h),join(['L1 · 4','L2 · 6','L3 · 2'],k,v.map((x,i)=>[i,k.indexOf(x)]),'Lượt và mục',h[a]),st(['Mục',12],['Lượt',3],['Nhóm',k.length]),['Ba lượt nhưng L1 và L2 có chung buổi gốc.','Ở đây tình cờ mỗi buổi vào một ngày riêng. Quy luật ấy không bắt buộc.','Thay hai buổi bằng một ngày đăng sẽ xóa mất phân biệt khi quan sát.'][a]]
})
m(8,'soat','Cùng người cộng, khác cột','Bổ sung một người soát nữa vào L1. Tổng của lượt có đổi không?',({s})=>{
 let t=s.t??2,k=seq(t).map(j=>'Người '+j);return [range('t','Người xem L1',t,1,4),join(['L1 · 4','L2 · 6'],k,[...k.map((v,i)=>[0,i]),[1,t-1]],'Lượt và mục','Người soát'),st(['Tổng lượt mục',10],['Cộng sai',4*t+6],['Dư',4*(t-1)]),t===1?'Khi mỗi lượt có một người, hai kết quả trùng nhau. Hãy tăng số người để lộ sai sót.':'Bốn mục của L1 lặp lại trên '+t+' dòng. Giữ tổng đúng một lần cho mỗi lượt gốc.']
})
m(9,'ten','Từ chữ trên phiếu về mã','Chọn một cách viết. Sổ có bao nhiêu mã tương ứng?',({a,pick})=>{
 const names=['Nắng','Vàng sân','Nắnng'];return [pick(names),join(names,['T1','T2'],a===1?[[1,0],[1,1]]:[[a,0]],'Tên','Mã'),st(['Ứng viên',a===1?2:1],['Nhãn',names[a]]),['Tên chuẩn trong sổ gắn với T1.','Cùng tên quen ở hai mã. Phải bổ sung ngữ cảnh.','Trong chính sổ này cách viết sai đã có đối chiếu với T1. Đừng sửa mọi sổ khác theo phỏng đoán.'][a]]
})
m(10,'bao','Bản tin qua lần sửa thứ ba','Cho phép sửa một chi tiết ở tờ thứ sáu. Theo dõi một bộ ba bằng chứng thay vì chỉ nhìn tổng.',({a,pick})=>{
 let d=[r,['D1','B1','E1','A1'],['D1','B2','C1','A1'],['D1','B1','C1','A1']][a];return [pick(['Gốc','Giữ B1','Giữ C','Giữ cả hai']),join(l,d,l.flatMap((v,i)=>d.flatMap((t,j)=>v[0]===t[0]?[[i,j,v===t?mint:gold]]:[])),'Thứ hai','Thứ sáu'),st(['Dòng',d.length],['Trùng mã',a>1?4:3],['Trùng bản',l.filter(v=>d.includes(v)).length]),['B đổi bản, C vắng, E thêm.','Không đổi bản trên phần chung nhưng có thay thành viên.','Không thay thành viên nhưng B đã đổi bản.','Chỉ còn thay thứ tự. Cạnh nối chéo vẫn có thể chỉ một cặp giữ nguyên.'][a]]
})

})();

;(()=>{
const n=34,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const scores=[[8,6],[7,9]],title=['S3','S8'],figure=a=>cmp([['Mây',scores[a][0]],['Nắng',scores[a][1]]],10);
covers[n]=()=>svg(180,[0,1].map(i=>{const x=18+i*265;return book(x,37,title[i],i?sky:gold,'Chuẩn',107,102)+rect(x+107,37,135,'Mây   '+scores[i][0],gold,50)+rect(x+107,94,135,'Nắng   '+scores[i][1],sky,50)+tx(x+122,167,i?'Tháng tám':'Tháng ba',ink,16)}).join(''),'Hai cuốn sổ S3 và S8 cùng có nhãn Chuẩn. S3 ghi Mây 8 Nắng 6, S8 ghi Mây 7 Nắng 9.')
m(1,'nhan','Giữ nguyên chữ trên gáy','Đi qua hai thời điểm. So độ lớn và dấu của hiệu Mây trừ Nắng.',({a,pick})=>[pick(['Tháng ba','Tháng tám']),figure(a),st(['Nhãn','Bản chuẩn'],['Mã',title[a]],['Mây − Nắng',a?'−2':'+2']),a?'Nắng dẫn hai. Lấy trị tuyệt đối sẽ che mất việc đổi người dẫn.':'Mây dẫn hai. Ghi mã S3 ngay khi đọc số.'])
m(2,'phieu','Đâu là dấu vết đã dùng?','Mở từng phiếu. Lời nào trở nên đủ căn cứ?',({a,pick})=>{
 let v=['Phương tiện','Tên đã khai','Bản đã đọc'];return [pick(['Chìa khóa','Sổ danh mục','Nhật ký lần tính']),stage(v,a,['Có','S3','S8'].map((t,i)=>i<=a?t:'?')),st(['Đã rõ',v[a]],['Bản sử dụng',a===2?'S8':'Chưa rõ']),['Cầm chìa chưa nói đã mở ngăn nào.','Đọc thấy S3 trong sổ. Vẫn chưa biết lần tính đã dùng mã gì.','Nhật ký của lần tính ghi S8. Phải giải thích vì sao S3 xuất hiện trên danh mục.'][a]]
})
m(3,'phong','Đổi riêng phòng hoặc tên','Đi từ thẻ Đỏ · Chuẩn, thử đổi phòng, sau đó quay về Đỏ và đổi tên.',({a,pick})=>[pick(['Đỏ · Chuẩn','Xanh · Chuẩn','Đỏ · Giáo viên']),grid(['Phòng','Quy tắc','Tên','Sổ'],[['Đỏ','K1','Chuẩn','S3'],['Xanh','K2','Chuẩn','S8'],['Đỏ','K1','Giáo viên','S8']],[[a+1,-1]]),st(['Phiếu',a===1?'K2':'K1'],['Kết quả',a?'S8':'S3']),['Điểm gốc dùng K1.','Cùng tên khác phòng dẫn đến khác sổ.','Cùng sổ với phòng Xanh qua tên khác. Không suy ngược duy nhất từ S8.'][a]])
m(4,'trang','Dòng trống buổi sáng','Nhìn cả số đã kiểm và số khai. Khi nào có thể tính một tỷ lệ?',({a,pick})=>[pick(['Sáng','Chiều','Tối']),grid(['Có sổ','Khai','Kiểm xong'],[['Có',a?2:0,a===2?1:'?']],[[1,2],[1,1]]),st(['Phủ kiểm',a===2?'1/2':a?'Chưa biết':'Không xác định'],['Có sổ','Có']),['Không định nghĩa phần đã kiểm trên không dòng.','Có hai mã nhưng chưa biết kiểm bao nhiêu.','Đã kiểm một nửa. Nửa còn lại chưa phải nửa sai.'][a]])
m(5,'cua','Bốn cửa hẹp dần','Đặt tay lên từng điều kiện. Giữ mẫu số chung là số sổ cần.',({a,pick})=>{
 let t=['Có tên','Có địa chỉ','Thấy vật','Đúng bản'];return [pick(t),grid(['Cần','Tên','Địa chỉ','Vật','Đúng'],[['A1','✓','✓','A1','✓'],['B1','✓','✓','B2','×'],['C1','✓','✓','Trống','×'],['D1','✓','?','?','?']],seq(4-a).map(i=>[i,a+1])),st(['Qua cửa này',(4-a)+' / 4'],['Trên toàn bộ',pct((4-a)/4)],['So cửa trước',a?pct((4-a)/(5-a)):'—']),['Mang tên đủ cả bốn.','Chưa rõ vị trí D1.','C có địa chỉ nhưng ngăn trống.','Trong hai cuốn đã thấy, đúng một. Trên bốn yêu cầu, chỉ xác nhận một.'][a]]
})
m(6,'nho','Giữ một số ngăn từ tám giờ','Đi qua từng giờ. So người nhớ ngăn 2 với người tra lại bảng.',({a,pick})=>{
 let k=a===2?'S9':'S3',q=a?'S8':'S3';return [pick(['8 giờ','9 giờ','10 giờ']),join(['Nhớ ngăn 2','Tra lại'],['2 · '+k,'5 · S8'],[[0,0],[1,a?1:0]],'Cách chọn','Ngăn và sổ'),st(['Ghi nhớ',k],['Tra lại',q]),['Cả hai cùng gặp S3.','S3 vẫn ở ngăn 2 nhưng tên chuẩn đã chuyển.','Giữ địa chỉ còn gặp một cuốn hoàn toàn mới. Địa chỉ không phải nội dung.'][a]]
})
m(7,'phu','Việc nào cần xem lại?','Chọn thứ vừa đổi và lần theo các sản phẩm phụ thuộc. Giả sử lời bình đề cập người dẫn.',({a,pick})=>{
 let h=['Sổ S','Quy tắc Q','Bảng màu M','Biểu tượng'],v=a<2?['Hiệu H','Hình V','Lời L','Áp phích A']:a===2?['Hình V','Áp phích A']:['Huy hiệu B'];return [pick(h),join([h[a]],v,v.map((x,i)=>[0,i]),'Vừa đổi','Cần xét lại'),st(['Đầu vào',h[a]],['Việc có thể ảnh hưởng',v.length]),a<2?'Nếu đổi dấu, kiểm cả câu kết luận, dù tệp lời bình do người viết riêng.':a===2?'Ở đây màu chỉ đổi cách trình bày và lời bình không nhắc đến màu.':'Nhánh huy hiệu tách khỏi việc tính và diễn giải điểm.']
})
m(8,'treo','Hình và lời có đi cùng?','Đổi riêng hình và lời dưới áp phích để tìm mâu thuẫn.',({a,b,pick,other})=>[pick(['Hình S3','Hình S8'])+other(['Mây hơn 2','Nắng hơn 2']),figure(a),st(['Số nói',a?'Nắng dẫn':'Mây dẫn'],['Lời nói',b?'Nắng dẫn':'Mây dẫn'],['Kiểm',a===b?'Khớp':'Trái',a===b?mint:red]),a===b?'Hình và lời nhất quán. Vẫn cần xác định bản nào được yêu cầu.':'Dấu của hiệu mâu thuẫn với lời. Hãy kiểm mã đã dùng ở cả hai chỗ trước khi sửa.'])
m(9,'thu-vien','S8 có phải chỉ cùng cuốn?','Hãy cho biết mã có dùng chung giữa hai nơi hay không.',({a,pick})=>[pick(['Chưa rõ','Mã riêng','Cùng hệ và quy ước']),grid(['Nơi','Hệ mã','Mã sổ'],[['I',a?'A':'?','S8'],['II',['?','B','A'][a],'S8']],[[1,1],[2,1]]),st(['Chữ', 'Trùng'],['Khóa chung',a===2?'Có':a?'Không':'Chưa rõ']),['Chưa có căn cứ để gộp.','Phải giữ nơi cấp trong khóa.','Có thể nối theo mã nếu cùng quy ước và cùng bản. Khi cần số liệu, đối thêm trang được dẫn.'][a]])

})();

;(()=>{
const n=35,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const room=['Sen','Trúc','Mận'],x=[24,21,15],y=[19,26,15],p=[1,2,0],rank=z=>room.filter((t,i)=>z[i]===Math.max(...z)).join(' & '),fig=z=>cmp(z.map((v,i)=>[room[i],v]),30);
covers[n]=()=>svg(195,times(2,i=>{const z=[x,y][i],base=32+270*i;return tx(base+103,19,'Bản '+(i?'Y':'X')+'  ·  60',ink,16)+times(3,j=>{const c=[gold,mint,sky][j];return box(base+77*j,155-3.75*z[j],51,z[j]*3.75,c,5,.66)+tx(base+77*j+25,146-3.75*z[j],z[j],c)+tx(base+77*j+25,179,room[j],ink,15)})}),'Sen, Trúc và Mận ở X là 24, 21, 15. Ở Y là 19, 26, 15. Cả hai bản đều ghi tổng 60.')
m(1,'bay','Chuyển lần lượt năm lượt','Bớt một lượt ở Sen, thêm một cho Trúc. Ở bước nào người dẫn thay đổi?',({s})=>{
 let k=s.k??0,z=[24-k,21+k,15];return [range('k','Chuyển sang Trúc',k,0,5),fig(z),st(['Tổng',sum(z)],['Sen − Trúc',sign(z[0]-z[1],0)],['Dẫn',rank(z)]),['Bản X. Sen đang hơn ba.','Mỗi lần chuyển, chênh lệch giảm hai.','Sau hai lượt, Trúc hơn một. Không có lần hòa khi chỉ chuyển nguyên lượt.','Trúc dẫn ba.','Tổng không đổi dù khoảng cách tăng.','Đã sang đúng ba số ở bản Y.'][k]]
})
m(2,'vet','Lần dần dấu vết trên bìa','Dừng khi phân biệt được hai báo cáo cùng tháng và cùng nhóm.',({a,pick})=>{
 let v=['Tháng','Người lập','Lần duyệt','Trang đã xem'];return [pick(v),stage(v,a,['Tư','Nhóm 3','Y · 2','7'].map((t,i)=>i>a?'?':t)),st(['Định vị bản',a<2?'Chưa':'Y'],['Thấy số',a===3?'Có':'Chưa']),['Chưa biết là nhóm nào.','Hai bản đều do nhóm này lập.','Biết bản Y chưa có nghĩa đã đọc số ở trang 7.','Ghi đủ vị trí để người sau hỏi lại đúng bảng.'][a]]
})
m(3,'nhan','Dán lại một dãy số','Giữ nguyên dãy, thay riêng thẻ giải thích. Vì sao phép cộng không phát hiện được lỗi?',({a,pick})=>{
 let h=[room,['?','?','?'],['Trúc','Sen','Mận']][a];return [pick(['Đúng thẻ','Mất thẻ','Đổi nhãn']),grid(['Vị trí',1,2,3],[['Số',...y],['Phòng',...h]],[[2,1],[2,2]]),st(['Tổng',60],['Nhãn tại 26',h[1]]),['Ở Y, Trúc có 26 lượt.','Không suy phòng từ vị trí nếu không có quy ước đi kèm.','Nhãn sai biến Sen thành phòng dẫn trong khi các số giữ nguyên.'][a]]
})
m(4,'hoi','Truy ngược từ 60','Thử ba cách phân cùng 60 lượt. Điều gì có thể khẳng định chỉ từ tổng?',({a,pick})=>{
 let z=[x,y,[22,22,16]][a];return [pick(['I','II','III']),fig(z),st(['Tổng',sum(z)],['Đứng đầu',rank(z)]),a===2?'Ngay cả số phòng đứng đầu cũng không xác định.':'Đây chỉ là một khả năng. Chỉ cần một bảng khác cũng có tổng 60 và khác phòng dẫn là đủ để bác bỏ tính duy nhất.']
})
m(5,'bo','Ghép đúng ba món','Cả bìa và ruột thuộc Y. Thử đổi mục lục và đọc kỹ từ “đủ”.',({a,pick})=>[pick(['Mục lục X','Mục lục Y','Chưa thấy']),grid(['Thành phần','Mã bộ','Bản'],[['Bìa','K','Y'],['Ruột','K','Y'],['Mục lục',a===2?'?':'K',['X','Y','?'][a]]],[[3,2]]),st(['Đã thấy',a===2?2:3],['Đúng Y',a===1?3:2]),['Đủ món nhưng lẫn bản.','Đủ thành phần cùng bản theo nhãn. Kiểm tiếp đường dẫn tới trang 7.','Thiếu bằng chứng về một món, chưa thể gọi nó sai phiên bản.'][a]])
m(6,'dich','Hai trích đoạn thuộc mấy đầu?','Đếm tác phẩm sau khi thu hẹp về những bản dịch có trích đoạn.',({a,pick})=>{
 let k=a===0?[0,1,2,3]:a===1?[0,1]:[2],v=['Nắng','Nắng','Rừng','Sông'];return [pick(['Tất cả','Đã có','Chưa ghi']),join(['I','II','III','IV'],['Nắng','Rừng','Sông'],k.map(i=>[i,uniq(v).indexOf(v[i])]),'Bản dịch','Tác phẩm'),st(['Bản dịch',k.length],['Tác phẩm',uniq(k.map(i=>v[i])).length]),['Một tác phẩm có hai bản dịch.','Cả hai bản có trích đoạn đều từ Nắng.','Rừng chưa có thông tin. Sông có xác nhận không chọn.'][a]]
})
m(7,'lien','Cặp số nào bị gán lại?','Cùng bản Y với hai thứ tự khác nhau. Hãy nối các hàng.',({a,pick})=>{
 const k=a?p.map((v,i)=>p.indexOf(i)):[0,1,2],r=room.map((t,i)=>t+' '+y[i]);return [pick(['Theo dòng','Theo phòng']),join(r,p.map(i=>r[i]),k.map((j,i)=>[i,j]),'Y1','Y2'),st(['Phòng trùng',a?3:0],['Cặp lệch',a?0:3]),a?'Mỗi phòng gặp lại đúng số của mình dù vị trí khác.':'Mọi cặp đều so nhầm phòng. Lấy phần chênh theo từng cặp rồi cộng còn có thể ra 0.']
})
m(8,'doi-chung','Thử ba cách kiểm','Một cách kiểm tốt phải bắt được đổi số và chấp nhận đổi thứ tự. Cách nào qua cả ba tình huống?',({a,pick})=>{
 let z=[[0,0,0],[0,2,3],[0,2,0]][a];return [pick(['Tổng','Theo hàng','Theo phòng']),grid(['So','Cần thấy khác','Báo khác'],[['Y1 và Y1',0,z[0]],['X và Y',2,z[1]],['Y1 và Y2',0,z[2]]],z.flatMap((v,i)=>v!==[0,2,0][i]?[[i+1,2]]:[]),[red]),st(['Qua trường hợp',a===2?'3/3':'2/3'],['Kiểu lỗi',['Bỏ lọt','Báo thừa','Chưa thấy'][a]]),['Tổng bỏ lọt cả hai phòng có đổi số.','So theo hàng sẽ báo thừa khi chỉ đổi thứ tự.','Đã qua ba phép thử này. Nếu có hai phòng trùng tên, phải đòi một khóa khác.'][a]]
})
m(9,'bien-ban','Báo được gì ngay?','Hai cuốn chưa biết cuốn nào được phê duyệt. Bổ sung phiếu xác nhận rồi ký.',({a,pick})=>[pick(['Chưa rõ','Duyệt X','Duyệt Y']),grid(['Bản','Tổng','Dẫn','Đã chọn'],[['X',60,'Sen',a===1?'✓':'—'],['Y',60,'Trúc',a===2?'✓':'—']],a?[[a,-1]]:[[-1,1]]),st(['Cùng ghi',60],['Báo hạng',a?rank(a===1?x:y):'Chờ bản']),a?'Phiếu xác nhận đã chốt đúng hạng theo bản được chọn. Không vì vậy mà khẳng định tất cả lượt thực tế đều đúng.':'Có thể nói hai bản cùng ghi tổng 60, chưa thể chọn một người dẫn chung.'])

})();

;(()=>{
const n=36,m=(...a)=>M(n,...a),{rect,seam,stage,grid,join,pad,strip,fraction,book}=Hv;
const pair=a=>fraction([['An',5,a?12:5,gold],['Bình',9,a?12:15,mint]]);
covers[n]=()=>fraction([['An · nộp',5,5,gold],['Bình · nộp',9,15,mint],['An · cần',5,12,gold],['Bình · cần',9,12,mint]]);
m(1,'hoa','Lời nào đã có bằng chứng?','Chọn lần lượt ba bài. Tiêu chí cần một đoạn giải thích nội dung, không chỉ một hình.',({a,pick})=>[pick(['I','II','III']),grid(['Bài','Đã đọc','Giải thích'],[['I','Có','Không'],['II','Có','Có'],['III','Chưa','?']],[[a+1,-1]]),st(['Quyết định',['Loại','Giữ','Chưa rõ'][a]],['Bài',a+1]),['Biết nội dung bài về hội trại.','Bài có đoạn giải thích vai trò của gió.','Vắng đoạn văn trên phiếu chưa có nghĩa là bài không viết về chủ đề.'][a]])
m(2,'sao','Một chữ ở ba ngữ cảnh','Thử ba điều kiện. Bài nào rơi mất khi chỉ nhìn chữ trong tựa?',({a,pick})=>{
 let x=[[1,3],[2,3],[2]][a];return [pick(['Tựa chứa sao','Nhãn thiên văn','Có đoạn cần']),grid(['Thẻ','Có chữ sao','Thiên văn','Có đoạn'],[['H1','Có','Không','Không'],['H2','Không','Có','Có'],['H3','Có','Có','?']],x.map(i=>[i,a+1])),st(['Qua điều kiện',x.length],['Thẻ có đoạn','H2']),['Bỏ lọt H2, đồng thời lấy H1 về sân trường.','Chọn đúng chủ đề nhưng H3 chưa đọc.','Mới xác nhận một thẻ. H3 vẫn là câu hỏi mở.'][a]]
})
m(3,'hoi','Một thẻ đúng, còn lại thế nào?','Giữ một thẻ đã xác nhận đúng. Thử mọi số thẻ đúng có thể có trong phần còn lại.',({s})=>{
 let k=s.k??0;return [range('k','Đúng thêm trong 29',k,0,29),fraction([['Đã đọc',1,30],['Giả sử đúng',k+1,30,mint]]),st(['Đã biết','1 / 30'],['Giả sử',pct((k+1)/30,2)]),'Số đúng toàn bộ có thể từ 1 tới 30. Màu thứ hai là giả định để thử, chưa có thêm bài nào được đọc.']
},'Bảng giả dựa trên cỡ 30 ở tr. 347')
m(4,'dau','Dấu phẩy nằm ở đâu?','Một phiếu có mã, tên bài và năm. Xem cách ngắt có giữ được tên nguyên vẹn không.',({a,pick})=>{
 let z=a?['B7','Hoa, gió và mưa','2023']:['B7','Hoa','gió và mưa','2023'];return [pick(['Cắt mọi dấu phẩy','Giữ trọn nhan đề']),grid(['Ô','Giá trị'],z.map((t,i)=>[i+1,t]),[[2,1],[3,1]]),st(['Ô',z.length],['Ô thứ ba',z[2]]),a?'Vị trí thứ ba lại chỉ đúng năm. Cần biết quy ước phân tách trước khi đếm trường.':'Năm còn trên phiếu nhưng đã trượt sang vị trí thứ tư.']
})
m(5,'cap','Hai người và hai hình','Hai danh sách trên phiếu P chưa nói ai phụ trách hình nào. Đổi sang phiếu Q để thấy khác biệt.',({a,pick})=>{
 let q=a===2;return [pick(['P · mọi khả năng','P · có chứng cứ','Q · có chứng cứ']),join(q?['Mai']:['An','Bình'],q?['h3']:['h1','h2'],q?[[0,0]]:a?[]:[[0,0],[0,1],[1,0],[1,1]],'Người','Hình'),st(['Nối đang vẽ',[4,0,1][a]],['Đã xác nhận',q?1:0]),['Bốn đường là bốn khả năng, không phải bốn phân công.','Chưa có bằng chứng nối cụ thể. Không nói hai người không tham gia.','Ở Q, chỉ một đường có sẵn chứng cứ riêng.'][a]]
})
m(6,'thieu','Rỗng và thiếu khác nhau thế nào?','Đọc đến tận thẻ. Không có chú thích ở một hình có làm cả thẻ mất hình không?',({a,pick})=>[pick(['K1','K2','K3']),grid(['Thẻ','Hình','Chú thích'],[['K1','h1, h2','h1'],['K2','Rỗng','Không áp dụng'],['K3','Không có trường','?']],[[a+1,-1]]),st(['Số hình ghi',['2','0','?'][a]],['Ghi chú',['1','—','?'][a]]),['Vẫn đếm hai hình. Đúng một hình có chú thích.','Trường hiện rõ một danh sách rỗng. Không suy cuốn gốc cũng không có hình.','Thiếu trường. Có thể tờ phiếu đã lược bớt, không quy thành số 0.'][a]])
m(7,'xem','Đã xem bao nhiêu phần?','Thử hai tổng mà sách nêu, giả sử mỗi lần chỉ đọc một thẻ.',({a,pick})=>{
 let t=a?148:30;return [pick(['Tr. 347','Tr. 351']),svg(139,times(t,i=>box(29+16*(i%31),15+22*Math.floor(i/31),13,17,i?sub:gold,2,i?.25:1)),'Đã đọc một thẻ trong '+t),st(['Thấy','1 / '+t],['Tỷ lệ',pct(1/t,2)]),'Đây chỉ là phần nhìn thấy của từng báo cáo. Hai tổng nói về hai ví dụ, chưa hề đo độ đúng của nguồn.']
},raw(36,'347, 351'))
m(8,'noi','Sáu chú thích dưới năm hình','Nối theo vị trí trước, rồi bật đường nối có chứng cứ. Chú thích số mấy còn đứng riêng?',({a,pick})=>{
 let k=a?[0,5,4,3,1]:[0,1,2,3,4];return [pick(['Theo thứ tự','Theo phiếu']),join(['a','b','c','d','e'],[1,2,3,4,5,6],k.map((j,i)=>[i,j]),'Hình','Ghi chú'),st(['Chưa nối',a?'3':'6'],['Cặp trùng phiếu',a?5:2]),a?'Ghi chú 3 đứng riêng. Chỉ a–1 và d–4 giống cách nối theo hàng.':'Năm đường nhìn gọn, nhưng ba trong số ấy sai. Chưa có lý do ghép số 6 với hình cuối.']
})
m(9,'dieu','Phạm vi, số hiện và số trường','Chọn một thay đổi. Các thẻ đều đủ các ô đã chọn trong ví dụ này.',({a,pick})=>{
 let t=[30,30,30,44][a],v=a===2?10:5,c=a===1?3:2;return [pick(['Đầu','Thêm năm vào thẻ','Hiện 10','Hai năm']),grid(['Tổng','Thấy','Ô / thẻ','Ô đang thấy'],[[t,v,c,v*c]],[[1,[3,2,1,0][a]]]),st(['Phần hiện',pct(v/t,2)],['Số ô',c*v]),['Mốc so ban đầu.','Thêm trường năm. Không thêm thẻ.','Số thẻ thấy tăng gấp đôi. Tổng không đổi.','Mở rộng năm đủ điều kiện, số thẻ hiện giữ nguyên.'][a]]
})
m(10,'nghia','Một năm có hai nghĩa','A công bố năm 2021 và sửa năm 2024. B công bố lẫn sửa năm 2024. Những bài nào được tính vào 2024?',({a,pick})=>[pick(['Công bố đầu','Sửa lần cuối']),grid(['Bài','Công bố','Cập nhật'],[['A',2021,2024],['B',2024,2024]],a?[[1,2],[2,2]]:[[2,1]]),st(['Thẻ có năm 2024',1+a],['Công bố lần đầu',1]),a?'Đây là hai bài được cập nhật. Dùng chúng thay cho hai công bố mới là sai.':'Định nghĩa công bố lần đầu chỉ giữ B. Nên ghi nghĩa ngay trên tên cột.'])
m(11,'ti-le','Nộp hay cần?','Cùng 5 và 9 bài đúng. Thử đổi mẫu số trước khi đánh giá.',({a,pick})=>[pick(['Trong số nộp','Trong 12 cần tìm']),pair(a),st(['An',pct(5/(a?12:5),2)],['Bình',pct(9/(a?12:15),2)],['Cao hơn',a?'Bình':'An']),a?'Bình tìm được 9 trong 12 bài cần. Chỉ tính được nhờ giả định có chuẩn độc lập.':'An nộp 5 bài đều trúng. Điều ấy vẫn để sót 7 bài.'])
m(12,'gia','Ai ít tốn hơn?','Một bài thừa tốn 1. Đặt giá của một bài bỏ sót, thử cả hai phía của 1,5.',({s})=>{
 let c=(s.k??2)/2,u=7*c,v=6+3*c;return [range('k','Số nửa đơn vị cho một bài sót',2*c,0,8),cmp([['An',u],['Bình',v]],28),st(['Giá sót',nf(c)],['Hiệu An − Bình',sign(u-v)],['Chọn',u===v?'Ngang':u<v?'An':'Bình']),u===v?'Cả hai tốn 10,5. Chọn theo tiêu chí phụ nếu cần.':u<v?'Bốn bài sót tăng thêm của An tốn ít hơn sáu bài thừa của Bình.':'Bỏ sót đã đắt đến mức sáu bài thừa của Bình ít tốn hơn bốn bài sót tăng thêm của An.']
})

})();
return {all,render,covers};
})();
window.Art={cover,render};
})();
