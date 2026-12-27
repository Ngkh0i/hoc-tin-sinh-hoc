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
 if(n===54)return bookGrid(0,0)
 if(n===72)return boxWait(0,0,true)
 if(n===112)return svg(240,donut(139,110,94,.01,'1%','Toàn bộ',gold)+donut(415,110,94,.56,'56%','Mã hóa',gold),'Hai tỷ lệ ghi cho cùng nhãn trên trang 915');
 if(n===121)return heat([[1,2,3],[100,200,300]],['A','B'],['Sáng','Trưa','Chiều'],1);
 if(dataB.overview)return modelView(dataB.overview);
 return svg(164,times(5,i=>L(20+i*4,50+i*20,530-i*8,50+i*20,line,1)+dot(80+60*i,50+i*20,5,i%2?gold:mint))+tx(280,27,'Ghi lại điều bạn nhìn thấy',ink,16),'Minh họa đọc các hàng của bảng')
}
window.Art={cover,render};
})();
