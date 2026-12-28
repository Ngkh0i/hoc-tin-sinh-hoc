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
 if(DV.covers[n] && /^[D-M]$/.test(dataB.phase))return DV.covers[n]();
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

// Hình có đơn vị rõ. Phần trang riêng giữ số gốc. Bản vẽ tự dựng dùng chung.
const Xem=(()=>{
 const tone=[gold,mint,sky,red], hot=(q,key='buoc')=>'<g class="nv-'+key+'">'+q+'</g>';
 const label=(x,y,v,c=ink,h=16)=>tx(x,y,v,c,h,'middle',630)
 function ban(t,rows,chosen=-1,b=0,w=null){return Hv.grid(t,rows,chosen<0?[]:Array.isArray(chosen)?chosen:[[chosen+1,b<0?-1:b]],tone,w)}
 // Đơn vị ngang. Không ghi tỉ lệ trong mảng có bề ngang quá nhỏ.
 function lop(levels,max,caption,unit=''){
   let W=324,Y=i=>32+i*58,h=Y(levels.length)-6;
   return svg(h,levels.map(([k,vals,clr=tone,z],i)=>{
     let y=Y(i),left=134,tot=sum(vals),v=tot;
     let u=tx(121,y+5,k,sub,15,'end',550)+box(134,y-12,W,22,sub,4,.09);
     vals.forEach((e,j)=>{let d=e*W/max,c=clr[j%clr.length];
      u+=e?hot(box(left,y-11,d,20,c,2,.8),'do')+(d>52?label(left+d/2,y+4,nf(e),deep,14):''):'';
      left+=d
     });
     return u+tx(472,y+5,z??nf(v)+unit,ink,15,'start',650)
   }).join(''),caption||levels.map(([k,vals])=>k+' gồm '+vals.map(x=>nf(x)+unit).join(' và ')).join('. '))
 }
 function vizPin(a,b,f,z){
  const color=f===null?sub:f?mint:gold;
  return dot(a,b,9,color)+dot(a,b,7,deep)+label(a,b+5,z==null?f===null?'?':f?'✓':'–':z,color,14)
 }
 function hon(n,fill,note1='Chỗ',d=1){
  const col=Math.min(8,n),row=Math.ceil(n/col),w=522/col;
  return svg(row*70+47,note(note1)+times(n,i=>{
    const x=19+(i%col)*w,y=41+Math.floor(i/col)*70,v=fill[i],c=v===2?mint:v===1?gold:sub;
    return box(x+3,y,w-6,62,c,7,.13)+label(x+w/2,y+20,i+d,c,14)+L(x+6,y+27,x+w-6,y+27,c,1,'3 4')+
     hot(times(2,t=>vizPin(x+w/2+(t?14:-14),y+44,v===null?null:t<v)))
  }),note1+'. '+fill.map((n,i)=>'Vé '+(i+d)+' có '+(n??'chưa biết')+' chỗ dùng').join('. '))
 }
 function the(x,y,l,c=gold,t=''){
  return box(x,y,129,82,c,7,.13)+box(x+9,y+9,22,24,c,1,.83)+times(3,i=>L(x+41,y+12+i*9,x+114-i*6,y+12+i*9,c,2))+label(x+64,y+55,l,c,17)+(t?small(x+64,y+73,t):'')
 }
 function truc(ds,hi,title='',units='phút',split=4){
  let pos=v=>128+392*v/hi,loc=j=>65+j*55,h=ds.length*55+77;
  return svg(h,note(title)+times(split+1,j=>L(pos(hi*j/split),44,pos(hi*j/split),h-41,line,1,'4 4')+small(pos(hi*j/split),h-17,nf(hi*j/split)))+
    ds.map(([k,vals,c=gold],j)=>{
     let counter=new Map;return tx(106,loc(j)+5,k,c,15,'end',650)+L(128,loc(j),520,loc(j),sub)+hot(vals.map(v=>{let i=counter.get(v)||0;counter.set(v,i+1);return dot(pos(v),loc(j)-4*i,5,c)}).join(''))
    }).join('')+tx(106,h-17,units,sub,14,'end'),title+'. '+ds.map(([s,ns])=>s+' '+ns.map(v=>nf(v)).join(', ')).join('. ')+' · '+units)
 }
 function so(a,d,k=2){return d?f(100*a/d,k)+'%':'N/A'}
 const th=(txt,x,y,w,c=gold)=>chit(x,y,w,39,txt,c,.13,16)
 return {ban,lop,hon,the,truc,so,th,hot,label,tone}
})();

;(()=>{
// Tủ gốm của trường. Giữ màu, nét và số kiểm kê khi thay từng lớp của lời mô tả.
const urn=(x,y,w,c,wide=false)=>{
 const s=w/100,X=u=>x+s*u,Y=v=>y+s*v,m=wide?31:15;
 const pt=(u,v)=>X(u)+' '+Y(v);
 const pot='M'+pt(-m,6)+' Q'+pt(-m+9,23)+' '+pt(-m-1,34)+' C'+pt(-61,59)+' '+pt(-52,96)+' '+pt(-23,128)+' L'+pt(23,128)+' C'+pt(52,96)+' '+pt(61,59)+' '+pt(m+1,34)+' Q'+pt(m-9,23)+' '+pt(m,6)+' Z';
 return path(pot,c,1.6,sec)+box(X(-m-4),Y(1),s*(2*m+8),s*9,c,3)+L(X(-25),Y(128),X(25),Y(128),c,2)+L(X(-41),Y(76),X(41),Y(76),c,2)+L(X(-39),Y(91),X(39),Y(91),c,1.5)+times(6,j=>{const q=-35+12*j;return path('M'+pt(q,88)+' L'+pt(q+5,79)+' L'+pt(q+10,88),c,1.5)})+L(X(-25),Y(46),X(25),Y(46),c,1.4);
};
const card=a=>{
 const fields=['Số kiểm kê','Chất liệu','Niên đại'],values=['72','Đất nung','Có thể là thế kỷ XVIII'];
 return svg(198,box(12,11,142,177,gold,12,.065)+urn(83,21,100,gold)+box(33,149,100,5,gold,2,.45)+small(83,178,'Hiện vật',gold)+box(169,11,378,177,sub,9,.067)+box(186,24,21,8,sub,2,.4)+small(222,33,'Sổ phòng gốm',sub,'start')+times(3,i=>{
  let y=46+46*i,c=a===i?mint:sub;
  return box(180,y,355,39,c,6,a===i?.15:.03)+L(307,y+5,307,y+34,c,1.2)+tx(195,y+25,fields[i],c,16,'start',600)+tx(321,y+25,values[i],a===i?mint:ink,16,'start',600);
 }), 'Bình một chiếc, sổ ghi ba trường. Đang xét '+fields[a]+' với giá trị '+values[a]);
};
covers[37]=()=>card(2);
M(37,1,'men-gom','Một chiếc bình, ba dòng trong sổ','Chạm vào từng câu hỏi. Phân biệt nhãn ở cột trái với nội dung thực sự trả lời ở cột phải.',({pick,a})=>[
 pick(['Bình nào?','Làm bằng gì?','Có từ bao giờ?']),card(a),
 st(['Số hiện vật',1],['Dòng đang đọc',a+1],['Vai trò',['Nhận diện','Mô tả','Ước đoán'][a],sky]),
 ['Số 72 có nghĩa trong sổ đang xét. Phiếu khác cũng có dòng “Số kiểm kê” nhưng có thể ghi số khác.','Đất nung là chất liệu được ghi. Nhiều hiện vật có thể cùng bằng đất nung.','Hai tiếng “có thể” là một phần của giá trị đọc được. Bỏ chúng sẽ biến ước đoán thành một lời xác quyết.'][a]
]);
M(37,2,'nguon-lap','Ba bài viết dựa vào mấy lời kể?','Đi ngược mỗi mũi tên về sổ ban đầu. Giữ ba bài viết, thay quan hệ dẫn nguồn rồi đếm số sổ được dẫn.',({pick,a})=>{
 const origin=[[0,0,0],[0,0,1],[0,1,2]][a],name=['Sổ gốm','Sổ huyện','Sổ trường'],ids=uniq(origin),t=['Bài giới thiệu','Bản tin lớp','Tập san'];
 return [pick(['Một đầu mối','Một bài tách ra','Ba đầu mối']),svg(204,small(106,22,'Sổ được dẫn')+small(444,22,'Bài viết')+times(3,j=>edge([196,58+53*origin[j]],[346,58+53*j],[gold,mint,sky][origin[j]],2.6,6,7))+times(3,i=>chit(16,38+i*53,180,40,name[i],ids.includes(i)?[gold,mint,sky][i]:sub,ids.includes(i)?.15:.045)+chit(346,38+i*53,194,40,t[i],ink,.06)),t.map((k,j)=>k+' dẫn '+name[origin[j]]).join('. ')),st(['Bài viết',3],['Sổ được dẫn',ids.length]),['Cả ba bài dẫn sổ gốm. Một lời trong sổ có thể được lặp lại ba nơi.','Tập san có nguồn được nêu riêng. Cần đọc lại xem hai sổ có cùng dựa vào một lời gốc không.','Ba sổ là ba nguồn được kể tên. Các mũi tên chưa chỉ ra ai trực tiếp xem xét hiện vật.'][a],'Hỏi mức độ độc lập cần thêm lịch sử hình thành từng lời ghi. Vẽ ba mũi tên tới ba cuốn sổ chỉ cho biết quan hệ dẫn chiếu.'];
});
M(37,3,'ba-ngay','Đổi mốc đọc hồ sơ','Dừng ở một năm. Tìm việc đã xảy ra trong sổ và câu hỏi về chiếc bình vẫn chưa có ngày.',({s})=>{
 const k=(s.k??2)-1,Y=[1998,2018,2024],m=['Vào sổ','Ước đoán','Để ngỏ'];
 return [range('k','Mốc ghi',k+1,1,3),svg(191,small(280,22,'Ba mốc theo thứ tự, khoảng cách đã thu gọn')+L(80,69,480,69,line,3)+times(3,i=>{
  let x=80+200*i,c=k===i?gold:i<k?mint:sub;
  return dot(x,69,i===k?10:5,c)+tx(x,52,Y[i],c,17,'middle',650)+tx(x,102,m[i],c,16,'middle',550);
 })+chit(32,128,228,43,'Sổ · '+m[k],gold)+chit(282,128,245,43,'Năm làm bình · ?',sub),Y[k]+' · '+m[k]+'. Năm làm bình chưa biết.'),st(['Năm ghi',Y[k]],['Mã bình',72],['Niên đại','Chưa chắc',sky]),['Đã có mặt trong sổ năm 1998. Ghi nhận một vật và làm ra vật ấy là hai sự kiện khác nhau.','Năm 2018 có lời ước đoán về thế kỷ XVIII. Hai mốc trong cùng một câu đang nói về hai việc.','Năm 2024 lời giới thiệu để ngỏ niên đại. Bình vẫn mang số 72 và chưa có năm chế tác chắc chắn.'][k]];
});
M(37,4,'bay-gay','Cuốn thứ tám và số tập VIII','Nhìn dãy trên giá như trong ảnh rồi thử đặt thêm một cuốn giả định. Dòng số dưới kệ cho biết các số tập khác nhau.',({pick,a})=>{
 const spine=['I','II','III','IV','V','VI','VII','VIII'],v=[0,1,2,3,4,5,7];if(a===1)v.unshift(0);if(a===2)v.splice(6,0,6);
 const shelf=v.map((j,i)=>{const added=(a===1&&i===0)||(a===2&&j===6),c=added?mint:j%2?gold:sky,x=280-30*v.length+60*i+4;
  return box(x,17,51,106,c,5,.17)+box(x+5,22,5,96,c,2,.34)+L(x+12,34,x+47,34,c,1.4)+L(x+12,98,x+47,98,c,1.4)+tx(x+29,70,spine[j],c,15,'middle',700)+(added?small(x+29,115,'+',mint):'');
 }).join('');
 return [pick(['Ảnh gốc','Thêm bản I','Thêm tập VII']),svg(202,shelf+box(14,124,532,8,sub,3,.58)+small(280,154,'Số tập đã thấy')+times(8,i=>chit(34+i*62,161,57,32,v.includes(i)?spine[i]:'?',v.includes(i)?ink:red,.08)), 'Gáy trong hình dựng '+v.map(i=>spine[i]).join(', ')+'. '+uniq(v).length+' số tập khác nhau.'),st(['Cuốn thấy',v.length],['Số tập riêng',uniq(v).length],['Lớn nhất','VIII',sky]),['Dãy thấy được có bảy gáy. Khoảng khuyết giữa VI và VIII chỉ xác nhận chưa thấy VII trong khung.','Có tám cuốn nhưng mới bảy số tập. Bản I thứ hai không lấp được khoảng thiếu VII.','Cuốn giả định thêm vào lần này lấp chỗ còn thiếu trong dãy từ I đến VIII.'][a]];
},'Dựng theo tr. 358 · Hai cách thêm do BioAtlas đặt');
M(37,5,'do-day','Giữ tổng, đổi độ dày của bốn cuốn','Lấy bớt cùng một số trang của mỗi cuốn bên trái và chuyển cho mỗi cuốn bên phải. Còn cuốn nào đúng bằng trung bình?',({s})=>{
 const k=s.k??30,x=[100-k,100-k,100+k,100+k],v=x.filter(t=>t===100).length;
 return [range('k','Số trang đổi mỗi cặp',k,0,90,5),pan([['Trang',x,200,[gold,gold,mint,mint],{lab:['I','II','III','IV']}]],'Bốn cuốn lần lượt '+x.join(', ')+' trang.'),st(['Tổng trang',sum(x)],['Trung bình',avg(x)],['Đúng 100',v+' cuốn',sky]),k?'Bốn cuốn chia thành hai độ dày. Mức 100 trang nằm giữa nhưng không xuất hiện ở cuốn nào.':'Lúc này mỗi cuốn có đúng 100 trang. Tăng mức đổi dù chỉ năm trang, phép chia tổng cho bốn vẫn vậy.'];
});
M(37,6,'doi-truc','Hai thước đứng, cùng ba buổi','Thư viện ghi nguyên các số trang và khách. Chỉ kéo giới hạn trên của thước khách. Dấu ở buổi giữa có thể trùng chỗ không?',({s})=>{
 const k=s.k??40,x=i=>121+i*159,p=[80,200,300],q=[15,20,22],yp=i=>185-p[i]*144/400,yq=i=>185-q[i]*144/k;
 const art=tx(13,21,'Trang',sky,16,'start',650)+tx(543,21,'Khách',red,16,'end',650)+times(5,i=>{let y=185-i*36;return L(74,y,484,y,line,1.2,'4 4')+small(61,y+5,i*100,sky,'end')+small(495,y+5,nf(k*i/4),red,'start')})+
 L(74,41,74,185,sky,2)+L(484,41,484,185,red,2)+times(2,i=>L(x(i),yp(i),x(i+1),yp(i+1),sky,3)+L(x(i),yq(i),x(i+1),yq(i+1),red,2.6,'7 4'))+times(3,i=>box(x(i)-6,yp(i)-6,12,12,sky,1)+dot(x(i),yq(i),4.8,red)+small(x(i),210,'Buổi '+(i+1))+tx(x(i),234,p[i]+' trang',sky,15,'middle',620)+tx(x(i),256,q[i]+' khách',red,15,'middle',620));
 return [range('k','Trục phải tới',k,24,80,4,' khách'),svg(270,art,'Đường liền theo trang, 80, 200, 300 trên thang 0 tới 400. Đường đứt theo khách, 15, 20, 22 trên thang 0 tới '+k),st(['Trang buổi 2','200/400',sky],['Khách buổi 2','20/'+k,red],['Cao theo trục phải',pct(20/k,2),mint]),'Dấu vuông của 200 trang ở nửa trục trái. Dấu tròn 20 khách '+(k===40?'trùng độ cao đó.':k<40?'nằm cao hơn.':'nằm thấp hơn.')+' Số khách thực không đổi.','Cả hai trục tuyến tính cùng đi từ 0. Khi trục phải tới 40 khách thì 20/40 và 200/400 cùng bằng một nửa. Số trang và số khách vẫn có hai đơn vị riêng.'];
});

M(37,7,'nhan-rut-gon','Cắt nhãn cho vừa tủ','Chọn đối tượng đọc. Hàng có vạch đậm được giữ lại trên nhãn. Những hàng còn lại có thể vẫn nằm trong sổ kho.',({pick,a})=>{
 const data=['72 · Bình đất nung','Dẫn hai tài liệu','Bản tin dựa bài giới thiệu','2024 · Bỏ ước đoán'],who=['Khách tham quan','Người biên tập','Người ghi sử'],keep=[[0],[0,1,2],[0,3]][a];
 return [pick(who),svg(205,times(4,i=>{let y=12+46*i,c=keep.includes(i)?mint:sub;return box(15,y,242,41,c,5,c===mint?.14:.035)+tx(31,y+26,data[i],c,15,'start',600)+(c===mint?L(21,y+6,21,y+35,c,4):'')})+L(280,11,280,190,line,2,'3 4')+small(416,31,'Nhãn dành cho')+tx(416,57,who[a],ink,17,'middle',650)+keep.map((v,i)=>chit(298,72+i*40,244,36,data[v],mint,.10,15)).join(''),'Nhãn cho '+who[a]+' giữ '+keep.map(i=>data[i]).join('. ')),st(['Dòng trong sổ',4],['Dòng trên nhãn',keep.length],['Lược đi',4-keep.length,sky]),['Đọc được bình nào và chất liệu gì. Khách chưa biết chuyện thay đổi lời giới thiệu.','Có thể nhận ra hai tài liệu liên quan với nhau. Lịch sử sửa niên đại không nằm trên nhãn.','Biết năm sửa lời giới thiệu, nhưng còn thiếu căn cứ dẫn tới quyết định.'][a]];
});
M(37,8,'doi-hai-chieu','Hai nhãn có căn cứ mỗi năm','Đổi cặp được ghi có căn cứ ở năm sau. Đếm các cột có vạch dưới rồi đối chiếu với số vật đã giữ nguyên ở nhóm có căn cứ.',({s})=>{
 const options=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],i=(s.k??1)-1,U=options[i],p=j=>j<2,q=j=>U.includes(j),d=U.filter(p).length,ids=seq(4,72);
 return [range('k','Cách chọn hai mã',i+1,1,6),rr([['Bình',ids,ink],['Năm đầu',ids.map((_,j)=>p(j)?'Có':'Ngỏ'),(_,j)=>p(j)?mint:sub],['Năm sau',ids.map((_,j)=>q(j)?'Có':'Ngỏ'),(_,j)=>q(j)?mint:sub,(_,j)=>q(j)!==p(j)],['Đổi nhãn',ids.map((_,j)=>p(j)===q(j)?'−':p(j)?'Rời':'Vào'),(_,j)=>q(j)===p(j)?sub:gold]]),st(['Có mỗi năm','2/4'],['Có cả hai',d],['Đổi nhãn',4-2*d,sky]),'Năm sau là bình '+U.map(i=>72+i).join(' và ')+'. Có '+(2-d)+' bình rời, '+(2-d)+' bình vào. '+(d===1?'Cùng số đổi bằng hai vẫn có tới bốn cách chọn cặp sau.':'Hai tổng không phát hiện được số đổi riêng lẻ.')];
});
M(37,9,'hai-mieng-binh','Hai kiểu gốm trên mười chiếc bình','Đổi số bình miệng hẹp trong gian. Mỗi kiểu vẫn có đúng một chiếc làm mẫu. So hai tỷ lệ theo đúng đơn vị.',({s})=>{
 const k=s.k??9;
 return [range('k','Bình miệng hẹp trong gian',k,1,9),svg(253,note('Gian gốm · 10 chiếc')+times(10,i=>urn(37+i*54,45,41,i<k?mint:gold,i>=k))+L(15,112,545,112,line,2)+small(280,138,'Bảng minh họa · mỗi kiểu một chiếc')+urn(163,153,52,mint)+urn(397,153,52,gold,true)+tx(163,242,'Hẹp',mint,15)+tx(397,242,'Rộng',gold,15),'Gian có '+k+' bình miệng hẹp, '+(10-k)+' bình miệng rộng. Bảng chỉ có một mỗi kiểu.'),st(['Hẹp trong gian',pct(k/10)],['Hẹp trên bảng','50%'],['Hiệu theo điểm %',sign(10*k-50)+' điểm',sky]),k===5?'Hai tỷ lệ bằng nhau khi mỗi kiểu có năm chiếc. Sự bằng nhau này do cách bố trí gian vừa chọn.':'Chiếc làm mẫu giúp chỉ ra miệng bình hẹp ra sao. Không thể dùng số hình minh họa để đếm thay những chiếc trong gian.'];
});
M(37,10,'can-va-du','Đọc được chiều nào từ dấu sao?','Đổi quy ước rồi chọn điều đã thấy. Lần theo bốn tổ hợp để xem còn những trường hợp nào hợp cả hai điều.',({pick,a,other,b})=>{
 const rules=['Mẫu phải có sao','Chỉ mẫu mới có sao','Cả hai chiều'],evidence=['Thấy sao','Không thấy sao','Biết là mẫu'],w=[[1,1],[1,0],[0,1],[0,0]],allows=([m,z])=>(a===1||!m||z)&&(a===0||!z||m),seen=([m,z])=>[z,!z,m][b],kept=w.map(r=>!!(allows(r)&&seen(r))),count=sum(kept.map(Number)),ask=b===2?'Có sao?':'Là mẫu?',answer=count===2?'Chưa chắc':(w[kept.indexOf(true)][b===2?1:0]?'Có':'Không');
 return [pick(rules,'Quy ước')+other(evidence,'Đã biết'),svg(204,small(128,23,'Các trường hợp')+small(317,23,'Hợp quy ước')+small(470,23,'Còn lại')+times(4,j=>{let [m,z]=w[j],y=34+41*j,c=kept[j]?mint:sub;return chit(12,y,237,35,(m?'Mẫu':'Phiếu khác')+(z?' · Có sao':' · Không sao'),c,kept[j]?.17:.035,15)+chit(258,y,118,35,allows(w[j])?'Có':'Không',allows(w[j])?gold:sub,.09,15)+chit(392,y,153,35,kept[j]?'Giữ':'−',c,.09,15)}),rules[a]+', '+evidence[b]+'. '+ask+' '+answer),st(['Khả năng còn',count],[ask,answer]),evidence[b]+' trên phiếu nguyên vẹn. '+(count===2?'Hai khả năng còn lại khác nhau ở điều đang hỏi. Cần một căn cứ khác.':'Chỉ còn một tổ hợp hợp lệ, nên kết luận theo quy ước này là “'+answer.toLowerCase()+'”.'),'Mọi phiếu mẫu đều có sao làm dấu sao thành điều kiện cần. Chỉ phiếu mẫu mới có sao làm dấu sao thành điều kiện đủ. Quan sát mất góc phiếu không đủ để kết luận phiếu nguyên vẹn không có sao.'];
});

})();

;(()=>{
// Ba câu tự đặt. Hình giữ nguyên ranh giới người viết trong khi đổi khổ dàn.
const poem=['Mưa ghé ngang cửa lớp chiều nay','Viên phấn nằm nghe trên bàn gỗ','Sân đầy bóng lá'],ink3=[sky,mint,gold];
const verse=(w)=>{
 const ls=[];poem.forEach((s,j)=>{let t=s.split(' ');while(t.length)ls.push([j,t.splice(0,w).join(' '),t.length===0]);});
 const h=Math.max(208,86+29*ls.length),v=Math.max(206,w*42+22);
 return [svg(h,box(12,8,356,h-19,sub,8,.055)+box(25,19,v,h-42,sec,7)+tx(38,48,'Mưa',ink,20,'start',720)+L(37,59,v+12,59,line,2)+ls.map(([j,t,stop],i)=>{let y=85+i*29,c=ink3[j];return L(36,y-13,36,y+4,c,3)+tx(47,y,t,c,16,'start',550)+(stop?dot(v+10,y-5,4.5,c):'');}).join('')+small(464,32,'Dấu cuối câu')+times(3,i=>dot(403,63+38*i,5,ink3[i])+tx(419,68+38*i,'Câu '+(i+1)+' · '+poem[i].split(' ').length+' từ',ink3[i],15,'start',600))+small(464,182,ls.length+' hàng thơ',ink),poem.join('. ')+'. Giữ ba câu, '+ls.length+' hàng thơ ở khổ '+w+' từ.'),ls.length];
};
covers[38]=()=>verse(4)[0];
M(38,1,'mua-tren-trang','Có thêm một câu khi xuống hàng?','Mỗi chấm tròn là hết một câu thơ. Chọn số từ tối đa trên một hàng, để riêng nhan đề rồi đếm lại.',({pick,a})=>{
 const k=[7,4,3][a],[im,n]=verse(k);
 return [pick(['Rộng · 7 từ','Hẹp · 4 từ','Nhỏ · 3 từ']),im,st(['Câu thơ',3],['Hàng thơ',n],['Kể nhan đề',n+1+' hàng',sky]),n===3?'Ba câu mỗi câu vừa một hàng. Trong khổ này đếm câu và đếm hàng thơ cho cùng một số.':'Có '+n+' hàng cho phần thơ nhưng vẫn chỉ ba chấm dứt câu. Thêm nhan đề được '+(n+1)+' hàng trên trang.','Bài thơ trên do BioAtlas viết. Mô hình chia hàng sau một số từ cố định để quan sát ranh giới. Chiều rộng thật còn tùy chữ và phông.'];
});
M(38,2,'ba-bai','Khổ đổi theo từng bài','Chuyển từng bài từ bản rộng sang bản hẹp. Theo dõi cả số hàng và phần lời được giữ ở mỗi bài.',({s})=>{
 const k=s.k??0,h=[3,2,4].map((x,i)=>x+(i<k?[2,1,3][i]:0)),length=[18,12,30];
 return [range('k','Số bài đã đổi khổ',k,0,3),svg(185,times(3,i=>{
  let x=17+180*i,c=i<k?gold:mint;return box(x,9,165,163,c,7,.07)+tx(x+82,34,'Bài '+(i+1)+' · '+length[i]+' từ',c,16,'middle',650)+times(h[i],j=>L(x+26,52+12*j,x+(i<k?99:136)-(j===h[i]-1?18:0),52+12*j,c,4))+small(x+82,158,h[i]+' hàng · '+(i<k?'hẹp':'rộng'),c);
 }), 'Ba bài lần lượt '+length.join(', ')+' từ, số hàng '+h.join(', ')),st(['Tổng từ',sum(length)],['Hàng thơ',sum(h)],['Thêm hàng',sum(h)-9,sky]),'Khổ hẹp làm từng bài tăng lần lượt hai, một và ba hàng. Đã đổi '+k+' bài, còn giữ chín câu. Các vạch là hàng in, không đo số từ bằng độ dài vạch.'];
});
M(38,3,'the-le','Khi nào hai lối ghi trong mục lục khác nhau?','Thử một nhan đề khác. Một nơi chỉ ghi từ đầu, nơi kia giữ đủ tên. Tìm trường hợp giúp phân biệt hai thói quen.',({pick,a})=>{
 const title=['Mưa','Gió sân trường','Mưa đầu mùa'][a],short=title.split(' ')[0],same=title===short;
 return [pick(['Tên một từ','Tên ba từ','Tên có từ đầu trùng']),svg(185,chit(158,14,244,44,title,ink,.07,18)+edge([235,58],[141,105],sky,2,4,5)+edge([325,58],[419,105],gold,2,4,5)+chit(19,107,241,39,short,sky)+chit(300,107,241,39,title,gold)+small(139,170,'Giữ từ đầu')+small(420,170,'Ghi đủ tên'),title+' cho hai dòng mục lục '+short+' và '+title),st(['Số từ gốc',title.split(' ').length],['Hai kết quả',same?'Trùng':'Khác']),same?'Một từ khiến hai cách ghi cho cùng kết quả. Xem thêm nhiều tên một từ vẫn chưa tách được quy ước.':a===1?'Chữ “Gió” đã bỏ mất hai từ. Tên gồm nhiều từ mới làm lộ khác biệt giữa hai cách ghi.':'Mục lục rút gọn cho “Mưa”, cũng là tên một bài khác. Một nhãn có thể không đủ nhận diện tác phẩm.'];
});
M(38,4,'dau-sao','Cùng một dấu, ba lời đọc','Đổi người giải nghĩa mà giữ nguyên dấu sao cạnh chữ sân. Cần căn cứ nào để biết tác giả thật sự muốn gì?',({pick,a})=>{
 const by=['Tác giả','Biên tập','Nhà in'],sense=['Có hai cách đọc','Đọc nhấn giọng','Dẫn tới chú thích'];
 return [pick(by),svg(183,box(13,15,189,151,sub,8,.09)+tx(107,47,'Bản thảo',sub,15)+tx(99,99,'sân',ink,29,'middle',650)+path('M138 61 L141 70 L151 70 L143 76 L146 85 L138 79 L130 85 L133 76 L125 70 L135 70 Z',gold,1,gold)+L(47,115,166,115,line,2)+times(3,i=>chit(304,15+55*i,241,42,sense[i],a===i?mint:sub,i===a?.16:.045))+edge([203,92],[304,36+55*a],mint,2.2,6,6),'Theo '+by[a]+', dấu sao nghĩa là '+sense[a]),st(['Dấu trên trang','Một sao'],['Cách đọc',sense[a]]),['Lời của tác giả trong ví dụ xác nhận dấu báo hai cách đọc. Nét mực không tự ghi kèm điều đó.','Người biên tập áp thói quen của mình. Thể lệ cho phép dùng dấu sao chưa xác nhận cách hiểu này.','Tìm chú thích sẽ không giúp phân biệt cách hiểu nếu tác giả chưa từng có ý gắn chú thích.'][a]];
});
M(38,5,'ban-mua','Tìm đúng bản của An trong kho','Ban biên tập có thêm bản sửa của bài Mưa dài 18 từ. Mở thêm bằng chứng để phân biệt các bản đang có.',({s})=>{
 let k=s.k??1,title=['Mưa','Mưa','Gió sân trường','Mưa'],authors=['An','Bình','An','An'],words=[18,12,30,18],rev=['Đầu','Đầu','Đầu','Sửa'],lit=title.map((t,j)=>t==='Mưa'&&(k<2||authors[j]==='An')&&(k<3||words[j]===18)&&(k<4||rev[j]==='Sửa'));
 return [range('k','Số đặc điểm đã biết',k,1,4),svg(223,small(280,22,['Tên Mưa','Mưa · An','Mưa · An · 18 từ','Mưa · An · 18 từ · bản sửa'][k-1],ink)+times(4,i=>{
  let y=35+i*46,c=lit[i]?mint:sub;
  return box(16,y,528,39,c,6,lit[i]?.15:.04)+tx(30,y+25,title[i],c,15,'start',620)+small(213,y+24,authors[i],c)+small(304,y+24,words[i]+' từ',c)+small(394,y+24,rev[i],c)+tx(491,y+24,lit[i]?'Giữ':'−',c,15);
 }), 'Trong bốn bản, còn '+sum(lit.map(Number))+' khả năng khi dùng '+k+' đặc điểm.'),st(['Có trong kho',4],['Còn phù hợp',sum(lit.map(Number))]),['Ba bản cùng tên. Kho đã thêm một bản sửa so với tập san ban đầu.','Biết tác giả loại được bài của Bình. Hai bản của An còn cùng tên.','Thêm số từ chưa loại được bản nào vì cả hai đều dài 18 từ.','Nhãn “Sửa” mới phân biệt được bản cần tìm trong kho giả định này.'][k-1]];
});
M(38,6,'ghep-phieu','Mỗi phiếu có dùng được hai lần?','Trong bốn cách cấp dấu cho hai bài Mưa, cách nào còn hợp lệ? Thay quy tắc và thử thêm chứng cứ về Bình. Bài Gió luôn nhận phiếu riêng.',({a,b,pick,other})=>{
 const v=[[0,0],[0,1],[1,0],[1,1]],ok=v.map(([x,y])=>(a||x!==y)&&(!b||!y)),count=ok.filter(Boolean).length;
 const seal=(x,y,u,c)=>(u?dot(x,y,10,c):box(x-10,y-10,20,20,c,2))+small(x+22,y+5,u?'Tròn':'Vuông',c,'start');
 return [pick(['Mỗi phiếu một lần','Cho sao và để thừa'],'Điều kiện dùng phiếu')+other(['Chỉ biết tên','Bình nhận vuông'],'Căn cứ về Bình'),svg(214,small(35,23,'Cách')+small(162,23,'An')+small(316,23,'Bình')+small(465,23,'Trạng thái')+times(4,i=>{
  let c=ok[i]?mint:sub,y=52+44*i;return box(12,y-19,534,37,c,4,ok[i]?.115:.035)+small(35,y+5,i+1,c)+seal(132,y,v[i][0],c)+seal(286,y,v[i][1],c)+tx(465,y+6,ok[i]?'Hợp':'Loại',c,15,'middle',650);
 }),'Cách hợp lệ cho An và Bình theo dấu phiếu. '+v.filter((z,i)=>ok[i]).map(q=>q.map(j=>j?'tròn':'vuông').join(' và ')).join('. ')),st(['Đã xét',4],['Cách hợp',count],['Phần của Gió','Cố định',sky]),a?(b?'Bình nhận vuông, An vẫn có thể dùng bản sao vuông hoặc phiếu tròn.':'Không buộc hai dấu khác nhau nên cả bốn cách đều hợp.'):b?'Phiếu vuông đã dành cho Bình. Điều kiện mỗi phiếu dùng đúng một lần buộc An nhận tròn.':'Chỉ hai cách có hai dấu khác nhau. Tính cả Gió, mỗi cách cho ba cặp được dùng.','Khi chỉ biết tên, có năm cặp ứng viên riêng lẻ. Bốn hàng ở hình lại là bốn cách gán đồng thời cho hai bài Mưa trước khi xét ràng buộc.'];
});

M(38,7,'nghia-cua-net','Giữ dấu rồi đổi lời quy ước','Có hai vạch dưới cùng hai từ. Mỗi lớp đọc theo cách nào? Xem lại khi tờ chú giải bị mất.',({pick,a})=>{
 const words=poem[0].split(' '),rules=['Đọc chậm','Nhấn giọng','Thiếu lời giải'],m=a===2?sub:a?sky:mint;
 return [pick(['Lớp một','Lớp hai','Mất chú giải']),svg(163,note('Hai từ được đánh dấu trên bản diễn')+times(7,j=>{let x=54+75*j,on=j===1||j===5;return tx(x,78,words[j],on?gold:ink,16,'middle',600)+(on?L(x-23,87,x+23,87,gold,3):'');})+chit(167,108,226,40,rules[a],m),'Dấu dưới ghé và chiều. '+rules[a]),st(['Từ đánh dấu','2/7'],['Lời quy ước',rules[a]]),['Hai từ này được kéo dài ở lớp một. Đây là lối dùng dấu của lớp.','Ở lớp hai vẫn đúng hai từ ấy, nhưng nhấn giọng chưa chắc làm từ kéo dài.','Chưa đủ căn cứ chọn chậm hay nhấn. Mất lời giải nghĩa không làm hai vạch biến mất.'][a]];
});
const marks=(left,right,what)=>{
 const c=(on,j)=>on?j?sky:gold:sub;
 return svg(181,small(280,21,'Mỗi cột là một vị trí trong 18 từ')+times(18,i=>{
  let x=80+i*26,l=left.has(i),r=right.has(i);
  return small(x+12,47,i+1)+[l,r].map((p,j)=>box(x+1,54+j*38,22,31,c(p,j),4,p?.16:.06)+(p?dot(x+12,69+j*38,6,c(p,j)):L(x+8,69+j*38,x+16,69+j*38,sub,1.4))).join('')+(l!==r?tx(x+12,153,'×',red,18,'middle',700):l&&r?dot(x+12,148,4,mint):'');
 })+small(68,74,'Bản A',gold,'end')+small(68,112,'Bản B',sky,'end')+small(68,153,'So dấu',ink,'end')+small(280,175,'Dấu × là chỗ khác, chấm ở hàng cuối là chỗ cùng có.'),
 what+'. A đánh dấu '+([...left].sort((x,y)=>x-y).map(v=>v+1).join(', ')||'không vị trí nào')+'. B đánh dấu '+([...right].sort((x,y)=>x-y).map(v=>v+1).join(', ')||'không vị trí nào'));
};
M(38,8,'dau-chung','Hai nhóm vạch trên 18 từ','Giữ số dấu hai bản bằng nhau. Đổi số dấu rồi xếp từ hai đầu đối diện. Khi nào hai dãy buộc gặp nhau?',({s,pick,a})=>{
 const k=s.k??6,x=new Set(arr(k)),y=new Set(arr(k,i=>a?18-k+i:i)),common=[...x].filter(i=>y.has(i)).length,diff=2*(k-common);
 return [range('k','Dấu mỗi bản',k,1,17)+pick(['Cùng từ bên trái','B từ bên phải']),marks(x,y,'Hai bản mỗi bản có '+k+' dấu'),st(['Chung',common],['Khác',diff],['Không dấu',18-common-diff,sky]),a?(common?'Đã hết chỗ tách biệt. Ít nhất '+common+' vị trí phải có cả hai dấu vì '+(2*k)+' dấu vượt 18 chỗ.':'Hai đầu còn tách hẳn. Cả '+(2*k)+' dấu đều chỉ nằm ở một bản.'):'Cùng xuất phát ở đầu bài nên mỗi dấu đều có bạn ở bản kia. Thử để bản B xuất phát cuối bài.','Mỗi vị trí cùng có đóng góp hai dấu vào tổng nhưng không góp vào số bất đồng. Vì thế bất đồng bằng tổng số dấu trừ hai lần phần chung.'];
});
M(38,9,'ten-tep','Tên hôm nay, lời hôm nào?','Chọn một lịch sử của tờ nhận hôm thứ Ba. Xét riêng tên, nội dung và ngày nhận so với tờ thứ Hai.',({pick,a})=>{
 const name=a===1?'Bản diễn':'Mưa',txt=a===2?'Nội dung sửa':'Nội dung đầu',v=a===2?2:1;
 const page=(x,day,n,t,z)=>box(x,11,221,170,sub,9,.07)+tx(x+110,42,day,ink,16,'middle',600)+chit(x+13,56,195,40,n,gold)+times(3,i=>L(x+24,112+i*10,x+(z===2&&i===1?158:187),112+i*10,z===2&&i===1?red:mint,3))+small(x+110,163,t,z===2?red:mint);
 return [pick(['Gửi lại','Đổi tên','Sửa một dòng']),svg(194,page(12,'Nhận thứ Hai','Mưa','Nội dung đầu',1)+edge([233,98],[326,98],sub,2,7,7)+page(326,'Nhận thứ Ba',name,txt,v),'Bản thứ Hai có tên Mưa, nội dung đầu. Bản thứ Ba tên '+name+', '+txt),st(['Ngày nhận',2],['Tên khác nhau',a===1?2:1],['Bản nội dung',v,sky]),['Một nội dung được nhận hai lần. Hai ngày không đồng nghĩa hai lần sửa.','Đổi tên làm hai tờ trông khác trong danh mục dù phần lời còn nguyên.','Tờ thứ Ba giữ tên Mưa. Nếu chỉ đọc tên sẽ bỏ qua lần sửa ở giữa.'][a]];
});
M(38,10,'ban-dien','Nếu tẩy hết dấu trên hai bản diễn','Ban đầu sáu dấu mỗi bản, trong đó có bốn dấu chung. Thử chỉ giữ chỗ chung, rồi thử bỏ hết. Sự nhất trí nào đã có từ trước?',({pick,a})=>{
 const x=new Set([0,3,9,13]),p=a===2?new Set():a?x:new Set([...x,5,11]),q=a===2?new Set():a?x:new Set([...x,7,16]),u=arr(18).filter(i=>p.has(i)!==q.has(i)).length;
 return [pick(['Hai bản đầu','Chỉ giữ dấu chung','Bỏ hết chỉ dẫn']),marks(p,q,'Hai bản cùng lời, xét chỉ dẫn còn lại'),st(['Khác vị trí',u],['Dấu mỗi bản',p.size],['Tổng dấu mất',12-p.size-q.size,sky]),['Hai chỗ riêng mỗi phía tạo bốn vị trí có cách diễn khác. Phần lời của bài vẫn trùng.','Hai bản nay trùng chỉ dẫn vì bốn dấu riêng đã bị bỏ. Bốn dấu chung mỗi bản còn được giữ.','Hai bản không còn một dấu nào để đối chiếu. Nhất trí bây giờ không chứng minh ban đầu đã giống nhau.'][a]];
});

})();

;(()=>{
// Thư gửi về trường. Hai người cùng viết một lời hẹn, ghi chú khác nhau.
const letters=['H','Ẹ','N','M','A','I'],xp=i=>59+61*i+(i>2?18:0);
const post=a=>svg(213,box(10,9,540,194,gold,12,.066)+L(417,25,417,185,line,2)+box(447,27,76,77,sky,3,.10)+times(8,i=>dot(452+9*i,31,2,sub)+dot(452+9*i,100,2,sub))+
 path('M455 85 L476 58 L488 72 L496 64 L516 85 Z',sky,1.5,sky)+dot(501,46,8,gold)+times(3,i=>L(437,128+18*i,i===2?504:529,128+18*i,sub,1.2))+tx(31,42,'Bưu thiếp · Một lời hẹn',sub,16,'start',600)+
 times(6,i=>{let x=xp(i),q=a>0&&i===(a===1?0:3),c=q?gold:mint;return tx(x,90,letters[i],ink,25,'middle',650)+L(x-21,108,x+21,108,c,q?3:1)+chit(x-26,120,52,36,q?'Nghi':'Rõ',c,q?.17:.065,15);})+
 small(213,184,'Hàng dưới là lời người chép tự nhận xét.'),'Viết HẸN MAI. '+['Cả sáu chữ đều được cho là rõ.','Chữ H còn nghi.','Chữ M còn nghi.'][a]);
covers[39]=()=>post(1);
M(39,1,'thu-den','Một lời hẹn, ba cách nhớ','Giữ nguyên sáu chữ cái. Đổi ghi chú của người chép. Chỉ nhìn lời hẹn có phân biệt được ba tờ không?',({pick,a})=>[
 pick(['Nhìn rõ cả câu','Ngập ngừng ở H','Ngập ngừng ở M']),post(a),st(['Chữ cái',6],['Chưa chắc',a?1:0],['Lỗi đã biết','Chưa rõ',sky]),a?'Lời hẹn vẫn ghi như cũ. Người chép đang đánh dấu một chỗ từng phải đoán, chưa biết mình có đoán đúng không.':'Không ngập ngừng vẫn có thể chép sai. Phải có lời gốc để xác nhận lỗi thực tế.'
]);
M(39,2,'dau-hoi-o-dau','Dấu hỏi rơi khỏi bưu thiếp','Biết đúng một chữ còn nghi. Mở dần manh mối về vị trí rồi xem những chỗ nào còn có thể nhận dấu hỏi.',({pick,a})=>{
 const possible=[seq(6,0),[3,4,5],[3]][a];
 return [pick(['Chỉ biết số dấu','Ở từ thứ hai','Đầu từ thứ hai']),svg(186,note('Một dấu hỏi từng ở đâu?')+chit(249,41,62,38,'?',gold,.15,21)+possible.map(j=>edge([280,79],[73+83*j,131],gold,1.6,1,8)).join('')+times(6,i=>chit(38+83*i,131,70,40,letters[i],possible.includes(i)?mint:sub,possible.includes(i)?.17:.04,18)), 'Một dấu hỏi, có thể ở '+possible.map(i=>letters[i]).join(', ')),st(['Dấu cần đặt',1],['Chỗ còn có thể',possible.length]),['Có sáu vị trí phù hợp. Sáu đường biểu diễn khả năng thay thế nhau, không phải sáu dấu hỏi.','Từ thứ hai có ba chữ cái. Biết đúng từ vẫn chưa biết đúng chữ.','Chỉ còn M ở đầu từ thứ hai. Đây là thông tin về chỗ ngập ngừng, không phải bằng chứng M sai.'][a]];
});
const stamp=(x,y,t,c)=>t?dot(x,y,11,c):box(x-10,y-10,20,20,c,2);
M(39,3,'quy-uoc-dau','Một dãy dấu, ba mức thông tin','Đếm hình tròn trước rồi chọn tờ giải nghĩa. Có mấy phiếu được người chép coi là dễ đọc?',({a,pick})=>{
 const knows=a!==0,h=[1,1,1,0,1,1,0,1,1,1],count=knows?h.filter(x=>x===2-a).length:'Chưa rõ';
 return [pick(['Thiếu chú giải','Tròn là dễ','Vuông là dễ']),svg(151,note('Mười phiếu trong một hộp')+h.map((v,i)=>{
  const x=45+52*i,e=v===2-a;return stamp(x,66,v,v?sky:gold)+small(x,109,knows?e?'Dễ':'Khó':'?',knows?e?mint:ink:sub);
 }).join('')+small(280,138,'Mỗi hình ứng với một phiếu'), 'Tám tròn và hai vuông. Số phiếu dễ đọc '+count),st(['Tròn',8],['Vuông',2],['Dễ đọc',count,sky]),a?'Nếu các dấu cùng tuân chú giải đã chọn, có '+count+' trong mười phiếu được coi là dễ.':'Đủ căn cứ đếm hình tròn, chưa đủ để kết luận bao nhiêu phiếu dễ đọc.'];
});
M(39,4,'manh-con-lai','Mảnh giấy nào phân biệt được nguồn?','Hai nhóm dùng tròn và vuông theo nghĩa ngược nhau. Chọn mảnh riêng còn sót lại rồi đọc nghĩa của dấu tròn.',({pick,a})=>{
 const labels=['Thiếu góc','Có tam giác','Có sao'],excl=['Tam giác','Ngôi sao'],groups=['Nhóm cũ','Nhóm mới'],qual=['Rõ','Còn nghi'];
 return [pick(labels),svg(190,chit(146,13,268,40,labels[a],gold)+times(2,i=>{
  let x=14+i*274,ok=a===0||a===i+1,c=ok?mint:sub;
  return (ok?edge([280,54],[x+129,88],c,2,2,5):'')+box(x,89,258,88,c,8,ok?.14:.035)+tx(x+129,115,groups[i]+' · '+excl[i],c,16,'middle',620)+stamp(x+42,146,1,c)+tx(x+69,151,'Tròn là '+qual[i].toLowerCase(),c,16,'start',550);
 }),'Góc phiếu '+labels[a]+'. Dấu tròn '+(a?qual[a-1]:'còn hai nghĩa')),st(['Nguồn có thể',a?1:2],['Tròn nghĩa là',a?qual[a-1]:'Chưa rõ']),a?'Giả định chỉ có hai nhóm và dấu riêng còn nguyên, mảnh này cho biết phiếu thuộc '+groups[a-1].toLowerCase()+'.':'Chỉ còn tròn và vuông thì cả hai nhóm vẫn có thể đã viết phiếu. Không chọn nghĩa nhờ riêng hình dáng.'];
});
M(39,5,'giay-bac-mau','Chênh lệch ở hai bàn đến từ đâu?','Giấy bạc màu có 75% số tờ khó đọc, giấy rõ có 25%. Mỗi bàn nhận 20 tờ. Đổi số tờ bạc màu ở cửa sổ, giữ bàn hành lang có bốn.',({s})=>{
 const k=s.k??16,z=[k,4],hard=z.map(v=>v*3/4+(20-v)/4),label=['Cửa sổ','Hành lang'];
 return [range('k','Bạc màu ở cửa sổ',k,0,20,4,' tờ'),svg(185,note('Mỗi ô là một tờ, chấm đậm là khó đọc')+times(2,i=>{let y=65+i*45;return tx(104,y+4,label[i],ink,15,'end')+times(20,j=>{let old=j<z[i],bad=j%4<(old?3:1),x=117+j*19,c=old?gold:sky;return box(x,y-16,16,31,c,3,.19)+(bad?dot(x+8,y,5,c):'');})+tx(527,y+5,pct(hard[i]/20),ink,14,'middle',600);})+box(116,145,16,19,gold,3,.37)+small(144,160,'Giấy bạc màu',gold,'start')+box(315,145,16,19,sky,3,.37)+small(343,160,'Giấy rõ',sky,'start'),label.map((v,i)=>v+' có '+hard[i]+' tờ khó trong 20, trong đó '+z[i]*3/4+' tờ bạc màu khó đọc.').join('. ')),st(['Khó ở cửa sổ',hard[0]+'/20'],['Khó ở hành lang','7/20'],['Chênh theo điểm %',sign((hard[0]-7)*5),sky]),k===4?'Cả hai bàn cùng nhận bốn tờ bạc màu và mười sáu tờ rõ. Tỷ lệ chung cũng bằng nhau.':'Không hề thay tỷ lệ khó bên trong mỗi loại giấy đang có. Thay số tờ bạc màu đã làm tỷ lệ chung ở cửa sổ '+(k>4?'cao hơn.':'thấp hơn.'),'Khi một bàn không nhận tờ nào thuộc một loại, không thể tự tính tỷ lệ loại đó ngay tại bàn. Hai tỷ lệ trong đề là quy ước của ví dụ.'];
});
M(39,6,'doi-thang','Một bậc mười lần, một hiệu nhỏ dần','Trong ví dụ nhà in, bốn bậc có mức dự báo một đơn nhầm trên 10, 100, 1.000 hoặc 10.000 đơn. Trên cùng 10.000 đơn, so hai bậc liền nhau.',({s})=>{
 const k=s.k??1,n=10**k,m=10000/n,h=m/10,diff=(m-h)/100;
 return [range('k','Cặp bậc liền nhau',k,1,3),svg(186,small(280,22,'Số nhầm kỳ vọng · cùng 10.000 đơn ở mỗi bậc')+times(2,i=>{
  let y=55+i*51,t=i?h:m;return tx(141,y+6,'1 trên '+nf(10000/t),sub,15,'end',600)+box(156,y-13,310,26,line,4,.26)+box(156,y-13,t/m*310,26,i?mint:gold,4)+tx(524,y+5,nf(t),ink,16,'end',650);
 })+small(280,162,'Thang ngang từ 0 đến '+nf(m)+' lần nhầm kỳ vọng'), 'Trong mười nghìn đơn, mức đầu '+m+', mức sau '+h+' lần nhầm kỳ vọng. Cùng giảm mười lần.'),st(['Tỷ số trước / sau',10],['Mức giảm',m-h+' lần nhầm'],['Tỷ lệ đúng tăng',nf(diff)+' điểm %',sky]),'Mức đúng dự báo từ '+pct(1-1/n,2)+' lên '+pct(1-1/(n*10),2)+'. Độ dài hai thanh luôn gấp mười vì thước đổi theo cặp. Đọc số bên phải trước khi so giữa các cặp.'];
});

M(39,7,'don-thap-cao','Có bao nhiêu đơn ở mỗi đầu?','Nhà in có 2.000 đơn. Chuyển 100 đơn một lần giữa nhóm dự báo sai 10% và nhóm 0,1%. So với 2.000 đơn cùng dự báo 1%.',({s})=>{
 let k=s.k??1000,u=k/10,v=(2000-k)/1000,m=rnd(u+v);
 return [range('k','Đơn ở nhóm 10%',k,0,2000,100),svg(195,note('Mỗi ô là 100 đơn')+times(20,i=>{let x=20+i*26,c=i*100<k?gold:mint;return box(x,45,23,27,c,3,.2)+tx(x+11,64,i*100<k?'A':'B',c,14,'middle',650);})+small(280,95,'A · 10%         |         B · 0,1%')+chit(19,112,211,40,nf(u)+' + '+nf(v)+' nhầm',gold)+chit(321,112,219,40,'Cùng 1% · 20 nhầm',mint)+small(280,181,'Số lần nhầm kỳ vọng trong mỗi phương án'),k+' đơn nhóm 10%, '+(2000-k)+' đơn nhóm 0,1%. Kỳ vọng '+nf(m)+' lỗi so với 20.'),st(['Hai nhóm',nf(m)+' lỗi'],['Bình quân',pct(m/2000,3)],['So với 20',sign(m-20),sky]),'Hai phần góp '+nf(u)+' và '+nf(v)+' lỗi kỳ vọng. Lấy tổng chia 2.000 cho mức dự kiến của một đơn chọn đều. '+(k===1000?'Lúc này hai nhóm bằng nhau về số đơn.':'Không lấy trung bình đều hai mức khi số đơn khác nhau.')];
});
M(39,8,'mot-nhan','Một nhãn gộp giữ được điều gì?','Hai mươi đơn đều mang nhãn “từ 1% trở xuống”. Trước khi gộp, vàng có 1% và lam có 0,1%. Thử những cách chia còn khớp.',({s})=>{
 const k=s.k??0,v=(k*10+20-k)/1000;
 return [range('k','Số đơn vàng',k,0,20),svg(174,small(280,21,'Hai mươi đơn trước khi gộp')+times(20,i=>{let c=i<k?gold:sky;return box(20+26*i,35,23,32,c,3,.15)+tx(31+26*i,56,i<k?'V':'L',c,15,'middle',620);})+edge([280,67],[280,105],sub,2,4,6)+chit(21,107,518,44,'20 đơn · Từ 1% trở xuống',mint),k+' đơn vàng, '+(20-k)+' đơn lam. Nhãn sau gộp giống hệt.'),st(['Vàng',k],['Lam',20-k],['Lỗi kỳ vọng',nf(v,3),sky]),'Tổng kỳ vọng bằng '+k+' × 0,01 + '+(20-k)+' × 0,001 = '+nf(v,3)+'. Chuyển một đơn từ lam sang vàng làm kỳ vọng tăng 0,009 dù nhãn gộp không đổi.'];
});
M(39,9,'hai-loi','Đếm lại cả phong bì','Trong 100 bì có mười lỗi đường và mười lỗi số nhà, mỗi loại tối đa một lỗi trên mỗi bì. Thay số bì mắc cả hai rồi tìm số bì cần sửa.',({s})=>{
 const k=s.k??1,union=20-k;
 const help=['Chỉ đường','Chỉ số nhà','Cả hai','Không lỗi'],v=[10-k,10-k,k,80+k];
 return [range('k','Bì có cả hai lỗi',k,0,10),svg(222,times(100,i=>{
  let x=14+(i%10)*23,y=10+Math.floor(i/10)*20,a=i<10,b=i>=10-k&&i<union;
  return box(x,y,20,17,a||b?ink:sub,3,a||b?.065:.04)+(a?dot(x+5,y+8.5,3.8,gold):'')+(b?box(x+11,y+5,7,7,sky,1):'')+(!a&&!b?L(x+6,y+8,x+14,y+8,line,1):'');
 })+times(4,j=>{
  let y=32+j*44;return ([0,2].includes(j)?dot(271,y,5,gold):'')+([1,2].includes(j)?box(281,y-5,10,10,sky,1):'')+tx(308,y+5,help[j],ink,15,'start')+tx(524,y+5,v[j],ink,17,'end',650);
 })+small(401,208,'Một ô là một phong bì'),help.map((t,i)=>t+' '+v[i]).join('. ')),st(['Tổng lỗi',20],['Bì có lỗi',union],['Không lỗi',100-union,sky]),'Cộng mười với mười đã đếm hai lần mỗi bì mắc cả hai. Trừ '+k+' còn '+union+' bì cần sửa. '+(k===1?'Đây là trường hợp cho 19% bì có lỗi.':'Hai tỷ lệ lỗi riêng vẫn giữ 10% mỗi loại.'),'Trong các bì sai tên đường, có '+k+' trên mười bì sai cả số nhà. Chỉ khi số bì mắc cả hai bằng một thì tỷ lệ có điều kiện này bằng 10% trên toàn bộ bì.'];
});
M(39,10,'khop-tong','Giữ mười lỗi, dời từ nhóm này sang nhóm kia','Dự báo sai 1% cho mọi tờ trong 200 tờ viết tay và 800 tờ in. Thay số lỗi trong nhóm viết tay. Khi nào hai nhóm cùng khớp dự báo?',({s})=>{
 const k=s.k??8,act=[k,10-k],expect=[2,8];
 return [range('k','Lỗi trên tờ viết tay',k,0,10),svg(183,small(280,24,'Số lỗi · vạch đứng là kỳ vọng, chấm tròn là quan sát')+times(2,i=>{
  let y=63+60*i,x=t=>125+36*t;return tx(103,y+5,i?'In sẵn':'Viết tay',ink,15,'end')+L(125,y,485,y,line,3)+times(11,j=>L(x(j),y-4,x(j),y+4,sub,1))+L(x(expect[i]),y-15,x(expect[i]),y+15,gold,4)+dot(x(act[i]),y,7,mint)+small(532,y+5,act[i],mint);
 })+times(6,i=>small(125+72*i,166,i*2)), 'Kỳ vọng 2 và 8 lỗi. Quan sát '+k+' và '+(10-k)+' lỗi. Tổng bằng 10.'),st(['Viết tay',pct(k/200,3)],['In sẵn',pct((10-k)/800,3)],['Gộp','1%',sky]),'Viết tay lệch '+sign(k-2)+' lỗi, in sẵn lệch '+sign(2-k)+'. '+(k===2?'Từng nhóm vừa khớp ở đợt này.':'Hai độ lệch triệt nhau trong tổng.')+' So một đợt chưa chứng minh độ tin cậy lâu dài.'];
});
M(39,11,'tam-hang','Tám hàng giấy, bao nhiêu tấm thiếp?','Trong ví dụ kiểu chữ, mỗi tấm thiếp bắt đầu bằng một vạch ngang và có thể chiếm số hàng khác nhau. Chọn lại các ranh giới mà giữ tám hàng.',({pick,a})=>{
 const h=[[4,4],[8],[2,3,3]][a],d=h.flatMap((v,i)=>arr(v,()=>i));
 const col=[sky,mint,gold];
 return [pick(['Bốn và bốn','Một tấm dài','Ba tấm']),svg(227,times(8,i=>{
  let y=20+26*i,c=col[d[i]],start=i===0||d[i-1]!==d[i];return small(63,y+5,i+1)+L(92,y,308-(i%3)*27,y,c,5)+(start?L(82,y-11,336,y-11,c,1.8)+tx(371,y+5,'Tấm '+(d[i]+1)+' · '+h[d[i]]+' hàng',c,15,'start',620):'');
 }),h.length+' tấm, lần lượt '+h.join(', ')+' hàng hiển thị'),st(['Tổng hàng',8],['Tấm thiếp',h.length],['Dài nhất',Math.max(...h)+' hàng',sky]),'Vạch đầu tấm mới mang bằng chứng về số tấm. Khi mất vạch và chưa biết quy ước xuống dòng, chỉ từ tám hàng còn nhiều cách chia.'];
});

})();

;(()=>{
// Ngày hội đọc sách. Cuốn nhỏ có năm vạch, có thể đọc ở dạng hình lẫn qua số.
const reader=(x,y,n,c)=>{
 const open=n>0;
 return dot(x,y-30,11,c)+path('M'+(x-20)+' '+(y+4)+' Q'+x+' '+(y-39)+' '+(x+20)+' '+(y+4)+' Z',c,1,c)+(open?path('M'+x+' '+y+' L'+(x-30)+' '+(y-8)+' L'+(x-30)+' '+(y+20)+' L'+x+' '+(y+28)+' L'+(x+30)+' '+(y+20)+' L'+(x+30)+' '+(y-8)+' Z',c,2,deep)+L(x,y,x,y+28,c,2)+times(Math.min(n,10),j=>{let l=j<5?x-23:x+6,t=y+2+(j%5)*4;return L(l,t,l+16,t,c,1.5)}):box(x-24,y,48,10,c,3,.54))+tx(x,y+51,n,c,17,'middle',650);
};
const scenes=(rows,cap)=>svg(41+rows.length*108,small(280,20,cap)+rows.map(([t,books,c],i)=>{
 let y=68+108*i;return tx(72,y+5,t,c,15,'end',650)+books.map((n,j)=>reader(121+78*j,y,n,n?c:sub)).join('');
}).join(''),rows.map(([t,b])=>t+' đọc '+b.join(', ')+' trang').join('. '));
covers[40]=()=>scenes([['Biển',[5,5,5,5,5,5],mint],['Mây',[0,0,0,10,10,10],gold]],'Cùng 30 trang · ai còn chưa mở sách?');
M(40,1,'chon-luc','Bốn cuốn mở và hai bạn mới tới','Đổi thời điểm hoặc tập được nêu tên trong báo cáo. Để ý tổng số trang khi thêm người chưa mở sách.',({pick,a})=>{
 const n=a===1?6:4,d=arr(n,i=>i<4?5:0),scope=['9 giờ · người đăng ký','10 giờ · người đăng ký','10 giờ · người đã đọc'];
 return [pick(['9 giờ','10 giờ, tính cả lớp','10 giờ, đã đọc']),scenes([['Biển',d,mint]],scope[a]),st(['Người được tính',n],['Tổng trang',sum(d)],['Trang mỗi bạn',nf(avg(d)),sky]),['Bốn bạn chia đều 20 trang. Hiện chưa có hai người đến sau.','Hai bạn đăng ký làm mẫu số thành sáu. Hai số 0 là đã xác nhận chưa bắt đầu đọc.','Mười giờ nhưng chỉ tính người đã bắt đầu. Hai bạn chưa đọc không thuộc câu hỏi này.'][a]];
});
M(40,2,'xep-theo-cot','Tủ nào nhiều hơn?','Tủ Gốm có bốn cuốn dày 90 trang. Tủ Gỗ có chín cuốn dày 30 trang. Đổi tên đại lượng trên trục trước khi nói tủ nào nhiều hơn.',({pick,a})=>{
 const rows=[[4,9],[360,270],[90,30]][a],units=['cuốn','trang','trang mỗi cuốn'][a];
 return [pick(['Số cuốn','Tổng trang','Trang mỗi cuốn']),svg(209,note('Đang đếm '+units)+times(2,j=>{
  const y=66+75*j,c=j?mint:gold;return tx(87,y+7,j?'Tủ Gỗ':'Tủ Gốm',ink,15,'end')+times([4,9][j],i=>box(107+24*i,y-18,17,36,c,2,.76)+L(110+24*i,y-10,121+24*i,y-10,deep,1))+L(107,y+23,328,y+23,line,3)+box(345,y-9,131,18,line,3,.2)+box(345,y-9,131*rows[j]/Math.max(...rows),18,c,3,.87)+tx(535,y+6,rows[j],c,16,'end',650);
 })+small(280,191,'Cùng thước giữa hai tủ trong mỗi lần chọn'), 'Đơn vị '+units+'. Gốm '+rows[0]+', Gỗ '+rows[1]),st(['Gốm',rows[0]],['Gỗ',rows[1]],['Lớn hơn',rows[0]>rows[1]?'Gốm':'Gỗ',sky]),a?'Ít cuốn hơn vẫn có thể chứa nhiều trang hơn hoặc dày hơn theo bình quân. Mỗi đơn vị đã được định nghĩa như nhau ở hai tủ.':'Đếm gáy thì Gỗ có nhiều hơn. Khi đổi sang số trang, mỗi gáy không còn góp đều.','Tủ sách là ví dụ tự đặt. Việc cùng gọi là độ dài ở một bảng khác không đủ chứng minh hai hàng đang dùng cùng đơn vị đo.'];
});
const P=[2,2,8,8],ok=[2,2,4,4],names=['An','Bình','Chi','Dũng'];
M(40,3,'nguoi-va-trang','Mỗi trang có cùng cơ hội không?','So hai cách chọn. Bề ngang của hàng, kể cả khe giữa ô, biểu diễn trọng số của từng người. Mỗi trang chiếm một ô. Dấu chấm là trang báo rõ.',({pick,a})=>{
 const weight=P.map(t=>a?.25:t/20),chance=sum(weight.map((w,j)=>w*ok[j]/P[j]));
 return [pick(['Chọn đều trang','Chọn đều người trước']),svg(221,small(280,22,'Phần của từng người trong một lần rút')+times(4,i=>{
  let y=53+44*i,w=340*weight[i]/.4/P[i];return tx(90,y+5,names[i],ink,15,'end')+box(110,y-16,w*P[i],33,sub,3,.03)+times(P[i],j=>box(112+w*j,y-15,w-4,31,j<ok[i]?mint:sub,4,j<ok[i]?.18:.06)+(j<ok[i]?dot(110+w*(j+.5),y,5,mint):''))+tx(530,y+5,pct(weight[i]),ink,16,'end',600);
 }),names.map((n,i)=>n+' được trọng số '+pct(weight[i])+' với '+ok[i]+' trên '+P[i]+' trang rõ.').join('. ')),st(['Một trang An',a?'1/8':'1/20'],['Một trang Chi',a?'1/32':'1/20'],['Rút được trang rõ',pct(chance),sky]),a?'Mỗi người có một phần tư cơ hội. Ở An chỉ chia tiếp hai trang, còn ở Chi chia tám.':'Mỗi trang một phần hai mươi như nhau. Người đọc tám trang có trọng số gấp bốn người đọc hai trang.'];
});
M(40,4,'goc-bi-mo','Bốn chỗ chưa rõ có tranh không?','Giữ tám trang chắc có và tám trang chắc không. Thử điền giả định vào bốn ô mờ. Dấu tròn là có tranh, vạch ngang là không.',({s})=>{
 let k=s.k??2;
 return [range('k','Trang có tranh trong bốn ô mờ',k,0,4),svg(171,small(280,23,'Mười sáu trang rõ')+times(20,j=>{
  let x=j<16?28+j*33:181+66*(j-16),y=j<16?54:132,yes=j<8||j>=16&&j<16+k,c=j<16?mint:gold;
  return box(x-14,y-16,28,32,c,4,.115)+(yes?dot(x,y,7,c):L(x-6,y,x+6,y,c,2.4));
 })+small(280,101,'Bốn trang theo giả định',gold),'Tám trong mười sáu trang rõ có tranh. Giả định thêm '+k+' trang có trong bốn trang mờ.'),st(['Đã xác nhận','8/20'],['Riêng phần rõ','8/16'],['Nếu giả định đúng',pct((8+k)/20),sky]),'Tỷ lệ theo giả định là '+(8+k)+'/20. '+(k===2?'Kết quả vừa bằng 50% của nhóm trang rõ. Sự trùng này dựa vào giả định hai trang có tranh.':'Các khả năng này không thể được phân biệt chỉ từ phần đã nhìn rõ.')];
});
M(40,5,'tranh-va-loi','Mỗi lượt có thể khen cả hai','Hai mươi lượt, mười hai dấu khen tranh và mười một dấu khen lời. Kéo hai nhóm lại gần rồi đếm những lượt không chọn gì.',({s})=>{
 const k=s.k??3,x=12-k,none=k-3;
 return [range('k','Số lượt có cả hai dấu',k,3,11),svg(192,small(280,21,'Mỗi cột là một lượt')+times(20,i=>{
  let p=i<12,q=i>=x&&i<x+11,u=93+i*23;
  return small(u,48,i+1)+box(u-10,59,20,70,sub,3,.065)+(p?dot(u,77,6,gold):'')+(q?box(u-6,102,12,12,mint,1):'')+tx(u,155,p&&q?'2':p||q?'1':'0',!p&&!q?red:ink,14);
 })+small(71,82,'Tranh',gold,'end')+small(71,113,'Lời',mint,'end')+small(71,155,'Số dấu',sub,'end')+small(280,183,'Hai hình cùng cột vẫn chỉ là một lượt.'),k+' lượt chọn cả hai, '+none+' lượt không chọn, '+(20-none)+' lượt có ít nhất một dấu.'),st(['Dấu khen',23],['Có chọn',20-none],['Không chọn',none,sky]),'Trong 23 dấu có '+k+' dấu thứ hai trên cùng lượt. Số lượt được tính ít nhất một lần bằng 23 − '+k+' = '+(23-k)+'.'];
});
M(40,6,'ten-tren-giay','Giấy mời thay đổi tỷ lệ nào?','Dùng lại đúng sổ buổi sáng. Đổi danh sách được mời rồi kiểm xem có dữ kiện của tất cả người được mời hay không.',({pick,a})=>{
 const lists=[[0,1],[2,3],[0,1,4]],ids=lists[a],has=ids.filter(i=>i<4),t=sum(has.map(i=>P[i])),r=sum(has.map(i=>ok[i])),lab=names.concat('Hà');
 return [pick(['An và Bình','Chi và Dũng','An, Bình và Hà']),svg(182,note('Phiếu mời và trang báo rõ trong sổ sáng')+times(5,j=>{
  let x=15+108*j,c=ids.includes(j)?j<4?mint:gold:sub;
  return box(x,46,99,119,c,8,ids.includes(j)?.15:.04)+tx(x+50,75,lab[j],c,16,'middle',600)+small(x+50,105,ids.includes(j)?'Mời':'−',c)+tx(x+50,140,j===4?'?':ok[j]+'/'+P[j],ink,16);
 }), 'Mời '+ids.map(j=>lab[j]).join(', ')+'. Sổ có dữ kiện cho '+has.length+' người. Báo rõ '+r+'/'+t+' lượt.'),st(['Tên mời',ids.length],['Có dữ kiện',has.length],['Trang rõ',r+'/'+t,sky]),a===2?'Hà chưa có dữ kiện trong sổ này. Không tự thêm một lượt khó cho Hà.':'Đã thay danh sách, chưa thêm một lần đánh giá nào. Tỷ lệ trong phần được giữ là '+pct(r/t)+'.'];
});
M(40,7,'cho-trong','Số ô mờ và số người cần hỏi','Mỗi người có năm ô. Chọn cách dồn các câu hỏi hoặc rải lần lượt qua bốn người. Kéo tổng ô mờ rồi so hai đầu.',({s,a,pick})=>{
 let k=s.k??4,v=arr(4,i=>a?Math.floor((k+3-i)/4):Math.max(0,Math.min(5,k-5*i)));
 return [range('k','Số ô mờ',k,1,20)+pick(['Dồn vào ít phiếu','Rải qua bốn phiếu']),svg(197,small(280,20,a?'Lần lượt qua từng người':'Hết chỗ mới chuyển phiếu')+times(4,i=>row(52+i*40,names[i],arr(5,j=>j<v[i]?'?':'Rõ'),t=>t==='?'?gold:mint)),names.map((p,j)=>p+' có '+v[j]+' ô mờ').join('. ')),st(['Người liên quan',v.filter(Boolean).length],['Ít nhất',Math.ceil(k/5)],['Nhiều nhất',Math.min(4,k),sky]),'Có '+k+' ô mờ trên 20 ô. Mỗi phiếu nhận tối đa năm ô, mỗi người cần ít nhất một ô mờ để được tính. Hai điều kiện cho hai cận, có lúc trùng nhau.'];
});

M(40,8,'nhieu-to','Mỗi câu khen xuất hiện mấy lần?','Có năm tờ “Tranh đẹp”, hai tờ “Giấy dày”, một tờ “Chữ to”. Thử ba đơn vị đếm. Ở giả định sao, năm tờ đầu cùng một tác giả và ba tờ còn lại của ba người khác nhau.',({pick,a})=>{
 const ds=[[5,2,1],[1,1,1],[1,2,1]][a],unit=['tờ','kiểu lời','người'][a],titles=['Tranh đẹp','Giấy dày','Chữ to'];
 return [pick(['Tờ góp ý','Câu khác nhau','Người nếu có sao']),svg(193,note('Số '+unit+' theo ba câu khen')+times(3,j=>{
  let y=60+48*j,c=[gold,mint,sky][j];return tx(131,y+5,titles[j],c,15,'end',600)+times(ds[j],i=>box(150+72*i,y-16,62,31,c,3,.17)+L(158+72*i,y-4,202+72*i,y-4,c,2)+L(158+72*i,y+4,186+72*i,y+4,c,1.7))+small(530,y+6,ds[j],c);
 }),titles.map((k,i)=>k+' '+ds[i]+' '+unit).join('. ')),st(['Đếm theo',unit],['Tổng',sum(ds)],['Khen tranh',ds[0]+'/'+sum(ds),sky]),['Có năm trong tám tờ khen tranh. Câu giống hệt vẫn được tính mỗi lần xuất hiện.','Câu “Tranh đẹp” chiếm một trong ba kiểu lời. Tần suất viết không còn được phản ánh ở đây.','Một trong bốn người đã viết câu khen tranh, theo giả định về nguồn các bản sao.'][a]];
});
M(40,9,'sau-goc','Bản đồ và sổ ghé đọc','Mỗi ghế chỉ một góc có chỗ đọc. Dùng nhật ký giả định để thử hai cảnh khác nhau. Các lượt có thể diễn ra vào những giờ khác nhau.',({pick,a})=>{
 const marks=[[],['An','An','An','Bình','Bình','Bình'],['An','Bình','Chi','Dũng','Hà','Hải']][a];
 return [pick(['Chỉ bản đồ','Hai người đi lần lượt','Sáu người riêng']),svg(208,box(13,12,534,182,sub,12,.045)+L(190,12,190,194,line,2)+L(369,12,369,194,line,2)+L(13,102,547,102,line,2)+times(6,i=>{
  let x=101+(i%3)*178,y=40+90*Math.floor(i/3),c=a?mint:sub;
  return box(x-18,y-15,36,22,c,5,.32)+box(x-23,y+7,46,6,c,2)+L(x-16,y+13,x-16,y+24,c,3)+L(x+16,y+13,x+16,y+24,c,3)+tx(x,y+47,marks[i]||'Chưa rõ',c,15,'middle',600);
 }),marks.length?'Lượt tại sáu góc lần lượt của '+marks.join(', '):'Chỉ biết sáu góc có ghế. Chưa có nhật ký.'),st(['Góc có ghế',6],['Lượt đã ghi',a?6:'Chưa rõ'],['Người',a?uniq(marks).length:'Chưa rõ',sky]),['Sáu ghế là thông tin về nơi có thể ngồi đọc. Vắng nhật ký chưa có nghĩa vắng lượt.','Sáu lượt do hai bạn mỗi người ghé ba góc. Không cần sáu bạn khác nhau.','Biết thêm tên sáu người riêng mới xác nhận sáu lượt này là của sáu người.'][a]];
});
M(40,10,'sau-ban','Ai chưa mở sách?','Bắt đầu với sáu bạn đều đọc năm trang. Chuyển dần năm trang từ một bạn sang bạn khác, mỗi lần một cặp. So số trung bình với hai số giữa.',({s})=>{
 const k=s.k??0,v=[...Array(k).fill(0),...Array(6-2*k).fill(5),...Array(k).fill(10)];
 return [range('k','Số cặp đã đổi',k,0,3),scenes([['Lớp',v,sky]],'Số trang từng bạn theo thứ tự tăng dần'),st(['Trung bình',avg(v)],['Trung vị',(v[2]+v[3])/2],['Chưa đọc',k,sky]),'Hai mức giữa là '+v[2]+' và '+v[3]+'. Tổng 30 vẫn cho bình quân năm trang. '+(k===3?'Không bạn nào thực sự đọc đúng năm trang.':'Còn '+(6-2*k)+' bạn đọc đúng năm trang.')];
});
M(40,11,'di-het','Vì sao đường đi lên?','Hai người luôn báo rõ và đi hết bốn trang. Hai người khác luôn báo khó ở những trang có đọc. Thay trang dừng chung của họ rồi thử giữ nhóm cố định.',({s,pick,a})=>{
 const k=s.k??2,y=[0,1,2,3].map(i=>a||i>=k?100:50),d=arr(4,i=>a||i>=k?2:4);
 return [range('k','Trang dừng của hai người báo khó',k,1,3)+pick(['Ai còn đọc','Chỉ hai người đi hết']),svg(217,small(280,20,'Tỷ lệ báo rõ trên từng trang')+L(68,50,511,50,line,1,'4 4')+L(68,102,511,102,line,1,'4 4')+L(68,154,511,154,line,1)+small(56,55,'100%',sub,'end')+small(56,107,'50%',sub,'end')+small(56,159,'0%',sub,'end')+
 L(151+(k-1)*122,35,151+(k-1)*122,156,gold,1.8,'5 5')+times(3,i=>L(90+i*122,154-1.04*y[i],212+i*122,154-1.04*y[i+1],mint,3))+times(4,i=>dot(90+i*122,154-1.04*y[i],7,mint)+small(90+i*122,177,'Trang '+(i+1))+small(90+i*122,202,'2/'+d[i],mint)), 'Hai người dừng sau trang '+k+'. Tỷ lệ rõ '+y.join(', ')+' phần trăm.'),st(['Trang 1','2/'+d[0]],['Trang 4','2/'+d[3]],['Chênh theo điểm %',sign(y[3]-y[0]),sky]),a?'Đường đứng ở 100% vì chỉ xét cùng hai người đi hết suốt bốn trang. Vạch đứng vẫn chỉ chỗ hai người kia dừng.':'Đường tăng đúng sau trang '+k+' khi mẫu số bớt hai người báo khó. Không cần ai thay đổi đánh giá của chính mình.'];
});
M(40,12,'hai-an','Hai bạn An trở thành một hàng','Mở hai lịch sử riêng rồi thử đóng về cùng một hàng gộp. Có còn khôi phục được tỷ lệ điển hình của mỗi người không?',({pick,a})=>{
 const both=[[2,2],[4,8]],d=[[[6,10]],both,[[3,5],[3,5]]][a],m=avg(d.map(([r,t])=>r/t));
 return [pick(['Hàng đã gộp','Hai lớp khác nhau','Hai lượt bằng nhau']),svg(191,small(280,24,'Chấm là trang báo rõ, mỗi ô là một lượt')+d.map(([r,t],j)=>{
  let y=d.length===1?97:65+j*67,c=j?sky:mint;return tx(114,y+6,d.length===1?'An':j?'An · Mây':'An · Biển',ink,15,'end',550)+times(t,i=>box(130+i*36,y-16,32,32,c,4,.11)+(i<r?dot(146+i*36,y,7,c):''))+tx(540,y+6,r+'/'+t,c,15,'end',620);
 }).join(''),d.map(([r,t])=>r+' rõ trên '+t).join('. ')),st(['Theo lượt','60%'],['Hàng hiện',d.length],['Theo người',a?pct(m):'Chưa rõ',sky]),['Một dòng gộp che mất cả mẫu số của từng bạn. Hai lịch sử sau cùng khớp dòng này.','Hai tỷ lệ riêng bằng 100% và 50%. Chọn đều người cho 75% dù cả tập có sáu trang rõ.','Mỗi người cùng có 3/5 trang rõ. Lúc này chọn đều người cũng cho 60%.'][a]];
});
M(40,13,'hai-so','Chín phiếu đăng ký và bảy phiếu trả','Mỗi người có tối đa một phiếu mỗi loại. Số người không bị giới hạn. Thay số người có đủ hai để xem hai phần riêng đổi ra sao.',({s})=>{
 const k=s.k??6;
 return [range('k','Người có cả hai phiếu',k,0,7),svg(183,small(280,24,'Mỗi cột có phiếu là một người')+times(16,i=>{let x=107+i*28,p=i<9,q=i>=9-k&&i<16-k;return (p?box(x-9,49,18,34,gold,4,.8):'')+(q?box(x-9,101,18,34,mint,4,.8):'')+(p&&q?L(x,83,x,101,ink,1.4):'')+(p||q?small(x,163,i+1):'');})+small(84,71,'Đăng ký',gold,'end')+small(84,123,'Đã trả',mint,'end'), k+' người có cả hai phiếu. Chỉ đăng ký '+(9-k)+', chỉ trả '+(7-k)),st(['Chỉ đăng ký',9-k],['Chỉ trả',7-k],['Hiệu riêng',2,sky]),'Chỉ đăng ký trừ chỉ trả bằng '+(9-k)+' − '+(7-k)+' = 2. '+(k===7?'Chỉ lúc cả bảy người trả đều có đăng ký, số chỉ đăng ký mới chạm hai.':'Chênh hai là cận dưới của số người chỉ đăng ký, chưa phải con số đã xác định.')];
});
M(40,14,'dong-chung','Số cặp kề mới khi đóng sách','Ba cuốn 2, 5 và 3 trang. Đóng chung hai cuốn đầu, sau đó thêm cuốn thứ ba. Xem đoạn nối nào bắc qua ranh giới cũ.',({s})=>{
 const k=s.k??0,breaks=[2,7],join=breaks.slice(0,k);
 return [range('k','Số ranh giới nối liền',k,0,2),svg(169,small(280,25,'Mỗi ô là một trang, mỗi nét nối là một cặp kề')+times(10,i=>{
  let x=46+i*52,c=i<2?gold:i<7?sky:mint,gap=breaks.includes(i+1),fresh=join.includes(i+1);
  return box(x-16,53,32,48,c,4,.15)+tx(x,83,i+1,c,15,'middle',620)+(i===9||gap&&!fresh?'':L(x+16,77,x+36,77,fresh?red:sub,fresh?4:1.6))+(gap?small(x+26,132,fresh?'Mới':'Ngăn',fresh?red:sub):'');
 }),'Mười trang. Số cặp kề trong cùng cuốn ban đầu là bảy. Thêm '+k+' cặp kề mới.'),st(['Trang',10],['Cặp kề',7+k],['Qua ranh giới',k,sky]),'Các cặp cũ cộng lại 1 + 4 + 2 = 7. '+(k?'Cặp 2 và 3'+(k===2?' cùng cặp 7 và 8':'')+' chỉ kề nhau do đóng chung.':'Chưa có cặp nào đi từ cuốn này sang cuốn kia.')];
});

})();

;(()=>{
// Triển lãm. Điểm gốc lưu dưới dạng số phần trăm điểm để xử lý đúng nửa không lệch.
const f2=q=>f(q/100,2),round1=q=>Math.floor((q+5)/10),shown=q=>f(round1(q)/10,1);
const art=(x,j,t,subt)=>{
 let c=j?sky:mint,y=24;
 return box(x,10,254,217,c,9,.05)+box(x+18,y,218,116,gold,4,.24)+box(x+24,y+6,206,104,deep,2)+
 (j?dot(x+172,58,19,gold)+box(x+24,101,206,33,sky,1,.22)+times(4,i=>path('M'+(x+29)+' '+(103+i*8)+' Q'+(x+64)+' '+(95+i*8)+' '+(x+118)+' '+(102+i*8)+' Q'+(x+168)+' '+(110+i*8)+' '+(x+224)+' '+(102+i*8),sky,1.5))+path('M'+(x+66)+' 96 L'+(x+102)+' 49 L'+(x+102)+' 96 Z',red,1.2,red):
 box(x+24,86,206,48,mint,1,.17)+times(3,i=>dot(x+65+i*18,49-8*(i%2),10,sky))+path('M'+(x+74)+' 131 L'+(x+129)+' 109 L'+(x+114)+' 96 L'+(x+147)+' 87 L'+(x+124)+' 95 L'+(x+144)+' 110 L'+(x+130)+' 131 Z',sky,2,sky)+times(3,i=>{let l=x+174+i*18;return L(l,72,l,102,gold,3)+dot(l,67-i%2*11,13,mint);}))+
 tx(x+127,164,j?'Buồm · Biển':'Sông · Mây',ink,16,'middle',650)+tx(x+127,192,t,c,19,'middle',700)+small(x+127,216,subt,sub);
};
const board=a=>{
 const title=[['8,0','8,0'],['7,96','8,04'],['Bờ dịu màu','Buồm nổi rõ']][a],d=['Điểm treo','Điểm gốc','Lời giám khảo'][a];
 return svg(240,art(16,0,title[0],d)+art(290,1,title[1],d),d+'. Sông lớp Mây '+title[0]+'. Buồm lớp Biển '+title[1]+'.');
};
covers[41]=()=>board(0);
M(41,1,'tranh-tren-bang','Hai tấm biển ghi cùng 8,0','Chuyển giữa bảng treo, phiếu gốc và mảnh nhận xét cho hai tranh minh họa. Hãy tìm câu hỏi mà mỗi phần giúp trả lời.',({pick,a})=>[
 pick(['Bảng treo','Phiếu điểm','Nhận xét']),board(a),st(['Tranh',2],['Thấy được',['Điểm treo','Điểm gốc','Lời chấm'][a]],['Điểm khác nhau',['Không','Có','Không hiện'][a],sky]),['Trên bảng treo hai điểm hiện giống nhau. Chưa biết điểm gốc có bằng nhau hay không.','Một bức dưới mốc tám và một bức trên mốc tám. Cả hai đều hiện thành 8,0 khi làm tròn gần nhất một số lẻ.','Đã đọc được lời nhận xét về màu sắc. Phần này không cho điểm để so hạng.'][a]
]);
M(41,2,'moc-va-bo-cuc','Cùng người ký, khác mốc hay khác bố cục?','Trong ví dụ ba tranh khác, điểm của Sông thay từ 7,96 thành 8,04 sau họp. Giữ hai tranh còn lại, thử đổi thứ tự từ theo lớp sang theo điểm.',({pick,other,a,b})=>{
 const r=[['Sông','Mây',a?804:796],['Buồm','Biển',800],['Lúa','Đồi',785]];
 r.sort((x,y)=>b?y[2]-x[2]:x[1].localeCompare(y[1],'vi'));
 return [pick(['Trước họp','Sau họp'],'Mốc điểm')+other(['Theo lớp','Điểm giảm dần'],'Bố cục'),svg(197,note('Cùng ban tổ chức · '+(a?'sau họp':'trước họp'))+small(98,56,'Tranh')+small(280,56,'Lớp')+small(456,56,'Điểm')+r.map(([name,cl,q],i)=>{
  const y=66+i*42,c=name==='Sông'?gold:sub;
  return box(16,y,526,36,c,5,name==='Sông'?.15:.05)+tx(98,y+24,name,c,16)+tx(280,y+24,cl,c,16)+tx(456,y+24,f2(q),c,16,'middle',680);
 }).join(''),'Mốc '+(a?'sau':'trước')+' họp. '+r.map(p=>p[0]+' '+f2(p[2])).join('. ')),st(['Điểm Sông',a?'8,04':'7,96'],['Hàng của Sông',r.findIndex(v=>v[0]==='Sông')+1],['Tranh đầu',r[0][0],sky]),'Chỉ đổi bố cục thì Sông vẫn giữ điểm của cùng mốc. '+(b?'Khi xếp theo điểm, kết quả cuộc họp ảnh hưởng ngay tới thứ tự.':'Khi xếp theo tên lớp, điểm đổi mà số hàng của Sông không đổi.')];
});
M(41,3,'tua-va-than','Khi dòng cuối nằm ngoài khung','B có tiêu đề khác A. C có lớp của tranh cuối khác A. Chọn bản để so và mở dần phần nhìn thấy.',({a,pick,s})=>{
 const k=s.k??4,e=a?4:0,found=k>e,vis=found?'Thấy khác':k<5?'Chưa đủ':'Trùng',h=['Sân trường · đợt một','Sông · Mây','Buồm · Biển','Lúa · Đồi','Lá · Mây'];
 const v=h.map((t,j)=>j===e?(a?'Lá · Đồi':'Triển lãm tại sân trường'):t);
 return [pick(['A so với B','A so với C'])+range('k','Hàng nhìn thấy kể cả tựa',k,1,5),svg(249,tx(141,25,'A',ink,16)+tx(419,25,a?'C':'B',ink,16)+times(5,i=>{
  let c=i>=k?sub:i===e?red:i?mint:sky,y=36+i*42;
  return [h,v].map((w,j)=>chit(14+278*j,y,254,36,i<k?w[i]:'Khuất',c,i<k?.15:.033,15)).join('');
 }), 'Nhìn '+k+' hàng kể cả nhan đề, '+(found?'thấy khác ở hàng '+(e+1):'chưa thấy khác')),st(['Dòng thân thấy',k-1],['Về toàn văn',vis],['Tựa',a?'Trùng':'Khác',sky]),found?'Một khác biệt đã đủ bác trùng toàn văn. '+(a?'Khác biệt nằm ở thân.':'Khác biệt ở tựa không tự bác trùng phần thân.'):'Chưa thấy khác ở phần lộ ra. Cần dòng cuối để xác nhận cả phần thân.'];
});
M(41,4,'kiem-bao-nhieu','Tám lần đối chiếu, tám mục khác nhau?','Bảng kê có tám mục. Mỗi lượt được báo khớp. Chuyển vài lượt cuối về vị trí đầu và xem số mục đã kiểm.',({s})=>{
 const k=s.k??0,h=[1+k,...Array(7-k).fill(1),...Array(k).fill(0)];
 return [range('k','Lượt chuyển về mục một',k,0,7),svg(184,small(280,21,'Mỗi chấm là một lượt đã kiểm khớp')+times(8,i=>{
  let x=53+i*65,c=h[i]?mint:sub;
  return box(x-26,36,52,106,c,6,h[i]?.08:.035)+times(h[i],j=>dot(x,130-j*12,4.5,mint))+(h[i]?'':tx(x,95,'?',sub,17))+small(x,166,'Mục '+(i+1),c);
 }), 'Số lượt ở tám mục '+h.join(', ')+'. Mức khớp theo lượt vẫn một trăm phần trăm.'),st(['Lượt khớp','8/8'],['Mục đã kiểm',8-k],['Mục chưa kiểm',k,sky]),k?'Tám lượt vẫn khớp dù có '+k+' mục chưa được chạm tới. Mức khớp theo lượt không trả lời thay mức bao quát.':'Mỗi mục đóng góp một lượt. Với giả định đó, tám lượt khớp cũng bao quát tám mục.','Trong hình riêng của sách, tác giả còn phân biệt số kết quả được thông báo và phần được đưa ra xem. Ví dụ tám mục là tình huống khác để thử giới hạn của một con số.'];
});
M(41,5,'tua-dai','Một tên dài hay hai cột?','Giữ tên chính thức Sông. Chọn cách người biên tập đặt phần nói về chất liệu. Tên trên giấy có giống nguyên văn tên đã đăng ký không?',({pick,a})=>{
 const names=['Sông','Sông · Chất liệu màu nước','SÔNG'],extra=['Màu nước','Đã gộp vào tựa','Màu nước'];
 return [pick(['Tách cột','Nối vào tên','Đổi thành chữ hoa']),svg(177,chit(124,11,312,38,'Tên đăng ký · Sông',gold)+small(178,89,'Tên in trên giấy')+small(445,89,'Ô chất liệu')+chit(15,104,322,50,names[a],mint)+chit(346,104,200,50,extra[a],sky), 'Tên in '+names[a]+'. Cột chất liệu '+extra[a]),st(['Tác phẩm',1],['Tên in trùng chữ',a?'Không':'Có'],['Biết chất liệu','Có',sky]),['Cột riêng cho phép giữ tên như trên phiếu đăng ký.','Thông tin chất liệu vẫn còn nhưng nội dung ô tên đã dài hơn.','Chữ hoa khác nguyên văn. Muốn biết khác biệt có nghĩa gì còn phải hỏi về quy ước chữ hoa.'][a]];
});
M(41,6,'can-giu-gi','Cùng một bảng gọn qua ba yêu cầu','Bản tin chỉ giữ tên và lớp, mỗi tranh xuất hiện đúng một lần, xếp theo tên. Đổi yêu cầu để xem còn đủ bằng chứng không.',({pick,a})=>{
 const need=['Đếm theo lớp','Người đến trước','Giữ nguyên lời'],src=['Tên và lớp','Thứ tự đăng ký','Lời giám khảo'];
 return [pick(need),svg(181,small(132,24,'Thông tin được yêu cầu')+small(429,24,'Bản tin còn giữ')+times(3,i=>{
  let c=i===a?i?gold:mint:sub,y=38+46*i;
  return chit(16,y,230,40,src[i],c,i===a?.19:.045)+chit(315,y,228,40,i?'Không có':'Có đủ',c,i===a?.19:.045)+(i===a?edge([246,y+20],[315,y+20],c,2,6,7):'');
 }),need[a]+' cần '+src[a]+(a?' đã mất':' còn đủ')),st(['Cần',src[a]],['Trả lời được',a?'Chưa':'Có']),['Biết mỗi tranh được ghi đúng một lần và đúng lớp nên có thể cộng theo lớp.','Xếp theo tên không bảo toàn thứ tự đến. Nếu giờ đăng ký không còn thì không chọn được người tới đầu.','Lời nhận xét đã bị bỏ. Câu chữ gốc không xuất hiện lại khi đổi cách xếp.'][a]];
});

M(41,7,'loi-kien-nghi','Cùng hiện 8,0 trong hai lần chấm','Có đúng hai điểm khác nhau 7,96 và 8,04. Xét ba mẩu chứng cứ về chiều sửa. Hỏi điểm sau có đạt khi xét theo điểm gốc từ tám.',({pick,a})=>{
 const ok=[a!==2,a!==1],hist=[[796,804],[804,796]];
 return [pick(['Chưa biết chiều','Không giảm','Không tăng']),svg(178,small(101,26,'Lịch sử')+small(242,26,'Trước')+small(390,26,'Sau')+small(510,26,'Còn hợp')+times(2,i=>{
  let y=42+i*51,c=ok[i]?mint:sub;return tx(101,y+25,i?'B':'A',c,17)+chit(185,y,112,39,f2(hist[i][0]),c)+edge([297,y+20],[334,y+20],c,1.7,5,4)+chit(334,y,112,39,f2(hist[i][1]),c)+small(510,y+25,ok[i]?'Có':'Loại',c);
 })+small(280,161,'Cả bốn điểm đều in thành 8,0.'),'Lịch sử còn hợp '+[['A và B'],['A'],['B']][a]),st(['Còn lại',a?1:2],['Điểm sau',['Chưa rõ','8,04','7,96'][a]],['Xét điểm gốc',['Chưa rõ','Đạt','Không đạt'][a],sky]),a?'Biết hai điểm khác nhau nên “không '+(a===1?'giảm':'tăng')+'” đảm bảo chiều sửa là '+(a===1?'tăng.':'giảm.'):'Đặt lại tên cũ cho bản treo không giúp biết điểm cao hơn thuộc lần nào. Hai lịch sử đang cho hai kết luận ngược.'];
});
M(41,8,'moc-tam','Đổi một phần trăm điểm ở đâu thì nhãn đổi?','Làm tròn gần nhất một số lẻ, đúng nửa tăng. Di chuyển một bước qua mỗi mốc. G xét điểm gốc, T xét điểm treo, cả hai cùng yêu cầu từ tám.',({s})=>{
 let k=s.k??796,g=k>=800,t=round1(k)>=80;
 return [range('k','Điểm gốc tính theo phần trăm điểm',k,794,805),svg(212,small(280,25,'Dãy điểm gốc · bước 0,01')+times(12,i=>{
  let x=37+i*44,q=i+794,c=round1(q)===80?gold:sub;
  return box(x-21,44,42,40,c,4,q===k?.25:.062)+tx(x,70,f2(q),q===k?ink:c,14,'middle',600)+(q===k?dot(x,95,6,ink):'')+small(x,129,shown(q),c);
 })+small(280,162,'Hàng dưới là điểm treo')+L(15,182,545,182,line,1)+L(59,182,499,182,gold,3)+small(280,205,'Mười mức từ 7,95 tới 8,04 cùng hiện 8,0',gold),f2(k)+' hiện '+shown(k)+'. Theo G '+(g?'đạt':'chưa đạt')+', theo T '+(t?'đạt':'chưa đạt')),st(['Điểm gốc',f2(k)],['Điểm treo',shown(k)],['G và T',g===t?'Cùng '+(g?'đạt':'trượt'):'Khác nhau',sky]),'G '+(g?'đạt':'chưa đạt')+', T '+(t?'đạt':'chưa đạt')+'. '+(g===t?'Làm tròn không đẩy kết quả qua mốc ở lựa chọn này.':'Khoảng gốc 7,95 tới 7,99 là nơi hai căn cứ cho quyết định khác nhau.')];
});
M(41,9,'an-mot-loi','Một ô sai và điểm giữa của hai nhãn','Đúng một ô sai. Đổi tổng ô, thử so tỷ lệ đúng với điểm giữa 99,9995% của hai nhãn 99,999% và 100,000%. Làm tròn gần nhất, đúng nửa tăng.',({s})=>{
 const k=s.k??3,n=[1000,100000,199999,200000,200001,1000000][k-1],units=Math.floor((2*100000*(n-1)+n)/(2*n)),show=f(units/1000,3),gap=100/n;
 return [range('k','Trường hợp mẫu số',k,1,6),svg(197,note('Đếm theo các ô có trọng số bằng nhau')+chit(11,47,253,45,nf(n-1)+' ô đúng',mint)+chit(296,47,253,45,'1 ô sai',red)+small(280,120,'Tổng cộng '+nf(n)+' ô')+times(3,i=>{let match=n<200000?0:n===200000?1:2;return chit(15+i*179,137,172,43,['Dưới điểm giữa','Đúng nửa','Trên điểm giữa'][i],i===match?gold:sub,i===match?.2:.042,15);}),nf(n)+' ô, một sai. Phần trăm đúng '+(n===200000?'bằng':n<200000?'dưới':'trên')+' 99,9995%, hiển thị '+show+'%'),st(['Tổng ô',nf(n)],['Lỗi thật',1],['Tỷ lệ hiện',show+'%',sky]),'Một ô làm giảm '+nf(gap,11)+' điểm phần trăm so với 100%. '+(n===200000?'Vừa chạm điểm giữa 99,9995%. Đúng nửa tăng nên hiện 100,000%.':n>200000?'Phần giảm nhỏ hơn 0,0005 điểm phần trăm.':'Phần giảm lớn hơn 0,0005 điểm phần trăm.'),'Ở hai trường hợp sát 200.000, cần xét phân số gốc. Với đúng một lỗi và đúng nửa tăng, 100.000 × 2 là mẫu số đầu tiên có thể in thành 100,000% theo cách này.'];
});
M(41,10,'bon-nguoi-o-giua','Bốn bức tranh giữa hai nhóm đã rõ','Bốn điểm giữa có thể là 7,96 hay 8,04, đều hiện 8,0. Chọn một trong 16 lịch sử điểm rồi đổi quy chế. G và T đều cần ít nhất tám.',({s,pick,a})=>{
 const k=(s.k??4)-1,p=arr(10,j=>j<3?790:j>6?810:(k>>(j-3))%2?804:796),hit=p.map(q=>a?round1(q)>=80:q>=800),n=hit.filter(Boolean).length;
 return [pick(['G · điểm gốc','T · điểm treo'])+range('k','Lịch sử giả định',k+1,1,16),svg(226,small(280,21,a?'T · xét hàng điểm treo':'G · xét hàng điểm gốc')+times(10,j=>{
  let x=87+48*j,c=hit[j]?mint:sub;
  return small(x,54,j+1)+chit(x-22,66,44,37,f2(p[j]),a?sub:gold,a?.05:.14,14)+chit(x-22,112,44,37,shown(p[j]),a?gold:sub,a?.14:.05,14)+tx(x,179,hit[j]?'Đạt':'−',c,14,'middle',600);
 })+small(54,54,'Tranh',sub,'end')+small(54,90,'Gốc',sub,'end')+small(54,137,'Treo',sub,'end')+L(207,195,399,195,gold,2)+small(303,218,'Bốn tranh cùng hiện 8,0',gold),'Điểm gốc '+p.map(f2).join(', ')+'. Đạt theo '+(a?'T':'G')+' là tranh '+seq(10).filter((_,j)=>hit[j]).join(', ')),st(['Theo G',p.filter(q=>q>=800).length],['Theo T',7],['Đang trao',n+' giải',sky]),a?'Đổi lịch sử chưa làm thay đổi bảy giải theo T. Bảng treo giữ đủ thông tin cho chính quy chế T.':'G có '+(n-3)+' trong bốn bức ở giữa đạt theo điểm gốc. Cùng tổng giải vẫn có thể khác tên.', 'Nếu G có hai bức đạt trong bốn bức ở giữa thì có sáu cách chọn cặp. Nhìn được con số năm giải chưa đủ công bố danh sách.'];
});

})();

;(()=>{
// Hội thao. Một góc bảng bị che. Tín hiệu, lời đọc và phiếu gốc không cùng vai trò.
const number=(x,y,h,left,c)=>{
 const w=h*.6;return times(3,i=>L(x+6,y+h*i/2,x+w-6,y+h*i/2,c,5.4))+times(2,i=>L(x+w,y+h*i/2+6,x+w,y+h*(i+1)/2-6,c,5.4))+(left?times(2,i=>L(x,y+h*i/2+6,x,y+h*(i+1)/2-6,c,5.4)):'');
};
const scoreboard=a=>svg(204,box(17,13,216,178,sub,12,.09)+tx(124,42,'Bảng ngoài sân',sub,16,'middle',620)+number(91,62,104,true,mint)+(a?'':
 box(72,50,34,128,sec,4)+times(12,j=>L(74,62+9*j,103,53+9*j,line,2)))+edge([234,101],[293,101],sub,2,6,6)+box(299,16,241,79,gold,8,.11)+tx(419,40,'Máy đọc',sub,16,'middle',580)+tx(419,81,'3',gold,34,'middle',700)+box(299,108,241,79,sky,8,.09)+tx(419,133,'Phiếu trọng tài',sub,16,'middle',580)+tx(419,176,a?'8':'?',sky,34,'middle',700),a?'Bảng đủ nét và phiếu ghi 8. Máy từng đọc 3.':'Bảng khuất nét trái. Máy báo 3. Chưa thấy phiếu trọng tài.');
covers[63]=()=>scoreboard(0);
M(63,1,'ky-yeu','Hội thao năm nào trong kỷ yếu?','Cùng một bức ảnh thành tích năm 2011 được in lại trong sách năm 2024. Chọn câu hỏi rồi xem mốc nào thực sự có căn cứ.',({pick,a})=>{
 const year=[2011,2024,2024][a],events=['Hội thao cũ','Ấn bản đang đọc','Hội thao mới'];
 return [pick(['Hội thao cũ','Năm in sách','Hội thao mới']),svg(192,box(18,9,524,165,sub,10,.065)+box(27,18,248,147,sec,7)+box(285,18,248,147,sec,7)+L(280,19,280,166,line,3)+small(151,45,'Hình được in lại')+chit(46,61,210,54,'Hội thao · 2011',a?sub:mint)+small(151,145,'Có bảng thành tích')+small(409,45,'Thông tin ấn bản')+chit(304,61,210,54,'Kỷ yếu · 2024',a===1?gold:sub)+small(409,145,a===2?'Thành tích 2024 · ?':'Năm in',a===2?red:sub),'Cần biết về '+events[a]+'. Ảnh 2011 và ấn bản 2024.'),st(['Mốc hỏi',year],['Căn cứ',['Ảnh cũ','Năm in','Còn thiếu'][a]]),['Bảng cũ cho phép hỏi về thành tích của đúng hội thao ấy.','Năm in là một thông tin về cuốn kỷ yếu. Nó không thay cho năm lập thành tích.','Biết bản in 2024 chưa có nghĩa đã có bảng thành tích hội thao 2024.'][a]];
});
M(63,2,'hai-loi-doc','Hai màn hình cùng báo 3','Đổi nơi xuất phát của lời ghi. Tìm điều được ghi nhận ngay ở đầu và điều còn phải đối chiếu.',({pick,a})=>{
 const signs=['Ánh sáng trên ảnh','Nút trọng tài bấm'],what=['Độ rõ nét bảng','Đúng lần bấm'];
 return [pick(['Máy chụp','Bàn bấm']),svg(173,times(2,i=>{let c=i===a?mint:sub,y=14+i*79;return chit(12,y,205,54,signs[i],c,i===a?.16:.045)+(i===a?edge([217,y+27],[363,81],mint,2.5,5,8):'');})+box(363,13,182,136,gold,9,.11)+small(454,40,'Số hiện ra')+number(431,57,73,false,gold),signs[a]+' cho số hiện 3. Cần xét '+what[a]),st(['Màn hình',3],['Điều cần xét',what[a]]),a?'Bản ghi cho biết có lần bấm gắn với số 3. Chưa chứng minh trọng tài đã bấm đúng sự kiện.':'Với ảnh bị che, người đọc có thể cùng bỏ lỡ một nét. Màu mực của con số trên màn hình không chỉ ra cách máy đã quan sát.'];
});
M(63,3,'tu-lieu-cu','Sáu trăm giây được chia ra sao?','Hai quầy đều giữ 600 giây. Mỗi ô là 6 giây, nét dày đánh dấu hết một đoạn. Đổi quầy rồi đếm các đoạn.',({pick,a})=>{
 const n=a?20:100,len=600/n;
 return [pick(['A · 6 giây mỗi đoạn','B · 30 giây mỗi đoạn']),svg(192,note('Mỗi hàng mười ô · một phút mỗi hàng')+times(100,i=>{
  let j=i%10,x=35+49*j,y=43+14*Math.floor(i/10),sep=(i+1)%(a?5:1)===0;
  return box(x,y,45,10,a?mint:gold,2,.34)+(sep?L(x+45,y-1,x+45,y+11,ink,2.3):'');
 }),n+' đoạn, mỗi đoạn '+len+' giây, tổng 600 giây'),st(['Số đoạn',n],['Giây mỗi đoạn',len],['Tổng giây',n*len,sky]),'Đếm hết '+n+' đoạn dài '+len+' giây. Đổi cách chia làm số đoạn khác đi mà không làm thay đổi tổng. Chưa có thông tin đúng sai của từng đoạn.'];
});
M(63,4,'bang-so','Mười lời đọc có nhất trí với phiếu?','Thay số lần máy đọc là 8, những lần còn lại đọc 3. Mở phiếu gốc của tình huống này rồi so tỷ lệ nhất trí với tỷ lệ đúng.',({pick,a,s})=>{
 const k=s.k??0,common=Math.max(k,10-k);
 return [pick(['Chưa thấy phiếu','Biết phiếu ghi 8'])+range('k','Lượt đọc thành 8',k,0,10),svg(183,box(14,9,102,157,sub,8,.1)+small(65,35,'Phiếu')+(a?number(45,58,68,true,mint):tx(65,111,'?',sub,36,'middle',700))+times(10,j=>{
  let n=j<k?8:3,x=139+j%5*80,y=17+75*Math.floor(j/5),c=a?n===8?mint:red:sub;
  return chit(x,y,67,64,String(n),c,.13,24);
 }), 'Mười lời đọc, có '+k+' lời 8 và '+(10-k)+' lời 3. '+(a?'Phiếu ghi 8.':'Chưa biết phiếu.')),st(['Đa số hoặc hòa',common+'/10'],['Nhất trí',pct(common/10)],['Đúng',a?pct(k/10):'Chưa rõ',sky]),(k===5?'Hai câu trả lời đang hòa, mỗi bên chiếm 50%. ':'Câu được lặp nhiều nhất là '+(k>5?'8. ':'3. '))+(a?'Có '+k+' lời khớp phiếu.':'Có thể đo sự lặp lại nhưng chưa chấm được đúng sai.'),'Nhất trí ở đây được định nghĩa là tỷ trọng của câu xuất hiện nhiều nhất. Không dùng tỷ lệ ấy thay cho tỷ lệ đúng.'];
});
M(63,5,'doc-hai-lop','Một đường điểm có giấu độ trải?','Bốn lượt chấm, mỗi lượt có bốn người nhận xét. Đổi độ trải ở lượt ba. Dấu tròn là trung bình, hộp là từ thấp nhất đến cao nhất trong ví dụ tự dựng.',({s})=>{
 let k=s.k??2,mid=[5,6,7,6],half=[1,1,k,2],x=i=>125+i*112,y=v=>185-15*v;
 const g=times(6,i=>small(60,y(2*i)+5,2*i,sub,'end')+L(71,y(2*i),533,y(2*i),line,1,'4 4'))+times(4,i=>{
  let q=mid[i],r=half[i];return box(x(i)-28,y(q+r),56,r*30,gold,3,.25)+L(x(i)-28,y(q-r),x(i)+28,y(q-r),gold,2)+L(x(i)-28,y(q+r),x(i)+28,y(q+r),gold,2)+small(x(i),210,'Lượt '+(i+1))+small(x(i),234,(q-r)+' tới '+(q+r),gold);
 })+times(3,i=>L(x(i),y(mid[i]),x(i+1),y(mid[i+1]),sky,2))+times(4,i=>dot(x(i),y(mid[i]),6,sky));
 return [range('k','Lệch mỗi phía ở lượt ba',k,0,3),svg(251,small(280,20,'Điểm trung bình lần lượt là 5, 6, 7, 6')+g,'Lượt ba có điểm '+(7-k)+', 7, 7, '+(7+k)+'. Bình quân 7.'),st(['Bình quân lượt 3',7],['Thấp nhất',7-k],['Cao nhất',7+k,sky]),'Bốn số '+(7-k)+', 7, 7, '+(7+k)+' luôn có tổng 28. '+(k?'Hộp cao '+(2*k)+' điểm trong khi đường mảnh không đổi.':'Cả bốn bằng 7. Có căn cứ biết độ trải bằng không vì ta biết đủ điểm của bốn người.'),'Hộp ở đây do BioAtlas quy ước riêng để minh họa sự khác nhau giữa tâm và độ trải. Không dùng quy ước này để tự gán nghĩa cho hộp ở trang 563.'];
});
M(63,6,'troi-hop','Nét còn đi qua, hộp đã khuất','Bốn lượt có đường điểm 5, 6, 7 và 6. Che hai hộp sau hoặc đổi hẳn thang đứng. Lúc nào biết được độ trải ở lượt cuối?',({pick,other,a,b})=>{
 const max=b?20:10,x=i=>110+i*125,y=v=>181-v*140/max,m=[5,6,7,6],h=[1,1,2,2];
 return [pick(['Còn đủ hộp','Thiếu hai hộp'])+other(['Thang 0–10','Thang 0–20'],'Đổi thước'),svg(228,small(280,21,'Điểm · hộp từ thấp nhất tới cao nhất nếu có')+times(5,i=>small(56,y(i*max/4)+5,nf(i*max/4),sub,'end')+L(68,y(i*max/4),532,y(i*max/4),line,1.1,'4 4'))+times(4,i=>(!a||i<2?box(x(i)-27,y(m[i]+h[i]),54,280*h[i]/max,gold,3,.32):'')+small(x(i),208,'Lượt '+(i+1)))+times(3,i=>L(x(i),y(m[i]),x(i+1),y(m[i+1]),sky,2.4))+times(4,i=>dot(x(i),y(m[i]),6,sky)+tx(x(i),y(m[i])-11,m[i],ink,15,'middle',600)),'Thang 0 đến '+max+'. Điểm 5, 6, 7, 6. '+(a?'Hai hộp sau không hiện.':'Đủ bốn hộp.')),st(['Mức cuối',6],['Độ trải cuối',a?'Chưa thấy':'4 điểm'],['Vị trí theo thước',pct(6/max),sky]),(a?'Thiếu hộp chưa đủ chứng minh các giám khảo cho cùng điểm.':'Hộp cuối từ 4 đến 8, độ trải là bốn điểm.')+' Trên thang được chọn, điểm 6 ở '+pct(6/max)+' chiều cao dù vẫn là 6.'];
});

M(63,7,'nua-ban','Nửa bàn thắng có được ghi vào sổ?','Hai mươi trận đều có đúng một bàn. Di chuyển vạch dọc giữa các nút rồi tắt đường nối. Tại đâu có số trận quan sát thực?',({s,pick,a})=>{
 const k=s.k??1,p=k/2,h=20-10*Math.abs(k-2),x=95+92*k,y=177-6*h,integer=k%2===0;
 return [range('k','Nấc · mỗi nấc nửa bàn',k,0,4)+pick(['Có nét nối','Chỉ giữ điểm']),svg(226,small(280,23,'Trục đứng · số trận')+times(3,i=>L(75,177-i*60,513,177-i*60,line,1.2)+small(61,182-i*60,10*i,sub,'end'))+
 (a?'':path('M95 177 L279 57 L463 177',sky,2.8))+L(x,41,x,183,gold,2,'4 4')+times(3,i=>dot(95+184*i,i===1?57:177,6,sky))+times(5,i=>small(95+92*i,202,nf(i/2),i===k?gold:sub))+small(508,202,'bàn',sub,'start')+(!integer&&!a?dot(x,y,6,gold):''),'Mức bàn '+nf(p)+'. '+(integer?'Có '+h+' trận ghi nhận.':'Không phải mức bàn nguyên.')),st(['Bàn',nf(p)],['Cao trên nét',a?'Tắt nét':h],['Trận trong sổ',integer?h:'Ngoài thang',sky]),integer?'Vạch đi qua một giá trị nguyên. Đọc được '+h+' trận tại nút này.':a?'Không còn điểm nào tại vị trí nửa bàn. Sổ chỉ có các mức nguyên.':'Độ cao mười ở đây do đường vẽ nối hai nút. Mỗi trận có số bàn nguyên. Vị trí này không ứng với một mức trong sổ.'];
});
M(63,8,'hai-khoang','Khoảng dẫn đầu có giữ luôn phút đứng đầu?','Mười đội thuộc 1–5 phút, tám đội thuộc 6–10 phút. Thử phân bố thời gian bên trong hai khoảng mà giữ nguyên tổng.',({pick,a})=>{
 const p=[[2,2,2,2,2],[0,0,0,10,0],[1,1,0,7,1]][a],r=[...p,0,0,8,0,0],mx=Math.max(...r),peak=r.indexOf(mx)+1;
 return [pick(['Chia đều mười đội','Dồn mười vào phút 4','Bảy đội ở phút 4']),svg(216,chit(54,12,235,38,'1–5 phút · 10 đội',gold)+chit(302,12,235,38,'6–10 phút · 8 đội',mint)+L(47,172,537,172,line,2)+times(10,i=>{
  let x=74+i*49,c=i<5?gold:mint,h=r[i]*9;
  return box(x-14,172-h,28,h,c,3,.8)+tx(x,163-h,r[i],c,14,'middle',650)+small(x,195,i+1);
 })+small(13,82,'Đội',sub,'start')+small(13,195,'Phút',sub,'start'),'Số đội ở phút 1 đến 10 lần lượt '+r.join(', ')),st(['Khoảng đông','1–5 phút'],['Mức đứng đầu',peak+' phút'],['Số đội ở mức đó',mx,sky]),'Nhóm 1–5 vẫn đứng đầu theo khoảng. '+(peak===4?'Phút 4 có mười đội, còn phút 8 có tám đội.':'Mức đông nhất riêng lẻ lại là 8 phút với tám đội.')];
});
M(63,9,'ngoai-anh','Khung ảnh chỉ thấy ba ô','Ban tổ chức có bảng mười ô. Kéo khung ảnh rộng dần, mỗi ô trong khung đều nhìn rõ. Số ô thật có thay đổi theo ảnh không?',({s})=>{
 let k=s.k??3,l=Math.floor((10-k)/2);
 return [range('k','Ô được nhìn thấy',k,1,10),svg(164,note('Bảng thật có 10 ô theo biên bản')+times(10,i=>{
  let x=24+i*51,on=i>=l&&i<l+k;
  return box(x,52,45,48,on?mint:sub,4,on?.18:.045)+tx(x+22,84,on?[7,5,9,4,3,2,8,1,6,0][i]:'?',on?mint:sub,19,'middle',650);
 })+L(24+l*51,114,18+(l+k)*51,114,gold,3)+small(280,145,'Phần ảnh kể được · '+k+' ô',gold),'Khung thấy '+k+' ô trong mười. Còn '+(10-k)+' ô chưa thấy.'),st(['Ô của bảng',10],['Ô thấy',k],['Ô khuất',10-k,sky]),k===10?'Ở lần này khung vừa phủ đủ bảng. Đó là điều kiện thêm giúp hai độ dài trùng nhau.':'Đếm được '+k+' ô trong ảnh. Biết tổng bằng mười là nhờ căn cứ riêng từ biên bản.'];
});
M(63,10,'khan-dai','Làn một ở phía nào?','Bảng cố định giữa hai khán đài đối diện. Đổi chỗ ngồi, theo dõi dấu tròn của làn một và nhãn phía tay trái.',({pick,a})=>{
 const x=a?400:160;
 return [pick(['Khán đài Bắc','Khán đài Nam']),svg(192,note('Nhìn từ khán đài '+(a?'Nam':'Bắc'))+L(39,61,521,61,line,2)+L(39,134,521,134,line,2)+chit(x-90,71,180,54,'Làn 1',mint)+dot(x-64,98,6,mint)+chit(560-x-90,71,180,54,'Làn 2',sky)+box(560-x-70,92,12,12,sky,2)+small(160,164,'Tay trái')+small(400,164,'Tay phải'), 'Từ khán đài '+(a?'Nam':'Bắc')+', làn một ở tay '+(a?'phải':'trái')),st(['Nhìn từ',a?'Nam':'Bắc'],['Làn bên trái',a?2:1],['Vị trí cổng','Chưa rõ',sky]),'Làn một mang dấu tròn, giờ nằm bên '+(a?'phải.':'trái.')+' Đổi người nhìn chưa làm làn dịch chuyển. Chưa có quan hệ với cổng chính.'];
});
M(63,11,'anh-luot-thi','Điểm của làn nào?','Hai ảnh số và hai ảnh làn đã lẫn nhau. Mỗi ảnh thuộc đúng một trong hai lượt, mỗi lượt có một ảnh mỗi loại. Chọn bằng chứng về cách nối.',({pick,a})=>{
 const score=[7,9],id=['Làn 1','Làn 2'],valid=a===0?[[0,0],[0,1],[1,0],[1,1]]:a===1?[[0,0],[1,1]]:[[0,1],[1,0]],Y=i=>71+i*78;
 return [pick(['Chưa rõ cặp','Ảnh 7 thuộc làn 1','Ảnh 7 thuộc làn 2']),svg(200,small(100,22,'Ảnh số điểm')+small(457,22,'Ảnh làn')+valid.map(([p,q])=>L(176,Y(p),385,Y(q),a?mint:sub,a?3:1.7,a?'':'5 4')).join('')+times(2,i=>chit(22,Y(i)-27,155,54,score[i]+' điểm',gold)+chit(385,Y(i)-27,151,54,id[i],sky)),a?'Bảy điểm thuộc làn '+a:'Có bốn liên hệ có thể, chỉ có hai cách ghép đầy đủ'),st(['Liên hệ còn',valid.length],['Cách ghép',a?1:2],['Điểm làn 1',a===0?'Chưa rõ':score[a-1],sky]),a?'Căn cứ về cặp đầu đủ buộc cả cặp còn lại vì mỗi ảnh chỉ được dùng một lần.':'Bốn nét đứt là bốn khả năng riêng. Không thể đồng thời coi cả bốn đều đúng.'];
});
M(63,12,'ro-theo-cap','Ba mươi ảnh rõ trong hai mươi cặp','Giữ đủ hai ảnh mỗi lượt và tổng 30 ảnh rõ. Thay số lượt có cả hai rõ rồi đếm lượt có ít nhất một ảnh rõ.',({s})=>{
 let k=s.k??12,one=30-2*k,bothBad=20-k-one,count=k+one;
 const cells=arr(20,j=>j<k?2:j<k+one?1:0);
 return [range('k','Cặp có cả hai rõ',k,10,15),svg(198,small(280,23,'Mỗi thẻ là một lượt, mỗi chấm đậm là một ảnh rõ')+times(20,j=>{
  const x=15+j%10*53,y=36+76*Math.floor(j/10),n=cells[j];
  return box(x,y,47,67,n?mint:sub,6,.082)+small(x+24,y+22,j+1)+times(2,h=>dot(x+13+21*h,y+45,8,h<n?mint:line)+(h<n?'':L(x+9+21*h,y+45,x+17+21*h,y+45,sub,1.5)));
 }),'Cả hai rõ '+k+', một rõ '+one+', không rõ ảnh nào '+bothBad),st(['Ảnh rõ','30/40'],['Có ảnh rõ',count+'/20'],['Không ảnh rõ',bothBad,sky]),'Có '+one+' lượt chỉ đúng một ảnh rõ. Tăng một lượt đủ hai ảnh rõ khi tổng 30 giữ nguyên sẽ giảm một lượt có ít nhất một ảnh rõ, nếu còn chỗ điều chỉnh.'];
});
M(63,13,'hai-hiep','Biết cùng trận, chưa biết cách bao lâu','Trận có hai hiệp 20 phút theo đồng hồ thời gian thi đấu, bỏ giờ nghỉ. Di chuyển ảnh ở phút nguyên 1–20 của hiệp đầu và 21–40 của hiệp sau.',({s})=>{
 let u=s.u??16,v=s.v??27,x=t=>46+t*11.7;
 return [range('u','Phút ảnh đầu',u,1,20)+range('v','Phút ảnh sau',v,21,40),svg(183,chit(46,16,234,36,'Hiệp một',gold)+chit(280,16,234,36,'Hiệp hai',sky)+L(46,102,514,102,line,3)+times(5,i=>small(x(i*10),130,i*10))+L(x(u),102,x(v),102,mint,4)+dot(x(u),102,6,gold)+dot(x(v),102,6,sky)+small(x(u),83,u,gold)+small(x(v),157,v,sky), 'Ảnh ở phút '+u+' và '+v+', chênh '+(v-u)+' phút trên đồng hồ thi đấu'),st(['Ảnh đầu',u],['Ảnh sau',v],['Khoảng cách',v-u+' phút',sky]),'Cùng thuộc hai hiệp của một trận, hai mốc vẫn cách nhau từ 1 tới 39 phút theo quy ước phút nguyên này. Chưa biết điều gì xảy ra giữa hai ảnh.'];
});

})();

;(()=>{
// Hội thi viết đẹp. A và B đồng tổng lẫn mẫu số, khác diễn biến khi giữ người.
const A=[[10,9,8],[8,7,6],[6,5],[4,3],[3],[3],[2],[2],[1],[1]],B=A.map(v=>v.map((_,j)=>[4,6,7][j])),colOf=(data,j)=>data.map(q=>q[j]).filter(x=>x!==undefined);
const plot=(data,both=true)=>{
 const x=i=>102+180*i,y=v=>188-14*v,group=arr(3,j=>avg(colOf(data,j))),stable=arr(3,j=>avg(colOf(data.slice(0,2),j)));
 let axes=times(6,i=>L(60,y(2*i),522,y(2*i),line,1,'4 4')+small(48,y(2*i)+5,2*i,sub,'end'))+times(3,j=>small(x(j),211,'Chữ '+(j+1))+small(x(j),235,colOf(data,j).length+' bài',sub));
 const trace=(v,c,other)=>times(2,i=>L(x(i),y(v[i]),x(i+1),y(v[i+1]),c,other?2.4:3,other?'6 5':''))+times(3,i=>other?dot(x(i),y(v[i]),5,c):box(x(i)-6,y(v[i])-6,12,12,c,1));
 return svg(251,tx(14,24,'Điểm',sub,15,'start')+box(102,12,12,12,sky,1)+small(125,24,'Đang viết · '+group.join(', '),sky,'start')+(both?dot(328,19,5,gold)+small(342,24,'Đi hết · '+stable.join(', '),gold,'start'):'')+axes+trace(group,sky,false)+(both?trace(stable,gold,true):''),'Toàn bộ bài có mặt, điểm '+group.join(', ')+' với 10, 4, 2 bài.'+(both?' Hai bạn đi hết có điểm '+stable.join(', '):''));
};
covers[64]=()=>plot(A);
M(64,1,'tu-ten-truong','Tên trường, tên lớp và bài viết','Hội thi có hai lớp cùng trường. Mở dần thông tin. Chỉ căn cứ nào thật sự cho biết có bao nhiêu bài mang chữ thứ ba?',({pick,a})=>{
 let labels=['Chưa biết','Chưa biết','2 bài'],items=[['Biển',7,2],['Mây',3,0]];
 return [pick(['Chỉ có trường','Có cả lớp','Có sổ bài']),svg(209,chit(150,11,260,42,'Trường Sân Nắng',sky)+items.map(([n,z,t],i)=>{
  let x=23+272*i,c=a?mint:sub;
  return edge([280,53],[x+121,89],c,2,5,6)+chit(x,90,241,41,a?'Lớp '+n:'Tên lớp · ?',c)+small(x+121,157,a===2?z+' bài dự thi':'Số bài · ?',c)+small(x+121,184,a===2?t+' bài có chữ 3':'Số bài có chữ 3 · ?',a===2?gold:sub);
 }).join(''), 'Hai lớp cùng trường. Thông tin về chữ ba '+labels[a]),st(['Số lớp',2],['Có chữ 3',labels[a]]),['Tên trường chỉ nhận diện đơn vị tham gia. Đề cho biết hai lớp nhưng chưa có số bài.','Biết lớp nào góp mặt chưa cho số bạn đến được chữ cuối.','Biết phân bố theo từng lớp cho phép đếm hai bài tới chữ thứ ba. Số điểm của chúng chưa hiện trong sổ này.'][a]];
});
M(64,2,'toi-da','Tấm biển tối đa một trăm người','Giữ trần 100 người mỗi buổi, thử đổi số người ở ba buổi. Khi nào bình quân có thể chạm trần?',({s,pick,a})=>{
 const k=s.k??50,v=a?[100,100,k]:[30,40,k];
 return [pick(['Hai buổi 30 và 40','Hai buổi đủ chỗ'])+range('k','Người buổi cuối',k,0,100,2),svg(189,small(280,23,'Mỗi hàng từ 0 tới 100 người, vạch cuối là sức chứa')+L(470,40,470,168,gold,2.5)+times(3,i=>{
  let y=60+44*i;return tx(90,y+5,'Buổi '+(i+1),ink,15,'end')+box(114,y-12,356,24,sub,4,.09)+box(114,y-12,v[i]*3.56,24,mint,3,.84)+tx(525,y+5,v[i],mint,16,'end',650);
 }), 'Ba buổi có '+v.join(', ')+' người. Cùng trần 100.'),st(['Bình quân',nf(avg(v))],['Chạm trần',v.filter(x=>x===100).length+'/3'],['Tổng ghế trống',300-sum(v),sky]),sum(v)===300?'Ba buổi đều đủ 100. Trần chung cũng là bình quân khi cả ba cùng chạm trần.':'Còn '+(300-sum(v))+' chỗ trống cộng qua ba buổi. Không buổi nào được phép vượt trần để bù chỗ thiếu.'];
});
M(64,3,'mot-buoi','Cùng số bài, có cùng tốc độ?','Mỗi buổi nhận 60 bài. Mỗi vòng tròn đại diện một giờ, các số trong vòng là mức bình quân phân đều theo giờ.',({s})=>{
 let k=s.k??3,n=[2,k];
 return [range('k','Số giờ buổi B',k,1,6),svg(183,small(280,24,'Số bài bình quân mỗi giờ, không phải đếm tại từng giờ')+times(2,i=>{
  let y=65+i*70,c=i?mint:gold;return tx(90,y+5,i?'Buổi B':'Buổi A',ink,16,'end')+times(n[i],j=>dot(142+j*68,y,27,c)+dot(142+j*68,y,24,deep)+tx(142+j*68,y+5,nf(60/n[i]),c,16,'middle',660));
 }), 'Buổi A 2 giờ, B '+k+' giờ. Mỗi buổi đều nhận 60 bài.'),st(['Bài mỗi buổi',60],['A · bài mỗi giờ',30],['B · bài mỗi giờ',nf(60/k),sky]),'B dùng '+k+' giờ nên bình quân mỗi giờ là '+nf(60/k)+' bài. '+(k===2?'Cùng thời gian nên hai mức bằng nhau.':'Cùng 60 bài mỗi buổi chưa đảm bảo cùng số bài quy về một giờ.')];
});
M(64,4,'dai-bang-nhau','Hai tập cùng 1.000 chữ','Mỗi tập có 20 bài. Tập A gồm mười bài 20 chữ và mười bài 80 chữ. Tập B có 20 bài đều dài 50. Kéo vị trí cần xem.',({s})=>{
 const k=s.k??51,x=v=>120+v*4.4;
 return [range('k','Chữ thứ',k,1,80),svg(204,small(280,20,'Độ dài từng nhóm bài · vạch đứng là vị trí đang xét')+times(3,i=>{
  const v=[20,80,50][i],c=i===2?sky:mint,y=59+i*48;
  return tx(110,y+5,['A · 10 bài','A · 10 bài','B · 20 bài'][i],ink,15,'end')+box(120,y-13,4.4*v,26,c,3,k<=v?.33:.075)+tx(532,y+5,v,ink,15,'end',650);
 })+L(x(k),34,x(k),177,red,2)+times(5,i=>small(x(20*i),195,i*20)), 'Chữ thứ '+k+' có mặt ở '+(k<=20?20:10)+' bài tập A và '+(k<=50?20:0)+' bài tập B.'),st(['Bình quân chữ',50],['Có ở A',k<=20?20:10],['Có ở B',k<=50?20:0,sky]),'Sau chữ 20, tập A còn một nửa số bài. Sau chữ 50, tập B không còn bài nào. Tổng chữ và số bài không đổi khi dời vạch hỏi.'];
});
M(64,5,'hai-duong-diem','Một đường tăng, một đường giảm','Mở thêm đường của hai bạn đi hết. Mỗi điểm của đường này có cùng hai người, còn các nhãn số bài dưới trục ứng với đường của cả nhóm có mặt.',({pick,a})=>[
 pick(['Chỉ nhóm có mặt','Thêm hai bạn đi hết']),plot(A,!!a),st(['Chữ đầu',a?'4 và 9':'4'],['Chữ cuối',7],['Nhóm so',a?'Hai cách':'Có mặt',sky]),a?'Hai bạn đi hết đã ở mức chín từ chữ đầu rồi giảm còn bảy. Mức bốn ở đầu của đường kia có thêm tám bạn.':'Bình quân đi từ bốn lên bảy. Chữ cuối chỉ còn hai bài nên chưa thể nói chính hai bạn ấy đã tiến bộ.'
]);
M(64,6,'moc-noi','Đổi người trước hay đổi vị trí?','Chọn hai chữ để so. Ở giữa, chỉ giữ các bạn có mặt ở chữ sau nhưng đọc lại điểm của họ tại chữ trước.',({pick,a})=>{
 const [u,v]=[[0,2],[0,1],[1,2]][a],stayers=A.filter(row=>row.length>v),p=avg(colOf(A,u)),q=avg(colOf(stayers,u)),t=avg(colOf(stayers,v)),z=[p,q,t];
 return [pick(['Chữ 1 tới 3','Chữ 1 tới 2','Chữ 2 tới 3']),svg(195,small(280,22,'Mốc nối ở giữa giữ vị trí cũ, dùng nhóm sau')+times(3,j=>{
  const x=94+186*j,c=[sky,mint,gold][j];return small(x,58,'Chữ '+([u,u,v][j]+1)+' · '+(j?stayers.length:colOf(A,u).length)+' bạn',c)+chit(x-55,78,110,55,z[j],c,.14,22)+small(x,168,['Ban đầu','Đổi người','Đổi chữ'][j],c)+(j<2?edge([x+55,105],[x+131,105],sub,2,4,5)+tx(x+93,90,sign(z[j+1]-z[j]),ink,15,'middle',620):'');
 }), 'Ba mức '+z.join(', ')+'. Chênh do người '+sign(q-p)+', chênh trong cùng nhóm '+sign(t-q)),st(['Đổi người',sign(q-p)],['Cùng người',sign(t-q)],['Cộng lại',sign(t-p),sky]),'Trên cùng chữ thứ '+(u+1)+', đổi tập người cho '+sign(q-p)+'. Với cùng '+stayers.length+' bạn, điểm lại thay đổi '+sign(t-q)+'. Mốc giữa triệt tiêu khi cộng hai hiệu.','Đây là phép phân rã chênh lệch mô tả. Nó chưa chứng minh nguyên nhân khiến học sinh dừng viết.'];
});

M(64,7,'hai-buoi','Mười, bốn, hai bài có cố định chiều thay đổi?','Chọn buổi rồi bỏ tấm che. Dùng hai hàng đầu cho hai bạn đi hết. Kiểm xem tổng ở mỗi cột có hề đổi.',({pick,a,other,b})=>{
 const data=a?B:A,v=arr(3,j=>colOf(data,j)),scores=arr(3,j=>avg(v[j].slice(0,2))),names=['An','Bình','Chi','Dũng','Sáu bạn khác'];
 return [pick(['Buổi A','Buổi B'])+other(['Chỉ giữ tổng','Mở hàng riêng'],'Căn cứ'),svg(297,small(280,19,'Buổi '+(a?'B':'A')+' · sáu bài cuối chỉ có chữ đầu')+times(3,j=>small(214+j*132,46,'Chữ '+(j+1)))+times(5,i=>{
  const y=56+i*33,c=i<2?mint:sub;return tx(130,y+20,names[i],c,14,'end')+times(3,j=>{
   const val=i<4?data[i][j]:j===0?v[j].slice(4).join(' '):null;
   return chit(153+132*j,y,122,29,!b?'?':val??'−',b?c:sub,b?.125:.045,14);
  });
 })+times(2,i=>{let y=243+i*31;return tx(130,y,i?'Có mặt':'Tổng điểm',ink,14,'end',600)+times(3,j=>tx(214+j*132,y,i?v[j].length:sum(v[j]),ink,15,'middle',650));}), 'Buổi '+(a?'B':'A')+'. Tổng 40, 24, 14 trên 10, 4, 2 bạn. '+(b?'Hai bạn đi hết có mức '+scores.join(', '):'Chưa mở từng hàng.')),st(['Bình quân chung','4, 6, 7'],['Hai bạn đầu',b?scores.join(', '):'Chưa rõ'],['Đổi trong hai bạn',b?sign(scores[2]-scores[0]):'Chưa rõ',sky]),b?(a?'Hai bạn đi hết tăng từ bốn tới bảy. Cùng đường chung với buổi A nhưng chiều thay đổi đã đảo.':'Hai bạn đi hết giảm từ chín xuống bảy. Tổng từng chữ giống hệt buổi B.'):'Số bài và tổng điểm nhận diện được bình quân từng vị trí, chưa cho biết hai bạn đầu khởi đầu thế nào.'];
});
M(64,8,'tam-bai-vang','Một ô vắng có phải một điểm không?','Giữ hai chữ cuối 8 và 6. Giả sử tám bạn chưa viết có thể thi bù, mỗi người từ 0 tới một giới hạn chung. Thay giới hạn rồi đọc cận.',({s})=>{
 const k=s.k??10,m=(14+8*k)/10,x=t=>112+36*t;
 return [range('k','Điểm tối đa mỗi bài bù',k,0,10),svg(206,small(280,21,'Trục điểm · nhận diện đúng mẫu số')+times(3,i=>{
  let y=62+42*i,l=i?1.4:7,h=i===2?m:l,c=[sky,gold,mint][i];
  return tx(100,y+5,['2 bài chấm','Tính 0','Nếu bù'][i],ink,14,'end')+L(x(0),y,x(10),y,line,1)+L(x(l),y,x(h),y,c,5)+dot(x(l),y,6,c)+dot(x(h),y,6,c)+tx(542,y+5,i===2?'≤ '+nf(m):nf(l),c,15,'end',630);
 })+times(6,i=>small(x(2*i),185,i*2)), 'Hai bài có trung bình 7. Gán không được 1,4. Thi bù cho cận từ 1,4 tới '+nf(m)),st(['Đã chấm',7],['Mười bài ít nhất','1,4'],['Nhiều nhất',nf(m),sky]),'Tám bài bù cho thêm từ 0 đến '+(8*k)+' điểm trên tổng 14. Khoảng này mô tả các khả năng, không đo điểm đã quan sát ở tám người.'];
});
M(64,9,'trong-so-tung-chu','Một chữ của An có bao nhiêu cơ hội?','Mỗi chấm là một chữ đã chấm điểm. Diện tích chấm tỷ lệ với cơ hội được chọn. Chọn đều ở cấp nào trước?',({pick,a})=>{
 const cols=arr(3,i=>colOf(A,i).length),wt=A.map(p=>p.map((v,j)=>a===0?1/16:a===1?1/(3*cols[j]):1/(10*p.length))),mean=sum(A.map((p,i)=>sum(p.map((v,j)=>v*wt[i][j]))));
 return [pick(['Chọn chữ','Chọn vị trí trước','Chọn người trước']),svg(211,small(280,19,'Mỗi cột là một bạn, mỗi hàng là vị trí chữ')+times(10,i=>small(119+i*46,49,['An','Bình','Chi','Dũng',5,6,7,8,9,10][i]))+times(3,j=>tx(80,83+48*j,'Chữ '+(j+1),ink,15,'end'))+wt.map((row,i)=>row.map((w,j)=>{let x=119+i*46,y=78+j*48,r=47*Math.sqrt(w);return dot(x,y,r,[sky,mint,gold][j]);}).join('')).join(''), 'Bình quân '+nf(mean,3)+' điểm. Một chữ cuối của An có cơ hội '+['một trên 16','một trên 6','một trên 30'][a]),st(['Chữ cuối An',['1/16','1/6','1/30'][a]],['Chữ đầu An',['1/16','1/30','1/30'][a]],['Điểm bình quân',nf(mean,3),sky]),['Có 16 chữ đã chấm, tổng điểm là 78. Mỗi chữ một phần mười sáu.','Mỗi vị trí được một phần ba. Đến hàng cuối chỉ còn hai chữ nên mỗi chữ được một phần sáu.','Mỗi người được một phần mười. An có ba chữ chia phần ấy, người dừng sớm chỉ có một chữ nhận trọn.'][a],'Ở cách chọn người, tổng diện tích các chấm trong mỗi cột bằng nhau. Ở cách chọn vị trí, tổng diện tích trong từng hàng bằng nhau.'];
});
M(64,10,'mot-diem-sua','Một chữ qua mốc, tỷ lệ đổi bao nhiêu?','Yêu cầu từ 7 điểm. Thử sửa đúng một điểm 6 thành 7 ở chữ đầu hoặc chữ cuối. Các điểm khác của buổi A giữ nguyên.',({pick,a})=>{
 const counts=[2+Number(a===1),2,1+Number(a===2)],n=[10,4,2],diff=[0,10,50][a];
 return [pick(['Chưa sửa','Sửa chữ đầu','Sửa chữ cuối']),svg(186,small(280,20,'Mỗi ô một chữ có mặt, mỗi chấm là một chữ đạt')+times(3,i=>{
  let y=56+47*i;return tx(87,y+5,'Chữ '+(i+1),ink,15,'end')+times(n[i],j=>box(107+37*j,y-16,33,34,mint,5,.10)+(j<counts[i]?dot(124+37*j,y,7,((a===1&&i===0)||(a===2&&i===2))&&j===counts[i]-1?gold:mint):''))+tx(534,y+5,pct(counts[i]/n[i]),ink,15,'end',650);
 }), 'Đạt '+counts.map((v,i)=>v+' trên '+n[i]).join(', ')),st(['Đầu',counts[0]+'/10'],['Cuối',counts[2]+'/2'],['Tăng ở mốc sửa',diff+' điểm %',sky]),a?'Một chữ mới đạt có trọng số 1/'+(a===1?'10':'2')+' ở mốc đã sửa. Không thay đổi việc có mặt của bất cứ người nào.':'Chữ hai và ba cùng có 50% đạt trong nhóm có mặt. Đằng sau một nửa là hai mẫu số khác nhau.'];
});
M(64,11,'tung-nguoi','Hai bạn cùng giảm hay chỉ bình quân giảm?','Giữ tổng của An và Bình là 18, 16, 14. Thay cách chia trong từng cột. So độ thay đổi riêng của An với độ thay đổi của trung bình.',({pick,a})=>{
 let r=[[[10,9,8],[8,7,6]],[[9,9,8],[9,7,6]],[[8,9,10],[10,7,4]]][a],diff=r.map(x=>x[2]-x[0]),changed=diff.filter(t=>t<0).length;
 return [pick(['Cùng giảm một','An giữ bước đầu','An tăng hai bước']),rr([['Vị trí',['Chữ 1','Chữ 2','Chữ 3'],sub],['An',r[0],gold],['Bình',r[1],mint],[ 'Nhóm',[9,8,7],sky]]),st(['An',sign(diff[0])],['Bình',sign(diff[1])],['Giảm đầu tới cuối',changed+'/2',sky]),['Từng hàng đều giảm một điểm mỗi bước, kéo theo trung bình giảm đều.','Bước đầu An giữ nguyên. Cả hai bạn vẫn có điểm cuối thấp hơn điểm đầu.','An tăng hai điểm, Bình giảm sáu điểm. Cộng hai chênh rồi chia hai vẫn được mức giảm hai của nhóm.'][a]];
});

})();

;(()=>{
// Bốn bạn ở bốn ngõ. Lời kể, số biển và số cặp gặp cùng một biển.
const paths=['Cổng','Bờ hồ','Hẻm nhỏ','Sân sau'],color=[mint,sky,gold,red];
const signboard=(x,y,t,c)=>L(x,y+46,x,y+71,c,5)+path('M'+(x-54)+' '+y+' L'+(x+39)+' '+y+' L'+(x+54)+' '+(y+23)+' L'+(x+39)+' '+(y+46)+' L'+(x-54)+' '+(y+46)+' Z',c,2,sec)+tx(x-5,y+29,t,c,15,'middle',660)+L(x-15,y+71,x+15,y+71,c,2);
const four=a=>{
 const reads=[[0,0,0,0],[0,0,0,1],[0,1,2,3]][a],n=uniq(reads).length,x=i=>77+135*i,y=j=>280+(j-(n-1)/2)*135;
 return svg(208,times(n,i=>signboard(y(i),11,paths[i],color[i]))+times(4,i=>L(y(reads[i]),85,x(i),128,color[reads[i]],1.8)+box(x(i)-46,129,92,66,color[reads[i]],6,.095)+box(x(i)-15,124,30,9,color[reads[i]],3,.45)+small(x(i),154,'Phiếu '+(i+1))+tx(x(i),181,paths[reads[i]],color[reads[i]],15,'middle',620)), 'Bốn phiếu lần lượt kể về '+reads.map(i=>paths[i]).join(', ')+'. Có '+n+' biển.');
};
covers[65]=()=>four(1);
M(65,1,'bon-ngo','Bốn phiếu trong túi cô giáo','Mỗi bạn chỉ nộp một phiếu. Đổi chỗ các bạn tới đọc rồi đếm số biển thật sự có lời kể.',({pick,a})=>[
 pick(['Cùng ở cổng','Một bạn đi xa','Chia bốn ngõ']),four(a),st(['Phiếu',4],['Biển có phiếu',[1,2,4][a]],['Có thể so lời ở',[1,1,0][a]+' biển',sky]),['Bốn lời kể về một biển. Có thể so các lời kể ấy với nhau, chưa biết những biển ở ngõ khác.','Ba lời kể cùng về Cổng. Bờ hồ mới chỉ có một, chưa so được hai lời ở đó.','Đã biết thêm địa điểm trong bốn ngõ. Mỗi biển chỉ có một người kể.'][a]
]);
M(65,2,'cua-so','Mười hai chỗ nhìn có bao nhiêu chỗ được nhắc?','Tám phiếu, mỗi phiếu nhắc một cửa. Tăng dần số cửa được nhắc, phần phiếu còn lại cùng nói về cửa thứ nhất.',({s})=>{
 let k=s.k??4,v=arr(12,i=>i?+(i<k):9-k);
 return [range('k','Cửa được nhắc',k,1,8),svg(215,small(280,20,'Con số bên trong đếm phiếu cho mỗi cửa')+times(12,i=>{
  let x=19+i%6*87,y=36+86*Math.floor(i/6),c=v[i]?mint:sub;
  return box(x,y,78,65,c,5,.09)+box(x+8,y+8,62,45,c,3,.17)+L(x+4,y+56,x+74,y+56,c,2.6)+tx(x+39,y+37,v[i],c,19,'middle',670);
 }),'Mười hai cửa nhận '+v.join(', ')+' phiếu'),st(['Cửa trên sơ đồ',12],['Cửa có phiếu',k],['Chưa có phiếu',12-k,sky]),'Cửa thứ nhất có '+v[0]+' phiếu. Những cửa ghi 0 không có ai nhắc trong tám phiếu này, chưa biết thực tế có gì ở đó.'];
});
M(65,3,'chia-bon-phieu','Trung bình hai phiếu có che một biển chỉ được nhìn một lần?','Bốn phiếu chia cho hai biển. Chuyển phiếu qua lại mà giữ cả hai biển có mặt.',({s})=>{
 let k=s.k??3;
 return [range('k','Phiếu ở Cổng',k,1,3),svg(183,times(2,i=>{
  let n=i?4-k:k,c=color[i],y=18+i*79;return tx(96,y+34,paths[i],c,16,'end',600)+times(n,j=>box(113+103*j,y,91,59,c,5,.14)+L(124+103*j,y+17,186+103*j,y+17,c,1.6)+L(124+103*j,y+30,176+103*j,y+30,c,1.6)+L(124+103*j,y+43,190+103*j,y+43,c,1.6))+chit(442,y+9,100,40,n+' phiếu',c);
 }),k+' phiếu ở Cổng, '+(4-k)+' phiếu ở Bờ hồ'),st(['Bình quân',2],['Có lặp',k===2?'2 biển':'1 biển'],['Ít nhất ở một biển',Math.min(k,4-k),sky]),k===2?'Cả hai biển thật sự có hai phiếu. Biết trung bình hai chưa tự buộc cách chia đều này.':'Một biển có ba phiếu, biển kia chỉ một. Trọng số khi đếm theo lượt đã thay đổi dù số biển giữ nguyên.'];
});
M(65,4,'them-to-giay','Dòng kết luận có thêm nhân chứng?','Bốn người nộp bốn tờ. Thử các cách tăng số tờ mà chưa chắc có thêm một lời kể ban đầu.',({pick,a})=>{
 let n=a===2?5:4;
 return [pick(['Ban đầu','Thêm bản tóm tắt','Thêm nhân chứng']),svg(182,small(280,20,'Mỗi tờ ở hàng trên do một người trực tiếp kể')+times(n,i=>{
  let x=280+(i-(n-1)/2)*103;return chit(x-45,36,90,44,'Bạn '+(i+1),mint)+(a===1?edge([x,81],[280,124],sub,1.6,3,6):'');
 })+(a===1?chit(153,124,254,42,'Tóm tắt từ bốn lời',gold):small(280,138,n+' tờ từ '+n+' người')),n+' người ban đầu. '+(a===1?'Có thêm một lời tóm tắt.':'Không thêm tờ tổng hợp.')),st(['Văn bản',a?5:4],['Người trực tiếp kể',n],['Tóm tắt',a===1?1:0,sky]),['Bốn tờ là bốn lời kể ban đầu. Chưa có kết luận chung.','Tờ thứ năm chỉ dựa vào bốn lời cũ. Có thêm kết luận, vẫn chỉ bốn người.','Cũng năm tờ, lần này người thứ năm đã có mặt. Nguồn sai chung vẫn cần xét.'][a]];
});
M(65,5,'thieu-keo','Trong cuốn sổ mất một mảnh','Giữ điểm 7 ở giữa. Lần lượt che phần mô tả về buổi, về biển và về nghĩa thang. Ta còn trả lời được điều gì?',({pick,a})=>{
 let fields=['Buổi nào?','Biển nào?','Điểm cao?'],values=['Lớp chiều','Cổng trường','Dễ đọc hơn'];
 return [pick(['Thiếu bìa','Thiếu tên biển','Thiếu thang']),svg(179,chit(22,60,144,58,'Điểm 7',ink,.09,20)+times(3,i=>{
  let y=14+i*54,c=i===a?gold:mint;return L(166,89,237,y+20,c,1.6,i===a?'4 5':'')+tx(252,y+25,fields[i],sub,15,'start')+chit(364,y,177,39,i===a?'Chưa biết':values[i],c,.11,15);
 }),'Giữ điểm 7, còn thiếu lời đáp cho câu '+fields[a]),st(['Điểm vẫn là',7],['Đáp được','2/3 câu'],['Chưa rõ',['Buổi','Địa điểm','Nghĩa điểm'][a],sky]),['Đã nhận ra biển và chiều thang điểm, chưa biết lớp nào đã nộp.','Cột điểm và bìa còn đủ nhưng vị trí của nhận xét trong sân đã bị mất.','Lấy số 7 gán cho dễ đọc hay khó đọc còn tùy thang được dùng.'][a]];
});
M(65,6,'du-kien-va-thuc','Dự kiến chín, thực tế mấy?','Cô giáo dự kiến đúng 90% trong mười câu. Thay số câu đúng sau khi chấm, giữ nguyên dự báo ban đầu.',({s})=>{
 let k=s.k??8;
 return [range('k','Câu đúng thực tế',k,0,10),svg(173,small(280,23,'Tổng số câu đúng · không ấn định câu nào')+times(2,j=>{
  let y=60+j*65,c=j?mint:gold,n=j?k:9;
  return tx(114,y+5,j?'Thực tế':'Kỳ vọng',c,15,'end')+times(10,i=>box(129+i*37,y-16,31,32,i<n?c:sub,5,i<n?.78:.075))+tx(531,y+5,n,c,16,'end',650);
 }),'Kỳ vọng 9 câu đúng, thực tế '+k),st(['Dự kiến',9],['Đã chấm',k],['Chênh số câu',sign(k-9),sky]),'Kết quả đợt này '+(k===9?'vừa trùng dự kiến.':'lệch '+sign(k-9)+' câu so với dự kiến.')+' Một đợt riêng chưa xác nhận khả năng dự báo lâu dài.'];
});
M(65,7,'tam-muoi-bon','Chuyển phiếu đúng khỏi biển đông','Giữ tám phiếu đúng trong mười bốn phiếu. Mỗi nấc đổi một phiếu đúng ở Cổng với một phiếu sai ở biển khác. Theo dõi mức trung bình khi bốn biển có trọng số bằng nhau.',({s})=>{
 let k=s.k??0,d=[8,2,2,2],v=[8-k,...arr(3,i=>Math.min(2,Math.max(0,k-2*i)))],r=avg(d.map((n,j)=>v[j]/n));
 return [range('k','Lần đổi chéo',k,0,6),svg(211,small(280,20,'Chấm đậm là phiếu đúng. Vạch là phiếu sai.')+times(4,j=>{
  let y=52+j*44,c=color[j];return tx(93,y+5,paths[j],c,15,'end')+times(d[j],i=>box(108+i*39,y-16,33,33,c,5,.105)+(i<v[j]?dot(124+i*39,y,7,c):L(117+i*39,y,131+i*39,y,c,2.4)))+tx(523,y+6,v[j]+'/'+d[j],c,16,'end',620);
 }),paths.map((p,j)=>p+' đúng '+v[j]+' trên '+d[j]).join('. ')),st(['Theo phiếu','8/14'],['Theo biển',pct(r,3)],['So mốc 50%',r>.5?'Cao hơn':'Thấp hơn',sky]),'Mỗi lần đổi, biển nhỏ tăng 1/2 và Cổng giảm 1/8. Trung bình bốn biển tăng 3/32, tức 9,375 điểm phần trăm. '+(k===2?'Chưa tới một nửa. Thử thêm một nấc.':k===3?'Lần đầu vượt một nửa, dù số phiếu đúng giữ nguyên.':''),'Dãy chỉ có bảy mức có thể. 50% nằm giữa hai đầu mút nhưng không phải mức đạt được ở cấu trúc này.'];
});

M(65,8,'giao-muoi-loi','Trong mười lần An sai, Bình sai mấy?','Mỗi bạn sai đúng mười trong một trăm dịp. Điền phần cùng sai để thấy điều kiện độc lập đòi thêm điều gì.',({s})=>{
 const k=s.k??1,rows=[[k,10-k],[10-k,80+k]],label=['Sai','Đúng'];
 return [range('k','Dịp cùng sai',k,0,10),svg(219,small(280,23,'Bình · hai cột đầu')+times(3,i=>tx(193+141*i,55,['Sai','Đúng','Cộng'][i],sub,15))+times(3,i=>{
  let y=68+i*49;return tx(111,y+25,i===2?'Cộng':'An '+label[i].toLowerCase(),i?ink:gold,15,'end',620)+times(3,j=>{
   let value=i===2?[10,90,100][j]:j===2?[10,90][i]:rows[i][j];
   return chit(129+141*j,y,128,39,value,i===0?gold:i===2||j===2?sub:mint,i===0?.18:.075);
  });
 }), 'Cùng sai '+k+', chỉ mỗi người sai '+(10-k)+', cùng đúng '+(80+k)+'. An sai ở mười dịp.'),st(['Bình sai','10%'],['Khi An sai',pct(k/10)],['Độc lập',k===1?'Có':'Không',sky]),'Chọn đều một dịp. Trong mười dịp An sai, Bình sai '+k+' dịp. '+(k===1?'Tỷ lệ 10% này khớp tỷ lệ chung của Bình, đúng điều kiện độc lập cho hai biến cố sai trong bảng.':'Biết An sai đã làm thay đổi xác suất Bình sai.')];
});
M(65,9,'cap-hoi-ngo','Mỗi ô là một cặp không thứ tự','Mười bốn phiếu xếp theo biển. Mỗi ô phía trên đường chéo ứng với một cặp. Đổi phân bố rồi đếm ô đậm nối hai phiếu cùng biển.',({pick,a})=>{
 let v=[[8,2,2,2],[4,4,3,3],[11,1,1,1]][a],ids=v.flatMap((n,j)=>arr(n,()=>j)),z=sum(v.map(n=>n*(n-1)/2));
 const cells=times(14,i=>{
  let y=43+i*18,c=color[ids[i]];
  return small(29,y+5,i+1,c,'end')+small(49+19*i,23,i+1,c)+times(14,j=>j>i?box(41+j*19,y-7,16,15,ids[j]===ids[i]?c:sub,2,ids[j]===ids[i]?.85:.15):j===i?L(42+j*19,y-7,56+j*19,y+7,sub,1.1):'');
 });
 return [pick(['8, 2, 2, 2','4, 4, 3, 3','11, 1, 1, 1']),svg(303,cells+small(423,26,'Phiếu và cặp cùng biển')+times(4,j=>{let y=45+j*52,c=color[j];return tx(323,y+16,paths[j],c,15,'start',600)+tx(543,y+16,v[j]+' phiếu',ink,15,'end')+small(543,y+37,(v[j]*(v[j]-1)/2)+' cặp',c,'end');})+chit(322,257,223,35,z+' cặp trong 91',mint,.12,15),'Nhóm có '+v.join(', ')+' phiếu. Cùng biển '+z+' trong 91 cặp khác nhau.'),st(['Cùng biển',z],['Khác biển',91-z],['Tỷ lệ cùng',pct(z/91,2),sky]),'Mỗi chồng n phiếu cho n nhân (n − 1) chia hai cặp. Cộng bốn chồng được '+z+'. Không tính đường chéo vì không chọn một phiếu hai lần.','Chọn đều các cặp phiếu khác nhau. Những ô nhạt cũng thuộc mẫu số vì hai phiếu khác biển vẫn có thể cùng được bốc.'];
});
M(65,10,'bien-ngan','Biển nào còn được tính ở dòng ba?','Biển ngắn có hai dòng, mỗi dòng 10 điểm rõ. Biển dài có ba dòng cùng 6 điểm. Thay câu hỏi khi gặp một dòng chưa từng tồn tại.',({pick,a})=>{
 const r=[[8,8,6],[6,6,6],[8,8,3]][a];
 return [pick(['Dòng có thật','Chỉ biển dài','Chấm thiếu là 0']),rr([['Dòng',[1,2,3],ink],['Ngắn',a===1?['−','−','−']:[10,10,a===2?0:'Vắng'],(v,i)=>a===1||i===2?sub:gold],['Dài',[6,6,6],mint],['Bình quân',r,sky]]),st(['Dòng đầu',r[0]],['Dòng cuối',r[2]],['Chênh lệch',sign(r[2]-r[0]),sky]),['Dòng cuối mất biển cho điểm cao hơn. Không biển nào tự giảm điểm rõ trong các dòng thật.','Cùng một biển dài, điểm đều bằng sáu. Việc đổi tập so đã bỏ đóng góp của biển ngắn ở cả hai dòng đầu.','Đây là cách tính điểm phạt do bài giả định. Số 0 ở hàng ngắn chưa bao giờ là một đo đạc về độ rõ.'][a]];
});
M(65,11,'duong-va-hop','Đường có thể đi xa hơn hộp','Những điểm rõ chữ trên năm hàng biển minh họa. Đổi độ dài phần còn được in hộp rồi theo đường nối các chấm. Có đủ căn cứ gán độ trải cuối bằng không?',({s})=>{
 const k=s.k??3,p=[6,8,7,6,4],l=[4,6,5,3,1],h=[7,9,9,8,6],x=i=>107+i*97,y=t=>193-15*t;
 return [range('k','Hàng còn hiện hộp',k,1,5),svg(255,small(280,21,'Điểm · hộp là thấp nhất tới cao nhất trong ví dụ')+times(6,i=>small(53,y(2*i)+5,2*i,sub,'end')+L(65,y(2*i),541,y(2*i),line,1,'3 4'))+times(k,i=>box(x(i)-24,y(h[i]),48,(h[i]-l[i])*15,gold,3,.26))+times(4,i=>L(x(i),y(p[i]),x(i+1),y(p[i+1]),sky,2.5))+times(5,i=>dot(x(i),y(p[i]),6,sky)+small(x(i),y(p[i])-11,p[i],ink)+small(x(i),216,'Hàng '+(i+1))+small(x(i),239,i<k?l[i]+' tới '+h[i]:'?',i<k?gold:sub)), 'Đường điểm 6, 8, 7, 6, 4. Có hộp ở '+k+' hàng đầu.'),st(['Hàng có đường',5],['Hộp hiện ra',k],['Khoảng cuối',k===5?'1 tới 6':'Chưa rõ',sky]),k===5?'Khi hiện đủ các hộp, khoảng ở hàng năm đi từ 1 tới 6. Mở thêm hộp không làm đường đổi.':'Điểm cuối vẫn là 4. Chưa có khoảng của nó trong phần nhìn thấy. Quy ước của hình tự đặt không định nghĩa hộp sách gốc.'];
});
M(65,12,'gap-ba','Bốn mươi hai lời kể về mấy biển?','Một nhóm bốn biển nhận 14 phiếu. Hai nhóm 14 phiếu tiếp theo có thể về cùng bộ biển cũ hoặc những bộ hoàn toàn mới. Đổi số bộ mới.',({pick,a})=>{
 const t=[[0,0,0],[0,0,1],[0,1,2]][a];
 return [pick(['Không bộ mới','Một bộ mới','Hai bộ mới']),svg(185,note('Mỗi khối 14 phiếu có mặt đủ bốn biển trong bộ')+times(3,i=>{
  let c=color[t[i]],x=14+i*181;return box(x,47,170,120,c,7,.095)+tx(x+85,72,'Bộ '+(t[i]+1),c,16,'middle',620)+times(4,j=>chit(x+10+38*j,87,33,29,t[i]*4+j+1,c,.14,14))+small(x+85,146,'14 phiếu',c);
 }), 'Ba khối phiếu nhắc tới các bộ lần lượt mang số '+t.map(i=>i+1).join(', ')+'. Có '+(4*uniq(t).length)+' biển khác nhau.'),st(['Phiếu',42],['Biển',4*uniq(t).length],['Gấp số biển cũ',a+1+' lần',sky]),'Số phiếu tăng gấp ba, nhưng '+(a===2?'chỉ khi cả hai bộ mới đều tách biệt số biển mới gấp ba.':a===1?'một bộ bốn biển được nhắc lại nên số biển mới chỉ gấp đôi.':'cả ba khối về cùng bốn tấm biển, số biển không tăng.')];
});

})();

;(()=>{
// Cuộn băng của câu lạc bộ. Các vạch âm là hình minh họa tự vẽ, không có âm thanh hay dữ liệu lớp.
const message=a=>{
 const words=['Hẹn ở sân','Hẹn ở sảnh'],v=[8,14,6,26,19,12,33,18,7,4,5,9,26,34,26,17,4,5,21,32,7,12,25,14,6,8,6,23,34,18,6,13,21,18,6,4];
 return svg(196,box(15,12,530,171,sub,12,.065)+box(25,22,510,91,sec,8)+box(43,39,26,43,sky,12,.85)+path('M36 65 Q36 92 56 92 Q76 92 76 65',sky,3.2)+L(56,93,56,102,sky,3)+L(43,102,69,102,sky,3)+
 v.map((h,i)=>L(102+11.8*i,67-h,102+11.8*i,67+h,sky,i%4===0?4:2.5)).join('')+times(2,i=>chit(26+260*i,128,248,42,words[i],a===2||i===a?gold:sub,a===2||i===a?.19:.045)), 'Một lời thu giả định. Đang xét '+(a===2?words.join(' và '):words[a]));
};
covers[66]=()=>message(2);
M(66,1,'hen-o-dau','Hai bản chép, cùng một lời nhắn','Giữ nguyên băng gốc minh họa. Xem từng lời chép rồi so hai bản. Còn thiếu gì để biết nên tới đâu?',({pick,a})=>[
 pick(['Lời thứ nhất','Lời thứ hai','Đặt cạnh nhau']),message(a),st(['Băng gốc',1],['Lời đang xét',a===2?2:1],['Địa điểm thật','Chưa rõ',sky]),['Sân là từ được nhận ra ở bản đầu. Dãy nét minh họa không chứng minh lời ấy chính xác.','Người chép thứ hai nghe thành sảnh. Không cần người nói thay lời để có bản chép khác.','Hai cách hiểu cùng nói về một lời nhắn. Cần căn cứ độc lập, chẳng hạn lời hẹn viết tay đã được xác nhận.'][a]
]);
M(66,2,'may-va-buoi','Lưu tờ nào trong sổ phòng thu?','Tờ một mô tả ngày thu và máy. Tờ hai cho biết bản chương trình và ngày soạn. Che thử một tờ rồi kiểm xem còn biết gì.',({pick,a})=>{
 const parts=[['Lúc ghi âm','Ngày 3','Máy bạc'],['Lúc soạn bảng','Ngày 9','Phiên bản hai']];
 return [pick(['Đủ hai tờ','Thiếu tờ thu','Thiếu tờ soạn']),svg(178,times(2,i=>{
  let off=a===i+1,x=18+i*270,c=off?sub:i?gold:sky;
  return box(x,13,254,148,c,8,off?.045:.105)+box(x+104,8,46,11,c,2,.37)+tx(x+127,49,parts[i][0],c,16,'middle',600)+L(x+27,65,x+227,65,c,1)+tx(x+127,97,off?'Ngày · ?':parts[i][1],c,17)+small(x+127,132,off?'Thiếu hồ sơ':parts[i][2],c);
 }), 'Hai tờ của cùng lời nhắn. '+['Biết ngày thu 3, ngày soạn 9.','Thiếu ngày thu.','Thiếu ngày soạn.'][a]),st(['Ngày thu',a===1?'?':3],['Ngày soạn',a===2?'?':9],['Cách nhau',a?'Chưa rõ':'6 ngày',sky]),a?'Biết ngày ở tờ còn lại không tự xác định ngày của tờ thiếu.':'Cùng một tháng, tờ soạn muộn hơn sáu ngày. Ngày soạn chưa phải bằng chứng có buổi ghi mới.'];
});
M(66,3,'lop-loi-nhan','Đổi đúng một chỗ trong hồ sơ','Bản cũ ghi sân, khá chắc và đạt. Chọn một lớp thay đổi trên bản nhận sau, tìm hai điều vẫn giữ nguyên.',({pick,a})=>{
 const names=['Từ được chép','Mức tin','Xếp loại'],base=['Sân','Khá chắc','Đạt'],alt=['Sảnh','Còn nghi','Chưa duyệt'];
 return [pick(['Đổi lời','Đổi mức tin','Đổi trạng thái']),svg(185,small(263,22,'Tờ cũ')+small(454,22,'Tờ nhận sau')+times(3,i=>{
  let y=34+i*48,c=i===a?gold:sub;
  return tx(156,y+25,names[i],ink,15,'end')+chit(178,y,169,39,base[i],c,.09,15)+chit(367,y,171,39,i===a?alt[i]:base[i],i===a?mint:sub,i===a?.18:.09,15);
 }),names[a]+' đổi từ '+base[a]+' sang '+alt[a]+'. Hai lớp còn lại giữ nguyên.'),st(['Phần đổi',names[a]],['Phần giữ','2/3'],['Địa điểm đúng','Chưa rõ',sky]),['Cùng mức tự tin và cùng dấu đạt vẫn có thể đi với hai địa điểm khác nhau.','Giữ chữ sân không bắt buộc người chép phải giữ mức tin cũ.','Tờ chưa duyệt có thể vẫn ghi chữ sân. Cần biết yêu cầu của lần duyệt.'][a]];
});
M(66,4,'ngan-loi','Một ngăn có bảng số, ngăn kia giải thích đơn vị','Giữ ba con số bên trái. Tìm xem tờ chú thích của từng giả định cho phép nói về thời gian hay số sự kiện.',({pick,a})=>{
 const title=['Thiếu đơn vị','Thời lượng · giây','Số lượt phát'],v=[2,2,6];
 return [pick(['Không còn tờ chú','Ghi số giây','Ghi số lượt']),svg(189,box(14,12,532,161,sub,9,.06)+small(280,37,'Một hồ sơ · hai phần liên hệ')+box(31,56,221,98,sky,8,.09)+small(141,81,'Bảng số')+times(3,i=>chit(40+i*69,95,63,44,v[i],sky))+L(252,109,304,109,line,2)+box(304,56,225,98,gold,8,.12)+small(416,81,'Thông tin mô tả')+tx(416,125,title[a],gold,16,'middle',620),'Bảng số 2, 2 và 6. '+title[a]),st(['Tổng trị số',sum(v)],['Đơn vị',['Chưa rõ','Giây','Lượt'][a]]),['Hai cộng hai cộng sáu được mười. Chưa biết tổng ấy mô tả mười gì.','Nếu ba đoạn không chồng lên nhau, tổng thời lượng là mười giây.','Mười lượt phát không cho biết thời lượng nếu chưa biết mỗi lượt dài bao nhiêu.'][a]];
});
M(66,5,'diem-tam','Chỗ đúng tám qua hai quy định','Giữ năm điểm 6, 7, 8, 8, 9. Bỏ hay giữ dấu bằng rồi xem lời nhắn nào thay nhãn độ rõ.',({pick,a})=>{
 const points=[6,7,8,8,9],ok=points.map(q=>a?q>8:q>=8);
 return [pick(['Từ 8','Trên 8']),svg(162,note(a?'Quy định B · trên 8':'Quy định A · từ 8')+times(5,i=>{
  let x=19+i*106,c=ok[i]?mint:sub;
  return box(x,47,96,100,c,7,.09)+tx(x+48,82,points[i],c,21,'middle',650)+(points[i]===8?L(x+26,95,x+70,95,gold,2):'')+small(x+48,125,ok[i]?'Đạt':'Chưa',c);
 }),'Điểm 6, 7, 8, 8, 9. Số đạt '+ok.filter(Boolean).length),st(['Giá trị mốc',8],['Đúng mốc',2],['Đạt',ok.filter(Boolean).length+'/5',sky]),'Hai đoạn đúng tám '+(a?'không còn thuộc nhóm đạt.':'được tính đạt.')+' Các điểm 6, 7 và 9 giữ nhãn của mình. Chưa có đánh giá về việc chép đúng lời.'];
});
const names=['Chuông','Hoa','Rèm','Sân','Vườn','Mưa'],dur=[2,2,6,8,1,1],hist=[[1,1,1,1,0,0],[1,1,1,0,1,1]];
M(66,6,'doan-giay','Năm đoạn có thể ngắn hơn bốn đoạn','Đổi từ thước một ô mỗi đoạn sang thước một ô mỗi giây. Các chữ số từ 1 đến 6 chỉ thứ tự đoạn. Màu đậm là đạt.',({pick,a})=>{
 const weights=a?dur:dur.map(()=>1),total=sum(weights),r=hist.map(v=>sum(v.map((b,j)=>b*weights[j]))),w=467/total;
 return [pick(['Theo đoạn','Theo giây']),svg(226,small(280,19,'1 Chuông · 2 Hoa · 3 Rèm · 4 Sân · 5 Vườn · 6 Mưa')+times(2,j=>{
  let y=45+89*j,c=j?mint:gold;
  return tx(45,y+28,j?'Q':'P',ink,18,'middle',700)+weights.map((v,i)=>{
   let x=71+w*sum(weights.slice(0,i)),p=hist[j][i],l=w*v;
   return box(x+1,y,l-2,42,p?c:sub,4,p?.78:.055)+times(v-1,h=>L(x+w*(h+1),y+1,x+w*(h+1),y+9,deep,1.2)+L(x+w*(h+1),y+33,x+w*(h+1),y+41,deep,1.2))+tx(x+l/2,y+28,i+1,p?deep:sub,15,'middle',650);
  }).join('')+small(302,y+67,r[j]+' trên '+total+(a?' giây':' đoạn')+' trong nhóm đạt',c);
 }),'P đạt '+r[0]+' trên '+total+', Q đạt '+r[1]+' trên '+total+(a?' giây':' đoạn')),st(['P',pct(r[0]/total,2)],['Q',pct(r[1]/total,2)],['Q trừ P',sign(r[1]-r[0])+(a?' giây':' đoạn'),sky]),a?'Sân dài tám giây rời nhóm. Hai đoạn mới chỉ bù hai giây nên chênh âm sáu giây.':'Một đoạn rời nhóm, hai đoạn vào. Q tăng ròng một đoạn. Đổi thước để xem thời lượng được tính.','Tính toàn bộ chiều dài đoạn có nhãn đạt. Bản nhận xét chưa cho biết ý kiến riêng ở từng giây.'];
});

M(66,7,'dung-anh','Đủ rõ khác với rõ hơn','Trên 100 ảnh cùng loại ở mỗi bên, máy A cho 92 ảnh rõ và máy B cho 96. Thử dời yêu cầu về tỷ lệ, giữ nguyên hai kết quả.',({s})=>{
 const k=s.k??90,x=v=>103+20*(v-86);
 return [range('k','Ít nhất',k,86,100,1,'%'),svg(201,small(280,20,'Thước từ 86% tới 100% · vạch đứng là yêu cầu')+times(2,i=>{
  let y=69+51*i,t=[92,96][i],ok=t>=k;
  return small(81,y+5,i?'Máy B':'Máy A',ink,'end')+L(x(86),y,x(100),y,line,3)+dot(x(t),y,7,ok?mint:sub)+tx(413,y+5,t+'%',ink,15,'start')+tx(543,y+5,ok?'Đạt':'Chưa',ok?mint:sub,15,'end');
 })+L(x(k),41,x(k),150,gold,2)+times(8,i=>small(x(86+2*i),177,(86+2*i)+'%')), 'Máy A 92%, B 96%. Yêu cầu từ '+k+'%.'),st(['Số máy đạt',Number(k<=92)+Number(k<=96)],['B hơn A','4 điểm %']),k<=92?'Cả hai đủ theo yêu cầu hiện tại dù máy B có tỷ lệ cao hơn.':k<=96?'Chỉ máy B đáp ứng mức này. Khoảng cách vẫn bốn điểm phần trăm.':'B cao hơn A nhưng chưa máy nào thỏa mức yêu cầu.'];
});
M(66,8,'mot-nhanh','Những gì nằm ngoài cửa sổ','Tủ lưu ba thư mục ngang hàng. Mở rộng khung nhìn trong minh họa để kiểm số tờ bên trong. Đâu là lúc đếm được toàn bộ?',({pick,a})=>{
 const v=[1,3,2],reveal=[0,2,3][a];
 return [pick(['Chỉ nhãn','Mở hai thư mục','Đủ ba thư mục']),svg(216,small(280,23,'Sơ đồ tủ giả định · chưa mở thì để dấu hỏi')+L(52,53,52,176,sub,2.3)+times(3,i=>{
  let y=53+61*i,c=i<reveal?mint:sub;
  return L(52,y,98,y,sub,2)+chit(98,y-19,146,38,['Ảnh','Thuyết minh','Ghi chú'][i],c,.12,15)+L(244,y,288,y,c,1.5)+(i<reveal?times(v[i],j=>{
   let x=288+j*69;return box(x,y-21,49,42,c,4,.12)+L(x+8,y-9,x+39,y-9,c,2)+L(x+8,y,x+39,y,c,2)+L(x+8,y+9,x+25,y+9,c,2);
  }):tx(310,y+5,'?',sub,18,'middle',650));
 }), 'Ba thư mục. Đang thấy '+sum(v.slice(0,reveal))+' tờ. '+(a===2?'Đã đủ.':'Còn phần chưa thấy.')),st(['Thư mục',3],['Tờ thấy',sum(v.slice(0,reveal))],['Tổng tờ',a===2?6:'Chưa rõ',sky]),a===2?'Mỗi thư mục có số tờ khác nhau. Sáu tờ vẫn chưa cho số đối tượng được nói tới.':'Không thấy tờ ở một thư mục đang bị che không có nghĩa bên trong rỗng.'];
});
M(66,9,'gio-cao','Một ô cao trong ba ô kéo dài bao lâu?','Ba khoảng liên tục tổng mười phút. Chỉ ô giữa có nhãn cao. Kéo độ dài ô giữa, hai ô ngoài chia đều phần còn lại.',({s})=>{
 const k=s.k??8,r=(10-k)/2,w=[r,k,r];
 return [range('k','Số phút của ô cao',k,1,9),svg(190,small(280,21,'Cùng thứ tự ba ô')+times(2,j=>{
  let y=42+j*81,x=115;
  return tx(100,y+28,j?'Thời gian':'Theo ô',ink,14,'end')+times(3,i=>{
   let q=j?43*w[i]:430/3,c=i===1?gold:sub,l=x;x+=q;
   return box(l+1,y,q-2,42,c,2,.13)+tx(l+q/2,y+26,j?nf(w[i]):i===1?'Cao':'Thấp',c,14,'middle',650);
  });
 })+small(330,109,'Hàng dưới tính bằng phút'), 'Ba khoảng thấp, cao, thấp dài '+w.map(t=>nf(t)).join(', ')+' phút.'),st(['Theo ô','1/3'],['Theo phút',k+'/10'],['Theo thời gian',pct(k/10),sky]),'Ô giữa giữ một trong ba nhãn. Nó kéo dài '+k+' phút, chiếm '+pct(k/10)+' tổng thời gian. Đếm ô không tự giữ được tỷ lệ theo phút.'];
});
M(66,10,'ai-khop-chuan','Một đoạn dài đấu với hai đoạn ngắn','Tổ đã xác nhận Sân đạt. Đổi kết luận ở hai đoạn ngắn. Tên trong ô là bản khớp chuẩn ở đoạn đó. Đọc hiệu P trừ Q theo hai đơn vị.',({pick,a,other,b})=>{
 const wins=[true,!a,!b],p=[8,1,1],z=sum(wins.map(Number)),d=sum(p.map((v,i)=>wins[i]?v:-v));
 return [pick(['Vườn chưa đạt','Vườn đạt'],'Tổ xác nhận Vườn')+other(['Mưa chưa đạt','Mưa đạt'],'Tổ xác nhận Mưa'),svg(204,small(280,21,'Chỉ xét ba đoạn có nhãn khác nhau')+times(3,i=>{
  let x=13+i*181,c=wins[i]?gold:mint;
  return small(x+86,52,names[3+i]+' · '+p[i]+' giây')+chit(x,65,171,42,wins[i]?'P':'Q',c,.17,18);
 })+small(280,136,'Cùng dữ kiện theo thời lượng')+times(3,i=>{
  let x=25+51*sum(p.slice(0,i)),w=51*p[i],c=wins[i]?gold:mint;
  return chit(x+1,149,w-2,40,wins[i]?'P':'Q',c,.16,16);
 }), 'Bản khớp theo thứ tự Sân, Vườn, Mưa là '+wins.map(t=>t?'P':'Q').join(', ')),st(['Hiệu theo đoạn',sign(2*z-3)],['Hiệu theo giây',sign(d)]),z===1?'P ít hơn một đoạn khớp nhưng vẫn hơn sáu giây. Chuẩn cho Sân đã bảo đảm chiều chênh theo thời gian.':'P hơn '+(2*z-3)+' đoạn và hơn '+d+' giây. Các đoạn có nhãn giống nhau luôn góp cùng điểm vào hai phía.','Điểm thời lượng tính trọn đoạn. Dù đã biết hiệu, chưa có chuẩn cho phần hai bên cùng nhãn để biết tổng riêng của từng bên.'];
});
M(66,11,'nam-tren-sau','Cùng 83,3% có cùng đoạn đạt không?','Bản Q xếp năm đoạn đạt, riêng Sân chưa đạt. Một bản khác cũng xếp năm đạt. Thay đoạn duy nhất bị loại ở bản kia.',({s})=>{
 const k=(s.k??4)-1,ids=[3,k],w=sum(dur)-dur[k],diff=k===3?0:2;
 return [range('k','Vị trí chưa đạt ở bản kia',k+1,1,6),svg(177,small(280,20,'Hai bản đều có năm trên sáu đoạn đạt')+times(6,i=>{
  let x=96+i*77;return small(x+33,50,names[i])+ids.map((v,j)=>chit(x,61+j*50,68,40,i===v?'Chưa':'Đạt',i===v?gold:mint,.11,15)).join('');
 })+small(87,86,'Q',ink,'end')+small(87,136,'Bản kia',ink,'end'), 'Cùng năm trên sáu đoạn đạt. Q thiếu Sân, bản kia thiếu '+names[k]+'. Có '+diff+' đoạn khác nhãn.'),st(['Bất đồng',diff+' đoạn'],['Q có',12+' giây đạt'],['Bản kia có',w+' giây đạt',sky]),k===3?'Cùng loại Sân nên các nhãn trùng hoàn toàn trong ví dụ. Chưa có kiểm chứng đúng sai.':'Một đoạn ra và một đoạn vào. Trên 20 giây, bản kia có '+w+' giây nằm trong đoạn đạt, khác số 12 của Q.'];
});

})();

;(()=>{
// Bãi xe trường. Chấm đỏ, ô xanh và từng phạm vi kiểm định đều được đếm riêng.
const mark=(x,y,t,d=6)=>t?dot(x,y,d,red):box(x-d,y-d,2*d,2*d,sky,1,.86);
const bike=(x,y,c)=>[0,53].map(i=>dot(x+i,y,18,c)+dot(x+i,y,15,paper)+dot(x+i,y,3,c)).join('')+
 L(x,y,x+19,y-33,c,3)+L(x+19,y-33,x+31,y,c,3)+L(x+31,y,x,y,c,3)+L(x+31,y,x+43,y-28,c,3)+L(x+43,y-28,x+17,y-28,c,3)+L(x+53,y,x+40,y-39,c,3)+L(x+40,y-39,x+52,y-39,c,3)+L(x+10,y-34,x+26,y-34,c,3)+dot(x+31,y,5,c);
const field=arr(100,i=>{
 let seen=i<10,j=seen?i:i-10,row=seen?Math.floor(j/5):j<30?Math.floor(j/15):2+Math.floor((j-30)/20),col=seen?j%5:j<30?5+j%15:(j-30)%20;
 return {x:27+17*col,y:76+19*row,seen,t:seen?j%5!==4:j*13%90<32};
});
const yard=a=>{
 const on=m=>a===2||m.seen===(a===0),pool=field.filter(on),r=pool.filter(m=>m.t).length,scope=['Trong ảnh','Ngoài ảnh','Toàn sân'][a];
 return svg(206,bike(43,44,red)+bike(166,44,sky)+
 field.map(m=>on(m)?mark(m.x,m.y,m.t):dot(m.x,m.y,3,line)).join('')+
 path('M15 64 L103.5 64 L103.5 106 L15 106 Z',ink,1.8,'none','6 3')+
 small(183,188,'Chấm tròn là xe đỏ · ô vuông là xe xanh')+
 box(376,18,171,161,sub,10,.068)+tx(461,49,scope,ink,18,'middle',650)+tx(461,88,pct(r/pool.length,1),red,26,'middle',730)+small(461,120,r+' xe đỏ')+small(461,147,'trong '+pool.length+' xe'),
 scope+' có '+r+' xe đỏ trong '+pool.length+' xe. Khung nét đứt là phần chụp được.');
};
covers[67]=()=>yard(2);
M(67,1,'khung-hinh','Có bao nhiêu xe ở phía ngoài tấm ảnh?','Mỗi dấu là một xe. Khung đứt bao mười xe nhìn thấy. Chọn riêng từng phần rồi xem cả sân theo bản kiểm độc lập. Xe ngoài phần đang xét được làm mờ.',({pick,a})=>{
 const r=[8,32,40][a],b=[2,58,60][a];
 return [pick(['Trong ảnh','Ngoài ảnh','Toàn sân']),yard(a),st(['Xe đỏ',r,red],['Xe xanh',b,sky],['Tỷ lệ đỏ',pct(r/(r+b),1),ink]),['Tám trong mười xe ở hai hàng đầu là xe đỏ. Số 80% mô tả phần nhỏ ở góc trái.','Phần ngoài khung lớn gấp chín lần phần trong khung và có tỷ lệ đỏ thấp hơn.','Cộng số đỏ của hai phần được 40 trên 100. Lấy trung bình đơn giản hai tỷ lệ sẽ cho phần trong ảnh sức nặng quá lớn.'][a]];
});
M(67,2,'to-anh','Một khung chụp có thể cho nhiều tờ in','Tăng số tờ và chọn độ phóng. Cả lớp dùng cùng một khung đã thấy rõ màu mười xe. Còn xe nào ở cuối sân chưa xuất hiện?',({s,pick,a})=>{
 const k=s.k??2,z=1+a/2;
 return [range('k','Tờ cùng khung',k,1,5)+pick(['Khổ nhỏ','Phóng 1,5 lần','Phóng 2 lần'],'Chiều rộng bản in'),
 svg(169,small(280,23,'Từ cùng ảnh gốc · mỗi tờ có mười dấu')+times(k,j=>{
  let x=70+(280-54*k)+108*j-16;
  return box(x-25*z,89-14*z,50*z,28*z,ink,4,.11)+times(10,i=>mark(x+(i%5-2)*9*z,89+(Math.floor(i/5)-.5)*10*z,i%5!==4,3*z));
 })+small(280,152,'Chiều rộng mỗi bản bằng '+nf(z)+' lần khổ nhỏ'),k+' tờ in từ một ảnh, chiều rộng gấp '+nf(z)+' lần khổ nhỏ.'),
 st(['Lượt xe trên giấy',10*k],['Xe khác nhau',10],['Xe chưa thấy',90,sky]),'Mười xe có mặt '+k+' lần mỗi chiếc. Độ phóng thay đổi kích thước trên giấy, số tờ thay đổi lượt nhìn thấy. Phạm vi quan sát giữ nguyên.'];
});
M(67,3,'hai-lech','Lần nào kết quả trông có vẻ đúng nhất?','Trong ảnh có tám đỏ và hai xanh. Giả sử một số xe đỏ bị đọc thành xanh. Theo dõi đường đứng tại 40% của cả sân.',({s})=>{
 const k=s.k??0,v=80-10*k,x=p=>118+3.9*p;
 return [range('k','Số xe đỏ bị đọc nhầm',k,0,8),svg(208,small(280,19,'Tỷ lệ xe đỏ · cùng thước từ 0% tới 100%')+
 times(3,i=>{let u=[40,80,v][i],y=47+47*i,c=[mint,red,gold][i];
  return tx(102,y+8,['Cả sân','Trong ảnh','Máy báo'][i],ink,15,'end')+L(x(0),y,x(100),y,line,15)+L(x(0),y,x(u),y,c,12)+dot(x(u),y,6,c)+tx(x(u)+16,y+6,u+'%',c,16,'start',660);
 })+L(x(40),30,x(40),v===30?127:167,ink,1.8,'4 4')+(v===30?L(x(40),157,x(40),167,ink,1.8,'4 4'):'')+times(6,i=>small(x(20*i),190,20*i+'%')), 'Máy báo '+v+'%, trong ảnh thật 80%, cả sân 40%. Nhận nhầm '+k+' màu.'),
 st(['Đúng màu',10-k+'/10'],['Máy báo',v+'%'],['Lệch so với sân',sign(v-40)+' điểm %',sky]),k===4?'Máy báo bằng con số toàn sân trong khi chỉ sáu xe được đọc đúng. Sai số đọc đã bù trọn chênh do chọn khung.':k<4?'Tỷ lệ máy báo còn cao hơn toàn sân. Mỗi xe đọc nhầm làm số này giảm mười điểm phần trăm.':'Máy báo còn thấp hơn cả tỷ lệ thật toàn sân. Sự bù trừ trước đó đã đi quá mức.','Lệch kết quả cuối bằng chênh lệch do khung ảnh cộng với sai số đọc màu cùng đơn vị. Nhận nhầm một xe trong ảnh mười xe làm mất mười điểm phần trăm ở phép so này.'];
});
M(67,4,'cung-ten','Một lời ghi vào buổi chiều','Sáng thấy hai xe đỏ khác nhau, chiều một xe cũng ghi “xe đỏ”. Đổi điều đã được xác nhận về lần thấy buổi chiều.',({pick,a})=>{
 const v=['Xe sáng thứ nhất','Xe sáng thứ hai','Xe mới'][a],x=[111,299,488];
 return [pick(['Gặp lại xe đầu','Gặp lại xe sau','Thêm xe mới']),svg(218,small(280,22,'Hai chiếc buổi sáng và khả năng thứ ba')+times(3,i=>{
  const c=i===a?red:i===2?line:sub;
  return bike(x[i]-28,82,c)+small(x[i],122,['Xe thứ nhất','Xe thứ hai','Xe khác'][i],i===a?red:sub);
 })+path('M'+x[a]+' 130 L'+x[a]+' 144 L280 144 L280 164',red,2.6)+chit(133,163,294,39,'Chiều · '+v,red,.11,16),
 'Xe buổi chiều là '+v.toLowerCase()+'. Có '+(a===2?3:2)+' xe phân biệt.'),st(['Ghi nhận',3],['Cách gọi',1],['Xe khác nhau',a===2?3:2,sky]),a===2?'Ba lần ghi đều có thể mang cùng tên dù thực tế là ba chiếc xe.':'Ba lần ghi ứng với hai chiếc. Biết có hai chiếc còn chưa cho biết chiếc nào xuất hiện trở lại.'];
});
M(67,5,'som-va-muon','Đổi số xe đỏ tới sớm, giữ cả bốn tổng','Đếm mỗi xe đúng một lần. Mỗi hàng 50 xe. Mỗi chấm tròn cho biết một xe đỏ và mỗi ô vuông một xe xanh.',({s})=>{
 const k=s.k??40,d=[k,40-k];
 return [range('k','Đỏ đến sớm',k,0,40),svg(204,small(280,20,'40 xe đỏ · 60 xe xanh')+
 times(2,i=>{let y=49+i*78;return tx(75,y+12,i?'Muộn':'Sớm',ink,16,'end')+times(50,j=>mark(98+14*(j%25),y+20*Math.floor(j/25),j<d[i],5))+small(543,y+4,d[i]+' đỏ',red,'end')+small(543,y+26,50-d[i]+' xanh',sky,'end');
 })+small(280,188,'Mỗi hàng gồm hai dãy, mỗi dãy 25 xe'), 'Đỏ sớm '+k+', đỏ muộn '+(40-k)+'. Tổng 40 xe đỏ. Có 50 tới sớm và 50 tới muộn.'),st(['Đỏ đến sớm',k],['Trong 40 xe đỏ',pct(k/40)],['Trong 50 xe sớm',pct(k/50),sky]),'Có '+k+' xe vừa đỏ vừa tới sớm. Đổi mẫu số từ tất cả xe đỏ sang tất cả xe sớm là đổi câu hỏi. Bốn tổng riêng chưa cố định số ở cả hai nhóm.'];
});
M(67,6,'gop-hai-khu','Một nửa số ảnh cần bằng một nửa sân không?','Giữ tỷ lệ xe đỏ trong hai ảnh là 80% và 30%. Đổi phần trọng số giao cho khu Trước. Miền tô đậm biểu thị xe đỏ theo giả định.',({s})=>{
 const k=s.k??50,h=30+k/2;
 return [range('k','Trọng số khu Trước',k,10,90,5,'%'),svg(218,
 small(280,21,'Chiều ngang theo trọng số · chiều cao theo tỷ lệ đỏ')+
 times(2,i=>{let v=i?100-k:k,x=i?65+4.3*k:65,w=4.3*v,p=i?30:80;
 return box(x+1,42,w-2,112,sky,1,.14)+box(x+1,154-1.12*p,w-2,1.12*p,red,1,.97)+tx(x+w/2,144,p+'%',deep,14,'middle',700)+small(x+w/2,181,v+'%');})+
 small(280,206,'Trái là khu Trước · Phải là khu Sau')+small(52,48,'100%',sub,'end')+small(52,157,'0%',sub,'end'),
 'Khu Trước chiếm '+k+'% trọng số. Tỷ lệ gộp theo giả định '+nf(h)+'%.'),
 st(['Ảnh góp đều','55%'],['Theo trọng số',nf(h)+'%'],['Hiệu',sign(h-55)+' điểm %',sky]),k===20?'Đây là trọng số theo quy mô 20 và 80 xe. Tỷ lệ gộp là 40% nếu tỷ lệ trong mỗi ảnh đúng cho cả khu của nó.':k===50?'Hai ảnh góp ngang nhau cho 55%. Đây là tỷ lệ trên hai mươi xe đã thấy.':'Đang xét một cách gán trọng số giả định. Mỗi lần tăng mười điểm phần trăm cho khu Trước, tỷ lệ gộp tăng năm điểm phần trăm.','Hình giữ nguyên hai chiều cao. Tổng diện tích tô đậm thay đổi vì chiều ngang hai phần thay đổi. Không thể suy ra độ đại diện trong từng khu chỉ từ cách chia diện tích.'];
});

M(67,7,'hai-mau-mo','Giấy không nhòe, hai xe vẫn chưa rõ màu','Một ảnh khác có sáu xe đỏ, hai xanh và hai xe khuất màu. Thêm xác nhận độc lập cho xe thứ chín và thứ mười, rồi xem khoảng tỷ lệ còn rộng bao nhiêu.',({pick,a,other,b})=>{
 const v=[a,b],r=6+v.filter(x=>x===1).length,u=v.filter(x=>!x).length;
 return [pick(['Xe 9 chưa rõ','Xe 9 đỏ','Xe 9 xanh'],'Xe thứ chín')+other(['Xe 10 chưa rõ','Xe 10 đỏ','Xe 10 xanh'],'Xe thứ mười'),
 svg(189,small(280,20,'Xe đỏ hình tròn · xe xanh hình vuông')+times(10,i=>{
   let x=55+i*50,t=i<6?1:i<8?2:v[i-8];
   return box(x-20,36,40,42,t?sub:gold,4,t?.075:.15)+(t?mark(x,57,t===1,11):tx(x,64,'?',gold,21,'middle',700))+small(x,100,i+1);
  })+L(54,137,504,137,line,4)+L(54+45*r,137,54+45*(r+u),137,red,8)+dot(54+45*r,137,6,red)+dot(54+45*(r+u),137,6,red)+times(6,i=>small(54+i*90,169,20*i+'%')),
 'Xe chín và mười lần lượt '+v.map(t=>['chưa rõ','đỏ','xanh'][t]).join(', ')+'. Tỷ lệ đỏ từ '+10*r+'% tới '+10*(r+u)+'%.'),
 st(['Chắc đỏ',r],['Chưa rõ',u],['Độ rộng',u*10+' điểm %',sky]),u?'Tỷ lệ đỏ có thể từ '+10*r+'% đến '+10*(r+u)+'%. Mỗi dấu hỏi có thể đóng góp thêm một xe đỏ.':'Tỷ lệ đỏ trong ảnh này đã xác định ở '+10*r+'%. Với mười xe được phân loại đủ, vẫn cần bằng chứng khác để nói về toàn sân.'];
});
M(67,8,'mot-loi-chung','Hai tờ ghi cùng một số vì đâu?','Ảnh X có mười xe. Bảng cũ ghi tám đỏ. Mai và Minh đều báo tám đỏ. Đổi nơi mỗi người lấy con số rồi xét lỗi nào có thể cùng đi vào hai câu trả lời.',({pick,a})=>{
 const refs=[[0,0],[0,1],[1,2]][a],labels=['Bảng cũ','Ảnh X','Sổ tại sân'],p=[96,280,464];
 return [pick(['Cùng chép bảng','Một người đọc ảnh','Hai căn cứ khác']),svg(183,
 times(3,i=>chit(p[i]-77,18,154,39,labels[i],refs.includes(i)?mint:sub,refs.includes(i)?.16:.04,15))+
 times(2,i=>{
  let x=161+i*238,c=i?sky:gold;
  return L(p[refs[i]],58,x,112,c,2.5)+dot(p[refs[i]],58,4,c)+chit(x-98,112,196,46,(i?'Minh':'Mai')+' · 8 đỏ',c,.13,16);
 }), 'Mai dựa trên '+labels[refs[0]]+', Minh dựa trên '+labels[refs[1]]+'. Hai người báo tám đỏ.'),
 st(['Người báo',2],['Căn cứ trực tiếp',uniq(refs).length],['Xe xét',10,sky]),['Nếu người lập bảng ghi nhầm, hai bản chép có thể mang cùng lỗi. Hai người đồng ý chưa đủ kiểm lỗi ở bảng ấy.','Minh đọc lại ảnh nên có thể phát hiện lỗi cộng trên bảng. Nếu bảng dựa trên chính ảnh ấy, màu bị che trong ảnh vẫn là khó khăn chung.','Một người đọc ảnh, người kia đọc sổ lập độc lập tại sân cho mười xe đó. Việc cùng chọn mười xe vẫn giới hạn phạm vi kết luận.'][a]];
});
M(67,9,'hai-o-trong','Khoanh hai ô thật sự có bằng chứng','Chỉ quan sát khu Trước buổi sáng và khu Sau buổi chiều. Thử điền hai cách giải thích. Chữ xanh là số đã thấy, chữ nâu là số giả định.',({pick,a})=>{
 const z=[[80,null,null,30],[80,30,80,30],[80,80,30,30]][a];
 return [pick(['Giữ chỗ trống','Chỉ phụ thuộc khu','Chỉ phụ thuộc buổi']),svg(207,small(236,22,'Khu Trước')+small(443,22,'Khu Sau')+
 times(2,i=>tx(111,83+i*81,i?'Chiều':'Sáng',ink,16,'end'))+
 times(4,i=>{let c=i===0||i===3?mint:a?gold:sub,x=140+207*(i%2),y=37+81*Math.floor(i/2);
  return box(x,y,190,70,c,6,.105)+tx(x+95,y+29,z[i]?z[i]+'%':'?',c,18,'middle',700)+small(x+95,y+55,i===0||i===3?'Đã thấy':a?'Giả định':'Chưa biết',c);
 }), 'Tỷ lệ đỏ theo sáng trước, sáng sau, chiều trước, chiều sau lần lượt là '+z.map(t=>t?t+'%':'chưa biết').join(', ')),
 st(['Ô đã thấy','2/4'],['Sau sáng',a?z[1]+'%':'?'],['Trước chiều',a?z[2]+'%':'?',sky]),['Hai ô đo được chênh 50 điểm phần trăm. Cả khu lẫn buổi đều khác.','Cột Trước luôn 80%, cột Sau luôn 30%. Cùng một khu thì hai buổi như nhau trong lời kể này.','Hàng sáng luôn 80%, hàng chiều luôn 30%. Trong lời kể này, hai khu cùng buổi sẽ có tỷ lệ như nhau.'][a]];
});
M(67,10,'tui-lon','Chú thích trong túi có phải một khung chụp?','Mở từng lớp của túi lưu. Hai tờ in ký hiệu A đến từ cùng một khung, B là khung chụp khác.',({pick,a})=>{
 const t=['Túi con','Tờ giấy','Khung ảnh'][a],m=[2,4,2][a];
 return [pick(['Số túi con','Số tờ giấy','Số khung chụp']),svg(201,box(14,10,532,180,sub,10,.07)+small(280,34,'Túi lớn')+
 times(2,i=>{
  let x=30+256*i;
  return box(x,43,244,130,a===0?gold:sub,8,a===0?.18:.065)+tx(x+122,69,'Túi '+(i+1),a===0?gold:ink,16)+
  times(2,j=>{
   let k=2*i+j,c=a===1?sky:a===2?[mint,mint,gold,sub][k]:sub,l=x+12+j*116;
   return box(l,84,104,76,c,5,a===0?.07:.13)+tx(l+52,116,['A','A','B','Chú thích'][k],c,16,'middle',700)+small(l+52,145,['Lần đầu','In lại','Khác','Ghi chữ'][k],c);
  });
 }), 'Hai túi chứa A, A in lại, B và một chú thích. '+t+' có '+m+'.'),
 st(['Đơn vị',t],['Số lượng',m],['Xe riêng biệt','Chưa rõ',sky]),['Cả hai túi đều là vật chứa. Kết quả đếm này còn giữ nguyên nếu một túi có thêm nhiều tờ.','Tính cả tờ chú thích và một tờ in lại. Đếm tờ giấy trả lời đúng câu hỏi về số tờ thực có.','Có hai khung A và B. Chưa biết xe nào xuất hiện trong cả hai nên chưa thể đếm xe khác nhau.'][a]];
});
M(67,11,'tiep-nhan','Khi người chụp và tòa soạn nói tới bản gốc','Trong ví dụ mới, ảnh ban đầu có mười hai xe. Tòa soạn chỉ nhận phần giữa mười xe. Chuyển góc nhìn để xem phần nào còn tra được.',({pick,a})=>{
 const v=[1,1,1,1,1,0,1,0,1,1,1,0],z=a?[8,2]:[9,3];
 return [pick(['Người chụp','Tòa soạn','Tờ tóm tắt']),svg(188,
 small(280,23,['Khung đầu của người chụp','Phần tòa soạn nhận đầu tiên','Dòng tóm tắt trong tòa soạn'][a])+
 (a===2?chit(148,48,264,74,'8 xe đỏ và 2 xe xanh',mint,.14,19):
 times(12,i=>{
  let x=50+42*i,m=i===0||i===11,c=m&&a?line:sub;
  return box(x-18,51,36,63,c,4,.1)+(m&&a?tx(x,91,'?',sub,20):mark(x,82,v[i],10));
 })+path('M71 43 L489 43 L489 122 L71 122 Z',mint,2.3,'none','7 4'))+
 small(280,158,a===2?'Còn số theo màu, mất vị trí từng xe':'Khung nét đứt bao phần tòa soạn nhận'), 'Tư liệu còn '+sum(z)+' xe được tính, gồm '+z[0]+' đỏ và '+z[1]+' xanh. '+(a===2?'Không có vị trí.':'Còn quan hệ vị trí trong ảnh.')),
 st(['Đỏ',z[0]],['Xanh',z[1]],['Vị trí xe đã đếm',a===2?'Mất':'Còn',sky]),['Ngay cả khung đầu cũng chỉ thấy mười hai xe. Không có thông tin về phần ngoài khung.','Bản gốc nhận tại tòa soạn đã thiếu hai xe ở hai đầu. Xác nhận bản nhận giống bản gửi chưa cho biết điều đó.','Tóm tắt giữ hai tổng giống hệt bản nhận. Đảo chỗ một xe đỏ và một xe xanh không làm đổi dòng này.'][a]];
});
M(67,12,'lieu-trang','Sáu trang giấy, mấy thông báo?','Mỗi thông báo chiếm một hoặc hai trang. Tăng số thông báo dài hai trang. Các trang cùng một thông báo nằm trong cùng khung.',({s})=>{
 const k=s.k??1,v=arr(6-k,i=>i<k?2:1);
 return [range('k','Thông báo dài hai trang',k,0,3),
 svg(167,small(280,22,'Số trong tờ là thứ tự trang')+v.map((u,i)=>{
  let prior=sum(v.slice(0,i)),c=u===2?mint:sky,x=17+88*prior;
  return box(x,37,u*88-4,94,c,7,.15)+times(u,j=>box(x+9+88*j,47,66,72,sec,4)+tx(x+42+88*j,84,prior+j+1,c,18,'middle',650)+L(x+22+88*j,100,x+62+88*j,100,c,2))+small(x+44*u-2,153,'Tin '+(i+1),c);
 }).join(''), 'Sáu trang in cho '+v.length+' thông báo. Có '+k+' thông báo dài hai trang.'),
 st(['Trang',6],['Tin một trang',6-2*k],['Tổng số tin',v.length,sky]),'Có '+k+' tin dùng hai trang và '+(6-2*k)+' tin dùng một trang. Mỗi lần thay hai tin ngắn bằng một tin dài, số tin giảm một và số trang giữ nguyên.'];
});
M(67,13,'bon-loi-hua','Có tờ in nào thiếu trong hộp?','Đơn đặt hàng ghi bốn ảnh A, B, C, D. Thay bức cuối người gửi chọn và bức cuối tới nơi. Đối chiếu riêng từng cặp.',({pick,a,other,b})=>{
 const sent=a?'B':'D',got=b?(a?'D':'B'):sent;
 return [pick(['Gửi đủ bốn','Gửi lặp B'],'Người gửi chọn')+other(['Nhận y như gửi','Nhận tờ cuối khác'],'Khi nhận'),
 svg(189,times(3,i=>{
  let y=14+57*i,v=['D',sent,got][i];
  return tx(126,y+26,['Đặt hàng','Bên gửi','Bên nhận'][i],ink,16,'end')+times(4,j=>chit(146+98*j,y,90,44,['A','B','C',v][j],j===3?v==='D'?mint:gold:sub,j===3?.18:.065,18));
 }), 'Đặt A, B, C, D. Tờ cuối đã gửi '+sent+', tờ cuối đã nhận '+got+'. Ba tờ đầu giống nhau.'),
 st(['Khớp bản gửi',b?'3/4':'4/4'],['Ảnh theo hứa',got==='D'?'4/4':'3/4'],['Đúng hiện trường','Chưa rõ',sky]),
 [['Đủ ảnh và khớp bản gửi trên cả bốn vị trí. Chưa có bằng chứng từng ảnh phản ánh hiện trường ra sao.','Bản gửi đủ bốn nhưng bên nhận thiếu D, thừa một bản B.'][b],['Bốn tờ tới đúng như đã gửi. Bên gửi lặp B nên người nhận thiếu D.','Tình cờ đủ danh mục đã hứa dù tờ cuối khác bản gửi. Vẫn cần giải thích chênh lệch giữa hai bên.'][b]][a]];
});
M(67,14,'con-ban-tin','Nếu vẫn giữ được tờ kiểm toàn sân','Sân có 100 xe. So ba bộ giấy còn lại. Ảnh thứ nhất có tám đỏ, hai xanh. Ảnh thứ hai chụp mười xe khác gồm ba đỏ, bảy xanh. Cả hai đọc màu chính xác.',({pick,a})=>{
 const r=[8,11,40][a],b=[2,9,60][a],u=100-r-b,x=v=>36+4.86*v;
 return [pick(['Một ảnh','Hai ảnh','Có thêm bản kiểm']),svg(207,
 small(280,24,'Số xe toàn sân đã biết và phần còn thiếu')+
 (u?box(x(r),43,4.86*u,39,sub,1,.135):'')+box(x(0),43,r*4.86,39,red,2,.74)+box(x(100-b),43,4.86*b,39,sky,2,.74)+
 small(280,108,r+' xe đỏ · '+u+' chưa rõ · '+b+' xe xanh')+L(x(0),145,x(100),145,line,3)+L(x(r),145,x(r+u),145,gold,8)+dot(x(r),145,6,gold)+dot(x(r+u),145,6,gold)+
 times(6,i=>small(x(20*i),180,20*i+'%')), 'Tỷ lệ đỏ toàn sân từ '+r+'% tới '+(r+u)+'%. Còn '+u+' xe chưa biết màu.'),
 st(['Ít nhất',r+'%'],['Nhiều nhất',r+u+'%'],['Độ rộng',u+' điểm %',sky]),a===2?'Bản kiểm xác nhận đúng 40 xe đỏ. Hai đầu đoạn trùng nhau nhờ một nguồn độc lập bao phủ toàn sân.':'Mỗi xe đã biết xanh hạ giới hạn trên đi một điểm phần trăm. Mỗi xe đã biết đỏ nâng giới hạn dưới một điểm phần trăm.','Vạch nâu nối các tỷ lệ thấp nhất và cao nhất tương thích, theo bước một điểm phần trăm. Đoạn ấy không gán xác suất cho từng khả năng.'];
});

})();

;(()=>{
// Sáu trạm xe. Mỗi chấm là một lượt đã xác nhận. Đường giữ nguyên thứ tự địa chỉ.
const cong=['An','Bình','Chi','Dũng','Em','Giang'],coLuot=d=>d.filter(x=>x>0).length;
function xe(d,ten='Xe sách',bien=false){
 const x=i=>55+90*i;
 return svg(165,
  tx(16,22,ten,ink,15,'start',650)+tx(540,22,'Mỗi chấm là một lượt',sub,14,'end')+
  L(20,101,540,101,sub,2)+times(6,i=>{
   const v=d[i],c=v?mint:red,t=x(i);
   return path('M'+(t-25)+' 91 L'+(t-25)+' 62 L'+t+' 48 L'+(t+25)+' 62 L'+(t+25)+' 91 Z',c,1.7)+
    (v?times(v,j=>dot(t-10.5+(j%3)*10.5,68+Math.floor(j/3)*13,4,c)):tx(t,80,'0',c,19))+
    dot(t,101,6,c)+tx(t,127,cong[i],c,16,'middle',650)+
    small(t,151,bien?(v?'Đã ghé':'Chưa ghé'):v+' lượt',ink);
  }),ten+'. '+d.map((v,i)=>cong[i]+' '+v+' lượt').join(', '));
}
covers[68]=()=>xe([4,4,4,0,0,0],'Sáu trường · mười hai lượt');
M(68,1,'chuyen-xe','Mười hai dấu trên lịch','Giữ mười hai lượt nhưng chuyển dần một số dấu từ ba trường đầu sang ba trường sau. Khi nào cả sáu trường đều có lượt?',({s})=>{
 const k=s.k??0,d=[4,4,4,0,0,0];for(let i=0;i<k;i++){d[i%3]--;d[i%3+3]++}
 const c=coLuot(d);
 return [range('k','Lượt đã chuyển',k,0,6),xe(d,'Bản tin của thư viện'),st(['Tổng lượt',sum(d)],['Có lượt',c+'/6'],['Chưa có lượt',6-c,red]),k===0?'Ba trường cuối có tên trong lịch, chưa có dấu xe ghé.':k<3?'Mỗi lượt vừa chuyển đưa xe đến thêm một trường.':k===3?'Cả sáu trường vừa có mặt dù mỗi trường đầu còn ba lượt và mỗi trường sau mới có một.':'Sáu trường vẫn có mặt. Hãy xem số lượt từng trường đã đều chưa.']
})
M(68,2,'cot-va-dau','Thêm một lượt vào đâu?','Bắt đầu từ lịch Chiều. So việc quay lại An với việc ghé Dũng. Đếm cả số lượt lẫn số nơi.',({a,pick})=>{
 const d=[4,4,4,0,0,0];if(a)d[a===1?0:3]++;
 return [pick(['Giữ nguyên','Thêm ở An','Thêm ở Dũng']),xe(d,'Xem theo từng nơi',true),st(['Lượt mỗi trường',nf(sum(d)/6,2)],['Có lượt',coLuot(d)+'/6']),['Bốn lần đến cùng một nơi vẫn chỉ giúp xác nhận một nơi.','Tổng lên mười ba. An đã có mặt từ đầu nên số trường được ghé không tăng.','Tổng cũng mười ba. Dũng đổi từ chưa có lượt thành đã ghé nên bề rộng tăng.'][a],'Mức bình quân hiển thị đến hai chữ số sau dấu phẩy. Một trường có chấm được tính một lần ở chỉ số bên phải.']
})
M(68,3,'hai-to','Tám hay bốn, ở giữa là sáu?','Mỗi cột ứng với một phần khả năng ngang nhau của tháng. Dịch dần các phần sang kiểu X làm tám lượt.',({s})=>{
 const k=s.k??2,x=seq(4).map(i=>i<=k?8:4),y=x.map(v=>12-v);
 return [range('k','Số phần có tám lượt ở X',k,0,4),rr([['Khả năng',seq(4),sky],['Tổ X',x,gold],['Tổ Y',y,mint]],'Bốn phần ngang nhau. Lượt X '+x.join(', ')+'. Lượt Y '+y.join(', ')),st(['Kỳ vọng X',avg(x)],['Kỳ vọng Y',avg(y)],['Tổng tháng',12]),k===2?'Hai kiểu tháng được tính ngang nhau. Sáu là giá trị trung bình, không có cột nào ghi sáu.':k===0||k===4?'Chỉ còn một kiểu tháng có thể xuất hiện, kỳ vọng trùng số lượt trong từng cột.':'Có một kiểu tháng dễ gặp gấp ba kiểu kia. Mỗi phần ứng với một phần tư trọng số.']
})
M(68,4,'ngay-hoi','Mười hai lượt ở mấy ngày?','Đếm các ô ngày có dấu rồi đếm tổng số lần được ghi. Một dấu chỉ một lượt trong ngày ấy.',({a,pick})=>{
 const days=[1,2,3,4,6][a],per=12/days;
 const g=svg(202,times(6,i=>{
  let x=14+i*90,m=i<days,c=m?mint:sub;
  return box(x,14,82,169,c,7,.09)+small(x+41,38,'Ngày '+(i+1),c)+
  (m?times(per,j=>dot(x+20+(j%3)*21,61+Math.floor(j/3)*21,6,c)):L(x+28,90,x+54,90,c,2))+
  tx(x+41,164,(m?per:0)+' lượt',ink,16);
 }),days+' ngày có lượt. Mỗi ngày có lượt ghi '+per+' lần.');
 return [pick(['1 ngày','2 ngày','3 ngày','4 ngày','6 ngày']),g,st(['Lượt',12],['Ngày có lượt',days],['Lượt mỗi ngày có xe',per]),'Có '+days+' ngày được ghi nhận xe đến. Không thể tự coi mười hai lượt là mười hai ngày có điều kiện độc lập.']
})
M(68,5,'so-chuyen','Hai mẫu số trên một lịch','Mỗi hàng là một chuyến. Một dấu chấm có nghĩa xe ghé một cổng, không có thông tin tên trường. Đổi số lượt trong ba chuyến.',({a,pick})=>{
 const v=[[3,4,5],[3,3,3],[4,4,4],[5,3,4]][a],n=sum(v);
 return [pick(['3 rồi 4 rồi 5','Cùng 3','Cùng 4','5 rồi 3 rồi 4']),svg(162,v.map((y,i)=>{
 const t=30+50*i;return tx(20,t+6,'Chuyến '+(i+1),ink,16,'start')+L(125,t,448,t,line,3)+times(y,j=>dot(145+69*j,t,10,[gold,mint,sky][i]))+tx(534,t+6,y+' lượt',ink,16,'end')
 }).join(''),'Theo chuyến '+v.join(', ')+' lượt, danh sách có sáu trường.'),st(['Tổng lượt',n],['Lượt mỗi chuyến',nf(n/3)],['Lượt mỗi trường',nf(n/6)]),a===1?'Một chuyến có ba lượt. Chia chín lượt cho sáu trường được một lượt rưỡi tính bình quân.':'Mười hai lượt chia ba chuyến và chia sáu trường cho hai bình quân khác nhau. Chưa thể đếm số trường có lượt nếu thiếu tên ở từng chấm.']
})
M(68,6,'can-duoi','Hai trường có thể nhận hết không?','Chỉ biết tổng mười hai lượt và một mức tối đa cho mỗi trường. Quan sát cách dồn lượt vào ít trường nhất.',({s})=>{
 const k=s.k??4,d=seq(6,0).map(i=>Math.min(k,Math.max(0,12-i*k))),m=coLuot(d);
 return [range('k','Tối đa mỗi trường',k,2,12,1,' lượt'),pan([['Lượt',d,12,gold,{lab:cong}]]),st(['Ít nhất',m+' trường'],['Nhiều nhất','6 trường'],['Tổng',sum(d)]),'Dùng '+(m-1)+' trường thì chỉ chứa được '+(m-1)*k+' lượt ở mức tối đa này. Hình đưa ra cách thực hiện với '+m+' trường.','Muốn đạt đầu kia, chia mỗi trường hai lượt. Cách ấy hợp lệ ở mọi mức trên thanh trượt. Số trường ít nhất không xác định tên các trường ấy.']
})
M(68,7,'hai-phieu','Hai trường cuối','Dũng đã xác nhận không có lượt. Khi biết tổng là mười hai mới có ba lượt cần chia. Nếu chưa có tổng, số trường đã ghé nằm đâu?',({a,pick})=>{
 const d=[4,3,2,0,...(a<2?[null,null]:[a-2,5-a])],lo=[3,4,4,5,5,4][a];
 return [pick(['Thiếu tổng','Tổng 12','Em 0','Em 1','Em 2','Em 3']),rr([['Trường',cong,sky],['Lượt',d,x=>x?mint:red],['Phiếu',d.map(x=>x==null?'Thiếu':x?'Có lượt':'Có số 0'),(_,i)=>d[i]==null?gold:ink]],'Theo sáu trường, số lượt '+d.map(v=>v??'chưa biết').join(', ')+'. '+(a?'Tổng 12.':'Thiếu tổng.')),st(['Tổng lượt',a?12:'Chưa biết'],['Ít nhất',lo],['Nhiều nhất',a<2?5:lo]),a<2?['Hai nơi đều chưa gửi phiếu, chưa có tổng để buộc một nơi phải có lượt.','Tổng trừ chín còn ba lượt. Cả hai số 0 là bất khả thi nhưng chưa biết có một hay hai trường có thêm lượt.'][a]:'Phiếu giả định của Em và tổng đã biết xác định được Giang có '+(5-a)+' lượt. Số 0 xác nhận không có lượt, khác ô thiếu phiếu.']
})
M(68,8,'doi-ky-vong','Chọn được số 1,5 ở lịch nào?','Mỗi ô được chọn với cùng khả năng, số trong ô là số trường còn trống. Hãy so cả phần ở giữa lẫn mức kỳ vọng.',({a,pick})=>{
 const d=[[0,1,2,3],[0,0,3,3],[1,1,2,2]][a],mid=d.filter(x=>x===1||x===2).length;
 return [pick(['Bốn mức','Hai đầu','Hai mức giữa']),svg(174,tx(280,25,'Số trường không có lượt trong tuần',ink,16)+d.map((z,i)=>chit(21+132*i,46,121,78,z,z===1||z===2?mint:gold,.16,31)+small(81+132*i,151,'1/4 khả năng')).join(''),d.join(', ')+' trường, mỗi ô có một phần tư khả năng.'),st(['Kỳ vọng',nf(avg(d))],['Vào mức 1 hoặc 2',mid+'/4']),['Hai trong bốn lịch nằm ở giữa, dù không lịch nào ghi một trường rưỡi.','Đã mất cả hai giá trị giữa mà mức bình quân vẫn không đổi.','Lúc này chắc chắn thấy một trong hai mức giữa. Kỳ vọng vẫn chỉ là một trường rưỡi.'][a]]
})
M(68,9,'ban-do','Giữ số ô, trả lại địa chỉ','Ba số 0 có thể đứng sát nhau hoặc tách rời. Tìm đoạn liên tục dài nhất chưa có xe.',({a,pick})=>{
 const d=[[4,4,4,0,0,0],[4,0,4,0,4,0],[0,0,4,4,4,0],[0,4,0,0,4,4]][a];
 const m=Math.max(...d.join('').split('4').map(s=>s.length));
 return [pick(['Cuối tuyến','Xen kẽ','Hai đầu','Tách đoạn']),xe(d,'Theo đường thẳng'),st(['Số trường trống',6-coLuot(d)],['Dài nhất',m+' trường']),['Đoạn cuối gồm Dũng, Em và Giang.','Không có cặp trường kề nhau nào cùng trống.','Không nối hai đầu. An và Bình đứng cạnh nhau, Giang nằm tách ở cuối tuyến.','Chi và Dũng cùng trống. Vẫn có một số 0 khác ở An.'][a]]
})
M(68,10,'pham-vi','Có đủ năm tên trên cả hai tờ?','Mỗi tờ có năm trường, mọi trường ghi trên tờ đều có lượt. Giữ tờ A thiếu Giang, đổi tên nằm ngoài tờ B. Hai tờ nói về cùng một tháng.',({s})=>{
 const k=(s.k??1)-1,mask=j=>seq(6,0).map(i=>i===j?'Vắng':'Có'),n=k===5?5:4;
 return [range('k','Thứ tự trường vắng bên B',k+1,1,6),rr([['Tên',cong,sky],['Tờ A',mask(5),z=>z==='Vắng'?red:mint],['Tờ B',mask(k),z=>z==='Vắng'?red:mint],['Cả hai',cong.map((_,i)=>i!==5&&i!==k?'Chung':'—'),gold]],'Tờ A vắng Giang. Tờ B vắng '+cong[k]+'. '+n+' trường chung.'),st(['Bỏ bên B',cong[k]],['Tên chung',n],['Có ghi ở ít nhất một tờ',10-n]),k===5?'Chỉ chắc chắn năm trường có lượt. Trường Giang không nằm trên tờ nào nên trạng thái còn bỏ ngỏ.':'Hai tờ có đúng bốn tên chung. Nếu tin cả hai tờ, ta có thể xác nhận cả sáu nhờ giữ từng tên và cùng mốc thời gian.']
})

})();

;(()=>{
// Một phong bì là một chuyến trong sổ đầu. Giữ liên hệ trường, lớp, chuyến khi đổi đơn vị đếm.
const anh=[3,1,2,2],ma=['C1','C2','C3','C4'],truong=['An','An','An','Bình'];
function tui69(giu,chon=false){
 return svg(172,times(4,i=>{
  let x=12+136*i,c=giu.includes(i)?(i===3?gold:mint):sub;
  return box(x,13,125,149,c,7,giu.includes(i)?.11:.05)+
   tx(x+62,38,truong[i]+' · '+ma[i],c,16,'middle',650)+
   box(x+11,58,103,61,c,4,.23)+path('M'+(x+12)+' 60l50 34 51-34',c,1.75)+
   times(anh[i],j=>box(x+17+31*j,96,26,28,c,3,.9)+dot(x+30+31*j,105,4,deep)+L(x+22+31*j,116,x+37+31*j,116,deep,2))+
   tx(x+62,148,giu.includes(i)?(chon?'Đã kiểm':'Giữ '+anh[i]+' ảnh'):(chon?'Chưa mở':'Đã bỏ'),c,15)+
   (!chon&&!giu.includes(i)?L(x+10,128,x+114,49,red,3):'');
 }).toString(),ma.map((q,i)=>q+' có '+anh[i]+' ảnh, '+(giu.includes(i)?chon?'đã kiểm':'giữ lại':chon?'chưa mở':'đã bỏ')).join('. '))
}
covers[69]=()=>tui69([0,1,2,3]);
M(69,1,'bo-dong','Tấm ảnh duy nhất của chuyến trưa','Thử giữ đúng một bìa cho mỗi trường. Hai cách giữ có làm mất cùng số ảnh không?',({a,pick})=>{
 let g=[[0,1,2,3],[0,3],[2,3],[1,3]][a],v=sum(g.map(i=>anh[i]));
 return [pick(['Đủ bìa','Bìa đầu','Bìa cuối','Giữ chuyến trưa']),tui69(g),st(['Trường',2],['Chuyến còn',g.length],['Ảnh còn',v]),a?'Vẫn đủ tên hai trường nhưng mất '+(8-v)+' ảnh. '+(g.includes(1)?'C2 vẫn còn vì được giữ riêng.':'Không tìm lại được ảnh của C2 ở đây.'):'Mỗi hình vuông nhỏ trên bìa là một tấm ảnh. An có ba bìa nhưng chỉ là một trường.']
})
function lien69(a){
 const cong=[['An','Bình'],['Mầm','Lá','Chồi'],ma];
 const py=[[108,220],[64,150,220],[44,108,167,226]],px=[90,280,470],mau=[gold,mint,sky];
 let body=['Trường','Lớp','Chuyến'].map((k,i)=>tx(px[i],20,k,i===a?mau[i]:sub,15,'middle',650)).join('');
 for(const [i,j,z] of [[0,0,0],[0,0,1],[0,1,2],[1,0,0],[1,0,1],[1,1,2],[1,2,3]]){
  body+=L(px[i]+54,py[i][j],px[i+1]-54,py[i+1][z],a===i||a===i+1?mau[a]:line,1.9)
 }
 for(let i=0;i<3;i++)for(let j=0;j<cong[i].length;j++)body+=chit(px[i]-53,py[i][j]-17,106,34,cong[i][j],a===i?mau[i]:ink,a===i?.24:.065,16);
 return svg(262,body,'An có Mầm dự C1, C2 và Lá dự C3. Bình có Chồi dự C4. Đang đếm '+['trường','lớp','chuyến'][a]+'.')
}
M(69,2,'ba-cot','Đi theo đường nối từ C2','Mỗi đường chỉ một liên hệ. Giữ nguyên sơ đồ, đổi cột cần đếm. Có bao nhiêu chuyến quay về chung lớp với C2?',({a,pick})=>[pick(['Trường','Lớp','Chuyến']),lien69(a),st(['Đếm theo',['Trường','Lớp','Chuyến'][a]],['Số đơn vị',a+2],['Riêng An',a+1]),['An và Bình đều xuất hiện một lần ở cột đầu, dù số đường đi ra khác nhau.','C1 và C2 cùng về lớp Mầm. C3 cùng trường nhưng qua lớp Lá.','Bốn tên lần lượt ghi bốn chuyến. Nếu muốn tìm số lớp, hãy lần ngược tới ba ô giữa.'][a],'Trong một báo cáo, hãy tìm tên của lớp thông tin đứng trên con số. Nhiều lần ghi có thể dẫn tới cùng một hồ sơ mẫu, như hai chuyến cùng lớp ở đây.'])
M(69,3,'mo-bi','Đã có bìa, đã thấy bên trong chưa?','Mở lần lượt C1, C4, C3 rồi C2. Mỗi lần mở xác nhận ảnh khớp với bìa. Đến bước nào bạn ký được cho cả tám?',({s})=>{
 const k=s.k??3,g=[0,3,2,1].slice(0,k),v=sum(g.map(i=>anh[i]));
 return [range('k','Bìa đã mở',k,0,4),tui69(g,true),st(['Ảnh được kê',8],['Ảnh đã kiểm',v],['Còn phải kiểm',8-v]),k===4?'Tám ảnh đều đã được xác nhận. Đây là thêm một bằng chứng ngoài số ghi sẵn trên bìa.':'Số tấm vẽ trên từng bìa dựa vào bản kê. Còn '+(4-k)+' bìa cần đối chiếu, chưa thể dựa vào hình trên bìa để xác nhận nội dung.']
})
M(69,4,'trung-ten','Hai tờ trưng bày có gì chung?','Mỗi danh sách có ba chuyến. Kéo để đổi số chuyến đã xác minh cùng xuất hiện ở hai nơi.',({s})=>{
 const k=s.k??2,ls=seq(3-k).map(x=>'C'+x),ch=seq(k,4-k).map(x=>'C'+x),rs=seq(3-k,4).map(x=>'C'+x);
 const show=(x,d,c)=>d.length?d.map((v,j)=>chit(x-35,91-(d.length-1)*24+j*48,70,35,v,c)).join(''):tx(x,116,'—',sub);
 return [range('k','Chuyến chung',k,0,3),svg(226,
  box(18,12,332,198,gold,44,.105)+box(210,12,332,198,mint,44,.125)+
  tx(114,38,'Riêng trường',gold)+tx(280,38,'Cả hai',ink)+tx(443,38,'Riêng thư viện',mint)+
  show(114,ls,gold)+show(280,ch,sky)+show(444,rs,mint),
  'Riêng trường '+ls.length+', chung '+k+', riêng thư viện '+rs.length+' chuyến.'),st(['Dòng hai tờ',6],['Chung',k],['Chuyến khác nhau',6-k]),'Mỗi chuyến đặt ở vùng giữa có hai dòng trên giấy nhưng chỉ góp một vào tổng chuyến. Trừ '+k+' lượt tính thêm khỏi sáu dòng.']
})
M(69,5,'mo-nhieu-lan','Tên trong phiếu xem bìa','Mỗi chấm trên trục giờ là một lần mở. Thay lượt cuối rồi đếm mã khác nhau. Bảng này có đủ để đếm cả ngày chạy xe không?',({a,pick})=>{
 let d=['C1','C1','C3',ma[a]],v=uniq(d).length;
 return [pick(ma,'Chọn bìa được mở lần cuối'),svg(174,L(45,84,516,84,sub,2)+d.map((z,i)=>{
  let x=70+140*i,c=[gold,mint,sky,red][ma.indexOf(z)];
  return chit(x-42,20,84,36,z,c)+L(x,58,x,84,c,1.5)+dot(x,84,7,c)+small(x,118,(14+i)+' giờ')+small(x,149,'Lượt '+(i+1))
 }).join(''),'Bốn lượt xem bìa '+d.join(', ')),st(['Lần mở',d.length],['Mã riêng',v],['Lần xem thêm',4-v]),'Bốn lượt mở cho '+v+' mã riêng. Một chuyến có thể đã chạy mà bìa chưa được người nào chọn xem.']
})
M(69,6,'tui-anh','Tách bìa, giữ hai ảnh cùng chuyến','Trong ví dụ riêng này mỗi chuyến có đúng hai ảnh. Hãy đổi cách xếp hai tấm lúc đi và lúc về rồi đếm bìa.',({a,pick})=>{
 let h=times(4,i=>{
 const x=12+i*136,v=['Đi','Về'],c=[mint,gold,sky,red][i];
 return tx(x+63,28,ma[i],c,17,'middle',650)+times(a?2:1,j=>box(x+2+64*j,45,a?59:123,114,c,7,.14)+L(x+8+64*j,52,x+(a?55:119)+64*j,52,c,2.5))+times(2,j=>chit(x+10+61*j,77,45,48,v[j],c,.2,15));
 });
 return [pick(['Một bìa mỗi cặp','Mỗi ảnh một bìa']),svg(184,h,'Bốn cặp ảnh đi và về, '+(a?8:4)+' bìa.'),st(['Bìa',a?8:4],['Ảnh',8],['Chuyến',4]),'Số bìa là '+(a?8:4)+'. Hai ảnh dưới cùng mã vẫn có liên hệ, kể cả khi được đặt vào hai bìa riêng.']
})
M(69,7,'anh-tom-tat','Đổi ngay dòng bị che','Đổi số ảnh từng chuyến của An sao cho vẫn có sáu ảnh. Tờ tóm tắt của hai trường có phát hiện mọi thay đổi không?',({a,pick})=>{
 let d=[[3,1,2,2],[2,2,2,2],[1,3,2,2],[4,1,1,2]][a];
 return [pick(['Lịch gốc','Chia đều','Nhiều ở C2','Nhiều ở C1']),rr([['Chuyến',ma,sky],['Ảnh',d,(x,i)=>i===1?gold:mint],['Trường',['An','Bình'],ink],['Tổng',[sum(d.slice(0,3)),d[3]],mint]],'Chuyến của An có '+d.slice(0,3).join(', ')+' ảnh. Bình có hai ảnh.'),st(['C2',d[1]+' ảnh'],['An','6 ảnh'],['Cả hai','8 ảnh']),'C2 đang có '+d[1]+' ảnh. Mọi cách chia này khớp tờ tóm tắt hai trường. Cần xem theo chuyến nếu hỏi riêng tấm ảnh buổi trưa.']
})
M(69,8,'hai-tu','Hai nơi đã kiểm những gì?','Cả hai nơi đều giữ bìa C3 nhưng ban đầu chưa nơi nào mở nó. Dùng phiếu của mỗi nơi để đếm số lần mở và số chuyến được kiểm.',({a,pick})=>{
 let d=['Đã mở','Vắng',a===1||a===3?'Đã mở':'Giữ','Vắng'],e=['Vắng','Vắng',a===2||a===3?'Đã mở':'Giữ','Đã mở'];
 const col=v=>v==='Vắng'?sub:v==='Giữ'?gold:mint;
 return [pick(['Ban đầu','Trường mở C3','Thư viện mở C3','Cả hai mở C3']),rr([['Mã',ma,sky],['Trường',d,col],['Thư viện',e,col],['Đã kiểm',ma.map((_,i)=>d[i]==='Đã mở'||e[i]==='Đã mở'?'Có':'Chưa'),v=>v==='Có'?mint:sub]]),st(['Bìa đã mở',[...d,...e].filter(x=>x==='Đã mở').length],['Chuyến đã kiểm',a?3:2]),a===3?'Hai lần mở C3 cùng củng cố thông tin về một chuyến. Vẫn còn thiếu C2 ở cả hai tủ.':'Vắng nghĩa là không thấy bìa ở tủ này. Giữ nghĩa là có bìa nhưng chưa mở. Xem cả hai hàng trước khi kết luận theo chuyến.']
})
M(69,9,'sanh','Ba ảnh trong sảnh có đại diện cả ngày?','Sảnh chỉ trưng ba ảnh C1 của An. Đổi riêng số ảnh của Bình ở C4, giữ ba chuyến của An và một chuyến của Bình.',({s})=>{
 let k=s.k??2;
 return [range('k','Ảnh của C4',k,1,6),rings([6,6+k,'Ảnh của An'],[3,4,'Chuyến của An']),st(['An ở sảnh','3/3'],['An theo ảnh',pct(6/(6+k))],['An theo chuyến','75%']),k===2?'Hai vòng bằng nhau vì 6/8 và 3/4 cùng bằng 75%. Chỉ cần đổi C4 để thấy khác biệt.':'Tỷ lệ ảnh của An '+(k>2?'thấp':'cao')+' hơn tỷ lệ chuyến của An. Cả ba ảnh trong sảnh vẫn thuộc An, nên sảnh không phản ánh cơ cấu chuyến.']
})
M(69,10,'tui-va-to','Túi, ảnh và thẻ nhãn','Mở thêm từng túi từ trái sang phải. Hình vuông chỉ ảnh, phiếu dài có chữ T là thẻ nhãn. Từ túi nào ba cách đếm cho ba số khác nhau?',({s})=>{
 let k=s.k??3,anh=[1,2,2,1],the=[0,0,1,1],v=sum(anh.slice(0,k)),m=sum(the.slice(0,k));
 let g=times(4,i=>{
  const l=12+i*136;
  return box(l,18,125,169,i<k?sky:sub,8,i<k?.12:.04)+tx(l+62,44,['I','II','III','IV'][i],ink,16,'middle',650)+
   (i<k?times(anh[i],j=>chit(l+17+j*50,62,41,42,'Ảnh',mint,.2,14))+
   (the[i]?chit(l+17,115,92,31,'T',gold,.2,14):'')+
   small(l+62,172,(anh[i]+the[i])+' tờ',ink):tx(l+62,111,'Chưa tính',sub,15));
 });
 return [range('k','Số túi đã xem',k,1,4),svg(205,g,'Đã xem '+k+' túi có '+v+' ảnh và '+m+' thẻ.'),st(['Túi',k],['Ảnh',v],['Mọi tờ',v+m]),['Một túi, một ảnh, một tờ. Ba số giống nhau chưa chứng minh ba nhãn cùng nghĩa.','Túi II có hai ảnh, tách số ảnh khỏi số túi. Số tờ vẫn bằng số ảnh.','Túi III có thêm một thẻ nên cả ba cách đếm tách nhau.','Có bốn túi, sáu ảnh và tám tờ nếu tính cả hai thẻ nhãn.'][k-1],'Đọc báo cáo gốc cũng cần tách đơn vị gom thông tin khỏi các thành phần có vai trò khác nhau. Số liệu ở đây chỉ dành cho túi giấy.']
})
M(69,11,'binh-quan','Tổng ảnh tăng, bình quân đi đâu?','Đợt trước có tám ảnh và bốn chuyến. Đợt mới luôn có mười hai ảnh. Thay số chuyến rồi so chiều thay đổi.',({s})=>{
 let k=s.k??4,m=12/k;
 return [range('k','Chuyến đợt mới',k,3,8),svg(192,note('Số ảnh tính bình quân mỗi chuyến')+
  [2,m].map((v,i)=>tx(20,77+i*53,i?'Sau':'Trước',ink,16,'start')+box(100,55+i*53,360,32,line,4,.25)+box(100,55+i*53,90*v,32,i?mint:gold,4,.88)+tx(536,77+i*53,nf(v),ink,16,'end')).join('')+
  times(5,i=>small(100+i*90,172,i)),'Trước 2. Sau '+nf(m)+' ảnh mỗi chuyến.'),st(['Ảnh thêm',4],['Chuyến mới',k],['Bình quân sau',nf(m)]),m===2?'Ảnh và số chuyến đều tăng một nửa. Hai bình quân trùng nhau.':'Số ảnh mỗi chuyến '+(m>2?'tăng':'giảm')+' so với hai lúc đầu. Nhãn hiển thị tới hai chữ số thập phân.']
})

})();

;(()=>{
// Mọi số là ví dụ thư mời. Năm hàng gồm mười người, mỗi dấu là một phiếu đọc riêng.
function hop70(k){
 let body=times(50,i=>{
  let x=12+(i%10)*32,y=10+Math.floor(i/10)*30,c=i<k?mint:sub;
  return box(x,y,26,23,c,4,.2)+(i<k?path('M'+(x+5)+' '+(y+11)+'l6 6 11 -12',c,2.5):L(x+7,y+11,x+19,y+11,c,1.8))
 })+tx(441,36,'Đã bàn giao',gold,16)+tx(441,71,50,ink,27,'middle',650)+
 L(351,84,531,84,line)+tx(441,109,'Đã có phiếu đọc',mint,16)+tx(441,143,k,ink,27,'middle',650);
 return svg(165,body,'Đã bàn giao 50 phong bì cho 50 hòm. Có '+k+' phiếu đọc, '+(50-k)+' vị trí chưa có phiếu.')
}
covers[70]=()=>hop70(36);
M(70,1,'nam-muoi','Đã có phiếu ở cả năm lớp chưa?','Một hàng ứng với một lớp mười người. Hình đặt các phiếu lần lượt vào các lớp từ trên xuống. Mỗi người đã được chuyển một thư.',({s})=>{
 const k=s.k??36;
 return [range('k','Phiếu đọc được xếp lên bảng',k,30,50),hop70(k),st(['Chưa có phiếu',50-k],['Lớp có phiếu',Math.ceil(k/10)],['Tỷ lệ',2*k+'%']),k<=40?'Có thể chưa có ai lớp cuối xác nhận. Cách xếp này là một ví dụ hợp lệ.':'Hơn bốn mươi phiếu khác người thì cả năm lớp đều phải có ít nhất một. Bốn lớp chỉ có bốn mươi chỗ.','Ô có dấu gạch là chưa có phiếu. Người ấy vẫn có thể đã đọc. Số lớp có phiếu trong hình phụ thuộc cách đặt tên cho từng phiếu.']
})
M(70,2,'moc-ghi','Hai cột ngày và một ngày chốt','Hai người được ghi vào sổ ở ngày 2 và 8, cùng được công bố ngày 10. Dời vạch chốt và đếm dấu ở từng hàng đến hết ngày ấy.',({s})=>{
 const k=s.k??6,xx=i=>102+i*37;
 return [range('k','Đến hết ngày',k,1,11),svg(208,
  box(99,13,xx(k)-84,148,sky,5,.08)+L(xx(k)+15,12,xx(k)+15,160,sky,2,'4 4')+
  times(2,i=>{
   let y=47+70*i;
   return tx(85,y+6,i?'Công bố':'Ghi sổ',sub,16,'end')+L(xx(1)-18,y,xx(11)+19,y,line,2)+
    (i?[10,10]:[2,8]).map((d,j)=>dot(xx(d),y+(i?(j?14:-14):0),8,d<=k?mint:sub)+tx(xx(d),y+(i?(j?38:-27):-16),j?'B':'A',ink,14)).join('')
  })+times(11,i=>small(xx(i+1),190,i+1,i+1<=k?mint:sub)),'Chốt ngày '+k+'. Ghi sổ ngày 2 và 8, công bố hai tên ngày 10.'),st(['Đã ghi',+(k>=2)+ +(k>=8)],['Đã công bố',k>=10?2:0]),'Tính sự kiện xảy ra cả trong ngày chốt. '+(k<2?'Chưa phát sinh sự kiện nào.':k<10?'Có tên trong sổ mà chưa ai được công bố.':'Hai số tích lũy bằng nhau dù từng ngày ghi và ngày công bố khác nhau.')]
})
M(70,3,'doi-ten','Theo dây từ lượt sang người','Mỗi dòng trên là một dấu bàn giao. Quan sát lần lặp ở A rồi đổi riêng X thành E. Hãy tìm các thẻ kế hoạch chưa có dây nối.',({a,pick})=>{
 const log=['AABCDX','AABCDE','FABCDX','FABCDE'][a].split(''),need='ABCDEFX'.split(''),m=uniq(log),hit=m.filter(v=>v!=='X');
 let label=['Lượt','Tên'],g=svg(214,tx(17,39,label[0],sub,15,'start')+tx(17,160,label[1],sub,15,'start')+
  log.map((v,i)=>L(104+80*i,54,96+70*need.indexOf(v),137,v==='X'?red:v==='A'?gold:mint,2)).join('')+
  log.map((v,i)=>chit(81+80*i,18,46,36,v,v==='X'?red:ink)).join('')+
  need.map((v,i)=>chit(72+70*i,137,48,36,v,m.includes(v)&&i!==6?mint:sub)+small(96+70*i,198,i===6?'Ngoài':hit.includes(v)?'Có':'Thiếu',i===6?red:hit.includes(v)?mint:gold)).join(''),
  'Sổ '+log.join(', ')+'. Cần A đến F. Có '+hit.length+' tên đã khớp.');
 return [pick(['Lặp và lạ','Sửa X','Sửa lượt lặp','Sửa cả hai']),g,st(['Lượt lặp',6-m.length],['Tên ngoài',+m.includes('X')],['Tên thiếu',6-hit.length]),'Sáu lượt này khớp '+hit.length+' người. '+(hit.length===6?'Từng tên đích đã có dây nối riêng.':'Tên thiếu là '+need.slice(0,6).filter(x=>!hit.includes(x)).join(', ')+'.')]
})
M(70,4,'moi-thu','Mỗi thư ngang nhau hay mỗi nhóm ngang nhau?','Giữ mười thư. Một thư ngắn có 30 chữ, một thư dài có 80 chữ. Thay số thư ngắn và so hai cách tính trung bình.',({s})=>{
 const k=s.k??2,v=80-5*k;
 return [range('k','Số thư ngắn',k,1,9),pan([['Chữ',seq(10,0).map(i=>i<k?30:80),80,seq(10,0).map(i=>i<k?gold:mint),{h:76}]]),st(['Theo từng thư',v],['Theo hai nhóm',55],['Chênh lệch',sign(v-55)]),k===5?'Hai nhóm bằng nhau về số thư nên trùng trọng số.':'Nhóm thư '+(k>5?'ngắn':'dài')+' có nhiều thư hơn. Cho mỗi thư trọng số như nhau kéo bình quân về phía nhóm đông.']
})
M(70,5,'hai-mau','Tỷ lệ đi xuống dù không mất phiếu','Bắt đầu với 50 lượt, 49 người được chuyển và 36 phiếu. Thêm đúng một lượt. Chọn người đã có lượt hoặc người còn thiếu.',({a,pick})=>{
 const den=[49,49,50,50][a],r=a===3?37:36;
 return [pick(['Ban đầu','Lặp một người','Bù tên thiếu','Bù và có phiếu']),svg(214,ring(139,72,51,r,den,'Trong nhóm đã chuyển',gold)+ring(418,72,51,r,50,'Trong danh sách mời',mint)+tx(280,195,(a?51:50)+' lượt · '+((a?51:50)-den)+' lượt lặp thêm',ink,16),'Đã gửi '+(a?51:50)+' lượt. Hai tỷ lệ là '+r+' trên '+den+' và '+r+' trên 50.'),st(['Lượt chuyển',a?51:50],['Trong nhóm',pct(r/den,2)],['Toàn nhóm',pct(r/50,2)]),['Hai mẫu số chênh nhau một người.','Thêm lần chuyển vào hòm có sẵn không tăng số người được chuyển.','36 phiếu trên 50 người thấp hơn 36 trên 49. Không có ai rút phiếu.','Thêm đúng một phiếu nữa. Cả hai mẫu số đều là 50 người.'][a]]
})
const pt70=(e,f)=>pct((2+e)/(3+e+f),2);
M(70,6,'buoi-hoc','Thẻ nào được tính vào nhóm sáng?','E có phiếu, F chưa có. Thử đặt nhãn buổi cho từng người. Giữ ba người chắc chắn dự sáng và một người dự chiều.',({a,b,pick,other})=>{
 const e=+a,g=+b,L=[1,1,1,0,e,g],R=[1,0,1,1,1,0];
 return [pick(['E chiều','E sáng'],'Thẻ E')+other(['F chiều','F sáng'],'Thẻ F'),
  rr([['Thẻ','ABCDEF'.split(''),ink],['Buổi',L.map(z=>z?'Sáng':'Chiều'),(_,i)=>L[i]?mint:sub],['Phiếu',R.map(z=>z?'Có':'Chưa'),(_,i)=>R[i]?gold:sub],['Tính vào',L.map((z,i)=>z?R[i]?'Cả hai':'Mẫu':'—'),sky]],'Buổi sáng gồm '+L.reduce((l,v,i)=>l+(v?'ABCDEF'[i]:''),'')+'. Tỷ lệ có phiếu '+pt70(e,g)),
  st(['Người sáng',sum(L)],['Phiếu sáng',2+e],['Tỷ lệ',pt70(e,g)]),'Hàng cuối cho biết đóng góp vào tử và mẫu. Dấu gạch là người nằm ngoài nhóm sáng. E và F thay đổi tử số theo hai cách khác nhau.']
})
M(70,7,'dung-nguoi','Hai đầu còn đó, những gì đã mất?','Bốn cách điền nhãn theo thứ tự không thêm, chỉ E, chỉ F hoặc cả hai. Xem điều gì xảy ra khi biết số người dự sáng.',({a,pick})=>{
 const den=[3,4,4,5],p=[2/3,.75,.5,.6],keep=den.map(t=>!a||a+2===t),z=p.filter((v,i)=>keep[i]);
 const names=['Không thêm','Chỉ E','Chỉ F','Cả hai'];
 return [pick(['Chưa rõ','3 người','4 người','5 người']),svg(232,
  L(77,173,535,173,line,1.5)+[0,50,100].map(k=>small(59,178-k*1.38,k+'%',sub,'end')+L(77,173-k*1.38,535,173-k*1.38,line,1,'3 4')).join('')+
  p.map((m,i)=>{let x=131+113*i;return (keep[i]?bar(x-27,173,54,138,m,i===1||i===2?mint:gold)+tx(x,163-m*138,pct(m,1),ink,15):small(x,124,'Loại'))+small(x,201,names[i])}).join(''),z.map(v=>pct(v,1)).join(', ')+' phù hợp.'),
  st(['Còn lại',z.length],['Thấp nhất',pct(Math.min(...z),1)],['Cao nhất',pct(Math.max(...z),1)]),a===2?'Chỉ còn 50% và 75%. Hai đầu cũ vẫn giữ nhưng 60% đã không còn khả năng.':'Đối chiếu số người từng phương án với điều đã biết, không tự chọn một cột thay cho tất cả.']
})
M(70,8,'thieu-o','Không thấy buổi của E ở chỗ nào?','Đọc một mẩu danh sách có cột Tên, Buổi và Phiếu. Thử che cả cột, bỏ một dòng, để một ô thiếu hoặc ghi rõ không áp dụng.',({a,pick})=>{
 const ds=[['Tên','Buổi','Phiếu'],['A','Sáng','Có'],['E',a===3?'Không áp dụng':'?', 'Có'],['F','Chiều','Chưa']].filter((r,i)=>a!==1||i!==2).map(r=>a===0?[r[0],r[2]]:r);
 const body=svg(ds.length*48+26,ds.map((r,i)=>r.map((z,j)=>chit(16+j*528/r.length,12+48*i,528/r.length-6,38,z,i?['?','Không áp dụng'].includes(z)?gold:ink:sky,i?.08:.21,15)).join('')).join(''),ds.map(r=>r.join(', ')).join('. '));
 return [pick(['Thiếu cột','Thiếu dòng E','Thiếu giá trị','Không áp dụng']),body,st(['Dòng người',ds.length-1],['Cột',ds[0].length],['Buổi của E',['Thiếu cột','Vắng E','Chưa biết','Không áp dụng'][a]]),['Có E nhưng mọi tên đều thiếu cột cho biết buổi.','Không có hàng E trong mảnh này. Cần biết phạm vi trước khi gọi là thiếu sót.','Cột Buổi có ở đây, còn giá trị của E chưa rõ.','Quy ước riêng cho khách chỉ nhận tài liệu. E nằm ngoài cả hai buổi.'][a]]
})
M(70,9,'nhan-ngay','Nhãn Ngày có ba địa chỉ','Mở các nhánh thông tin của A và B. Tìm tất cả ngày có nghĩa là thư mời, rồi xét sự khác nhau giữa ít nhất một và tất cả.',({a,pick})=>{
 const names=['A','B'],ngay=[['2','5','8'],['4','8']],mau=(i,j)=>!a?sky:a===1?j?sub:gold:!j?sub:a===2?mint:ngay[i][j]==='8'?gold:sub;
 let v=names.map((name,i)=>{
  const x=14+i*276;
  return box(x,9,255,241,sky,10,.05)+tx(x+127,35,'Phiếu '+name,ink,17,'middle',650)+
   L(x+30,53,x+30,160,line,2)+L(x+30,71,x+60,71,sub,1.4)+L(x+30,160,x+60,160,sub,1.4)+
   tx(x+62,76,'Đăng ký',sub,15,'start')+tx(x+62,165,'Thư mời',sub,15,'start')+
   chit(x+61,88,126,36,'Ngày '+ngay[i][0],mau(i,0))+
   ngay[i].slice(1).map((d,j)=>chit(x+40+102*j,184,93,39,'Ngày '+d,mau(i,j+1))).join('')
 }).join('');
 return [pick(['Đủ nhánh','Đăng ký','Thư mời','Thư ngày 8']),svg(262,v,'A đăng ký ngày 2, thư ngày 5 và 8. B đăng ký ngày 4, thư ngày 8. Nhấn mạnh '+['tất cả','đăng ký','thư','thư ngày 8'][a]),st(['Người',2],['Nhãn được nhấn',[5,2,3,2][a]]),['Có năm nhãn ngày cho hai người. Chỉ đọc tên nhãn chưa đủ để chọn.','Hai ngày đăng ký là ngày 2 và 4.','A có hai lượt, B có một. Hỏi số người có thư thì dùng hai tên.','Cả A và B có thư ngày 8. Chỉ B có mọi thư vào đúng ngày đó.'][a]]
})
M(70,10,'mot-ten-la','Năm mươi tên, vẫn còn chỗ cho nhầm lẫn','Có 51 lượt tới 50 hòm riêng. 36 người trong danh sách đã ký nhận đọc. Giữ 36 người ấy, thử thay một số hòm còn lại bằng tên ngoài danh sách.',({s})=>{
 let k=s.k??1,h=50-k;
 const hang=(y,t,d,c)=>tx(101,y+5,t,ink,15,'end')+times(50,i=>box(114+i*8.5,y-15,7,30,c(i),1,i<d?1:.16));
 return [range('k','Tên ngoài danh sách',k,0,14),svg(217,
   tx(326,24,'Mỗi vạch là một hòm riêng',sub,15)+hang(58,'Trên bìa',50,i=>i<h?mint:red)+hang(111,'Đúng tên',h,()=>mint)+hang(164,'Có phiếu',36,()=>gold)+
   small(321,203,'Hàng đầu có '+k+' hòm ngoài danh sách',red),
   '50 hòm, '+h+' thuộc nhóm dự kiến, 36 xác nhận đọc.'),st(['Lượt chuyển',51],['Tên khớp',h],['Tên còn thiếu',50-h]),k?'Có '+k+' tên cần mời bị vắng. Điều này phù hợp với 36 người đã ký vì nhóm đúng tên có ít nhất 36 người.':'Đủ 50 tên đúng, vẫn thiếu xác nhận đọc của 14 người.','Thanh trượt dừng ở 14 vì có 36 tên đã xác nhận đúng nhóm và mọi phiếu trong ví dụ này gắn với hòm đã được chuyển.']
})

})();

;(()=>{
// Một ô là mười cảnh. Hiện rõ lượt lưu thứ hai bằng dây nối giữa hai tủ.
function tu71(k) {
 return svg(206,tx(284,25,'Mỗi số ứng với một nhóm mười cảnh',ink,16)+
  times(10,i=>{
   const x=97+44*i,a=i<5+k,b=i>=5-k,ma=a&&b?gold:a?mint:sky;
   return (a&&b?L(x+19,83,x+19,125,gold,2.1):'')+
    (a?chit(x,50,38,33,i+1,ma):box(x,50,38,33,sub,4,.08))+(b?chit(x,125,38,33,i+1,ma):box(x,125,38,33,sub,4,.08))
  })+tx(80,72,'Tủ A',mint,16,'end')+tx(80,147,'Tủ B',sky,16,'end')+
  small(280,190,(50-10*k)+' riêng A   ·   '+20*k+' chung   ·   '+(50-10*k)+' riêng B'),
  'Một trăm cảnh chia đều mười nhóm. Hai tủ có '+(20*k)+' cảnh chung. Mỗi tủ giữ '+(50+10*k)+' cảnh.')
}
covers[71]=()=>tu71(3);
M(71,1,'hai-moc','Số nhãn năm hay khoảng thời gian?','Lấy ngày đầu tháng thay cho ngày ghi theo mùa trong sổ thư viện giả định. Xem khoảng từ vạch đầu tới vạch cuối thay đổi bao nhiêu tháng.',({a,b,pick,other})=>{
 const l=a?0:11,r=b?39:36,j=x=>42+x*12;
 return [pick(['Tháng 12','Tháng 1'],'Đầu kỳ năm 2016')+other(['Tháng 1','Tháng 4'],'Cuối kỳ năm 2019'),
 svg(165,times(40,i=>L(j(i),77-(i%12===0?12:4),j(i),89,i%12===0?ink:line,1.5))+
  L(j(l),77,j(r),77,mint,5)+times(2,i=>dot(j(i?r:l),77,8,gold)+small(j(i?r:l),44,'T'+((i?r:l)%12+1),gold))+
  times(4,i=>tx(j(12*i),117,2016+i,ink,15))+small(280,151,'Mỗi vạch là đầu một tháng'),
  'Từ tháng '+(l+1)+' năm 2016 tới tháng '+(r-35)+' năm 2019, cách nhau '+(r-l)+' tháng.'),
  st(['Hiệu năm',3],['Khoảng tháng',r-l],['Năm tròn',Math.floor((r-l)/12)]),'Hai đầu đều là ngày đầu tháng. '+(r-l===36?'Ở riêng lựa chọn này, hai mốc cùng tháng nên phép trừ nhãn cho đúng độ dài tính theo năm.':'Đầu tháng và cuối năm là những thông tin đáng giữ. Trong sách, tác giả chỉ ghi gần đúng chứ không chốt ngày.') ]
})
M(71,2,'hai-tu','Hai bản cho một cảnh','Giữ nguyên mười nhóm cảnh. Đọc những dây dọc chỉ nhóm được cất ở cả hai nơi. Có còn đủ cả mười số khi tủ bên dưới ngắn lại?',({s})=>{
 let k=s.k??1;
 return [range('k','Số cặp nhóm chung',k,0,5),tu71(k),st(['Lượt lưu',100+20*k],['Cảnh chung',20*k],['Cảnh khác nhau',100]),'Mỗi tủ giữ '+(50+10*k)+' cảnh. Lượt lưu trừ phần chung luôn cho một trăm cảnh, kể cả khi '+(k===5?'hai tủ giống nhau.':k===0?'hai tủ không có cảnh chung.':'hai tủ chỉ giống nhau một phần.'),'Chọn 1 rồi 3 để chuyển từ 120 lên 160 lượt như ví dụ trong bài. Nhóm chung có thêm một bản, số nhóm phân biệt vẫn là mười.']
})
M(71,3,'dung-luong','Giữ năm hoặc giữ trạng thái','Một danh mục giả định có số đo trước và sau khi nén ở mỗi năm. Tô hai ô được chia cho nhau. Đơn vị trong cả bốn ô là MB.',({a,pick})=>{
 const x=[0,2,0,1][a],y=[1,3,2,3][a],v=[400,1200,800,3600];
 return [pick(['Năm cũ','Năm mới','Cùng nén','Cùng mở']),
  svg(202,tx(222,34,'Nén',sub)+tx(429,34,'Mở nén',sub)+times(2,i=>tx(110,84+i*67,i?'Năm mới':'Năm cũ',ink,16,'end'))+
   times(4,i=>chit(130+(i%2)*207,52+67*Math.floor(i/2),184,52,nf(v[i])+' MB',i===x?gold:i===y?mint:sub,[x,y].includes(i)?.23:.06,17)),
   'Kích thước năm cũ 400 và 1.200 MB, năm mới 800 và 3.600 MB. Chọn '+nf(v[y])+' chia '+nf(v[x])+'.'),
  st(['Tử số',nf(v[y])],['Mẫu số',nf(v[x])],['Hệ số',nf(v[y]/v[x])]),a<2?'So hai trạng thái của cùng năm. Có thể chênh nhiều trong cùng một năm.':'Cố định một trạng thái của tệp để xét thay đổi theo thời gian. Hai cột không tăng theo cùng một hệ số.']
})
M(71,4,'lam-tron','Từ con số gần đúng đến một lời khẳng định','Giả sử sổ cũ làm tròn số thẻ tới chục gần nhất, ghi khoảng 150 thẻ. Kỳ sau có đúng 447 thẻ. Kiểm lời nói “gấp ba lần”.',({s})=>{
 const k=s.k??149,v=447-3*k;
 return [range('k','Số thẻ thật kỳ đầu',k,146,154),
  svg(177,times(9,i=>{
   let x=55+i*56,n=i+146,c=n===k?gold:n===149?mint:sub;
   return dot(x,86,5,c)+L(x,91,x,114,c,n===k?3:1)+tx(x,137,n,c,15)+tx(x,66,n*3,c,15)
  })+dot(223,86,12,mint,.21)+tx(280,27,'Ba lần số thẻ kỳ đầu',mint,16)+small(280,164,'Một số giá trị làm tròn thành 150'),
  'Chọn '+k+' trong các giá trị có thể. Ba lần số đó bằng '+(3*k)+'.'),
  st(['Kỳ sau',447],['Ba lần',3*k],['Hiệu',sign(v)]),v===0?'447 đúng bằng ba lần 149. Số đã làm tròn không loại trừ khả năng này.':'447 '+(v>0?'lớn hơn':'nhỏ hơn')+' ba lần số đang chọn. Cùng một con số làm tròn cho phép sai biệt theo cả hai hướng.']
})
M(71,5,'dau-phay','Ba vai trò trên ba mẩu giấy','Đọc cả phần dẫn của tấm thẻ. Thử thay cách hiểu dấu phẩy và xem đơn vị có còn hợp với giá trị nữa không.',({a,pick})=>{
 const xs=['Tên phòng','Số ghế','Độ rộng'],ys=['“Phố, 012”','1,012','1,012'],zs=['Nhãn nguyên','1.012 ghế','1,012 m'],qu=['Tên phòng được in trong ngoặc kép, gồm cả phần sau dấu phẩy.','Nơi lập phiếu dùng dấu phẩy tách hàng nghìn trong cột ghế.','Quy ước thước đo dùng dấu phẩy trước phần thập phân.'];
 return [pick(['Tấm biển','Sổ ghế','Thước đo']),
  svg(160,chit(30,45,132,64,xs[a],sub)+chit(189,45,174,64,ys[a],gold,.15,23)+chit(390,45,142,64,zs[a],mint)+
  small(96,31,'Trường')+small(276,31,'Chữ in')+small(461,31,'Cách đọc')+small(280,142,['Dấu trong tên','Tách hàng nghìn','Tách phần lẻ'][a],gold),qu[a]),
  st(['Có dấu phẩy','Có'],['Là số đếm',a===1?'Có':'Không'],['Đơn vị',['Tên','Ghế','Mét'][a]]),qu[a]+' Cần biết quy ước của thẻ trước khi so các số.']
})
M(71,6,'tien-to','Nấc nghìn giữa peta và exa','Đổi đơn vị cho từng con số in ở trang 612. Trước khi chọn cách ghi trong lời văn, dự đoán nó sẽ rơi vào cùng cột với số nào.',({a,pick})=>{
 const vals=[4.97,22.5,2200],txt=['4,97 × 10¹⁵','2,25 × 10¹⁶','2,2 exa'],x=vals[a];
 return [pick(['Dòng cũ','Dòng mới','Lời văn mới']),
  svg(211,note('Một exa bằng một nghìn peta')+times(3,i=>{
   const color=i===a?gold:sub,y=48+i*52;
   return chit(12,y,151,42,txt[i],color)+chit(194,y,145,42,nf(vals[i],2)+' peta',color)+chit(368,y,178,42,nf(vals[i]/1000,5)+' exa',color)
  }),txt[a]+' bằng '+nf(x)+' peta hoặc '+nf(x/1000,5)+' exa.'),
  st(['Peta',nf(x)],['Exa',nf(x/1000,5)]),['Số cũ gần năm peta. Hai cách biểu diễn cũ phù hợp ở mức gần đúng.','Số mới ở dòng in là 22,5 peta. Số mũ tăng một đơn vị, phần hệ số lại nhỏ đi.','Nếu giữ 2,2 exa trong lời văn, số đó là 2.200 peta, lớn gấp khoảng 97,78 lần con số mới trên dòng kết quả.'][a]]
},raw(71,612))

M(71,7,'tang-nhanh','Tủ nào tăng nhiều hơn?','Hai phòng cùng báo số bưu thiếp năm trước và năm nay. Phòng nào nhận thêm nhiều nhất nếu không có thẻ bị bỏ đi? Phòng nào có hệ số tăng lớn hơn?',({s})=>{
 const k=s.k??48;
 return [range('k','Số tấm phòng B năm nay',k,36,60,3),
  pan([['A',[60,120],120,mint,{lab:['Cũ','Mới']}],['B',[15,k],120,gold,{lab:['Cũ','Mới']}]]),
  st(['Tăng ở A',60],['Tăng ở B',k-15],['Gấp ở B',nf(k/15)+' lần']),'A tăng 60 tấm và gấp đôi. B luôn tăng ít tấm hơn nhưng lớn hơn hai lần mức cũ. Đừng nhầm phòng có số lớn nhất với phòng có hệ số tăng cao nhất.']
})
M(71,8,'lat-trang','Mẫu số đi qua chỗ lật trang','Mười hàng đầu chia ở hai trang. Giữ nguyên hàng đứng đầu, kéo dài tổng xuống từng hàng còn lại. Hãy dự đoán khi nào phần đứng đầu xuống dưới một nửa.',({s})=>{
 const k=s.k??5,t=[1201332,569555,129382,119229,117301,102580,62858,52308,51124,51078],v=sum(t.slice(0,k));
 return [range('k','Số hàng cộng từ đầu',k,5,10),svg(252,
  L(280,11,280,225,sub,1.5,'5 4')+tx(137,28,'Trang 613',mint)+tx(421,28,'Trang 614',sky)+
  times(10,i=>{
   let x=i<5?12:294,j=i%5,y=41+36*j,col=i<k?(i>4?sky:mint):sub;
   return small(x+17,y+21,'#'+(i+1),col)+
    box(x+42,y+5,102*t[i]/t[0],21,col,2,i<k?.85:.2)+tx(x+245,y+21,nf(t[i]),col,16,'end')
  })+small(280,242,'Độ dài cùng thang · Hàng chưa cộng được làm nhạt'),
  'Hàng thứ nhất chiếm '+pct(t[0]/v,2)+' trong '+k+' hàng ở đầu danh sách.'),
  st(['Cộng',nf(v)],['Hạng đầu',pct(t[0]/v,2)],['Hơn nửa',t[0]*2>v?'Có':'Không']),k===5?'Mẫu số đang dừng ngay cuối trang 613. Đọc tiếp để biết tỷ trọng trong trọn mười hàng.':'Hạng đầu giữ nguyên. '+(2*t[0]>v?'Tổng còn dưới hai lần số ở dòng đầu.':'Từ khi tổng vượt hai lần số ở dòng đầu, phần này xuống dưới 50%.'),'Ngay cả khi cộng đủ mười hàng, mẫu số đó vẫn chưa đại diện mọi lượt đã công bố.']
},raw(71,'613–614'))
M(71,9,'nhom-giao','Khi hai lỗi che nhau','Có mười thẻ. Mỗi thẻ có thể gắn nhãn Tranh, Ảnh hoặc cả hai. Lần lượt bỏ thẻ cuối và thêm nhãn thứ hai cho thẻ đầu. Xem tổng số nhãn.',({a,b,pick,other})=>{
 let A=seq(10).map(i=>i<=5),B=seq(10).map(i=>i===1?b:i>5&&!(a&&i===10));
 const r=(name,li,col)=>[name,li.map(x=>x?'✓':'·'),(v,i)=>li[i]?col:sub];
 return [pick(['Thẻ 10 có nhãn','Thẻ 10 mất nhãn'])+other(['Thẻ 1 một nhãn','Thẻ 1 hai nhãn']),
  rr([['Thẻ',seq(10),ink],r('Tranh',A,gold),r('Ảnh',B,mint),['Số nhãn',A.map((v,i)=>+v+ +B[i]),v=>v===1?sub:v===2?gold:red]]),
  st(['Tổng nhãn',10-a+b],['Thẻ có nhãn',10-a],['Nhãn thứ hai',b]),a&&b?'Một lượt gắn hai nhãn bù đúng một thẻ bị bỏ sót. Mười nhãn trên mười thẻ vẫn chưa bảo đảm chia nhóm đầy đủ.':a?'Tổng hụt vì thiếu nhãn cho thẻ cuối.':b?'Có mười một nhãn vì thẻ đầu ở cả hai nhóm.':'Từng thẻ có một nhãn. Lần này việc dò từng cột chứng minh các nhóm rời và phủ đủ.']
})
M(71,10,'hieu-hai','Con số còn lại là bao nhiêu?','Trang 614 có hai lối ngắt nhóm lạ. Thử giữ nguyên các chữ số, rồi đối với phần còn thiếu tính từ tổng trang 612. Có được sửa một trong hai hàng chỉ để khớp tổng?',({a,pick})=>{
 const label=['Tám hàng','Thêm hàng thứ sáu','Thêm cả hai'],ds=[4363683,4369166,4373755],x=ds[a],left=4373757-x;
 return [pick(label),svg(216,note('Tổng đối chiếu 4.373.757')+
  ['Tám hàng rõ','Dòng in 54,83','Dòng in 45,89'].map((name,i)=>tx(235,72+43*i,name,i<=a?ink:sub,16,'end')+
   chit(258,48+43*i,177,34,i<=a?nf([4363683,5483,4589][i]):'Để ngỏ',i===0?mint:i<=a?gold:sub)).join('')+
  small(280,201,'Hai hàng sau đọc thử theo thứ tự chữ số'),
  label[a]+'. Tổng tạm '+nf(x)+', cần thêm '+nf(left)+' để bằng số đối chiếu.'),
  st(['Tổng tạm',nf(x)],['Cách tổng kia',nf(left)]),['Cần thêm 10.074 nếu muốn khớp. Điều kiện là các nhóm thuộc cùng tập, đủ và rời.','Tạm tính 5.483. Nếu buộc bằng tổng thì cần thêm 4.591. Chưa có căn cứ đổi hàng kế thành số đó.','Đọc thử được 4.589, thiếu hai. Phải giữ nguyên bản in và trình bày riêng giả định, không tự bù.'][a]]
},raw(71,'612, 614'))
M(71,11,'hai-hang','Hai hạng có gần nhau hơn?','So hai hàng đầu của bảng theo mẫu máy. Dùng cùng một thang để nhìn khoảng cách giữa hai đầu thanh.',({a,pick})=>{
 const p=[[633701,203828],[1086037,1013347]][a],x=p[0]-p[1],pos=v=>71+v*452/1200000;
 return [pick(['Năm 2016','Năm 2019']),svg(215,times(2,i=>{
  let y=55+i*76,col=i?gold:mint;
  return tx(25,y+5,'#'+(i+1),col)+box(71,y-11,pos(p[i])-71,22,col,3,.84)+tx(pos(p[i]),y-20,nf(p[i]),ink,16,'end')
 })+L(pos(p[1]),89,pos(p[0]),89,ink,2.5)+times(2,i=>L(pos(p[i]),81,pos(p[i]),97,ink,2.5))+
 L(71,163,523,163,line)+times(4,i=>small(pos(400000*i),188,nf(400000*i))),
 'Hạng một '+nf(p[0])+', hạng hai '+nf(p[1])+'. Hơn nhau '+nf(x)+' lượt.'),
 st(['Khoảng cách',nf(x)],['Hạng hai so hạng một',pct(p[1]/p[0],2)]),a?'Tỷ lệ đã rất gần một. Vẫn còn hơn bảy vạn lượt chênh. Chưa thể suy ra lần sau hạng hai sẽ vượt.':'Điểm xuất phát của hạng hai thấp hơn nhiều. Đọc tên hàng ở cả hai kỳ trước khi gắn mức tăng cho một mẫu cụ thể.']
},raw(71,615))
M(71,12,'ban-tin','Điền đúng danh từ vào chỗ trống','Một bản tin giả định của phòng ảnh trích ba con số. Chọn thứ đang tăng rồi tìm hai số cùng một hàng để tính.',({a,pick})=>{
 const V=[[12,24],[120,160],[100,108]],names=['Dung lượng','Lượt lưu','Cảnh khác nhau'],units=['MB','lượt','cảnh'],[x,y]=V[a];
 return [pick(names),svg(211,small(360,26,'Trước')+small(477,26,'Sau')+
  times(3,i=>tx(289,68+51*i,names[i]+' ('+units[i]+')',i===a?ink:sub,16,'end')+
  times(2,j=>chit(312+117*j,43+51*i,96,39,V[i][j],a===i?mint:sub))),'Các cặp là 12 và 24 MB, 120 và 160 lượt, 100 và 108 cảnh. Đang xét '+names[a]+'.'),
  st(['Mức tăng',nf(y-x)+' '+units[a]],['Tương đối',pct((y-x)/x,2)],['Gấp',nf(y/x,3)+' lần']),'Cùng một bản tin, '+names[a].toLowerCase()+' tăng '+pct((y-x)/x,2)+'. Hai hàng khác có mẫu số và đơn vị riêng.']
})


})();

;(()=>{
// Các ô và đường tự dựng dùng thời gian chờ giả định trừ hai phép đọc hình tĩnh cuối bài.
function cua73(k){
 let a=[5,5,5,25],b=[6,6,6,6];
 return svg(227,L(53,179,526,179,sub,1.5)+times(4,i=>{
  const x=80+119*i;
  return [a[i],b[i]].map((p,j)=>{
   let l=x+37*j;
   return bar(l,179,33,129,p/25,j?gold:mint)+tx(l+16,169-129*p/25,p,ink,15)
  }).join('')+small(x+35,207,(8+i)+' giờ')
 })+(k===4?'':box(64+119*k,22,119*(4-k)-4,155,deep,4,.99)+L(64+119*k,21,64+119*k,178,gold,2,'4 4')+
  tx(64+119*k+119*(4-k)/2,103,'Bị che',gold,16))+
  tx(69,20,'A',mint,16)+tx(104,20,'B',gold,16)+small(518,20,'Thời gian chờ, phút',sub,'end'),
  'Đọc '+k+' giờ đầu. A có '+a.slice(0,k).join(', ')+'. B có '+b.slice(0,k).join(', ')+'.')
}
covers[73]=()=>cua73(3);
M(73,1,'tam-bien','Mở dần tờ giấy','Mỗi giờ là một lượt của mỗi quầy. Nếu tấm biển nói A trung bình năm phút, câu ấy đúng tới mốc nào?',({s})=>{
 let k=s.k??3,x=k===4?10:5;
 return [range('k','Số giờ lộ từ đầu',k,1,4),cua73(k),st(['Giờ được tính',k],['TB quầy A',x+' phút'],['TB quầy B','6 phút']),k===4?'Lượt cuối thêm 25 vào tổng 15. Trung bình A đã cao hơn B.':'Đang thấy '+k+' lượt ở mỗi quầy. Trong phần này, trung bình A ngắn hơn B một phút.']
})
M(73,2,'dong-ho','Độ chụm giữ nguyên khi đổi mốc','Hai đồng hồ đo cùng một đoạn nhạc. Dời đường chỉ thời lượng do một nguồn độc lập xác nhận. Đồng hồ nào lệch ít hơn nếu lấy khoảng cách trung bình?',({s})=>{
 const k=s.k??60,x=t=>126+119*(t-59);
 const g=svg(207,times(4,i=>L(x(59+i),40,x(59+i),161,line,1.3)+small(x(59+i),184,(59+i)+' s'))+
  L(x(k),37,x(k),163,gold,3,'6 4')+tx(x(k),24,'Mốc '+k,gold)+
  tx(84,83,'A',mint,17,'end')+tx(84,139,'B',sky,17,'end')+
  times(3,i=>dot(x(62),60+17*i,6,mint)+dot(x(59+i),134,6,sky)),
  'A ghi ba lần 62. B ghi 59, 60, 61. Mốc '+k+' giây.');
 let ea=62-k,eb=[2/3,1,2][k-60];
 return [range('k','Thời lượng đúng, giây',k,60,62),g,st(['Độ lệch TB của A',ea+' s'],['Độ lệch TB của B',nf(eb)+' s'],['Gần hơn',ea===eb?'Ngang':ea<eb?'A':'B']),'Ba chấm trên của A cùng đúng một hoành độ. Mốc độc lập đổi làm độ lệch tuyệt đối trung bình đổi, độ phân tán trong mỗi hàng vẫn vậy.']
})
M(73,3,'dao-ten','Bốn số có về đúng tên?','Đổi chỗ một cặp hoặc cả hai cặp trên cùng tờ giấy rồi dò đường nối từ bản gốc xuống bản chép. Hàng gốc đặt theo thứ tự A đến D.',({a,pick})=>{
 const p=[4,6,8,10],dst=[[0,1,2,3],[3,1,2,0],[0,2,1,3],[3,2,1,0]][a],x=i=>143+113*i;
 let v=dst.map(i=>p[i]);
 return [pick(['Giữ tên','Đổi A và D','Đổi B và C','Đảo cả hai']),svg(232,
  times(4,i=>L(x(i),78,x(dst[i]),145,i===dst[i]?mint:gold,2))+
  times(4,i=>small(x(i),22,'ABCD'[i])+chit(x(i)-36,39,72,39,p[i],ink)+chit(x(i)-36,145,72,39,v[i],i===dst[i]?mint:gold)+small(x(i),212,sign(v[i]-p[i]),sub))+
  times(3,i=>tx(76,[65,169,212][i],['Gốc','Chép','Hiệu'][i],sub,16,'end')),
  'Bản chép theo thứ tự A đến D là '+v.join(', ')+'.'),
  st(['TB chép','7 phút'],['Dòng sai',dst.filter((v,i)=>v!==i).length],['Lệch tuyệt đối TB',avg(v.map((q,i)=>Math.abs(q-p[i])))+' phút']),a?'Mọi số cũ đều có trên bản chép. Hiệu dương bù hiệu âm dù vẫn còn sai khi nhìn từng tên.':'Các đường thẳng đứng, từng số ở đúng chỗ. Hai cột tổng chưa đủ để tự rút ra điều đó.']
})
M(73,4,'diem-hoa','Tìm vị trí hai quầy hòa nhau','Giữ ba lượt đầu của A đều năm phút và cả bốn lượt ở B đều sáu phút. Đổi thời gian của người cuối rồi nhìn hiệu ở mỗi khung.',({s})=>{
 let k=s.k??9,h=(k-9)/4;
 return [range('k','Phút đợi cuối ở A',k,5,13),
 signed(seq(4).map((v,i)=>['Đến giờ '+v,i<3?-1:h,i<3?sky:gold]),2,' phút'),
 st(['Tổng A',15+k],['Tổng B',24],['TB A trừ B',sign(h)+' phút']),h===0?'Hai tổng cùng 24. A có ba lần ngắn hơn, lần còn lại dài hơn, trung bình bằng nhau.':h<0?'Ngay cả khi tính lượt cuối, A vẫn ngắn hơn theo trung bình.':'Hiệu chuyển từ âm sang dương khi tính đủ cả bốn. Từ mười phút ở lượt cuối mới thấy sự đảo chiều trên các giá trị nguyên.']
})
M(73,5,'moi-khach','Hai giờ có cần hai trọng số bằng nhau?','Giờ một ở A, mỗi khách đợi hai phút. Giờ hai là mười bốn phút. B luôn sáu. Chia lại mười khách của A cho hai giờ rồi so hai cách tính.',({s})=>{
 const k=s.k??9,v=(2*k+14*(10-k))/10;
 return [range('k','Khách A đến giờ đầu',k,1,9),svg(242,
  times(10,i=>chit(16+53*i,32,49,35,i<k?2:14,i<k?mint:gold))+
  small(280,22,'Mỗi ô là số phút của một khách ở A')+
  times(3,i=>{
   let y=102+48*i,val=[8,v,6][i],c=[sky,gold,sub][i];
   return tx(164,y+6,['A theo giờ','A theo khách','Quầy B'][i],ink,16,'end')+box(179,y-10,22*val,20,c,2,.78)+tx(501,y+6,nf(val),c,16,'start')
  })+L(311,78,311,225,sub,1.5,'4 3')+small(311,235,'6 phút'),
  'A theo giờ tám, theo khách '+nf(v)+', B sáu phút.'),
  st(['A theo giờ','8 phút'],['A theo khách',nf(v)+' phút'],['Khách A trừ B',sign(v-6)]),v<6?'Theo khách A ngắn hơn B, còn theo giờ A dài hơn B. Số đông ở giờ đầu làm thay đổi thứ tự.':'Theo cả hai cách, A đều dài hơn B. Hai trung bình của A '+(k===5?'trùng nhau vì mỗi giờ năm khách.':'khác nhau vì hai giờ có số khách khác nhau.')]
})
M(73,6,'bay-diem','Điều gì ẩn ngoài hộp?','Bảy chấm ứng với bảy khách. Hộp nối số thứ hai với thứ sáu, nét dọc ở số thứ tư, hai râu tới số đầu và cuối. Đối lại từng nét với hàng chấm.',({a,pick})=>{
 const p=[[5,5,6,6,6,7,7],[1,2,6,6,6,10,11],[1,2,6,6,6,10,25]][a],x=v=>39+19*v;
 let g=svg(211,
  L(x(0),167,x(26),167,sub,1.5)+times(6,i=>L(x(5*i),164,x(5*i),171,sub)+small(x(5*i),192,5*i))+
  p.map((v,i)=>dot(x(v),61-17*p.slice(0,i).filter(y=>v===y).length,6,mint)).join('')+
  L(x(p[0]),112,x(p[6]),112,sky,2)+box(x(p[1]),92,x(p[5])-x(p[1]),40,mint,2,.3)+
  L(x(p[3]),89,x(p[3]),135,gold,3)+[p[0],p[6]].map(v=>L(x(v),102,x(v),122,sky,2)).join('')+
  small(502,26,'Phút',sub,'end')+small(502,145,'Râu tới hai đầu',sky,'end'),
  'Bảy số '+p.join(', ')+'. Hộp từ '+p[1]+' đến '+p[5]+', trung vị sáu.');
 return [pick(['Gần nhau','Xa nhau','Một người 25']),g,st(['Trung vị',p[3]],['Trung bình',avg(p)],['Độ rộng hộp',p[5]-p[1]]),['Hai râu trùng ngay biên hộp vì hai số ở mỗi đầu bằng nhau.','Khoảng giữa hai biên hộp đã tăng bốn lần nhưng cả hai số trung tâm vẫn là sáu.','Chỉ đổi số cuối. Hộp như ở hàng trước, râu phải dài ra, trung bình thành tám.'][a],'Đây là quy ước dành cho bảy số tự đặt. Không gán cách vẽ râu này cho hình sách khi chưa có chú giải riêng.']
})

M(73,7,'hai-mau','Thẻ nào đánh dấu chờ lâu?','Thẻ tròn đòi trung bình trên sáu phút. Thẻ vuông đòi có người chờ trên mười phút. Thử tìm cả hai hướng bất đồng.',({a,pick})=>{
 let t=[[4,4,4,12],[7,7,7,7],[4,4,4,4],[8,8,8,12]][a],x=avg(t),y=Math.max(...t),f=x>6,h=y>10;
 return [pick(['Một lượt dài','Bốn lượt bảy','Bốn lượt bốn','8, 8, 8, 12']),svg(199,
  times(4,i=>chit(24+i*131,12,118,38,t[i]+' phút',ink))+
  dot(64,98,17,f?gold:line)+box(47,140,34,34,h?mint:line)+
  tx(104,104,'Trung bình '+nf(x)+' phút',ink,17,'start')+tx(104,163,'Dài nhất '+y+' phút',ink,17,'start')+
  times(2,i=>chit(362,80+i*60,172,38,(i?h:f)?'Có dấu':'Không',i?h?mint:sub:f?gold:sub)),
  'Bốn lượt '+t.join(', ')+'. Thẻ tròn '+(f?'có':'không có')+' dấu, thẻ vuông '+(h?'có':'không có')+' dấu.'),
  st(['Tròn',f?'Có':'Không'],['Vuông',h?'Có':'Không'],['Số dấu',+f+ +h]),a===0?'Sáu đúng bằng sáu. Chỉ thẻ vuông có dấu.':a===1?'Mọi người đều trên sáu nhưng không ai vượt mười.':'Cả hai điều kiện '+(a===3?'cùng đúng.':'cùng sai.')+' Tên thẻ giống nhau vẫn cần hai phép kiểm riêng.']
})
M(73,8,'chuyen-o','Giảm hai lỗi, mấy phiếu mới sai?','Giữ nguyên sáu phiếu sai ban đầu và bốn phiếu sai ở bản sau. Mỗi ô cho số phiếu ứng với một cặp trạng thái. Thử dời một phiếu sang ô sai mới.',({s})=>{
 const k=s.k??1,t=[[6-k,k,6],[k+2,4-k,6],[8,4,12]];
 return [range('k','Từ đúng sang sai',k,0,4),
 svg(220,times(3,i=>tx(193+139*i,28,['Sau đúng','Sau sai','Tổng'][i],sub,15)+tx(109,71+55*i,['Đầu đúng','Đầu sai','Tổng'][i],sub,15,'end'))+
  times(9,i=>{const r=Math.floor(i/3),c=i%3,m=i===1?gold:i===3?mint:sub;return chit(131+c*139,44+r*55,124,43,t[r][c],m,i===1||i===3?.28:.09,18)}),
  'Đầu đúng tới sai '+k+'. Đầu sai tới đúng '+(k+2)+'. Tổng sai giảm hai.'),
 st(['Sai mới',k],['Từ sai về đúng',k+2],['Đổi trạng thái',2+2*k]),'Đếm các phiếu đổi trạng thái ở cả hai chiều. Hiệu giữa số sửa được và số sai mới luôn là hai. '+(k===4?'Cả bốn sai sót ở bản sau đều thuộc phiếu đúng lúc đầu.':'Còn '+(4-k)+' phiếu sai ở cả hai bản.')]
})
M(73,9,'phieu-giao','Dời hai nhóm cảnh báo lên nhau','Trong 12 phiếu có tám phiếu thiếu giờ đến, sáu phiếu thiếu giờ đi. Chọn số phiếu thiếu cả hai để xem có thể còn bao nhiêu phiếu hoàn chỉnh.',({s})=>{
 const k=s.k??3,p=seq(12),a=p.map(i=>i<=8),b=p.map(i=>i>8-k&&i<=14-k);
 return [range('k','Cùng thiếu hai giờ',k,2,6),
  rr([['Phiếu',p,ink],['Vắng đến',a.map(t=>t?'×':'·'),gold],['Vắng đi',b.map(t=>t?'×':'·'),sky],['Đủ giờ',p.map((v,i)=>!a[i]&&!b[i]?'✓':'·'),mint]],
  'Thiếu ít nhất một giờ '+(14-k)+'. Còn '+(k-2)+' phiếu đủ giờ.'),
  st(['Cả hai thiếu',k],['Thiếu ít nhất một',14-k],['Đủ hai giờ',k-2]),'Dấu nhân chỉ giờ bị khuyết. Mỗi khi thêm một phiếu vào phần giao mà vẫn giữ hai tổng, số phiếu thiếu ít nhất một giờ giảm một.']
})
M(73,10,'hai-net','Tách hai nét tại nhãn 94–95','Giữ đúng một khoảng trên trục ngang. Đổi khung hình muốn đọc. Hình này chỉ đánh dấu hai độ cao ước đọc, không tái dựng các điểm thành phần.',({a,pick})=>{
 const u=a?35:30,l=a?33:11,y=v=>224-4.9*v;
 return [pick(['Khung trái','Khung phải']),svg(267,
  tx(78,29,'Điểm',sub)+tx(363,19,'94–95',ink)+
  [0,10,20,30,40].map(i=>small(155,y(i)+5,i,sub,'end')+L(164,y(i),492,y(i),line,1,'2 3')).join('')+
  L(287,y(l),287,y(u),sub,2)+L(263,y(l),311,y(l),gold,4)+dot(287,y(u),7,sky)+
  tx(240,y(u)+5,'Xanh ≈ '+u,sky,16,'end')+tx(338,y(l)+5,'Đầu vạch ≈ '+l,gold,16,'start')+small(280,254,'Đọc gần đúng tại cùng một nhãn'),
  'Đường xanh khoảng '+u+' và đầu dưới vạch khoảng '+l+' điểm.'),
  st(['Đường xanh',u],['Đầu vạch dưới',l],['Cách nhau',u-l]),a?'Hai nét cách khoảng hai điểm. Không có thông tin cho biết bao nhiêu quan sát tạo ra cột này.':'Hai nét cách chừng mười chín điểm. Phải nhìn cả vạch mảnh mới thấy sự khác biệt.']
},raw(73,632))
M(73,11,'uoc-doc','Khi mắt đọc có thể lệch','Chênh hai nét xanh ước là năm điểm. Chênh hai đầu vạch phía dưới ước là 22 điểm. Giả sử mỗi số trong bốn số có thể lệch cùng một mức tối đa. Hai khoảng hiệu còn tách nhau không?',({s})=>{
 let k=s.k??1,l=5-2*k,h=5+2*k,r=22-2*k,t=22+2*k;
 return [range('k','Lệch tối đa mỗi số, điểm',k,0,5),bounds([['Nét xanh',l,h,sky],['Đầu dưới',r,t,gold]],34,-6),
 st(['Mỗi hiệu lệch',2*k],['Hiệu dưới lớn hơn',r>h?'Chắc':'Chưa chắc'],['Cách hai biên',sign(r-h)]),
 'So mức tăng nhỏ nhất của đầu dưới với mức tăng lớn nhất của nét xanh. '+(r>h?'Mức tăng ở đầu dưới vẫn lớn hơn trong mọi cách đặt sai số ở đây.':'Hai khoảng chạm hoặc gối nhau. Không thể giữ kết luận chặt với mức sai số lớn như vậy.'),'Sai số giả định do BioAtlas đặt để đọc hình. Không phải khoảng tin cậy từ dữ liệu.']
},raw(73,632))
M(73,12,'dung-ba','Ba tên nào còn ở bản sau?','Từ bốn tên A, B, C, D ở bản đầu còn ba tên với cùng bộ số 4, 4, 12. Dò cột rỗng, rồi tính cho đúng ba tên ghép được.',({a,pick})=>{
 const p=[4,4,12,12],q=a?[null,4,4,12]:[4,4,12,null],m=avg(p.filter((z,i)=>q[i]!=null));
 return [pick(['Vắng D','Vắng A']),rr([['Tên',['A','B','C','D'],ink],['Cũ',p,(z,i)=>q[i]==null?sub:ink],['Sau',q.map(x=>x==null?'Vắng':x),(z,i)=>q[i]==null?sub:mint],['Hiệu',q.map((v,i)=>v===null?'—':sign(v-p[i])),gold]]),
  st(['TB cũ còn tên',nf(m)],['TB mới',nf(20/3)],['Hiệu cùng tên',sign(20/3-m)]),a?'A vắng. Chỉ C thay đổi, từ 12 xuống bốn phút. Hiệu trung bình của ba tên là âm tám phần ba phút.':'D vắng. Không có ai trong ba người còn mặt bị đổi số. Trung bình cả bảng giảm vì vắng một người chờ lâu.']
})

})();

;(()=>{
// Bảng áp phích. Nét cam mỏng đặt đúng từ 28 đến 29 cm, hai mép ảnh có vạch riêng.
function xem74(a){
 const [d,u]=[[0,30],[3,27],[4.5,28.5],[6,30]][a],y=v=>14+8*v;
 const tam=x=>box(x,14,184,240,sky,1,.08)+
  dot(x+145,44,18,gold,.62)+path('M'+(x+17)+' 211 l59 -54 42 19 52 -36',sky,2.4)+
  L(x+98,117,x+98,212,mint,6)+L(x+98,178,x+64,134,mint,4)+L(x+98,161,x+129,121,mint,4)+
  dot(x+69,123,30,mint,.66)+dot(x+123,107,34,mint,.76)+dot(x+89,81,39,mint,.91)+
  box(x+54,y(28),80,8,gold,1)+times(6,i=>L(x+61+i*13,y(28)+1,x+65+i*13,y(29)-1,deep,1.5));
 return svg(297,
  tam(48)+tam(336)+box(336,14,184,d*8,deep,0,1)+box(336,y(u),184,(30-u)*8,deep,0,1)+
  [d,u].map(t=>L(318,y(t),532,y(t),gold,1.8,'5 3')+tx(305,y(t)+5,nf(t)+' cm',gold,15,'end')).join('')+
  times(6,i=>small(35,y(i*6)+4,i*6,sub,'end'))+
  tx(140,281,'Dấu ở 28–29 cm',ink)+tx(429,281,'Ảnh đang xét',ink),
  'Giấy 30 cm, dấu 28 tới 29 cm. Khung bên phải từ '+nf(d)+' tới '+nf(u)+' cm.')
}
covers[74]=()=>xem74(1);
M(74,1,'ap-phich','Nét cam nằm ở đâu?','Xem dấu cam ở tờ gốc bên trái. Chọn từng ảnh có sẵn bên phải. So chiều cao được thấy với khả năng đọc trọn vùng dấu.',({a,pick})=>{
 return [pick(['Ảnh đủ','3 tới 27','4,5 tới 28,5','6 tới 30']),xem74(a),st(['Chiều cao',a?'24 cm':'30 cm'],['Tỷ lệ',a?'80%':'100%'],['Thấy vùng dấu',['Trọn','Không','Một nửa','Trọn'][a]]),['Đây là toàn bộ chiều cao của áp phích.','Tờ gốc có dấu trong khi bản bên phải không thấy một phần nào của dấu.','Nửa trên của vùng dấu hiện ra. Chưa đạt yêu cầu nhìn trọn vùng.','Chiều cao vẫn bằng hai ảnh hẹp kia. Vị trí khung thấp hơn nên lần này thấy đủ.'][a]]
})
M(74,2,'to-dai','Một trăm tờ, ba nghìn dải','Mỗi tờ có 30 dải. Đúng 27 tờ có dấu, mỗi tờ ấy có một dấu, mỗi dấu chạm cùng số dải. Dự đoán tỷ lệ nào đứng yên khi đổi độ cao dấu.',({s})=>{
 const k=s.k??1,l=27*k;
 return [range('k','Số dải mà mỗi dấu chạm',k,1,6),
  svg(241,
   tx(135,24,'100 tờ',ink)+tx(407,24,'30 dải trên một tờ có dấu',ink)+
   times(100,i=>box(48+i%10*18,36+Math.floor(i/10)*18,15,15,i<27?mint:sub,3,i<27?.9:.13))+
   times(30,i=>box(334,36+i*6,144,5,i<30-k?sub:gold,1,i<30-k?.13:.9))+
   small(135,233,'27 tờ có dấu',mint)+small(406,233,k+' dải có dấu',gold),
   '27 trong 100 tờ, '+l+' trong 3.000 dải có dấu.'),
  st(['Theo tờ','27%'],['Số dải có dấu',l],['Theo dải',pct(l/3000,2)]),'Phần bên phải là một tờ mang dấu, còn 73 tờ hoàn toàn không có dải nào mang dấu. Tỷ lệ tính trên tờ giữ nguyên.']
})
M(74,3,'khong-muc','Không có mục hay chưa thấy số?','Đọc ba dòng của danh mục 12 tờ. Đổi từ sổ S sang hai bản trình bày của M. Tìm một chỗ thật sự có số 0.',({a,pick})=>{
 let p=[['3','Vắng mục','Vắng mục'],['3','Mờ số','0'],['3','2','0']][a];
 return [pick(['Sổ S','Bản mờ của M','Bản rõ của M']),
  svg(206,note('Mỗi mục có số dùng mẫu số 12')+times(3,i=>tx(263,78+i*49,['Bản sao','Mượn trưng bày','Đã trả'][i],ink,16,'end')+
   chit(294,51+i*49,164,40,p[i],p[i]==='0'?mint:p[i].length>1?gold:sky)),
   'Bản sao, Mượn trưng bày, Đã trả lần lượt là '+p.join(', ')+'.'),
  st(['Số mục có tên',a?3:1],['Số đọc được',a+1],['Có số 0',a?'Có':'Không']),['Vắng hẳn một mục không tương đương số 0.','Bản mờ vẫn có tên Mượn, chưa biết giá trị ở đó. Dòng dưới là số 0 thật.','Đã thấy đủ ba số, vẫn chưa chắc các dấu nằm trên những tờ khác nhau.'][a]]
})
M(74,4,'nguon-goc','Cùng hai dấu in, thứ tự có đổi không?','Khu Xanh có mười tờ, một tờ có dấu họa sĩ. Khu Vàng có 40 tờ, tám tờ có dấu họa sĩ. Mỗi khu còn hai tờ khác chỉ có dấu in.',({a,pick})=>{
 const l=1+2*a,r=8+2*a;
 return [pick(['Chỉ họa sĩ','Gộp mọi dấu']),
  svg(189,ring(137,76,52,l,10,'Khu Xanh',mint)+ring(420,76,52,r,40,'Khu Vàng',gold),
  'Khu Xanh '+l+' trên 10. Khu Vàng '+r+' trên 40.'),
  st(['Xanh',pct(l/10)],['Vàng',pct(r/40)],['Tỷ lệ cao hơn',a?'Xanh':'Vàng']),a?'Xanh tăng 20 điểm phần trăm, Vàng tăng năm. Phép tính đúng nếu hỏi mọi dấu, nhưng sẽ gán sai khi nói riêng dấu họa sĩ.':'Đọc đúng nguồn gốc cho 10% ở Xanh và 20% ở Vàng. Hai tỷ lệ so trên hai mẫu số khác nhau.']
})
M(74,5,'tong-cao','Ảnh còn tên là đủ chưa?','Tờ A luôn hiện đủ 30 cm. Tờ B đổi giữa ba ảnh. So phần còn thấy của riêng B với tổng chiều cao nhìn thấy của hai tờ.',({a,pick})=>{
 let [lo,hi]=[[0,30],[3,27],[6,30]][a],x=v=>93+14*v;
 return [pick(['B trọn tờ','B thiếu chân','B thiếu đầu']),
  svg(208,times(2,i=>{
   let y=46+i*73,l=i?lo:0,h=i?hi:30;
   return tx(66,y+6,i?'B':'A',ink,17,'end')+
    box(x(0),y-18,420,36,sub,3,.09)+box(x(l),y-18,(h-l)*14,36,i?mint:sky,3,.32)+
    tx(293,y+6,nf(l)+' tới '+nf(h)+' cm',ink,16)
   })+box(x(28),14,14,135,gold,1,.6)+L(x(0),161,x(30),161,sub)+times(6,i=>small(x(6*i),184,i*6)),
   'A trọn tờ. B từ '+lo+' tới '+hi+' cm. Vùng dấu 28 tới 29.'),
  st(['Số tờ','2/2'],['Riêng B',a?'80%':'100%'],['Cộng chiều cao',a?'90%':'100%']),a===1?'Không còn thấy vùng dấu của B. Số tờ vẫn đủ.':'Vùng dấu của B vẫn còn. '+(a?'Tổng chiều cao chỉ còn 54 cm.':'Cả hai tờ cho đủ 60 cm.')]
})
M(74,6,'bon-anh','Bốn tờ cộng 108 cm','Giữ nguyên mép trên và tổng chiều cao của bốn tấm ảnh. So các bộ chụp có mức hao hụt chia khác nhau. Vạch cam đánh dấu 29 cm, mốc đủ vùng.',({a,pick})=>{
 const p=[[18,30,30,30],[24,24,30,30],[25,26,27,30],[27,27,27,27]][a],t=p.filter(x=>x>=29).length;
 return [pick(['Bộ Sân','Bộ Cửa','Bộ Hiên','Bộ Sảnh']),
  svg(239,times(4,i=>{let x=66+i*124,y=193-5*p[i];return box(x-19,43,76,150,sub,3,.11)+box(x-19,y,76,5*p[i],mint,3,.57)+
  tx(x+19,151,p[i],ink,17,'middle',650)+small(x+19,218,'ABCD'[i])})+
  L(19,48,539,48,gold,1.8,'4 3')+small(34,39,'29',gold),
  'Chiều cao '+p.join(', ')+' cm. Có '+t+' tờ trọn vùng.'),
 st(['Tổng',sum(p)+' cm'],['Trung bình',avg(p)+' cm'],['Đủ vùng',t]),'Khi cần ít nhất 29 cm trên cùng một tờ, bốn tờ đủ sẽ đòi ít nhất 116 cm. Trong hình có '+t+' tờ đạt.']
})
M(74,7,'khoang-long','Mười người trong năm phút','Sổ chỉ ghi tổng khách từ phút 20 đến 24. Mỗi cột là một phút. Hãy nhìn hai phút 22 và 23 ở cả ba cách chia cùng tổng.',({a,pick})=>{
 let p=[[2,2,2,2,2],[5,4,0,0,1],[0,0,7,3,0]][a],z=p[2]+p[3];
 return [pick(['Chia đều','Ở ngoài','Ở trong']),
  pan([['Khách',p,8,[sky,sky,gold,gold,sky],{h:76,lab:['20','21','22','23','24']}]]),
  st(['Phút 20 tới 24',sum(p)],['Phút 22 và 23',z],['Tỷ lệ',z*10+'%']),a===0?'Mỗi phút hai người. Bốn trên mười phù hợp với cách chia sẵn có này.':'Hai phút vẫn dài hai phần năm khoảng rộng, còn tỷ lệ người trong đó là '+(z*10)+'%. Không có giả thiết chia đều.']
})
M(74,8,'hien-khong','Bảng hiện số phần trăm nguyên','Giả định 500 tờ đã được xem trọn. Bảng nhỏ chỉ hiện phần trăm được làm tròn tới số nguyên gần nhất. Hãy tìm lúc lần đầu hiện số 1.',({s})=>{
 const k=s.k??2;
 return [range('k','Tờ có dấu',k,0,7),svg(209,
  times(500,i=>box(14+10.6*(i%50),11+10*Math.floor(i/50),8.5,8.2,i<k?gold:sub,1,i<k?1:.12))+
  small(282,137,'Mỗi ô là một tờ · 10 hàng, mỗi hàng 50')+
  chit(13,151,246,43,'Chính xác '+pct(k/500),gold)+chit(279,151,267,43,'Hiện '+pct(k/500,0),mint),
  k+' tờ mang dấu, '+pct(k/500)+', bảng hiện '+pct(k/500,0)+'.'),
  st(['Tờ có dấu',k],['Tỷ lệ thật',pct(k/500)],['Số trên bảng',pct(k/500,0)]),k<3?'Cả không, một hoặc hai tờ đều cho cùng chữ 0% trên bảng.':'Từ ba tờ, mức 0,6% làm tròn thành 1%. Đến bảy tờ, bảng vẫn ghi 1%.','Đây là quy ước của bảng áp phích. Hình sách chỉ cho phép nhận xét nét nào tách khỏi đáy ở độ phân giải đã in.']
})
M(74,9,'thoi-diem','Hai sự kiện cùng ghi lúc mười giờ','Sổ chỉ ghi phần giờ. Mở phần phút rồi đối thời điểm chụp với lúc dấu được đóng. Tờ giấy luôn còn dấu tới trưa sau khi được đóng.',({a,pick})=>{
 const d=a?40:5,ph=a?5:40,x=m=>56+m*7.4;
 return [pick(['Dấu lúc 10 giờ 05','Dấu lúc 10 giờ 40']),
  svg(194,box(x(d),76,x(60)-x(d),24,gold,2,.19)+
   L(x(0),88,x(60),88,sub,1.4)+
   times(2,i=>{let m=i?ph:d,c=i?mint:gold;return L(x(m),57,x(m),111,c,2.5)+dot(x(m),88,6,c)+
   tx(x(m),43,(i?'Ảnh ':'Dấu ')+'10 giờ '+(m===5?'05':'40'),c,15)})+
   times(5,i=>small(x(i*15),132,i===4?'11 giờ':'10 giờ '+(i===0?'00':i*15)))+
   small(280,171,'Dải cam là thời gian đã có dấu trên giấy',gold),
   'Dấu lúc 10 giờ '+d+', ảnh lúc 10 giờ '+ph+'.'),
   st(['Sổ ghi','10 giờ'],['Ảnh thấy dấu',a?'Không':'Có'],['Trưa có dấu','Có']),a?'Ảnh chụp khi tờ chưa có dấu. Tới trưa tờ đã có dấu.':'Ảnh chụp sau khi dấu đã có. Nếu chỉ giữ nhãn giờ, không còn phân biệt được hai câu chuyện.']
})
M(74,10,'tam-tranh','Một chi tiết có liên quan thế nào?','Xét riêng từng ảnh được giao. Muốn đếm hết cây phải thấy trọn vùng giữa. Muốn đọc chữ phải thấy góc dưới. Những thông tin nào có thể rút ra từ riêng một ảnh?',({a,pick})=>{
 let t=a!==1,d=a!==2;
 let ds=times(3,i=>{
  let x=144+i*117;
  return L(x,75,x,145,mint,5)+L(x,114,x-23,94,mint,3)+dot(x,65,31,mint,.7)+dot(x-21,85,19,mint,.83)+dot(x+18,81,20,mint,.9)
 });
 return [pick(['Ảnh trọn','Chân giấy','Giữa tranh']),
  svg(223,box(27,11,506,198,sub,5,.09)+(t?ds+L(84,145,456,145,sky,1.5):tx(280,87,'Vùng cây nằm ngoài ảnh',sub,16))+
   (d?chit(375,159,137,36,'Bản sao',gold):small(287,183,'Góc dấu nằm ngoài ảnh'))+L(40,152,518,152,sub,1,'3 5'),
  'Thấy '+(t?'đủ ba cây':'phần chân')+(d?' và dấu.':', không nhìn được vùng dấu.')),
  st(['Đếm cây',t?'3':'Chưa rõ'],['Đọc góc dấu',d?'Được':'Không'],['Biết bản gốc','Chưa']),['Nhìn được hai vùng nhưng còn thiếu hồ sơ về nguồn gốc.','Có thể đọc chữ ở chân giấy. Ngoài khung còn có thể có cây.','Đủ vùng để đếm ba cây. Không thấy vùng đặt dấu, nên không thể kết luận không dấu.'][a]]
})
M(74,11,'doi-loai','Đổi giả thiết cho hai loại dấu','Trong mười tờ, tám chân rõ cho thấy hai dấu Bản sao. Sáu cạnh rõ cho thấy ba dấu Mượn. Hai loại ở hai vùng và có thể cùng có mặt. Đổi thông tin giả định ở những vùng bị khuất.',({s})=>{
 const k=s.k??2,r=s.d??0,x=2+k,y=3+r;
 const draw=(z,m,ini,known,col,head)=>times(10,i=>{
  let v=i<known?i<ini?'Có':'Vắng':i-known<m?'Có':'Vắng';
  return chit(10+i*54,z,51,37,v,i<known?v==='Có'?col:sub:gold,.16,14)
 })+small(15,z-10,head,col,'start')+L(8+54*known,z-4,8+54*known,z+43,gold,2);
 return [range('k','Bản sao trong hai chân khuất',k,0,2)+range('d','Mượn trong bốn cạnh khuất',r,0,4),
  svg(213,draw(41,k,2,8,mint,'Bản sao · Tám chân đã rõ')+draw(128,r,3,6,sky,'Mượn · Sáu cạnh đã rõ')+small(280,195,'Sau vạch là giả thiết · Hai hàng không ghép theo cột',gold),
   'Bản sao có thể có '+x+' tờ. Mượn có thể có '+y+' tờ.'),
  st(['Bản sao',x],['Mượn',y],['Nhiều hơn',x>y?'Bản sao':x<y?'Mượn':'Bằng nhau']),'Số đã thấy ở mỗi hàng luôn là hai và ba dấu. Khi tính cả mười tờ, '+(x===y?'hai loại có thể ngang nhau.':'dấu '+(x>y?'Bản sao':'Mượn')+' nhiều hơn trong phương án đang xem.')+' Ghép hai hàng theo cùng cột sẽ tự thêm thông tin chưa biết.']
})

})();

;(()=>{
// Đếm theo tờ, theo màu và theo người là ba việc riêng.
function phieu75(a){
 const ds=[[0,0,0,0,0],[0,0,1,1,2],[0,1,2,3,4]][a],cent=(i,n)=>280+94*(i-(n-1)/2),m=uniq(ds).length;
 return svg(226,small(280,25,'Người tự bỏ phiếu theo giả định')+
  times(5,i=>L(cent(ds[i],m),75,cent(i,5),144,ds[i]===0?gold:sky,2))+
  times(m,i=>chit(cent(i,m)-32,40,64,35,i+1,i===0?gold:sky))+
  times(5,i=>{
   let x=cent(i,5);
   return box(x-40,142,80,53,mint,4,.15)+box(x-40,142,80,6,mint,1)+tx(x,177,'Xanh',mint,16)
  })+small(280,217,'Năm tờ giấy đang có mặt'),
  'Năm phiếu đều ghi Xanh. Giả định từ '+m+' người, mỗi người bỏ một phiếu tự chọn và có thể có bản in lại.')
}
covers[75]=()=>phieu75(1);
M(75,1,'nam-to','Cùng năm tờ Xanh','Dây nối là thông tin bổ sung giả định về người đã bỏ phiếu. Thử đổi nguồn gốc mà vẫn giữ nguyên năm chữ Xanh trên mặt giấy.',({a,pick})=>{
 const m=1+2*a;
 return [pick(['Một người','Ba người','Năm người']),phieu75(a),st(['Tên màu',1],['Số tờ',5],['Số người',m]),'Cả ba hình đều có một màu gặp năm lần. Trong giả định này có '+(5-m)+' bản in thêm. Nếu chỉ có mặt giấy, không biết dây nối nào chính xác.']
})
M(75,2,'sau-so','Khi thêm đúng một lá phiếu','Tách số màu, số tờ trong nhóm lặp và số tờ vượt một cho từng màu. Thử thêm Xanh, thêm Vàng hoặc thêm hẳn một màu mới.',({a,pick})=>{
 let p=[4+(a===1),2,1+(a===2),1,...a===3?[1]:[]],n=sum(p),d=p.length,s=p.filter(x=>x===1).length;
 return [pick(['Ban đầu','Thêm Xanh','Thêm Vàng','Thêm Cam']),rr([['Màu',['Xanh','Đỏ','Vàng','Tím','Cam'].slice(0,d),ink],['Số tờ',p,mint],['Đơn hiện',p.map(z=>z===1?'Có':'Không'),sky],['Vượt 1',p.map(z=>z-1),gold]]),
  st(['Màu lặp',d-s],['Tờ ở màu lặp',n-s],['Tờ vượt một',n-d]),'Có '+n+' tờ của '+d+' màu, '+s+' màu đơn hiện. '+['Đếm sáu tờ thuộc màu lặp nhưng chỉ bốn lượt vượt một.','Thêm Xanh chỉ tăng số tờ ở màu đã lặp.','Cả tờ Vàng cũ lẫn tờ Vàng mới cùng vào nhóm lặp.','Thêm màu Cam làm cả số tờ lẫn số màu tăng một, phần vượt một giữ nguyên.'][a]]
})
M(75,3,'hai-dau','Dấu cho biết bàn hay từng vé?','Bốn tờ cùng ghi Xanh. Ba dấu tròn và một dấu vuông. Một người chỉ có một vé và thuộc một bàn. Có thể có nhiều bản in cho một phiếu.',({a,pick})=>{
 let lo=a===2?1:2,hi=a===0?2:4;
 const rows=[['1','1','1','2'],['1','1','1','2'],['1','1','1','1']],many=[['1','1','1','2'],['1','2','3','4'],['1','2','3','4']];
 return [pick(['Mỗi vé một dấu riêng','Mỗi bàn một dấu','Chưa rõ ý nghĩa']),rr([['Dấu',['Tròn','Tròn','Tròn','Vuông'],gold],['Ít người',rows[a],sky],['Đông nhất',many[a],mint]]),
  st(['Ít nhất',lo],['Nhiều nhất',hi],['Khả năng số người',hi-lo+1]),['Hai dấu riêng xác nhận hai vé.','Hai bàn cần hai người. Mỗi trong ba tờ tròn có thể thuộc người riêng.','Hình tròn và vuông chưa có quy ước. Không biết một người có thể có cả hai dấu hay không.'][a]+' Những số trong một hàng là tên người giả định.']
})
M(75,4,'nguon-tin','Ba bản tin báo thư viện đóng cửa','Biết hôm nay thư viện mở, mỗi người có xác suất một phần năm báo nhầm. Giả sử các nguồn riêng độc lập. Thử thay một số tờ bằng bản sao của cùng một lời báo.',({a,pick})=>{
 let n=3-a,r=5**n;
 return [pick(['Ba người','Hai người','Một người']),
  svg(224,times(3,i=>{
   let x=108+172*i,id=Math.min(i,n-1);
   return chit(x-64,34,128,41,'Nguồn '+(id+1),id===0?gold:id===1?sky:mint)+
    L(x,75,x,122,line,2)+chit(x-64,122,128,41,i<n?'Lời báo':'Bản sao',i<n?ink:sub)
  })+tx(280,202,'Cần '+n+' nguồn cùng báo nhầm',ink,16),
  'Ba mẩu tin có '+n+' người báo tin riêng. Điều kiện là thư viện thật sự mở.'),
  st(['Nguồn riêng',n],['Ba tin đều sai','1/'+r],['Phần trăm',pct(1/r)]),
  'Xác suất ba tờ cùng báo sai khi thư viện mở là '+pct(1/r)+'. Mỗi bản sao trung thành chỉ lặp kết quả người báo, không thêm một lần độc lập.','Tỷ lệ này không trả lời xác suất thư viện đang mở khi đã thấy ba tờ báo đóng.']
})
M(75,5,'mau-nao','Đổi người thắng bằng một dòng chú thích','Số tờ là 4 Xanh, 2 Đỏ, 1 Vàng, 1 Tím. Giả định bốn bản Xanh cùng từ một người, mọi tờ khác có người riêng.',({a,pick})=>{
 const p=[[4,2,1,1],[1,2,1,1],[1,1,1,1]][a],n=sum(p);
 return [pick(['Theo tờ','Theo người','Theo tên màu']),
  pan([['Đếm',p,4,[mint,red,gold,sky],{h:75,lab:['Xanh','Đỏ','Vàng','Tím']}]]),
  st(['Mẫu số',n],['Phần Đỏ',pct(p[1]/n)],['Đứng đầu',['Xanh','Đỏ','Hòa'][a]]),['Tấm giấy có thể được lặp. Xanh đứng đầu theo số tờ.','Đỏ có hai trong năm người. Cả bốn màu khác nhau chỉ cần năm người cho xấp tám tờ.','Mỗi màu một tên là danh mục, không giữ tần số người tự chọn.'][a]]
})
M(75,6,'ty-le-tua','Tỷ lệ đầu hình không đếm riêng màu một phiếu','Mỗi hàng là một màu. Gạch ngang các tờ vượt một để nhìn rõ cách đếm số tên. Đổi cách chia tám tờ và quan sát các tỷ lệ.',({a,pick})=>{
 let p=[[4,2,1,1],[2,2,2,2],[5,1,1,1],[4,4]][a],d=p.length,s=p.filter(t=>t===1).length;
 return [pick(['4, 2, 1, 1','2, 2, 2, 2','5, 1, 1, 1','4, 4']),svg(63+d*42,
  tx(278,23,'Mỗi hàng có một ô đầu tiên',ink,16)+p.map((z,i)=>{
    let y=43+i*42;
    return tx(101,y+22,['Xanh','Đỏ','Vàng','Tím'][i],sub,16,'end')+times(z,j=>{const x=121+79*j;return box(x,y,68,32,j?sub:mint,3,j?.23:.68)+
      (j?L(x+6,y+16,x+62,y+16,gold,2.5):dot(x+34,y+16,5,deep))})
  }).join(''),p.join(', ')+' phiếu theo màu, '+d+' màu, '+s+' đơn hiện.'),
  st(['Màu trên tờ',pct(d/8)],['Đơn hiện trên tờ',pct(s/8)],['Vượt một',8-d]),'Các ô có gạch chỉ phần vượt một. '+(s?'Màu một phiếu có hàng không gạch.':'Mọi hàng có từ hai tờ trở lên.')+' Dấu gạch không có nghĩa người đó bỏ phiếu sai.']
})
M(75,7,'hai-mau-so','Một tử số đi với hai mẫu số','Ở mức một, đếm các màu chỉ gặp một lần. Đổi một phiếu Xanh cho Cam mới hoặc chuyển sang hai màu ngang nhau. Kiểm xem hai tỷ lệ cùng bằng không khi nào.',({a,pick})=>{
 const p=[[4,2,1,1],[3,2,1,1,1],[4,4]][a],d=p.length,s=p.filter(t=>t===1).length;
 return [pick(['Bốn màu','Thêm Cam, bớt Xanh','Hai nhóm bốn']),svg(218,ring(136,74,52,s,d,'Đỏ · Theo tên',red)+ring(425,74,52,s,8,'Xanh · Theo tờ',sky)+
  tx(280,200,'Số tờ mỗi màu   '+p.join('   ·   '),ink,15),'Có '+d+' màu, '+s+' màu đơn hiện trên tám tờ.'),
  st(['Tựa',pct(d/8)],['Đỏ mức 1',pct(s/d)],['Xanh mức 1',pct(s/8)]),s?'Tỷ lệ trên tựa nhân tỷ lệ ở vòng đỏ cho tỷ lệ ở vòng xanh. Tử ở cả hai vòng là '+s+'.':'Hai vòng đều không có màu đơn hiện nhưng vẫn có hai loại. Không thể dùng tỷ số của hai số không để khôi phục tỷ lệ đầu hình.']
})
M(75,8,'loai-va-luot','Đổi mẫu số và nhớ đổi cả tử','Bốn màu được 4, 2, 1 và 1 phiếu. Mỗi cặp cột nằm ở một mức k, tức số tờ của từng màu. Tìm hai lý do khác nhau khiến hai cột ngang nhau.',({s})=>{
 let k=s.k??2,c=[2,1,0,1],m=c[k-1];
 return [range('k','Mức số tờ mỗi màu',k,1,4),
  svg(277,box(86+111*(k-1),42,102,200,sub,3,.12)+
   dot(129,18,6,red)+tx(144,24,'Theo màu',red,16,'start')+dot(337,18,6,sky)+tx(352,24,'Theo tờ',sky,16,'start')+
   times(4,i=>{let y=212-48*i;return L(81,y,527,y,line,1,'3 3')+small(69,y+5,i*25+'%',sub,'end')})+
   times(4,i=>{
    let x=96+i*111,h=c[i]/4,l=(i+1)*c[i]/8;
    return bar(x,212,34,192,h,red)+bar(x+46,212,34,192,l,sky)+tx(x+17,202-192*h,pct(h),ink,14)+tx(x+63,202-192*l,pct(l),ink,14)+tx(x+40,238,i+1,i===k-1?mint:sub,17)
   })+small(286,265,'Số tờ mỗi màu, k'),
   'Mức '+k+' gồm '+m+' màu trong bốn, '+k*m+' tờ trong tám.'),
  st(['Màu ở mức k',m],['Đỏ',pct(m/4)],['Xanh',pct(k*m/8)]),['Có hai màu, mỗi màu chỉ một tờ. Gộp lại là hai tờ. Tử bằng nhau nhưng mẫu xanh gấp đôi.','Một trong bốn màu và hai trong tám tờ cùng là 25%. Mỗi màu ở mức này có đúng số tờ bình quân.','Mức ba rỗng. Hai cột cùng bằng không vì chẳng có màu nào đúng ba tờ.','Một màu ở mức bốn đã chiếm nửa số tờ. Cột xanh cao hơn cột đỏ.'][k-1]]
})
M(75,9,'cap-khac-to','Hai tờ khác nhau cùng màu','Mỗi ô phía trên đường chéo biểu diễn một cặp. Số ở đầu cột chỉ tờ thứ hai, đầu hàng chỉ tờ thứ nhất. Mỗi cặp chỉ đọc một lần. Thử đếm dấu tròn trước.',({s})=>{
 const k=s.k??4,t=choose(k,2)+choose(8-k,2),x=i=>70+24*i,y=i=>50+24*i;
 let g=svg(251,times(8,i=>{
  const col=i<k?mint:gold;
  return tx(x(i),25,i+1,col,15)+tx(36,y(i)+6,i+1,col,15)+times(8,j=>{
   if(j<=i)return j===i?L(x(j)-7,y(i)-7,x(j)+7,y(i)+7,line,1.5):'';
   let ok=(i<k)===(j<k);return box(x(j)-10,y(i)-10,20,20,ok?col:sub,2,ok?.19:.09)+(ok?dot(x(j),y(i),5,col):L(x(j)-4,y(i),x(j)+4,y(i),sub,1.6))
  })
 })+tx(398,46,k+' Xanh và '+(8-k)+' Vàng',ink,17,'middle',650)+
  times(3,i=>tx(430,95+39*i,['Cặp Xanh','Cặp Vàng','Khác màu'][i],sub,16,'end')+
   tx(464,95+39*i,[choose(k,2),choose(8-k,2),k*(8-k)][i],[mint,gold,sub][i],17,'start'))+
   small(410,219,'Chấm tròn chỉ cặp cùng màu'),
  'Có '+t+' trong 28 cặp trùng màu với '+k+' tờ Xanh và '+(8-k)+' tờ Vàng.');
 return [range('k','Số tờ Xanh',k,1,7),g,st(['Loại trên lượt','25%'],['Cặp trùng',t+'/28'],['Xác suất',pct(t/28,2)]),'Mẫu số 28 vì mỗi cặp khác tờ không kể thứ tự. '+(k===4?'Bốn với bốn cho số cặp trùng ít nhất.':'Đổi số Xanh thành '+(8-k)+' chỉ đổi tên màu của hai nhóm. Số cặp trùng giữ nguyên.')]
})
M(75,10,'muoi-hai','Ba tỷ lệ cùng giữ nguyên','Mười hai phiếu, năm màu, hai màu đơn hiện. Thử cả bốn cách phân bố hợp lệ, tìm hai cách có cùng một màu nhận đúng hai phiếu nhưng khác số cặp.',({a,pick})=>{
 const p=[...[[6,2,2],[5,3,2],[4,4,2],[4,3,3]][a],1,1],pairs=p.map(z=>choose(z,2));
 return [pick(['6, 2, 2','5, 3, 2','4, 4, 2','4, 3, 3']),
  rr([['Thứ tự',seq(5),ink],['Số tờ',p,(v)=>v===2?gold:mint],['Số cặp',pairs,sky]]),
  st(['Đỏ mức 1','40%'],['Màu hai tờ',p.filter(z=>z===2).length],['Cặp trùng',sum(pairs)+'/66']), 'Tựa luôn là 5/12, điểm xanh ở một luôn là 2/12. '+(a===1||a===2?'Có đúng một màu nhận hai tờ. Thử đổi giữa hai hàng 5, 3, 2 và 4, 4, 2.':'Cùng giữ ba tỷ lệ nhưng có thể đổi cả số cặp cùng màu.') ]
})
M(75,11,'bon-ten','Còn bốn tên, tần số đã đi đâu?','Danh mục đã biết có đúng bốn tên và tổng tám phiếu. Thử đặt cạnh danh mục từng bảng có thể đã cho nó.',({a,pick})=>{
 let p=[[4,2,1,1],[2,2,2,2],[5,1,1,1],[3,3,1,1],[3,2,2,1]][a],one=p.filter(z=>z===1).length;
 return [pick(['4 và 2','Chia đều','Có nhóm 5','Hai nhóm 3','Có 3, 2, 2']),
  rr([['Tên',['Xanh','Đỏ','Vàng','Tím'],ink],['Số tờ',p,mint],['Còn tên',['Có','Có','Có','Có'],gold]]),
  st(['Tên trên tờ','4/8'],['Đơn hiện',one],['Đông nhất',Math.max(...p)]),'Có '+p.filter(x=>x===Math.max(...p)).length+' màu đạt số tờ cao nhất. Danh mục và tổng có thể giống hệt khi người thắng và mức tập trung đã đổi.']
})

})();

;(()=>{
// Hình quán, vị trí và chiều cao của mốc được tách trên hai trục.
function quan76(k){
 const t=[k,2,36-2*k,2,k],m=Math.max(...t),x=i=>112+95*i;
 return svg(243,L(67,193,536,193,sub,1.5)+
  [0,10,20,30].map(z=>small(55,198-z*4,z,sub,'end')+L(67,193-z*4,536,193-z*4,line,1,'4 3')).join('')+
  times(5,i=>bar(x(i)-27,193,54,144,t[i]/36,t[i]===m?gold:sky)+tx(x(i),183-t[i]*4,t[i],ink,16)+
   small(x(i),221,(8+i*2)+' giờ',i===2?mint:sub))+
   small(16,22,'Khách',sub,'start')+tx(300,17,'Giờ trung bình luôn là 12',mint,15)+L(255,202,349,202,mint,2.5),
   'Lượt đến lúc 8, 10, 12, 14 và 16 giờ là '+t.join(', ')+'.')
}
covers[76]=()=>quan76(18);
M(76,1,'hai-dinh','Lúc trưa có bao nhiêu người vừa tới?','Quán có 40 khách, hai người tới lúc 10 và hai lúc 14 giờ. Chia số còn lại vào hai đầu ngày và chính giữa, giữ hai đầu bằng nhau.',({s})=>{
 const k=s.k??18;
 return [range('k','Khách tới mỗi đầu ngày',k,0,18),quan76(k),st(['Trưa có',36-2*k],['Đỉnh cao nhất',Math.max(k,36-2*k)],['Mốc đông nhất',k===12?3:k<12?1:2]),k===12?'Ba mốc có cùng 12 lượt. Trung bình vẫn ở 12 giờ.':k<12?'Khách mới đến đông nhất đúng lúc trung bình. Tăng mỗi đầu thêm một sẽ làm giữa giảm hai.':'Hai đỉnh nằm ở 8 và 16 giờ, trưa có ít người mới tới hơn. Muốn biết quán vắng hay đông còn cần giờ ra.','Ở 12 khách mỗi đầu, còn 36 trừ hai lần 12 bằng 12 khách đến giữa trưa. Đây là mức duy nhất cả ba mốc cùng đông nhất.']
})
M(76,2,'hai-truc','Đọc một đỉnh theo hai hướng','Hình đặt hai điểm gần các đỉnh lớn ở trang 647 lên cùng một thang. Chọn một màu rồi đọc dọc xuống trục điểm và ngang về số lượt. Hai chấm là số ước đọc.',({a,pick})=>{
 const vx=[9,26],vy=[2100,930],x=v=>80+12*v,y=v=>188-v*.065;
 return [pick(['Đỉnh đỏ','Đỉnh vàng cam']),
  svg(250,L(80,188,516,188,sub)+L(80,24,80,188,sub)+
  [0,1000,2000].map(t=>small(68,y(t)+4,nf(t),sub,'end')).join('')+
  times(8,i=>small(x(5*i),212,i*5))+
  L(x(vx[a]),188,x(vx[a]),y(vy[a]),ink,1.6,'4 4')+L(80,y(vy[a]),x(vx[a]),y(vy[a]),ink,1.6,'4 4')+
  times(2,i=>dot(x(vx[i]),y(vy[i]),i===a?9:5,i?gold:red,i===a?1:.38))+
  tx(18,23,'Lượt',sub,14,'start')+tx(301,239,'Điểm trung bình của từng lượt',ink),
  'Hai điểm ước đọc xấp xỉ 9 với 2.100 lượt và 26 với 930 lượt.'),
  st(['Điểm gần',vx[a]],['Số lượt gần',nf(vy[a])]),a?'Đỉnh vàng cam ở mức điểm lớn hơn nhưng độ cao nhỏ hơn. Vị trí ngang cao hơn về điểm chưa nói tổng số lượt lớn hơn.':'Số chín là mức điểm, không phải số lượt. Độ cao của điểm đỏ chỉ số lần gặp mức đó trong dãy đang đọc.']
},raw(76,647))
M(76,3,'mot-dinh','Tổng ba ô và độ cao một ô','Quán Hẻm có đúng 20 lượt tới giữa ngày. Quán Góc có khách chia đều vào ba mốc. Có lúc nào cả ba cột Góc vẫn thấp hơn nhưng tổng đã cao hơn Hẻm?',({s})=>{
 let k=s.k??9;
 return [range('k','Mỗi mốc ở quán Góc',k,4,10),pan([['Hẻm',[0,20,0],20,gold,{lab:['10 giờ','12 giờ','14 giờ'],h:75}],['Góc',[k,k,k],20,mint,{lab:['10 giờ','12 giờ','14 giờ'],h:75}]]),
 st(['Tổng Hẻm',20],['Tổng Góc',3*k],['Góc trừ Hẻm',sign(3*k-20)]),k>=7?'Ba cột cùng thấp hơn đỉnh Hẻm nhưng tổng đã lớn hơn. Mỗi ô chứa những lượt khác nhau.':'Khi mỗi ô của Góc có sáu lượt hoặc ít hơn, cả tổng và đỉnh của Góc đều thấp hơn Hẻm.']
})
M(76,4,'trang-chieu','Một trang chưa in được','Hai trang đầu xác nhận 24 đúng, sáu trễ. Còn mười lượt ở trang chiều chưa thấy. Chọn một khả năng cho mười lượt đó và so với 80% trên hai trang đã đọc.',({s})=>{
 const k=s.k??8,so=24+k;
 return [range('k','Giả sử chiều đúng hẹn',k,0,10),
  svg(211,small(146,26,'Ba hàng trên đã biết')+times(40,i=>{
   let x=14+(i%10)*27,y=39+Math.floor(i/10)*36,d=i<24||i>=30&&i<30+k;
   return box(x,y,23,27,d?mint:gold,3,i<30?.79:.36)+tx(x+11.5,y+19,d?'✓':'×',ink,14)
  })+L(11,142,289,142,sub,1.4,'4 3')+small(148,201,'Hàng dưới là giả định')+
   ring(428,85,56,so,40,'Cả ngày trong giả định',sky),so+' trong 40 đúng hẹn theo giả định.'),
  st(['Đã quan sát','80%'],['Cả ngày',pct(so/40)],['Chênh điểm %',sign((k-8)*2.5)]),k===8?'Tỷ lệ trùng với hai buổi đầu. Đây chỉ là một khả năng của trang vắng.':'Khi chưa thấy trang, cả khoảng 60% đến 85% vẫn có thể xảy ra. Không được gán sẵn mười trường hợp là đúng hay trễ.']
})
M(76,5,'nghich-ly','Hai quầy hơn kém thế nào?','Lúc vắng, A đúng hẹn 90%, B 80%. Lúc đông, A 60%, B 50%. Giữ quầy B ở 80 lượt vắng và mười lượt đông. Đổi cơ cấu 90 lượt A.',({s})=>{
 const k=s.k??10,p=54+.3*k,z=69;
 return [range('k','Lượt lúc vắng ở A',k,10,80,10),svg(263,
   times(3,i=>{
    const y=42+75*i,a=[.9,.6,p/90][i],b=[.8,.5,z/90][i];
    return tx(92,y+7,['Vắng','Đông','Gộp'][i],sub,16,'end')+
     [a,b].map((v,j)=>{let c=j?gold:mint;return tx(119,y-8+27*j,j?'B':'A',c,14)+box(137,y-24+27*j,v*308,19,c,3,.79)+tx(457,y-8+27*j,pct(v,2),c,15,'start')}).join('')
   })+small(280,249,'Đúng hẹn trong nhóm của từng quầy'),
   'A hơn mỗi hoàn cảnh 10 điểm phần trăm. Gộp lại A đúng '+p+' trong 90, B đúng 69 trong 90.'),
   st(['A đúng',p],['B đúng',z],['Hiệu điểm %',sign((p-z)*100/90,2)]),p===z?'Ở mức 50, hai quầy cùng 69 lượt đúng hẹn. Cơ cấu khác đã bù vừa chênh lệch từng hoàn cảnh.':p<z?'A vẫn hơn trong từng tình huống. Quầy A gặp đông khách quá thường xuyên nên có tổng lượt đúng hẹn thấp hơn.':'Tỷ lệ gộp của A cũng cao hơn B. Khi hai quầy cùng cơ cấu, chênh lệch trở lại mười điểm phần trăm.']
})
M(76,6,'bon-quay','Một tờ có thể làm lệch bao nhiêu?','Quầy A có 90 trên 97 tờ hài lòng. B, C, D mỗi nơi một tờ, B hài lòng và D chưa hài lòng. Thử thay câu trả lời duy nhất ở C.',({a,pick})=>{
 const p=[90,1,a,0],t=[97,1,1,1],r=p.map((v,i)=>v/t[i]);
 return [pick(['C chưa hài lòng','C hài lòng']),
  rr([['Quầy',['A','B','C','D'],ink],['Tổng',t,sub],['Hài lòng',p,mint],['Tỷ lệ',r.map(v=>pct(v,2)),gold]]),
  st(['Theo từng tờ',pct(sum(p)/100)],['Theo từng quầy',pct(avg(r),2)]),a?'Một tờ đổi câu trả lời, bình quân theo quầy tăng 25 điểm phần trăm trong khi theo tờ chỉ tăng một.':'Một tờ ở C đang đại diện cho cả quầy khi bốn nơi ngang trọng số. Đừng biến một tờ này thành kết luận cho mọi ngày.']
})
M(76,7,'truoc-sau','Có bao nhiêu thẻ cho mười ảnh?','Luôn năm ảnh trước và năm ảnh sau. Mỗi thẻ có ít nhất một ảnh và nhiều nhất một ảnh mỗi mặt. Các đường nối chỉ hai ảnh được xác nhận cùng thẻ.',({s})=>{
 const k=s.k??3;
 return [range('k','Thẻ đủ hai ảnh',k,0,5),svg(206,
  tx(73,54,'Trước',sub,16,'end')+tx(73,168,'Sau',sub,16,'end')+
  times(5,i=>{
   let x=97+i*89,c=i<k?mint:gold;
   return (i<k?L(x+31,71,x+31,141,mint,3):'')+chit(x,28,62,43,i+1,c)+chit(x,141,62,43,i<k?i+1:6+i-k,c)
  }),k+' thẻ đủ hai ảnh, '+(10-2*k)+' thẻ một ảnh.'),
  st(['Số thẻ',10-k],['Đủ theo thẻ',pct(k/(10-k),2)],['Ảnh từ thẻ đủ',pct(k/5)]),'Mỗi số là tên một thẻ. '+k+' thẻ đủ hai mặt cho '+(2*k)+' ảnh. Hai tổng năm và năm chưa cho biết có bao nhiêu đường nối.']
})
M(76,8,'mat-ro','Hai tổng có cho một phần chung?','Một trăm thẻ đủ hai ảnh. Mặt trước rõ ở 80 thẻ, mặt sau rõ ở 75. Giữ nguyên hai tổng đó. Mỗi ô trong lưới là một thẻ.',({s})=>{
 const k=s.k??60,m=[k,80-k,75-k,k-55],col=[mint,sky,gold,sub];
 return [range('k','Cả hai mặt rõ',k,55,75),
  svg(231,times(100,i=>{
   let j=i<k?0:i<80?1:i<155-k?2:3;
   return box(19+(i%10)*21,13+21*Math.floor(i/10),18,18,col[j],3,j===3?.22:.78)
  })+times(4,i=>box(276,34+i*47,18,18,col[i],3,i===3?.22:.78)+tx(308,49+i*47,['Cả hai rõ','Chỉ trước rõ','Chỉ sau rõ','Cả hai mờ'][i],ink,16,'start')+tx(527,49+i*47,m[i],col[i],16,'end')),
  'Cả hai rõ, chỉ trước, chỉ sau, cả hai mờ lần lượt '+m.join(', ')+'.'),
  st(['Rõ cả hai',k],['Chỉ một',155-2*k],['Cả hai mờ',k-55]),k===60?'Sáu mươi phù hợp phép nhân tỷ lệ khi độc lập. Hai tổng 80 và 75 không buộc các mặt phải độc lập.':'Hai tổng vẫn là 80 và 75. Với '+k+' thẻ đủ rõ, còn '+(k-55)+' thẻ không đọc rõ cả hai mặt.']
})
M(76,9,'lam-tron','Cùng một dòng 70,12%','So số gốc ở trang 652 với các tử số giả định xung quanh. Giữ mẫu số một triệu, làm tròn tới hai số lẻ, đúng nửa thì lên. Chỉ số ở nút giữa là số sách in.',({a,pick})=>{
 let n=[701149,701150,701191,701249,701250][a],r=Math.floor((n+50)/100)*100,x=m=>34+4.1*(m-701140);
 return [pick(['701.149','701.150','701.191','701.249','701.250']),
  svg(202,note('Khoảng cho cùng kết quả 70,12%')+
   L(x(701140),112,x(701260),112,sub,1.6)+box(x(701150),103,x(701250)-x(701150),18,mint,2,.4)+
   dot(x(701150),112,7,mint)+dot(x(701250),112,8,mint)+dot(x(701250),112,5,deep)+
   L(x(n),83,x(n),103,gold,2)+dot(x(n),83,5,gold)+
   tx(280,65,'Tử số '+nf(n),ink,17)+tx(x(701150),149,'701.150',mint,16)+tx(x(701250),149,'701.250',mint,16)+small(280,184,'Nhận đầu trái · Không nhận đầu phải'),
   'Đang xem '+nf(n)+' trên một triệu, hiện '+nf(r/10000,2)+' phần trăm.'),
  st(['Trước làm tròn',nf(n/10000,4)+'%'],['Trên bảng',nf(r/10000,2)+'%'],['Nhân ngược lệch',sign(r-n)]),a===2?'Đây là tử số in trong sách. Nhân ngược tỷ lệ làm tròn cho số cao hơn chín.':'Đây là trường hợp giả định. '+(r===701200?'Vẫn hiện 70,12% dù số đếm đã khác.':'Số đếm đã vượt ra ngoài các giá trị cùng hiện 70,12%.')]
},'Đọc số · Handbook 76 · tr. 652 và ví dụ làm tròn')
M(76,10,'nhanh-sai','Một trăm nằm trong tập nào?','Hai nhãn bên dưới là hai phần của 107 trường hợp sai. Giữ nguyên một trăm trường hợp quá dài rồi đổi nhóm đang làm mẫu số.',({a,pick})=>{
 const n=a?107:74260;
 return [pick(['Toàn bộ','Chỉ phần sai']),
  svg(225,L(280,55,280,73,line,2)+L(132,73,430,73,line,2)+L(132,73,132,95,line,2)+L(430,73,430,95,line,2)+
  chit(164,12,232,44,'Tất cả 74.260',a?sub:sky)+chit(23,94,218,42,'Đúng 74.153',sub)+chit(321,94,218,42,'Sai 107',a?sky:ink)+
  L(430,136,430,150,line,2)+L(264,150,463,150,line,2)+L(264,150,264,165,line,2)+L(463,150,463,165,line,2)+
  chit(174,165,180,42,'Quá ngắn 7',sub)+chit(375,165,176,42,'Quá dài 100',gold),
  'Đúng 74.153, sai 107 gồm bảy và một trăm. Tính trên '+nf(n)+'.'),
  st(['Tử số',100],['Mẫu số',nf(n)],['Phần trăm',pct(100/n,a?2:5)]),a?'Một trăm chiếm đa số trong nhóm sai. Hai dòng nhỏ bên dưới đã được tính vào 107.':'Tỷ lệ in cho một trăm trên mọi lượt được đánh giá. Không cộng 107 thêm một lần nữa qua hai dòng con.']
},raw(76,653))
M(76,11,'hai-bang','Bảng nào có số lớn hơn?','Giữ hai bảng ở trang 653 và 654 riêng. Đổi câu hỏi từ tỷ lệ trên nhóm đã chấm sang số lượng. Hãy dự đoán khi nào thứ tự đổi.',({a,pick})=>{
 const ds=[[99.85591,100],[74153,62346],[74260,62346]][a],max=[100,80000,80000][a],txt=v=>a?nf(v):nf(v,5)+'%';
 return [pick(['Tỷ lệ đúng','Số đúng','Được chấm']),
  svg(192,times(2,i=>tx(97,50+i*68,'Tr. '+(653+i),sub,16,'end')+box(113,30+i*68,304,25,sub,3,.1)+
  box(113,30+i*68,304*ds[i]/max,25,i?gold:mint,3,.81)+tx(545,50+i*68,txt(ds[i]),ink,15,'end'))+
  L(113,145,417,145,sub)+small(113,171,0)+small(417,171,txt(max)),
  'Trang 653 và 654 lần lượt '+ds.map(txt).join(' và ')+'.'),
  st(['Lớn hơn',a?'Tr. 653':'Tr. 654'],['Cách nhau',a?nf(ds[0]-ds[1]):'0,14409 điểm %']),a===0?'Hai thanh quá gần để chỉ nhìn độ dài. Số in cho biết bảng sau có tỷ lệ đúng cao hơn.':a===1?'Dù tỷ lệ thấp hơn, bảng trước có nhiều hơn 11.807 lượt đúng.':'Hiệu tổng đã chấm là 11.914. Không tự gọi đây là số lượt chỉ thuộc bảng trước.','Muốn biết có bao nhiêu lượt thuộc bảng đầu mà thiếu ở bảng sau, cần số lượt chung. Hiệu hai tổng chỉ cho kết quả đó nếu biết chắc mọi lượt của bảng sau đều có trong bảng đầu.']
},raw(76,'653–654'))
M(76,12,'hai-bien-ban','Hai thông tin có phù hợp cùng một sự thật?','Cùng 100 bài. A xác nhận 89 đúng, một sai. B đã xác nhận 80 đúng. Cho thêm số bài B biết chắc sai. Chỉ so hai cận của tổng số bài đúng.',({s})=>{
 const k=s.k??0,v=100-k,top=Math.min(99,v);
 return [range('k','B xác nhận sai',k,0,13),
  bounds([['Theo A',89,99,sky],['Theo B',80,v,gold],...(top<89?[]:[['Cả hai',89,top,mint]])],100,80),
  st(['B còn bỏ ngỏ',20-k],['Cận dưới chung',top<89?'Mâu thuẫn':89],['Cận trên chung',top<89?'Mâu thuẫn':top]),top<89?'B nói nhiều nhất '+v+' đúng, dưới 89 mà A đã xác nhận. Không có một tổng nào thỏa cả hai.':top===89?'Hai khoảng chung đúng một số. Hai báo cáo cùng khớp thì toàn bộ có đúng 89 bài đúng.':'Phần giao là khoảng còn được cả hai cho phép. Hai khoảng giao nhau chưa kiểm sự nhất quán ở từng tên.']
})
M(76,13,'chin-muoi','Cả lô khớp còn mỗi buổi ra sao?','Hai buổi mỗi buổi 50 phiếu. Mọi phiếu ban đầu đều gắn 90% tin cậy. Có đúng 90 phiếu khớp khi xem đáp án. Đổi chỗ mười phiếu sai giữa hai buổi.',({s})=>{
 const k=s.k??0,p=50-k,q=40+k;
 return [range('k','Phiếu sai buổi sáng',k,0,10),svg(215,
  ring(142,73,51,p,50,'Buổi sáng',mint)+ring(419,73,51,q,50,'Buổi chiều',gold)+
  tx(280,194,'Đối chiếu cả lô vẫn là 90 trong 100',ink,16),
  'Sáng đúng '+p+' trong 50. Chiều đúng '+q+' trong 50.'),
  st(['Đúng sáng',pct(p/50)],['Đúng chiều',pct(q/50)],['Hiệu điểm %',sign(2*(p-q))]),k===5?'Mỗi buổi đều 45 đúng trong 50. Từng nhóm đều trùng mức dự báo trong bảng này.':'Nhóm '+(k<5?'sáng':'chiều')+' có tỷ lệ đúng thực tế cao hơn 90%, nhóm còn lại thấp hơn. Khớp cả lô chưa đủ bảo đảm từng phần.']
})
M(76,14,'hai-lich-su','Sáu bản ghi, một đoàn khách','Một phiếu ghi trưa, năm bản in khác ghi sáng. Thử mở một căn cứ độc lập về giờ thật. Năm bản có thể cùng sao từ một thông báo.',({a,pick})=>{
 const t=['?','12 giờ','8 giờ'][a];
 return [pick(['Chưa đối chiếu','Xác nhận trưa','Xác nhận sáng']),
  svg(191,note('Sáu lời ghi đang xét')+times(6,i=>chit(15+89*i,49,82,41,i?'8 giờ':'12 giờ',i?gold:mint))+
   L(104,104,539,104,sub,1.5,'5 4')+small(316,123,'Có thể cùng một nguồn')+
   tx(251,165,'Giờ xác nhận riêng',ink,16,'end')+chit(278,139,147,37,t,a?sky:sub),
   'Một bản ghi trưa, năm bản ghi sáng. Thời điểm xác nhận '+t+'.'),
  st(['Giờ thật',t],['Bản khớp',a===0?'Chưa rõ':a===1?1:5],['Tin hiếm',['Để ngỏ','Đúng','Sai'][a]]),['Chỉ biết số lần gặp từng cách ghi. Còn thiếu bằng chứng về sự kiện thật.','Một lần ghi khác biệt chính là lần đúng. Năm bản cùng sai vẫn có thể xảy ra.','Năm bản khớp nhưng có thể vẫn từ cùng một báo cáo gốc.'][a]]
})

})();

;(()=>{
// BS-077 · Tên bài, số bài, nền và cơ cấu
function tenBai(strict,cover=false){
 const ds=[5,5,5,6,6,6,6,7,7,10];
 let scene=note(cover?'Mười nhan đề cùng được giải':strict?'Chỉ nhận dưới 7 tiếng':'Nhận tới 7 tiếng');
 ds.forEach((n,i)=>{
  let x=20+i*52,ok=strict?n<7:n<=7,c=ok?mint:sub;
  scene+=box(x,50,42,82,c,6,ok?.20:.09)+tx(x+21,77,n,c,18,'middle',720);
  for(let j=0;j<3;j++)scene+=L(x+9,90+8*j,x+33-(i+j)%3*5,90+8*j,c,2);
  scene+=ok?dot(x+21,121,4,mint):L(x+16,121,x+26,121,sub,2);
  if(n===7)scene+=L(x+3,43,x+39,43,gold,3);
 });
 return svg(174,scene+small(280,159,'Số tiếng trên từng bài   ·   Chấm là ngắn   ·   Vạch vàng chỉ mốc 7'),
  'Số tiếng theo bài là '+ds.join(', ')+'. Có '+(strict?7:9)+' tiêu đề ngắn.');
}
covers[77]=()=>tenBai(false,true);
M(77,1,'nhan-de','Hai bài sát ranh','Đổi điều kiện ở đúng bảy tiếng. Có nhan đề nào đổi độ dài thật không?',({pick,a})=>{
 const ng=a?7:9;
 return [pick(['Tới 7 tiếng','Dưới 7 tiếng']),tenBai(a),
 st(['Ngắn',ng],['Còn lại',10-ng],['Đúng 7 tiếng',2,sky]),
 a?'Hai bài bảy tiếng rời nhóm. Không có bài nào bị sửa nội dung.':'Tính cả hai bài ở mốc bảy nên nhóm ngắn gồm chín bài.'];
});
M(77,2,'chinh-xac','Cùng chín tiêu đề ngắn','Chọn phạm vi độ dài cần đếm. Hãy tìm điều kiện làm hai mùa trông hệt nhau và điều kiện tách chúng ra.',({pick,a})=>{
 const n=[9,7,2][a],m=[9,1,8][a],den=[10,9,9][a];
 return [pick(['Ngắn trong cả mùa','Tới 6 trong nhóm ngắn','Đúng 7 trong nhóm ngắn']),
 rings([n,den,'Mùa I'],[m,den,'Mùa II']),
 st(['Phần ở mùa I',pct(n/den)],['Phần ở mùa II',pct(m/den)]),
 ['Hai vòng cùng kín chín phần mười. Chưa biết mỗi bài dài bao nhiêu.','Nếu ô dàn trang chỉ chứa sáu tiếng, bảy trong chín bài ngắn của mùa I vừa ô. Mùa II chỉ có một.','Mùa II có tám trên chín, gấp bốn lần hai trên chín của mùa I.'][a],
 'Hãy giữ mẫu số đi kèm. Đếm trong toàn mùa cho mẫu số mười. Giới hạn ở nhan đề ngắn thì mẫu số còn chín.'];
});
M(77,3,'qua-lai','Đổi nhóm và tăng ròng','Hai tờ đối chiếu đều cho bảy bài ngắn lúc nộp và chín bài ngắn lúc in. Hãy đếm mũi tên đi chéo.',({pick,a})=>{
 let i=a,j=2+a,b=7-a,d=1-a;
 let v=small(79,23,'Khi nộp')+small(481,23,'Khi in')+small(280,23,'Bài chuyển nhóm',gold);
 for(let t=0;t<2;t++){
  let y=57+104*t;
  v+=chit(12,y-18,133,36,t?'Dài · 3':'Ngắn · 7',sky)+chit(415,y-18,133,36,t?'Dài · 1':'Ngắn · 9',mint);
 }
 v+=edge([148,57],[411,57],sub,2,0)+edge([148,161],[411,161],sub,2,0);
 v+=box(240,39,80,36,ink)+box(240,143,80,36,ink);
 v+=tx(280,63,b+' giữ',deep,16,'middle',650)+tx(280,167,d+' giữ',deep,16,'middle',650);
 v+=edge([148,157],[411,62],gold,3,0)+(i?edge([148,62],[411,157],red,3,0):'');
 v+=small(203,109,i?'1 sang dài':'0 sang dài',red)+small(362,109,j+' sang ngắn',gold);
 return [pick(['Đổi một chiều','Đổi hai chiều']),svg(201,v,j+' đổi sang ngắn, '+i+' đổi sang dài. '+(i+j)+' bài đổi nhóm.'),
 st(['Đã đổi nhóm',i+j],['Ngắn tăng ròng','+'+(j-i)]),
 i?'Ba bài vào và một bài ra. Cùng tăng hai nhưng có bốn mã cần xem lại.':'Hai bài chuyển từ dài sang ngắn, các bài khác giữ nhóm.'];
});
M(77,4,'khoanh','Chọn nhóm đứng sau chữ “trong”','Ô chín luôn giữ nguyên. Chọn câu hỏi để đổi các ô dùng làm mẫu số.',({pick,a})=>{
 const cells=[[9,81],[1,9]],den=[10,90,100][a];
 let v=small(257,27,'Có giải')+small(430,27,'Không giải');
 for(let i=0;i<2;i++){
  v+=tx(155,69+54*i,i?'Tiêu đề dài':'Tiêu đề ngắn',ink,16,'end',600);
  for(let j=0;j<2;j++){
   const keep=a===0?j===0:a===1?i===0:true,x=174+j*173,y=40+i*54;
   v+=chit(x,y,165,46,cells[i][j],i+j===0?gold:keep?mint:sub,keep?.23:.04,19);
   if(keep)v+=L(x+5,y+44,x+160,y+44,mint,3);
  }
 }
 v+=small(280,175,'Vạch xanh chỉ các ô cộng vào mẫu số   ·   Ô vàng là tử số');
 return [pick(['Trong bài có giải','Trong bài ngắn','Trong mọi bài']),svg(194,v,'Chín bài vừa ngắn vừa có giải trên '+den+' bài đang xét.'),
 st(['Tổng được khoanh',den],['Phân số','9/'+den],['Tỷ lệ',pct(9/den),sky]),
 ['Trong 10 bài có giải, chín bài mang tiêu đề ngắn.','Trong 90 bài ngắn, chín bài có giải.','Trong 100 bài, chín bài đồng thời ngắn và có giải.'][a]];
});
M(77,5,'vet','Một dấu có phải một bài?','Giữ bốn bài và bốn dấu. Thử phân lại các dấu rồi so số bài có ít nhất một dấu.',({pick,a})=>{
 const ds=[[3,1,0,0],[4,0,0,0],[2,1,1,0],[1,1,1,1]][a],n=ds.filter(x=>x).length;
 let v=ds.map((n,i)=>{
  let x=21+132*i,c=n?gold:sub;
  return box(x,21,120,109,c,8,.11)+tx(x+60,48,'Bài '+'ABCD'[i],ink,16,'middle',600)+times(4,j=>dot(x+24+24*j,77,7,j<n?gold:line))+small(x+60,113,n+' dấu',c);
 }).join('');
 return [pick(['Bản in','Dồn một bài','Ba bài','Mỗi bài một dấu']),svg(164,v+small(280,151,'Mỗi khung là một bài   ·   Chỉ chấm vàng được tính'),ds.join(', ')+' dấu, có '+n+' bài mang dấu.'),
 st(['Dấu mỗi bài',1],['Bài mang dấu',n+'/4'],['Tỷ lệ',pct(n/4),sky]),
 n===4?'Chỉ ở cách chia đều này, mỗi bài thật sự có đúng một dấu.':'Trung bình vẫn là một dấu mỗi bài. Có '+(4-n)+' bài không mang dấu nào.'];
});
M(77,6,'phan-trong','Điều còn thiếu trên bảng giải','Có 90 bài không giải. Đổi số bài ngắn trong nhóm đó. Chín giải ở nhóm ngắn và một giải ở nhóm dài được giữ nguyên.',({s})=>{
 let x=s.x??81,n=9+x,m=91-x;
 return [range('x','Bài ngắn không giải',x,0,90),rings([9,n,'Giải trong nhóm ngắn'],[1,m,'Giải trong nhóm dài']),
 st(['Ngắn',pct(9/n,2)],['Dài',pct(1/m,2)],['Cao hơn',x<81?'Ngắn':x===81?'Bằng nhau':'Dài',sky]),
 x===81?'Đúng 81 bài ngắn không giải thì cả hai bên có 10% bài đoạt giải.':x<81?'Mẫu số của nhóm ngắn chưa tới 90. Nhóm này có tỷ lệ đoạt giải cao hơn.':'Đã có hơn 90 bài ngắn nếu kể cả chín giải. Một giải ở nhóm dài chiếm tỷ lệ cao hơn.',
 'Chỉ nhìn danh sách mười giải thì không biết thanh trượt đang ở đâu. Muốn phân xử cần biết cơ cấu của 90 bài còn lại.'];
});
M(77,7,'quy-mo','Cần biết quy mô và tỷ trọng','Chọn cuộc thi. Mức kỳ vọng giả định mọi bài có cơ hội nhận giải như nhau.',({pick,a})=>{
 const size=[100,1000,200][a],sh=[90,900,90][a],k=[10,100,10][a],e=k*sh/size;
 return [pick(['Mùa đầu','Quy mô gấp mười','Thêm bài dài']),
 rr([['Dự thi',[sh+' ngắn',size-sh+' dài'],sky],['Số giải',[k+' giải'],mint],['Dự kiến',[nf(e)+' giải ngắn',nf(k-e)+' giải dài'],gold]]),
 st(['Tổng dự thi',nf(size)],['Phần ngắn',pct(sh/size)],['Giải ngắn dự kiến',nf(e),sky]),
 ['Chín giải ngắn trùng với mức chờ nếu 90% bài dự thi đều ngắn.','Số giải ngắn dự kiến gấp mười trong khi tỷ trọng bài ngắn không thay đổi.','Giữ số bài ngắn, thêm 100 bài dài, phần ngắn giảm một nửa. Trung bình kỳ vọng không bắt buộc là số nguyên.'][a]];
});
M(77,8,'dao-chieu','X hay Y có nhiều bài mang dấu hơn?','Giữ nguyên hai kho. Chọn nhóm bài để so tỷ lệ có dấu hỏi ở tiêu đề phụ.',({a,pick})=>{
 const x=[73,10,80][a],y=[27,20,90][a];
 return [pick(['Cả kho','Bài ngắn','Bài dài']),
 cmp([['Kho X',x],['Kho Y',y]],100,'%'),
 st(['Bài ở X',[100,10,90][a]],['Bài ở Y',[100,90,10][a]],['X trừ Y',sign(x-y)+' điểm',sky]),
 a?'Chỉ so trong một loại, Y cao hơn 10 điểm phần trăm. Hai kho không có cùng số bài thuộc loại này.':'Gộp cả hai loại, X cao hơn 46 điểm phần trăm. Có tới chín phần mười bài ở X thuộc loại dài.',
 'Cột độ dài ở đây nói tới cả bài. Không dùng quy ước bảy tiếng của tiêu đề chính trong phép so này.'];
});
M(77,9,'chung-co-cau','Nếu cả hai kho có cùng cơ cấu','Mỗi kho giả định có 100 bài. Kéo số bài dài dùng chung, giữ tỷ lệ từng loại. Theo dõi khoảng cách giữa hai chấm.',({s})=>{
 const k=s.k??50,x=10+7*k/10,y=x+10,u=t=>63+4.55*t,h=z=>195-1.55*z;
 let v=tx(14,24,'Bài có dấu trong 100 bài',ink,15,'start',600)+small(376,24,'X · vàng',gold)+small(475,24,'Y · xanh',mint);
 for(let z of [0,25,50,75,100]){
  v+=small(49,h(z)+5,z,sub,'end')+L(61,h(z),520,h(z),line,1)+small(u(z),217,z);
 }
 v+=L(u(0),h(10),u(100),h(80),gold,3)+L(u(0),h(20),u(100),h(90),mint,3)+L(u(k),h(0),u(k),h(y),sky,1.6,'4 4')+dot(u(k),h(x),5,gold)+dot(u(k),h(y),5,mint)+small(280,242,'Số bài dài trong mỗi tuyển tập');
 return [range('k','Số bài dài',k,0,100,10),svg(260,v,'Mỗi bên có '+k+' bài dài. X dự kiến '+x+' bài có dấu, Y có '+y+'.'),
 st(['X dự kiến',x],['Y dự kiến',y],['Y hơn',(y-x)+' bài',sky]),
 'Hai tuyển tập cùng có '+k+' bài dài. Tỷ lệ có dấu ở Y hơn 10 điểm phần trăm trong từng loại nên cũng hơn 10 điểm khi cùng cơ cấu.'];
});

})();

;(()=>{
// BS-078 · Dấu trên chữ và sự việc đã xác minh
const cachDoc=['Hai chữ liền','Tiếng riêng','Tiếng riêng viết thường'];
const tieuDe=['An về quê','Lan về quê','Bình an'];
const danhDau=[[1,1,1],[1,0,1],[0,0,1]];
function baTo(a){
 let v=note(cachDoc[a]);
 for(let i=0;i<3;i++){
  const yes=danhDau[a][i],x=15+i*180,c=yes?mint:sub;
  v+=box(x,48,170,103,line,8,.65)+box(x+5,42,160,100,sec,7)+L(x+9,43,x+161,43,c,3)
    +dot(x+25,61,5,c)+small(x+142,65,'ABC'[i],c)+tx(x+85,91,tieuDe[i],ink,17,'middle',640)
    +chit(x+24,103,122,29,yes?'Có dấu':'Để trống',c,.16,15);
 }
 return svg(165,v,cachDoc[a]+'. Các tờ có dấu gồm '+tieuDe.filter((t,i)=>danhDau[a][i]).join(', '));
}
covers[78]=()=>baTo(1);
M(78,1,'ba-to','Giữ nguyên ba nhan đề','Điều kiện nào làm tờ B mất dấu? Điều kiện nào thay đổi thêm cả tờ A?',({pick,a})=>{
 const p=sum(danhDau[a]);
 return [pick(cachDoc),baTo(a),st(['Tờ có dấu',p],['Để trống',3-p]),
 ['Cả ba đều được nhận, kể cả hai chữ trong tên Lan.','B không có tiếng đứng riêng. Tên An vẫn được chấp nhận.','Không nhận chữ đầu viết hoa nên chỉ còn C.'][a],
 'Hai cách đầu đều chấp nhận khác biệt hoa thường. Muốn biết việc viết hoa có ảnh hưởng hay không, hãy đối chiếu hai cách cuối.'];
});
M(78,2,'loai-cot','Lần lượt mở phiếu của cô','Tờ có dấu nào giúp phân biệt hai cách? Khi nào còn đúng một cách trong ba cách đã nêu?',({s})=>{
 const n=s.n??1,x=[2,0,1].slice(0,n),real=danhDau[1],ok=danhDau.map(t=>x.every(i=>t[i]===real[i]));
 let v=small(95,24,'Quy ước')+times(3,i=>small(227+87*i,24,'Tờ '+'ABC'[i]))+small(496,24,'Còn hợp');
 ['Hai chữ','Tiếng riêng','Viết thường','Phiếu của cô'].forEach((t,j)=>{
  const y=49+39*j;
  v+=tx(157,y+6,t,j===3?gold:ink,16,'end',570);
  v+=times(3,i=>{
    const open=x.includes(i),m=j===3?real[i]:danhDau[j][i],miss=open&&m!==real[i];
    return chit(187+87*i,y-16,80,32,open||j<3?(m?'Có':'Không'):'?',j===3?gold:miss?red:open?mint:sub,.14,15)
     +(miss?L(190+87*i,y+16,264+87*i,y+16,red,2):'');
  });
  if(j<3)v+=tx(496,y+5,ok[j]?'Còn':'Loại',ok[j]?mint:red,15,'middle',650);
 });
 return [range('n','Tờ đã mở theo thứ tự C, A, B',n,0,3),svg(193,v,'Mở '+n+' tờ. Còn '+sum(ok)+' trong ba quy ước phù hợp.'),
 st(['Có dữ kiện',n+' tờ'],['Quy ước còn hợp',sum(ok)]),
 ['Chưa có bằng chứng loại một quy ước nào.','C được cả ba nhận nên vẫn còn ba cách.','Dấu trên A loại cách chỉ nhận tiếng viết thường.','B trống loại cách tính cả hai chữ trong tiếng khác.'][n]];
});
const hat=['Có dấu','Có thông báo'];
const hon=[[1,0,1,1,1,1,0,0],[0,0,0,0,0,1,1,1]];
M(78,3,'loi-tin','Có dấu và có thông báo','Chọn một tờ. Đọc nhan đề rồi so hai dấu kết luận ở dưới.',({s})=>{
 const i=(s.i??5)-1,ds=[...tieuDe,'Sân đã an toàn?','Chưa thể nói sân an toàn','Đã duyệt mở sân an toàn','Ngày mai sân mở lại','Tin chiều'];
 let v=times(8,j=>chit(18+66*j,13,61,34,'ABCDEFGH'[j],i===j?gold:sub,i===j?.27:.12));
 v+=tx(280,87,ds[i],ink,20,'middle',650);
 for(let j=0;j<2;j++)v+=chit(16+j*271,110,257,45,hat[j]+' · '+(hon[j][i]?'Có':'Không'),hon[j][i]?mint:sub,.15);
 return [range('i','Thứ tự tờ trong bảng',i+1,1,8),svg(174,v,ds[i]+'. Dấu và thông báo '+(hon[0][i]===hon[1][i]?'trùng':'khác')+' nhau.'),
 st(['Tờ','ABCDEFGH'[i]],['Hai kết luận',hon[0][i]===hon[1][i]?'Giống':'Khác']),
 ['Tên An đứng riêng. Đây là tin về một người.','Tờ về Lan không có dấu và cũng không có thông báo mở sân.','Đây là tên bài thơ. Dấu về chữ vẫn đúng.','Một câu hỏi chưa phải lời xác nhận.','Cụm “chưa thể nói” thay đổi điều câu này muốn diễn đạt.','Tờ được xác minh đúng và có dấu ở nhan đề.','Giấy xác nhận dùng cách diễn đạt khác.','Tin ngắn nằm trong thân bài, nhan đề không nhắc đến sân.'][i]];
});
M(78,4,'pham-vi','Một tờ, ba cách đếm','Hãy thử đọc tờ H theo nhan đề, dòng thân và toàn tờ. Điều gì xảy ra khi hai dòng thân đều có dấu?',({pick,a})=>{
 const lines=['Nhan đề · Tin chiều','Thân 1 · Lịch tuần','Thân 2 · Xác nhận an toàn','Thân 3 · Nhắc lại an toàn'];
 let v=box(17,15,303,211,sub,8,.08);
 for(let j=0;j<4;j++){
  const y=46+j*49,active=a===2||(a?j>0:j===0),ok=j>1;
  v+=box(29,y-18,282,37,!active?sub:ok?mint:gold,4,active?.14:.04)
   +tx(40,y+6,lines[j],!active?sub:ok?mint:ink,16,'start',600);
  if(active&&a!==2)v+=edge([318,y],[400,y],ok?mint:sub,2,3)+tx(464,y+6,ok?'1 dòng':j?'0 dòng':'0 nhan đề',ok?mint:sub,16);
 }
 if(a===2)v+=L(333,31,333,209,mint,2)+edge([333,120],[410,120],mint,3,3)+chit(416,96,112,48,'1 tờ',mint);
 const nm=['nhan đề','dòng','tờ'][a],n=[0,2,1][a];
 return [pick(['Nhan đề','Dòng thân','Toàn tờ']),svg(240,v,'Tờ H có '+n+' '+nm+' mang dấu.'),
 st(['Số mang dấu',n],['Đơn vị',nm]),
 ['Chỉ đọc nhan đề thì chưa xét tin ngắn ở dưới.','Hai dòng cùng mang dấu. Cả hai nằm ở tờ H.','Một tờ có hai dòng mang dấu vẫn chỉ góp một vào số tờ.'][a]];
});
M(78,5,'hai-chieu','Mẫu số nào đang sáng?','Bắt đầu từ hai hàng có và không. Theo cột tờ A tới H để đếm lại phần được tô.',({pick,a})=>{
 const den=[5,3,8][a],num=[1,1,2][a];
 const isOn=i=>a===2||hon[a][i],ok=i=>hon[0][i]===hon[1][i];
 const v=rr([['Tờ',[...'ABCDEFGH'],(t,i)=>isOn(i)?gold:sub],['Dấu',hon[0].map(q=>q?'Có':'–'),(t,i)=>isOn(i)?ink:sub],
 ['Tin',hon[1].map(q=>q?'Có':'–'),(t,i)=>isOn(i)?ink:sub],
 ['Tính',arr(8,i=>isOn(i)?ok(i)?'1':'0':''),t=>t==='1'?mint:sub]],'Trong '+den+' tờ được tính, số quyết định đúng là '+num+'.');
 return [pick(['Trong tờ có dấu','Trong tờ có tin','Tất cả']),v,st(['Tỷ số',num+'/'+den],['Tỷ lệ',pct(num/den)]),
 ['Trong năm tờ có dấu, chỉ F có thông báo.','Trong ba tờ có thông báo, F được đánh dấu, G và H bị bỏ sót.','B để trống đúng và F đánh dấu đúng. Sáu tờ còn lại bị xếp sai khi dùng dấu để đề cử tin.'][a],
 'Hàng cuối ghi 1 khi quyết định đúng và 0 khi sai. Ô trống là tờ không tham gia vào câu hỏi hiện tại.'];
});
M(78,6,'quy-mo','Số tờ và tỷ lệ nền','So ba kho trên cùng thước đo phần trăm. Mỗi tờ đúng được đề cử chung với bao nhiêu tờ khác?',({pick,a})=>{
 const [n,k,x,y]=[[100,10,8,9],[1000,10,8,99],[1000,100,80,90]][a];
 return [pick(['Sân Nam','Sân Bắc','Nam mở rộng']),rings([x,k,'Thu hồi'],[x,x+y,'Đúng trong danh sách']),
 st(['Số tờ trong kho',nf(n)],['Tỷ lệ nền',pct(k/n)],['Báo nhầm',y,sky]),
 ['Có chín đề cử nhầm, nhiều hơn tám đề cử đúng.','Tăng riêng nhóm tờ khác khiến 99 đề cử sai lấn át tám tờ đúng.','Mọi số đếm gấp mười lần Sân Nam, hai tỷ lệ vẫn như cũ.'][a]];
});
M(78,7,'ho-so','Mười tờ chưa xét','Thử từng khả năng về số thông báo ngoài danh sách. Ở đâu độ thu hồi xuống dưới hai phần ba?',({s})=>{
 const h=s.h??0,f=j=>10/(12+j),X=j=>69+j*46,Y=x=>184-150*x;
 let v=times(4,i=>L(63,Y((4+2*i)/10),535,Y((4+2*i)/10),line,1)+small(53,Y((4+2*i)/10)+5,(40+20*i)+'%',sub,'end'));
 v+=L(63,Y(2/3),535,Y(2/3),gold,2,'4 5')+small(521,Y(2/3)-10,'Mốc 2/3',gold,'end');
 v+=times(11,i=>small(X(i),203,i,i===h?mint:sub)+dot(X(i),Y(f(i)),i===h?8:4,i===h?mint:sky));
 v+=small(295,229,'Số thông báo trong 10 tờ còn lại')+note('Thu hồi trong từng trường hợp');
 return [range('h','Thông báo thêm',h,0,10),svg(248,v,'Có thêm '+h+' tờ đúng. Độ thu hồi bằng 10 trên '+(12+h)),
 st(['Thu hồi',pct(f(h))],['Đúng trong danh sách',pct(10/14)]),
 (h<3?'Vẫn trên':h===3?'Vừa bằng':'Đã dưới')+' mốc hai phần ba. Tỷ lệ đúng trong danh sách giữ nguyên vì mười tờ này đều ở ngoài.'];
});
M(78,8,'diem-phat','Đọc điểm theo chiều nhỏ hơn','Đổi giá của một lần bỏ sót. Quan sát đổi thứ tự khi hai thanh bằng nhau rồi vượt nhau.',({s})=>{
 const p=s.p??4,u=4+2*p,v=1+3*p;
 let body=small(149,26,'Báo nhầm',sky)+small(362,26,'Điểm do bỏ sót',gold);
 [[4,2],[1,3]].forEach(([a,b],i)=>{
  const y=65+52*i,w=17;
  body+=tx(38,y+5,i?'N':'M',ink,17)+box(62,y-15,a*w,30,sky,2,.88)+box(62+a*w,y-15,b*p*w,30,gold,2,.87)
   +tx(78+(a+b*p)*w,y+6,a+b*p,ink,17,'start',700);
 });
 body+=small(280,161,'Tổng điểm phạt thấp hơn được ưu tiên');
 return [range('p','Điểm phạt mỗi bỏ sót',p,1,8),svg(180,body,'M bị phạt '+u+' điểm và N bị phạt '+v+' điểm.'),
 st(['Điểm M',u],['Điểm N',v],['Ưu tiên',p===3?'Hòa':p>3?'M':'N',sky]),
 'M tiết kiệm một lần bỏ sót nhưng có thêm ba báo nhầm. Hiệu điểm M trừ N là '+sign(u-v)+'.'];
});
M(78,9,'danh-sach','Hai nhóm có bổ sung cho nhau?','Đổi số thông báo trùng và tình trạng trùng của tờ báo sai. Mỗi tờ được đưa lên bàn một lần.',({s,other,b})=>{
 const n=s.n??7,d=17-n,m=5-b;
 const v=rr([['Phần',['Chỉ M','Chung','Chỉ N','Còn lại'],ink],['Đúng',[10-n,n,9-n,12-d],mint],
 ['Sai',[4-b,b,1-b,38-m],gold]],'Nêu được '+d+' tờ đúng và '+m+' tờ sai, bỏ sót '+(12-d)+' tờ đúng.');
 return [range('n','Số thông báo trùng',n,7,9)+other(['Sai của N ở ngoài M','Sai của N cũng có ở M']),v,
 st(['Đúng khác nhau',d],['Tờ cần xem',d+m],['Bỏ sót',12-d,sky]),
 'N góp thêm '+(9-n)+' thông báo mới và '+(1-b)+' tờ sai mới so với M.'+(n===7?' Đã nêu đủ cả mười hai thông báo.':' Chưa nêu đủ mười hai thông báo.')];
});

})();

;(()=>{
// BS-079 · Ba địa danh và trang cuối cuốn nhật ký
const ten=['Huế','Đà Nẵng','Hội An'],luot=[3,2,2];
function nhatKy(a){
 let v=note(a?'Một bưu thiếp cho mỗi lượt ghé':'Một ghim cho mỗi thành phố');
 ten.forEach((t,i)=>{
  const x=101+i*179,c=[mint,sky,gold][i];
  v+=box(x-82,45,164,108,c,7,.09)+tx(x,73,t,c,18,'middle',650);
  if(!a)v+=path('M'+(x-11)+' 102 L'+x+' 133 L'+(x+11)+' 102 Z',c,2,c)+dot(x,101,12,c)+dot(x,101,5,deep);
  else v+=times(luot[i],j=>{const l=x-20+(j-(luot[i]-1)/2)*48;
   return box(l,96,40,31,c,3,.9)+L(l+1,98,l+20,113,deep,1.4)+L(l+20,113,l+39,98,deep,1.4);});
 });
 return svg(170,v,(a?'Ba, hai, hai bưu thiếp':'Mỗi nơi một ghim')+' cho Huế, Đà Nẵng và Hội An.');
}
covers[79]=()=>nhatKy(1);
M(79,1,'ba-noi','Ba nơi trên cùng một bản đồ','Quan sát Huế. Vì sao ba lượt đôi lúc chỉ cần vẽ một dấu?',({a,pick})=>[
 pick(['Địa danh','Lượt ghé']),nhatKy(a),st(['Riêng Huế',a?3:1],['Cộng cả ba',a?'7 thiếp':'3 ghim']),
 a?'Mỗi lượt nhận một thiếp, kể cả khi cùng người quay lại.':'Ba lượt Huế được biểu diễn bằng một điểm duy nhất.']);
M(79,2,'hai-anh','Hai ảnh còn ghi thứ tự','Dời con trỏ tới một lượt. Đối chiếu tên nơi trên hai ảnh trước khi nhìn lại các tổng.',({s})=>{
 const i=(s.i??2)-1,N=['Huế','Đà Nẵng','Hội An'],B=[0,0,1,2,0,1,2],S=[0,1,2,0,1,0,2];
 let v=note('Cùng ba lượt Huế, hai Đà Nẵng, hai Hội An');
 v+=times(7,j=>small(122+66*j,60,j+1,i===j?gold:sub));
 [B,S].forEach((d,t)=>{
  let y=88+49*t;
  v+=tx(75,y+6,t?'Sông':'Biển',ink,16,'end',640);
  v+=times(7,j=>chit(92+66*j,y-17,60,34,['Huế','ĐN','HA'][d[j]],i===j?gold:[mint,sky,ink][d[j]],i===j?.24:.1));
 });
 v+=small(280,186,'ĐN là Đà Nẵng   ·   HA là Hội An');
 return [range('i','Lượt đang xem',i+1,1,7),svg(207,v,'Lượt '+(i+1)+' là '+N[B[i]]+' và '+N[S[i]]+'.'),
 st(['Biển',N[B[i]]],['Sông',N[S[i]]]),
 B[i]===S[i]?'Hai ảnh đồng ý ở lượt này. Chuyển sang lượt khác để thử lại.':'Hai ảnh khác nhau ở chính lượt này dù tổng của cả ba nơi đều khớp.'];
});
M(79,3,'tung-nguoi','Hai bảng cùng tổng biên','So ba ô thuộc hàng Minh rồi thử áp thêm quy ước mỗi nơi chỉ ghi một lượt cho từng người.',({a,b,pick,other})=>{
 const ds=a?[[2,1,0],[1,0,1],[0,1,1]]:[[1,1,1],[1,1,0],[1,0,1]];
 let v=note(b?'Mỗi người mỗi nơi nhiều nhất một lượt':'Có thể trở lại cùng nơi');
 v+=times(4,i=>small(160+107*i,60,[...ten,'Cộng'][i]));
 [...ds,luot].forEach((d,j)=>{
  v+=tx(94,93+37*j,['Minh','Nhi','Vân','Cộng'][j],j===3?gold:ink,16,'end',650);
  v+=times(4,i=>{
   const num=i<3?d[i]:sum(d),warn=b&&num===2&&i<3&&j<3;
   return chit(110+i*107,72+37*j,100,31,num,i===3||j===3?gold:warn?red:num?mint:sub,.14)
      +(warn?L(118+i*107,103+37*j,202+i*107,103+37*j,red,3):'');
  });
 });
 return [pick(['Cách I','Cách II'])+other(['Cho quay lại','Mỗi nơi một lần']),svg(229,v,'Minh ghé '+(a?2:3)+' nơi. '+(a&&b?'Có ô vượt quy ước.':'Bảng hợp lệ.')),
 st(['Số nơi Minh ghé',a?2:3],['Bảng',a&&b?'Bị loại':'Hợp lệ'],['Người tới Huế',a?2:3,sky]),
 a&&b?'Ô Minh và Huế có hai lượt, vượt quy ước. Dù các tổng khớp, bảng này bị loại.':a?'Minh quay lại Huế. Không ai đi đủ ba nơi.':'Minh ghé đủ ba nơi. Cả hai cách quy định đều cho phép bảng này.',
 'Hàng cuối và cột cuối là các tổng biên. Đổi bảng chỉ làm thay đổi các ô bên trong.'];
});
M(79,4,'mot-luot','Một lượt Tam Kỳ','Cùng tỷ lệ một phần trăm, bằng chứng đi kèm cho phép nói thêm điều gì?',({a,pick})=>{
 const src=['Chưa có giấy gốc','Vé và biên nhận','Phiếu gốc ghi Hội An'][a];
 let v=chit(27,22,212,55,'Tam Kỳ · 1/100',gold)+edge([242,48],[284,48],sub,2,0)+chit(291,22,246,55,src,a===2?red:a===1?mint:sub);
 v+=times(100,i=>box(34+i%25*20,102+19*Math.floor(i/25),15,13,i?sub:gold,2,i?.19:1));
 v+=small(280,200,'Mỗi ô là một lượt   ·   Ô đầu ghi Tam Kỳ');
 return [pick(['Chỉ bảng cộng','Hồ sơ P','Hồ sơ Q']),svg(218,v,'Có một lượt Tam Kỳ. '+src+'.'),
 st(['Tỷ trọng','1%'],['Giấy đối chiếu',a?['','Có hai giấy','Có sai khác'][a]:'Chưa thấy']),
 ['Chưa đủ để kết luận lượt lẻ là sai.','Hai giấy góp căn cứ cho chuyến đi, không tự tạo thêm hai lượt.','Có sự khác nhau giữa phiếu và bản chép. Trước khi sửa, cần biết phiếu nào đáng tin hơn.'][a]];
});
M(79,5,'giu-gi','Cùng có ba địa danh','Đổi cách biểu diễn và tìm nơi có cùng tỷ trọng dù số lượt khác nhau.',({pick,a})=>{
 const g=[30,20,20],h=[60,10,70],unit=['Có mặt','Lượt','Tỷ trọng'][a],fmt=(d,t)=>d.map(x=>a===0?'Có':a===1?x:pct(x/t));
 let v=rr([['Nơi',ten,ink],['Đoàn G',fmt(g,70),mint],['Đoàn H',fmt(h,140),gold]]);
 return [pick(['Có mặt','Lượt','Tỷ trọng']),v,st(['Cùng kết quả',([3,0,1][a])+' nơi'],['Thước đo',unit]),
 ['Cả hai đều tới ba nơi. Chưa thể nói được số lượt từng nơi.','Từng nơi đều có số lượt khác nhau. Tổng H gấp đôi G.','Huế chiếm ba phần bảy trong từng đoàn. Ở Đà Nẵng và Hội An, tỷ trọng khác nhau.'][a]];
});
M(79,6,'khuat','Phần không in','Thay tổng ở mép giấy, giữ nguyên hai số cao nhất. Mấy nơi tối thiểu cần có để chứa hết phần khuất?',({s})=>{
 const t=s.t??70,r=t-50,n=Math.ceil(r/20);
 let v=note('Mỗi hàng khuất có nhiều nhất 20 lượt');
 v+=times(3,i=>{
  const k=Math.min(20,Math.max(r-20*i,0)),x=18+i*179;
  return small(x+82,62,'Nơi '+(i+1),k?ink:sub)+box(x,76,164,44,sub,4,.11)+box(x,76,k*8.2,44,mint,4,.34)+tx(x+82,105,k+'/20',k?ink:sub,17,'middle',620);
 });
 v+=small(280,152,'Một cách xếp dùng ít nơi nhất');
 return [range('t','Tổng lượt trên giấy',t,50,100),svg(170,v,r+' lượt khuất cần ít nhất '+n+' nơi.'),
 st(['Lượt khuất',r],['Nơi khuất tối thiểu',n],['Huế trong cả sổ',pct(30/t),sky]),
 !r?'Hai hàng đã đủ toàn bộ 50 lượt.':r%20===0?'Các hàng đang dùng đều chạm 20. Thêm một lượt sẽ buộc có thêm một nơi.':'Hàng cuối đang dùng còn chỗ trống. Có thể phân tán ra nhiều nơi hơn.'];
});
M(79,7,'moc-truc','Đổi chân cột','Giữ nguyên 90 và 100 lượt. Hãy so tỷ số chiều cao nhìn thấy với tỷ số giữa hai tổng lượt.',({s})=>{
 const g=s.g??80,Y=n=>191-137*(n-g)/(100-g);
 let v=note('Số lượt quan sát');
 v+=L(58,Y(100),530,Y(100),line,1,'4 5')+L(58,191,530,191,sub,1.5)+small(48,59,100,ink,'end')+small(48,196,g,ink,'end');
 [90,100].forEach((q,i)=>{
  const x=186+202*i;
  v+=box(x-60,Y(q),120,191-Y(q),i?mint:gold,4,.8)+tx(x,219,q+' lượt',ink,16);
 });
 return [range('g','Mốc chân cột',g,0,85,5),svg(241,v,'Trục bắt đầu ở '+g+'. Chiều cao còn '+(90-g)+' và '+(100-g)+'.'),
 st(['Tỷ số chiều cao',nf((100-g)/(90-g))],['Tỷ số lượt',nf(100/90)],['Hiệu',10,sky]),
 g?'Chiều cao hiện phần vượt '+g+' lượt. Chênh lệch vẫn mười lượt.':'Hai chiều cao được tính từ 0, nên tỷ số bằng tỷ số của toàn bộ lượt.'];
});
M(79,8,'hai-thuoc','Một lượt thêm ở Đồi','So quầy Bến với Phố và Đồi khi lần lượt đọc tỷ số và phần vượt. Thêm một lượt ở Đồi để xem ai đổi hạng.',({a,b,pick,other})=>{
 const obs=[9,24,1+b],exp=[3,12,.4],t=obs.map((x,i)=>a?x-exp[i]:x/exp[i]),names=['Bến','Phố','Đồi'];
 return [pick(['Chia mức chờ','Trừ mức chờ'])+other(['Đồi một lượt','Đồi hai lượt']),
 pan([[a?'Lượt':'Lần',t,a?14:6,[gold,mint,sky],{lab:names,h:68}]],'Ba quầy '+names.map((x,i)=>x+' '+nf(t[i])).join(', ')),
 st(['Đứng đầu',names[t.indexOf(Math.max(...t))]],['Đơn vị',a?'Lượt vượt':'Lần'],['Đồi',nf(t[2]),sky]),
 a?'Phố vượt mười hai lượt, vẫn cao nhất. Đồi chỉ vượt '+nf(t[2])+' lượt.':b?'Đồi gấp năm vì mức chờ chỉ là 0,4 lượt.':'Bến đứng đầu với ba lần. Đồi chỉ có một lượt mà đã gấp 2,5 lần.',
 'Một lần thêm ứng với 1/0,4 = 2,5 đơn vị tỷ số ở Đồi. Mức chờ quyết định độ nhạy của phép chia.'];
});
M(79,9,'thu-khen','Mười dòng đến từ đâu?','Cho mỗi đoàn một giới hạn số dòng. Quan sát các phiếu nhỏ được gom vào ít thư nhất có thể.',({s})=>{
 const n=s.n??3,d=Math.ceil(10/n);
 let v=note('Một cách chia mười dòng cho '+d+' đoàn');
 for(let i=0;i<d;i++){
  const a=i*n,l=Math.min(10-a,n),x=20+52*a,w=52*l-5,c=[mint,sky,gold][i%3];
  v+=box(x,52,w,74,c,6,.16)+small(x+w/2,76,'Đ'+(i+1),c);
  v+=times(l,j=>L(x+10+j*52,102,x+36+j*52,102,c,4));
 }
 v+=small(280,157,'Một khung là một đoàn   ·   Một nét là một dòng');
 return [range('n','Số dòng tối đa mỗi đoàn',n,1,10),svg(175,v,'Mười dòng chia cho ít nhất '+d+' đoàn, mỗi đoàn nhiều nhất '+n+' dòng.'),
 st(['Tối thiểu',d+' đoàn'],['Tối đa','10 đoàn']),
 (d===1?'Một đoàn có thể viết cả mười dòng.':'Với '+(d-1)+' đoàn chỉ có thể ghi tối đa '+((d-1)*n)+' dòng.')+' Dữ kiện chưa nói các đoàn có độc lập hay không.'];
});

})();

;(()=>{
// BS-080 · Hai cuốn nhật ký và tủ thuyết minh
function haiSo(i){
 const d=['An đã ghé quán?','An đã qua cầu?','An có tới bến?'][i];
 let v=note(d);
 [['An',['Không có lời ở đây','Hai làn','Đò vừa rời'][i],gold],['Bình',['Nghỉ mười phút','Một làn','Đò vừa rời'][i],mint]].forEach(([t,z,c],j)=>{
  const x=18+267*j;
  v+=box(x+5,48,248,102,c,6,.2)+box(x,42,248,102,sec,5)+L(x+26,46,x+26,140,c,2)
   +times(4,k=>dot(x+12,57+23*k,4,sub))+tx(x+137,72,'Nhật ký '+t,c,16,'middle',650)
   +L(x+38,83,x+237,83,line,1)+tx(x+137,113,z,j||i?ink:sub,17,'middle',570)+L(x+38,126,x+237,126,line,1);
 });
 return svg(164,v,['An không có lời ở mục quán. Bình có lời kể.','Hai người nêu số làn khác nhau.','Hai lời tóm tắt về bến trùng nhau.'][i]);
}
covers[80]=()=>haiSo(0);
M(80,1,'hai-so','Hai trang đang mở','Lật thẻ ở tủ kính. Ở mỗi thẻ, đâu là lời được nhìn thấy và đâu là câu hỏi về sự việc?',({pick,a})=>[
 pick(['Quán','Cầu','Bến']),haiSo(a),st(['Trang có lời',a?2:1],['Lời tóm tắt',['Thiếu một','Khác nhau','Giống nhau'][a]]),
 ['Tờ An không kể việc ghé quán. Chưa biết An có vào không.','Mỗi người nhắc tới cầu nhưng số làn khác nhau. Chưa xác minh được thời điểm.','Hai lời tóm tắt trùng nhau. Chưa chắc họ thấy cùng chuyến đò.'][a]]);
M(80,2,'cau-hoi','Ba điều khác nhau về cầu','Chọn một trong ba câu hỏi. Giữ nguyên hai con số trên thẻ.',({pick,a})=>{
 const q=['Đều nhắc tới cầu','Ghi trùng số làn','Đúng cùng cây cầu và thời điểm'][a],r=['Có','Không','Chưa rõ'][a];
 let v=chit(17,14,245,43,'An · Hai làn',gold)+chit(298,14,245,43,'Bình · Một làn',mint);
 v+=L(140,62,140,79,sub,2)+L(420,62,420,79,sub,2)+L(140,79,420,79,sub,2)+edge([280,79],[280,102],sub,2,0)
 +chit(53,108,454,43,q,ink)+tx(280,183,r,[mint,red,gold][a],19,'middle',700);
 return [pick(['Chủ đề','Số làn','Nơi và giờ']),svg(201,v,q+' · '+r),st(['Số trang nhắc cầu',2],['Kết luận',r]),
 ['Hai bên cùng cho một chi tiết về cầu.','Hai khác một nên không trùng về số đã ghi.','Chưa có dữ liệu xác nhận địa điểm và thời gian.'][a]];
});
M(80,3,'ngay-nao','Ngày viết hay ngày đi?','Hai ngày khác nhau có luôn bác bỏ giả thuyết cùng đi một hôm? Đọc xem ngày trên giấy gắn với việc nào.',({pick,a})=>{
 const label=['Chưa rõ ngày','Ngày viết','Ngày sự việc'][a];
 let v=note(label);
 ['An','Bình'].forEach((z,j)=>{
  const x=35+258*j;
  v+=box(x,54,225,107,line,8,.53)+box(x,54,225,38,j?mint:gold,6,.3)
   +tx(x+112,81,'Trang '+z,j?mint:gold,17,'middle',650)
   +tx(x+112,136,a?(j?'Thứ tư':'Thứ ba'):'?',ink,22,'middle',650);
 });
 return [pick(['Thiếu ngày','Khác ngày viết','Khác ngày đi']),svg(180,v,label+'. '+(a?'Thứ ba và thứ tư.':'Hai ngày chưa rõ.')),
 st(['Ngày hiện rõ',a?2:0],['Cùng ngày đi',a===2?'Bị bác':'Chưa rõ']),
 ['Tên địa điểm chưa cho biết ngày.','Có thể hai người viết vào hai ngày khác nhau về cùng một ngày đi.','Nếu ngày sự việc đã xác minh thuộc hai ngày khác nhau thì không thể gọi là cùng ngày.'][a]];
});
M(80,4,'hai-phieu','Mức dễ đọc và căn cứ về ngày','Cùng hai phương án. Chuyển tiêu chí xem thứ hạng có đảo không.',({pick,a})=>{
 const x=a?4:9,y=a?8:7;
 return [pick(['Dễ theo dõi','Căn cứ về ngày']),cmp([['M',x],['N',y]],10,' điểm'),
 st(['Cao hơn',x>y?'M':'N'],['Chênh',Math.abs(x-y)+' điểm']),
 a?'N hơn bốn điểm về căn cứ ngày. Lời kể không cần mượt hơn mới có ngày rõ hơn.':'M hơn hai điểm về sự dễ đọc. Chưa thể gọi chín điểm là xác suất đúng 90%.',
 'Hai cột cùng có mức tối đa mười. Điều đó chưa cho ta quy ước cộng hai cột thành điểm chung.'];
});
M(80,5,'bac-nhan','Kho ảnh theo bậc','Một bậc trên nhãn ứng với bao nhiêu ảnh? Chọn hai tủ và so theo số bậc lẫn hệ số ảnh.',({a,pick})=>{
 const [p,q]=[[1,2],[2,3],[1,3]][a];
 let v=small(48,43,'Bậc',sub)+small(48,107,'Ảnh',sub);
 [1,2,3].forEach((n,i)=>{
  let x=161+150*i,c=n===p?gold:n===q?mint:sub;
  v+=chit(x-55,18,110,38,n,c)+chit(x-55,82,110,38,nf(10**n),c)+L(x,60,x,78,c,1.5);
 });
 v+=L(161+150*(p-1),137,161+150*(q-1),137,mint,3)
 +dot(161+150*(p-1),137,5,gold)+dot(161+150*(q-1),137,5,mint)+small(280,168,'Các bậc là quy ước của kho ảnh minh họa');
 return [pick(['Bậc 1 và 2','Bậc 2 và 3','Bậc 1 và 3']),svg(186,v,'Từ bậc '+p+' tới '+q+', số ảnh gấp '+10**(q-p)+' lần.'),
 st(['Khoảng cách',q-p+' bậc'],['Số ảnh','Gấp '+10**(q-p)+' lần']),
 'Từ '+nf(10**p)+' tới '+nf(10**q)+' ảnh, số ảnh tăng thêm '+nf(10**q-10**p)+'. Tỷ số của hai nhãn bậc không cho hệ số của số ảnh.'];
});
M(80,6,'hoi-uc','Nhận xét nào đổi?','Giữ hai trang sổ, thay loại căn cứ được chấp nhận. So kỹ dòng về chuyến đò.',({a,pick})=>{
 const v=rr([['Nhắc bến',['Đồng ý','Đồng ý'],mint],['Cùng đò',['Chưa rõ',a?'Tạm đồng ý':'Chưa rõ'],gold],
 ['Cố giấu',['Thiếu căn cứ','Thiếu căn cứ'],sub]],'Cột trái đòi ngày đã xác minh. Cột phải '+(a?'chấp nhận cả hồi ức.':'cũng đòi ngày đã xác minh.'));
 return [pick(['Hai bên cùng đòi ngày','Bên phải nhận hồi ức']),v,st(['Cùng nhận xét',a?2:3],['Khác nhận xét',a]),
 a?'Nhận xét về cùng chuyến đò phụ thuộc nguồn được chấp nhận. Hai phiếu đều thiếu căn cứ nói về động cơ.':'Hai cột đọc theo cùng tiêu chí về ngày. Sự giống nhau không xác minh thêm một sự kiện.'];
});
M(80,7,'chu-giai','Ba loại ô thiếu','Một dòng ghi số ô theo chú giải. Điều gì mất đi nếu cả ba đều được in trắng?',({pick,a})=>{
 const y=['Nét ngang','Dấu hỏi','Nền trắng'],z=['Đã đọc, không nhắc','Chữ mờ','Ngoài phần trích'],ds=[3,2,4];
 let v=note(a?'Ấn bản gộp chung':'Ấn bản giữ chú giải');
 if(a)v+=times(9,j=>chit(53+51*j,66,45,45,' ',sub,.18))+small(280,157,'Chín ô không còn phân biệt được nguyên nhân');
 else for(let i=0;i<3;i++){
  let c=[gold,sky,mint][i];
  v+=small(78,70+i*48,y[i],c)+times(ds[i],j=>chit(137+44*j,47+i*48,39,35,['–','?',' '][i],c,.18,18))
     +tx(324,70+i*48,z[i],c,15,'start',580);
 }
 return [pick(['Giữ ba loại','Cùng in trắng']),svg(192,v,a?'Chín ô trắng không phân biệt được ba nguyên nhân.':'Ba ô không nhắc, hai ô chữ mờ, bốn ngoài phạm vi.'),
 st(['Tổng ô',9],['Loại nhìn thấy',a?1:3]),
 a?'Chín ô trắng chỉ cho một tổng. Không còn ký hiệu để tách nguyên nhân.':'Ba ô không nhắc khác hai ô chưa đọc rõ và bốn ô ngoài phần trích.'];
});
M(80,8,'phia-nhin','Đổi mốc, rồi đổi vị trí','Thao tác nào đổi dấu chênh lệch? Đổi riêng thứ tự đặt hai tờ giấy để tự kiểm.',({a,b,pick,other})=>{
 let v=note('Lấy '+(a?'Bình':'An')+' làm mốc');
 const n=['An','Bình'],d=[4,5];
 [b,1-b].forEach((idx,j)=>{
  const y=72+j*64,c=idx===a?gold:mint;
  v+=tx(105,y+6,n[idx],c,18,'end',620)+times(d[idx],i=>box(124+53*i,y-15,43,30,c,4,.65))
   +tx(415,y+6,d[idx]+' mục',ink,16,'start')+small(511,y+6,idx===a?'Mốc':'Xét',c);
 });
 v+=small(280,187,'Mỗi ô là một chủ đề được nhắc');
 return [pick(['Mốc An','Mốc Bình'])+other(['An ở trên','Bình ở trên']),svg(206,v,n[b]+' ở trên. Mốc '+n[a]+'. An bốn mục, Bình năm.'),
 st(['Xét',n[1-a]],['So với',n[a]],['Chênh',sign(d[1-a]-d[a]),sky]),
 (a?'An nhắc ít hơn Bình một chủ đề.':'Bình nhắc nhiều hơn An một chủ đề.')+' Việc đặt '+n[b]+' ở trên không tự quyết định chiều so.'];
});
M(80,9,'hai-chuyen','Thẻ treo và phiếu chấm','Hãy chọn tủ khác nhau để xem điều gì xảy ra với chữ “cao nhất” khi mở rộng phần đã xét.',({a,pick})=>{
 let v=note(['Thẻ đang treo','Hai thẻ đã chấm','Còn một thẻ chưa xem'][a]);
 ['Sáng','Chiều','Thẻ khác'].forEach((t,i)=>{
  const x=16+i*180,on=i<=a,c=on?(i===2?gold:mint):sub;
  v+=box(x,53,165,110,c,7,on?.16:.04)+tx(x+82,84,on?t:'Chưa hiện',c,16,'middle',600)
   +tx(x+82,132,on?(i===2?'?':'8 điểm'):'…',c,20,'middle',650);
 });
 return [pick(['Tủ kính','Mở hộp','Xem sổ mượn']),svg(186,v,'Hiện '+(a+1)+' thẻ. '+(a?'Hai thẻ tám điểm.':'Một thẻ tám điểm.')),
 st(['Điểm đã thấy',a?'8 và 8':'8'],['Thẻ có điểm',a?2:1]),
 ['Chỉ thấy một thẻ chưa biết có đối thủ đồng hạng hay không.','Đã có cả thẻ sáng và chiều với điểm ngang nhau.','Một thẻ khác chưa biết điểm. Chỉ nói cao nhất trong hai thẻ đã chấm.'][a]];
});
M(80,10,'hai-the','Cùng giờ hay cùng lời khai?','Thử nhìn giờ rồi mở phần xuất xứ của hai tờ giấy. Đếm số tờ và số nguồn riêng.',({pick,a})=>{
 const h=[a===0?'Ba giờ chiều':'15 giờ','15 giờ'],l=[['Phiếu cũ','Phiếu cũ'],['Người thứ nhất','Người thứ hai'],['Chưa rõ','Chưa rõ']][a];
 let v=note('Hai thẻ, cùng ngày địa phương');
 h.forEach((x,i)=>{
  const p=19+266*i;
  v+=box(p,47,255,109,sub,8,.11)+tx(p+127,85,x,ink,19,'middle',660)+L(p+24,100,p+231,100,sub,1)+tx(p+127,133,l[i],a===2?sub:i&&a?sky:mint,16);
 });
 return [pick(['Cùng phiếu','Hai khách','Mất xuất xứ']),svg(181,v,h.join(' và ')+'. Nguồn '+l.join(' và ')+'.'),
 st(['Giá trị giờ',1],['Nguồn gốc',['1','2','Chưa rõ'][a]]),
 ['Hai cách viết một thời điểm, cùng xuất phát từ một lần khai.','Hai người riêng cùng nêu 15 giờ. Trùng giờ không biến hai tờ thành bản sao.','Chỉ biết hai tờ có cùng giờ, chưa xác định số nguồn.'][a]];
});
M(80,11,'tung-ben','Mười câu có lời từ cả hai','Bình bổ sung các câu ngoài phạm vi của An. Giữ mười câu chung và tám câu nhất trí, quan sát vòng nào thay đổi.',({s})=>{
 const x=s.x??0;
 return [range('x','Số câu riêng mới của Bình',x,0,10),rings([10,12,'Theo trang An'],[10,20+x,'Theo trang Bình']),
 st(['Phạm vi ở An',pct(10/12)],['Phạm vi ở Bình',pct(10/(20+x))],['Nhất trí',pct(.8),sky]),
 'Mười câu chung chiếm '+pct(10/(20+x))+' trong '+(20+x)+' câu của Bình. Có tám câu nhất trí trong mười câu chung.',
 'Vòng bên phải đo phần có thể đối chiếu trên trang Bình. Số mục đồng ý trong mười câu được xét là một thông tin khác.'];
});
M(80,12,'ba-o','Ba mục trùng, hai nhãn khác nhau','Chọn phần được tính rồi xem điều gì nằm trong phần còn lại của mẫu số.',({a,pick})=>{
 const names=['Cổng','Cầu','Quán','Phố','Bến'];
 let v=note(a?'Tính năm chủ đề trên tường':'Chỉ tính nơi có hai lời');
 names.forEach((x,i)=>{
  let y=17+106*i,ok=![1,2].includes(i),used=i!==2||a,c=ok?mint:i===1?gold:sub;
  v+=small(y+51,68,x)+chit(y,84,100,49,ok?'Trùng':i===1?'Khác':'Một lời',c,.18,16)
   +(used?L(y+7,144,y+93,144,gold,3):'');
 });
 v+=small(280,177,'Vạch dưới cho biết mục được tính vào mẫu số');
 return [pick(['Chỉ nơi đủ lời','Mọi chủ đề']),svg(196,v,'Ba nơi trùng. Mẫu số '+(a?5:4)+'.'),
 st(['Tỷ lệ trùng',pct(3/(a?5:4))],['Mục còn lại',a?2:1]),
 a?'Hai mục còn lại gồm một bất đồng ở cầu và một chủ đề thiếu lời ở quán.':'Một mục duy nhất không trùng trong bốn cặp là cầu.'];
});
M(80,13,'buu-thiep','Thiếp chỉ ghi số chủ đề','Thử thay số cặp nhất trí trong hồ sơ đầy đủ. Hãy kiểm xem hai dòng trên thiếp có thay đổi không.',({s})=>{
 const x=s.x??3;
 let v=box(15,19,246,153,gold,9,.11)+tx(138,56,'Bưu thiếp',gold,18,'middle',680)+small(138,96,'Đủ hai lời · 4')+small(138,128,'Chỉ một lời · 1')
  +box(282,19,263,153,mint,9,.1)+tx(414,56,'Hồ sơ chi tiết',mint,18,'middle',680)
  +tx(414,89,'Trùng '+x+' · Khác '+(4-x),ink,16);
 v+=times(4,i=>chit(307+54*i,110,48,36,i<x?'=':'≠',i<x?mint:gold,.14,18));
 return [range('x','Cặp nhất trí trong bốn cặp',x,0,4),svg(191,v,'Thiếp ghi bốn cặp. Trong hồ sơ có '+x+' cặp nhất trí.'),
 st(['Số cặp trên thiếp',4],['Nhất trí trong hồ sơ',pct(x/4)]),
 'Có thể có '+x+' cặp nhất trí và '+(4-x)+' cặp khác nhau mà hai dòng trên thiếp vẫn giữ nguyên.'];
});

})();

;(()=>{
// BS-081 · Phần được nêu và toàn bộ cuốn sổ
function mayGio(s){
 let v=note(s?'Hai cuốn sổ còn nguyên':'Hai tờ trích được gửi tới');
 ['Mây','Gió'].forEach((t,i)=>{
   let n=s?(i?25:10):2,x=19+265*i,c=i?mint:gold;
   v+=box(x,41,256,135,c,8,.10)+L(x+20,43,x+20,174,c,2)
    +tx(x+42,67,t,c,17,'start',650)+small(x+240,67,'2 / '+n+' đoạn',c,'end');
   for(let j=0;j<n;j++){
    let X=x+39+43*(j%5),y=81+18*Math.floor(j/5);
    v+=box(X,y,34,11,j<2?c:sub,3,j<2?.97:.2);
   }
 });
 return svg(190,v,s?'Hai đoạn nổi bật trong 10 đoạn của Mây và 25 của Gió.':'Tờ trích của mỗi bên đều có hai đoạn.');
}
covers[81]=()=>mayGio(1);
M(81,1,'khung-anh','Tiến gần rồi lùi xa','Hai đoạn đậm vẫn ở đó. Khi xem cả cuốn, bạn thấy thêm bao nhiêu đoạn chưa có lời nhận xét?',({pick,a})=>[
 pick(['Xem cả cuốn','Chỉ tờ trích']),mayGio(!a),st(['Đoạn hiện ở Mây',a?2:10],['Đoạn hiện ở Gió',a?2:25]),
 a?'Hai tờ cùng có hai đoạn. Chỉ từ đây chưa biết độ dài cả cuốn.':'Mây có tám đoạn ngoài phần đậm, Gió có hai mươi ba. Mỗi ô là một đoạn, không thể hiện thứ tự.']);
M(81,2,'doi-tuong','Toàn bộ đối tượng nào?','Đổi tài liệu được giao, giữ nguyên hai đoạn mỗi bên. Đọc mẫu số ở dưới vòng.',({a,pick})=>[
 pick(['Tờ nhỏ','Cuốn gốc']),rings([2,a?10:2,'Bên Mây'],[2,a?25:2,'Bên Gió']),
 st(['Phần Mây',a?'20%':'100%'],['Phần Gió',a?'8%':'100%']),
 a?'Hai đoạn chỉ là một phần của mỗi cuốn.':'Đã trích đủ cả hai tờ nhỏ vì mỗi tờ chỉ chứa đúng hai đoạn.']);
M(81,3,'doc-tron','Đọc hết và nhắc cùng việc','Hai cuốn đã được xem trọn. Chuyển giữa ba câu hỏi để biết các phần trăm khác nhau bởi đâu.',({pick,a})=>{
 const g=[10,8,2][a],h=[25,11,14][a];
 let v=small(300,25,['Phần đã xem','Có chủ đề chung','Không có chủ đề chung'][a]);
 [g,h].forEach((k,j)=>{
  let t=j?25:10,c=j?mint:gold,y=67+j*63;
  v+=tx(74,y+6,j?'Gió':'Mây',ink,17,'end')+box(96,y-15,350,30,sub,3,.15)
     +box(96,y-15,k/t*350,30,c,3,.85)+tx(465,y+6,k+'/'+t,c,17,'start',630);
 });
 v+=small(280,177,'Thanh nền là toàn bộ số đoạn của từng cuốn');
 return [pick(['Đã đọc','Chủ đề chung','Ngoài chủ đề chung']),svg(196,v,'Mây '+g+' trên mười. Gió '+h+' trên hai mươi lăm.'),
 st(['Mây',pct(g/10)],['Gió',pct(h/25)]),
 ['Đã xem đủ không có nghĩa mọi đoạn đều nói tới một chủ đề chung.','Một chủ đề có thể được nhắc ở nhiều đoạn. Số đoạn hai bên không cần bằng nhau.','Những đoạn ở ngoài chủ đề chung vẫn thuộc phần đã được xem.'][a]];
});
M(81,4,'chuyen-ben','Một chi tiết riêng ở bến','Chọn một câu hỏi để xem lời đã được tóm tắt. Nhận xét nào về sự khác nhau còn cần thêm bối cảnh?',({s})=>{
 let i=(s.i??5)-1,t=['Vật liệu mái','Màu ghế','Nước lúc trưa','Vị trí quầy vé','Số thuyền'][i],v1=['Ngói','Nâu','Đục','Bên trái cổng','Ba'][i],v2=i===4?'Bốn':v1;
 let v=note(t)+times(5,j=>chit(23+104*j,51,97,35,j+1,j===i?gold:sub,j===i?.32:.1))
   +small(145,121,'Lời Mây')+small(416,121,'Lời Gió')+chit(21,136,248,47,v1,mint)+chit(292,136,248,47,v2,i===4?gold:mint);
 return [range('i','Câu hỏi thứ',i+1,1,5),svg(202,v,t+' · Mây ghi '+v1+', Gió ghi '+v2+'.'),
 st(['Câu này',i===4?'Khác ý':'Cùng ý'],['Toàn năm câu','4/5 cùng ý']),
 i===4?'Số thuyền được kể khác nhau. Chưa rõ thời điểm và phạm vi mỗi bạn đã quan sát.':'Hai lời cùng ý về '+t.toLowerCase()+'. Từ đây chưa xác nhận nguyên văn cả câu.'];
});
M(81,5,'don-vi','Tính theo đoạn hay theo câu?','Giữ hai đoạn mỗi cuốn. Thử giả định các đoạn trích có số câu khác nhau, tổng mỗi cuốn giữ nguyên.',({a,pick,s})=>{
 const n=s.n??6;
 let v=note('Phần được trích theo '+(a?'số câu':'số đoạn'));
 [[2,10,n,40],[2,25,n,90]].forEach(([d,m,x,t],j)=>{
  const y=76+j*70,c=j?mint:gold;
  v+=tx(74,y+6,j?'Gió':'Mây',ink,16,'end')+box(89,y-15,338,30,sub,4,.13)+box(89,y-15,338*(a?x/t:d/m),30,c,4,.9)
  +tx(440,y+5,a?x+'/'+t:d+'/'+m,c,16,'start',640)
  +small(90,y+36,d+' đoạn được trích có '+x+' câu',sub,'start');
 });
 return [pick(['Đoạn văn','Câu văn'])+range('n','Câu trong hai đoạn mỗi bên',n,4,10),svg(200,v,'Hai đoạn mỗi bên có '+n+' câu. Tính theo '+(a?'câu':'đoạn')+'.'),
 st(['Mây',pct(a?n/40:.2)],['Gió',pct(a?n/90:.08)]),
 (a?'Số câu trong phần trích làm thay đổi tỷ lệ theo câu.':'Thay số câu bên trong không thay số đoạn đã trích.')+' Năm câu hỏi về bến thuộc phép đếm khác.',
 'Đoạn là phần văn bản. Câu hỏi là điều người đọc muốn biết. Một câu văn có thể trả lời nhiều câu hỏi.'];
});
M(81,6,'mo-rong','Thêm bốn câu hỏi','Giữ bốn câu cùng ý trong năm câu cũ. Thử mọi số câu cùng ý khi đọc thêm bốn câu hỏi mới.',({s})=>{
 const t=s.t??2,j=(4+t)/9;
 let v=note('Số câu cùng ý trong từng phần')+times(2,i=>{
  let n=i?4:5,k=i?t:4,y=69+55*i;
  return tx(110,y+6,i?'Phần thêm':'Phần cũ',ink,16,'end')+times(n,p=>chit(130+80*p,y-18,71,37,p<k?'Cùng':'Khác',p<k?mint:sub,.17,15));
 });
 v+=small(280,177,'Khi gộp có '+(4+t)+' trong chín câu cùng ý',gold);
 return [range('t','Cùng ý trong bốn câu thêm',t,0,4),svg(196,v,'Phần thêm có '+t+' câu cùng ý. Tỷ lệ gộp '+pct(j)+'.'),
 st(['Trước','80%'],['Sau',pct(j)],['Thay đổi',sign(100*j-80,1)+' điểm %',sky]),
 t===4?'Cả bốn câu thêm đều cùng ý. Tỷ lệ gộp cao hơn phần ban đầu.':'Phần thêm có tỷ lệ cùng ý thấp hơn 80%, nên tỷ lệ gộp cũng giảm.'];
});
M(81,7,'diem-nguyen','Đổi đơn vị hoặc làm tròn','Hai thao tác nào cùng cho số nguyên nhưng bảo toàn thông tin khác nhau?',({a,pick})=>{
 const k=[5,50,5][a],x=[4,40,4][a],y=[3.5,35,4][a];
 return [pick(['Phiếu gốc','Phần mười điểm','Làm tròn']),cmp([['Mây',x],['Gió',y]],k),
 st(['Thang tối đa',k],['Cách biệt',nf(x-y)],['Thứ hạng',a===2?'Hòa':'Mây hơn',sky]),
 ['Phiếu ban đầu lệch nửa điểm trên thang năm.','Mỗi số gấp mười, cả mức tối đa cũng vậy. Thứ hạng giữ nguyên.','Hai nhãn cùng là bốn. Chênh lệch cũ không còn đọc được ở đây.'][a]];
});
M(81,8,'tro-giay','Cả tờ rời hay cả cuốn?','Xem điều xảy ra khi có thêm thông tin về câu cuối trên tờ. Đọc đủ có đồng nghĩa đồng ý đủ không?',({pick,a})=>{
 let v=note('Sáu câu hỏi trên tờ rời')+times(6,i=>chit(19+88*i,48,81,45,i<5?'Cùng':a?'Khác':'Chờ',i<5?mint:a?red:sub,.2,16));
 v+=small(280,131,'Số đoạn được dẫn trong 25 đoạn của Gió');
 v+=times(25,i=>box(20+21*i,151,17,27,i<2+a?gold:sub,3,i<2+a?.9:.15));
 return [pick(['Bản sớm','Bản sau']),svg(198,v,'Có '+(5+a)+' câu được trả lời, năm cùng ý. Dẫn '+(2+a)+' đoạn Gió.'),
 st(['Tờ được xét',pct((5+a)/6)],['Đoạn Gió',pct((2+a)/25)],['Đồng ý',pct(5/(5+a)),sky]),
 a?'Xét đủ cả tờ. Có câu cuối bất đồng nên mức cùng ý giảm.':'Năm câu được trả lời đều nhất trí, nhưng thiếu căn cứ cho câu thứ sáu.',
 'Tỷ lệ theo câu trên tờ và tỷ lệ theo số đoạn của Gió dùng hai đơn vị riêng. Không tính trung bình hai tỷ lệ này.'];
});
M(81,9,'trang-dan','Một trang có thể được dẫn hai lần','Hai tấm dùng bốn và năm trang. Đổi số trang cùng xuất hiện để xem phần nào đang bị tính hai lần.',({s})=>{
 const t=s.t??2,n=9-t;
 let v=note('Chín lượt dẫn, '+n+' trang riêng');
 [[4-t,'Chỉ lam',sky],[t,'Chung',mint],[5-t,'Chỉ nâu',gold]].forEach(([k,m,c],j)=>{
  let x=23+175*j;
  v+=small(x+79,68,m+' · '+k,c)+times(5,p=>box(x+p*33,84,26,42,p<k?c:sub,3,p<k?.85:.08));
 });
 v+=times(20,i=>box(22+i*26,154,20,22,i<n?ink:sub,2,i<n?.7:.17))+small(280,204,'Tổng trang có mặt trong 20 trang phụ lục');
 return [range('t','Trang chung',t,0,4),svg(222,v,'Có '+t+' trang chung, '+n+' trang khác nhau.'),
 st(['Lượt',9],['Trang',n],['Phạm vi',pct(n/20),sky]),
 'Tấm lam riêng '+(4-t)+' trang. Tấm nâu riêng '+(5-t)+' trang. Thêm '+t+' trang chung đúng một lần.'];
});
M(81,10,'hang-dau','Khi bến nước đứng đầu','Đổi số chủ đề trong kho và điều kiện đồng hạng. Hỏi mức cùng ý cao nhất có thể cho cả kho.',({a,pick,s})=>{
 const k=s.k??10,up=4+(k-1)*(3+a),lo=4,t=5*k;
 let v=note('Tỷ lệ cùng ý trên toàn bộ câu hỏi của kho');
 const x=j=>43+474*j/t;
 v+=L(43,115,517,115,sub,2)+L(x(lo),115,x(up),115,mint,9)
  +dot(x(lo),115,8,gold)+dot(x(up),115,8,mint)
  +tx(x(lo),88,pct(lo/t),gold,16,'middle',620)+tx(x(up),88,pct(up/t),mint,16,'middle',620)
  +times(6,i=>small(43+i*94.8,152,(20*i)+'%'));
 v+=small(280,190,'Hai đầu là mức ít nhất và nhiều nhất có thể');
 return [pick(['Đứng đầu duy nhất','Cho đồng hạng'])+range('k','Chủ đề trong kho',k,5,100,5),
 svg(210,v,'Có từ bốn tới '+up+' câu cùng ý trên '+t+' câu hỏi.'),
 st(['Nhiều nhất',up+'/'+t],['Tỷ lệ tối đa',pct(up/t)]),
 'Ngoài bến, mỗi chủ đề còn lại được nhiều nhất '+(3+a)+' câu cùng ý. Có '+(k-1)+' chủ đề như vậy.'];
});

})();

;(()=>{
// BS-082 · Hồ sơ, dấu chung và lời giải thích
function toDon(a){
 let v=note(a?'Xem thêm biển tên đã xác minh':'Hai lá đơn cùng viết một tên');
 ['Trúc','Sen'].forEach((t,i)=>{
  const x=17+i*269;
  v+=box(x,47,257,110,sub,5,.12)+small(x+25,74,'Đơn lớp '+t,ink,'start')
   +times(3,j=>L(x+24,90+j*9,x+177-26*j,90+j*9,sub,2))+tx(x+128,139,'Sân Mây',a?red:gold,20,'middle',660);
 });
 if(a)v+=chit(138,171,284,44,'Biển gốc · Sảnh Mây',mint,.17,18);
 return svg(a?231:172,v,'Hai đơn đều ghi Sân Mây.'+(a?' Biển gốc ghi Sảnh Mây.':' Chưa có biển đối chiếu.'));
}
covers[82]=()=>toDon(0);
M(82,1,'bien-ten','Từ cùng tên tới cùng lỗi','Mở thêm biển có hiệu lực vào ngày viết đơn. Điều mới biết được có trả lời ai chép ai không?',({a,pick})=>[
 pick(['Chỉ đơn','Thêm biển']),toDon(a),st(['Cách viết trên đơn','Giống'],['So tên chính thức',a?'Cả hai sai':'Chưa rõ']),
 a?'Biển giúp xác nhận hai tờ cùng sai tên. Chưa xác định được nguồn của lỗi.':'Chỉ đủ nói hai tờ trùng cách viết. Muốn gọi là sai cần căn cứ khác.']);
M(82,2,'lich-su','Ba lời giải thích cho một lỗi','Đổi lời kể giả định rồi nhìn hai tờ ở dưới. Dấu vết cuối cùng có thay đổi không?',({a,pick})=>{
 const src=['Đơn Trúc có trước','Một thông báo chung','Tên quen được truyền miệng'][a];
 let v=chit(112,16,336,47,src,gold,.17,17);
 v+=edge([280,68],[141,127],sky,2,0)+edge([280,68],[419,127],sky,2,0);
 v+=chit(18,133,245,48,'Trúc · Sân Mây',mint)+chit(297,133,245,48,'Sen · Sân Mây',mint);
 v+=small(280,213,['Sen xem đơn Trúc','Hai lớp đọc cùng thông báo','Hai lớp đều dùng cách gọi cũ'][a]);
 return [pick(['Xem trực tiếp','Có tờ chung','Tên quen']),svg(233,v,src+'. Hai đơn cuối đều ghi Sân Mây.'),
 st(['Tên cuối','Giống nhau'],['Xem đơn kia',['Có','Không cần','Không cần'][a]]),
 ['Lời kể này đòi Sen tiếp cận tờ Trúc trước khi nộp.','Cùng một tờ thông báo có thể truyền lỗi sang hai bản mà hai người không nhìn bài nhau.','Không cần cùng đọc một tờ giấy để cùng dùng tên quen thuộc.'][a]];
});
M(82,3,'phieu-goi','Điểm được chấm cho chuyện nào?','Cùng hai cách kể. So phiếu độ gọn với bằng chứng đã niêm phong.',({pick,a})=>{
 const v=rr([['Cách',['Sao trực tiếp','Dùng chung tờ'],ink],['Độ gọn',[9,8],gold],
 ['Hồ sơ',a?['Không đúng','Đúng']:['Chưa mở','Chưa mở'],(t,i)=>a?(i?mint:red):sub]]);
 return [pick(['Chưa mở','Mở hồ sơ']),v,st(['Điểm cao','Sao trực tiếp'],['Theo hồ sơ',a?'Nguồn chung':'Chưa rõ']),
 a?'Trong bộ luyện đọc, hồ sơ xác nhận lời kể tám điểm. Thang điểm đã đo một việc khác.':'Chín và tám đều là điểm dễ kể. Chưa có thông tin nào về lịch sử được mở.'];
});
M(82,4,'tu-don','Tủ nào đứng sau tỷ lệ?','Chọn phạm vi để đếm cùng một lỗi. Mỗi ô là một đơn, ô có chấm là đơn có lỗi.',({pick,a})=>{
 let v=note(['Toàn tủ','Riêng mẫu xanh','Nhóm mẫu khác'][a]);
 v+=times(100,i=>{
  let x=33+i%20*25,y=52+27*Math.floor(i/20),active=a===0||(a===1?i<4:i>=4);
  return box(x,y,20,19,i<4?sky:sub,3,active?.57:.045)+(i<2&&active?dot(x+10,y+9.5,5,deep):'');
 });
 v+=small(280,207,'Bốn ô đầu thuộc mẫu xanh   ·   Ô mờ ở ngoài nhóm');
 const n=[100,4,96][a],m=a===2?0:2;
 return [pick(['Tất cả','Bốn mẫu xanh','Các mẫu khác']),svg(226,v,m+' lỗi trên '+n+' đơn.'),
 st(['Đơn có lỗi',m+'/'+n],['Tỷ lệ',pct(m/n)]),
 ['Hai lỗi trên một trăm đơn.','Hai lỗi trong bốn tờ xanh, tức một nửa nhóm.','Nhóm còn lại không ghi nhận lỗi trong học kỳ này.'][a],
 'Một tỷ lệ cao trên bốn trường hợp có thể đổi nhiều khi mới thêm một tờ. Chưa có căn cứ coi màu giấy là nguyên nhân.'];
});
M(82,5,'lay-mot','Điều gì đã biết trước?','Đặt riêng tờ Trúc rồi thu hẹp phần có thể rút. Đọc cả số đơn còn lại và số đơn có lỗi.',({pick,a})=>{
 const d=[100,99,3][a],m=[2,1,1][a],p=['Toàn tủ ban đầu','Sau khi lấy riêng Trúc','Chỉ còn lại trong nhóm xanh'][a];
 let v=note(p)+chit(34,55,212,45,m+' tờ có lỗi',gold)+chit(298,55,226,45,(d-m)+' tờ khác',sky)
  +edge([140,106],[252,144],sub,2,0)+edge([413,106],[308,144],sub,2,0)
  +chit(169,150,222,44,d+' tờ để chọn đều',mint);
 return [pick(['Chưa rút','Lấy riêng Trúc','Còn lại trong nhóm']),svg(210,v,p+'. Xác suất '+m+' trên '+d+'.'),
 st(['Cơ hội',m+'/'+d],['Tỷ lệ',pct(m/d,2)]),
 ['Có hai tờ lỗi trong toàn tủ.','Đã giữ riêng một tờ có lỗi nên giảm cả tử lẫn mẫu.','Trong ba tờ xanh còn lại có một tờ lỗi.'][a]];
});
M(82,6,'the-vang','Nhiều lần rút hay nhiều ảnh?','Giữ cùng số lần ghi nhận. Chọn rút lại độc lập hoặc chụp nhiều ảnh từ một lần rút.',({s,pick,a})=>{
 const j=s.j??50,p=n=>a?.02:1-.98**n;
 let X=n=>54+n*4.65,Y=u=>197-151*u,v=note('Cơ hội có ít nhất một lần thấy vàng');
 v+=times(5,i=>L(54,Y(i/4),521,Y(i/4),line)+small(47,Y(i/4)+5,(25*i)+'%',sub,'end'));
 v+=times(99,i=>L(X(i+1),Y(p(i+1)),X(i+2),Y(p(i+2)),a?gold:mint,2.7));
 v+=times(5,i=>small(X([1,25,50,75,100][i]),221,[1,25,50,75,100][i]));
 v+=L(X(j),Y(p(j)),X(j),197,sky,1.8,'3 3')+dot(X(j),Y(p(j)),6,sky)
  +small(285,248,a?'Số ảnh của một lần rút':'Số lần rút độc lập');
 return [pick(['Rút lại mỗi lần','Chụp cùng một thẻ'])+range('j','Số lần ghi',j,5,100,5),svg(266,v,j+' lần ghi. Cơ hội vàng '+pct(p(j),2)+'.'),
 st(['Ít nhất một vàng',pct(p(j),2)],['Số lần vàng kỳ vọng',nf(j/50)]),
 a?'Mọi ảnh cùng phản ánh một thẻ, cơ hội gặp vàng vẫn 2%.':'Muốn không thấy vàng phải trượt ở cả '+j+' lần độc lập. Lấy một trừ xác suất đó.'];
});
M(82,7,'mau-in','Mẫu càng dài, hai đơn càng giống?','Thêm mục in sẵn giống nhau. Trong chính phần được viết bằng tay còn mấy mục trùng?',({s})=>{
 const n=s.n??0,m=6+n,t=10+n;
 let v=note('Đếm các chi tiết trùng');
 v+=times(t,i=>{
  const p=i%10,q=Math.floor(i/10),x=24+p*52,y=47+43*q;
  let c=i<m?sub:i<m+2?mint:gold;
  return chit(x,y,45,34,i<m?'In':i<m+2?'=':'≠',c,.17,16);
 });
 v+=small(280,207,'In là mục mẫu   ·   Dấu bằng và khác là phần tự điền');
 return [range('n','Mục mẫu thêm',n,0,20),svg(226,v,(m+2)+' chi tiết trùng trong '+t+'. Hai trong bốn mục viết tay trùng.'),
 st(['Tất cả',pct((m+2)/t)],['Tự điền','50%']),
 'Có '+m+' mục cùng in sẵn. Phần viết tay giữ đúng hai trong bốn mục trùng, dù tỷ lệ chung là '+pct((m+2)/t)+'.'];
});
M(82,8,'dao-dieu-kien','Nhóm có dấu gồm những ai?','Tỷ lệ có dấu trong từng nhóm giữ 80% và 10%. Hãy thay cơ cấu 100 cặp và so hai chiều câu hỏi.',({s})=>{
 const p=s.p??10,x=.8*p,y=(100-p)/10;
 let v=note('Chia theo nguồn trước, rồi nhìn cột có dấu');
 v+=times(3,i=>small(239+118*i,59,['Có dấu','Không dấu','Cộng'][i]));
 [[x,p-x,p],[y,100-p-y,100-p],[x+y,100-x-y,100]].forEach((d,i)=>{
  let Y=90+45*i;
  v+=tx(163,Y+5,['Cùng hướng dẫn','Khác hướng dẫn','Cộng'][i],ink,15,'end',600);
  v+=times(3,j=>chit(183+118*j,Y-17,110,35,d[j],!j?mint:!i?gold:sub,.17,17));
 });
 return [range('p','Cặp cùng hướng dẫn',p,10,90,10),svg(212,v,x+' cặp cùng hướng dẫn trong '+(x+y)+' cặp có dấu.'),
 st(['Có dấu nếu cùng','80%'],['Cùng nếu có dấu',pct(x/(x+y))],['Có dấu',x+y,sky]),
 'Trong '+(x+y)+' cặp có dấu, '+x+' cặp cùng hướng dẫn và '+y+' cặp khác hướng dẫn.',
 'Tử số chung là ô đầu của hàng đầu. Mẫu số có thể là tổng ngang của hàng này hoặc tổng dọc của cột có dấu.'];
});
M(82,9,'ban-thao','Bản thảo và câu còn nguyên','Cùng hồ sơ xác nhận hai bản được sửa từ một bản thảo. Thay số câu còn nguyên trong mười câu.',({s})=>{
 const n=s.n??3;
 let v=chit(136,14,288,39,'Bản thảo được xác minh',mint);
 v+=edge([226,58],[143,94],sub,2,0)+edge([334,58],[417,94],sub,2,0);
 v+=chit(28,100,224,36,'Ấn bản thứ nhất',sky)+chit(308,100,224,36,'Ấn bản thứ hai',sky);
 v+=times(10,i=>box(27+i*51,161,45,22,i<n?gold:sub,3,i<n?.83:.2));
 v+=small(280,215,'Ô đậm là câu giữ nguyên trong cả hai bản');
 return [range('n','Câu còn nguyên',n,0,10),svg(235,v,n+' trong mười câu giữ nguyên. Hồ sơ về bản thảo vẫn như cũ.'),
 st(['Câu còn nguyên',pct(n/10)],['Hồ sơ nguồn','Không đổi']),
 'Có '+n+' câu còn nguyên ở hai ấn bản. Bằng chứng về bản thảo đến từ hồ sơ riêng, không từ tỷ lệ này.'];
});

})();

;(()=>{
// BS-083 · Biên bản mở muộn
function chung(a){
 const labels=['Mở bài','Lập luận','Kiến nghị'];
 let v=note(['Mỗi hàng có bốn ý cùng M','Chỉ xem phần mở bài','Chỉ xem lập luận','Chỉ xem kiến nghị'][a]);
 labels.forEach((l,j)=>{
  const col=a&&a!==j+1?sub:[sky,gold,mint][j],x=72+158*j;
  v+=tx(x+73,59,l,col,16,'middle',600);
  v+=times(2,t=>times(4,i=>{
   const yes=t?j>0&&i<2:j===0;
   return box(x+36*i,72+40*t,31,31,col,4,((a&&j!==a-1)?.055:yes?.26:.08))+
    (yes?dot(x+36*i+15.5,87.5+40*t,7,a&&j!==a-1?line:col):'');
  }));
 });
 v+=tx(33,94,'X',ink,18)+tx(33,134,'Y',ink,18)+small(280,168,'Mỗi chấm ứng với một ý chung');
 return svg(184,v,'X cùng bốn ở mở bài. Y cùng hai ở lập luận và hai ở kiến nghị.');
}
covers[83]=()=>chung(0);
M(83,1,'y-chung','Bốn chấm ở hai nơi khác nhau','Xem từng phần rồi chọn phần nói thẳng điều hội đồng cần biết.',({pick,a})=>[
 pick(['Cả ba phần','Mở bài','Lập luận','Kiến nghị']),chung(a),st(['Ý chung của X',[4,4,0,0][a]],['Ý chung của Y',[4,0,2,2][a]]),
 ['Nếu chỉ đếm chấm, tổng của X và Y bằng nhau.','X cùng bốn nhận định về bối cảnh.','Y có hai ý chung trong phần lập luận. Cùng lý do vẫn có thể khác đề nghị.','Cả hai ý chung về kiến nghị đều thuộc Y. Cần đọc xem đó là hai điều gì.'][a]]);
M(83,2,'chu-ngu','Ai là chủ ngữ của phần trăm?','Thay phản hồi. Số ý chung bằng bốn, vòng nào vẫn giữ một phần ba?',({pick,a})=>{
 const n=a?10:8,k=a?'Y':'X';
 return [pick(['X và M','Y và M']),rings([4,n,'Trong '+k],[4,12,'Trong M']),st(['Của '+k,pct(4/n)],['Của M',pct(4/12)]),
 'Bốn trong '+n+' ý của '+k+' được ghi chung. Chiều còn lại luôn hỏi bốn trong mười hai ý của M.'];
});
M(83,3,'hai-dieu','Cùng hai dấu, khác câu trả lời','Chọn hai kiến nghị giả định rồi tìm hàng 21 giờ. Dấu cộng nghĩa là cùng đề nghị.',({pick,a})=>{
 const plans=[[1,1,0,0],[0,1,1,0],[1,0,0,1]][a];
 let v=note('Hai trong bốn điều trùng với M');
 ['21 giờ cả năm tối','Thử bốn tuần','Duy trì quầy mượn','Hỗ trợ tại chỗ'].forEach((l,j)=>{
  v+=tx(252,69+40*j,l,j?ink:deep,16,'end',600)+chit(280,45+j*40,152,34,plans[j]?'+   Cùng':'Chưa chung',plans[j]?mint:sub);
 });
 return [pick(['Bản chính thức','Giả sử đổi giờ','Giả sử đổi việc thử']),svg(217,v,'Kiến nghị giờ mở cửa '+(plans[0]?'trùng':'không trùng')+' với M.'),
 st(['Chung với M','2/4'],['21 giờ',plans[0]?'Có':'Chưa chung']),['Y có cả giờ lẫn thời gian thử.','Đúng hai điều chung vẫn có thể thiếu chính giờ đóng cửa.','Cùng giờ không bắt buộc phải cùng thời gian thử.'][a]];
});
M(83,4,'toc-do','Đổi đơn vị, đổi người đứng trước','Giữ hai sổ làm việc trong một giờ. Chọn điều bạn muốn so sánh.',({a,pick})=>{
 const v=[[30,24],[18,20],[60,100*20/24]][a],lab=a===2?'%':'Bản';
 return [pick(['Đã nộp','Giữ ý','Tỷ lệ giữ ý']),pan([[lab,v,a===2?100:32,[sky,mint],{lab:['Bàn Một','Bàn Hai']}]]),
 st(['Bàn Một',nf(v[0])+(a===2?'%':'')],['Bàn Hai',nf(v[1])+(a===2?'%':'')]),
 ['Bàn Một nộp hơn sáu bản.','Bàn Hai có nhiều hơn hai bản còn giữ lập trường.','Tỷ lệ dùng chính số bản đã nộp của từng bàn làm mẫu số.'][a],
 'Hai bàn có thể nhận tập hồ sơ khác độ khó. Chênh lệch này chưa đo năng lực của người làm.'];
});
M(83,5,'ban-y','Câu nào thuộc bản đang có hiệu lực?','Đổi ngày đọc giữa hai lần Y nộp. Cùng nhan đề có giữ nguyên số tối?',({pick,a})=>{
 const n=a?5:3;
 let v=note(a?'Ngày thứ sáu, sau khi xác nhận':'Ngày thứ tư, trước khi sửa');
 v+=L(110,80,450,80,sub,2)+dot(110,80,9,a?sub:gold)+dot(450,80,9,a?gold:sub)
  +small(110,60,'Nộp lần đầu')+small(450,60,'Nộp thay thế')+chit(125,113,310,41,n+' tối · Thử bốn tuần',mint);
 return [pick(['Thứ tư','Thứ sáu']),svg(169,v,'Đề nghị của Y ở thời điểm xét là '+n+' tối.'),
 st(['Số bản đã nhận',a+1],['Số nhóm','1'],['Số tối',n,sky]),
 a?'Thứ sáu xét bản thay thế đã xác nhận. Thay số tối mà vẫn giữ số tuần.':'Bản thứ hai chưa được nộp tại thời điểm đang xét.'];
});
M(83,6,'loai-phieu','Hai phía đã được đọc đến đâu?','Mỗi chấm là một ý đã xét. So phạm vi được ghi trên ba phiếu giả định.',({pick,a})=>{
 let u=[4,1,4][a],v=[12,2,5][a];
 let rows=note('Mức đã xét, chưa nói có đồng ý hay không');
 [u,v].forEach((m,j)=>{
  rows+=small(80,77+j*53,j?'Bài dài':'Phiếu',sub,'end')+times(j?12:4,i=>{
   let x=92+i*37;
   return box(x,54+j*53,31,32,sub,4,.15)+(i<m?dot(x+15.5,70+j*53,6.5,j?sky:mint):'');
  });
 });
 return [pick(['Trọn hai bên','Một mục','Đủ phiếu hỏi']),svg(163,rows,u+' trong bốn ý phiếu hỏi. '+v+' trong 12 ý bài dài.'),
 st(['Đã xét ở phiếu',u+'/4'],['Đã xét ở bài',v+'/12']),
 ['Cả hai được xét trọn. Vẫn có thể bất đồng về nội dung.','Chỉ một ý ở phiếu và hai ý ở bài dài được xét.','Đã xét đủ bốn ý trên phiếu. Bảy ý ở bài dài còn ngoài phạm vi.'][a]];
});
M(83,7,'lap-m','Một báo cáo M hiện bao nhiêu lần?','Mỗi phiếu mới ghi lại 12 ý của cùng M. Đếm thêm bao nhiêu ý riêng sau phiếu đầu?',({s})=>{
 const n=s.n??2;
 let v=note('Các phiếu dùng lại cùng báo cáo M');
 v+=times(n,j=>tx(83,63+27*j,'Phiếu '+(j+1),ink,15,'end')+times(12,i=>box(100+i*36,47+27*j,29,22,j?sky:mint,3,j?.24:.57)));
 return [range('n','Số phiếu',n,1,6,1),svg(225,v,n+' phiếu cùng ghi 12 ý của M.'),st(['Lượt ghi',12*n],['Ý riêng',12]),
 n===1?'Lần đầu số lượt bằng số ý khác nhau.':'Có '+12*(n-1)+' lượt ghi lại từ những ý đã có ở phiếu đầu.'];
});
M(83,8,'ghi-chu','Đọc đủ ghi chú đã đủ trả lời chưa?','Mở rộng ghi chú Z bằng những ý riêng. Ba ý chung thuộc phần giải thích, không nêu giờ.',({s})=>{
 const j=s.j??0;
 return [range('j','Ý riêng thêm vào Z',j,0,9,1),rings([3,3+j,'Trong Z'],[3,12,'Trong M']),
 st(['Chung theo Z',pct(3/(3+j))],['Chung theo M','25%']),
 j?'Giữ đúng ba ý, thêm '+j+' ý riêng làm phần chung trong Z giảm. Vẫn chưa có ý chung nào nói về giờ.':'Ba trong ba có ở M. Chưa đủ để kết luận lập trường về giờ đóng cửa.'];
});
M(83,9,'ba-ben','Bốn cộng bốn là mấy ý?','Đổi số ý chung cả ba. Hai hàng ứng với các ý của M được X và Y ủng hộ. Chấm cùng cột là cùng ý.',({s})=>{
 const j=s.j??0;
 let v=note('Mỗi cột là một ý trong M');
 v+=times(12,i=>{
  let x=80+i*38;
  return small(x+16,61,i+1)+box(x,73,32,77,i>=4-j&&i<4?gold:sub,4,i>=4-j&&i<4?.28:.09)+
  (i<4?dot(x+16,94,8,sky):'')+(i>=4-j&&i<8-j?dot(x+16,129,8,mint):'');
 })+tx(41,100,'X',sky)+tx(41,135,'Y',mint);
 return [range('j','Chung cả ba',j,0,4,1),svg(168,v,'Bốn chấm mỗi bên. Chung cả ba '+j+' ý.'),
 st(['Ít nhất một bên',8-j],['Không bên nào',4+j]),'Bớt '+j+' lượt đếm lặp khỏi tám. Còn '+(8-j)+' ý của M được X hoặc Y ủng hộ.'];
});
M(83,10,'to-trich','Đa số trong trang in hay trong cả hội?','Bốn nhóm được in đều đồng ý. Thử các khả năng cho tám nhóm còn khuất.',({s})=>{
 const j=s.j??2,t=4+j;
 let v=note('Bốn dòng in và tám dòng chưa in');
 v+=times(12,i=>box(27+43*i,65,34,42,i<4?sky:sub,4,i<4?.28:.11)+(i<t?dot(44+43*i,86,8,mint):''));
 v+=L(281,52,281,123,red,2,'4 4')+small(281,146,'Vượt vạch sau sáu nhóm mới là quá nửa');
 return [range('j','Giả sử đồng ý thêm',j,0,8,1),svg(167,v,t+' trên 12 nhóm đồng ý.'),st(['Toàn hội',t+'/12'],['Quá nửa',t>6?'Có':'Chưa']),
 t===6?'Được đúng một nửa. Thêm một nhóm nữa mới đủ.':t>6?'Trong giả định này đã có ít nhất bảy nhóm.':'Bốn nhóm trên bản in đồng ý, nhưng tính cả hội vẫn dưới một nửa.'];
});
M(83,11,'phan-vi-du','Vế nào của câu bị bác?','Thử đổi chiều lời khẳng định rồi thêm P hoặc Q. Dấu đỏ chỉ trường hợp sai khi điều đứng trước đã đúng.',({pick,a,other,b})=>{
 const codes=[['Y','R'],['Y','R','P'],['Y','R','Q'],['Y','R','P','Q']][b],init=a?['Y','Q']:['Y','P'],con=a?['Y','P']:['Y','Q'];
 const hit=codes.find(x=>init.includes(x)&&!con.includes(x)),yn=(x,l)=>l.includes(x)?'Có':'Không',col=(t,i)=>codes[i]===hit?red:mint;
 let v=rr([['Phiếu',codes,ink],[a?'21 giờ':'Thử',codes.map(x=>yn(x,init)),col],[a?'Thử':'21 giờ',codes.map(x=>yn(x,con)),col]]);
 return [pick(['Thử ⇒ 21 giờ','21 giờ ⇒ thử'])+other(['Y và R','Thêm P','Thêm Q','Đủ bốn']),v,st(['Câu về tính',a?'Cần':'Đủ'],['Phiếu bác bỏ',hit||'Chưa thấy']),
 hit?hit+' thỏa điều đứng trước và bác điều sau.':'Chưa gặp phản ví dụ ở các phiếu đang thấy. Chưa xác nhận quy luật ngoài nhóm này.'];
});
M(83,12,'hai-cau','Biên bản xác nhận điều gì?','Mở từng phiếu và so câu đầu với câu về việc chưa đo.',({pick,a})=>{
 const label=['X','Y','Z'][a],h=['Không kéo dài giờ ngày thường','21 giờ cả năm tối, thử bốn tuần','Không ghi giờ đóng cửa'][a];
 let v=note('Bản '+label+' đã xác nhận')+chit(34,51,492,42,h,a===2?sub:mint)+chit(34,111,492,42,'Chưa đo số người đến muộn',gold);
 return [pick(['X','Y','Z']),svg(174,v,label+' · '+h+'. Chưa đo số người đọc.'),st(['Mở muộn',['Phản đối','Đồng ý','Chưa rõ'][a]],['Số người đến','Chưa đo']),
 ['X nêu rõ phương án thứ bảy. Có căn cứ nói phản đối mở muộn ngày thường.','Y đề nghị thử, điều này chưa xác nhận vận hành có hiệu quả.','Z chưa bày tỏ về khung giờ. Chớ gộp với X chỉ vì đều không ghi ủng hộ.'][a]];
});

})();

;(()=>{
// BS-084 · Xưởng tranh, thang điểm và cơ cấu kho
const names=['Lam','Ngọc','Nâu'],pal=[sky,mint,gold],bo=[91,35,19];
function phong(a){
 const points=[a?91:36,35,19];
 let v=note(a?'Buổi chiều · Điểm bố trí':'Buổi sáng · Điểm bố trí');
 points.forEach((z,i)=>{
  const x=7+i*183,c=pal[i];
  v+=box(x+15,46,151,72,c,3,.14)+box(x+22,53,137,58,c,2,.12)
   +dot(x+[122,46,101][i],69,11,c)+times(3,j=>L(x+28,99-7*j,x+[141,96,139][i],99-[12,-2,4][i]-7*j,c,3))
   +tx(x+90,144,names[i]+'  ·  '+z,c,17,'middle',640)+box(x+14,157,150,9,sub,4,.12)+box(x+14,157,z*1.5,9,c,4,.75);
 });
 return svg(183,v,'Lam '+points[0]+', Ngọc 35, Nâu 19 điểm về bố trí.');
}
covers[84]=()=>phong(0);
M(84,1,'tranh','Điểm thay đổi, vị trí giữ nguyên','Chuyển từ sáng sang chiều. Nếu chỉ nhớ tên người đứng đầu, bạn bỏ sót bao nhiêu điểm chênh?',({a,pick})=>[
 pick(['Sáng','Chiều']),phong(a),st(['Dẫn đầu','Lam'],['Hơn Ngọc',a?56:1]),
 a?'Ảnh Lam đổi từ giữa tranh sang đủ khung. Chưa biết các điều kiện còn lại có giữ nguyên không.':'Lam chỉ hơn Ngọc một điểm, dù đã đứng đầu trong ba.']);
M(84,2,'the-moi','Ai được mời đọc hồ sơ?','Mốc 80 là lệ của phòng tranh. Đổi bản hoặc thêm bức thứ tư và đếm thẻ.',({a,pick})=>{
 const p=[[36,35,19],bo,[...bo,86]][a],ns=[...names,'Tía'];
 let v=note('Bên phải vạch 80 hoặc ngay tại vạch đều có thẻ');
 v+=L(418,42,418,206,red,1.7,'4 3');
 v+=p.map((y,j)=>tx(73,69+39*j,ns[j],ink,16,'end')+box(90,51+39*j,4.1*y,24,y>=80?mint:gold,3,.78)+tx(105+4.1*y,69+39*j,y,ink,15,'start')).join('');
 return [pick(['Sáng','Chiều','Thêm Tía']),svg(215,v,p.filter(x=>x>=80).length+' bức đủ 80 điểm.'),st(['Hạng nhất','Lam'],['Số thẻ',p.filter(x=>x>=80).length]),
 ['Đứng đầu với 36 vẫn ở dưới mốc.','Lam là bức duy nhất từ 80 trở lên.','Tía có thẻ dù đứng thứ hai.'][a]];
});
M(84,3,'doi-thuoc','Tên nào lên đầu khi hỏi về màu?','Giữ ba tranh và đổi tiêu chí chấm. Chú ý vị trí của Ngọc.',({a,pick})=>{
 const p=a?[64,93,58]:bo;
 return [pick(['Bố trí','Màu sắc']),pan([['Điểm',p,100,pal,{lab:names,h:82}]]),
 st(['Dẫn đầu',names[a]],['Cách biệt',a?29:56]),
 a?'Ngọc cao hơn Lam 29 trên cùng cột màu.':'Lam hơn Ngọc 56 ở cột bố trí, không lấy 91 so trực tiếp với điểm màu.'];
});
M(84,4,'dau-muc','Một vệt trên một trăm tờ','Mỗi chồng có mười tờ. Chọn cách đặt đúng mười vệt vào một trăm chồng. Mỗi ô chữ nhật là một chồng.',({pick,a})=>{
 const j=[1,2,5,10][a];
 let v=note('Chấm đậm là tờ có dấu trong chồng');
 v+=times(100,i=>{
  let x=21+i%20*26,y=48+Math.floor(i/20)*36;
  return box(x,y,23,32,i<j?mint:sub,3,i<j?.26:.09)+(i<j?times(10/j,l=>dot(x+8+(l%2)*7,y+5+Math.floor(l/2)*5.5,2.3,deep)):'');
 });
 return [pick(['Một chồng','Hai chồng','Năm chồng','Mười chồng']),svg(235,v,j+' chồng có dấu. Tổng mười tờ có dấu.'),
 st(['Tờ có dấu mỗi chồng','0,1'],['Chọn trúng chồng có dấu',j+'%']),
 'Mỗi chồng có dấu chứa '+(10/j)+' tờ mang vệt. Cơ hội chọn đều trúng chồng như thế là '+j+' trên một trăm.'];
});
M(84,5,'hai-cap','Mở phần khuất của danh mục','Đổi cặp tranh rồi giả sử phần còn lại đều khác hoặc đều giống. Mỗi ô là một chi tiết của bức vô danh.',({pick,other,a,b})=>{
 const n=a?80:10,c=a?72:9,t=c+(b===2?100-n:0);
 let v=note('Đậm là giống   ·   Gạch là khác   ·   Mờ còn bỏ ngỏ');
 v+=times(100,i=>{
  let x=22+26*(i%20),y=49+29*Math.floor(i/20),yes=i<c||(i>=n&&b===2),no=(i>=c&&i<n)||(i>=n&&b===1);
  return box(x,y,22,23,yes?mint:sub,3,yes?.79:.1)+(no?L(x+5,y+18,x+17,y+5,red,2.4):'');
 })+small(280,216,'Nhận xét ban đầu trên '+n+' chi tiết · '+names[a]);
 return [pick(['Lam','Ngọc'])+other(['Chưa biết','Giả sử còn lại khác','Giả sử còn lại giống']),svg(235,v,'Đã xem '+n+' trong 100. '+t+' giống sau giả định.'),
 st(['Phần đã xem','90%'],['Giống cả danh mục',b?t+'%':c+'–'+(c+100-n)+'%']),
 b?'Theo giả định, có '+t+' chi tiết giống. Đây là một đầu của khoảng khả dĩ.':'Đã thấy '+c+' giống. Còn '+(100-n)+' chi tiết chưa được nêu.'];
});
M(84,6,'tron','Cùng in 91','Đổi hai điểm trước khi làm tròn. Điểm nào cao hơn có được quyết định chỉ bằng nhãn in không?',({a,pick})=>{
 let p=[[91.4,90.6],[90.6,91.4],[91,91]][a];
 const v=rr([['Tranh',['Vàng','Tía'],ink],['Điểm gốc',p.map(x=>nf(x)),sky],['Bản in',[91,91],gold]]);
 return [pick(['Vàng hơn','Tía hơn','Bằng nhau']),v,st(['Chênh điểm gốc',nf(Math.abs(p[0]-p[1]))],['Chênh số in',0]),
 ['Vàng hơn 0,8 điểm.','Tía hơn 0,8 điểm.','Hai điểm gốc bằng nhau.'][a]+' Cả ba tình huống đều tạo cùng hai số in.'];
});
M(84,7,'hai-to','Hai tờ được chuyển đi','Đổi cách xếp tủ và số hồ sơ nhận. Dấu tròn đánh dấu tờ sẽ được chuyển.',({a,pick,s})=>{
 const order=a?[0,1,2]:[0,2,1],n=s.n??2;
 let v=note(a?'Xếp giảm dần theo điểm':'Xếp theo tên');
 order.forEach((j,i)=>{
  const x=24+176*i;
  v+=box(x,50,158,95,pal[j],4,i<n?.26:.07)+tx(x+79,83,names[j],ink,18,'middle',640)+tx(x+79,120,bo[j]+' điểm',ink,16)+(i<n?dot(x+140,66,6,pal[j]):'');
 });
 return [pick(['Theo tên','Theo điểm'])+range('n','Số tờ gửi',n,1,3,1),svg(164,v,order.slice(0,n).map(j=>names[j]).join(', ')+' được chuyển.'),
 st(['Dòng cuối gửi',names[order[n-1]]],['Điểm dòng ấy',bo[order[n-1]]]),
 n===2?(a?'Lần này Ngọc được gửi do điểm cao hơn Nâu.':'Ngọc chưa được gửi nhưng có điểm cao hơn Nâu.'):n===1?'Hai tủ đều gửi Lam đầu tiên. Một tờ chưa phân biệt hai cách xếp.':'Ba bức đều được gửi. Vị trí thứ hai và thứ ba phụ thuộc cách xếp.'];
});
M(84,8,'so-hang','Một bức, nhiều hàng','Mở dần bốn dòng bên dưới một bức tranh vô danh. Khi nào số bức không tăng?',({s})=>{
 const j=s.j??4,ids=[0,1,1,2].slice(0,j),m=new Set(ids).size;
 let v=note('Cùng một bức được hỏi');
 v+=chit(20,90,146,52,'Vô danh',sub)+ids.map((id,i)=>
   L(168,116,261,57+i*40,pal[id],1.8)+chit(264,41+i*40,270,33,'Dòng '+(i+1)+'   ·   '+names[id],pal[id])).join('');
 return [range('j','Số dòng đã đọc',j,1,4,1),svg(207,v,j+' hàng nói đến '+m+' bức đối chiếu khác nhau.'),
 st(['Hàng',j],['Bức đối chiếu',m]),j===3?'Ngọc đã xuất hiện ở dòng hai. Thêm dòng ba chưa thêm bức.':'Số bức hiện diện còn chưa cho biết quy mô toàn kho.'];
});
M(84,9,'muc-ky-vong','Kỳ vọng có thể vượt một','Mỗi tờ có cơ hội 1% mang dấu. Đổi số tờ trong một chồng. Trục dọc mang đơn vị tờ trung bình.',({s})=>{
 const n=s.n??100;
 let X=i=>72+1.44*i,Y=c=>198-48*c;
 let v=note('Số tờ có vệt theo kỳ vọng');
 v+=times(4,i=>L(X(0),Y(i),X(300),Y(i),line)+tx(56,Y(i)+5,i,sub,14,'end')+tx(X(i*100),223,i*100,sub,14));
 v+=L(X(0),Y(0),X(300),Y(3),mint,3)+L(X(n),Y(n/100),X(n),198,sky,1.8,'4 3')+dot(X(n),Y(n/100),6,sky)+small(280,249,'Tờ trong chồng');
 return [range('n','Tờ trong chồng',n,10,300,10),svg(267,v,n+' tờ có trung bình '+nf(n/100)+' tờ mang dấu.'),
 st(['Kỳ vọng',nf(n/100)+' tờ'],['Trên một tờ','1%']),
 n>100?'Kỳ vọng vượt một vẫn có nghĩa vì đang đếm số tờ.':'Giá trị này có đơn vị tờ cho mỗi chồng. Chưa có xác suất đúng của một nhận định về tác giả.',
 'Hình giấy minh họa đơn vị đo của kỳ vọng. Quy mô kho là một phần ngữ cảnh khi đọc cột E-value, không dùng mức 1% của giấy cho một báo cáo sinh học.'];
});
M(84,10,'hai-lich-su','Cùng một mức giống có thể đi với hai lịch sử','Đổi giả định về người vẽ và giữ nguyên bảng. Phần nào được ghi độc lập với thang điểm?',({pick,a})=>{
 let v=chit(156,20,248,39,'Cùng một mẫu bố trí',gold)+L(280,59,144,98,sub,2)+L(280,59,416,98,sub,2)
  +chit(19,98,250,43,'Lam · Họa sĩ A',sky)+chit(291,98,250,43,'Vô danh · Họa sĩ '+(a?'A':'B'),a?sky:mint)
  +small(280,177,'Hai lịch sử giả định · Bố trí 91 điểm');
 return [pick(['Hai học trò','Một người vẽ hai bản']),svg(196,v,a?'Cùng một họa sĩ.':'Hai họa sĩ cùng học một mẫu.'),
 st(['Điểm bố trí',91],['Người vẽ giả định',a?1:2]),a?'Cùng người vẽ là một khả năng. Muốn chọn lịch sử này cần hồ sơ.':'Hai học trò vẫn có thể vẽ cùng bố trí. Điểm cao không loại được lịch sử này.'];
});
M(84,11,'ngoai-kho','Khi có thêm một tác phẩm','Thêm bức Tía vào bộ cũ và thay điểm bố trí của nó. Phán đoán tên người vẽ có đổi theo không?',({s})=>{
 const q=s.q??97;
 return [range('q','Điểm Tía',q,85,99,1),pan([['Điểm',[...bo,q],100,[...pal,red],{lab:[...names,'Tía']}]]),
 st(['Đầu bộ mới',q>91?'Tía':q===91?'Đồng điểm':'Lam'],['Cùng tác giả','Chưa rõ']),
 q===91?'Hai bức cùng cao nhất ở bộ gộp. Chưa đo lịch sử.':q>91?'Tía vượt Lam trong bộ mới. Bảng cũ chỉ nói đến ba bức ban đầu.':'Lam vẫn đứng đầu khi thêm Tía. Điều đó chưa làm đầy hồ sơ về tác giả.'];
});

})();

;(()=>{
// BS-085 · Theo lịch, theo buổi, theo phiếu
const days=['Hai','Ba','Tư','Năm','Sáu','Bảy'],data=[[1,1,1,1,1,1],[6,0,0,0,0,0],[3,0,0,3,0,0]],names=['Đều','Dồn','Hai buổi'];
function lich(x,t){
 let v=note(t);
 x.forEach((z,i)=>{
  const X=16+89*i;
  v+=box(X,45,81,108,z?sky:sub,5,z?.12:.07)+tx(X+40,69,days[i],ink,16,'middle',600)+
   times(z,j=>dot(X+27+27*(j%2),88+24*Math.floor(j/2),7,mint));
  if(!z)v+=tx(X+40,119,'0',sub,16);
 });
 return svg(170,v,t+'. Số dấu '+x.join(', '));
}
covers[85]=()=>lich(data[2],'Mỗi chấm là một lượt hỏi lại');
M(85,1,'tuan','Sáu dấu ở đâu?','Giữ sáu lượt hỏi lại. Mỗi cột lịch có dấu cần mở bàn một lần, bất kể có mấy dấu.',({a,pick})=>[
 pick(names),lich(data[a],names[a]+' · Sáu lượt trên sáu ngày'),st(['Lượt mỗi ngày',1],['Ngày có việc',data[a].filter(Boolean).length]),
 ['Sáu ngày đều có lượt.','Cả sáu lượt rơi vào thứ hai. Năm ngày kia không có việc.','Chỉ có hai ngày phải mở bàn, mỗi ngày ba lượt.'][a]]);
M(85,2,'phong-bi','Chọn đều trong tập nào?','Mỗi phong bì là một ngày. Xem điều gì xảy ra nếu chỉ đưa ra những phong bì có dấu.',({pick,a,other,b})=>{
 const d=data[a],n=d.filter(Boolean).length,m=b?n:6;
 let v=note(b?'Chỉ rút trong ngày có việc':'Rút giữa mọi ngày mở cửa');
 d.forEach((f,i)=>{
  let x=12+90*i;
  if(b&&!f)return;
  v+=box(x,79,85,56,f?gold:sub,4,.2)+L(x,79,x+42,106,sub,1.3)+L(x+85,79,x+42,106,sub,1.3)+tx(x+42,125,f,ink,15)+small(x+42,65,days[i]);
 });
 return [pick(names)+other(['Cả tuần','Ngày có việc']),svg(155,v,n+' phong bì có dấu trong '+m+' phong bì.'),st(['Có việc',n+'/'+m],['Lượt mỗi ngày đã chọn',nf(6/m)]),
 b?'Loại ngày không có việc làm cơ hội trúng bằng một. Số lượt vẫn là sáu.':'Mỗi ngày chiếm một phần sáu, kể cả khi hôm đó không có dấu.'];
});
M(85,3,'suc-chua','Mỗi ngày tối đa hai dấu','Kéo tổng từ 0 tới 12, sau đó chọn dồn hoặc trải. Quan sát cả số ngày và lượt trung bình.',({a,pick,s})=>{
 const k=s.k??6,m=a?Math.min(k,6):Math.ceil(k/2);
 const d=days.map((_,i)=>a?+(i<k)+ +(i+6<k):Math.max(0,Math.min(2,k-2*i)));
 return [pick(['Dồn hết mức','Trải hết mức'])+range('k','Tổng dấu',k,0,12,1),lich(d,(a?'Nhiều':'Ít')+' ngày có việc nhất · '+k+' dấu'),
 st(['Ngày có việc',m],['Chọn ngày có việc',pct(m/6)],['Dấu mỗi ngày',nf(k/6),sky]),
 k>6?'Trung bình đã vượt một lượt mỗi ngày. Cơ hội chọn trúng ngày có việc không thể vượt 100%.':'Dồn thì chia cho sức chứa hai rồi làm tròn lên. Trải thì mỗi ngày ưu tiên một dấu trước.'];
});
M(85,4,'chon-deu','Cũng rút đều mà khác xác suất','Dòng trên là số dấu. Dòng dưới là số cơ hội của mỗi ngày khi đổi cách bốc. Ngày thứ năm có ba dấu.',({pick,a})=>{
 const obs=[1,1,1,3,0,0],ch=[[1,1,1,1,1,1],[1,1,1,1,0,0],obs][a],n=a===1?4:6;
 return [pick(['Tờ lịch','Ngày có dấu','Phiếu']),rr([['Ngày',days,ink],['Số dấu',obs,sky],['Cơ hội',ch,(x,j)=>j===3?gold:mint]]),
 st(['Gặp thứ năm',ch[3]+'/'+n],['Trung bình dấu ở ngày gặp',[1,1.5,2].map(x=>nf(x))[a]]),
 ['Sáu tờ lịch có trọng lượng như nhau.','Còn bốn ngày được bốc đều, thứ năm là một trong bốn.','Thứ năm góp ba phiếu. Số dấu trung bình ở ngày được thấy tăng lên hai.'][a]];
});
M(85,5,'bo-the','Một thẻ dương trong hộp','Đổi số thẻ. Đúng một thẻ ghi số bằng tổng số thẻ, còn lại đều ghi không.',({s})=>{
 const n=s.n??4;
 let v=note('Rút đều một thẻ trong '+n+' thẻ');
 v+=times(n,i=>chit(280-25*n+50*i+3,53,44,67,i?0:n,i?sub:mint,.21,19));
 return [range('n','Số thẻ',n,2,10,1),svg(145,v,'Một thẻ ghi '+n+', các thẻ còn lại bằng không.'),
 st(['Kỳ vọng',1],['Cơ hội số dương',pct(1/n)]),'Tổng '+n+' chia '+n+' vẫn là một. Chỉ một thẻ có số dương và không thẻ nào ghi một.'];
});
M(85,6,'anh-ro','Biết 36 ảnh rõ, còn 60 ảnh chưa đọc','Trong 40 hồ sơ đã đọc có 36 ảnh rõ. Đổi giả định về 60 ảnh còn lại rồi xem mốc 90% toàn bộ.',({s})=>{
 const j=s.j??30,t=36+j;
 let v=note('Mỗi ô biểu diễn một hồ sơ');
 v+=times(100,i=>{
  let x=30+25*(i%20),y=47+28*Math.floor(i/20),yes=i<36||(i>=40&&i<40+j);
  return box(x,y,21,22,yes?i<40?mint:sky:sub,3,yes?.78:.1)+(yes?'':L(x+5,y+17,x+16,y+6,red,2));
 })+L(25,100,533,100,deep,2,'4 3')+small(280,208,'Trên vạch đã biết   ·   Dưới vạch là giả định');
 return [range('j','Ảnh rõ thêm',j,0,60,1),svg(227,v,'Giả định có '+t+' trong 100 ảnh rõ.'),st(['Trong 40 ảnh','90%'],['Cả kho',t+'%']),
 t===90?'Cần 54 ảnh rõ trong 60 ảnh mới đạt đúng 90% ở cả kho.':t>90?'Giả định cho tỷ lệ cả kho cao hơn 90%.':'Tỷ lệ riêng phần đã đọc vẫn giữ nguyên, dù cả kho theo giả định dưới 90%.'];
});
M(85,7,'rut-gon','Tên ngắn, còn nhận ra ai?','Mười ô là cùng mười phiếu. Chấm cho biết cần hỏi thêm. Hai nhóm có bao nhiêu phiếu chuyển trạng thái?',({a,pick})=>{
 const n=a?6:2;
 let v=note(a?'Chỉ còn tên gọi':'Đầy đủ họ và tên');
 v+=times(10,i=>box(26+51*i,54,44,61,sub,5,.12)+tx(48+51*i,79,i+1,ink,15)+(i<n?dot(48+51*i,99,7,i>=2?gold:mint):''));
 return [pick(['Bản dài','Bản ngắn']),svg(137,v,n+' phiếu phải hỏi lại.'),
 st(['Cần hỏi',n+'/10'],['Hỏi thêm so với bản dài',n-2]),a?'Bốn trường hợp từ phân biệt được thành nhập nhằng. Hai phiếu đầu đã cần hỏi ở cả hai bản.':'Bản đầy đủ còn hai phiếu chưa phân biệt được người.'];
});
M(85,8,'cung-ty-le','Hai bản ghi chung một tỷ lệ','Một bản ghi 9/10. Thử bản thứ hai có cùng phần trăm nhưng mẫu số đổi. Hai đơn vị ở hai bản có thể khác nhau.',({s})=>{
 const n=s.n??3;
 return [range('n','Số chục đơn vị ở bản hai',n,1,8,1),rings([9,10,'Bản một'],[9*n,10*n,'Bản hai']),
 st(['Tỷ lệ mỗi bản','90%'],['Số ở bản hai',9*n]),n===1?'Cùng cả hai số vẫn phải xác minh một đơn vị của mỗi bản là gì.':'Số lượng ở bản hai là '+9*n+' trên '+10*n+'. Không tự cộng hai tử số khi đơn vị khác nhau.'];
});
M(85,9,'mo-ban','Tính cả phí mở bàn','Chọn hai lịch có cùng tổng rồi đổi chi phí mở bàn. Để ý ngày bận nhất của hai lịch cuối.',({a,pick,s})=>{
 const d=[data[0],data[1],data[2],[5,1,0,0,0,0]][a],j=s.j??15,x=d.map(t=>t?j+2*t:0),max=Math.max(...x);
 return [pick(['Đều','Dồn','Ba và ba','Năm và một'])+range('j','Phút mở bàn',j,0,20,5),
 pan([['Phút',x,32,sky,{lab:days}]]),st(['Phút cả tuần',x.reduce((p,q)=>p+q,0)],['Ngày bận nhất',max+' phút']),
 j?'Mỗi ngày có việc tốn '+j+' phút cộng hai phút mỗi lượt. '+(a>=2?'Hai lịch cuối có cùng tổng phút nhưng khác mức bận nhất.':'Hãy so với lịch có cùng sáu lượt ở các ngày khác.'):'Không tính phí mở bàn thì cả tuần luôn là mười hai phút, dù dồn hay rải.'];
});

})();

;(()=>{
// BS-086 · Chuông, lời chứng và căn cứ
function chuong(x,y,col,la){
 let v='<path d="M '+(x-53)+' '+(y+34)+' q 18 -8 20 -44 q 2 -33 33 -33 q 31 0 33 33 q 2 36 20 44 z" fill="'+col+'" fill-opacity=".25" stroke="'+col+'" stroke-width="2.4"/>';
 v+=dot(x,y-50,5,col)+dot(x,y+42,6,col)+L(x-45,y+25,x+45,y+25,col,2);
 if(la){
  v+='<path d="M '+(x-12)+' '+(y+10)+' q -1 -24 24 -23 q 0 25 -24 23" fill="'+mint+'"/>';
  v+=L(x-14,y+14,x+4,y-5,deep,1.8);
 }else v+=times(5,j=>L(x+15*Math.sin(2*j*Math.PI/5),y-15*Math.cos(2*j*Math.PI/5),x+15*Math.sin(2*(j+2)*Math.PI/5),y-15*Math.cos(2*(j+2)*Math.PI/5),sky,2.9));
 return v;
}
function nhan(a){
 let v=chuong(104,86,gold,true)+tx(200,53,'Chuông hình lá',ink,20,'start',650)+tx(200,89,'Từng treo ở nhà ga',mint,17,'start',600);
 v+=chit(200,104,311,41,a?'Công dụng · Chưa xác nhận':'Có phải để báo tàu đến?',a?sub:gold,.16,16);
 return svg(166,v,'Chuông hình lá ở nhà ga. Công dụng chưa xác nhận.');
}
covers[86]=()=>nhan(0);
M(86,1,'ten','Vị trí và vai trò','Cùng một ảnh đã kiểm địa điểm. Đổi giữa câu hỏi và điều có thể kết luận.',({pick,a})=>[
 pick(['Câu muốn hỏi','Nhãn có căn cứ']),nhan(a),st(['Nơi treo','Nhà ga'],['Dùng báo tàu','Chưa rõ']),
 a?'Đã xác nhận vị trí và hiện vật nhưng còn thiếu một ghi nhận về việc sử dụng.':'Nhìn thấy chuông ở ga gợi câu hỏi về công dụng, chưa xác nhận một chuyến tàu nào.']);
M(86,2,'ban-chep','Dấu hỏi mất ở đâu?','Đọc theo từng thời điểm. Tìm năm đầu tiên lời ghi chuyển sang dứt khoát.',({a,pick})=>{
 let v=L(81,59,479,59,sub,2);
 const years=[1985,1998,2015];
 v+=times(3,i=>tx(81+199*i,34,years[i],a===i?ink:sub,17)+dot(81+199*i,59,a===i?9:5,a===i?gold:sub));
 v+=chit(90,87,380,45,a?'Chuông báo tàu đến':'Có thể là chuông báo tàu đến?',a?sky:gold)+small(280,162,['Phiếu đầu tiên','Bản chép in lại','Bảng triển lãm'][a]);
 return [pick(['1985','1998','2015']),svg(181,v,'Bản '+years[a]+(a?' không còn dấu hỏi.':' còn dấu hỏi.')),
 st(['Mức viết',a?'Khẳng định':'Phỏng đoán'],['Quan sát công dụng',0]),
 ['Phiếu gốc còn giữ điều chưa chắc.','Dấu hỏi mất ở bản 1998. Không có quan sát mới đi cùng.','Năm in muộn hơn nhưng vẫn dựa vào lời trên bản chép.'][a]];
});
M(86,3,'anh','Thêm một tấm có bù được chỗ thiếu?','Mỗi ô là một vị trí trong danh sách 12 nơi. Chấm là tấm ảnh, quầy vé ở đầu và bến hàng ở cuối.',({a,pick})=>{
 const count=[1+a%3,1,1,1,1,1,1,1,1,1,1,+(a===0||a===3)];
 if(a===3)count[0]=2;
 let v=note(['Hộp theo tờ kê','Hộp được giao','Thêm ảnh quầy vé','Thêm ảnh bến hàng'][a]);
 v+=count.map((z,i)=>{
  const x=16+i%6*89,y=50+63*Math.floor(i/6);
  return box(x,y,81,55,sub,4,.1)+small(x+40,y+21,i===0?'Quầy vé':i===11?'Bến hàng':'Vị trí '+(i+1))+times(z,j=>dot(x+40+(j-(z-1)/2)*16,y+38,6,i?mint:gold));
 }).join('');
 const d=count.filter(Boolean).length;
 return [pick(['Theo kê','Thực nhận','Thêm ở quầy','Thêm ở bến']),svg(186,v,'Số vị trí đã có ảnh '+d+'.'),
 st(['Tấm ảnh',count.reduce((m,x)=>m+x,0)],['Vị trí riêng',d]),
 ['Mỗi nơi một ảnh nên số tấm bằng số vị trí.','Quầy vé lặp một lần, đúng lúc bến hàng còn thiếu.','Thêm ảnh ở vị trí cũ không bù được bến hàng.','Bến hàng có ảnh rồi, dù quầy vé vẫn có hai tấm.'][a]];
});
M(86,4,'nam-nguon','Mỗi tờ có phải một căn cứ?','Thử giả định năm bài lấy lời từ một, hai hoặc năm phiếu phỏng đoán khác nhau.',({a,pick})=>{
 const n=[1,2,5][a],x=i=>280+(i-(n-1)/2)*105,y=i=>70+i*105;
 let v=note('Phiếu gốc phỏng đoán');
 v+=times(5,i=>L(x(Math.floor(i*n/5)),80,y(i),138,sub,1.8));
 v+=times(n,j=>chit(x(j)-43,43,86,37,'Phiếu '+(j+1),gold));
 v+=times(5,i=>chit(y(i)-42,138,84,37,'Bài '+(i+1),sky));
 return [pick(['Phiếu 1985','Giả sử hai','Giả sử năm']),svg(192,v,'Năm bài dựa trên '+n+' phiếu phỏng đoán.'),
 st(['Bài',5],['Nguồn phỏng đoán',n],['Chứng trực tiếp',0,sub]),
 'Có '+n+' đầu nguồn cho năm bài. Số nguồn phỏng đoán có thể khác số quan sát trực tiếp trong mọi trường hợp.'];
});
M(86,5,'hai-chiec','Lời kể gọi chiếc nào?','Đổi lời kể giả định. Nhìn dấu nổi trên chuông, đừng chỉ nhìn tên ga.',({a,pick})=>{
 let v=note(['Đánh chiếc hình sao','Chỉ nói chuông ở ga','Đánh chiếc hình lá'][a]);
 [true,false].forEach((leaf,i)=>{
  let x=147+266*i,lit=a===1||a===2-2*i;
  v+=box(x-112,47,224,149,lit?gold:sub,5,lit?.17:.045)+chuong(x,108,leaf?gold:sky,leaf)+tx(x,184,leaf?'Hình lá · Trong tủ':'Hình sao · Ngoài sân',ink,16);
 });
 return [pick(['Hình sao','Không nói dấu','Hình lá']),svg(213,v,['Lời kể về hình sao.','Chưa rõ chiếc nào.','Giả sử có lời kể trực tiếp về hình lá.'][a]),
 st(['Nhận diện được',a===1?'Chưa':'Có'],['Chứng cho hình lá',a===2?'Có':'Chưa']),
 ['Hồ sơ đang có nói chiếc khác chiếc trưng bày.','Cùng ở ga vẫn chưa biết người kể muốn nói chiếc nào.','Giả định này thêm đúng điều còn thiếu cho chiếc trong tủ.'][a]];
});
M(86,6,'rut-nhan','Khi bảng chỉ giữ tên','Thử hiện rồi ẩn cột căn cứ. Hai lời ghi công dụng trông giống nhau đến mức nào?',({pick,a})=>{
 let data=[['Vật',['Hình lá','Hình sao'],ink],['Nhãn',['Báo tàu','Báo tàu'],gold]];
 if(a)data.push(['Căn cứ',['Phỏng đoán','Lời nhân viên'],(t,j)=>j?mint:sub]);
 return [pick(['Bảng ngắn','Kèm căn cứ']),rr(data),st(['Tên giống nhau',2],['Thấy nguồn cho',a?2:0]),
 a?'Lời ghi thứ nhất có mức hỗ trợ khác lời ghi thứ hai.':'Ẩn cột căn cứ làm hai nhận xét có vẻ ngang nhau.'];
});
M(86,7,'muoi-hai','Đếm phạm vi của hai nhóm','Giữ bảy mục ở nhóm Ảnh và sáu ở nhóm Hồ sơ. Đổi số câu hai nhóm cùng có.',({s})=>{
 const j=s.j??5;
 let v=note('Một cột là một câu hỏi trên thẻ chuông');
 v+=times(12,i=>{
  const x=92+37*i;
  return small(x+16,65,i+1)+box(x,75,32,78,i>=7-j&&i<7?gold:sub,4,i>=7-j&&i<7?.28:.1)
    +(i<7?dot(x+16,96,7,sky):'')+(i>=7-j&&i<13-j?dot(x+16,132,7,mint):'');
 });
 v+=tx(79,101,'Ảnh',sky,16,'end')+tx(79,137,'Hồ sơ',mint,16,'end');
 return [range('j','Cùng có',j,1,6,1),svg(175,v,'Có thông tin cho '+(13-j)+' trên 12 câu.'),st(['Câu đã có',13-j],['Còn thiếu',j-1],['Mới nhờ hồ sơ',6-j,sky]),
 'Bớt '+j+' lượt lặp trong mười ba lượt. Phần được mô tả là '+pct((13-j)/12)+' của thẻ.',
 'Câu về công dụng có thể vẫn nằm trong phần còn thiếu. Phải xem cả nội dung từng câu.'];
});
M(86,8,'hai-bang','Đa số hay tất cả?','Chọn nhóm cần mô tả. Giữ nguyên năm bài gọi chuông báo tàu và ba bài chỉ ghi vật liệu.',({a,pick})=>{
 const m=a?5:8;
 let v=note(a?'Chỉ lấy bài nêu công dụng':'Mọi bài nhắc hiện vật');
 v+=times(m,i=>chit(24+130*(i%4),49+57*Math.floor(i/4),121,46,i<5?'Báo tàu':'Vật liệu',i<5?mint:sub));
 return [pick(['Cả tám bài','Năm bài có nhãn']),svg(175,v,'Năm bài nêu báo tàu trong '+m+' bài.'),
 st(['Nêu báo tàu','5/'+m],['Tỷ lệ',pct(5/m)]),
 a?'Cả năm bài gắn công dụng đều ghi cùng tên. Vẫn cần kiểm nguồn.':'Trên tất cả bài nhắc hiện vật, năm trong tám có gán công dụng.'];
});
M(86,9,'kiem-muc-luc','Thu đủ và ghi đúng','Mười tài liệu có thông tin thật. Điều chỉnh số bị sót và số được gắn nhầm trong tủ kiểm riêng.',({s})=>{
 const sot=s.x??2,sai=s.y??4,d=10-sot,t=d+sai;
 let v=note('Tài liệu được ghi đúng giữ cùng màu ở hai hàng');
 [['Thật có',10],['Đã nêu',t]].forEach(([l,m],i)=>{
  v+=tx(85,80+58*i,l,ink,16,'end')+times(m,j=>box(100+27*(i&&j>=d?10+j-d:j),56+58*i,23,35,j<d?mint:i?red:gold,4,.75));
 });
 v+=small(280,186,'Thiếu ở hàng dưới là sót   ·   Thêm sai ở hàng dưới là nhầm');
 return [range('x','Bị sót',sot,0,5,1)+range('y','Gắn nhầm',sai,0,6,1),svg(205,v,d+' đúng trên mười thật có và '+t+' được nêu.'),
 st(['Trong mười thật có',pct(d/10)],['Trong danh sách',pct(d/t)]),
 'Có '+d+' tài liệu ghi đúng. Chia mười để xem mức thu đủ, chia '+t+' để xem tỷ lệ đúng trong danh sách.'];
});
M(86,10,'nhat-ky','Nhật ký mới có thể sửa câu nào?','Xem nhãn cũ và nhãn sau khi có thêm một lời chứng đúng chiếc hình lá.',({a,pick})=>{
 let v=note(a?'Giả sử tìm được nhật ký xác thực':'Tài liệu ban đầu')+chit(47,53,466,39,'Vật trong tủ · Chuông hình lá',sky)
 +chit(47,103,466,39,a?'Đã có lời chứng từng dùng báo tàu':'Tên báo tàu còn là phỏng đoán',a?mint:gold)
 +chit(47,153,466,39,'Có dùng riêng cho việc này?   Chưa rõ',sub);
 return [pick(['Lúc đầu','Thêm nhật ký']),svg(208,v,a?'Nhật ký ghi đúng một lần báo tàu.':'Chưa xác nhận công dụng.'),
 st(['Từng báo tàu',a?'Có chứng cứ':'Chưa rõ'],['Chỉ để báo tàu','Chưa rõ']),
 a?'Thay được câu về một lần dùng. Chưa xác nhận đây là công dụng duy nhất.':'Có tên gọi lưu truyền, chưa có ghi nhận hành động đúng chiếc hình lá.'];
});

})();

;(()=>{
// BS-087 · Hai tờ thống kê cùng tháng
const ten=['Lam','Ngọc','Nâu','Vàng'],cols=[sky,mint,deep,gold],so=[36,35,19,42];
function ke(a){
 let v=note('Cùng tháng ba  ·  Chốt '+(a?'ngày 8':'ngày 1')+' tháng tư');
 const o=a?[3,0,1,2]:[0,1,2];
 v+=L(42,151,518,151,sub,3);
 o.forEach((j,i)=>{
  const x=280-56*o.length+i*112,y=141-so[j]*1.8;
  v+=box(x+9,y,95,151-y,cols[j],4,.21)+L(x+16,y+8,x+16,143,cols[j],2.5)
   +tx(x+60,y+29,ten[j],ink,16,'middle',610)+tx(x+60,y-8,so[j],cols[j],17,'middle',650)
   +tx(x+56,175,'Hạng '+(i+1),sub,14);
 });
 return svg(188,v,'Từ nhiều lượt đến ít lượt, '+o.map(j=>ten[j]+' '+so[j]).join(', ')+'.');
}
covers[87]=()=>ke(0);
M(87,1,'chot','Một tháng được chốt hai lần','Đổi ngày chốt rồi nhìn cột Nâu. Cột mới xuất hiện có thực sự là lượt của tháng tư không?',({pick,a})=>[
 pick(['Bản đầu','Đính chính']),ke(a),st(['Lượt Nâu',19],['Hạng Nâu',3+a]),
 a?'Thêm phiếu tháng ba của Vàng. Ngày chốt đổi nhưng kỳ quan sát vẫn là tháng ba.':'Nâu đứng sau hai tựa đã có mặt. Phiếu về Vàng chưa được đưa vào tờ này.']);
M(87,2,'sach-moi','Tựa mới đứng ở đâu?','Thay lượt Vàng và kiểm hạng của các tên cũ, nhất là lúc Vàng bằng lượt với một cuốn khác.',({s})=>{
 const j=s.j??42,d=[36,35,19,j],h=d.map(t=>1+d.filter(q=>q>t).length);
 const v=rr([['Tựa',ten,(z,i)=>cols[i]],['Lượt',d,sky],['Hạng',h,(z,i)=>cols[i]]]);
 return [range('j','Lượt Vàng',j,10,45,1),v,st(['Hạng Nâu',h[2]],['Hạng Vàng',h[3]]),
 'Có '+(h[2]-1)+' tên nhiều lượt hơn Nâu.'+(so.slice(0,3).includes(j)?' Tựa có cùng lượt với Vàng nhận cùng hạng.':' Vàng chỉ làm các tên dưới nó lùi hạng.')];
});
M(87,3,'hieu-rong','Nhiều lối tới hạng tư','Thay số sách cũ đứng trước bị rút. Sau đó thay số tên mới đứng trước Nâu.',({s})=>{
 const u=s.u??1,k=s.k??2;
 let v=note('Nâu đứng thứ ba lúc đầu');
 v+=chit(24,49,242,42,'Rút '+u+' tên ở trên',gold)+chit(293,49,242,42,'Thêm '+k+' tên ở trên',sky);
 v+=times(2-u+k,i=>box(33+68*i,119,58,47,i<2-u?mint:sky,4,.4))+
  chit(33+68*(2-u+k),119,58,47,'Nâu',gold);
 v+=small(280,195,'Mỗi ô trước Nâu là một tên có nhiều lượt hơn');
 return [range('u','Cũ bị rút',u,0,2,1)+range('k','Mới vượt',k,0,4,1),svg(213,v,'Còn '+(2-u)+' tên cũ và '+k+' tên mới ở trên.'),
 st(['Số trước Nâu',2-u+k],['Hạng mới',3-u+k]),
 k-u===1?'Đã tăng ròng một. Cả ba cách 0 và 1, 1 và 2, 2 và 3 đều đưa Nâu xuống thứ tư.':'Lấy hai trừ '+u+' rồi cộng '+k+' cho số tên ở trên. Thêm một để có hạng.'];
});
M(87,4,'dia-phuong','Thêm sách nhưng tỷ trọng giảm?','Giữ tổng mới 200, đổi số tựa địa phương. Tìm mức vừa có nhiều tựa hơn vừa chiếm tỷ lệ thấp hơn.',({s})=>{
 const m=s.m??30;
 return [range('m','Địa phương ở kho mới',m,15,55,1),rings([20,100,'Kho đầu'],[m,200,'Kho sau']),st(['Chênh tựa',m-20],['Chênh điểm phần trăm',nf(m/2-20)]),
 m>20&&m<40?'Nhiều tựa hơn nhưng tỷ trọng dưới 20% vì mẫu số tăng gấp đôi.':m===40?'Cả hai cùng 20%, số tựa địa phương ở kho sau gấp đôi.':m<=20?'Kho sau có nhiều nhất 20 tựa địa phương nên tỷ trọng giảm.':'Cả số tựa địa phương lẫn tỷ trọng đều cao hơn kho cũ.'];
});
M(87,5,'san','Ba tựa sách, bao nhiêu cuốn?','Thử thay số cuốn đang sẵn. Mọi cuốn trong bảy cuốn vật lý vẫn thuộc kho.',({a,pick})=>{
 const open=[[2,0,2],[4,0,2],[2,1,2],[0,0,0]][a];
 let v=note('Cuốn đậm đang cho mượn được');
 [4,1,2].forEach((n,i)=>{
  const x=22+179*i;
  v+=times(n,j=>box(x+80-18*n+36*j,58,31,57,cols[i],3,j<open[i]?.72:.12))+tx(x+80,145,['Gốm','Tre','Ngói'][i],ink,16);
 });
 let m=open.reduce((s,t)=>s+t,0),m2=open.filter(Boolean).length;
 return [pick(['Hiện tại','Gốm về đủ','Tre trả lại','Tạm đóng']),svg(163,v,m+' cuốn sẵn thuộc '+m2+' tựa.'),
 st(['Cuốn sẵn',m],['Tựa sẵn',m2],['Cuốn sở hữu',7,sky]),
 ['Ba tựa đều có trong kho. Chỉ hai còn bản sẵn.','Thêm hai cuốn Gốm nhưng số tựa có thể mượn không đổi.','Trả lại cuốn Tre làm cả số tựa sẵn lẫn số cuốn sẵn tăng một.','Sẵn sàng cho mượn bằng không vẫn chưa có nghĩa mất toàn bộ sách.'][a]];
});
M(87,6,'hai-kho','Giữ nguyên 200 tựa ở mỗi bản','Hai bên cùng có 30 tựa địa phương. Thay số tên chung trong từng nhóm để xem hai kho thực sự giống đến đâu.',({s})=>{
 const l=s.l??25,r=s.r??160,c=l+r;
 let v=note('Mỗi thanh là một nhóm ở bản A');
 [[30,l,'Địa phương'],[170,r,'Khác']].forEach(([n,t,label],i)=>{
  let y=51+61*i;
  v+=tx(110,y+22,label,ink,15,'end')+box(124,y,334,33,sub,3,.1)+box(124,y,334*t/n,33,mint,3,.71)+tx(470,y+22,t+'/'+n,ink,15,'start');
 });
 v+=small(280,177,'Phần đậm cũng có ở bản B');
 return [range('l','Chung địa phương',l,0,30,5)+range('r','Chung nhóm khác',r,120,170,10),svg(196,v,c+' tựa chung, '+(200-c)+' tựa chỉ ở A.'),
 st(['Chung',c],['Chỉ một bản',2*(200-c)],['Tựa khi gộp',400-c,sky]),
 c===200?'Tất cả tên đều chung. Thông tin gắn với mỗi tên vẫn cần đối chiếu.':'Mỗi bản có '+(200-c)+' tựa riêng, dù tổng và cơ cấu từng bản vẫn giống nhau.'];
});
M(87,7,'moi-cuon','Tựa được mượn nhiều, hay cuốn được mượn nhiều?','Chọn ba đơn vị trên cùng một bảng. Nhìn Nâu trước khi đọc thay đổi thứ hạng.',({a,pick})=>{
 const n=[3,5,1,6],d=[so,n,so.map((x,i)=>x/n[i])][a];
 return [pick(['Tổng lượt','Cuốn vật lý','Lượt mỗi cuốn']),pan([[[ 'Lượt','Cuốn','Lượt'][a],d,[45,7,22][a],cols,{lab:ten,h:90}]]),
 st(['Cao nhất',a===2?'Nâu':'Vàng'],['Nâu',d[2]]),
 ['Nâu chỉ có 19 lượt, thấp nhất trong bốn tựa.','Nâu chỉ có một cuốn vật lý.','Nâu có 19 lượt mỗi cuốn, cao hơn 12 của Lam và bảy của hai tựa khác.'][a]];
});
M(87,8,'khong-thay','Nâu không xuất hiện nghĩa là gì?','Đổi lời cam kết của người in. Giả sử Nâu có tên trong kho nhưng chưa thấy dòng Nâu trên tờ gửi.',({pick,a})=>{
 const h=['Chỉ nhận hai dòng bất kỳ','Đúng hai dòng nhiều lượt nhất','Đủ mọi tựa từ 36 lượt'][a];
 let v=note(h)+chit(28,53,239,43,'Vàng · 42 lượt',gold)+chit(292,53,239,43,'Lam · 36 lượt',sky)+
   chit(105,119,350,45,['Chưa biết lượt Nâu','Nâu có thể còn đúng 36','Nâu nhiều nhất 35'][a],mint);
 return [pick(['Bất kỳ','Đúng hai đầu','In đủ từ 36']),svg(187,v,h+'. Chưa thấy Nâu.'),
 st(['Cận trên của Nâu',['Chưa biết',36,35][a]],['Chắc bằng 0','Không']),
 ['Hai dòng tùy ý chưa giới hạn được số lượt của Nâu.','Bằng 36 vẫn có thể bị lược do chỉ in hai dòng.','Cam kết có đủ các cuốn từ 36 đã loại luôn khả năng bằng 36.'][a]];
});
M(87,9,'kiem','Hai sai lệch bù nhau','Thay số lượt chênh của Lam và Ngọc theo hai hướng ngược nhau. Tên nào đổi vị trí?',({s})=>{
 const d=s.d??2;
 const v=rr([['Tên',ten,ink],['Chính',so,sky],['Bản sao',[36-d,35+d,19,42],mint],['Độ lệch',[d,d,0,0],gold]]);
 return [range('d','Lượt chuyển từ Lam sang Ngọc',d,0,6,1),v,st(['Tổng bản sao',132],['Tổng độ lệch',2*d]),
 d?'Lam thấp hơn Ngọc trong bản sao. Mỗi bên lệch '+d+' nên độ lớn cộng lại bằng '+(2*d)+'.':'Tổng và từng dòng đều khớp. Lúc đầu Lam hơn Ngọc một lượt.'];
});
M(87,10,'ty-trong','Giữ 19 lượt, thay mẫu số','Thêm một tựa Vàng với số lượt tùy chọn. Đọc hai vòng theo cùng tháng ba.',({s})=>{
 const n=s.n??42;
 return [range('n','Lượt ở tựa thêm',n,0,60,2),rings([19,90,'Trước khi thêm'],[19,90+n,'Sau khi thêm']),
 st(['Tỷ trọng mới',pct(19/(90+n))],['Hạng Nâu',3+ +(n>19)]),
 n===0?'Thêm tựa có số không giữ nguyên tỷ trọng, nhưng tổng số tựa đã tăng.':n<19?'Tỷ trọng giảm dù hạng không đổi. Cả hai bản vẫn là của tháng ba.':'Tỷ trọng giảm và hạng lùi, dù cả hai cùng ghi 19 lượt của Nâu.'];
});

})();

;(()=>{
const n=88,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function pho(a,b=0){
 const town=['An','Bình','Chi'],u=b===1?2:0,active=i=>a===0||u===i;
 return svg(187,box(12,32,175,125,gold,8,.1)+path('M16 36 L100 82 L183 36',gold,1.7)+dot(100,81,7,gold)+label(100,116,'12 phố Hoa',ink,20)+small(100,140,a===1?town[u]:a===2?'In '+town[u]:'Còn thiếu gì?',gold)+times(3,i=>{
 const y=34+i*59,z=active(i)?[mint,sky,gold][i]:sub;
 return hot(path('M187 94 C260 94 257 '+y+' 341 '+y,z,active(i)?2.6:1.2,'none',active(i)?'':'4 6'),'net')+dot(340,y,4,z)+box(350,y-23,195,46,z,5,active(i)?.11:.035)+path('M362 '+y+'l12 -12 12 12v12h-24z',z,1.6)+tx(401,y+5,'12 · '+town[i],z,17,'start',650)+(i===u?label(520,y+5,'◎',z,15):'')
 }),a===1?'Còn tên thị trấn '+town[u]:a===2?'Phiếu in một tên, còn ba thị trấn trong sổ':'Ba thị trấn cùng có 12 phố Hoa')
}
covers[n]=()=>pho(0);
m(1,'sau-manh','Sáu mươi chữ trên một bàn','Chia lại cùng số chữ. Số mảnh có cho biết tên phố được giữ không?',({a,pick})=>{
 let k=[10,20,30][a],count=60/k
 return [pick(['6 mẩu','3 mẩu','2 mẩu']),svg(184,note('Mỗi vạch là một chữ')+times(count,i=>{
   let x=22+(i%(a===0?3:1))*(a===0?173:0),y=43+(a===0?Math.floor(i/3):i)*([64,43,60][a]),w=a===0?164:516;
   return box(x,y,w,36,tone[i%3],4,.13)+hot(times(k,j=>box(x+7+(w-14)*j/k,y+9,(w-14)/k*.68,18,tone[i%3],1,.9)))
 }),count+' mẩu, mỗi mẩu '+k+' chữ'),st(['Chữ mỗi mẩu',k],['Tất cả',60]),'Tổng không đổi. Chỉ từ độ dài, chưa biết chữ nào được giữ.']
})
m(2,'pho-hoa','Ba nơi cùng địa chỉ','Thử mở mẩu giấy che tên thị trấn. Khi nào ba nơi còn một?',({a,b,pick,other})=>[pick(['Mất tên','Đọc được tên','Chỉ in một tên'])+other(['Xét An','Xét Chi']),pho(a,b),st(['Tên trên phiếu',a?'1':'Chưa có'],['Có thể theo chữ gốc',a===1?1:3]),['Số nhà và tên phố chưa đủ.','Trong sổ này chỉ một nơi còn hợp tất cả chữ.','Quy ước chỉ in một dòng chưa bổ sung được chữ trên giấy gốc.'][a]])
m(3,'lua-chon','Giữ một dòng trên phiếu','Xem lại bản đầy đủ và thay thứ tự tên. Điều gì vẫn đứng yên?',({a,b,pick,other})=>{
 let t=b?['Chi','Bình','An']:['An','Bình','Chi'],list=a===2?[t[0]]:t;
 return [pick(['Bản kê','In tên đầu','Sổ chỉ một tên'])+other(['An trước','Chi trước']),join(list,a?[t[0]]:list,a?[[0,0]]:list.map((v,i)=>[i,i]),'Sổ gốc','Tờ in'),st(['Có trong sổ',list.length],['Dòng in',a?1:3]),a===1?'Tên in đổi dù danh sách ba nơi vẫn vậy. Lật lại sổ để phân biệt với một tên duy nhất.':a?'Ở sổ này chỉ có một dòng ngay từ đầu.':'Đếm theo từng cột. Đảo thứ tự không thêm địa chỉ.']
})
m(4,'cho-xet','Bốn ô trống, mấy lý do?','Một người nữa đã được kiểm. Số dòng không có tên có giữ nguyên không?',({a,pick})=>{
 let j=[6,6,7][a],v=arr(10,i=>i<6?'Có':i<8?'Nhiều':i===8?['?','Chưa','Có'][a]:'Chưa')
 return [pick(['Ban đầu','Đã xem, chưa thấy','Tìm thấy']),svg(177,note('Dấu ? là phiếu chưa kiểm')+times(10,i=>{let x=18+106*(i%5),y=46+60*Math.floor(i/5);return rect(x,y,99,(i+1)+' · '+v[i],v[i]==='Có'?mint:v[i]==='?'?sky:gold,45)}),'Mười phiếu. '+v.join(', ')),st(['Chưa có tên',10-j],['Đã xem',a?10:9],['Chưa tìm thấy',a===1?2:1]),a===1?'Bốn ô vẫn trống. Lý do của một ô đã thay đổi.':'Ô 9 giúp tách chưa xem khỏi đã xem và chưa tìm thấy.']
})
m(5,'qua-pho','Hai đoạn cùng chạm một căn nhà','Quan sát hàng trên và thử đẩy hàng dưới đi một ô.',({s})=>{
 let k=s.v??2,share=Math.max(0,2-Math.abs(k-1)),nm=Array.from('ABCDEFG')
 return [range('v','Độ dời từ vạch 0',k,0,5),svg(218,pad(43,mint,nm.map((z,j)=>[z,j===1||j===2?mint:sub]),'Vùng một · B và C')+pad(146,gold,nm.map((z,j)=>[z,j===k||j===k+1?gold:sub]),'Vùng hai · '+nm[k]+' và '+nm[k+1]),'Có '+share+' căn chung'),st(['Căn chung',share],['Trùng cả vùng',share===2?'Có':'Không']),['Hai vùng rời nhau.','Có một phần chung. Hai vùng vẫn có biên khác nhau.','Cả hai ô cùng trùng, điều kiện mạnh hơn có phần giao.'][share]]
})
m(6,'ten-nha','Cùng phố, có đến đúng nhà?','Nối mỗi tên với người nhận thực tế, rồi đếm số mũi tên còn ngang.',({a,pick})=>{
 let v=['Mai','Dung','Lộc'],p=[[0,1,2],[1,0,2],[2,0,1]][a],q=p.filter((j,i)=>j===i).length
 return [pick(['Đúng thứ tự','Tráo hai','Lệch vòng']),join(v,v,p.map((j,i)=>[i,j,i===j?mint:red]),'Dự định','Đã nhận'),st(['Đúng phố','3/3'],['Đúng người',q+'/3']),q===3?'Đúng cả hai cấp.':'Không thư nào rời phố. Các đường chéo cho biết những người bị giao nhầm.','Chỉ có thể chấm khi đã biết danh sách người cần nhận.']
})
m(7,'goi','Giữ chín tuyến đúng, đổi tải tuyến còn lại','Dời thanh dưới. Tỷ lệ theo gói thay đổi từ đâu?',({s})=>{
 let k=s.g??2,t=18+k
 return [range('g','Gói trên tuyến lạc',k,1,18),lop([['Đúng phố',[18,k],[mint,sub]],['Đúng nhà',[16,2,k],[gold,sky,sub]]],36,'Có 16 đúng nhà, 2 đúng phố nhưng sai nhà, '+k+' lạc tuyến'),st(['Đúng tuyến','9/10'],['Đúng nhà','16/'+t],['Trên mọi gói',so(16,t,1),gold]),'Phần bên phải cả hai hàng là '+k+' gói lạc. Số gói đưa đúng nhà vẫn 16.',k===2?'Mỗi tuyến có đúng hai gói nên tỷ lệ đúng tuyến cũng là tỷ lệ gói tới đúng phố.':'Tuyến cuối có số gói khác. Dùng 18/'+t+' để biểu diễn phần tới đúng phố.']
})
m(8,'ten-loi','Hai bản cùng đúng tám thư','Đổi hai lá thư bị sai của Y. Có mấy lá thư cả hai cùng không nhận ra?',({a,pick})=>{
 let x=[8,9],y=[[8,9],[7,8],[6,7]][a],p=(m,i)=>[m,arr(10,j=>i.includes(j)?'×':'✓'),v=>v==='×'?red:mint]
 return [pick(['Cùng sai','Chung một','Sai rời']),rr([['Thư',seq(10),sub],p('X',x),p('Y',y)]),st(['Cùng đúng',8-a],['Cùng sai',2-a],['Có bên đúng',8+a,sky]),'Nhìn từng cột thay vì hai tổng. Cùng tám dấu đúng mỗi hàng, nhưng số thư còn cần trợ giúp là '+(2-a)+'.']
})
m(9,'hai-so','Chọn tiêu chí trước khi so sổ','Giữ nguyên mười thư. Khi nào hai sổ đổi thứ tự?',({a,pick})=>{
 let i=[10,6,6][a],j=[8,7,7][a],k=a===2?8:10
 return [pick(['Đúng phố','Đúng nhà','Nhà trong phố đúng']),rings([i,10,'Lam'],[j,k,'Nâu']),st(['Lam',so(i,10,1)],['Nâu',so(j,k,1)]),['Sổ lam có đủ mười lần tới đúng phố.','Nếu chấm đúng nhà trong cả đợt thì sổ nâu hơn một lần.','Giữ các lần đúng phố của mỗi sổ. Riêng mẫu của Nâu giảm từ mười xuống tám.'][a]]
})

})();

;(()=>{
const n=89,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
const nhan=['1.2-g','1.2-v','1.20-v'];
function bia(a){
 let cols=[gold,mint,sky];
 return svg(174,times(3,i=>{
   let x=22+i*178,c=cols[i]
   return box(x+2,22,148,135,sub,8,.12)+box(x,14,148,137,c,8,.1)+box(x+2,15,9,135,c,3,.9)+tx(x+80,51,'Sổ tháng Ba',ink,16,'middle',640)+L(x+24,66,x+134,66,c,1)+hot(label(x+80,98,a===0?'?':a===1?nhan[i]:['Ghế','Vé','Vé'][i],c,20))+small(x+80,132,['I','II','III'][i])
 }),'Ba bản cùng tên, '+['chưa rõ phiên bản','ba số hiệu khác nhau','hai đơn vị đếm'][a])
}
covers[n]=()=>bia(1)
m(1,'bia','Gáy khác màu, tựa giống nhau','Mở lần lượt nhãn và đại lượng đếm. Dấu nào đủ để tách đúng cả ba?',({a,pick})=>[pick(['Tên chung','Mở số hiệu','Mở đại lượng']),bia(a),st(['Số tựa',1],['Nhóm đọc được',[1,3,2][a]]),['Mới tìm được một họ tài liệu.','Ba số hiệu đầy đủ giúp phân biệt từng cuốn.','Hai bản vé vẫn khác phiên bản. Cùng đơn vị chưa đủ nhận đúng ấn bản.'][a]])
m(2,'thoi','Tấm biển “mới nhất”','Mở sổ ở mỗi thời điểm. Khi nào dòng giới thiệu hết đủ để dùng cho hôm nay?',({a,pick})=>{
 let now=[1,2,3][a]
 return [pick(['Tháng 1','Tháng 2','Tháng 3']),svg(157,note('Giả sử chỉ có hai bản được phát hành')+L(58,83,508,83,sub,1.6)+times(3,i=>{
 let x=74+206*i,c=a===i?gold:i<now?mint:sub
 return dot(x,83,7,c)+small(x,64,'Tháng '+(i+1),c)+label(x,119,['Bìa cam','Giữ nguyên','Gáy xanh'][i],c)
 })+hot(dot(74+206*a,83,13,gold)+dot(74+206*a,83,10,deep)+dot(74+206*a,83,5,gold)),'Tháng '+now+' · mới nhất là '+(a===2?'gáy xanh':'bìa cam')),st(['Tháng đang xét',now],['Bản gần nhất',a===2?'Gáy xanh':'Bìa cam']),'Lời đề tựa của bản cam vẫn nói về tháng đầu. Thời điểm đọc mới là điều thay đổi.']
})
m(3,'trang','Số giống, nghĩa đổi','Đối chiếu theo số trang hoặc theo từ. Có cặp nào trùng ở cả hai không?',({a,pick})=>[pick(['Theo trang 12','Theo từ “cây”','Theo từ “cát”']),join(['11 · cát','12 · cây','13 · cỏ'],['12 · cát','13 · cây','14 · cỏ'],[[[1,0],[1,1],[0,0]][a]],'Cam','Xanh'),st(['Số trang',a?'Khác':'Cùng 12'],['Từ mở',a?'Trùng':'Khác']),'Bản xanh thêm một trang. Mốc tra thay đổi ngay cả khi từ được dẫn vẫn vậy.'])
m(4,'tap','Số tập tăng, mấy nguồn mới?','Tách một cuốn tra cứu thành nhiều tập. Đếm trực tiếp từng vật và tìm vật gốc.',({s})=>{
 const k=s.k??2
 return [range('k','Tập chỉ mục của mỗi bản',k,1,7),svg(224,note('Hai ấn bản · phần tra đi kèm')+times(2,i=>{let c=i?mint:gold,y=57+i*83;return the(18,y-15,i?'Xanh':'Cam',c)+times(k,j=>{let x=170+52*j;return box(x,y,45,58,c,5,.14)+L(x+5,y+3,x+5,y+55,c,2)+label(x+25,y+35,j+1,c)})}),'Hai ấn bản, '+(2*k)+' tập tra'),st(['Vật trên bàn',2*k+2],['Bản văn',2]),'Ở hình này chỉ đếm hai bản và tập tra của chúng. Mỗi bản tăng một tập thì tổng tăng hai, vẫn hai bản.']
})
m(5,'rut','Thử lược bớt số hiệu','Đến bước nào một nhãn không còn chỉ về đúng một cuốn?',({a,pick})=>{
 let v=[['2.1-a','2.1-b','2.10-a'],['2.1','2.10'],['2,1']][a]
 return [pick(['Ghi đủ','Bỏ hậu tố','Đọc như số']),join(['2.1-a','2.1-b','2.10-a'],v,arr(3,j=>[j,a===0?j:a===1?+(j===2):0]),'Lúc nhận','Lúc ghi lại'),st(['Dòng gốc',3],['Tên còn lại',v.length]),a?'Những đường gặp nhau ở bên phải đánh dấu thông tin bị mất.':'Ba nhãn còn nguyên. Có thể nối ngược mỗi dòng với một dòng.']
})
m(6,'dich-vu','Một cái tên, ba lớp thông tin','Lời ghi nào là một số đo có ngữ cảnh?',({a,pick})=>[pick(['Biển','Lịch','Sổ cửa']),stage(['Phòng đêm','Thứ Tư','Lượt vào'],a,['Có dịch vụ',a?'Tới 22 giờ':'?',a===2?'18 lượt':'?']),st(['Chứng cứ',['Có phòng','Giờ dự kiến','18 lượt'][a]],['Biết số người','Chưa']),'Lượt qua cửa được đếm mới ở sổ cuối. Một người quay lại có thể tạo thêm một lượt.'])
m(7,'duong-cheo','Hai đường đi, một độ tăng','Bắt đầu ở 80, kết thúc tại 100. Đi ngang trước hay đi xuống trước?',({a,s,pick})=>{
 let x=s.x??82,k=a?x:95,c=a?sky:gold
 return [pick(['Ngang trước','Xuống trước'])+range('x','Giá trị A kỳ sau',x,76,102),svg(213,small(176,21,'A')+small(430,21,'B')+small(74,71,'Trước')+small(74,178,'Sau')+
 hot(edge([176,66],a?[176,172]:[430,66],c,2,48)+edge(a?[176,172]:[430,66],[430,172],mint,2,48),'net')+
 th('80',130,46,92,c)+th('95',384,46,92,a?sub:c)+th(x,130,152,92,a?c:sub)+th(100,384,152,92,mint)+label(303,122,sign(k-80)+' rồi '+sign(100-k),ink),'Đường từ 80 qua '+k+' tới 100'),st(['Khác kỳ',a?sign(x-80):'+5'],['Khác quy ước',a?sign(100-x):'+15'],['Tổng','+20',ink]),'Quy ước làm hai kỳ lệch '+nf(Math.abs(15-(100-x)))+' đơn vị về mức thay đổi. Cùng tổng chưa cho cùng ý nghĩa từng bước.','Đi ngang so A và B trong một kỳ. Đi xuống giữ cách ghi, thay kỳ.']
})
m(8,'trao','Để hai số đổi chỗ','Có thể phát hiện lời kể sai chỉ bằng tổng?',({a,pick})=>[pick(['Theo ghi chú gốc','Tráo trong lời kể']),svg(175,note('Đối trực tiếp nơi đã đọc')+the(66,52,'Cuốn trên giá',gold,'80')+the(365,52,'Ảnh gửi',mint,'100')+label(280,78,a?'100 · 80':'80 · 100',a?red:mint,17)+small(280,105,'Lời kể'),'Kiểm cuốn trên giá 80 và ảnh 100. Lời kể '+(a?'đã tráo':'đúng')) ,st(['Tổng',180],['Gán đúng vật',a?'0/2':'2/2']),a?'Có đủ hai số, nhưng không còn cặp nào đúng vật.':'Hai số còn gắn với đúng nguồn. Mốc thời gian vẫn chưa xác định.'])

})();

;(()=>{
const n=90,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function photos(a){
 const names=['A','B','C','D','E','F',a?'Lan':'G','Lan','Lan'];
 return svg(173,note('Chân dung và hai ảnh biểu diễn')+times(9,i=>{
   let x=10+i*60,y=55,c=names[i]==='Lan'?gold:mint;
   return box(x,y,55,82,c,4,.12)+dot(x+27,y+20,10,c)+path('M'+(x+10)+' '+(y+48)+'q17 -28 34 0',c,2.3,c)+label(x+27,y+71,names[i],c,15)
 })+L(427,42,427,144,sub,1.7,'3 5')+L(13,151,416,151,mint,2)+L(438,151,543,151,gold,2),'Có chín ảnh của '+(a?7:8)+' người, Lan có '+(a?3:2)+' ảnh.')
}
covers[n]=()=>photos(0);
m(1,'chin-anh','Đổi đúng một ảnh chân dung','Đếm ảnh, rồi dùng tên để đếm người. Vì sao hai số đổi khác nhau?',({a,pick})=>[pick(['Chân dung G','Chân dung Lan']),photos(a),st(['Tấm ảnh',9],['Người gửi',8-a],['Ảnh Lan',2+a,gold]),'Bên phải vạch đứt là hai ảnh biểu diễn của Lan. Khi đem thêm chân dung Lan vào thay G, tường mất một tên.'])
m(2,'ke','Đếm theo dòng hay người?','Giữ phần chân dung và thử xếp thêm ảnh biểu diễn.',({s})=>{
 const k=s.k??2,ls=['An','Bảo','Chi',...Array(k).fill('Chi')];
 return [range('k','Ảnh thêm của Chi',k,0,3),join(ls.map((v,j)=>'Ảnh '+(j+1)),['An','Bảo','Chi'],arr(ls.length,i=>[i,Math.min(2,i)]),'Phiếu','Người gửi'),st(['Phiếu',ls.length],['Người',3]),k?'Các đường mới cùng về Chi. Đếm đầu bên nào tùy câu hỏi.':'Lúc này mỗi người chỉ có một ảnh.']
})
m(3,'tong','10.351 dòng được kể lại thế nào?','Nhìn ngang để hiểu hai cột rồi nhìn dọc để kiểm tổng.',({a,pick})=>[pick(['Hàng tổng','Tách theo loại','Riêng phần thêm']),ban(['Nhóm','Cột đầu','Cột sau'],[['Toàn bộ','10.351','0'],['Chính','10.000','0'],['Thứ cấp','0','0'],['Bổ sung','351','0']],a===0?[[1,-1]]:a===1?[[2,1],[3,1],[4,1]]:[[4,1]],0,[200,168,168]),st(['Phần chính','10.000'],['Ngoài chính',351]),['Cột sau có 0 dòng trong bảng này.','Kiểm theo chiều dọc, 10.000 + 0 + 351.','Số 351 không cho biết có bao nhiêu đối tượng riêng biệt mang những dòng thêm ấy.'][a]],raw(90,756))
m(4,'thay-mau','Giữ đúng cả tử lẫn mẫu','Dịch điểm nhìn sang hàng chính. Con số nào phải đi theo?',({a,pick})=>{
 const t=[7571,7220,7571][a],d=a?10000:10351
 return [pick(['Mọi dòng','Dòng chính','Ghép nhầm']),ban(['Nhóm','Báo vị trí','Tổng'],[['Mọi dòng','7.571','10.351'],['Chính','7.220','10.000']],[[a===1?2:1,1],[a?2:1,2]],0,[178,180,178]),st(['Phép chia',nf(t)+' / '+nf(d)],[a===2?'Sai phạm vi':'Kết quả',so(t,d),a===2?red:mint]),a===2?'Hai ô lệch hàng. 75,71% không trả lời câu nào trong hai câu đã đặt.':'Cả hai ô cùng hàng. Chữ chỉ phạm vi đi với cả tử số lẫn mẫu số.']
},raw(90,756))
m(5,'phan-bu','Cùng số còn lại, khác tỷ lệ','Thử thêm một phần số dòng được báo. Những dòng còn lại có tăng không?',({s})=>{
 let k=s.k??351,d=10000+k
 return [range('k','Số dòng thêm giả định',k,0,351,13),lop([['Phần chính',[7220,2780],[mint,sub]],['Sau khi thêm',[7220,k,2780],[mint,gold,sub]]],10351),st(['Còn lại',nf(2780)],['Báo vị trí',so(7220+k,d)],['Tăng',nf(100*((7220+k)/d-.722),3)+' đpt',gold]),'Mảng xám giữ 2.780 dòng. Mọi dòng mới đều có vị trí trong giả định này. 351 là mốc gặp trên trang sách.','Độ tăng dùng điểm phần trăm, tính từ hai tỷ lệ chưa làm tròn.']
},raw(90,756))
m(6,'lop','Không đi học hay chưa có lớp?','Giữ số có mặt bằng 0. Chỉ thay số đăng ký.',({s})=>{
 const k=s.k??0
 return [range('k','Đã đăng ký',k,0,10),svg(149,note(k?'Lớp có danh sách':'Chưa có ai đăng ký')+times(10,i=>box(18+53*i,57,45,43,k>i?gold:sub,7,k>i?.2:.04)+label(40+53*i,84,k>i?'V':'·',k>i?gold:sub))+small(280,129,'V biểu thị người đã đăng ký nhưng vắng'),k+' đăng ký, 0 đến'),st(['Số đến',0],['Tỷ lệ',so(0,k,0)]),k?'Mẫu số dương. Tỷ lệ đi học bằng 0%.':'Không có mẫu số dương để tính một tỷ lệ. Ghi N/A ở đây.']
})
m(7,'hai-mat','Hai cột, bốn bưu thiếp','Giữ hai dấu mỗi hàng. Thử đổi riêng nơi có dấu phía sau.',({a,pick})=>{
 const back=[[1,2],[0,1],[2,3]][a],vals=t=>arr(4,i=>t.includes(i)?'✓':'–'),cc=v=>v==='✓'?mint:sub,n=back.filter(x=>x<2).length;
 return [pick(['B và C','A và B','C và D']),rr([['Thiếp',Array.from('ABCD'),gold],['Trước',vals([0,1]),cc],['Sau',vals(back),cc]]),st(['Mặt đạt',4],['Đủ đôi',n]),'Đếm cột có cả hai dấu. Cộng hai tổng hàng sẽ bỏ qua vị trí chúng rơi vào.']
})
m(8,'hai-mau','Sáu cốc, hai màu','Giữ bốn đỏ và năm xanh. Bạn còn xếp được ít hơn ba cốc đủ cả hai không?',({a,pick})=>{
 const v=a?[0,1,2,3,4]:[0,2,3,4,5]
 return [pick(['Dàn rộng','Chồng nhiều']),svg(158,note('Có '+(3+a)+' cốc đủ hai màu')+times(6,i=>{
   let x=24+87*i;
   return path('M'+x+' 53l7 62h49l7 -62',sub,2)+label(x+32,143,'ABCDEF'[i],ink)+(i<4?dot(x+21,93,9,red):'')+(v.includes(i)?box(x+33,67,16,16,mint,1):'')
 }),'Bốn chấm tròn và năm hình vuông, '+(3+a)+' cốc có cả hai'),st(['Cốc có màu',6-a],['Có hai màu',3+a]),'Chấm tròn đỏ và ô vuông xanh là hai loại. Chỉ có hai chỗ ngoài nhóm đỏ nên ít nhất ba ô xanh bắt buộc ở cùng cốc với đỏ.']
})
m(9,'ban-tin','Cùng buổi, đổi quy ước','Che dòng chú thích. Có còn biết 70% đang nói về ai?',({a,b,pick,other})=>{
 let t=a?7:9,d=a?10:12
 return [pick(['Mẫu đầu','Mẫu hai'])+other(['Có chú thích','Mất chú thích']),svg(167,note('Bản tin triển lãm')+label(280,88,so(t,d,0),gold,42)+label(280,132,b?'?':a?'7 trong 10 chân dung':'9 trong 12 ảnh',b?sub:mint),so(t,d,0)+(b?' mất chú thích':a?' chân dung':' mọi ảnh')),st(['Có thể đọc',so(t,d,0)],['Nhóm gốc',b?'Chưa rõ':d]),b?'Một số phần trăm có thể thuộc nhiều sổ. Không tự điền nhóm gốc.':'Tỷ lệ có nghĩa khi biết ảnh nào được đưa vào phép tính.']
})
m(10,'loi','Dòng chữ có thể viết lại','Đọc một tỷ lệ. Mở thêm điều kiện nào để biết chính xác đơn vị?',({a,pick})=>[pick(['Một số','Thêm mẫu số','Thêm tên hàng']),stage(['Đã báo','Tập gốc','Đơn vị'],a,['7.220',a?'10.000':'?',a===2?'Dòng chính':'?']),st(['Có mẫu số',a?'Có':'Chưa'],['Đủ ngữ cảnh',a===2?'Có':'Chưa']),['Chỉ biết số đếm.','Phép chia cho 72,20% nhưng chưa có tên nhóm.','Trong các dòng chính, 72,20% được báo vị trí. Độ đúng cần căn cứ riêng.'][a]],raw(90,756))

})();

;(()=>{
const n=91,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function clock(t,a){
 return dot(88,85,66,sub)+dot(88,85,64,deep)+times(12,i=>{let x=Math.sin(i*Math.PI/6),y=-Math.cos(i*Math.PI/6);return L(88+x*53,85+y*53,88+x*59,85+y*59,sub,1.7)})+
   hot(L(88,85,88+Math.sin(Math.PI*t/30)*47,85-Math.cos(Math.PI*t/30)*47,gold,3),'net')+L(88,85,61,77,mint,4)+dot(88,85,5,ink)+
   times(3,i=>th(['1980 · Bản vẽ','1983 · Vật mẫu chạy','1986 · Có lô hàng'][i],193,13+i*52,342,i===a?gold:sub))
}
const wall=a=>svg(174,clock([6,23,45][a],a),'Dòng đang đọc là '+[1980,1983,1986][a])
covers[n]=()=>wall(1)
m(1,'nam','Một chữ đầu tiên, ba năm','Thử đổi sự kiện trên tấm biển. Năm nào cần giữ?',({a,pick})=>[pick(['Vẽ','Trình diễn','Bán lô']),wall(a),st(['Tư liệu',['Giấy vẽ','Sổ diễn','Phiếu bán'][a]],['Năm',1980+3*a]),'Từng năm gắn với một hành động cụ thể. Hình đồng hồ gợi chủ đề, ngày lấy ở ba dòng bên phải.'])
m(2,'tu','Ở trong tủ hay cả thành phố?','Thêm dấu vết 1981 và đổi phạm vi muốn hỏi.',({a,b,pick,other})=>[pick(['Chưa có','Thêm bản vẽ','Thêm sổ diễn'])+other(['Gian Bình Minh','Cả thành phố']),grid(['Nơi','Năm','Vật đã chạy?'],[['Gian chính','1983','Có'],['Kho khác',a?'1981':'?',a===2?'Có':a?'Chưa rõ':'?']],[[1,-1],...(b&&a===2?[[2,-1]]:[])]),st(['Sớm nhất đã thấy',b&&a===2?'1981':'1983'],['Phạm vi',b?'Thành phố':'Một gian']),b&&a===2?'Phiếu năm 1981 thuộc phạm vi đang xét và ghi đúng sự kiện.':'Đừng đổi năm chỉ vì vừa thấy một năm sớm hơn. Xét cả loại giấy tờ lẫn phạm vi.'])
m(3,'the','Tên tắt đến từ đâu?','Giữ nguyên hai chữ Bình Minh. Chuyển chúng qua ranh giới trích dẫn.',({a,pick})=>[pick(['Trong sách','Lời xưởng cũ','Ảnh rời']),svg(134,note('Quy ước của tác giả là kiểu 2')+th('Bình Minh',24,66,168,gold)+hot(edge([194,85],[350,85],a?sub:mint,2,8),'net')+th(a?'Kiểu ?':'Kiểu 2',356,66,180,a?sub:mint)+small(273,66,['Tác giả','Xưởng','Ảnh rời'][a]),['Trong quy ước, kiểu thứ hai','Chưa rõ cách gọi của xưởng','Chưa rõ tên trên ảnh'][a]),st(['Tên trên thẻ','Bình Minh'],['Kiểu',a?'Để ngỏ':'2']),a?'Quy ước không tự lan sang người khác. Cần lời dẫn cho riêng nguồn này.':'Đang ở trong phạm vi đã giải thích tên tắt.'])
m(4,'cho','Cùng mười thẻ, hai lịch trả','Đặt vạch quan sát trước phút 60 rồi kéo đến cuối giờ.',({s})=>{
 let v=s.v??30,ds=seq(10).map(i=>6*i),z=ds.filter(k=>k<=v),y=v===60?Array(10).fill(60):[]
 return [range('v','Phút đã trôi',v,0,60,3,' phút'),truc([['Vàng',z],['Nâu',y,mint]],60,'Thời điểm khách nhận thẻ · phút'),st(['Vàng đã trả',z.length],['Nâu đã trả',y.length]),v===60?'Hai quầy đủ mười thẻ. Vàng chờ trung bình 33 phút, Nâu đủ 60 phút mỗi người.':'Chưa thấy Nâu trả thẻ, chưa thể suy ra nhân viên phía sau đã làm gì.','Quầy Vàng phát mỗi sáu phút. Quầy Nâu trả cả mười cùng lúc ở cuối giờ. Các chấm cùng mốc được xếp chồng.']
})
m(5,'ca','Mỗi ca một trọng lượng','Giữ tốc độ 24 và 12 thẻ mỗi giờ. Khi nào trung bình đều đúng?',({s})=>{
 let k=s.c??30,r=120-k,ds=[.4*k,.2*r],speed=sum(ds)/2
 return [range('c','Phút của ca đầu',k,15,105,5),lop([['Thời gian',[k,r],tone,'120 phút'] ],120,'Ca đầu '+k+', ca sau '+r+' phút'),st(['Thẻ hai ca',ds[0]+' + '+ds[1]],['Mỗi giờ',nf(speed)],['Trung bình đều',18,sky]),speed===18?'Mỗi ca một giờ. Cân đều đúng với thời gian.':'Ca đầu có tốc độ cao hơn, chiếm '+so(k,120,1)+' thời gian. Lấy tổng thẻ chia hai giờ.']
})
m(6,'dat','Một thẻ có tên đúng mới qua ngay','Mỗi quầy làm một giờ. Giữ mười thẻ của Vàng rồi đổi số sai.',({s})=>{
 let k=s.k??3
 return [range('k','Thẻ Vàng sai tên',k,0,10),lop([['Vàng',[10-k,k],[gold,red]],['Nâu',[9],[mint]]],10),st(['Vàng đúng',10-k],['Nâu đúng',9]),'Đỏ là thẻ lỗi. '+(k===1?'Bằng nhau về số thẻ dùng được.':k?'Nâu ít thẻ in hơn nhưng nhiều thẻ đúng hơn.':'Vàng đồng thời có nhiều thẻ đúng hơn.')]
})
m(7,'chi-muc','Hai mục tra có phải hai chứng cứ?','Chuyển từ câu hỏi về năm sang câu hỏi về lần gọi. Dây nào còn có nghĩa?',({a,pick})=>[pick(['Năm chạy','Lần liên lạc']),join(['Tra năm','Tra chủ cũ'],['Sổ P','Ghi chú mới'],a?[[1,1]]:[[0,0],[1,0]],'Tập tra','Văn bản'),st(['Điểm về',1],['Gốc',a?'Ghi chú':'Sổ P']),a?'Chi tiết liên lạc là một ghi nhận thêm ở tập thứ hai.':'Hai mục đều về một lần ghi năm ở sổ P.'])
m(8,'chon-bien','Cho tấm biển một căn cứ','Chọn phát biểu. Trong tủ có bằng chứng phù hợp chưa?',({a,pick})=>[pick(['Có bản vẽ','Có mẫu chạy','Nhanh gấp đôi']),grid(['Câu cần kiểm','Căn cứ'],[['Đã vẽ','Giấy 1980'],['Đã chạy','Sổ 1983'],['Nhanh gấp đôi','Chưa có bảng đo']],[[a+1,-1]],[a===2?red:mint]),st(['Chỗ cần tìm',['Bản vẽ','Sổ diễn','Số đo'][a]],['Đủ để dẫn',a===2?'Chưa':'Có']),a===2?'Cần hai số đo cùng thước. Số 2 trong tên chưa phải tỷ số tốc độ.':'Ghi ngày cạnh vật có lời xác nhận.'])

})();

;(()=>{
const n=92,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
covers[n]=()=>hon(7,[2,1,2,0,1,1,2],'Vé đôi · đếm vé hay đếm chỗ?')
m(1,'nhan','Hai chữ S có cùng nghĩa?','Chọn một thời điểm rồi đọc lại thẻ.',({a,pick})=>[pick(['Buổi sáng','Buổi chiều','Cuối ngày']),join(['S','B'],['Đỏ · tháng Ba','Xanh · tháng Tư'],[[a===2?1:0,a?1:0]],'Thẻ','Sổ được gọi'),st(['Chữ',a===2?'B':'S'],['Tháng',a?'Tư':'Ba']),'Tên có thể đổi mà sổ không đổi. Giữ giờ bên cạnh chữ khi đọc lại.'])
m(2,'ba-ve','Ba vé, mấy người?','Hai vé đã đủ. Thay số người ngồi ghế của vé thứ hai.',({a,pick})=>{
 let v=[1,2,0][a]
 return [pick(['Một người','Đủ hai','Còn trống']),hon(3,[2,v,2],'Mỗi khung một vé · mỗi dấu ✓ một người'),st(['Đã dùng',2+ +(v>0)+' vé'],['Đủ đôi',2+ +(v===2)+' vé'],['Sử dụng ghế',so(4+v,6,1),sky]),'Vé đôi có thể góp một hoặc hai người dù vẫn chỉ tính một vé đã dùng.']
})
m(3,'cap','Nhìn tầng đầu từ trên xuống','Tìm cùng một nhóm khi đọc hàng tổng rồi tới các nhánh.',({a,pick})=>[pick(['Nhóm đầu','Không lần nào','Một lần','Trên một lần']),ban(['Theo cặp','Cặp','Trong nhóm'],[['Tất cả','10.000','100%'],['Không lần nào','5.086','50,86%'],['Một lần','4.914','49,14%'],['Hơn một','0','0%']],a,-1),st(['Mẫu','10.000 cặp'],['Đã chọn',['10.000','5.086','4.914','0'][a]]),['Ba hàng cuối chia nhau hàng đầu.','Chưa kể xong hai thành phần của những cặp này.','Cùng đơn vị như dòng 5.086.','Một nhánh rỗng có mẫu số 10.000 ở cấp này.'][a]],raw(92,762))
m(4,'trong','Một con số, hai mẫu','827 ở trong nhóm nào? Dùng đường tô sáng để nêu câu hỏi.',({a,pick})=>{
 const d=a?5086:10000,v=a?[[1,1],[2,1]]:[[1,1],[2,2]]
 return [pick(['Trên toàn bộ','Trong nhánh']),grid(['Đọc theo','Phần đang xét','Mọi cặp'],[['Số thuộc cả hai','827','827'],['Mẫu khả dụng','5.086','10.000']],[[1,a?1:2],[2,a?1:2]]),st(['Mẫu số',nf(d)],['Tỷ lệ',so(827,d)]),'827 cặp ở cả hai phạm vi. Mẫu hẹp hơn làm tỷ lệ tăng dù số cặp chưa đổi.']
},raw(92,762))
m(5,'don-vi','Cặp nào vừa đổi thành phần?','Giữ nguyên ba nhóm. Đọc tất cả trên cùng đơn vị trước khi cộng.',({a,pick})=>{
 let v=a===0?[4914,827,4259]:a===1?[9828,1654,8518]:[4914,827,8518],u=a===0?'cặp':'phần'
 return [pick(['Cặp','Từng phần','Trộn thử']),grid(['Nhánh','Số đếm','Đơn vị'],['Đầu','Kế','Cuối'].map((z,i)=>[z,nf(v[i]),a===2&&i<2?'cặp':u]),[[3,2]]),st(['Cộng số',nf(sum(v))],['Đơn vị',a===2?'Lẫn hai loại':u]),a===2?'14.259 là tổng ba số khác đơn vị. Quay về cùng cặp hoặc cùng thành phần.':'Mỗi cặp có hai phần. Tổng cũng đổi đúng hệ số hai.']
},raw(92,762))
m(6,'nhieu','Hai người, hai vé','Phải chuyển bao nhiêu người để tỷ lệ dùng vé tăng mà số người vẫn nguyên?',({a,pick})=>{
 let v=[[2,0],[1,1],[2,2]][a],t=sum(v)
 return [pick(['Cùng vé','Hai vé','Kín bốn ghế']),hon(2,v,'Dấu ✓ là ghế có người'),st(['Trong 4 ghế',so(t,4,0)],['Trong 2 vé',so(v.filter(Boolean).length,2,0)],['Người mỗi vé',t/2,sky]),'Một vé có người được tính một lần, dù nó có một hoặc hai dấu.']
})
m(7,'tong','Dòng cuối bằng hai phép tính','Đi từ phần đã có, rồi từ phần còn lại. Ô nào là mẫu số?',({a,pick})=>{
 let v=[['Nhóm 1','Nhóm 2','Cuối'],['Mọi phần','Còn lại','Được tính'],['Tử','Mẫu','Tỷ lệ']][a],q=[['9.828','1.654','1.055'],['20.000','−7.463','12.537'],['12.537','20.000','62,685%']][a]
 return [pick(['Ba phần','Trừ ngược','Tỷ lệ']),stage(v,2,q,[mint,sky,gold]),st(['Tử số','12.537'],['Mẫu số','20.000']),['Cộng các phần cùng đơn vị. 1.055 đã là số phần.','Lấy 20.000 trừ 7.463 cho đúng cùng tử số.','Khôi phục trước khi làm tròn.'][a]]
},raw(92,762))
m(8,'nua','Nằm đúng giữa hai nấc','Giữ quy tắc hoặc đổi tử số đi một. Lúc nào hai cách làm tròn khác nhau?',({a,s,pick})=>{
 const z=s.z??12537,fl=Math.floor(z/2),v=fl+(z%2&&(!a||fl%2)?1:0),mid=z%2,left=fl/100,up=(fl+1)/100,x=mid?280:85
 return [pick(['Nửa lên','Nửa về chẵn'])+range('z','Tử trên 20.000',z,12533,12541),svg(154,note('Giá trị chính xác · '+f(z/200,3)+'%')+L(85,92,475,92,sub,2)+dot(x,92,6,ink)+[left,up].map((q,i)=>{let xx=85+390*i,c=i===v-fl?mint:sub;return L(xx,78,xx,105,c,2)+label(xx,131,f(q,2)+'%',c,19)}).join('')+hot(edge([x,55],[85+390*(v-fl),78],gold,2,0,0),'net'),'Tỷ lệ '+f(z/200,3)+'%, hiển thị '+f(v/100,2)+'%'),st(['Điểm giữa',mid?'Đúng':'Không'],['Làm tròn',f(v/100,2)+'%']),mid?a?'Đi đúng về đầu có chữ số cuối chẵn.':'Ở giữa hai mốc dương, lấy mốc trên.':'Đang ngay trên một nấc. Cả hai cách cho cùng số.','Phép thử này so số học chính xác trên giấy. Không đủ để gán cách tính bên trong cho tác giả.']
},'Thử số · từ tr. 762')
m(9,'dai','Cùng số người, khác số vé','Di chuyển người thứ hai trên mỗi vé sang một vé riêng. Cận dưới và trên là bao nhiêu?',({s})=>{
 let k=s.k??2,v=[...Array(4-k).fill(2),...Array(1+2*k).fill(1),...Array(7-k).fill(0)]
 return [range('k','Đôi tách ra hai vé',k,0,4),hon(12,v,'Mười hai vé · luôn chín dấu ✓'),st(['Người đến',9],['Vé đã dùng',5+k],['Ghế dùng','37,5%',sky]),'Số vé đang dùng có thể từ năm tới chín. Phần ghế có người không đổi.']
})

})();

;(()=>{
const n=93,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function ten(a){
 let q=[9,5,null][a]
 return svg(171,note('✓ đúng  ·  × nhầm  ·  ? chưa kiểm')+times(2,i=>{
 let t=i?7:q,h=i?7:9
 return row(i*53+77,i?'Tú':'Mai',arr(10,j=>j>=h?'':t===null?'?':j<t?'✓':'×'),x=>x==='?'?gold:x==='✓'?mint:x==='×'?red:sub)
 }),'Chín câu trả lời của Mai, '+(q===null?'chưa kiểm':q+' đúng')+'. Tú đúng bảy.')
}
covers[n]=()=>ten(1)
m(1,'chuyen','Chín câu trả lời, bao nhiêu đúng?','Giữ Mai điền chín phiếu. Ai hơn về số đúng trong từng chuyện?',({a,pick})=>[pick(['Đều đúng','Mai nhầm bốn','Mai chưa kiểm']),ten(a),st(['Mai đúng',[9,5,'?'][a]],['Tú đúng',7]),['Mai hơn hai.','Mai đã điền nhiều hơn nhưng số đúng ít hơn hai.','Dấu hỏi chưa cho kết luận về số đúng.'][a]])
m(2,'du','Còn bốn phiếu, kiểm tiếp từng tờ','Sáu phiếu kiểm ban đầu đúng năm. Khả năng trên mười phiếu co lại thế nào?',({a,s,pick})=>{
 let v=s.v??0,c=a===0?v:a===1?0:Math.floor(v/2),x=5+c,y=x+4-v
 return [pick(['Mới đều đúng','Mới đều sai','Sai rồi đúng'])+range('v','Kiểm thêm',v,0,4),bounds([['Ban đầu',5,9,sub],['Sau kiểm',x,y,mint]],10),st(['Đã xác nhận',x],['Còn bỏ ngỏ',4-v],['Tối đa',y,sky]),v<4?'Cận trên cho tất cả phiếu chưa kiểm đều đúng. Mỗi lần kiểm bớt đúng một đơn vị bề rộng khoảng.':'Đã có một số xác định trên cả tập.']
})
m(3,'giay','Cùng một khoảng chờ, hai đơn vị','Đổi thước trên biểu đồ. So hiệu số với tỷ số thời gian.',({a,pick})=>{
 const q=a?1000:1,unit=a?' ms':' s'
 return [pick(['Giây','Mili giây']),cmp([['Dòng một',4*q],['Dòng hai',10*q]],10*q,unit),st(['Khoảng cách',nf(6*q)+unit],['Tỷ số','2,5']), 'Đổi từ giây sang mili giây làm hiệu theo số gấp 1.000 lần, tỷ số giữ nguyên.']
},raw(93,765))
m(4,'chung','Thêm một phiếu cùng điền','Di chuyển hai phiếu giữa các nhóm. Tại sao hiệu bảy không đổi?',({s})=>{
 let v=s.i??901,l=954-v,r=947-v,t=v-901
 return [range('i','Phiếu cùng điền',v,901,947),grid(['Trên 1.000','Tú điền','Tú trống','Tổng'],[['Mai điền',v,l,954],['Mai trống',r,t,46],['Tổng',947,53,'1.000']],[[1,2],[2,1]]),st(['Chênh ròng',l-r],['Chỉ một điền',l+r],['Cùng trống',t,sky]),'Cộng hai ô đã tô màu để đếm bất đồng. Trừ chúng để biết ai đã điền nhiều hơn.','Thêm một phiếu ở ô cùng điền thì bớt một ở mỗi ô chéo và thêm một ở ô cùng trống.']
})
m(5,'nhac','Cùng ba chữ số 6','Hãy mở độ chính xác gốc. Có ba lần đo độc lập chưa?',({a,pick})=>{
 const tab=[['6','6','6'],['5,7','6,1','6,3'],['6','6','6']][a]
 return [pick(['Giây nguyên','Xem số gốc','Một lần chép ba']),join(a===2?['Chỉ đo một lần']:['Lần A','Lần B','Lần C'],tab.map(v=>v+' giây'),arr(3,i=>[a===2?0:i,i]),'Giấy đo','Số thấy'),st(['Gặp số',3],['Khoảng trên giấy',a===1?'0,6 giây':'0 giây']),a===2?'Cả ba lời nhắc đều quay về một phép đo.':a?'Số gốc trong ví dụ cho biết các lần có chênh nhau.':'Hai lần gần nhau vẫn có thể được ghi cùng một số giây nguyên.']
})
m(6,'thang','Điểm 8 cạnh điểm 2','Đổi số mục Tú thật sự kiểm. Khi nào có thể nhận ra cả hai sổ đang kể cùng số khớp?',({s})=>{
 let k=s.t??10
 return [range('t','Mục Tú đã kiểm',k,2,10),lop([['Mai',[8,2],[mint,red]],['Tú',[k-2,2,10-k],[mint,red,sub]]],10,'Phần khớp, lệch và còn lại của mười mục'),st(['Mai khớp',8],['Tú khớp',k-2],['Chưa kiểm',10-k,sub]),'Mai ghi số khớp, Tú ghi số lệch. '+(k===10?'Cùng đủ mười, cả hai kể tám mục khớp.':'Còn '+(10-k)+' ô chưa có kết luận nếu chỉ xem dòng Tú. Thêm hàng Mai theo cùng chuẩn, biết hai lệch đã đủ thì những ô còn lại phải khớp.')]
})
m(7,'sanh','Chọn nơi bạn đang đứng','Đổi cả nhóm gốc rồi nhìn các ô dùng làm mẫu. Hai lần đều 75% có nghĩa giống nhau không?',({a,b,pick,other})=>{
 let h=b?3:6,j=b?12:9,l=b?4:8,k=20-l,z=a===2?h+(k-j):a?k:l,u=a===1?j:h
 return [pick(['Chủ thật','Người khác','Được nhận'])+other(['8 chủ','4 chủ']),grid(['20 khách','Nhận','Từ chối'],[['Chủ thật',h,l-h],['Người khác',k-j,j]],a===2?[[1,1],[2,1]]:a?[[2,2],[2,1]]:[[1,1],[1,2]],[mint,gold]),st(['Đúng',u],['Tập xét',z],['Tỷ lệ',so(u,z),sky]),['Độ nhạy bắt đầu từ những người là chủ.','Độ đặc hiệu chỉ kiểm nhóm không phải chủ.','Đã được nhận rồi mới kiểm ai là chủ. Thành phần khách làm tỷ lệ này thay đổi.'][a]]
})
m(8,'mat','Một lần nhầm mất mấy điểm?','Tăng chi phí một lần nhầm. Đứng ở đâu thì hai sổ bằng nhau?',({s})=>{
 const c=s.c??2,v=1+c
 return [range('c','Điểm mất khi nhầm',c,0,6,.5),lop([['Mai',[1,c],[sub,gold]],['Tú',[3],[sub]]],7,'Mai một trống và một lỗi. Tú ba trống.'),st(['Mai mất',nf(v)],['Tú mất',3],['Ít mất hơn',c<2?'Mai':c>2?'Tú':'Bằng nhau',sky]),'Phần xám là điểm của lần chưa điền. Phần bên phải của Mai là chi phí ghi nhầm. So tổng điểm mất.']
})
m(9,'trong','Giữ tỷ lệ từng nhóm, đổi cách gộp','Nếu hai người cùng gặp một nửa phiếu rõ thì xếp hạng thế nào?',({a,s,pick})=>{
 let k=s.r??50,x=a?[k/100,k/100]:[1/11,10/11],p=30+60*x[0],q=20+60*x[1]
 return [pick(['Sổ thật của ví dụ','Cân cùng tỷ trọng'])+range('r','Phiếu rõ khi cân chung',k,0,100,5,'%').replace('type="range"',a?'type="range"':'disabled type="range"'),grid(['Người','Tỷ trọng rõ','Đúng gộp'],[['Mai',so(x[0],1,1),nf(p,2)+'%'],['Tú',so(x[1],1,1),nf(q,2)+'%']],[[1,2],[2,2]]),st(['Đúng nhiều hơn',p>q?'Mai':'Tú'],['Chênh',nf(Math.abs(p-q),2)+' đpt']),a?'Đặt cùng tỷ trọng phiếu rõ. Đây là kết quả giả định.':'Tú nhận nhiều phiếu dễ hơn. Mở chế độ cân chung rồi thử kéo thanh.']
})

})();

;(()=>{
const n=94,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function trang(a,b=0){
 const rows=[['An','Đèn','bên','hồ'],['Bình','Đèn','bên','hồ'],['Chi','Đèn','trên','hồ'],['Duy','Đèn','trên',['?','hồ','sông'][b]]]
 return grid(['Bản','Chỗ 1','Chỗ 2','Chỗ 3'],rows,[[-1,a+1]],[a===2?sky:gold])
}
covers[n]=()=>trang(2)
m(1,'cot','Bốn bản cùng in','Đọc dọc dải sáng. Thấy hai chữ khác nhau và chưa đọc được một chữ khác nhau ra sao?',({a,pick})=>[pick(['Đầu','Giữa','Cuối']),trang(a),st(['Chữ đã thấy',[4,4,3][a]],['Cách đọc khác nhau',[1,2,1][a]]),['Cả bốn cùng ghi Đèn.','Có hai chữ bên và hai chữ trên.','Chưa có chữ của Duy. Chưa thể xác nhận cả lớp.'][a]])
m(2,'duong','Một chữ đi vào ba phép so','Chuyển qua từng cột. Đường liền chỉ hai người có cùng chữ.',({a,pick})=>{
 let P=[[106,47],[442,47],[442,153],[106,153]],nm=['An','Bình','Chi','Duy'],v=Array.from(['AAAA','AABB','AAA?'][a]),cnt=0,z=0
 let out=times(4,i=>times(i,j=>{if(v[i]==='?'||v[j]==='?')return '';z++;let y=v[j]===v[i];cnt+= +y;return L(...P[i],...P[j],y?mint:red,y?2.6:1.6,y?'':'4 4')}))
 return [pick(['Đầu','Giữa','Cuối']),svg(203,hot(out,'net')+P.map(([x,y],j)=>box(x-39,y-20,78,40,deep,4)+label(x,y+6,nm[j]+(v[j]==='?'?' ?':''),v[j]==='?'?sub:ink)).join(''),cnt+' cặp giống trong '+z+' cặp đều đọc được.'),st(['Cùng chữ',cnt],['Cặp đọc được',z],['Cặp bỏ ngỏ',6-z,sky]),'Nét đứt chỉ cách đọc khác nhau. Không vẽ dây nếu một bên chưa có chữ. Một người tham gia tối đa ba cặp.']
})
m(3,'khoang','Nhân ngược từ một số đã làm tròn','Đổi số chữ thập phân của mức bình quân rồi nhân lại. Bảng có sai chưa?',({a,pick})=>{
 let t=4705429,x=t/249,e=Math.round(x*10**a)/10**a,q=e*249
 return [pick(['Số nguyên','Một chữ số','Hai chữ số']),stage(['Mức bình quân','Nhân 249','So với tổng'],2,[f(e,a),f(q,a),sign(q-t,2)]),st(['Tổng thật',nf(t)],['Chênh',sign(q-t,2)]),'Tính từ 4.705.429 chia cho 249 trước khi làm tròn. Chênh khi nhân ngược có thể do chữ số đã bỏ.']
},raw(94,769))
m(4,'nam-dai','Cùng hai đầu, các ô bên trong khác nhau','Thử ba hộp giấy. Hộp nào cho trung vị khác 5?',({a,pick})=>{
 const vals=[[2,5,5,5,8],[2,2,5,8,8],[2,4,4,7,8]][a]
 return [pick(['Cam','Tím','Đổi giữa']),svg(205,col(157,'Ô',vals,8,(v,i)=>i===2?gold:mint,{h:119})+L(73,157-119*5/8,540,157-119*5/8,sub,1.4,'5 4')+small(281,197,'Dải giấy theo thứ tự tăng'),vals.join(', ')),st(['Tổng',25],['Trung bình',5],['Trung vị',vals[2],gold]),'Thứ tự đã xếp tăng. Dải thứ ba là trung vị. Từng độ dài có thể khác ngay khi hai đầu và tổng đều giữ.']
})
m(5,'khung','Khuyết ở giấy hay ngoài ảnh?','Cùng một trang, thử thay điều đã được nhìn thấy.',({a,pick})=>{
 let x=[110,70,14][a],v=times(6,i=>!i&&a!==2?box(23,65,80,39,gold,5,.13):th(i===0?'?':'Ô '+(i+1),23+86*i,65,80,i===0?gold:mint))
 return [pick(['Mép khuất','Thoáng thấy','Thiếu chữ']),svg(170,note('Khung nhìn')+v+box(0,43,x,86,deep,0)+L(x,45,x,129,gold,2,'4 3')+small(280,153,a===2?'Đã thấy vị trí, chưa đọc được chữ':'Phần trái vạch nằm ngoài ảnh'),a===2?'Ô 1 chưa rõ chữ':'Vùng trái bị che'),st(['Ô một',['Ngoài ảnh','Chỉ một phần','Đã thấy ô'][a]],['Đọc đủ chữ','Chưa']),a===2?'Dấu hỏi thay cho nội dung chưa rõ, nguyên nhân còn để ngỏ.':'Không thấy trọn ô đầu do cửa sổ đang mở.']
})
m(6,'sao','Không có sao vì đâu?','Sao của lớp chỉ dành cho cột đủ bốn chữ giống nhau. Mở chữ còn thiếu.',({a,pick})=>{
 let ds=['hồ','hồ','hồ',['?','hồ','sông'][a]]
 return [pick(['Duy chưa rõ','Duy ghi hồ','Duy ghi sông']),svg(180,note('Quy ước tự đặt của lớp')+times(4,i=>{let x=77+i*135;return small(x,65,['An','Bình','Chi','Duy'][i])+th(ds[i],x-55,77,110,ds[i]==='hồ'?mint:sub)})+label(280,157,a===1?'★ Đủ cùng chữ':a?'Khác chữ':'Chưa đủ chữ',a===1?gold:sub),'Bốn cách đọc '+ds.join(', ')),st(['Nhìn rõ',a?4:3],['Có sao',a===1?'Có':'Không']),a===1?'Phải biết đủ bốn mới xác nhận dấu này.':'Chưa có sao có hai cách giải thích khác nhau. Hãy thử cả trường hợp thiếu và khác.']
})
m(7,'du-lieu','Từ ba bản rõ đến cả lớp','Chỉ ba bạn có chữ được đọc rõ. Giữ nguyên số ấy khi lớp đông lên.',({s})=>{
 let k=s.d??4
 return [range('d','Số bạn trong lớp',k,3,40),rings([3,3,'Trong phần rõ'],[3,k,'Đã biết trên cả lớp']),st(['Trong phần rõ','100%'],['Toàn lớp đã rõ',so(3,k,1)]),'Biết ba bản cùng chữ. Còn '+(k-3)+' bản chưa được xác nhận.']
})
m(8,'khung-anh','Có bao nhiêu ô trên tường?','Mở thêm mười ô khác hẳn hoặc xem lại đúng mười ô ban đầu.',({a,pick})=>{
 let seen=a===1?20:10
 return [pick(['Ảnh đầu','Mười ô mới','Chụp lặp']),svg(218,note('100 ô · mỗi hàng 20 ô')+times(100,j=>{
 let x=22+26*(j%20),y=43+28*Math.floor(j/20),known=j<seen,on=j<13&&known
 return box(x,y,22,22,on?mint:sub,3,known?.18:.05)+(known?label(x+11,y+16,on?'★':'–',on?mint:sub,14):'')
 })+L(22,39,278,39,a===2?gold:mint,2)+small(280,207,a===2?'Ảnh lặp tại đúng hàng đầu':a?'Thêm ba dấu và bảy ô không dấu':'Vùng chìm chưa được xem'),seen+' ô đã xem, '+(a===1?13:10)+' dấu thấy rõ.'),st(['Đã xem',seen],['Có dấu trên tường',a===1?'13 đến 93':'10 đến 100']),a===1?'Tối đa chỉ còn 93 vì đã thấy 7 ô không dấu.':'Mười dấu rõ, 90 ô vẫn để ngỏ. Đọc lại ảnh không mở rộng vùng.']
})
m(9,'phan-do','Một đề mục còn hẹn bổ sung','Đổi câu cần xác nhận. Đâu là điều được thấy trong chính bản đang đọc?',({a,pick})=>[pick(['Có đề mục','Đủ giải thích','Bài bốn bạn']),grid(['Điều đang hỏi','Tình trạng'],[['Mục 94.2','Có tựa'],['Trình bày đầy đủ','Còn hẹn'],['Bảng bốn bạn','BioAtlas soạn']],[[a+1,-1]],[tone[a]]),st(['Đã có trong sách',a===2?'Tự luyện':a?'Còn dở':'Có'],['Đọc ở',a===2?'Bài này':'Trang 770']),['Ghi nhận tựa riêng.','Không đánh dấu đã có một so sánh trọn vẹn.','Bài luyện đếm là phần người biên soạn bổ sung.'][a]],raw(94,770))

})();

;(()=>{
const n=100,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function phieu(a){
 return svg(194,note('Hai mảnh có cùng nhãn VN · số giả định')+[0,1].map(i=>{
  let x=30+259*i,c=i?sky:gold,so=i?[2,7,8][a]:2
  return box(x,50,238,115,c,8,.16)+label(x+119,80,i?'Ứng dụng':'Mẫu phiếu',c,19)+L(x+24,93,x+214,93,c)+label(x+69,133,'VN',ink,20)+hot(label(x+170,133,so,c,25))
 }).join(''),'Mẫu phiên bản 2. Chương trình phiên bản '+[2,7,8][a]+'.')
}
covers[n]=()=>phieu(1)
m(1,'dau-hoi','Đổi một ô mà tổng nhỏ nhất đứng yên','Cho ô thẻ 08 ba giá trị khác nhau, vẫn giữ thẻ 07 ở mức 0.',({a,pick})=>{
 let k=[null,0,2][a]
 return [pick(['Chưa rõ','Đã biết 0','Đã biết 2']),ban(['Phí (nghìn)','Thẻ 07','Thẻ 08','Thẻ 09'],[['Sổ',0,k??'?',5]],[[1,2]]),st(['Ô phí đã biết',a?3:2],['Cận dưới',5+(k??0)],['Miễn đã biết',a===1?2:1,sky]),a?'Ba ô phí đều được xác nhận. Thử so với khi còn dấu hỏi.':'Có thể bằng năm nghìn hoặc hơn. Dòng 07 chắc chắn không thu.']
})
function haiDau(k){
 const x=i=>21+104*(i%5),y=i=>49+71*Math.floor(i/5)
 return svg(206,note('Mười phiếu · tròn là đã kiểm · vuông là trả muộn')+times(10,i=>{
  const u=i<6,v=i<k||(i>=6&&i<11-k),p=x(i),j=y(i)
  return box(p,j,92,64,u&&v?gold:sub,5,.12)+small(p+46,j+19,'Tờ '+(i+1))+ (u?dot(p+29,j+41,10,mint):'')+(v?hot(box(p+52,j+32,19,19,gold,1,.91)):'')
 }),'Sáu dấu tròn, năm vuông, '+k+' phiếu có cả hai.')
}
m(2,'phep-cong','Vẫn sáu dấu tròn và năm dấu vuông','Đổi số phiếu có đồng thời hai dấu. Số tờ trắng đổi theo thế nào?',({s})=>{
 let k=s.k??1
 return [range('k','Phiếu hai dấu',k,1,5),haiDau(k),st(['Chỉ tròn',6-k],['Chỉ vuông',5-k],['Trắng',k-1,sub]),'Một dấu vuông từ tờ chỉ vuông chuyển sang tờ chỉ tròn sẽ làm thêm một tờ trắng và một tờ hai dấu.']
})
m(3,'bo-sung','Biết thêm có mấy tờ trắng','Khi biết số tờ trắng, thử suy ngược số tờ có cả hai dấu.',({s})=>{
 let k=s.k??2
 return [range('k','Phiếu trắng',k,0,5),k===5?ban(['Đề nghị','Tối đa','Cần có'],[['Tờ có dấu',5,6]],0,-1):haiDau(k+1),st(['Có dấu',10-k],['Hai dấu',k===5?'Vô lý':k+1]),k===5?'Năm phiếu có dấu không chứa được sáu phiếu có dấu tròn. Không dựng một hình sai để cố ghép số.':'Lấy 11 trừ '+(10-k)+' tờ có dấu, còn '+(k+1)+' dấu thứ hai.']
})
m(4,'vai','Ai ký và ai phụ trách?','Duy ký ở cả hai kho, còn tên phụ trách nằm ở bìa từng kho.',({a,pick})=>{
 return [pick(['Mất tên kho','Kho A','Kho B']),ban(['Kho','Phụ trách','Ký'],[['A','Hà','Duy'],['B','Sơn','Duy']],a?a-1:[[1,2],[2,2]],-1),st(['Ký','Duy'],['Phụ trách',['Hà hoặc Sơn','Hà','Sơn'][a]]),a?'Tên kho bổ sung thông tin mà chữ ký thiếu.':'Chỉ dòng có chữ ký chưa giúp xác định người phụ trách.']
})
m(5,'vn','Một nhãn, hai vật mang số','Cho hai số trùng nhau rồi chỉ cập nhật ứng dụng. Nhãn và con số có đủ xác định nguồn không?',({a,pick})=>{
 return [pick(['Đều là 2','Ứng dụng 7','Ứng dụng 8']),phieu(a),st(['Nguồn có VN 2',a?1:2],['Mẫu',2]),a?'Trong hai khối đã cho chỉ mẫu còn đúng số 2.':'Cần thêm tên khối. Chép giá trị kỹ hơn không giúp xác định nó đến từ đâu.']
},raw(n,826))
m(6,'id','Biết tên có xác định được mã?','Chọn phần thông tin còn lại trên mảnh giấy. Các ô sáng cùng tương thích.',({a,pick})=>{
 let sel=[[[1,1],[3,1]],[[1,2],[2,2]],[[1,0],[1,1]]][a]
 return [pick(['Chỉ mã 07','Chỉ tên Sảnh','Máy và 07']),ban(['Loại','Mã','Tên'],[['Máy','07','Sảnh'],['Máy','09','Sảnh'],['Kho','07','A']],sel),st(['Dòng phù hợp',a===2?1:2],['Duy nhất',a===2?'Có':'Chưa']),a===2?'Cặp loại và mã đủ trong ba dòng này.':'Tìm thêm một đặc điểm mà hai dòng sáng không có chung.']
})
m(7,'dau-gia-han','Hai phiếu có dấu trong mười phiếu','Giữ nguyên hai phiếu chắc chắn gia hạn. Điều chỉnh số phiếu đã xác minh là không.',({s})=>{
 let k=s.k??2
 return [range('k','Xác nhận không gia hạn',k,0,8),lop([['Chắc có',[2],[mint]],['Đã kiểm',[2,k],[mint,gold]],['Mọi phiếu',[2,k,8-k],[mint,gold,sub]]],10,'Xanh có gia hạn, cam không gia hạn, xám chưa biết.'),st(['Trong phần rõ',so(2,k+2,1)],['Tối thiểu','20%'],['Tối đa',so(10-k,10,0),sky]),'Chỉ phần chưa biết còn có thể bổ sung số phiếu gia hạn. Khi chưa có đủ mười câu trả lời, đừng gán tỉ lệ đã kiểm cho cả sổ.']
})
m(8,'cong-don','Tính tuần này từ sổ lũy kế','Bắc đã có 18 lượt từ lúc mở. Kéo phần có trước tuần này. Nam giữ bốn lượt tuần này.',({s})=>{
 let k=s.k??13
 return [range('k','Lượt trước tuần này ở Bắc',k,0,18),lop([['Bắc lũy kế',[k,18-k],[sub,sky]],['Tuần này',[18-k,4],[sky,mint]]],22,'Xanh lam là lượt tuần này tại Bắc, xanh lục là bốn lượt tại Nam.'),st(['Tuần ở Bắc',18-k],['Tổng tuần',22-k]),k?'Khoảng xám nằm trước tuần này. Cộng 18 với bốn sẽ tính lẫn '+k+' lượt cũ.':'Chỉ khi cả 18 lượt đều ở tuần này thì phép cộng 18 với 4 khớp.']
})
m(9,'luong','Hai số tám trong giấy bị rách','Lật phần danh từ. Cần thêm gì trước khi gọi 16 là số lượt của cả hai nơi?',({a,pick})=>{
 let tu=[['?','?'],['người','cuốn'],['lượt','lượt'],['lượt','lượt']][a]
 return [pick(['Mất chữ','Khác loại','Chưa rõ trùng','Hai nhóm rời']),ban(['Nơi','Số','Đếm gì'],[['Bắc',8,tu[0]],['Nam',8,tu[1]]],[[1,2],[2,2]]),st(['Số dòng',2],['Lượt phân biệt',['Chưa biết','Sai đơn vị','8 đến 16','16'][a]]),['Phải biết cả đơn vị trước.','Không thể gọi tổng người và cuốn là lượt.','Mỗi nơi có tám lượt khác nhau. Nếu cả hai cùng báo đúng tám lượt ấy, chỉ có tám lượt chung cho cả sổ.','Đã xác nhận mỗi nơi tám lượt riêng và không chung lượt nào.'][a]]
})

})();

;(()=>{
const n=101,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function lich(ds,k=0,mx=75,soB=5){
 let px=v=>116+414*v/mx,py=i=>45+i*44,h=py(ds.length)+38
 return svg(h,note('Phút sau giờ mở màn · mỗi hàng cùng một thang')+
  times(soB+1,i=>L(px(i*mx/soB),40,px(i*mx/soB),h-35,sub,1,'3 5')+small(px(i*mx/soB),h-14,nf(i*mx/soB)))+
  ds.map(([ten,thoi],i)=>tx(100,py(i)+18,ten,ink,15,'end')+thoi.map(([l,r,c])=>r>l?hot(box(px(l),py(i),px(r)-px(l),26,c,3,.68),'do')+(px(r)-px(l)>42?label((px(l)+px(r))/2,py(i)+18,nf(r-l),deep,15):''):'').join('')).join('')+
  (k!=null?hot(L(px(k),33,px(k),h-33,ink,2)+dot(px(k),38,4,ink),'net'):''),ds.map(([t,u])=>t+' '+u.map(([l,r])=>l+' đến '+r+' phút').join(', ')).join('. ')+(k!=null?'. Xem ở phút '+k:''))
}
const buoi=(k,r=30,t=15,b=30,end=75)=>lich([['Cả buổi',[[0,end,sky]]],['Diễn',[[0,r,mint],[r+t,end,mint]]],['Nghỉ',[[r,r+t,gold]]],['An',[[0,45,sky]]],['Bình',[[b,end,sky]]]],k,end===75?75:80)
covers[n]=()=>buoi(38)
m(1,'moc-tra','Thay mốc so, không đổi lịch','Chỉ thay tờ lịch được lấy làm chuẩn. Có phải buổi diễn đã dài thêm?',({a,pick})=>{
 let c=[70,80,75,72][a]
 return [pick(['Gửi khách','Giữ phòng','Bản sửa','Thử 72']),lop([['Mốc so',[c],[gold]],['Thực tế',[75],[mint]]],80,'So 75 phút với '+c+' phút.'),st(['Mốc',c],['Thực tế trừ mốc',75-c]),c===75?'Không lệch so với bản sửa.':c>75?'Ngắn hơn mốc đang chọn.':'Dài hơn mốc đang chọn.']
})
m(2,'thu-khong','Ai luôn nói là khác?','Thêm một trường hợp hai tờ có thời lượng tương đương.',({a,pick})=>{
 return [pick(['Tám cặp khác','Thêm cặp bằng']),ban(['Người đọc','Đoán đúng','Đã hỏi'],[['Luôn báo khác',8,8+a],['Đọc đúng từng cặp',8+a,8+a]],[[1,1],[2,1]]),st(['Qua cả bộ',a?1:2],['Cặp bằng',a]),a?'Thử một tờ 75 phút với tờ một giờ mười lăm phút. Lần đầu hai người trả lời khác nhau.':'Chưa có cơ hội phát hiện người đoán luôn cùng đáp án.']
})
m(3,'quan-sat','Chọn phút để loại một lịch','Ô trống là đang nghỉ. Mỗi lần nghỉ gồm phút đầu, không gồm mốc cuối.',({s})=>{
 let k=s.k??38,p=k>=30&&k<45,q=k>=45&&k<60
 return [range('k','Phút quan sát',k,0,74),lich([['Lịch A',[[0,30,mint],[45,75,mint]]],['Lịch B',[[0,45,sky],[60,75,sky]]]],k),st(['A',p?'Nghỉ':'Diễn'],['B',q?'Nghỉ':'Diễn'],['Phân biệt',p!==q?'Có':'Chưa',sky]),p!==q?'Nếu tin được quan sát tại phút này, ta có thể loại một trong hai lịch.':'Hai lịch dự đoán cùng trạng thái. Thử phút 38 hoặc 50.']
})
m(4,'goc-mat','Nhìn thấy tờ giấy đến đâu?','Chọn mức bằng chứng trước khi giải thích chuyện xảy ra trong đêm diễn.',({a,pick})=>{
 return [pick(['Ảnh mất góc','Trọn tờ','Có xác nhận hủy']),svg(165,note('Ví dụ · những gì đã xác nhận về tiết mục độc tấu')+times(3,i=>{
  let c=i<=a?mint:sub
  return the(28+187*i,54,['Ảnh','Bản in','Sự kiện'][i],c,i<=a?['Chưa thấy','Không ghi','Đã hủy'][i]:'Chưa đủ tin')
 }),'Đã xem '+(a+1)+' lớp bằng chứng.'),st(['Có toàn tờ',a?'Có':'Chưa'],['Biết đã hủy',a===2?'Có':'Chưa']),['Ảnh chỉ cho biết điều nằm trong khung.','Đã chắc tờ này không ghi. Chưa biết thực tế.','Xác nhận hủy là dữ kiện mới. Nó không đến từ việc phóng to tờ in.'][a]]
})
m(5,'hai-phia','Đổi bản đang làm mốc','Giữ nguyên hai tờ in và đảo chiều lời mô tả.',({a,pick})=>{
 return [pick(['Mốc là tờ tường','Mốc là tờ tay']),ban(['Tờ','Số tên','Vai trò'],[['Tường',3,a?'Đang xét':'Mốc'],['Tay',2,a?'Mốc':'Đang xét']],a?1:0,-1),st(['Đang xét trừ mốc',a?1:-1],['Cặp so',1]),a?'Tờ tường thêm tên độc tấu so với bản cầm tay.':'Tờ tay thiếu tên độc tấu so với bản dán tường.']
})
m(6,'ba-dong','Ba đồng hồ ở cùng phút','Dò một thời điểm. Thanh ngang ghi độ dài từng khoảng, hàng dưới báo trạng thái tại vạch.',({s})=>{
 let k=s.k??38,r=k>=30&&k<45
 return [range('k','Phút sau 19 giờ',k,0,74),buoi(k),st(['Toàn buổi',75],['Có diễn',60],['Người-phút',90,sky]),'Ở phút '+k+(r?' đang nghỉ và cả hai cùng trực. Một phút lúc này cộng hai người-phút.':' có tiết mục và chỉ '+(k<30?'An':'Bình')+' trực. Một phút lúc này cộng một người-phút.')]
})
m(7,'chuong-trinh','Để kiểm số 75, phải có lúc khiến nó đổi','Mỗi phép thử đi từ bản gốc. Thử riêng thời gian nghỉ, ca Bình hoặc kéo dài cả buổi.',({a,pick})=>{
 let t=a===1?10:15,b=a===2?35:30,e=a===3?80:75
 return [pick(['Gốc','Rút nghỉ','Bình tới trễ','Kéo dài']),buoi(null,30,t,b,e),st(['Cả buổi',e],['Diễn',e-t],['Người-phút',45+e-b,sky]),['Đặt giả thuyết ô 75 là thời lượng toàn buổi.','Phần biểu diễn tăng năm phút. Ô 75 vẫn hợp thời lượng toàn buổi.','Tổng công giảm năm người-phút. Ô 75 vẫn khớp thời lượng buổi.','Đây là lần số 75 phải đổi thành 80 nếu theo đúng thời lượng và đã được cập nhật. Trục ngang nay đến 80.'][a]]
})
m(8,'be-ngang','Hai thanh cùng hay khác thang?','Một thanh ứng với 75 phút, thanh kia 45 phút. Con số nhỏ là điểm ảnh trong ví dụ.',({a,pick})=>{
 let k=a?180:300
 return [pick(['Vừa khung','Cùng thang']),lop([['75 phút',[300],[mint]],['45 phút',[k],[sky]]],300,'Bề ngang theo điểm ảnh minh họa. Thanh đầu 300, thanh sau '+k+'.',' px'),st(['60 px trên hàng 1','15 phút'],['60 px trên hàng 2',a?'15 phút':'9 phút']),a?'Cùng bốn điểm ảnh mỗi phút nên so chiều dài trực tiếp được.':'Chỉ độ dài nhìn thấy bằng nhau. Không thể từ đó kết luận bằng nhau về thời lượng.']
})
m(9,'hai-khoan','Hai sai lệch bù nhau','Số liệu là nghìn đồng. Đối chiếu từng khoản với lịch gốc trước khi cộng.',({a,pick})=>{
 let t=[100,130,80][a],c=a===1?150:180
 return [pick(['Bản đúng','Hai lỗi bù','Miễn giờ nghỉ']),lop([['Hợp đồng cũ',[100,180],[gold,mint]],['Mức đang thử',[t,c],[gold,mint]]],280,'Phòng và công. Hàng dưới lần lượt '+t+' và '+c+' nghìn đồng.'),st(['Phòng',t],['Công',c],['Tổng',t+c,sky]),['Tính đủ 75 phút thuê và 90 người-phút công.','Ghi thừa 30 tiền thuê và thiếu 30 tiền công. Chỉ so tổng không nhận ra.','Theo điều khoản thử, 15 phút nghỉ được miễn tiền phòng, còn công giữ nguyên.'][a]]
})

})();

;(()=>{
const n=95,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function book(a){
 const rows=[['01','Ly','0'],['02','Minh','2'],['03','Ly','1']];
 return svg(213,box(21,12,269,183,gold,6,.13)+box(22,12,14,183,gold,2,.66)+hot(label(161,45,'SỔ THÁNG BA',gold,16))+
  label(161,70,a?'Phạt theo nghìn đồng':'Phạt theo đơn vị nào?',a?mint:gold,14)+
  rows.map((r,i)=>L(57,85+i*34,268,85+i*34,sub,.8)+r.map((v,j)=>label([77,158,242][j],106+i*34,v,j===0?sub:j===2?gold:ink)).join('')).join('')+
  [1,2,3].map((j,i)=>path('M275 '+(101+34*i)+' C335 '+(100+34*i)+' 322 '+(68+81*(i%2))+' 403 '+(68+81*(i%2)),i===1?gold:mint,2.3)).join('')+
  th('Ly · 2 lượt',403,49,140,mint)+th('Minh · 1 lượt',403,130,140,gold),'Ba bản ghi mượn của hai bạn đọc. '+(a?'Tiền nghìn đồng.':'Chưa biết đơn vị.'))
}
covers[n]=()=>book(1)
m(1,'bia-so','Hai người xuất hiện ở ba dòng','Khi chỉ đổi ghi chú ở đầu trang, có thêm một người mượn không?',({a,pick})=>[pick(['Che đơn vị','Đọc cả trang']),book(a),st(['Dòng mượn',3],['Số người',2],['Tiền phạt',a?'3.000 đ':'Chưa rõ',sky]),a?'Dòng nhỏ ở đầu giải thích cả cột tiền.':'Cộng được 3 nhưng chưa biết đó là bao nhiêu đồng.'])
m(2,'tien','Cùng tổng, ai bị phạt?','Lấy bản đầu làm mốc. Lúc nào tổng đúng mà người chịu tiền sai?',({a,pick})=>{
 const rows=[[['Ly',0],['Minh',2]],[['Minh',2],['Ly',0]],[['Ly',2],['Minh',0]]][a]
 return [pick(['Bản đầu','Đổi dòng','Đổi tiền']),ban(['Dòng','Mã bạn','Nghìn đồng'],rows.map(([t,v],j)=>[j+1,t,v]),[[1,1],[1,2],[2,1],[2,2]]),st(['Tổng',2],['Tên đầu',rows[0][0]],['Đúng tiền',a===2?'0/2':'2/2',a===2?red:mint]),['Ly không chịu phạt, Minh chịu hai nghìn.','Đảo thứ tự mang theo đủ cặp tên và tiền.','Chỉ đảo tiền nên cả Ly và Minh đều bị ghi sai.'][a]]
})
m(3,'ke-so','Kệ 12 thuộc khu nào?','Giữ số kệ, đổi bằng chứng đi kèm.',({a,pick})=>[pick(['Chỉ phiếu','Bản 2019','Bản 2024']),stage(['Trên phiếu','Bản đồ','Khu sách'],a?2:0,['Kệ 12',a?['',2019,2024][a]:'?', ['?','Văn học','Từ điển'][a]]),st(['Số kệ',12],['Đủ tra',a?'Có':'Chưa']),a?'Phải biết bản đồ gắn với thời gian của phiếu.':'Đọc được số chưa đủ để gọi tên khu sách.'])
m(4,'du-bao','Ba câu trên một tờ giấy','Tách điều đã đếm khỏi ý kiến về tương lai.',({a,pick})=>[pick(['Đã nhận','Phần lớn','Năm sau']),ban(['Lời ghi','Loại câu'],[['Nhận 12 báo cáo','Số đếm'],['Phần lớn dùng bản A','Cần rõ mẫu'],['Sẽ đổi sang B','Dự đoán']],a,-1),st(['Số cụ thể',a?'Chưa nêu':'12'],['Việc đã xảy ra',a===2?'Chưa chắc':'Có']),['Mười hai báo cáo, chưa biết số tệp.','Hỏi phần lớn của tập nào.','Đừng đổi tương lai trong lời kể thành kết quả hiện tại.'][a]])
m(5,'nhanh','Biết thêm gì sau mười hai phiếu?','Thử thay số phiếu được xác nhận đúng trong mười hai phiếu đã đối chiếu trên sổ 1.000 phiếu.',({s})=>{
 const k=s.k??11
 return [range('k','Đã xác nhận đúng',k,0,12),lop([['Đã kiểm',[k,12-k],[mint,gold]],['Tối đa đúng',[k,988],[mint,sub]]],1000,'Thanh thứ nhất gồm 12 phiếu. Thanh thứ hai giả sử cả 988 phiếu khác đều đúng.'),st(['Trong 12',k+'/12'],['Ít nhất',k],['Nhiều nhất',k+988,sky]),'Hai thanh dùng cùng thang. Mười hai phiếu gần như khuất khi đặt cạnh 1.000. Phần xám chưa được kiểm.']
})
m(6,'luu','Có mẫu nào thỏa cả hai?','Một chỗ còn thiếu cũng làm thay đổi lựa chọn.',({a,s,pick})=>{
 const k=s.k??12,x=k>=10&&!a,y=k>=16
 return [pick(['Chỉ cần vừa','Bắt buộc đơn vị'])+range('k','Chỗ còn',k,8,19),ban(['Phiếu','Cần chỗ','Có đơn vị','Đạt'],[['Gọn',10,'41/50',x?'Có':'Chưa'],['Rõ',16,'50/50',y?'Có':'Chưa']],[[1,3],[2,3]]),st(['Còn',k],['Mẫu đạt',+x + +y]),x||y?'Giữ nguyên tiêu chí khi so hai mẫu.':'Có thể không mẫu nào thỏa. Chưa cần ép chọn một.']
})
m(7,'hai-dieu','Khi hai cột cùng có hai dấu','Chuyển chữ ký của B sang A, giữ nguyên cột đơn vị. Bao nhiêu phiếu đủ?',({a,pick})=>[pick(['B và C ký','A và C ký']),ban(['Phiếu','Đơn vị','Chữ ký','Đủ hai'],[['A','Có',a?'Có':'–',a?'Đủ':'–'],['B','–',a?'–':'Có','–'],['C','Có','Có','Đủ']],a?[[1,3],[3,3]]:[[3,3]]),st(['Đơn vị',2],['Chữ ký',2],['Đủ',1+a,sky]),'Có bốn dấu xác nhận ở hai cột giữa. Cần xem chúng cùng nằm trên hàng nào.'])
m(8,'lien-thong','Hai số ba không cùng nghĩa','Thử đổi mã thẻ cuối ở trường Sông. Chỗ nào bị gộp sai?',({a,pick})=>{
 const k=['44','45','03'][a],ls=['Núi · 02','Núi · 03','Sông · 02','Sông · '+k]
 return [pick(['Thẻ 44','Đổi thành 45','Đổi thành 03']),join(ls,['L7','L8','L9'],[[0,0],[1,1],[2,2],[3,0]],'Nơi cấp và thẻ','Người đọc',3),st(['Mã thẻ trần',new Set(['02','03',k]).size],['Người',3],['Thẻ cục bộ',4,sky]),a===2?'Ba người chỉ còn hai mã trần. Thay đổi này mới làm lộ cách gộp sai khi chỉ nhìn tổng.':'Núi 02 và Sông 02 là hai người. L7 cùng xuất hiện ở hai trường.']
})
m(9,'tua','Giữ tiền từng người, đổi tựa','Đổi riêng hai khoản của Ly. Phép kiểm nào phát hiện được?',({a,pick})=>[pick(['Sổ gốc','Đổi hai khoản']),ban(['Người','Tựa sách','Nghìn đồng'],[['Ly','Đêm trên núi',a],['Minh','Trăng non',2],['Ly','Rừng mưa',1-a]],[[1,2],[3,2]]),st(['Tổng tiền Ly',1],['Tổng tiền lớp',3],['Lượt khớp',a?'1/3':'3/3',a?gold:mint]),a?'Cùng tổng nhưng đổi cả hai khoản theo tựa.':'Chọn Đổi hai khoản rồi so dòng thứ nhất với dòng thứ ba.'])
m(10,'mot-tram','Đủ tên mà thiếu người?','Sổ dự kiến mang tên 1 đến 100. Quan sát vị trí số 9 sau mỗi thay đổi.',({a,pick})=>[pick(['Đủ 100','Lặp số 8','Thay bằng 101']),ban(['Vị trí','Dự kiến','Tên ghi'],[[7,7,7],[8,8,8],[9,9,[9,8,101][a]],[10,10,10]],[[3,1],[3,2]]),st(['Số dòng',100],['Tên khác',a===1?99:100],['Tên đúng tập',a?99:100,sky]),['Trích bốn vị trí. 96 nơi khác không đổi.','Tám xuất hiện hai lần, chín vắng.','Số tên phân biệt vẫn 100, thành viên thứ chín đã khác.'][a]])
m(11,'ve-nguoi','Ai phụ trách năm phiếu?','Chỉ đổi lời khai báo cho nhóm C. Khoảng có thể hẹp lại thế nào?',({a,pick})=>{
 let ls=['Núi · A × 2','Núi · B','Sông · A','Sông · C'],rs=['Minh','Ly',['Chưa biết','Minh','Chi'][a]]
 return [pick(['Chưa biết','C thuộc Minh','C thuộc Chi']),join(ls,a===1?rs.slice(0,2):rs,[[0,0],[1,0],[2,1],[3,a===1?0:2]],'Nơi và nhóm','Phụ trách',3),st(['Lượt phiếu',5],['Cặp nơi, nhóm',4],['Người',a===0?'2–3':a===1?'2':'3',sky]),'Một nhóm thêm lời khai không làm tăng số phiếu. Có thể thêm một người hoặc quay về người đã biết.']
})

})();

;(()=>{
const n=96,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function xep(k,a=1){
 return svg(203,note('Mười vé đôi · mỗi ô lớn là một vé')+times(10,i=>{
   let x=34+i%5*101,y=47+Math.floor(i/5)*72
   return box(x,y,81,52,mint,4,.13)+L(x+40,y+3,x+40,y+49,mint,1.4,'3 3')+times(2,j=>dot(x+20+j*40,y+26,8,mint))+(i<k&&a?hot(box(x+57,y+34,35,23,gold,3,.95)+label(x+74,y+51,'+',deep,16)):'')
 }), 'Có mười vé, hai mươi chỗ và '+(a?k:0)+' phiếu nhỏ bổ sung.')
}
covers[n]=()=>xep(3)
m(1,'phu-luc','Thêm giấy vào túi','Mười vé, hai mươi chỗ. Mỗi dấu cộng là một mẩu ghi thêm.',({s})=>{
 let k=s.k??3
 return [range('k','Mẩu ghi thêm',k,0,10),xep(k),st(['Chỗ',20],['Dòng kể cả ghi thêm',20+k]),'Số dòng tăng trong khi số vé và số chỗ đứng yên.']
})
m(2,'chung-tu','Nếu chỉ xem một phần','Đặt số phiếu tìm thấy chữ ký trong 25 phiếu đã kiểm trên tổng 96.',({s})=>{
 let k=s.k??25
 return [range('k','Có chữ ký',k,0,25),lop([['Đã thấy',[k,25-k],[mint,gold]],['Kể cả còn lại',[k,25-k,71],[mint,gold,sub]]],96,'Trong 96 phiếu có 71 chưa kiểm. Màu cam là phần đã biết thiếu chữ ký.'),st(['Ít nhất',k],['Nhiều nhất',k+71],['Chưa xem',71,sub]),'Thanh dưới dài đủ 96. Màu xám chỉ những phiếu còn bỏ ngỏ, chưa được tính là đạt hay trượt.']
})
m(3,'bo-sung','Phép trừ trên báo cáo A','Thay cách phân loại, giữ tổng cố định. Đâu là số in thật?',({a,pick})=>{
 let k=[740,730,750][a]
 return [pick(['Bản in','Bớt mười','Thêm mười']),ban(['Hàng','Số bản ghi','Đọc là'],[['Tổng','20.740','Gồm phần thêm'],['Bổ sung',k,'Nằm trong tổng'],['Phần khác',nf(20740-k),'Tổng trừ thêm']],[[2,1],[3,1]]),st(['Đã phân loại',20740],['Phần khác',nf(20740-k)]),a?'Tình huống giả định. Đổi cách xếp mười dòng trong tổng, không đổi số vật giấy.':'20.000 xuất hiện lần nữa ở hàng mang tên riêng. Hãy đọc cả nhãn.']
},raw(96,784))
m(4,'hai-mau','Chọn mẫu cho 15.279','Hãy chọn trước rồi nhìn số in 73,67%.',({a,pick})=>{
 let b=[20000,20740][a]
 return [pick(['20.000 phần','20.740 dòng']),lop([['Tử và phần dư',[15279,b-15279],[mint,sub]],['Tổng A',[20740],[sky]]],20740,'Cùng tử 15.279 trên '+nf(b)+'.'),st(['Tính lại',so(15279,b,3)],['In trên A','73,67%']),a?'Cùng mẫu với tỷ lệ ở hàng này. Hãy thử lại với tỷ lệ ở hàng điều kiện cặp.':'Số 20.000 có trên tờ A nhưng tỷ lệ với mẫu này xa con số in.']
},raw(96,784))
m(5,'hai-hang','Phần còn thiếu nối về đâu?','Từ 14.528, cộng thêm từng nhóm để trở lại hàng 15.279.',({a,pick})=>{
 let t=[14528,14539,15279][a]
 return [pick(['Cùng bạn','Cộng 11','Cộng tiếp 740']),ban(['Khoản','Số','Cộng dồn'],[['Hai phía','14.528','14.528'],['Lẻ',a?11:'?',a?'14.539':'?'],['Bổ sung',a===2?740:'?',a===2?'15.279':'?']],a,-1),st(['Đã cộng',nf(t)],['Còn thiếu',nf(15279-t)]),['Nếu chỉ lấy nhóm có bạn, còn thiếu 751.','14.539 vẫn chưa về tổng. Tìm tên hàng có đúng số còn thiếu.','Cộng khớp là một quan hệ số học. Danh tính từng dòng vẫn chưa được kiểm.'][a]]
},raw(96,784))
m(6,'noi-trang','Sang trang nhớ mang theo dòng trên','Đặt hai khối cạnh nhau. Thử lấy 20.000 làm mẫu của hàng có vị trí ở cả hai.',({a,pick})=>{
 const t=a?20000:20740,q=a?12537:15279
 return [pick(['Tờ A','Tờ B']),ban(['Tên hàng','Số','Trang'],[['Tổng',nf(t),784],['Nhóm cặp','20.000',a?785:784],['Có vị trí',nf(q),a?785:784]],[[1,1],[2,1]]),st(['Theo tổng',so(q,t,3)],['Theo 20.000',so(q,20000,3)]),a?'Hai hàng trùng số ở B. Một phép chia trên B chưa đủ phân biệt chúng.':'A giúp phân biệt hai mẫu vì hai số khác nhau.']
},raw(96,'784–785'))
m(7,'doi-don-vi','Chia đôi cả tử lẫn mẫu','Lúc nào cùng một tỷ lệ được đọc bằng hai đơn vị?',({a,pick})=>{
 let u=[9828,4914,9828][a],d=a?10000:20000
 return [pick(['Cùng là phần','Cùng là cặp','Thử trộn']),ban(['Vị trí','Số','Đơn vị'],[['Tử',nf(u),a===1?'Cặp':'Phần'],['Mẫu',nf(d),a?'Cặp':'Phần']],[[1,2],[2,2]]),st(['Thương',so(u,d)],['Cùng đơn vị',a===2?'Không':'Có']),a===2?'Đây là thương cố ý trộn đơn vị. Không được báo 98,28% cặp thỏa.':'Giả sử mỗi cặp thỏa góp đúng hai thành phần. Hai cách cùng cho 49,14%.']
},raw(96,785))
m(8,'ba-ve','Cùng ba người, mấy vé được dùng?','Chuyển người giữa hai vé. Chỉ xem số người có đủ nhận ra trạng thái không?',({a,pick})=>{
 let t=a?[1,1,1]:[2,1,0]
 return [pick(['Một vé đủ','Mỗi vé một người']),hon(3,t,'Vé đôi · mỗi dấu chọn là một người'),st(['Người',3],['Vé dùng',2+a],['Cặp lẻ',a?3:1,sky]),a?'Ba vé có người nhưng số ghế có người vẫn là 3/6.':'Hai vé có người, một vé còn nguyên. Ba người chỉ nằm trên hai vé.']
})
m(9,'so-in','Chênh một sau khi nhân ngược','Chọn một hàng, giữ đơn vị phần trăm. Đoán tại sao nhân ngược lại lệch.',({a,pick})=>{
 let p=[11,1055,12537][a],v=[5,527,6269][a]
 return [pick(['A · 11','B · 1.055','B · 12.537']),ban(['Độ chính xác','Phần trăm','Nhân lại'],[['Theo số đếm',so(p,20000,3),nf(p)],['Trên giấy',f(v/100,2)+'%',nf(v*2)]],[[1,2],[2,2]]),st(['Mẫu','20.000'],['Lệch',v*2-p]),'Số in đã rút đến hai chữ số sau dấu phẩy. Nhân lại có thể lệch một, chưa được tự sửa tử số.']
},raw(96,'784–785'))
m(10,'phan-chenh','Bảy trăm bốn mươi có giải thích hết?','Tách mọi dòng bổ sung ở A theo phép so số học. Hai số có bằng nhau chưa?',({a,pick})=>{
 let k=a?14539:15279
 return [pick(['Trước khi tách','Tạm gác 740']),lop([['Tờ A',[14539,a?0:740],[mint,gold]],['Tờ B',[12537],[sky]]],15279,'Hai nhóm có vị trí trên A và B khi '+(a?'tạm gác mọi dòng thêm':'giữ cả hàng rộng')),st(['A',nf(k)],['B','12.537'],['Chênh',nf(k-12537),sky]),a?'Vẫn chênh 2.002. Chưa có căn cứ gọi phần chênh là số sai.':'Chênh 2.742 theo hai hàng rộng. Phần màu cam minh họa phép tách 740.']
},raw(96,'784–785'))

})();

;(()=>{
const n=97,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function rul(a=0,b=0){
 let marks=[46,147,230,327],xx=v=>40+(v-46)*480/281,cs=[mint,gold]
 return svg(198,note(['Bốn mốc theo hình trong sách','Đếm khoảng giữa hai mốc','Viết hai biên, vạch đầu là 0'][a])+
 L(40,85,520,85,line,2)+marks.map((v,i)=>{let x=xx(v);return L(x,56,x,124,sub,1.2,'4 3')+label(x,50,a===2?v-1:v,ink)}).join('')+
 [[46,147],[230,327]].map(([s,t],i)=>{
  let x=xx(s)+6,y=xx(t)-6,h=!!i!==!!b,u=h?x:y,v=h?y:x,c=cs[i];
  return hot(L(u,85,v,85,c,3)+path('M'+(u+(h?12:-12))+' 76 L'+u+' 85 L'+(u+(h?12:-12))+' 94',c,3))+label((x+y)/2,118,t-s,c,15)
 }).join('')+L(40,141,520,141,sky,2)+L(40,135,40,147,sky,2)+L(520,135,520,147,sky,2)+label(280,173,a===1?'281 khoảng · 282 nhãn':a===0?'327 − 46 = 281':'326 − 45 = 281',sky,17),
 'Hai khoảng nhỏ rộng 101 và 97. Hai mốc ngoài cách nhau 281. Đã '+(b?'đảo':'giữ')+' hướng cả hai mũi tên.')
}
covers[n]=()=>rul()
m(1,'in-ve','Chữ xuống hàng, vé còn mấy tấm?','Giữ bốn mẩu thông tin, thu lại chiều rộng tờ giấy.',({a,pick})=>{
 const cells=['MINH','Sáng','Toa 1','Ghế 46'],col=[4,2,1][a],w=120*col
 return [pick(['Bản dài','Gấp đôi','Bản hẹp']),svg(56+4/col*40,box(270-w/2,12,w+20,40*4/col+20,gold,6,.12)+cells.map((t,i)=>th(t,280-w/2+120*(i%col),21+Math.floor(i/col)*40,115,i%2?mint:gold)).join(''),'Bốn thông tin trên một vé có '+(4/col)+' dòng in.'),st(['Dòng in',4/col],['Thông tin',4],['Vé',1,sky]),'Độ rộng giấy làm đổi cách xếp chữ mà không đổi chuyến.']
})
m(2,'ten-tuyen','Ba quyển sổ có cùng số 90','Mở dần các dấu hiệu trùng với sổ X. Có mấy sổ còn phù hợp?',({a,pick})=>[pick(['90 lượt','Thêm tuyến','Thêm lần in']),ban(['Sổ','Khách','Tuyến','Lần in'],['X','Y','Z'].map((k,i)=>[k,90,a?['Hồ','Hồ','Núi'][i]:'?',a===2?[2,5,2][i]:'?']),arr(3-a,i=>[i+1,0])),st(['Sổ phù hợp',3-a],['Mốc cần tìm','90 lượt']),['Ba sổ đều có 90 lượt.','X và Y còn phù hợp với tuyến Hồ.','Chỉ X vừa ở tuyến Hồ vừa có hai lần in.'][a]])
m(3,'nam-ngan','Mười một và phần ghi thêm','Chọn số trường có mặt rồi chỉ ra phần tùy chọn.',({s})=>{
 let k=s.k??14
 return [range('k','Trường có mặt',k,11,16),svg(151,note('Xanh là phần cơ bản · vàng là phần thêm')+times(k,i=>rect(24+i%8*65,45+Math.floor(i/8)*49,58,i+1,i<11?mint:gold)),'Một bản ghi có 11 trường cơ bản và '+(k-11)+' trường thêm.'),st(['Cơ bản',11],['Tùy chọn',k-11]),k===11?'Không có phần thêm vẫn có thể đúng cấu trúc.':'Trường bổ sung chưa chắc là điều đang cần.']
})
m(4,'hai-so','Đầu bảng đổi người','Dùng đường nối để theo Minh ngay cả khi thứ tự thay đổi.',({a,pick})=>[pick(['Giữ thứ tự tới','Theo ghế']),join(['Thu · 1','Minh · 2','Lan · 3'],a?['Minh · 1','Lan · 4','Thu · 5']:['Thu · 5','Minh · 1','Lan · 4'],a?[[0,2],[1,0],[2,1]]:[[0,0],[1,1],[2,2]],'Tên và lượt tới','Tên và ghế',1),st(['Dòng của Minh',a?1:2],['Ghế Minh',1],['Lượt tới',2,sky]),'Vị trí trong bảng có thể di chuyển. Hai đại lượng gắn với Minh giữ nguyên.'])
m(5,'vua-thay','Bao nhiêu kiện có thể hư?','Có tám mươi kiện, đã kiểm mấy kiện thì đều xác nhận nguyên vẹn.',({s})=>{
 let k=s.k??20
 return [range('k','Kiện đã kiểm',k,0,80,5),lop([['Đủ 80 kiện',[k,80-k],[mint,sub]],['Tối đa hư',[80-k],[gold]]],80,'Phần chưa kiểm là '+(80-k)+' kiện.'),st(['Xác nhận hư',0],['Còn để ngỏ',80-k]),k===80?'Bây giờ 80 kiện đã được kiểm.':'Không có ghi nhận hư chưa loại được phần màu xám.']
})
m(6,'lua-chon','Chọn một nơi trong thế hòa','Đổi bản đại diện rồi xem điểm của từng ứng viên.',({a,pick})=>[pick(['Đại diện là Hồ','Đại diện là Núi']),ban(['Nơi','Điểm','Vai trò'],['Hồ','Núi'].map((v,j)=>[v,8,a===j?'Đại diện':'Khả năng khác']),a,-1),st(['Đồng hạng',2],['Đại diện',1]),'Một lựa chọn đã được ghi. Chênh giữa hai điểm vẫn bằng 0.'])
m(7,'mep','Lật mũi tên tại chỗ','Xoay hướng mũi tên xem cột nào thực sự thay đổi.',({a,b,pick,other})=>{
 const x=a?432:128,y=a?128:432
 return [pick(['Qua phải','Qua trái'])+other(['Toa một','Toa hai']),svg(145,note('Biển trong toa '+(b?'hai':'một'))+box(123,54,314,52,b?gold:mint,6,.14)+hot(L(x,80,y,80,ink,2.5)+path('M'+(y+(a?12:-12))+' 69 L'+y+' 80 L'+(y+(a?12:-12))+' 91',ink,3))+label(125,130,4)+label(435,130,9),'Biển từ vạch 4 đến 9, mũi tên qua '+(a?'trái':'phải')),st(['Toa',b+1],['Mép trái',4],['Đầu mũi tên',a?4:9]),'Thay toa đổi địa chỉ. Đổi hướng chỉ đổi đầu mũi tên, mép trái không chạy sang phía kia.']
})
m(8,'chu-so','Biết ghế mà chưa biết toa','Vé có thể thuộc toa một hoặc hai. Nét mờ khiến số ghế còn hai khả năng 46 và 48.',({a,b,pick,other})=>{
 const duong=!a||!b
 return [pick(['Nét mờ','Rõ số 46'])+other(['Chưa rõ toa','Biết toa một']),svg(183,note('Các địa chỉ còn phù hợp')+times(4,i=>{
 let q=i%2,d=i>1,show=(!b||!d)&&(!a||!q)
 return rect(26+263*q,51+d*61,242,'Toa '+(d?2:1)+' · '+(q?48:46)+(show?' · có thể':' · loại'),show?gold:sub)
 }),'Còn '+(2-a)*(2-b)+' địa chỉ.'),st(['Toa',2-b],['Số ghế',2-a],['Địa chỉ',(2-a)*(2-b)]),duong?'Chỉ một trong hai loại thông tin chưa đủ thì địa chỉ vẫn chưa duy nhất.':'Hai dấu vết cùng phân biệt được một địa chỉ trong bốn.']
})
m(9,'ve-doi','Ghế đi cùng và chuyến đi','Nếu không biết chuyến, ai còn có thể là bạn của Ly?',({a,pick})=>[pick(['Chỉ đối ghế','Thêm chuyến']),ban(['Tên','Chuyến','Ghế','Bạn'],['Ly','Minh','An'].map((k,i)=>[k,a?(i===2?'Chiều':'Sáng'):'?',i?9:4,i?4:9]),a?[[1,1],[2,1]]:[[2,2],[3,2]]),st(['Khớp ghế',2],['Còn xét',2-a]),a?'An đi buổi chiều, chỉ Minh khớp chuyến.':'Minh và An đều khai ghế 9, đi cùng ghế 4.'])
m(10,'bon-vach','Bốn vạch và khoảng ngoài','Thử đổi tên vạch, đổi hướng rồi đọc lại hiệu hai đầu.',({a,b,pick,other})=>[pick(['Theo sách','Đếm vạch','Gốc 0'])+other(['Giữ hướng','Đảo hướng']),rul(a,b),st(['Khoảng',281],['Số vạch kể hai đầu',282]),'Mũi tên đổi hướng không kéo các vạch đi theo. '+(a===2?'Cả hai mốc giảm một nên hiệu không đổi.':'Mỗi hai vạch nguyên liền nhau tạo một khoảng.')],raw(97,'798–799'))
m(11,'doi-diem','Điểm có đi đúng tranh?','Đổi thứ tự treo rồi quyết định có mang điểm theo tranh.',({a,pick})=>[pick(['Bản đầu','Đảo riêng tranh','Đảo cả cặp']),ban(['Tranh','Được chấm','Trên tường'],(a?['C','B','A']:['A','B','C']).map((v,i)=>[v,({A:7,B:9,C:8})[v],(a===2?[8,9,7]:[7,9,8])[i]]),a===1?[[1,2],[3,2]]:[[2,1],[2,2]]),st(['Trung bình',8],['Sai người',a===1?2:0]),a===1?'C nhận 7 còn A nhận 8. Cộng cả ba chưa cho thấy ai nhận sai.':'Tên và điểm còn đi cùng nhau.'])
m(12,'chu-kt','KT nghĩa là gì ở đây?','Mở từng phần ghi chú trước khi kết luận đã đạt.',({a,pick})=>[pick(['Không rõ','Sổ lớp','Sổ bán hàng']),stage(['Nhãn','Nơi cấp','Nghĩa'],a?2:0,['KT',['?','Lớp','Quầy'][a],['?','Đã kiểm tra','Khách trường'][a]]),st(['Nơi đã biết',a?'Có':'Chưa'],['Chắc đã đạt','Chưa']),a===1?'Đã kiểm chưa cho kết quả của lần kiểm.':'Thấy cùng chữ chưa đủ mang nghĩa của nơi này sang nơi khác.'])

})();

;(()=>{
const n=98,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function cud(a=0){
 let ds=[['Bản A',14480,20000],['Thử đổi tử',15216,20000],['Bản B',15216,20740]]
 return svg(207,note('Tỉ lệ của phần tô trên chiều dài mỗi thanh')+ds.map(([k,v,t],i)=>{
   const x=126,y=60+55*i,c=i===a?gold:(i===1?sky:mint),w=308*t/20740,d=w*v/t
   return tx(109,y+5,k,c,15,'end')+box(x,y-16,w,32,c,3,.18)+hot(box(x,y-16,d,32,c,3,.85),'do')+label(x+d/2,y+5,nf(v),deep,15)+label(x+d+(w-d)/2,y+5,nf(t),ink,14)+label(490,y+6,so(v,t,2),c,16)
 }).join('')+tx(280,203,'Số ở phần nhạt ghi tổng của cả thanh',sub,14,'middle'), 'Từ 14.480 trên 20.000 qua phép thử 15.216 trên 20.000 tới 15.216 trên 20.740.')
}
covers[n]=()=>cud(2)
m(1,'chu-the','Đổi giấy, đổi người?','Thử cấp thêm một thẻ thay thế cho Lan hoặc cho bạn khác.',({a,pick})=>{
 let ai=a===2?'Vân':'Lan'
 return [pick(['Hai thẻ đầu','Lan đổi thẻ','Vân làm thẻ']),svg(166,note('Mỗi hình là một lần cấp thẻ')+the(42,55,'Lan',mint,'Ban đầu')+the(215,55,'Minh',sky,'Ban đầu')+(a?hot(the(387,55,ai,a===2?gold:mint,a===2?'Cấp mới':'Cấp lại')):''),'Hai thẻ đầu của Lan và Minh.'+(a?' Một thẻ nữa của '+ai+'.':'')),st(['Lượt cấp',a?3:2],['Người',a===2?3:2]),['Hai người, mỗi người một lượt.','Có ba lần cấp nhưng chỉ hai người.','Tổng ba lượt y hệt phương án cấp lại. Số người đã tăng.'][a]]
})
m(2,'chi-tiet','Thay đúng một mã','Điều nào vẫn giữ nguyên khi tên cuối thay đổi?',({a,pick})=>{
 let t=a?'C':'B'
 return [pick(['Bản đầu','Đổi người cuối']),ban(['Bản','Vị trí 1','Vị trí 2','Vị trí 3'],[['Trước','A','A','B'],['Đang xem','A','A',t]],[[1,3],[2,3]]),st(['Số dòng',3],['Mã khác nhau',2],['Tập mã','A, '+t,sky]),a?'Hai số kiểm đầu đều khớp, tập mã lại khác.':'Hai bản đang giống nhau ở cả ba vị trí.']
})
m(3,'mot-goc','Cùng một cột, hai cửa sổ','Giữ nguyên cột ở giữa, đổi phạm vi gần mép trang.',({a,pick})=>{
 let l=[210,140,14][a],len=560-2*l
 return [pick(['Khung hẹp','Khung giữa','Khung rộng']),svg(158,note('Hình tự vẽ · cột giữa luôn rộng 42 đơn vị')+hot(box(l,43,len,98,sky,6,.18),'do')+times(6,i=>box(259,50+15*i,42,10,i%2?gold:mint,2,.89)),'Trong khung rộng '+len+' đơn vị, cột giữa rộng 42.'),st(['Bề rộng khung',len],['Phần ngang của cột',so(42,len,1)]),'Nới khung làm phần tương đối của cột nhỏ lại. Không có hàng nào trong cột mất đi.']
})
m(4,'chai','Có ghế nào đang trống?','Mở dần sáu ghế để thử câu “tất cả đều có người”.',({s})=>{
 let k=s.k??2
 return [range('k','Ghế đã xem',k,0,6),svg(158,note('Dấu chấm là có người · dấu hỏi là chưa thấy')+times(6,i=>{
 let x=21+87*i,c=i>=k?sub:i===4?gold:mint
 return box(x,48,79,80,c,9,.16)+label(x+39,71,'Ghế '+(i+1),c,15)+(i<k&&i!==4?dot(x+39,102,9,c):label(x+39,109,i<k?'Trống':'?',c))
 }),'Đã thấy '+k+' ghế. '+(k>4?'Ghế năm trống.':'Chưa có bằng chứng về ghế trống.')),st(['Chưa biết',6-k],['Phản ví dụ',k>4?'Ghế 5':'Chưa thấy']),k>4?'Một ghế trống đủ bác phát biểu về cả sáu ghế.':'Phần đã xem chưa cho phép xác nhận câu nói.']
})
m(5,'mau-va-co','Một màu chiếm nhiều chỗ hơn','Giữ số vạch, chỉ thay chiều dài. Hãy dự đoán mảng màu nào sẽ lớn hơn.',({s})=>{
 let k=s.k??6
 return [range('k','Độ dài mỗi vạch cam',k,1,9),svg(208,note('Vạch ngang cùng bề dày · mỗi vạch xanh dài 4')+times(4,i=>[0,1].map(j=>hot(box(72+16*(i%3),46+40*i+j*17,(j?4:k)*43,12,j?sky:gold,2,.84),'do')).join('')),'Bốn vạch mỗi màu. Tổng chiều dài cam '+4*k+', xanh 16.'),st(['Vạch mỗi màu',4],['Độ dài cam',k*4],['Độ dài xanh',16,sky]),k===4?'Hai màu đang có cùng độ dài và số vạch.':'Diện tích chênh do độ dài. Vẫn bốn vạch mỗi màu.']
})
m(6,'lam-tron','Đọc cùng một tỉ lệ ở hai độ chính xác','Giữ tử 15.279 và thử hai số in trên báo cáo.',({a,pick})=>{
 let k=a?20000:20740
 return [pick(['Tổng 20.740','Tổng 20.000']),ban(['Bảng','Đã in','Tính thử'],[['A','73,67%',so(15279,k,2)],['B','73,6692%',so(15279,k,4)]],[[1,2],[2,2]]),st(['Tử','15.279'],['Mẫu',nf(k)],['Trùng cả hai',a?'Không':'Có',sky]),a?'Cùng ví dụ có số 20.000, nhưng không khớp hàng đang xét.':'Hai số in cùng tương thích với phép chia này.']
},raw(n,'808–809'))
m(7,'tu-va-mau','Đổi từng số, giải thích hiệu','Đi qua hàng thử rồi sang B. Những chênh lệch này dùng điểm phần trăm.',({a,pick})=>{
 let p=[72.4,76.08,100*15216/20740][a]
 return [pick(['A','Chỉ đổi tử','Đổi cả hai']),cud(a),st(['Kết quả',f(p,4)+'%'],['Chênh với A',f(p-72.4,4)+' điểm']),['Bắt đầu với 14.480 trên 20.000.','Phép thử tạm giữ mẫu. Tăng 736 ở tử làm tăng 3,68 điểm phần trăm.','Mẫu tăng thêm 740 làm mức chênh chỉ còn gần một điểm.'][a]]
},raw(n,'808–809'))
m(8,'chan','Sáu dấu chia vào bốn vé đôi','Có một vé không dùng khác gì có hai vé chỉ dùng một chỗ?',({a,pick})=>{
 let q=a?[2,2,1,1]:[2,2,2,0]
 return [pick(['Ba vé đủ','Hai vé đủ']),hon(4,q,'Sáu người, bốn vé đôi'),st(['Vé đủ',3-a],['Vé lẻ',a*2],['Người',6,sky]),'Số người chẵn trong cả hai cách bố trí. Đếm từng vé mới nhận ra điều khác.']
})
m(9,'loi','Còn ghế dù đã phát 80 vé','Giữ nguyên điều quan sát, đổi một giả thiết.',({a,pick})=>{
 let t=a?80:81,k=a?79:80
 return [pick(['Kê thêm ghế','Trùng số ghế']),ban(['Đại lượng','Giả định cũ','Giải thích thử'],[['Sức chứa',80,t],['Ghế có vé',80,k],['Ghế trống',0,t-k]],[[a+1,2],[3,2]]),st(['Vé phát',80],['Còn trống',t-k]),a?'Hai vé chung một ghế khiến chỉ 79 ghế có vé.':'Phòng thực tế có 81 ghế dù sơ đồ cũ ghi 80.']
})
m(10,'nhan-cua','Người đối diện nhìn cửa nào?','Đổi số người ở cửa cuối. So cùng số và so cùng vị trí thật.',({s})=>{
 let k=s.k??2
 return [range('k','Người ở cửa phải trong phòng',k,0,9),ban(['Cách ghi','Cửa 1','Cửa 2','Cửa 3'],[['Trong',2,5,k],['Ngoài',k,5,2]],[[1,1],[2,3]]),st(['Tổng mỗi sổ',7+k],['Lệch nhãn 1',Math.abs(k-2)]),k===2?'Hai đầu như nhau nên phép kiểm yếu chưa phát hiện việc đổi thứ tự.':'Hai ô sáng chỉ cùng cửa thật. Đừng ghép chỉ theo con số trên đầu cột.']
})
m(11,'loai-phu','Bổ sung góc nhìn hay cách đọc?','Giữ mặt trước, lần lượt bổ sung một tờ và hai tờ.',({a,pick})=>{
 let u=a!==1,v=a!==0
 return [pick(['Thêm mặt sau','Đọc khác','Cả hai']),svg(159,note('Một hiện vật · chữ A ở mặt trước, chữ B ở mặt sau')+the(31,53,'Chữ A',mint,'Cách đọc 1')+(v?the(215,53,'Chữ A',gold,'Cách đọc 2'):'')+(u?the(400,53,'Chữ B',sky,'Mặt sau'):''),'Có '+(1+Number(u))+' mặt và '+(1+Number(v))+' cách đọc chữ A.'),st(['Phiếu',1+Number(u)+Number(v)],['Mặt',1+Number(u)],['Cách đọc A',1+Number(v),sky]),'Mỗi phiếu thêm làm tăng đúng một trong hai số cuối, không làm tăng số hiện vật.']
})
m(12,'dai-dien','Cùng bộ ảnh, hai tiêu chí','Liệu tấm đầu tiên có luôn nét nhất trong thang điểm giả định?',({a,pick})=>{
 let j=[0,2,1][a]
 return [pick(['Chụp trước','Nét nhất','Vừa bìa']),ban(['Mã','Thứ tự','Độ nét / 10','Vừa bìa'],[['A',1,6,'Không'],['B',2,8,'Có'],['C',3,9,'Không']],j,-1),st(['Đại diện','ABC'[j]],['Độ nét',[6,8,9][j]]),'Ba quy tắc có thể trao cùng một danh hiệu cho ba tấm khác nhau. Nhãn đại diện chưa nêu quy tắc.']
})

})();

;(()=>{
const n=99,m=(...z)=>M(n,...z),{stage,grid,join,rect,strip,pad}=Hv,{ban,lop,hon,the,truc,so,th,hot,label,tone}=Xem;
function tg(k){
 let a=4+k-1,b=10+(k-1)/2
 return [a,b,svg(195,note('Chờ đủ '+k+' cuốn · mỗi chấm là một lần giao')+
  [a,b].map((q,j)=>{
    let c=j?mint:gold,y=75+j*57,pos=v=>86+397*v/96;
    return tx(57,y+6,j?'B':'A',c,17,'end')+L(86,y,483,y,line,1)+L(86,y,pos(j?10:4),y,c,2,'3 3')+times(k,i=>dot(pos(j?10+i/2:4+i),y,1.6,c))+
    hot(dot(pos(q),y,7,c))+label(519,y+6,f(q,1),c,16)
  }).join('')+times(5,i=>small(86+i*397/4,174,i*24))+tx(518,174,'phút',sub,14,'middle'),'Cuốn thứ '+k+' giao lúc '+a+' phút ở A và '+b+' phút ở B.')]
}
covers[n]=()=>tg(90)[2]
m(1,'dau-tien','Tờ quảng cáo đầu tiên trong hồ sơ','Bổ sung một giấy cũ. Điều gì sẽ đổi?',({a,pick})=>{
 return [pick(['Ba giấy','Thêm tờ cũ']),ban(['Năm','Tài liệu','In nổi'],[['2021','Hóa đơn','Chưa nhắc'],['2022',a?'Bảng tin':'Chưa có',a?'Có nhắc':'?'],['2023','Tờ rơi','Có nhắc'],['2024','Đơn hàng','Chưa nhắc']],[[a?2:3,2]]),st(['Nhắc sớm nhất',2023-a],['Bắt đầu','Chưa rõ']),'Tìm thấy bằng chứng sớm hơn chỉ dời mốc đã biết. Dịch vụ có thể có từ trước cả hai giấy này.']
})
m(2,'bia','Hai hóa đơn cùng số tiền','Bìa được tính theo trang hay tính riêng? Thử đổi giá bìa của B.',({s})=>{
 let b=s.b??500
 return [range('b','Bìa ở B (đồng)',b,0,1000,100),ban(['Nơi','Trang','Bìa riêng','Tổng'],[['A',41,0,'20.500'],['B',40,nf(b),nf(20000+b)]],[[1,1],[2,1]]),st(['Giá trang',500],['B trừ A',nf(b-500)+' đồng']),b===500?'Hai tổng tiền khớp dù số trang được tính khác nhau.':'Đổi một mức giá làm lộ cách tính khác nhau. Số trang của cả hai giữ nguyên.']
})
m(3,'lan-giao','Đợi đủ bao nhiêu bản?','Xét cuốn thứ 1, 13, 14 rồi 90. Hai lịch bắt đầu chậm nhanh khác nhau.',({s})=>{
 let k=s.k??13,[u,v,q]=tg(k)
 return [range('k','Chờ đủ số cuốn',k,1,90),q,st(['Khoảng sau bản đầu',k-1],['Sớm hơn',u===v?'Cùng lúc':u<v?'A':'B']),u===v?'Mười hai khoảng ngắn hơn vừa đủ bù sáu phút xuất phát trễ.':'Chênh '+f(Math.abs(u-v),1)+' phút. Nét đứt ghi thời gian chờ bản đầu. Trục dưới là phút tính từ lúc nhận đơn.']
})
m(4,'doi-cho','Cùng trung bình và trung vị','Chọn từng bộ số. Nơi nào có lượt vượt hạn 32 phút?',({a,pick})=>{
 let vs=[[6,6,30],[1,6,35],[6,6,60]][a]
 return [pick(['Gốc','Giữ tổng','Kéo dài']),truc(vs.map((x,i)=>['Lượt '+(i+1),[x],x>32?gold:mint]),60,'Dấu cam là lượt đợi quá 32 phút','phút',6),st(['Trung bình',sum(vs)/3],['Trung vị',6],['Quá 32',+(vs[2]>32),sky]),'Hai bộ đầu cùng có tổng 42 phút và trung vị sáu phút. Chỉ một trong hai có lượt chậm hơn hạn.']
})
m(5,'khoi-luong','Cận trên khi có tấm lót','Với chín hộp, phân biệt một khả năng vượt với điều chắc chắn vượt.',({s})=>{
 let k=s.k??9,l=1.95*k+.3,h=2.05*k+.3
 return [range('k','Số hộp',k,6,11),truc([['Nhẹ nhất',[l],mint],['Giới hạn',[18],sky],['Nặng nhất',[h],gold]],24,'Số kilôgam gồm cả 0,30 kg lót','kg',6),st(['Nhẹ nhất',f(l,2)],['Nặng nhất',f(h,2)]),h<=18?'Cận trên không vượt 18 kg.':l>18?'Ngay cả cận dưới cũng vượt 18 kg.':'Khoảng đi qua 18 kg. Cần biết số cân cụ thể của chuyến.']
})
m(6,'tam-anh','Tám ảnh của mấy cuốn?','Từ hai tới tám ảnh đầu cùng chụp cuốn A. Các ảnh khác mỗi ảnh một cuốn mới.',({s})=>{
 let k=s.k??6
 return [range('k','Số góc chụp cuốn A',k,2,8),svg(149,note('Chữ ở giữa là mã cuốn · tám khung là tám ảnh')+times(8,i=>{
  let x=26+i*64,c=i<k?mint:gold
  return box(x,49,55,75,c,3,.18)+box(x+5,54,45,46,c,2,.15)+label(x+27,84,i<k?'A':'BCDEFGH'[i-k],c,19)+small(x+27,118,'Ảnh '+(i+1))
 }),'Tám ảnh thuộc '+(9-k)+' cuốn khác nhau.'),st(['Ảnh',8],['Cuốn khác nhau',9-k]),'Có một cuốn được chụp '+k+' lần. Cộng thêm '+(8-k)+' cuốn, mỗi cuốn chỉ có một ảnh.']
})
m(7,'hai-trong-so','Cùng cơ cấu và khác cơ cấu','Mỗi nơi có 100 đơn. Chọn dùng sổ cũ hoặc đặt cùng số đơn mẫu để so.',({a,pick,s})=>{
 let k=s.k??50,p=a?k:10,q=a?k:90,x=60+p/5,y=50+q/5
 return [pick(['Sổ đã giao','Cùng cơ cấu'])+(a?range('k','Đơn mẫu mỗi nơi',k,0,100,5):''),lop([['A · tổng',[p,100-p],[sky,sub]],['A · đúng hẹn',[.8*p,.6*(100-p)],[sky,mint]],['B · tổng',[q,100-q],[sky,sub]],['B · đúng hẹn',[.7*q,.5*(100-q)],[sky,mint]]],100,'Đơn mẫu nằm bên trái. A đạt '+x+' và B đạt '+y+' trên 100 đơn.'),st(['Đơn mẫu A',p],['Đơn mẫu B',q],['A trừ B',f(x-y,1)+' điểm',sky]),(a?'Cùng cơ cấu, A luôn cao hơn đúng mười điểm phần trăm.':'Cơ cấu khác nhau, B hơn sáu điểm phần trăm.')+' Phần bên trái của thanh là đơn mẫu. Phần còn lại là đơn đóng bìa.']
})
m(8,'hai-don','Tin nhắn bỏ phần giây','Chỉ thay thời điểm của K18. Khi nào 08 giờ 35 chỉ còn một ứng viên?',({a,pick})=>{
 let b=a?'08 giờ 36':'08 giờ 35'
 return [pick(['Cùng phút','Sang phút mới']),ban(['Mã','Bản chi tiết','Bản ngắn'],[['K17','08 giờ 35 phút 04 giây','08 giờ 35'],['K18',b+' phút 49 giây',b]],a?[[1,2]]:[[1,2],[2,2]],0,[91,266,167]),st(['Tin ghi','08 giờ 35'],['Ứng viên',2-a]),a?'Trong hai mã đang xét chỉ K17 hợp phần phút.':'K17 và K18 cùng khớp bản ngắn.']
})
m(9,'tap-nao','Tập nào có phụ lục ảnh?','Tách hai câu hỏi có ít nhất một tập và có ở tất cả.',({s})=>{
 let k=s.k??1
 return [range('k','Tập có ảnh',k,0,3),svg(167,note('Mỗi tấm là một tập · điểm màu là phụ lục')+times(3,i=>the(32+182*i,50,'Tập '+(i+1),i<k?mint:sub,i<k?'Có ảnh':'Không có')+(i<k?dot(145+182*i,119,4,gold):'')),k+' trong ba tập có ảnh.'),st(['Ít nhất một',k?'Có':'Không'],['Đủ ba',k===3?'Có':'Không']),k===1||k===2?'Chỉ lời giới thiệu ở cấp cả bộ phù hợp.':'Cả hai câu hỏi đang cho cùng câu trả lời. Thử một hoặc hai tập.']
})

})();
return {all,render,covers};
})();
window.Art={cover,render};
})();
