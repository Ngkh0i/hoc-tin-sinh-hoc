/* Hình đợt A. Mọi đồ thị được tạo từ số và trạng thái đọc. */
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
function helix(x0,x1,y,h,period,k=1){
 const up=(x,s=1)=>y+s*h*Math.sin((x-x0)*Math.PI/period);
 let rib='',over='';
 for(let x=x0;x<=x1;x+=8){
   let t=Math.cos((x-x0)*Math.PI/period);
   rib+=L(x,up(x),x,up(x,-1),line,1.1)+dot(x,up(x),k*(1.7+t*.6),gold)+dot(x,up(x,-1),k*(1.7-t*.6),mint);
 }
 for(let s of [-1,1])for(let j=-2;j<=2;j++){
   let d='M'+x0+' '+(y+j*k*1.9);
   for(let x=x0+1;x<=x1;x+=2)d+=' L'+x+' '+(up(x,s)+j*k*1.9).toFixed(1);
   over+=path(d,s===1?gold:mint,j===0?1.5*k:.52*k)
 }
 return rib+over
}
const wire=(pts,c)=>path(pts,c,1.8);
function cover(n){
 let text='';
 if(!n){
    text+=times(9,j=>L(15,40+24*j,535,40+24*j,line,.6,'2 8'));
    text+=times(9,j=>L(60+55*j,24,60+55*j,237,line,.65,'2 8'));
    text+=box(30,82,496,105,deep,4,.8)+helix(42,517,134,45,95,1.5);
    const nodes=[[109,63,65,32,'05'],[231,187,186,224,'19'],[325,71,378,34,'24'],[466,190,487,229,'25']];
    return svg(263,text+nodes.map(([x,y,a,b,title],i)=>wire(`M${x} ${y}L${a} ${b}h${a>x?11:-11}`,i%2?mint:gold)+dot(x,y,4,i%2?mint:gold)+tx(a+(a>x?20:-20),b+6,title,i%2?mint:gold,18,a>x?'start':'end',700)).join(''),'Bốn chương 05, 19, 24 và 25 quanh đường xoắn kép minh họa.')
 }
 if(n===5){
    text+=helix(114,509,49,21,80)+tx(12,55,'DNA',gold,18,'start',600);
    text+=tx(12,132,'RNA',mint,18,'start',600)+times(3,j=>box(116+141*j,108,116,32,j===1?mint:gold,5,.85)+tx(174+141*j,130,['I','II','III'][j],deep,15,'middle',700));
    text+=tx(12,216,'Protein',ink,18,'start',600);
    let p=Array.from({length:33},(_,i)=>[111+i*12,208+Math.sin(i*.7)*14+Math.cos(i*.42)*7])
    text+=wire('M'+p.map(t=>t.join(' ')).join('L'),gold)+p.map(([x,y],j)=>dot(x,y,5,j%3===1?gold:mint)).join('');
    return svg(252,text,'DNA, bản tin và chuỗi amino acid là ba đối tượng khác nhau. Sơ đồ không cùng tỉ lệ.')
 }
 if(n===19){
    text+=tx(15,34,'/lop',gold,21,'start',700)+wire('M41 48V192H103 M41 87H103',sub)
    for(let i=0;i<2;i++){
        let y=87+105*i,c=i?mint:gold;
        text+=dot(41,y,5,c)+box(103,y-22,51,44,c,6,.17)+tx(128,y+7,i?'B':'A',c,21,'middle',700)+L(159,y,199,y,sub,1.5)+tx(214,y+6,'diem.csv',ink,21,'start',600)+tx(388,y+6,'2 đạt',c,19)+tx(349,y+37,i?'B01     B03':'A01     A02',sub,15);
    }
    return svg(246,text,'A và B đều có một tệp cùng tên và hai học sinh đạt, nhưng mã khác nhau.',464)
 }
 if(n===24){
    text+=tx(20,25,'Điểm đo',sub,16,'start')+tx(483,25,'TP53',gold,16,'start',700);
    for(let k=0;k<5;k++)text+=L(70+105*k,46,70+105*k,189,line,1,'3 5')+tx(70+105*k,212,nf(500*k),sub,15);
    for(let [key,y,v,c] of [['C',85,[1887.7,8.1,1799.6],gold],['P',156,[800.2,785.3,800.4],mint]]){
        text+=tx(20,y+7,key,c,20,'start',700)+L(63,y,500,y,line,1)+v.map((x,j)=>dot(70+x*.21,y+(key==='P'?[-9,1,11][j]:0),7,c)).join('');
    }
    text+=path('M73 73V50H120',gold,1.2)+tx(129,55,'C2 = 8,1',gold,16,'start',700);
    return svg(231,text,'Hàng TP53. C có hai điểm gần 1.800 và một điểm 8,1. P có ba điểm gần 800.')
 }
 return svg(235,grid(60,39,0,16)+tx(304,65,'24 / 32',gold,30,'start',700)+tx(304,95,'Đỗ trong nhóm dự',sub,17,'start')+L(304,117,531,117)+tx(304,163,'24 / 60',mint,30,'start',700)+tx(304,193,'Dự trong số đỗ',sub,17,'start'),'100 chấm tượng trưng cho 100 người. 24 người trong cả hai nhóm.')
}
function grid(x,y,sel,size){
 let active=i=>sel===0||sel===3||sel===1&&i<32||sel===2&&(i<24||i>=32&&i<68);
 return times(100,i=>`<g opacity="${active(i)?1:.16}">${dot(x+(i%10)*size,y+Math.floor(i/10)*size,size*.33,i<24?gold:(i<32?mint:i<68?'var(--sky)':sub))}</g>`)
}
const seg=(key,opts,val,al='Chọn một tình huống')=>`<div class="seg" role="group" aria-label="${safe(al)}">${opts.map((name,i)=>`<button data-v="${key}" data-n="${i}" aria-pressed="${i===val}">${name}</button>`).join('')}</div>`;
const range=(key,label,num,lo,hi,step=1,unit='')=>`<label class="slider"><span>${label}<b>${nf(num,4)}${unit}</b></span><input type="range" data-s="${key}" aria-label="${label}" value="${num}" min="${lo}" max="${hi}" step="${step}"></label>`;
const stat=(...arr)=>`<div class="metrics">${arr.map(([k,v,c])=>`<div><small>${k}</small><b style="color:${c||ink}">${v}</b></div>`).join('')}</div>`;
const table=(rows,lit=[])=>`<div class="scroll"><table>${rows.map((row,i)=>`<tr>${row.map((a,j)=>{let t=i?'td':'th';return `<${t} class="${lit.includes(i+','+j)?'lit':''}">${a}</${t}>`}).join('')}</tr>`).join('')}</table></div>`;
const pre=t=>`<pre class="sim">${safe(t)}</pre>`;
const arrow=(x,x2,y,c,w=3)=>L(x,y,x2,y,c,w)+path(`M${x2-Math.sign(x2-x)*10} ${y-6}L${x2} ${y}L${x2-Math.sign(x2-x)*10} ${y+6}`,c,w);
function render(id,s){
 if(/^s\d+$/.test(id))return window.Stats.renderLab(+id.slice(1),s)
 let a=s.a??0,b=s.b??0,title='',inner='',note='',src='BioAtlas · hình tự dựng',t='',n;
 switch(id){
 case 'letters':{
  title='Cùng một vị trí, biết được đến đâu?'
  let labels=['C','Y','R','N'], vals=['C','CT','AG','ACGT'];
  inner=seg('a',labels,a)+svg(140,tx(57,85,labels[a],gold,43,'middle',700)+L(92,70,491,70,line,1)+times(4,j=>{
   let ch='ACGT'[j],on=vals[a].includes(ch),x=218+91*j;
   return box(x-36,43,72,54,on?mint:deep,7)+tx(x,77,ch,on?deep:sub,22,'middle',700)+tx(x,120,on?'có thể':'—',on?mint:sub,14)
  }),'Ký hiệu '+labels[a]+' cho phép '+vals[a].split('').join(', '))
  note=['C chỉ cytosine trong bảng chữ DNA.','Y để ngỏ C và T. Không có tỉ lệ kèm theo.','R để ngỏ A và G.','N chưa phân biệt bốn loại base ở vị trí đang đọc.'][a];break
 }
 case 'arrow':{
  title='Đổi góc nhìn, giữ nguyên hai đầu'
  for(let j=0;j<2;j++){
   let y=50+j*85,c=(j+a)%2?mint:gold,back=j===1;
   t+=arrow(back?495:65,back?65:495,y,c,4)+tx(34,y+6,back?'3′':'5′',c,22)+tx(526,y+6,back?'5′':'3′',c,22)+tx(280,y-18,(j+a)%2?'Mạch xanh':'Mạch cam',c);
  }
  inner=seg('a',['Ban đầu','Xoay nửa vòng'],a)+svg(164,times(18,j=>L(84+23*j,61,84+23*j,123,line,2))+t,'Hai mạch ngược chiều. Mạch cam có đầu 5 phẩy ở bên '+(a?'phải':'trái'))
  note='Đầu 5′ của mạch cam đang ở '+(a?'bên phải, phía dưới.':'bên trái, phía trên.')+' Đầu 5′ của mạch xanh ở phía đối diện.';break
 }
 case 'reference':{
  title='Đổi bản tin, giữ nguyên trục tham chiếu'
  t=arrow(40,515,56,sub,1.5)+tx(280,30,'Chiều tăng tọa độ',sub)+arrow(65,240,112,a?line:gold)+arrow(493,310,112,a?mint:line)+tx(150,146,'Bản X',a?sub:gold)+tx(405,146,'Bản Y',a?mint:sub)
  inner=seg('a',['X','Y'],a)+svg(174,t,'X cùng chiều trục tham chiếu, Y ngược chiều trục.');
  note=a?'Y đi ngược chiều tọa độ tăng. Dấu trên bản đồ vẫn không đổi.':'X đi cùng chiều tọa độ tăng. Đổi sang Y rồi nhìn mũi tên trên cùng.';break
 }
 case 'blank':{
  title='Một khoảng trống có mấy cách đọc?';n=s.n??2;
  inner=seg('a',['Chưa ghi','Đã đếm, bằng 0','Đếm được 4'],a)+table([['Danh mục','Tầng 1','Tầng 2','Cộng hai tầng'],['Đầu sách',300,['?','0','4'][a],['Chưa rõ',300,304][a]]],['1,2'])
  note=['300 mới là số tầng một. Tầng hai chưa có dữ kiện.','Khi đã đếm đầy đủ, 300 + 0 là hợp lệ.','Tổng là 304. Phạm vi bây giờ gồm cả tầng hai.'][a];break
 }
 case 'scale':{
  title='Đặt hai độ dài lên cùng thước'
  n=s.n??120;
  t=times(2,j=>tx(14,45+j*68,j?'3 Gb':nf(n)+' Mb',j?mint:gold,16,'start')+box(108,24+j*68,420,28,deep)+box(108,24+j*68,420*(j?1:n/3000),28,j?mint:gold));
  inner=svg(141,t,'Một thước dài 3000 Mb, thước còn lại dài '+n+' Mb')+range('n','Độ dài thứ nhất',n,60,3000,60,' Mb')+stat(['Cùng đơn vị','3.000 Mb'],['Tỉ số độ dài',nf(3000/n)+' lần',mint])
  note='Giữ chiều dài thứ hai cố định. Số gen chưa xuất hiện trong phép tính.';break
 }
 case 'splice':{
  title='Giữ phần chung, thay thành phần';n=s.n??15;
  for(let j=0;j<2;j++){
   let y=50+92*j;
   t+=tx(8,y+5,j?'Ngắn':'Dài',sub,16,'start')+L(116,y,422,y,sub,1.3)+[0,1,2].map(k=>j&&k===1?'':box(100+k*119,y-16,87,32,k===1?mint:gold)+tx(143+k*119,y+6,['I','II','III'][k],deep,17,'middle',700)).join('')+tx(528,y+6,(j?20-n:n)+' bản',ink,18,'end',600)
  }
  inner=svg(190,t,'Có '+n+' bản dài và '+(20-n)+' bản ngắn, exon II chỉ có trên bản dài.')+range('n','Số bản dài',n,0,20)+stat(['Có phần I',20],['Có phần II',n,mint],['Có phần III',20])
  note='Các khối là exon, đường nối để đọc thứ tự. Phần I có trên cả hai dạng. Tỉ lệ có II là '+nf(100*n/20)+'%.';break
 }
 case 'balance':{
  title='Kiểm kê cùng hai đầu'
  n=s.n??3;let m=s.m??3,v=8+n-m;
  inner=svg(149,tx(52,33,'Đầu',sub)+tx(214,33,'Thêm',mint)+tx(350,33,'Mất',red)+tx(500,33,'Cuối',sub)+[8,n,m,v].map((r,k)=>{
   let x=[52,214,350,500][k],c=[gold,mint,red,gold][k];return times(r,j=>dot(x-31.5+21*(j%4),54+19*Math.floor(j/4),6,c))+tx(x,139,r,c,18,'middle',650)
  }).join('')+tx(134,75,'+',mint,23)+tx(280,75,'−',red,23)+tx(420,75,'=',ink,23),'Từ 8, thêm '+n+', mất '+m+', còn '+v)+range('n','Số thêm',n,0,8)+range('m','Số mất',m,0,8);
  note=v===8?'Cùng kết quả 8. Hãy tìm thêm một cách khác để giữ tổng ấy.':'Cuối kỳ '+(v>8?'cao':'thấp')+' hơn đầu kỳ '+Math.abs(8-v)+'. Đổi hai thanh để đưa về 8.';break
 }
 case 'region':{
  title='Ba tầng trong một sơ đồ vùng'
  let labels=['Vùng điều hòa','UTR','Phần mã hóa']
  t=times(3,j=>tx(10,42+j*60,['DNA','mRNA','Chuỗi'][j],sub,16,'start')+L(140,36+j*60,515,36+j*60,line,2));
  for(let [j,x,w,k] of [[0,110,68,0],[0,216,60,1],[0,277,164,2],[0,442,69,1],[1,216,60,1],[1,277,164,2],[1,442,69,1]])
     t+=box(x,22+j*60,w,28,[red,gold,mint][k],3,k===a?1:.24);
  t+=times(11,j=>dot(287+j*14.3,156,6,a===2?mint:sub))
  inner=seg('a',labels,a)+svg(188,t,'Nhãn đang xét là '+labels[a]+'. Mô hình một bản tin, các đoạn lược bớt.')
  note=['Khối điều hòa được vẽ ở DNA, ở đây là ví dụ promoter. Sơ đồ không theo tỉ lệ.','Hai đoạn UTR được giữ trên mRNA, không hiện trên dòng chuỗi amino acid.','Vùng xanh đối chiếu phần mã hóa với chuỗi amino acid. Số chấm chỉ minh họa.'][a];break
 }
 case 'alphabet':{
  title='Một chữ có tự nói tên vật không?'
  const c=['A','C','Y'][a],mean=[['Adenine','Cytosine','C hoặc T'],['Alanine','Cysteine','Tyrosine']];
  inner=seg('a',['Chữ A','Chữ C','Chữ Y'],a,'Chọn một chữ')+seg('b',['DNA','Protein'],b,'Chọn bảng ký hiệu')+svg(160,box(19,27,119,105,deep,7)+tx(78,95,c,gold,48,'middle',600)+arrow(158,249,80,sub,2)+tx(205,57,b?'Protein':'DNA',sub,16)+box(266,27,276,105,deep,7)+tx(404,79,mean[b][a],mint,25,'middle',600)+tx(404,108,b?'Một amino acid':a===2?'Hai khả năng':'Một base',sub,15),'Chữ '+c+' khi đọc theo bảng '+(b?'protein':'DNA')+' có nghĩa '+mean[b][a]+'.')
  note='Giữ nguyên chữ '+c+' và chuyển bảng. '+(a===2?'Trong DNA, Y để ngỏ hai khả năng. Trong protein, Y gọi tên một amino acid.':'Đây là hai quy ước ký hiệu. Đổi bảng tra không phải là biến đổi phân tử này thành phân tử kia.');break
 }
 case 'kin':{
  title='Lần về nút chung gần nhất'
  let pick=[[0,1],[0,2],[1,2]][a],labels=['X ở loài A','X ở loài B','Y ở loài A','Y ở loài B'];
  t=wire('M38 127H118V58H301M118 127V196H301M301 28V90M301 164V226',sub)+tx(65,151,'Nhân đôi',a?gold:sub,15)+tx(292,127,'Tách loài',a?sub:gold,15);
  for(let i=0;i<4;i++){
   let y=[28,90,164,226][i],c=pick.includes(i)?gold:sub;
   t+=L(301,y,404,y,c,1.8)+dot(404,y,4,c)+tx(420,y+6,labels[i],c,16,'start',pick.includes(i)?650:400)
  }
  t+=dot(118,127,a?8:4,a?gold:sub)+dot(301,58,a?4:8,a?sub:gold)+dot(301,196,4,sub)
  inner=seg('a',['X-A và X-B','X-A và Y-A','X-B và Y-A'],a)+svg(254,t,'Nút nhân đôi có trước nút tách loài. So '+pick.map(i=>labels[i]).join(' với ')+'.')
  note=a?'Hai nhánh gặp nhau ở nút nhân đôi → cận hệ. '+(a===2?'Chúng thuộc hai loài khác nhau.':'Chúng ở cùng một loài.'):'Hai nhánh X gặp nhau ở nút tách loài → trực hệ trong cây giả định.';break
 }
 case 'tree':{
  title='Hai tệp trùng tên · mở từng lớp';src='Cây giả lập · chỉ đọc'
  inner=seg('a',['/lop/A/diem.csv','/lop/B/diem.csv'],a)+pre('id,trang_thai,diem\n'+(a?'B01,dat,8\nB02,chua_dat,4\nB03,dat,9\nB04,vang,':'A01,dat,7\nA02,dat,8'))+stat(['Tên tệp','diem.csv'],['Số mã',a?4:2],['Số em đạt',2,mint])
  note=a?'Hai em đạt là B01 và B03. Mã B04 có dòng nhưng thiếu điểm.':'Hai em đạt là A01 và A02. Đây chưa phải sổ được hỏi.';break
 }
 case 'path':{
  title='Lần đường về điểm chung'
  let routes=[['/lop/A/nhap','/lop/A','/lop','/lop/B','/lop/B/diem.csv'],['/lop/A','/lop','/lop/B','/lop/B/diem.csv'],['/lop','/lop/B','/lop/B/diem.csv']][a];
  let j=Math.min(s.j??0,routes.length-1);
  const coords={'/lop':[264,26],'/lop/A':[129,91],'/lop/B':[392,91],'/lop/A/nhap':[129,162],'/lop/B/diem.csv':[392,162]};
  for(let [l,r] of [['/lop','/lop/A'],['/lop','/lop/B'],['/lop/A','/lop/A/nhap'],['/lop/B','/lop/B/diem.csv']]){
    let lit=routes.slice(0,j+1).includes(l)&&routes.slice(0,j+1).includes(r);
    t+=L(...coords[l],...coords[r],lit?gold:line,lit?3:2)
  }
  for(let [p,[x,y]] of Object.entries(coords)){
   t+=box(x-72,y-19,144,38,p===routes[j]?gold:deep,6)+tx(x,y+6,p==='/lop'?'/lop':p.split('/').at(-1),p===routes[j]?deep:ink,17)
  }
  inner=seg('a',['Từ nhap','Từ A','Từ lop'],a)+svg(202,t,'Đang ở '+routes[j])+range('j','Bước',j,0,routes.length-1)+stat(['Đang xét',routes[j]],['Đường còn lại',['..','..','B','diem.csv'].slice(a+j).join('/')||'Đã tới',mint])
  note='Từ '+routes[0]+', tên đích tính theo vị trí này là '+['../../B/diem.csv','../B/diem.csv','B/diem.csv'][a]+'. Đây là cách đọc đường dẫn tới tệp, không dùng cd để vào tệp.'; break
 }
 case 'receiver':{
  title='Cùng gõ pwd rồi nhấn Enter'
  inner=seg('a',['Bash','Văn bản','Python thuần'],a)+pre(['$ pwd\n/lop/A\n$','ghi-chu.txt  •  đang sửa\n\npwd\n▏','>>> pwd\nNameError: name \'pwd\' is not defined'][a])+stat(['Nơi nhận',['Shell tại A','Vùng soạn thảo','Python'][a]],['Vừa xảy ra',['In thư mục','Thêm chữ vào bản nháp','Tra tên chưa khai báo'][a],mint])
  note=['Ở đây pwd là một lệnh có sẵn của shell. Dấu nhắc trở lại khi lệnh xong.','Bạn vừa viết một dòng. Thư mục hiện hành chưa hề được hỏi.','Trong Python thuần chưa có tên pwd. Dòng này minh họa quy tắc của Python thuần. Một số giao diện IPython còn có lệnh đặc biệt riêng.'][a]; break
 }
 case 'rename':{
  title='Tên cu đã tồn tại chưa?'
  t=pre(a?'lop\n├── nhap\n│   └── bang.txt\n└── cu\n    └── (trống)':'lop\n└── nhap\n    └── bang.txt');
  inner=seg('a',['Chưa có cu','cu là thư mục rỗng'],a)+seg('b',['Trước khi chuyển','Sau khi chuyển'],b)+
    (b?pre(a?'lop\n└── cu\n    └── nhap\n        └── bang.txt':'lop\n└── cu\n    └── bang.txt'):t)+stat(['Đứng tại lop','mv nhap cu'],['Đường tới tệp',b?(a?'cu/nhap/bang.txt':'cu/bang.txt'):'nhap/bang.txt',mint]);
  note=b?(a?'cu đã là nơi chứa, nên cả nhánh nhap đi vào bên trong.':'cu là tên mới của chính nhap. Số bậc tới tệp giữ nguyên.'):'Hãy dự đoán địa chỉ rồi mở trạng thái sau khi chuyển. Mô phỏng giả sử có quyền, không trùng tên và thao tác thành công.';break
 }
 case 'editor':{
  title='Bản nháp khác bản đã ghi ở đâu?'
  inner=seg('a',['Mở để đọc','Sửa một chữ','Yêu cầu ghi','Xác nhận ghi'],a)+
    pre('  ghi-chu.txt'+(a===1||a===2?'       • đã sửa':'')+'\n\n  lop '+(a?'B':'A')+'\n\n'+(a===2?'  Ghi vào tên tệp: ghi-chu.txt':'  ^O  Ghi tệp      ^X  Thoát'))+stat(['Đang nhìn trên màn hình','lop '+(a?'B':'A')],['Đọc lại từ đĩa','lop '+(a===3?'B':'A'),a===1||a===2?gold:mint]);
  note=['Minh họa rút gọn. Hai chỗ còn khớp nhau.','Chữ mới đã xuất hiện trong vùng soạn. Chưa có bằng chứng về bản mới trên đĩa.','Ở ví dụ này Ctrl + O dẫn tới câu hỏi về tên đích. Dừng ở đây vẫn chưa phải lưu xong.','Giả sử ghi thành công vào đúng tệp. Kiểm lại bằng một lần đọc độc lập.'][a];break
 }
 case 'empty':{
  title='Không thấy tên có nghĩa là rỗng?'
  inner=seg('a',['Có ghi chú ẩn','Thực sự rỗng'],a)+seg('b',['ls','ls -A'],b)+pre('$ '+(b?'ls -A':'ls')+'\n'+(!a&&b?'.ghi-chu\n':'')+'$')
  note=a?'Chỉ xét nội dung, nơi này rỗng. Vẫn còn các điều kiện khác như quyền.':b?'Tên đầu chấm vẫn là một mục. Chưa thể coi thư mục rỗng.':'Chưa thấy tên. Chọn ls -A để kiểm lại.';break
 }
 case 'move':{
  title='Theo dõi một quyển nháp'
  inner=seg('a',['Ban đầu','Di chuyển','Sao chép','Đổi cả tên'],a)+table([['Nhánh','Tên còn thấy'],['/lop/A',[0,2].includes(a)?'nhap.txt':'—'],['/lop/luu',a===0?'—':a===3?'ghi.txt':'nhap.txt']],a?['2,1']:['1,1'])
  note=['Chỉ có bản trong A. Kho luu đang trống.','Đường cũ không còn tên nhap.txt.','Có hai bản riêng, cùng phần tên cuối.','Trong kho có ghi.txt. Đối chiếu cả nhánh và tên mới.'][a];break
 }
 case 'newline':{
  title='Tắt một dấu xuống dòng cuối'
  let vb=['id,trang_thai,diem','B01,dat,8','B02,chua_dat,4','B03,dat,9','B04,vang,']
  inner=seg('a',['Đủ LF','Thiếu LF cuối','Thêm dòng trống'],a)+pre(vb.map((r,j)=>r+(j===4&&a===1?'':' ↵')).join('\n')+(a===2?'\n↵':''))+stat(['wc -l',[5,4,6][a],gold],['Dòng có mã',4],['Mã phân biệt',4,mint])
  note='Mỗi ↵ đánh dấu một LF. '+['Chỉ trong bản này lấy số dấu trừ tiêu đề cho đáp số đúng.','Dòng B04 hiện đủ dù không có LF cuối.','Dòng trống có thêm LF nhưng không có người thứ năm.'][a];break
 }
 case 'pipe':case 'order':{
  let raw=['id,trang_thai,diem','B01,dat,8','B02,chua_dat,4','B03,dat,9','B04,vang,'];
  const filter=v=>v.includes(',dat,'),ord=id==='order'
  title=ord?'Lọc trước hay lấy hai dòng trước?':'Nhìn đúng đầu vào của bước đếm'
  const data=ord?raw.slice(1):raw;
  const first=ord?(a?data.slice(0,2):data.filter(filter)):data.filter(v=>a?filter(v):v.includes('dat'));
  const second=ord?(a?first.filter(filter):first.slice(0,2)):first;
  let visible=[data,first,second][s.b??2],c=visible.join('\n')+'\n';
  inner=seg('a',ord?['Lọc trước','Giữ hai dòng trước']:['Chứa dat','Chứa ,dat,'],a)+seg('b',ord?['Sau tiêu đề',a?'Hai dòng đầu':'Lọc đạt','Kết quả']:['Tệp ban đầu','Sau khi lọc','Sang wc'],s.b??2,'Chọn bước')+pre(c.trimEnd())
  if(!ord)inner+=stat(['Số LF',visible.length],['Byte ASCII',c.length],['Mã đầu dòng',visible.filter(v=>v[0]==='B').map(v=>v.split(',')[0]).join(' · '),mint]);
  else inner+=stat(['Sau bước đầu',first.length+' dòng'],['Sau cả hai bước',second.length+' dòng',mint])
  note=ord?['Lọc trước thì B03 được giữ.','Lấy hai dòng trước thì B03 không còn cơ hội được xét.'][a]:['B02 có chuỗi dat nằm ngay sau dấu gạch dưới.','Chỉ B01 và B03 khớp mẫu có hai dấu phẩy trên dữ liệu này.'][a]+' Mỗi dòng của ví dụ có một LF ở cuối.';break
 }
 case 'denom':{
  title='Đổi mẫu số, giữ nguyên 24 người'
  let z=[100,32,60][a]
  inner=seg('a',['Cả lớp','Trong nhóm dự','Trong số đỗ'],a)+svg(249,grid(47,27,a,21)+times(4,j=>dot(297,47+46*j,6,[gold,mint,'var(--sky)',sub][j])+tx(316,52+46*j,['24 · dự và đỗ','8 · dự, chưa đỗ','36 · không dự, đỗ','32 · không dự, chưa đỗ'][j],ink,16,'start')),'Có '+z+' người được nhìn thấy rõ. Giao gồm 24 người.')+stat(['Tử số',24],['Mẫu số',z],['Kết quả',nf(2400/z)+'%',mint])
  note=['Trong toàn lớp, phần vừa dự vừa đỗ là 24%.','Dự ôn là điều kiện. Câu hỏi còn lại là có đỗ hay không.','Đỗ là điều kiện. Câu hỏi còn lại là đã dự ôn hay chưa.'][a];break
 }
 case 'onevote':{
  title='Sức nặng của một phiếu'
  for(let [n,j] of [[4,0],[400,1]]){
   let y=46+j*75;
   t+=tx(8,y+5,n+' người',sub,16,'start')+box(122,y-11,330,22,deep)+box(122,y-11,.75*330,22,line)+box(122,y-11,(.75-a/n)*330,22,j?mint:gold)+tx(550,y+5,nf(75-100*a/n)+'%',ink,17,'end')
  }
  inner=seg('a',['Ban đầu','Một phiếu đổi ý'],a)+svg(167,t,'Hai tỉ lệ '+nf(75-25*a)+'% và '+nf(75-.25*a)+'%')
  note='Một phiếu trong 4 người nặng gấp 100 lần một phiếu trong 400 người khi tính tỉ lệ của từng nhóm.';break
 }
 case 'switch':{
  title='Giữ tên cột, đổi bản ví dụ'
  const row=a?[1887.7,81.1,2399.6,800.2,81.3,600.4]:[1887.7,8.1,1799.6,800.2,785.3,800.4];
  const sum=v=>v.reduce((a,b)=>a+b,0)
  inner=seg('a',['Tr. 244','Tr. 260'],a)+table([['Tên','C1','C2','C3','P1','P2','P3'],[a?'SEPT3':'TP53',...row.map(v=>f(v,1))]],['1,0','1,2','1,3','1,5','1,6'])+
   stat(['Tổng C',f(sum(row.slice(0,3)),1)],['Tổng P',f(sum(row.slice(3)),1)],['Hiệu trung bình',f((sum(row.slice(0,3))-sum(row.slice(3)))/3),mint])
  note='Các ô được đánh dấu khác nhau giữa hai trang. Hai hàng mô tả hai tên khác, không phải hai thời điểm của cùng đối tượng.';break
 }
 case 'target':{
  title='Sát nhau hay sát chuẩn?'
  let xx=x=>78+(x-94)*26,ref=100;
  t=L(xx(ref),42,xx(ref),172,mint,1.8,'5 3')+tx(xx(ref),24,'Chuẩn 100 g',mint,16)+times(5,k=>tx(xx(94+k*4),199,94+k*4,sub,14))
  for(let [j,row] of [[0,[108,109,110]],[1,[95,100,105]]]){
    let y=78+j*69;
    t+=L(70,y,509,y,line)+tx(32,y+6,j?'B':'A',ink,17)
    if(a!==1) t+=row.map(v=>dot(xx(v),y,6,gold)).join('')
    if(a) t+=box(xx(j?100:109)-3,y-17,6,34,mint,1)+tx(xx(j?100:109),y-24,j?'100':'109',mint,15)
  }
  inner=seg('a',['Các lần cân','Trung bình','Đặt cạnh nhau'],a)+svg(220,t,'A quanh 109 g và ít phân tán. B quanh 100 g và phân tán lớn hơn.')
  note='Chấm vàng là từng lần. Vạch xanh liền là trung bình. Vạch đứt là chuẩn. Với ba lần này, A chụm hơn và trung bình B sát chuẩn hơn.';break
 }
 case 'pairs':{
  title='Khi hai cột mất khóa ghép'
  t=tx(55,24,'Trước',sub)+tx(379,24,'Sau',sub)+tx(503,24,'Hiệu',sub);
  const h=v=>226-18*v;
  for(let [i,[x,y]]of (a?[[4,9],[8,7]]:[[4,7],[8,9]]).entries()){
   let c=i?mint:gold;
   t+=L(84,h(x),351,h(y),c,2)+dot(84,h(x),6,c)+dot(351,h(y),6,c)+tx(53,h(x)+6,x,c,18)+tx(382,h(y)+6,y,c,18)+tx(505,h(y)+6,(y>x?'+':'')+(y-x),c,18)
  }
  inner=seg('a',['Ghép theo mã ban đầu','Thử đổi ghép'],a)+svg(193,t,a?'Các hiệu là +5 và −1.':'Các hiệu là +3 và +1.')+stat(['Hiệu trung bình','+2'],['Người có điểm giảm',a?1:0,gold])
  note='Điểm trước và sau giữ nguyên. Thử đổi ghép không có nghĩa đó là lịch sử thật.';break
 }
 case 'identity':{
  title='Cùng sáu số, có mấy người?'
  const codes=[['?','?','?','?','?','?'],['A','B','C','D','E','F'],['A','B','C','A','B','C'],['A','A','A','B','B','B']][a];
  t=times(6,j=>{
    const x=56+89*j,k=codes[j],c=a?[gold,mint,'var(--sky)',ink,red,sub]['ABCDEF'.indexOf(k)]:sub;
    return box(x-34,15,68,120,deep)+tx(x,53,[4,8,7,6,7,9][j],ink,21,'middle',650)+L(x-21,71,x+21,71,line)+tx(x,112,k,c,21,'middle',650)
  });
  if(a===2)t+=times(3,j=>path(`M${56+j*89} 123V${148+j*16}H${323+j*89}V123`,[gold,mint,'var(--sky)'][j],1.5));
  inner=seg('a',['Ẩn mã','Sáu người','Ba cặp theo người','Lặp trên hai người'],a)+svg(201,t,'Số đo 4, 8, 7, 6, 7, 9. Mã tương ứng '+codes.join(', '))+stat(['Lượt đo',6],['Mã người khác nhau',a?new Set(codes).size:'Chưa rõ',mint]);
  note=['Chỉ nhìn sáu số, mọi cách gắn mã trong hình đều có thể xảy ra.','Sáu mã riêng. Muốn gọi là độc lập vẫn phải kiểm cách chọn và các liên hệ chung.','Ghép theo mã A, B, C. Lần sau trừ lần đầu cho +2, −1, +2. Có ba hiệu theo người.','Nếu ba lượt đầu đều của A, ba lượt sau của B, ta chỉ có hai người. Không được dùng ba lần ghi để thay cho ba người khác nhau.'][a];break
 }
 case 'coin':{
  title='Tám lần tung, bao nhiêu cách đi xa đến thế?';
  n=s.n??7;
  const weights=[1,8,28,56,70,56,28,8,1],lit=j=>a===0?j===n:a===1?j>=n:Math.abs(j-4)>=Math.abs(n-4);
  let total=0;
  for(let j=0;j<9;j++){
   let u=weights[j],on=lit(j),x=41+59*j,c=on?gold:line;
   if(on)total+=u;
   t+=box(x-20,190-2*u,40,2*u,c,1)+tx(x,181-2*u,u,on?gold:sub,16)+tx(x,215,j,j===n?mint:sub,15);
   if(j===n)t+=dot(x,227,3,mint)
  }
  inner=range('n','Số mặt ngửa đã thấy',n,0,8)+seg('a',['Đúng số ấy','Ít nhất số ấy','Hai phía'],a)+svg(245,t,'Số cách cho 0 đến 8 lần ngửa. Vùng chọn có '+total+' trong 256 cách.')+stat(['Cách được tính',total+' / 256',gold],['Xác suất',nf(total/256,5)]);
  note=['Đếm đúng một cột. Như vậy chưa tính những kết quả xa hơn.','Tính tất cả cột từ dấu xanh về bên phải, kể cả chính nó. Hướng hỏi cần được đặt trước.','Tính mỗi cột cách mốc 4 ít nhất '+Math.abs(n-4)+' đơn vị, mỗi cột một lần. Đây là cách đếm hai phía trong mô hình đối xứng này.'][a];break
 }
 case 'size':{
  title='Hai kết quả giống nhau ở điểm nào?'
  let d=[2,2,20],e=[1,2,10],x=v=>64+11*v;
  t+=L(x(0),22,x(0),185,sub,1,'4 4')+times(5,j=>tx(x(j*10),206,j*10,sub,15));
  for(let j=0;j<3;j++){
   let y=44+j*58,c=j===a?gold:sub;
   t+=tx(10,y+4,'ABC'[j],c,16,'start',700)+L(x(d[j]-1.96*e[j]),y,x(d[j]+1.96*e[j]),y,c,2)+dot(x(d[j]),y,6,c);
  }
  inner=seg('a',['A · +2','B · +2','C · +20'],a)+svg(220,t,'Ba khoảng 95% xấp xỉ. Chỉ B chứa 0.')+stat(['Hiệu ± 1,96 SE',d[a]+' ± '+nf(1.96*e[a])],['Hiệu / SE',d[a]/e[a]],['p hai phía',a===1?'0,3173':'0,0455',gold])
  note='Mỗi chấm là một ước lượng. Vạch ngang biểu diễn khoảng tin cậy 95% theo mô hình chuẩn, với SE đã biết. Đổi giữa A và C, so cả vị trí lẫn độ dài.';break
 }
 case 'select':{
  title='Kế hoạch có trước hay sau khi nhìn bảng?'
  const p=[.014,.031,.4,.9],k=a?2:4;
  inner=seg('a',['Đặt trước 4','Đặt trước 2','Xem cả 4, giữ 2'],a)+table([['Mã','p','So với '+nf(.05/k,4)],...p.map((v,j)=>['ABCD'[j],f(v,3),j>=k?a===2?'Đã thấy rồi ẩn':'Ngoài kế hoạch':v<=.05/k?(a===2?'Qua trên giấy':'Qua'):'Chưa qua'])],a?['1,3']:[])+stat(['Họ xét lúc đầu',a===1?2:4],['Ngưỡng đang dùng',nf(.05/k,4),a===2?red:mint]);
  note=['Chia 0,05 cho 4. Không hàng nào qua.','Giả sử chỉ A và B thuộc họ đã đặt trước. A qua ngưỡng chia cho 2.','Số p của A giữ nguyên. Việc bỏ C và D sau khi nhìn chưa biện minh được cho phép chia cho 2.'][a];break
 }
 case 'strata':{
  title='Đọc lại khi biết thêm nền ban đầu'
  const [p0,n0,p1,n1]=[[24,32,36,68],[20,24,5,6],[4,8,31,62]][a];
  for(let [j,[p,d]]of [[p0,n0],[p1,n1]].entries()){
   let y=22+j*71,c=j?mint:gold;
   t+=tx(6,y+17,j?'Không dự':'Dự ôn',c,16,'start')+tx(147,y+17,p+'/'+d,ink,17)+box(198,y,278,24,line,3)+box(198,y,278*p/d,24,c,3)+tx(554,y+17,nf(100*p/d,1)+'%',c,16,'end',600)
  }
  inner=seg('a',['Gộp chung','Nền cao','Nền còn lại'],a)+svg(138,t,'Trong nhóm đang xem, tỉ lệ đỗ của hai bên là '+nf(100*p0/n0,1)+'% và '+nf(100*p1/n1,1)+'%.')+stat(['Chưa đỗ · dự',n0-p0],['Chưa đỗ · không dự',n1-p1],['Chênh lệch',nf(100*(p0/n0-p1/n1),1)+' đpt',gold])
  note='Độ dài thanh là tỉ lệ đỗ. Chênh lệch tính bằng điểm phần trăm. Đây là một cách tách giả định khớp đủ bốn ô, chưa phải dữ kiện về nền của lớp.';break
 }
 case 'ladder':{
  title='BH xét tới bậc nào?'
  const arr=window.Stats.adjust([.2,.035,a?.012:.004,.7,.017]),m=arr.length,q=.05;
  const pass=r=>r.raw<q*r.rank/m;
  const stop=arr.reduce((k,r)=>pass(r)?r.rank:k,0);
  inner=seg('a',['C = 0,004','C = 0,012'],a)+table([['Bậc','Mã','p','i × q / 5','Qua bậc?','p BH'],...arr.map(r=>[r.rank,r.name,f(r.raw,3),f(r.rank*q/m,2),pass(r)?'Có':'Không',f(r.bh,4)])],arr.filter(r=>r.rank<=stop).map(r=>r.rank+',2'))+stat(['Bậc cuối qua',stop],['Chọn',arr.slice(0,stop).map(r=>r.name).join(', '),mint]);
  note=(a?'C không qua riêng bậc 1. ':'C qua bậc 1. ')+'E qua bậc 2, ba hàng sau không qua. Chọn toàn bộ từ đầu tới E. Bài này dùng dấu < theo quy ước của sách.';break
 }
 case 'audit':{
  title='Lập dấu nhận diện cho từng bảng'
  let x=[1887.7,...(a===3?[]:[a===1?1298.1:8.1]),1799.6],y=[800.2,a===2?501.3:785.3,800.4],r=window.Stats.welch(x,y);
  inner=seg('a',['Tr. 244','Tr. 248','Tr. 252','Tr. 254'],a)+table([['Nhóm','1','2','3','n'],['C','1.887,7',a===3?'Vắng':nf(x[1],1),'1.799,6',x.length],['P','800,2',nf(y[1],1),'800,4',3]],a===0?[]:a===2?['2,3']:a===1?['1,3']:['1,3','1,5'])+stat(['Hiệu C − P',f(r.diff)],['SE',f(r.se)],['p Welch',nf(r.p,6)]);
  note=['Mốc đối chiếu. So C2 và P2 trước khi nhìn p.','Chỉ thay số ở C2 so với mốc.','C2 đã trở về mốc. Lần này đổi P2.','C2 vắng, khác với ghi số 0. Thử bỏ một cột giúp kiểm độ nhạy, chưa đủ để kết luận cột ấy bị sai.'][a];break
 }
 default:throw new Error('Chưa có hình '+id)
 }
 return `<div class="fig"><span class="micro">${src}</span><h2>${title}</h2>${inner}<p class="caption">${note}</p></div>`
}
window.Art={cover,render};
})();
