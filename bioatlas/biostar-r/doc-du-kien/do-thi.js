/* BioAtlas · Đọc dữ kiện. Dùng cùng thước vẽ cho bài, ảnh động theo nấc và bản in. */
'use strict';
function docHinh(d,i=0,revealed=false,option=0){
 const z=d.steps[i],val=z.rows||d.steps[0].rows,format=x=>String(x).replace('.',','), E=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const ink='#302921',grey='#615449',a='#126859',sky='#365883',b='#9d421e',on='#fffaf2',line='#d5cabb',wash='#e8e0d1',light='#d8eae4',sand='#ffdebf',gap='#80725f',font='Segoe UI,Arial,sans-serif'
 let v='',height=205,extra=''
 function text(x,y,s,size=18,color=ink,w=550,anchor='start'){v+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+w+'" fill="'+color+'" text-anchor="'+anchor+'">'+E(s)+'</text>'}
 function rect(x,y,w,h,c,r=4,stroke='none',dash=''){v+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="1.6" stroke-dasharray="'+dash+'"/>'}
 function rule(x1,y1,x2,y2,c=line,w=1.6,dash=''){v+='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'}
 function dot(x,y,r=6,c=a){v+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
 const mid=(x,y,s,size=18,c=ink,w=600)=>text(x,y,s,size,c,w,'middle')
 const row=(j,y)=>[j, ...val[j]].forEach((s,k)=>{if(k)text([0,22,205,423][k],y,s,19)})
 if(d.n===24){
   const cut=i===2?.0125:.05,px=x=>58+x*8100
   height=221
   text(20,27,'p đủ số',17,grey,650);text(618,27,'Quy tắc   p '+(i?'≤':'<')+' '+format(cut),17,b,700,'end')
   for(let j=0;j<4;j++){let y=56+j*36;rule(58,y,545,y);text(20,y+6,val[j][0],18);let x=px([.0496,.0504,.05,.0125][j])
    dot(x,y,7,revealed&&[j===0||j===3,j!==1,j===3][i]?a:sky);text(620,y+6,val[j][1],18,ink,600,'end')}
   rule(px(cut),39,px(cut),182,b,2.2,'4 4')
   for(let j=0;j<7;j++){let x=px(j/100);rule(x,180,x,186,gap);mid(x,207,j?'0,0'+j:'0',16,grey)}
   extra='Đường đứt chỉ ngưỡng. So các số ở mép phải nếu hai chấm quá gần.'
 }else if(d.n===114){
   height=233;let y=54
   rect(22,14,20,15,a,2);text(50,28,'Mượn truyện',17);rect(226,14,20,15,wash,2,line);text(255,28,'Mượn loại khác',17)
   text(620,28,'Đơn vị  ·  lượt',16,grey,550,'end')
   ;[0,1].forEach(k=>{for(let j=0;j<2;j++){
    const [m,n]=val[j][1+k].split(' / ').map(Number)
    text(20,y+16,k===0?'Đầu':'Sau',18,k?b:sky);text(83,y+16,val[j][0],18)
    let ww=i===1?305:n*2.08
    rect(142,y,ww,21,wash,2,line);rect(142,y,ww*m/n,21,a,2)
    text(618,y+16,m+' / '+n,18,ink,650,'end');y+=34
    if(j===1)y+=12
   }})
   extra=i===1?'Mỗi thanh chiếm một nửa trọng số trong tuần.':'Độ dài của thanh biểu diễn tổng lượt của mỗi nơi.'
   text(20,220,extra,16,grey,500)
 }else if(d.n===123){
   height=204
   for(let j=0;j<12;j++){let x=32+(j%6)*98,y=j<6?25:89,k=j===8&&i
    rect(x,y,82,45,j<8?light:k?sand:on,5,j<8?a:k?b:gap,j>=8&&!k?'4 3':'')
    text(x+11,y+29,String.fromCharCode(65+j),20);text(x+60,y+29,j<8?'✓':k?'×':'?',23,j<8?a:k?b:grey,700,'middle')}
   text(32,159,'✓  Đúng',17,a); text(174,159,'×  Sai',17,b); text(286,159,'?  Chưa kiểm',17,grey)
   if(i===2){text(32,188,'Ảnh thêm',17,grey);for(let j=0;j<3;j++){rect(140+51*j,167,42,27,light,4,a);mid(161+j*51,187,'A',17,a)}}
   else text(32,188,'Mỗi ô là một ngăn có mã riêng.',17,grey)
 }else if(d.n===125){
   const total=i===2?34:20,u=550/total; height=186
   text(34,26,'Xếp từ dày đến mỏng',17);text(600,26,'Vạch  '+(i===1?'>':'≥')+' '+total/2+' trang',18,b,700,'end')
   let start=34
   for(const [j,n]of [10,6,3,1].entries()){
     let w=n*u
     rect(start,73,w-1,40,[a,sky,b,grey][j],1)
     mid(start+w/2,99,'ABCD'[j],j===3&&i===2?14:18,on)
     start+=w
   }
   if(i===2)rect(start+1,73,14*u-2,40,wash,2,gap,'4 3')
   rule(309,45,309,129,b,2.8,'5 4')
   for(let n of (i===2?[0,10,17,20,34]:[0,10,16,20])){rule(34+n*u,120,34+n*u,127,gap);mid(34+n*u,146,n,17,grey)}
   text(34,174,'A  10 tr.       B  6 tr.       C  3 tr.       D  1 tr.',17,ink)
   if(i===2)text(608,174,'Viền đứt  ·  chưa nhận',16,grey,500,'end')
 }else if(d.n===136){
   height=201
   text(24,27,'Quầy',17,grey);text(134,27,'Mỗi dấu đại diện một vé bán',17,grey);text(610,27,'Vé trả / vé bán',16,grey,600,'end')
   val.forEach((r,j)=>{let y=59+j*45;text(24,y+6,r[0],19);if(!+r[2])text(133,y+7,'Không bán vé nào',18,grey,500)
    for(let k=0;k<+r[2];k++){let x=140+33*k
     if(r[1]==='?'){rect(x-12,y-12,24,24,on,3,gap,'3 2');mid(x,y+6,'?',17,grey)}
     else {let yes=k<+r[1];rect(x-12,y-12,24,24,yes?a:wash,3,yes?a:line);if(yes)mid(x,y+6,'T',16,on)}
    }text(608,y+6,r[1]+' / '+r[2],20,ink,650,'end')})
   text(25,190,'T  Đã trả       Ô đặc nhạt  Chưa trả       ?  Chưa có thông tin',16,grey,550)
 }else if(d.n===138){
   height=205;let tx=t=>({'08:00':232,'09:00':400,'09:02':545})[t]
   for(let t of ['08:00','09:00','09:02']){mid(tx(t),26,t,17,grey);rule(tx(t),35,tx(t),166,line,1.4,'3 4')}
   val.forEach(([name,t,r],j)=>{let y=58+45*j;text(22,y+6,name,19);rule(177,y,600,y,line,1.6)
    rect(tx(t)-33,y-16,66,32,r==='V2'?sand:light,4,r==='V2'?b:a);mid(tx(t),y+6,r,18,r==='V2'?b:a)
   })
   text(22,192,'Mỗi nhãn chỉ xác nhận một lần quan sát. Các mốc cách đều để dễ đọc.',16,grey,500)
 }else if(d.n===143){
  height=211
  const labels='ABCDEFGHIJK'
  const state=(r,j)=>{
   const id=labels[j];if(i!==2&&j===10||i===2&&r===0&&j===10)return '–'
   if(i===2&&r&&j===9&&!revealed)return '?'
   if(!revealed){
    if(i===0)return '·'
    if(!r)return j===2?'×':'✓'
    return j===2?'✓':'·'
   }
   let err=i===2?[['K'],['H','J'],['K','J']][option%3]:[i===0&&option%2===0?'C':'H']
   return (r===0?id==='C':err.includes(id))?'×':'✓'
  }
  for(let j=0;j<11;j++){
   let x=102+48*j;mid(x,27,labels[j],17,j===10?grey:ink)
   for(let r=0;r<2;r++){
    let k=state(r,j),y=39+46*r
    rect(x-20,y,40,36,k==='×'?sand:k==='✓'?light:k==='–'?wash:on,4,k==='×'?b:k==='✓'?a:gap,k==='?'?'4 2':'')
    mid(x,y+25,k,21,k==='×'?b:k==='✓'?a:grey,700)
   }
  }
  rect(556,5,53,125,'none',6,b,'5 4')
  text(15,64,'Mai',18);text(15,110,'Tú',18)
  text(16,155,'✓  Đúng      ×  Sai      ·  Chưa rõ      ?  Chưa đọc      –  Ngoài sổ',17,grey)
  text(16,190,revealed?'Một cách điền phù hợp. Chỉ tính A–J.':'Viền đứt  ·  K nằm ngoài phạm vi A–J.',17,b)
 }else if(d.n===144){
   height=207;text(23,27,'Gửi',17);text(599,27,'Nhận',17,ink,550,'end')
   mid(320,27,revealed?'Ghép theo mã':'Dòng trên giấy',17,grey,550)
   for(let j=0;j<3;j++){
    let y=45+j*51,src=val[j][1],target=val[j][2],k=val.findIndex(x=>x[2][0]===src[0])
    rect(20,y,145,40,light,5,a);rect(475,y,145,40,i===1&&j===0?sand:wash,5,gap)
    mid(92,y+27,src,21,a);mid(547,y+27,target,21,ink)
    if(revealed){
     if(k<0){rule(166,y+20,310,y+20,b,2,'5 4');text(319,y+25,'?',22,b)}
     else{let e=65+51*k;v+='<path d="M165 '+(y+20)+' C285 '+(y+20)+' 355 '+e+' 475 '+e+'" stroke="'+[a,b,sky][j]+'" stroke-width="3" fill="none"/>'}
    }else mid(320,y+25,j+1,18,grey)
   }
 }
 return '<svg role="img" aria-label="'+E(d.title+' · '+z.label)+'" viewBox="0 0 640 '+height+'" xmlns="http://www.w3.org/2000/svg" font-family="'+font+'" style="display:block;width:100%;height:auto;background:'+on+'"><title>'+E(z.label)+'</title><rect width="640" height="'+height+'" fill="'+on+'"/>'+v+'</svg>'
}
if(typeof module!=='undefined'&&module.exports)module.exports=docHinh;
