/* Five annotated plates. All coordinates, shapes and labels are drawn here. */
(() => {
  'use strict';
  const ink='#302d28', rust='#a74423', fire='#d05a32', pine='#126b61', sea='#23897c', gold='#dca332', paper='#fffaf0';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,f='none',s=ink,w=1,attrs='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attrs}/>`;
  const oval=(x,y,rx,ry,f,s=ink,w=1,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attrs}/>`;
  const dot=(x,y,r,f,s='none',w=1)=>oval(x,y,r,r,f,s,w);
  const g=(t,content)=>`<g transform="${t}">${content}</g>`;
  const label=(x,y,t,c=ink,a='middle',z=15)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" fill="${c}" font-family="Segoe UI,Arial,sans-serif" font-weight="600">${t}</text>`;
  const lead=(x,y,d)=>path(`M${x} ${y}${d}`,'none',ink,1.1)+dot(x,y,3,ink,paper,1);
  const flow=(d,c,w=3)=>path(d,'none',c,w)+path(d,'none',paper,Math.max(.8,w*.35),'class="atlas-flux" stroke-dasharray="3 17" opacity=".85"');
  const tip=(x,y,a,c,z=1)=>g(`translate(${x} ${y}) rotate(${a}) scale(${z})`,path('M0 0L-13 -6L-10 0L-13 6Z',c,c,.7));
  const arrow=(x,y,a,length,c,w=3,z=1)=>g(`translate(${x} ${y}) rotate(${a})`,flow('M0 0H'+(length-z*8),c,w)+tip(length,0,0,c,z));
  const halo=(x,y,r)=>dot(x,y,r,'#efe9d9')+oval(x,y,r+8,r+8,'none','#cdbe9f',.8,'stroke-dasharray="3 6"')+repeat(4,i=>g(`translate(${x} ${y}) rotate(${i*90})`,path(`M${r+2} 0h12m-6 -4v8`,'none','#b9a98c',1)));
  let serial=0;
  window.coverArt=(subject)=>{
    const id='plate-'+(++serial)+'-';
    const paint=name=>'url(#'+id+name+')';
    const hatch=paint('lines'),silver=paint('silver'),cold=paint('cool'),hot=paint('warm');
    const gradient=(key,colors,radial=false)=>{
      const type=radial?'radialGradient':'linearGradient';
      return `<${type} id="${id+key}" ${radial?'cx=".32" cy=".25" r=".8"':'x2="0" y2="1"'}>`+colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')+`</${type}>`;
    };
    const defs=`<defs><pattern id="${id}lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#382f24" stroke-width=".7" opacity=".42"/></pattern>`+
      gradient('silver',['#a99880','#efe5d2','#fffdf2','#e6d7c1','#ab9982','#d2c4ae'])+
      gradient('cool',['#6eaea3','#cfece0','#9dd6c8','#66ab9e'])+gradient('warm',['#d7673c','#ffc68c','#ffdbad','#e77a50'])+
      gradient('seed',['#fff6b4','#efbe41','#bc7319'],true)+gradient('green',['#e8efad','#91b55e','#486940'],true)+
      gradient('leaf',['#b0c57f','#70996c','#28634f'])+gradient('water',['#eefcf6','#a3ddd4','#459f97'],true)+
      gradient('tower',['#95cbc1','#dbedda','#fff2cc','#f4b888','#e39768'])+'</defs>';
    function exchanger(){
      const collar=(x,r,b)=>g(`translate(${x} 165)`,path(`M0 -${r}h${b}a${r*.19} ${r} 0 0 1 0 ${2*r}h-${b}a${r*.19} ${r} 0 0 1 0 -${2*r}Z`,silver,ink,1.6)+
        path(`M${b} -${r}a${r*.19} ${r} 0 0 0 0 ${2*r}`,'none',ink,1.4)+
        path(`M0 ${r*.4}h${b}l6 ${r*.4}h-${b}z`,hatch,'none'));
      const port=(x,y,a)=>g(`translate(${x} ${y}) rotate(${a})`,path('M-18 0v-42h36V0',silver,ink,1.6)+
        path('M-23 -44h46v9h-46Z',silver,ink,1.5)+path('M-11 0v-44h22V0',cold,pine,1)+
        path('M-17 -34h5v30h-5zm29 0h5v30h-5Z',hatch,'none'));
      return halo(250,165,131)+
        path('M42 136H452V194H42A8 29 0 0 1 42 136Z',silver,ink,1.6)+oval(452,165,8,29,silver,ink,1.5)+oval(452,165,5.5,23,hot,ink,1.2)+
        path('M98 86H398A19 79 0 0 1 398 244H98A19 79 0 0 1 98 86Z',silver,ink,1.8)+
        oval(398,165,19,79,silver,ink,1.6)+oval(398,165,14,72,hatch,ink,1)+
        path('M397 136H452A8 29 0 0 0 452 194H397A8 29 0 0 1 397 136Z',silver,ink,1.4)+
        collar(97,84,10)+collar(381,84,10)+
        path('M111 86H376V244H111Z',hatch,ink,1.2)+
        path('M112 93H375V237H112Z',cold,ink,1.2)+
        port(342,93,0)+port(146,237,180)+
        path('M110 136H377V194H110Z',silver,ink,1.5)+path('M110 136H377V194H110Z',hatch,'none')+
        path('M110 142H377V188H110Z',hot,ink,1.1)+
        path('M115 149H373M115 151H373','none','#ffe2b0',1)+
        path('M121 100h178M189 229h180','none','#cdf6e2',1.2)+
        flow('M342 45V100Q342 114 326 114H143',pine,4)+tip(136,114,180,pine)+
        flow('M357 215H161Q146 215 146 230V278',pine,4)+tip(146,286,90,pine)+
        arrow(17,165,0,62,rust,4)+arrow(125,165,0,105,rust,4)+arrow(246,165,0,108,rust,4)+arrow(407,165,0,77,rust,4)+
        [174,246,318].map(x=>arrow(x,148,-90,24,rust,2.8,.72)+arrow(x,182,90,23,rust,2.8,.72)).join('')+
        label(42,124,'Nóng vào',rust)+label(456,221,'Nóng ra',rust)+label(342,32,'Lạnh vào',pine)+label(146,307,'Lạnh ra',pine)+
        lead(220,105,'V58H158')+label(158,48,'Khe vành khăn')+
        lead(284,191,'V272H319')+label(323,291,'Ống trong')+
        lead(250,199,'L259 207V266H220')+label(219,285,'Nhiệt',rust);
    }
    function column(){
      const pipe=(d,c)=>path(d,'none',ink,8)+path(d,'none',paper,6.2)+flow(d,c,4.5);
      const drum=(x,y,c,f)=>g(`translate(${x} ${y})`,dot(0,0,27,silver,ink,1.6)+dot(0,0,22,f,ink,1.1)+path('M-30 6H-15L-8 -10L2 10L10 -9L16 6H30','none',ink,4)+path('M-30 6H-15L-8 -10L2 10L10 -9L16 6H30','none',c,2.1));
      const body='M137 77Q137 43 190 43Q243 43 243 77V253Q243 284 190 284Q137 284 137 253Z';
      return halo(240,165,124)+
        path(body,silver,ink,1.8)+path(body,hatch,'none')+
        path('M145 77Q145 52 190 52Q235 52 235 77V253Q235 275 190 275Q145 275 145 253Z',paint('tower'),ink,1.3)+
        path('M146 254Q167 248 189 254T234 254Q230 275 190 275Q154 275 146 254Z',cold,pine,1.2)+
        repeat(6,i=>g(`translate(${i%2?235:145} ${85+i*31}) scale(${i%2?-1:1} 1)`,
          path('M0 0H74V18H69V3H0Z',silver,ink,1.15)+path('M0 -6Q14 -9 23 -6T49 -6T73 -6V0H0Z','#65aa9d',pine,.75)+
          repeat(4,j=>path(`M${18+11*j} 0v-4h5v4`,paper,ink,.85)+dot(21+j*11,-9-j%2*3,1.8,paper,rust,.85))+
          arrow(81,-4,90,24,pine,2.3,.62)+arrow(37,-9,-90,14,rust,2,.55)))+
        pipe('M190 52V25H349V41',fire)+tip(292,25,0,rust,.86)+
        pipe('M349 88V116H477',pine)+tip(483,116,0,pine)+
        pipe('M349 116H278Q265 116 265 104V85H235',pine)+tip(226,85,180,pine,.94)+dot(349,116,4,pine,ink,.9)+
        pipe('M190 274V302H477',pine)+tip(483,302,0,pine)+
        pipe('M349 302V285',pine)+dot(349,302,4,pine,ink,.9)+
        pipe('M349 231V207H269Q255 207 255 221V248H235',fire)+tip(226,248,180,rust,.94)+
        drum(349,65,sea,cold)+drum(349,258,fire,hot)+
        pipe('M23 160H145',gold)+tip(155,160,0,ink,.9)+
        label(83,146,'Nhập liệu')+label(390,70,'Ngưng tụ',pine,'start')+label(390,264,'Đun sôi',rust,'start')+
        label(307,105,'Hồi lưu',pine)+label(417,141,'Sản phẩm đỉnh',pine)+label(421,289,'Sản phẩm đáy',pine)+label(330,194,'Hơi trở lại',rust)+
        lead(161,115,'H94L77 98H43')+label(63,86,'Mâm')+
        arrow(53,261,-90,40,rust,3.3,.84)+arrow(97,222,90,40,pine,3.3,.84)+label(53,282,'Hơi',rust)+label(97,282,'Lỏng',pine);
    }
    function lipid(x,y,f,a,s=1){
      return g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        path('M-2 5L-2 15L-5 20L-4 26M2 5L3 25','none',ink,1.7)+dot(0,0,5.7,f,ink,1.05)+dot(-1.5,-1.5,1.65,'#ffffffaa'));
    }
    function membrane(){
      const molecule=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,dot(-6,-5,4,paper,pine,.9)+dot(6,-5,4,paper,pine,.9)+dot(0,1,6.6,paint('water'),pine,1));
      const solute=(x,y)=>g(`translate(${x} ${y})`,path('M-12 -3L-4 -12L8 -9L12 3L4 12L-8 9Z',paint('seed'),ink,1.2)+path('M-12 -3L-1 0L8 -9M-1 0L4 12','none','#7e5625',1));
      const wall=path('M-14 -9Q-15 -30 -28 -42C-43 -58 -61 -25 -48 -8Q-41 0 -47 15C-56 37 -32 52 -21 34Q-11 16 -14 -9Z',cold,ink,1.65)+path('M-32 -37Q-17 -13 -24 16T-38 31M-38 -23Q-44 -17 -34 -6T-37 19','none',pine,1.2)+path('M-23 33Q-8 5 -19 -28Q-23 -39 -30 -40Q-19 -20 -21 6T-32 37Z',hatch,'none');
      return halo(250,160,134)+
        path('M28 127C100 112 170 118 233 130V195C170 183 100 177 28 192ZM267 135C337 147 401 140 472 127V192C401 205 337 212 267 200Z','#f3cd9c','none')+
        repeat(28,i=>{
          const x=34+i*16, a=(i-13.5)*Math.PI/13.5;
          if(x>194&&x<306) return '';
          const y=130+11*Math.sin(a+.3);
          return lipid(x,y,hot,5*Math.cos(a),1.22)+lipid(x,y+65,hot,180+5*Math.cos(a),1.22);
        })+
        g('translate(250 164)',wall+g('scale(-1 1)',wall))+
        arrow(250,253,-90,180,pine,5,1.25)+molecule(250,116,.95)+molecule(250,165,.95)+molecule(250,211,.95)+
        [[52,82],[109,66],[173,91],[213,67],[303,86],[356,55],[409,92],[462,69],[81,251],[399,248]].map(([x,y])=>solute(x,y)).join('')+
        [[77,51],[137,91],[177,51],[208,105],[317,45],[347,100],[437,53],[465,101],[51,225],[120,231],[173,216],[193,257],[111,269],[289,231],[347,255],[373,229],[451,225],[449,268]].map(([x,y],i)=>molecule(x,y,i%2?.78:1)).join('')+
        label(25,26,'Ngoài tế bào',ink,'start')+label(249,47,'Nước đi ra',pine)+
        label(25,299,'Trong tế bào',ink,'start')+lead(277,185,'L317 218V277')+label(317,298,'Kênh nước')+
        lead(409,92,'L392 79V33')+label(395,23,'Chất tan khó thấm',rust);
    }
    function peas(){
      const leaf=(x,y,a,s)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        path('M0 0C9 -47 48 -50 95 -18C65 -17 53 15 0 0Z',paint('leaf'),ink,1.6)+
        path('M0 0Q24 -23 93 -18Q46 -11 0 0Z',hatch,'none')+
        path('M0 0Q38 -23 92 -18','none','#d2d995',1.7)+
        repeat(7,i=>{const x=10+i*9,y=-x*.48+x*x*.0031;return path(`M${x} ${y}q2 -10 ${4+i*1.5} ${-19+i*1.4}M${x} ${y}q12 2 15 ${8-i*.45}`,'none','#c9d991',.9)}));
      const seed=(x,y,green,s=1)=>g(`translate(${x} ${y}) scale(${s})`,
        path('M-18 -19C-8 -28 9 -29 20 -17Q33 2 19 19C10 30 -10 29 -21 16Q-32 -4 -18 -19Z',paint(green?'green':'seed'),ink,1.5)+
        path('M-18 -12Q-14 -20 -3 -21','none','#fff7c7',2.5)+
        path('M-23 10Q-4 32 18 11Q24 4 25 -4Q30 19 6 26Q-15 31 -23 10Z',hatch,'none')+
        path('M-6 20q7 1 10 -3','none',green?'#49613c':'#9f661d',1.6));
      const flower=g('translate(377 66) rotate(13)',
        path('M0 7Q-33 16 -42 -10C-58 -36 -31 -53 -7 -40Q14 -56 29 -36Q51 -9 0 7Z',paper,ink,1.3)+
        repeat(7,i=>path(`M-4 4Q${i*8-31} -3 ${i*8-31} ${-28-i%2*4}`,'none','#c69366',.95))+
        path('M0 6C3 -15 16 -29 39 -21Q61 -9 39 6Q23 17 0 6Z','#f7d5ae',ink,1.3)+
        path('M-6 5Q1 -16 16 -13T42 2Q2 22 -6 5Z',paper,ink,1.4)+path('M-11 12L-31 5L-11 3L6 -6L1 5L10 11Z',pine,ink,1));
      return halo(247,167,129)+leaf(350,113,73,1.06)+leaf(351,99,32,1.12)+
        path('M252 108Q307 107 341 82T438 91Q487 124 478 76Q475 50 453 65Q440 76 451 83Q463 89 464 76','none',ink,2.1,'class="atlas-vine"')+
        path('M258 118C295 116 338 83 380 76M343 83Q351 100 353 121','none',ink,6)+path('M258 118C295 116 338 83 380 76M343 83Q351 100 353 121','none','#62956b',3.5)+
        flower+leaf(329,87,208,.85)+leaf(326,85,258,.72)+
        g('translate(46 246) rotate(-24)',
          path('M-12 11C33 -8 41 -51 139 -60Q258 -72 319 -13L310 12Q130 -1 -12 11Z',paint('leaf'),ink,1.65)+
          path('M-6 10Q117 -64 313 -8Q291 50 154 53C50 56 43 21 -6 10Z','#b8d699',ink,1.8)+
          path('M7 9Q100 27 294 0Q265 42 148 49Q53 51 7 9Z',hatch,'none')+
          path('M30 2Q115 -53 288 -14M12 9Q103 -64 204 -46M30 17Q92 49 228 30','none','#dce5a6',1.7)+
          repeat(5,i=>path(`M${46+i*51} -12q7 -22 25 -21M${46+i*51} 21q6 15 26 15`,'none','#63844a',1.25))+
          seed(61,3,false,.83)+seed(109,-3,true,.96)+seed(161,-8,false,1.03)+seed(215,-8,false,1.01)+seed(266,-2,true,.87)+
          path('M-10 11Q55 19 171 22Q287 23 314 -15Q280 30 213 40Q88 60 -10 11Z',paint('leaf'),ink,1.5)+
          path('M-6 11Q66 34 164 33T297 5','none','#cde2a2',1.25)+
          path('M289 -36L318 -23L329 -11L316 13L284 27L300 0L286 -8L305 -10Z',paint('leaf'),ink,1.3))+
        lead(187,166,'V62H97')+label(96,51,'Vàng · AA hoặc Aa',rust)+
        lead(285,142,'L306 184V247H378')+label(380,268,'Xanh · aa',pine)+
        path('M41 251Q25 272 50 286T101 288Q121 273 105 268T87 279Q88 284 95 281','none',pine,1.6);
    }
    function envelope(){
      const bilayer=(x,y,outer)=>path(`M${x} ${y}h178v32h-178Z`,outer?'#f7dcab':'#b0d7c6','none')+repeat(18,i=>lipid(x+i*10+4,y,outer?hot:cold,0,.65)+lipid(x+i*10+4,y+32,cold,180,.65));
      const mesh=(x,y,n)=>g(`translate(${x} ${y})`,repeat(n,i=>g(`translate(0 ${i*11})`,
        (i===n-1?'':repeat(6,j=>path(`M${9+j*30} 0l${i%2?-7:7} 11M${14+j*30} 0l${i%2?-7:7} 11`,'none',rust,1.1)))+
        path('M1 0H177','none',ink,1.6)+repeat(14,j=>oval(j*12.8+6.2,0,5.8,3.7,(i+j)%2?'#f1c166':'#de7646',ink,.95)))));
      const sugar=(x,y)=>g(`translate(${x} ${y})`,path('M0 12V-5L-6 -15L0 -24L-5 -32M-5 -15L5 -18','none',ink,1.35)+
        [[-1,-6],[-6,-15],[0,-24],[-5,-32],[6,-18]].map(([cx,cy])=>dot(cx,cy,3.4,'#77ac8d',ink,.85)).join(''));
      const acid=(x,y)=>g(`translate(${x} ${y})`,repeat(7,j=>path(`M0 ${j*-11}l-4 -5 4 -6`,'none',pine,1.65)+dot(-4,-5-j*11,2.7,cold,ink,.85)));
      return halo(254,167,128)+path('M250 47V119M250 178V270','none','#a39779',1.2,'stroke-dasharray="3 5"')+
        [20,302].map(x=>path(`M${x} 216h178v55h-178Z`,'#e3efe4','none')+
          repeat(8,i=>dot(x+12+i*22,258+(i%3)*3,1.8,'#8ab8a9'))+bilayer(x,216,false)).join('')+
        mesh(20,121,8)+acid(51,166)+acid(105,148)+acid(147,178)+acid(183,159)+
        path('M302 141H480V209H302Z','#f5e6ca','none')+bilayer(302,102,true)+
        '<g class="atlas-strands">'+[317,347,378,440,467].map(x=>sugar(x,102)).join('')+'</g>'+
        path('M395 95Q404 107 395 142H419Q410 111 419 95Z',silver,ink,1.4)+oval(407,95,12,4,ink)+oval(407,95,6,2,paper)+
        mesh(302,176,2)+
        label(110,32,'Gram dương',pine,'middle',18)+label(391,32,'Gram âm',pine,'middle',18)+
        lead(333,118,'H274V81')+label(256,72,'Màng ngoài')+
        lead(174,136,'H218')+lead(339,176,'L298 136H281')+label(249,156,'Peptidoglycan',rust,'middle',14)+
        lead(159,238,'V278L183 294H195')+lead(340,238,'V278L316 294H305')+label(250,315,'Màng sinh chất');
    }
    const plates={N:[exchanger,'Hai dòng nóng và lạnh ngược chiều trong thiết bị ống lồng ống. Nhiệt đi qua thành ống trong.'],K:[column,'Cột chưng cất có hồi lưu, bộ ngưng tụ ở đỉnh và bộ đun sôi ở đáy.'],T:[membrane,'Môi trường ngoài có nhiều chất tan khó thấm hơn. Nước đi ra khỏi tế bào qua kênh nước.'],D:[peas,'Màu hạt đậu. A quy định màu vàng trội hoàn toàn so với a quy định màu xanh.'],V:[envelope,'Gram dương có peptidoglycan dày. Gram âm có lớp peptidoglycan mỏng và thêm màng ngoài.']};
    const [draw,title]=plates[subject]||plates.N;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 330" width="100%" style="height:auto;display:block" role="img" aria-label="${title}" stroke-linejoin="round" stroke-linecap="round"><title>${title}</title><style>@media(prefers-reduced-motion:no-preference){.atlas-flux{animation:atlasMoving 2.4s linear infinite}.atlas-vine{transform-origin:340px 82px;animation:atlasVine 4s ease-in-out infinite alternate}.atlas-strands{transform-origin:0 102px;animation:atlasSway 3s ease-in-out infinite alternate}}@keyframes atlasMoving{to{stroke-dashoffset:-20}}@keyframes atlasVine{to{transform:rotate(-2deg)}}@keyframes atlasSway{from{transform:skewX(-2deg)}to{transform:skewX(2deg)}}</style>${defs}${draw()}</svg>`;
  };
})();
