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
window.Art={cover,render};
})();
