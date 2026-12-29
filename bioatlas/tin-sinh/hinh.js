'use strict';
(()=>{
const C='var(--green)',A='var(--accent)',F='var(--ink)',B='var(--line)',P='var(--leaf)',M='var(--dim)';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const line=(x,y,a,b,c=B,w=1,d='')=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" fill="none"/>';
const dot=(x,y,c=C,r=6,fill=c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+fill+'"/>';
const tx=(x,y,s,c=F,al='middle',size=15,b=500)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+b+'" text-anchor="'+al+'" fill="'+c+'">'+e(s)+'</text>';
const rect=(x,y,w,h,c=B,fill='none',round=3,sw=1.6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+round+'" stroke="'+c+'" fill="'+fill+'" stroke-width="'+sw+'"/>';
const cross=(x,y)=>line(x-5,y-5,x+5,y+5,A,2.8)+line(x-5,y+5,x+5,y-5,A,2.8);
const plus=(x,y)=>line(x-5,y,x+5,y,C,2.8)+line(x,y-6,x,y+6,C,2.8);
const fig=(svg,h,cap)=>'<figure><svg class="draw" viewBox="0 0 360 '+h+'" role="img" aria-label="'+e(cap)+'">'+svg+'</svg><figcaption>'+e(cap)+'</figcaption></figure>';
function bac(solved,other){
 let s='';
 if(!solved){
  [2,3,4,5,5].forEach((n,j)=>{let y=17+j*23,p=41+n*55;
   s+=tx(14,y+5,'ABCDE'[j])+line(41,y,p,y,M,1.9)+(j===0||j===2?cross(p,y):plus(p,y));
  });
  for(let i=0;i<=5;i++)s+=tx(41+55*i,144,i,M);
  s+=line(41,123,316,123)+tx(357,144,'ngày',M,'end',14);
  return fig(s,154,'Mỗi đường là một đèn. Dấu × ghi lúc hỏng. Dấu + ghi lần cuối thấy đèn sáng.');
 }
 const X=t=>52+t*55,Y=q=>159-139*q;
 [1,.8,.4,0].forEach(z=>{s+=line(52,Y(z),327,Y(z))+tx(43,Y(z)+5,z*100+'%',M,'end',14)});
 for(let i=0;i<=5;i++)s+=tx(X(i),180,i,M);
 const val=other ? .4 : 8/15;
 const points=[[0,1],[2,1],[2,.8],[3,.8],[3,other ? .6 : .8],[4,other ? .6 : .8],[4,val],[5,val]];
 points.slice(1).forEach((q,i)=>s+=line(X(points[i][0]),Y(points[i][1]),X(q[0]),Y(q[1]),C,3.2));
 s+=(other?cross(X(3),Y(.6)):plus(X(3),Y(.8)))+(other?'':tx(315,Y(val)-11,'8/15',A,'middle',16,700))+tx(353,201,'ngày',M,'end');
 return fig(s,204,other?'B hỏng ngày 3. Bậc giảm thêm một lần. Trước ngày 4 vẫn còn ba đèn.':'B mất dấu ngày 3. Bậc giữ nguyên, nhưng mẫu số ở ngày 4 đã giảm còn ba.');
}
function ban(solved,other){
 let s=tx(48,17,'Đợt 7',C)+tx(310,17,'Đợt 5',C);
 const q=['A.2','B.1','C.4'],t=other?['C.4','A.2','D.1']:['C.4','A.1','B.1'];
 q.forEach((v,j)=>{let m=t.findIndex(t=>t[0]===v[0]),y=48+j*43;
  if(m!==-1){const diff=solved&&v!==t[m];s+=line(85,y,274,48+m*43,diff?A:C,2,diff?'7 4':'');}
  s+=rect(12,y-16,72,31,B,P)+tx(48,y+5,v)+rect(275,y-16,72,31,B,P)+tx(311,y+5,t[j]);
 });
 return fig(s,155,other?'B.1 được thay bằng D.1. A.1 cũng đổi thành A.2. Hai điểm nối còn lại khớp cả chữ và số.':solved?'Nét đứt nối cùng mã nhưng khác số lần sửa. Hai đường liền giữ cả hai phần.':'Lần theo chữ cái ở hai đầu mỗi đường nối, rồi so tiếp chữ số sau dấu chấm.');
}
function vuon(solved,other){
 let s='';
 [[4,2,0],other?[1,2,3]:[0,2,4]].forEach((g,j)=>{
  s+=tx(20,30+j*45,j?'Q':'P',F,'middle',18,700);
  let p=0;
  for(let i=0;i<g.length;i++)for(let d=0;d<g[i];d++){
    let x=65+p++*49,y=24+45*j;
    s+=i===0?dot(x,y,C,10):i===1?rect(x-10,y-10,20,20,F,'none',2,2):'<path d="M'+x+' '+(y-13)+'l12 22h-24z" fill="none" stroke="'+A+'" stroke-width="2.3"/>';
  }
 });
 s+=tx(60,114,'●  Sẻ',C)+tx(172,114,'□  Sáo')+tx(287,114,'△  Cò',A);
 return fig(s,126,other?'Sửa một nhãn ở Q. Độ dài hàng giữ nguyên. Kiểm lại từng hình dạng có mặt.':'Mỗi ký hiệu là một lượt. Cùng một cá thể có thể tạo nhiều ký hiệu.');
}
function phieu(solved,other){
 let s='';const n=other?45:40;
 for(let t=0;t<n;t++){
  let x=19+(t%10)*35,y=12+Math.floor(t/10)*29;
  const checked=t<(other?7:12)||t>=40;
  s+=dot(x,y,checked?C:M,8,checked?C:'none');
  if(checked)s+=line(x-4,y,x+4,y,P,2.5)
 }
 if(other)s+=tx(340,133,'5 mã thêm',A,'end');
 return fig(s,other?148:116,other?'Bảy phiếu có mã cũ. Hàng dưới cùng là năm mã chưa từng nằm trong danh sách.':'Vòng tròn là người. Dấu gạch trong vòng tròn chỉ người có phiếu phỏng vấn.');
}
function ve(solved,other){
 let s=tx(155,18,'Vé lỗi')+tx(268,18,'Vé tốt')+tx(85,61,'Báo',F,'end')+tx(85,107,'Cho qua',F,'end');
 [[9,5],[1,15]].forEach((v,i)=>v.forEach((n,j)=>{let x=100+j*113,y=33+i*46;
  const hi=solved&&(other?i===0:j===0);
  s+=rect(x,y,107,40,hi?C:B,hi?'var(--tea)':'none',4,hi?2:1)+tx(x+53,y+26,n,hi?C:F,'middle',19,700);
 }));
 if(solved)s+=tx(210,149,other?'9 / (9 + 5) ≈ 64,3%':'9 / (9 + 1) = 90%',C,'middle',18,700);
 return fig(s,solved?162:125,!solved?'Bốn ô dùng cùng đơn vị vé. Chọn một hàng hoặc một cột trước khi cộng.':other?'Đọc theo hàng báo để tính precision.':'Đọc theo cột vé lỗi để tính recall.');
}
const renderers={bac,ban,vuon,phieu,ve};
const names={bac:['B mất dấu','B hỏng'],ban:['So số sửa','Đổi mã và bản'],vuon:['Lượt ban đầu','Đổi một lượt'],phieu:['12 mã cũ','7 mã cũ'],ve:['Cột vé lỗi','Hàng báo']};
const more=(k,left,right,fn)=>{
 names[k]=[left,right];
 renderers[k]=(solved,other,a)=>solved?fn(other,a):'';
};
const axis=(x0,y0,x1,y1)=>line(x0,y0,x1,y0,M,1.45)+line(x0,y0,x0,y1,M,1.45);
const note=(t)=>tx(180,22,t,F,'middle',16,650);
const num=x=>String(Math.round(x*10000)/10000).replace('.',',');
const box=(x,y,v,c=F,on=false,w=66)=>rect(x-w/2,y-16,w,29,on?c:B,on?'var(--tea)':'none',4,on?2:1)+tx(x,y+5,v,c,'middle',15,on?750:500);
more('chieu','Giữ trục I–II','Đổi sang I–III',b=>{
 const X=x=>48+x*51,Y=y=>197-y*31;
 let s=axis(48,197,325,23)+tx(338,202,'I',C)+tx(26,21,b?'III':'II',C);
 for(let i=1;i<=5;i++){
  s+=line(48,Y(i),320,Y(i),B,1,'4 3')+tx(32,Y(i)+5,i,M)+tx(X(i),219,i,M);
 }
 s+=tx(42,218,'0',M)+dot(X(1),Y(b?5:2),C,6)+rect(X(1)-10,Y(b?1:2)-10,20,20,A,'none',1,2.5)+dot(X(4),Y(b?5:3),C,6);
 s+=tx(X(4)+15,Y(b?5:3)+5,'C',F,'start')+tx(X(1)+17,Y(b?5:2)+5,b?'A':'A và B',F,'start');
 if(b)s+=tx(X(1)+17,Y(1)+5,'B',F,'start')+line(160,Y(1),160,Y(5),A,2,'4 4')+tx(170,Y(3)+5,'4 đơn vị',A,'start');
 return fig(s,230,b?'Giữ B hình vuông. Chỉ thay cột làm trục dọc. A và B giờ cách nhau bốn đơn vị.':'A là chấm tròn trong hình vuông B. Hai tâm trùng nhau dù đổi ký hiệu.');
});
more('nguong','Dùng <','Dùng ≤',b=>{
 const x=i=>180+i*115;
 let s=note('Giá trị đã hiệu chỉnh')+line(180,67,180,78,A,1.8,'4 3')+line(180,98,180,109,A,1.8,'4 3');
 [-1,0,1].forEach((n,i)=>{
  const h=n<0||b&&n===0,c=h?C:M;
  s+=tx(x(n),61,'DEF'[i],F,'middle',18,700)+dot(x(n),88,c,9,h?c:P);
  if(!h)s+=cross(x(n),88);
  s+=box(x(n),126,['0,0496','0,0500','0,0504'][i],F,false,86)+tx(x(n),166,h?'Giữ':'Bỏ',c,'middle',16,700)
 });
 return fig(s,180,b?'D và E không vượt 0,05. F lớn hơn ngưỡng. Số hiển thị của cả ba vẫn là 0,050.':'Chỉ D nhỏ hơn 0,05. E nằm đúng ở vạch. Không hiệu chỉnh ba số này lần nữa.');
});
more('can','So hai cân','Đọc độ lệch',b=>{
 const X=t=>52+55*t,Y=t=>187-32*t;
 let s=axis(52,187,330,20)+tx(28,16,b?'B − A':'B',C)+tx(342,193,'A',C);
 for(let i=0;i<=5;i++){
  s+=tx(X(i),210,i,M);if(i>0)s+=tx(37,Y(i)+5,i,M,'end')+line(52,Y(i),327,Y(i),B,1,'5 4')
 }
 s+=b?line(52,Y(.5),327,Y(.5),A,2.3)+tx(195,Y(.5)-11,'+0,5',A):line(52,Y(0),327,Y(5),M,2,'5 4')+line(52,Y(.5),X(4.5),Y(5),C,2.1);
 [1,2,4].forEach((v,i)=>{const y=Y(b?.5:v+.5);s+=dot(X(v),y,C)+tx(X(v)-10,y-9,'KLM'[i],F,'end')});
 return fig(s,220,b?'Mỗi hiệu B − A bằng +0,5 kg. Vạch 0 mới là nơi hai cân trùng số.':'Đường đứt là B = A. Ba số đo nằm thẳng hàng, cùng lệch lên 0,5 kg. Hai trục tính bằng kg.');
});
more('rut','Mỗi người một phiếu','Mỗi lượt một phiếu',(b,a)=>{
 const p=a.id==='M1',who=p?['A','B','C','D']:['Hà','Minh'],n=p?[5,2,1,1]:[9,1],den=b?(p?9:10):who.length;
 let s=note(b?(p?'Bốc đều một bài':'Bốc đều một lượt'):'Chọn đều một người');
 for(let j=0;j<who.length;j++){
  const y=53+34*j,qty=b?n[j]:1;
  s+=tx(45,y+5,who[j],F,'end');
  for(let t=0;t<qty;t++)s+=rect(61+24*t,y-9,17,18,j?M:C,j?'none':C,2);
  s+=tx(337,y+6,qty+'/'+den,j?F:C,'end',17,650)
 }
 return fig(s,50+34*who.length,b?(p?'A xuất hiện trên năm trong chín bài nộp.':'Chín trong mười lượt thuộc về Hà. Người lặp nhiều lần nhận trọng số lớn hơn.'):'Mỗi hàng có một cơ hội ngang nhau. Số lượt nộp không làm thay đổi xác suất chọn người.');
});

more('cot','Trục và độ rộng','Diện tích',b=>{
 const X=t=>48+32*t, Y=v=>175-8*v;
 let s=tx(49,18,'Khách / phút',M,'start')+axis(48,175,340,30);
 for(let i=5;i<=15;i+=5)s+=tx(36,Y(i)+5,i,M,'end')+line(48,Y(i),336,Y(i),B,1,'5 3');
 [[0,2,15],[2,5,10],[7,2,10]].forEach(([x,w,y],i)=>{
  const c=i===1?C:F;
  s+=rect(X(x),Y(y),32*w,8*y,c,b&&i===1?'var(--tea)':'none',0,1.75);
  s+=tx(X(x),197,x,M);
  if(!b)s+=tx(X(x+w/2),Y(y)-7,y,c);
  else {
   for(let j=x+1;j<x+w;j++)s+=line(X(j),Y(y),X(j),Y(0),B,1,'4 2');
   s+=tx(X(x+w/2),Y(y/2)+6,w*y,c,'middle',19,750);
  }
 });
 s+=tx(X(9),197,9,M)+tx(197,218,'Thời gian chờ (phút)',M);
 return fig(s,228,b?'Mỗi dải một phút ở cột giữa có chiều cao 10. Diện tích cả cột tương ứng 50 khách.':'Cột đầu cao nhất. Cột thứ hai thấp hơn nhưng trải từ phút 2 đến sát phút 7.');
});
more('lop','Theo từng loại','Gộp theo nơi',b=>{
 const rows=b?[['A',36],['B',74]]:[['A dễ',90],['B dễ',80],['A khó',30],['B khó',20]];
 let s=note('Tỷ lệ giải quyết được');
 rows.forEach(([k,n],i)=>{
  const y=53+i*38,c=i%2?A:C;
  s+=tx(58,y+5,k,F,'end')+rect(70,y-10,214,20,B,'none',2,1)+rect(70,y-10,n*2.14,20,c,i%2?'none':c,2,2)+tx(342,y+5,n+'%',c,'end',16,700);
 });
 let y=53+rows.length*38;
 s+=tx(70,y,'0',M)+tx(177,y,'50%',M)+tx(284,y,'100%',M);
 return fig(s,y+10,b?'A nhận nhiều việc khó hơn. Gộp theo cơ cấu thực tế, B có tỷ lệ cao hơn.':'So từng cặp cùng độ khó. Trong mỗi cặp A đều cao hơn B mười điểm phần trăm.');
});
more('nhom','Cách chia P','Cách chia Q',b=>{
 const sets=b?[[1,3,8],[2,7,9]]:[[1,2,3],[7,8,9]],X=t=>19+t*34;
 let s=note('Mỗi hàng một nhóm')+line(X(5),36,X(5),161,M,1.4,'5 3')+tx(X(5),179,'Chung 5',M);
 [0,1].forEach(j=>{
  const values=sets[j],v=(values[0]+values[1]+values[2])/3,c=j?A:C,y=63+j*64;
  s+=tx(18,y+5,j?'II':'I',F)+line(X(1),y,X(9),y,B,2);
  for(const n of values)s+=dot(X(n),y,c,6,j?P:c)+tx(X(n),y-13,n,F);
  s+=line(X(v),y+8,X(v),y+17,c,2.3)+tx(X(v),y+33,'TB '+v,c,'middle',15,700)
 });
 return fig(s,190,b?'Hai trung bình nhóm gần 5 hơn. Giữ nguyên sáu điểm, chỉ chuyển điểm sang nhóm khác.':'Trung bình nhóm ở 2 và 8. Đường đứt là trung bình chung của cả sáu điểm.');
});
more('chenh','Hiệu (cm)','Tỷ số B/A',b=>{
 const X=t=>50+t*44,Y=t=>174-t*33;
 let s=axis(50,174,333,25)+tx(53,17,b?'B/A (lần)':'B − A (cm)',C,'start');
 for(let j=0;j<=4;j++){
  s+=line(50,Y(j),330,Y(j),B,1,'3 3')+tx(33,Y(j)+5,j,M);
 }
 for(let t of [0,1.5,3,6])s+=tx(X(t),196,num(t),M);
 [1,2,4].forEach((n,i)=>{
  const x=X(n*1.5),y=Y(b?2:n);
  s+=dot(x,y,C)+tx(x,y-11,['I','II','III'][i],F)
 });
 s+=tx(182,221,'Trung bình của A và B (cm)',M);
 return fig(s,231,b?'Chỉ thay đại lượng trên trục dọc. Mỗi số B đúng gấp đôi A. Tỷ số không có đơn vị cm.':'Đọc ở cùng mức trung bình cặp. Hiệu tăng cùng độ dài, từ 1 lên 4 cm.');
});
function shape(x,y,j){
 if(!j)return dot(x,y,C,8);
 if(j===1)return rect(x-7,y-7,14,14,A,'none',1,2);
 return '<path d="M'+x+' '+(y-9)+'l9 16h-18z" fill="none" stroke="'+F+'" stroke-width="2"/>';
}
more('khay','Có mặt','Đếm thẻ',b=>{
 let s=note(b?'Một dấu cho từng thẻ':'Một dấu cho từng màu có mặt');
 [[8,1,1],[4,3,3]].forEach((seq,j)=>{
  let p=0,y=57+j*43;
  s+=tx(18,y+6,j?'Q':'P',F,'middle',17,700);
  seq.forEach((n,i)=>{for(let k=0;k<(b?n:1);k++)s+=shape(53+p++*(b?31:62),y,i)})
 });
 ['Đỏ','Lam','Vàng'].forEach((v,i)=>{s+=shape(42+i*106,144,i)+tx(59+i*106,149,v,F,'start')});
 return fig(s,163,b?'Hai khay cùng mười thẻ. Tám thẻ ở P mang cùng một nhãn, ở Q màu nhiều nhất chỉ có bốn thẻ.':'Mỗi khay đủ ba ký hiệu. Từ danh sách có mặt chưa thể khôi phục số thẻ theo màu.');
});

more('gop','Theo nhan đề','Theo chủ đề',b=>{
 let s=note(b?'A và B cùng là văn học':'Ba nhan đề riêng biệt');
 const values=b?[[8,2],[6,4],[8,2]]:[[8,0,2],[6,0,4],[0,8,2]],x=b?[113,260]:[91,192,293];
 (b?['Văn học','Lịch sử']:['A','B','C']).forEach((v,i)=>s+=tx(x[i],52,v,F));
 values.forEach((v,j)=>{
  s+=tx(24,88+j*41,'PQR'[j],F,'middle',17,700);
  v.forEach((n,i)=>{s+=box(x[i],82+j*41,n,j===0||j===(b?2:1)?C:M,j===0||j===(b?2:1),b?115:83)})
 });
 return fig(s,191,b?'P và R giờ cùng có tám cuốn văn học và hai cuốn lịch sử. Hai dòng trùng hoàn toàn khi gộp.':'P và Q chỉ chênh hai cuốn ở mỗi cột A và C. R dồn tám cuốn sang B.');
});
more('noi','Ghép theo P','Ghép theo Q',b=>{
 const y=n=>212-n*40;
 let s=tx(69,21,'Đầu',F)+tx(274,21,b?'Cuối Q':'Cuối P',F);
 for(let i=1;i<=3;i++){
  const j=b?5-i:i+1,c=j<i?A:C;
  s+=line(81,y(i),257,y(j),c,2.3,j<i?'6 3':'')+dot(81,y(i),c)+dot(257,y(j),c)+tx(61,y(i)+5,'ABC'[i-1]+' · '+i,F,'end')+tx(274,y(j)+5,j,F,'start')+tx(338,y(j)+5,(j-i>0?'+':'−')+Math.abs(j-i),c,'end',16,700);
 }
 return fig(s,196,b?'Đường đứt đi xuống nối C từ 3 về 2. Hiệu trung bình vẫn là 1.':'Giữ mã từ trái sang phải. Mỗi cặp tăng đúng 1 điểm.');
});
more('tam','Vị trí gốc','Cách tâm',b=>{
 let s=note(b?'Khoảng cách tuyệt đối đến 5':'Điểm của hai nhóm');
 const X=n=>50+n*(b?56:28);
 for(let j=0;j<=10/(b?2:1);j++)s+=tx(X(j),166,j,M);
 if(!b)s+=line(X(5),35,X(5),148,M,1.5,'5 3');
 [[4,5,6],[0,5,10]].forEach((ar,j)=>{
  const y=63+j*52,c=j?A:C;
  s+=tx(20,y+5,j?'Q':'P')+line(50,y,330,y,B,1.6);
  ar.forEach((v,k)=>s+=dot(X(b?Math.abs(v-5):v),y+(b&&k!==1?k===0?-9:9:0),c,6,j?P:c));
 });
 return fig(s,178,b?'Hai chấm xếp dọc là hai điểm có cùng khoảng cách tới tâm. Q có hai điểm cách tâm năm đơn vị.':'Tâm hai nhóm cùng ở 5. Điểm xa nhất của P cách tâm 1, còn của Q cách 5.');
});
more('ghep','Đủ hai lượt','Đã đăng ký',b=>{
 let s=note(b?'24 người đăng ký':'16 người có đủ hai lượt');
 for(let j=0;j<(b?24:16);j++){
  const x=41+40*(j%8),y=52+37*Math.floor(j/8);
  if(j<16)s+=dot(x,y,j<9?C:M,10,j<9?C:P);
  else s+=rect(x-11,y-11,22,22,A,'none')+tx(x,y+6,'?',A);
 }
 s+=tx(180,b?167:130,b?'9 / 24 đã xác nhận':'9 / 16 tăng ít nhất hai điểm',C,'middle',17,700);
 return fig(s,b?180:143,b?'Tám ô hỏi chưa có đủ kết quả. Chưa thể kết luận cả nhóm đăng ký đạt hay không đạt đa số.':'Chín chấm đặc vượt nửa trong số đủ hai lượt. Bảy vòng rỗng chưa đạt mức tăng yêu cầu.');
});
more('bien','Đối chiếu số 0','Đối chiếu hai biên',b=>{
 const X=n=>181+46*n;
 let s=note(b?'Hai biên chấp nhận':'Mốc không có độ lệch');
 if(b)s+=rect(X(-2),33,184,117,B,'var(--tea)',0,0);
 for(let i of b?[-2,2]:[0])s+=line(X(i),32,X(i),151,A,2,'6 4');
 [[-.8,.8],[-3,3]].forEach(([l,r],j)=>{
  const y=71+j*59,c=j?F:C;
  s+=tx(14,y+5,j?'Q':'P',F,'middle',16,700)+line(X(l),y,X(r),y,c,3)+dot(X(l),y,c,4)+dot(X(r),y,c,4)+tx(X(l),y-12,num(l),c)+tx(X(r),y-12,num(r),c)
 });
 s+=line(43,151,319,151,B,1.6);
 for(let i=-3;i<=3;i++)s+=tx(X(i),173,i,M);
 s+=tx(180,197,'Hiệu thời gian (giây)',M);
 return fig(s,207,b?'Hai đầu của P nằm giữa −2 và 2 giây. Cả hai đầu Q đều đi ra ngoài.':'Cả hai khoảng đều chứa 0. Chưa đọc được tương đương khi chỉ nhìn vạch giữa.');
});
more('doi','Đếm trang đổi','Tính tăng ròng',b=>{
 let s=note(b?'Giữ dấu chiều chuyển':'Đếm mọi trang đổi trạng thái');
 [[7,'Sửa đúng'],[3,'Sai mới']].forEach(([n,k],j)=>{
  const y=62+j*45;
  s+=tx(85,y+5,k,F,'end');
  for(let i=0;i<n;i++){
   const x=105+i*29;
   s+=rect(x-10,y-11,22,22,j?A:C,'none',2,1.5)+tx(x+1,y+5,b&&j?'−':'+',j?A:C,'middle',17,700);
  }
 });
 s+=tx(180,157,b?'7 − 3 = 4 trang tăng thêm':'7 + 3 = 10 trang đổi',C,'middle',17,700);
 return fig(s,171,b?'Mỗi lỗi mới bù một trang vừa sửa đúng. Phần còn lại cho chênh lệch hai tổng.':'Hai hàng không dùng chung mã trang. Đếm cả hai chiều để biết bao nhiêu trang đổi.');
});

more('chong','Quy về 100%','Trả lại tổng',b=>{
 const y=n=>191-n*(b?.78:1.56);
 let s=tx(23,21,b?'Lượt':'Tỷ lệ',M,'start')+axis(48,191,330,27);
 [0,1,2].forEach(n=>{const v=n*(b?100:50);s+=tx(42,y(v)+5,b?v:v+'%',M,'end',14)+line(48,y(v),326,y(v),B,1,'4 3')});
 [[60,200],[50,100]].forEach(([n,t],j)=>{
  const x=83+137*j,v=b?n:n/t*100,u=b?t:100;
  s+=rect(x,y(u),96,191-y(u),M,'none',0)+rect(x,y(v),96,191-y(v),C,'var(--tea)',0,2);
  s+=tx(x+48,y(v/2)+5,b?n:v+'%',C,'middle',17,750)+tx(x+48,y((u+v)/2)+5,b?t-n:(100-v)+'%',F)+tx(x+48,216,j?'Tháng năm':'Tháng tư',F)
 });
 return fig(s,226,b?'Dải dưới là văn học. Trên cùng thang lượt, phần này giảm từ 60 xuống 50.':'Dải dưới là văn học. Mỗi cột đủ 100%. Tỷ trọng tăng từ 30% lên 50%.');
});
more('vanh','So với nhánh','So với gốc',b=>{
 const sector=(d,r,c)=>{const end=(d-90)*Math.PI/180;return '<path d="M98 106L98 '+(106-r)+'A'+r+' '+r+' 0 '+(d>180?1:0)+' 1 '+(98+Math.cos(end)*r)+' '+(106+Math.sin(end)*r)+'Z" stroke="'+c+'" stroke-width="2" fill="none"/>'};
 let s=dot(98,106,M,80,'none')+dot(98,106,B,53,'none')+sector(144,53,A)+sector(108,80,C)+dot(98,106,F,3);
 const arc=(d,r,c,thick)=>{const end=(d-90)*Math.PI/180;return '<path d="M98 '+(106-r)+'A'+r+' '+r+' 0 0 1 '+(98+Math.cos(end)*r)+' '+(106+Math.sin(end)*r)+'" stroke="'+c+'" stroke-width="'+thick+'" fill="none"/>'};
 s+=arc(144,49,A,b?2:6)+arc(108,76,C,6)+(b?dot(98,106,M,86,'none'):'');
 for(const [t,u,v,c] of [[50,'Gốc','200 phiếu',M],[108,'Điện tử','80 · 144°',A],[166,'Truyện điện tử','60 · 108°',C]])s+=tx(199,t-7,u,c,'start',15,600)+tx(199,t+14,v,F,'start',16);
 s+=tx(180,216,b?'60 / 200 = 30%':'60 / 80 = 75%',C,'middle',17,700);
 return fig(s,230,b?'Giữ nguyên góc 108°. So với cả vòng 360° thì truyện điện tử chỉ chiếm 30%.':'Đọc góc nhỏ 108° bên trong góc 144° của nhánh điện tử. Tỷ lệ trong nhánh là 75%.');
});
more('phieu2','Trong nhóm trực tuyến','Trong nhóm sáng',b=>{
 let s=tx(163,24,'Trực tuyến',F)+tx(282,24,'Tại lớp',F);
 [[12,28],[8,52]].forEach((ar,j)=>{
  s+=tx(82,68+j*50,j?'Chiều':'Sáng',F,'end');
  ar.forEach((v,k)=>{let on=(b?j:k)===0;s+=box(163+119*k,63+50*j,v,on?C:M,on,106)})
 });
 s+=tx(187,169,b?'12 / (12 + 28) = 30%':'12 / (12 + 8) = 60%',C,'middle',17,700);
 return fig(s,183,b?'Khoanh hàng sáng. Đếm cả người tại lớp vào mẫu số.':'Khoanh cột trực tuyến. Đếm cả người học chiều vào mẫu số.');
});
more('cap','Ghép mọi nơi','Cùng thư viện',b=>{
 let s=tx(233,19,'Phiếu đúng hạn',M)+tx(162,45,'Đông',F)+tx(280,45,'Tây',F)+tx(52,45,'Trễ',M);
 [[9,81],[1,9]].forEach((ar,j)=>{
  s+=tx(79,77+49*j,j?'Tây':'Đông',F,'end');
  ar.forEach((v,k)=>{const on=j===k||!b,key=j===k?' hòa':j===0?' thắng':' thua';s+=box(162+118*k,72+49*j,on?v+key:'—',on?C:M,on,106)})
 });
 s+=tx(185,171,b?'(9 + 9) × ½ / 18 = 0,50':'(81 + 18 × ½) / 100 = 0,90',C,'middle',17,700);
 return fig(s,183,b?'Bỏ đúng hai ô so khác thư viện. Còn 18 cặp cùng nơi, tất cả đều hòa.':'Mỗi ô đếm số cặp, không đếm người. Ô 81 lấy 9 phiếu trễ ở Đông nhân 9 phiếu đúng hạn ở Tây.');
});
more('nhan','Lớp A','Lớp B',b=>{
 let s=note('Nhãn theo điểm luyện')+line(223,35,223,142,A,1.6,'5 4');
 ['Điểm','Dự đoán','Đã biết'].forEach((v,i)=>s+=tx(84,58+i*35,v,F,'end'));
 for(let i=0;i<=3;i++){
  const x=135+58*i,p=+(i>=2);
  s+=tx(x,58,i+1,F)+box(x,88,p,C,false,44)+box(x,123,b?1-p:p,b?A:C,!b,44)
 }
 s+=tx(223,169,b?'0 / 4 khớp':'4 / 4 khớp',b?A:C,'middle',17,700);
 return fig(s,181,b?'Bản B giữ đủ hai số 1 nhưng đổi chỗ so với A. Không dự đoán nào khớp.':'Ở lớp A, phía phải vạch gồm hai người đạt. So theo từng cột để giữ mã hàng.');
});
more('hang','Từ A tới B','Giữ quy tắc II',b=>{
 let s=note(b?'C → B, chỉ thay biểu diễn':'A → B, thay hai điều kiện');
 let rows=[['A','Gốc','I','0,761'],['C','Gốc','II','0,770'],['B','Mới','II','0,772']];
 rows.forEach((ar,j)=>{
  const on=b?j!==0:j!==1;
  ar.forEach((v,k)=>s+=box([29,108,198,294][k],58+j*42,v,on?C:M,on,[42,95,67,100][k]))
 });
 s+=tx(180,192,b?'0,772 − 0,770 = 0,002':'0,772 − 0,761 = 0,011',C,'middle',17,700);
 return fig(s,205,b?'Giữ hai hàng cùng ghi II. Chênh lệch còn lại nhỏ hơn chênh lệch từ A tới B.':'Đọc theo mã vì bảng đã đổi trật tự. Hàng A và B khác nhau ở cả hai cột giữa.');
});

more('viec','Tìm vé lỗi','Cần kiểm tay',b=>{
 let s=note(b?'Số vé trên bàn kiểm':'Trong mười vé lỗi');
 for(let i=0;i<=1;i++){
  const y=60+i*47,n=b?(i?100:10):9,w=(b?2.5:25);
  s+=tx(22,y+5,i?'B':'A',F)+rect(48,y-10,250,20,B,'none',2,1)+rect(48,y-10,n*w,20,C,'var(--tea)',1,2)+rect(48,y-10,9*w,20,C,C,1,1)+tx(344,y+5,n,F,'end',17,700)
 }
 s+=tx(48,150,0,M)+tx(173,150,b?50:5,M)+tx(298,150,b?100:10,M);
 return fig(s,160,b?'Phần đặc là 9 vé lỗi. Phần còn lại cần kiểm vì bị báo nhầm. B có 100 cảnh báo, A có 10.':'Cả hai máy cùng phát hiện 9 trong 10 vé lỗi. Chuyển thước đo để đếm cả vé báo nhầm.');
});
more('hang2','Máy X','Máy Y',b=>{
 const x=v=>22+32*v,values=b?[6,9,1,4]:[9,8,4,1];
 let s=note('Đường đứt là ngưỡng 5')+line(x(5),38,x(5),157,A,1.8,'4 4')+line(x(0),151,x(10),151,M,1.5);
 for(let t=0;t<=10;t++)s+=tx(x(t),172,t,M);
 values.forEach((n,i)=>{
  const y=i%2?112:55,c=i%2?A:C;
  s+=line(x(n),y+8,x(n),151,B,1,'4 3')+(i%2?rect(x(n)-7,y-7,14,14,A,'none',1,2):dot(x(n),y,C,7))+tx(x(n),y+26,(i%2?'A':'D')+' · '+(i+1),c);
 });
 s+=tx(180,199,b?'1 cặp thắng / 4 cặp':'3 cặp thắng / 4 cặp',F,'middle',16,700);
 return fig(s,211,b?'Mỗi chấm tròn D thắng các ô vuông A ở bên trái nó. Chỉ D · 1 thắng A · 4.':'Mã sau dấu chấm là số phiếu. D · 1 thắng hai ô vuông phía trái. D · 3 thắng một.');
});
more('niem','Lượt thứ nhất','Lượt thứ hai',b=>{
 let s=note('100 bài dành cho lựa chọn');
 for(let i=0;i<5;i++){
  const flag=i===+b,x=44+68*i;
  s+=rect(x-29,44,58,64,flag?A:C,flag?'var(--tint)':'var(--tea)',4,1.8)+tx(x,71,20,F,'middle',17,700)+tx(x,94,flag?'So':'Học',flag?A:C)
 }
 s+=line(15,126,345,126,M,1.5,'4 4')+rect(80,146,200,42,B,P,4)+tx(180,172,'25 bài niêm phong',F,'middle',16,650);
 return fig(s,199,b?'Phần hai chuyển sang vai trò so. Phần một quay về học. Phong bì cuối vẫn giữ nguyên.':'Phần một để so, bốn phần còn lại để học. Cả năm phần đều ở ngoài phong bì cuối.');
});
more('gio','Lúc sự kiện','Lúc quầy nhận',b=>{
 let s=note(b?'Lúc quầy có thể đọc':'Lúc lịch hẹn được ghi')+line(40,104,320,104,M,1.8);
 for(const [k,m] of [[0,'7 giờ'],[60,'8 giờ'],[80,'8 giờ 20']]){
  const pos=40+3.5*k;
  s+=line(pos,97,pos,111,M,1.8)+tx(pos,133,m,M,'middle',14)
 }
 s+=line(250,34,250,115,A,2,'5 4')+tx(237,51,'Mốc dự báo',A,'end')+dot(b?285:40,104,C,7)+tx(b?285:40,84,b?'8 giờ 10':'7 giờ',C,'middle',16,700);
 return fig(s,145,b?'Quầy nhận lịch hẹn lúc 8 giờ 10. Dù lịch được ghi sớm hơn, nó đến sau mốc dự báo.':'Hình chỉ phóng đoạn quanh buổi sáng. Lúc ghi lịch nằm trước mốc dự báo. Cần kiểm cả lúc quầy nhận.');
});

more('mua','Không phân biệt','Đúng chữ thường',strict=>{
 const day=['nắng','mưa','nắng','Mưa','mưa','mưa'],keep=strict?[2,5,6]:[2,4,5];
 let s=tx(8,17,'Ngày trong sổ',M,'start',15,650);
 day.forEach((word,i)=>{
  let x=32+i*59,yes=keep.includes(i+1),hit=word==='mưa'||(!strict&&i===3);
  s+=tx(x,42,i+1,F,'middle',17,650)+rect(x-26,52,52,38,hit?C:B,yes?'var(--tea)':'none',4,yes?2.3:1.2);
  s+=tx(x,76,word,hit?F:M,'middle',15);
  if(yes)s+=tx(x,117,'✓ '+(1+keep.indexOf(i+1)),C,'middle',16,700);
  else s+=tx(x,117,hit?'thừa':'–',M);
 });
 s+=line(6,131,354,131)+tx(180,157,'Ba ngày giữ lại    '+keep.join('  ·  '),C,'middle',17,700);
 return fig(s,169,strict?'Ngày 4 viết M hoa nên bị bỏ. Ngày 6 là ngày khớp thứ ba khi chỉ nhận đúng chữ thường.':'Coi “Mưa” và “mưa” giống nhau. Dấu ✓ ghi thứ tự ba kết quả. Ngày 6 cũng khớp, nhưng đã đủ ba ngày.');
});
more('matso','Trong số hỏng','Trong số xước',flip=>{
 let s=tx(186,24,'Có xước',F)+tx(293,24,'Không xước',F)+tx(120,57,'Hỏng',F,'end')+tx(120,105,'Còn chạy',F,'end');
 [['8','2'],['?','?']].forEach((r,i)=>r.forEach((v,j)=>{
  const x=137+107*j,y=34+48*i,pick=flip?j===0:i===0;
  s+=rect(x,y,98,39,pick?C:B,pick?'var(--tea)':'none',3,pick?2.4:1);
  s+=tx(x+49,y+26,v,i?A:F,'middle',18,700);
 }));
 s+=tx(180,153,flip?'8 / (8 + ?)':'8 / (8 + 2)',C,'middle',19,700);
 return fig(s,169,flip?'Đọc xuống cột có xước. Chưa xem chiếc nào còn chạy nên còn thiếu một số ở mẫu. Dấu hỏi chưa thể đổi thành 0.':'Đọc ngang hàng hỏng. Tám trong mười chiếc có xước. Hai chiếc hỏng còn lại không có xước.');
});
more('loai','Đếm theo lỗi','Đếm theo phiếu',once=>{
 let s='';
 if(!once){
  for(let i=0;i<2;i++){
   s+=tx(8,25+60*i,i?'Thiếu ngày':'Thiếu chữ ký',F,'start',15,650);
   for(let j=0;j<7+i;j++){
    const same=j<3,x=14+j*42,y=34+60*i;
    s+=rect(x,y,34,28,same?A:B,same?'var(--tint)':'var(--leaf)',4,1.5);
    s+=tx(x+17,y+20,same?['X','Y','Z'][j]:String(i?j+2:j-2),same?A:F,'middle',15,650);
   }
  }
  s+=tx(180,155,'7 + 8 = 15 lượt ghi lỗi',C,'middle',17,700);
 }else{
  const lab=['Chỉ thiếu chữ ký','Thiếu cả hai','Chỉ thiếu ngày'],n=[4,3,5];
  for(let i=0;i<3;i++){
   const y=12+43*i;
   s+=tx(141,y+21,lab[i],F,'end');
   for(let j=0;j<n[i];j++){
    let x=152+j*31;
    s+=rect(x,y,26,29,i===1?A:B,i===1?'var(--tint)':'var(--leaf)',3,1.5);
    s+=tx(x+13,y+20,i===1?['X','Y','Z'][j]:String(j+1+(i?4:0)),i===1?A:F,'middle',15,650);
   }
   s+=tx(337,y+21,n[i],C,'middle',17,700);
  }
  s+=tx(180,155,'4 + 3 + 5 = 12 phiếu',C,'middle',17,700);
 }
 return fig(s,169,once?'X, Y, Z sang một hàng riêng và mỗi mã chỉ còn một lần. Mỗi ô là một phiếu bị loại.':'Mỗi ô là một lần ghi lỗi. Ba mã X, Y, Z đều có mặt ở cả hai hàng. Các số là mã giả của những phiếu còn lại.');
});
more('chuyen','x là dự báo','x là thực tế',flip=>{
 const X=x=>42+x*9,Y=y=>217-y*9;
 let s=tx(9,17,flip?'y · Dự báo (phút)':'y · Thực tế (phút)',F,'start',15,650)+tx(346,18,flip?'y = x + 2':'y = x − 2',C,'end',16,700);
 for(let i=0;i<=20;i+=5){
  s+=line(X(0),Y(i),X(20),Y(i),i?B:M)+line(X(i),Y(0),X(i),Y(20),i?B:M);
  s+=tx(33,Y(i)+5,i,M,'end',14)+tx(X(i),238,i,M,'middle',14)
 }
 s+=tx(131,261,flip?'x · Thực tế (phút)':'x · Dự báo (phút)',F,'middle',15,650);
 s+=line(X(0),Y(0),X(20),Y(20),M,1.8,'5 4')+line(X(flip?0:2),Y(flip?2:0),X(flip?18:20),Y(flip?20:18),C,2.3);
 let points=[5,10,15].map((v,i)=>flip?[v,v+2]:[v+2,v]);
 for(let j=0;j<3;j++){
  const [x,y]=points[j],letter='ABC'[j];
  s+=line(X(x),Y(x),X(x),Y(y),A,2)+dot(X(x),Y(y),C,4);
  s+=tx(X(x)+(flip?-12:13),Y(y)+(flip?-5:16),letter,F,'middle',15,700);
  s+=tx(241,65+j*31,letter+'   ('+x+', '+y+')',F,'start',15,600);
 }
 s+=line(242,161,270,161,M,1.8,'5 4')+tx(281,166,'y = x',M,'start',15);
 s+=tx(243,197,'Dự báo',M,'start',14)+tx(243,217,'trừ thực tế',M,'start',14)+tx(243,242,'+2 phút',C,'start',17,700);
 return fig(s,273,flip?'Đổi hai trục. Ba điểm nay ở trên đường nét đứt. Dự báo trừ thực tế vẫn bằng +2 phút.':'Dùng bảng gốc. Ba điểm nằm dưới đường nét đứt vì thực tế sớm hơn dự báo hai phút. Đây chưa phải giờ theo lịch.');
});

window.hinh02=(a,solved,second)=>{
 if(!renderers[a.kind])return '';
 const buttons=solved?'<div class="row controls noPrint">'+names[a.kind].map((v,i)=>'<button data-alt="'+i+'" aria-pressed="'+(+second===i)+'">'+e(v)+'</button>').join('')+'</div>':'';
 return buttons+renderers[a.kind](solved,second,a);
};
})();
