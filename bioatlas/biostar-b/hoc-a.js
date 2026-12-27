/* BioAtlas · bốn chương Biostar. Đọc ngoại tuyến. Không gửi dữ liệu người học. */
(()=>{
'use strict';
const $=(q,el=document)=>el.querySelector(q),$$=(q,el=document)=>[...el.querySelectorAll(q)],by=id=>document.getElementById(id);
const D=JSON.parse(by('noi').textContent), n=D.n, art=window.Art, cards=D.nav, card=cards.find(v=>v.n===n), root=document.documentElement;
const tag='ba.bsa.a1.',ONE=86400000,store=(key,val)=>{try{localStorage.setItem(tag+key,JSON.stringify(val));return true}catch(e){return false}};
function get(key,fallback){try{return JSON.parse(localStorage.getItem(tag+key))??fallback}catch(e){return fallback}}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const rich=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
const pad=num=>String(num).padStart(2,'0'),id=u=>'m'+u.i,num=u=>u.i?D.n+'.'+u.i:'Mở đầu',ordinal=x=>x===0?'00':pad(x),fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
const paths={
 menu:'M3 5h18v14H3zM9 5v14M5.5 9h1M5.5 12h1',
 book:'M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v15M6 8l3 1M6 12l3 1M15 9l3-1M15 13l3-1',
 search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
 pin:'M14 3l7 7-3 1-4 5-1 4-9-9 4-1 5-4zM8 16l-6 6',
 external:'M7 17 18 6M8 6h10v10',
 zoom:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
 mark:'M6 3h12v18l-6-4-6 4z',
 theme:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3q-6 9 0 18z',
 tick:'M4 13l5 5L20 6',note:'M5 15 17 3l4 4-12 12-6 1zM15 5l4 4M13 20h8',
 review:'M20 11a8 8 0 1 0-2 7M20 4v7h-7M12 8v5l3 1',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 close:'M5 5l14 14M5 19 19 5',copy:'M8 8h12v13H8zM16 5V3H4v13h1',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 chart:'M4 3v17h17M8 15v-3m5 3V6m5 9V9'
};
const icon=(name,size=17)=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const btn=(fn,name,label,c='',text='',more='')=>`<button data-act="${fn}" title="${esc(label)}" aria-label="${esc(label)}" class="${c}" ${more}>${name?icon(name):''}${text}</button>`;
const out=(url,title,c='textlink')=>`<a class="${c}" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${title}${icon('external',15)}</a>`;
const table=rows=>`<div class="scroll" tabindex="0" role="region" aria-label="Bảng dữ kiện"><table>${rows.map((row,i)=>`<tr>${row.map(cell=>i?`<td>${rich(cell)}</td>`:`<th scope="col">${rich(cell)}</th>`).join('')}</tr>`).join('')}</table></div>`;
const ext=(p,text='',cls='textlink')=>out(D.online?D.original:D.original+'#page='+p,text||(D.online?'Trang sách':'PDF · tr. '+p),cls);
const user=(m=n)=>{const v=get(m,{});return {q:{},notes:{},read:{},marks:{},essay:{},...v}};
const st=user(),file=card=>card.key+'.html',head=D.units?.[0],last=D.units?.at(-1),chapters=D.units||[];
const questions=n?[...chapters.filter(u=>u.quiz).map(u=>({k:id(u),q:u.quiz,label:num(u),place:id(u)})),...D.final.quiz.map((q,j)=>({k:'c'+j,q,label:'Vận dụng '+(j+1),place:'ca'}))]:[];
const findQ=key=>questions.find(q=>q.k===key),place=u=>u?'#'+id(u):'#bat-dau';
const unitOf=k=>chapters.find(u=>id(u)===k)||head;
let notice,limited=false;
function say(t){by('tin').textContent=t;by('tin').classList.add('show');clearTimeout(notice);notice=setTimeout(()=>by('tin').classList.remove('show'),2850)}
function save(){try{if(st.loc||Object.keys(st.q).length)localStorage.setItem('ba.bsb.v1.last',JSON.stringify({key:D.key,name:D.name,loc:st.loc||'bat-dau',at:Date.now()}))}catch(err){}if(!store(n,st)&&!limited){limited=true;say('Trình duyệt chưa cho lưu. Hãy tải bản ghi về máy.')}}
const sum=(a,col)=>a.reduce((s,q)=>s+q[col],0);
function nav(){
 return `<header class="top"><nav class="frame" aria-label="Điều hướng học tập">${n?btn('left','menu','Mục lục','bare switch-l','','aria-controls="trai"'):''}<a class="brand" href="index.html">${icon('book',24)}BioAtlas</a><span class="crumb">Biostar${n?' <i>/</i> '+pad(n):''}</span>
 ${n?`<a href="#bat-dau" class="navread">Đọc bài</a><a href="#ca" class="navcase">Vận dụng</a><a href="#thuc-hanh" class="navlab">Colab</a>`:`<a href="#chuong" class="navread">Các chương</a><a href="#so" class="navlab">Thực hành</a>`}
 <div class="tools">${n?btn('search','search','Tìm trong bài (/)','bare'):''}
 ${btn('type','','Cỡ chữ và giao diện','bare type','Aa')+btn('theme','theme','Đổi giao diện sáng hoặc tối','bare')}
 ${n?btn('right','book','Tra từ, xem hình hoặc ghi chú','bare switch-r','<span>Tra cứu</span>','aria-controls="phai"')+btn('review','review','Ôn tập','outline teal','<span>Ôn tập</span>'):''}
 </div></nav>${n?'<i id="flow"></i>':''}</header>`
}
function footer(){
 return `<footer class="frame"><div><b>BioAtlas</b> &nbsp; / &nbsp; The Biostar Handbook · 2nd Edition · 2024</div><div>${n?'<a href="index.html">Tủ sách Biostar</a>':''} <a href="#noi-dung">Về đầu trang ↑</a></div></footer>`
}
function kitButton(){
 if(!D.online)return ext(D.start,'PDF gốc','textlink');
 return `<button class="textlink" data-act="kit">${icon('book')} <span>${priv.size?'Ảnh đã mở':'Mở ảnh riêng'}</span></button>`
}
function intro(){
 return `<main id="noi-dung" class="frame home"><div class="hero"><div class="opening"><div class="over">Tin sinh học &nbsp; / &nbsp; Biostar</div>
 <h1>Đọc dữ liệu, <em>hiểu bằng chứng</em></h1>
 <p>Đi từ một chữ trên màn hình tới một kết luận có thể kiểm lại. Trong mỗi chương, hãy đoán trước, đổi một chi tiết trên hình rồi tự giải một tình huống mới.</p>
 <div class="row"><a class="primary" href="BS-005.html">Học từ đầu ${icon('next')}</a><a class="outline" href="#chuong">Chọn chương</a></div></div>
 <div class="heroart homeart">${art.cover(0)}<div class="legend">${cards.map(c=>`<a href="${file(c)}"><b>${pad(c.n)}</b> ${['Sinh học','Unix','Kiểm định','Suy luận'][cards.indexOf(c)]}</a>`).join('')}</div></div></div>
 <section id="chuong"><div class="sectiontop"><h2>Đợt A · Học sâu</h2><span>${sum(cards,'count')} mục &nbsp; · &nbsp; ${sum(cards,'labs')} hình tương tác</span></div>
 <div class="chaplist">${cards.map(c=>{
  const v=user(c.n),q=Object.keys(v.q).length;
  return `<article><a href="${file(c)}" class="citem"><div class="bookpic">${art.cover(c.n)}</div><div><div class="over">${pad(c.n)} &nbsp; / &nbsp; ${esc(c.subject)}</div><h3>${esc(c.name)}</h3><p>${esc(c.question)}</p><small>${c.count} mục &nbsp; · &nbsp; ${c.labs} hình thử${c.photos?' &nbsp; · &nbsp; '+c.photos+' trích đoạn':''}</small></div>${icon('next',22)}</a>
   <div class="resume"><span>Tr. ${c.start}–${c.last}${q?' &nbsp; · &nbsp; '+q+'/'+c.test+' câu đã làm':''}</span>${v.loc?`<a href="${file(c)}#${esc(v.loc)}">Đọc tiếp ${icon('next',15)}</a>`:`<a href="${file(c)}#m${c.spot}">Thử một hình ${icon('chart')}</a>`}</div></article>`
 }).join('')}</div></section>
 <div class="duo homeplan"><section><div class="over">Gợi ý học</div><h2>Chọn điểm bắt đầu</h2>
 <p><a href="BS-005.html">05</a> giúp gọi đúng tên thứ đã đo. Sang <a href="BS-019.html">19</a>, hãy xác nhận đúng tệp và đúng hàng trước khi đếm.</p>
 <p>Đã quen đọc bảng? Thử tìm một số đổi chỗ trong <a href="BS-024.html#m13">24.13</a>. Nếu chưa rõ một tỉ lệ đang nói về ai, hãy đọc <a href="BS-025.html#m1">25.1</a> trước rồi quay lại.</p>
 <p>Cuối chương có một bài mới, gợi ý từng bước và hai câu hẹn ôn. Hãy giữ câu trả lời đầu để tự đối chiếu.</p></section>
 <section id="so"><div class="over">Bốn sổ Google Colab</div><h2>Thực hành trên dữ liệu nhỏ</h2><p>Mở sổ và lưu một bản sao vào Drive của bạn. Đọc câu hỏi trước khi chạy từng ô. Các mẫu tự kiểm sẽ chỉ chỗ cần xem lại.</p>
 ${cards.map(c=>out(c.labURL,`<b>${pad(c.n)}</b> <span>${esc(c.name)}</span><small>${c.labCode} ô mã</small>`,'labrow')).join('')}</section></div>
 <details class="info"><summary>Ấn bản, hình ảnh và cách lưu tiến độ</summary><p>Bài học do BioAtlas biên soạn theo bốn chương của ${out('https://www.biostarhandbook.com/','The Biostar Handbook')} bản ngày 02/08/2024. Số trang là mốc của PDF này. Bản web của tác giả có thể đã thay đổi.</p>
 <p>${D.online?'Bản GitHub dùng hình do BioAtlas tự dựng, kèm mốc trang để đối chiếu với sách của bạn. Nếu có tệp Anh-sach.bsa của bản dùng riêng, vào một chương và chọn “Mở ảnh riêng”. Ảnh chỉ mở trong thẻ đó.':'Bản đọc cá nhân có '+sum(cards,'photos')+' vùng trích để đọc bảng, chú thích, ví dụ và hình từ PDF. Một trang có thể được đọc theo nhiều vùng. Vui lòng giữ các trích đoạn trong bản riêng.'}</p><p>Ghi chú và kết quả lưu trong trình duyệt trên thiết bị này. Bản tại máy và bản trên web lưu riêng. Với tệp mở trực tiếp, trình duyệt có thể tách từng trang. Bạn có thể sao lưu trong từng chương bằng nút Ôn tập.</p></details>
 </main>`
}

const figList=[],states={},codes=[],priv=new Map(),group=n?D.groups.map(([first,label,title,desc],i)=>({first,label,title,desc,units:chapters.filter(u=>u.i>=first&&u.i<(D.groups[i+1]?.[0]??999))})):[];
let current='bat-dau',rightMode='word',pinned=null,manual=null,term=null,lastFig=null;
const defaultFig=()=>figList.find(f=>f.at===current)||figList.find(f=>f.unit>=unitOf(current)?.i)||figList.at(-1);
const getFig=key=>figList.find(f=>f.key===key);
function pages(u){let p=u.fromPage||u.page;return 'Tr. '+p+(u.end>p?'–'+u.end:'')}
function toc(){
 return `<aside class="toc" id="trai" aria-label="Mục lục"><div class="side-title"><b>Mục lục</b><span>${D.count} mục</span>${btn('left','close','Đóng mục lục','narrow')}</div>
 <a href="#noi-dung" class="tocBack">${icon('book',15)} Đầu chương</a>
 ${group.map((g,j)=>`<details class="gp" ${!j?'open':''}><summary><b>${pad(j+1)}</b> ${esc(g.label)} ${icon('right',14)}</summary>
 ${g.units.map(u=>`<a data-loc="${id(u)}" href="${place(u)}" title="${esc(u.title)}"><i>${ordinal(u.i)}</i><span>${esc(u.short)}</span></a>`).join('')}</details>`).join('')}
 <div class="aftertoc"><a data-loc="thuc-hanh" href="#thuc-hanh">${icon('code')}Thực hành</a>
 <a data-loc="ca" href="#ca">${icon('note')}Ca vận dụng</a>
 <a data-loc="hen" href="#hen">${icon('review')}Ôn ngày 1 và 7</a>
 <a href="#nguon" data-loc="nguon">${icon('book')}Đối chiếu sách</a>
 <button data-act="quick">${icon('book')}Đọc nhanh</button><button data-act="marks">${icon('mark')}Đã lưu</button></div></aside>`
}
function right(){
 return `<aside class="rightbar" id="phai" aria-label="Tra cứu và ghi chú"><div class="rtabs">
 ${[['word','Tra từ'],['fig','Hình'],['notes','Ghi chú']].map(([k,name])=>`<button data-tab="${k}" aria-pressed="${rightMode===k}">${name}</button>`).join('')}
 ${btn('right','close','Thu cột bên phải','bare')}</div><div id="side"></div></aside>`
}
function quizHTML(item,review=false){
 let {k,q,label}=item;
 const order=[0,1,2];
 if(review){
   for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 }
 return `<div class="test" data-quiz="${k}" ${review?'data-quick="1"':''}>
 <div class="over">${k.startsWith('c')?'Vận dụng · '+label.slice(-1):'Tự kiểm · '+label}</div>
 <h4>${rich(q[0])}</h4>
 <div class="answers">${order.map((j,p)=>`<button class="ans" data-pick="${j}"><i>${'ABC'[p]}</i><span>${rich(q[j+1])}</span></button>`).join('')}</div>
 <div class="feedback" aria-live="polite"></div><div class="qfoot"><button data-why>Xem giải thích</button><small>${review?'':scoreLabel(st.q[k])}</small></div></div>`
}
const scoreLabel=q=>q?q.ok?(q.spaced?'Nhớ lại sau ≥ 24 giờ':q.assist?'Đúng khi đã xem gợi ý':'Lần gần nhất đúng'):'Cần xem lại':'Chưa làm';
function codeBlock(label,cmd,outcome,run,guide=''){
 let k=codes.push(run)-1,r=label==='R';
 return `<section class="codebox"><div><b>${esc(label)}</b>${run?`<button data-copy="${k}">${icon('copy',15)} ${r?'Chép mã đầy đủ':'Chép'}</button>`:''}</div>${guide?`<p>${rich(guide)}</p>`:''}<pre tabindex="0"><code>${esc(cmd)}</code></pre>
 ${outcome?`<details><summary>${r?'Kết quả đã chạy trong R':'Đối chiếu đầu ra'}</summary><pre tabindex="0">${esc(outcome)}</pre></details>`:''}
 ${r&&run!==cmd?`<details><summary>Toàn bộ mã chạy riêng</summary><pre tabindex="0"><code>${esc(run)}</code></pre></details>`:''}</section>`
}
function photo(f,side=false){
 let src=priv.get(f.key)||'trich/'+f.key+'.png';
 return `<button class="imgBtn" data-zoom="${f.key}" aria-label="Phóng to phần trích trang ${f.page}"><img src="${src}" width="${f.w}" height="${f.h}" loading="lazy" alt="${esc(f.title)}" decoding="async"></button><p class="caption">${rich(f.note)}</p>${side?ext(f.page):''}`
}
const sim=f=>`<div class="simbody" data-model="${f.key}">${art.render(f.key,states[f.key]??={})}</div>`;
function inlineFig(u,f){
 const key=f.id||f.key,isPic=!!f.id;
 let m={...f,key,unit:u.i,at:id(u),j:figList.length,label:num(u),pic:isPic};
 figList.push(m);
 const body=isPic?photo(m):sim(m);
 if(!isPic)m.title=body.match(/<h2>(.*?)<\/h2>/)?.[1]||u.short;
 return `<figure class="${isPic?'crop':'live'}" id="fig-${key}"><div class="figbar">
 ${isPic?ext(f.page,`<b>Tr. ${f.page}</b> · ${num(u)}`):`<b>${icon('chart',15)} Thử trên hình</b>`}
 <span><button data-pair="${key}" title="Đặt hai hình cạnh nhau" aria-label="Đặt hai hình cạnh nhau">So hình</button>${!isPic?`<button data-reset="${key}" title="Đặt lại hình" aria-label="Đặt lại hình">${icon('review',15)}</button>`:''}
 <button data-pin="${key}" aria-pressed="false">${icon('pin',15)} Ghim</button>
 <button data-zoom="${key}" title="Xem lớn" aria-label="Xem lớn">${icon('zoom',16)}</button></span></div>
 ${isPic?`<figcaption>${rich(f.title)}</figcaption>`:''}${body}</figure>`
}
function block(u,[kind,x,y,z,w]){
 switch(kind){
 case 'p':return `<p>${rich(x)}</p>`
 case '@':return `<h4>${rich(x)}</h4>`
 case '>':return `<aside class="cue">${rich(x)}</aside>`
 case '=':return `<div class="calc">${rich(x)}</div>`
 case 'table':return table(x)
 case 'pre':return codeBlock(x.replace(/^bash /,'Bash · '),y,z,x.startsWith('bash ')?y:null)
 case '^':return D.figs.filter(f=>f.u===u.i).map(f=>inlineFig(u,f)).join('')
 case '+':return inlineFig(u,{key:x})
 case 'R':return codeBlock('R',y,w,z,x)
 case 'think':return `<details class="think"><summary>${rich(x)}</summary><p>${rich(y)}</p></details>`
 case 'more':return `<div class="deeper"><h4>${rich(x)}</h4><p>${rich(y)}</p><p>${rich(z)}</p></div>`
 default:throw new Error('Kiểu đoạn chưa có '+kind)
 }
}
function unit(u){
 let k=id(u),next=chapters[chapters.indexOf(u)+1];
 return `<section class="unit tracked" id="${k}" data-idx="${u.i}"><div class="uline"><div class="over">${num(u)} <i>·</i> ${pages(u)}</div>
 <button data-mark="${k}" title="Đánh dấu mục này" aria-label="Đánh dấu mục này" aria-pressed="${!!st.marks[k]}">${icon('mark',18)}</button></div>
 <h3>${rich(u.title)}</h3>
 ${u.blocks.map((b,j)=>(D.online?`<template class="at-${j}"></template>`:'')+block(u,b)).join('')}${D.online?`<template class="at-${u.blocks.length}"></template>`:''}
 ${u.refs.length?`<details class="ref"><summary>Đọc đối chiếu · ${pages(u)}</summary><p>${ext(u.page,esc(u.t))}</p>${u.refs.map(k=>out(D.source[k][1],esc(D.source[k][0]))).join('')}</details>`:''}
 ${u.quiz?quizHTML(findQ(k)):''}
 ${u.i===D.labAt?`<div class="interlab"><b>${icon('code')} Đến lượt bạn</b><span>${rich(D.lab)}</span><a href="#thuc-hanh">Mở hướng dẫn Colab ${icon('next')}</a></div>`:''}
 <div class="endline"><button data-read="${k}" aria-pressed="${!!st.read[k]}">${icon('tick')} ${st.read[k]?'Đã đọc':'Đánh dấu đã đọc'}</button>
 <a href="${next?place(next):'#thuc-hanh'}">${next?esc(next.short):'Thực hành'} ${icon('next')}</a></div>
 </section>`
}
function groupView(g,i){
 return `<section class="section" id="g${i+1}"><div class="chapterhead"><div class="over">Phần ${pad(i+1)} &nbsp; / &nbsp; ${esc(g.label)}</div><h2>${rich(g.title)}</h2><p>${rich(g.desc)}</p></div>${g.units.map(unit).join('')}</section>`
}
function lab(){
 return `<section id="thuc-hanh" class="tracked section"><div class="chapterhead"><div class="over">Phòng thực hành &nbsp; / &nbsp; Colab</div><h2>${['Từ số đo đến câu viết','Kiểm tệp trước khi đếm','Tự kiểm một báo cáo mới','Ai đang được tính?'][cards.indexOf(card)]}</h2>
 <p>${rich(D.lab)}</p></div>
 <div class="sbook"><div class="over">${D.key}-A.ipynb &nbsp; · &nbsp; ${n===19?'Bash + ':''}Python &nbsp; · &nbsp; ${D.labCode} ô mã</div>
 <ol><li>Mở sổ dưới đây. Vào <b>Tệp → Lưu bản sao trong Drive</b> để giữ bài làm của riêng bạn. Chỉ cần CPU.</li>
 <li>Viết dự đoán ở đầu bài. Chạy từng ô bằng <kbd>Shift</kbd> + <kbd>Enter</kbd>. Quan sát từng đầu ra trước khi đổi số.</li>
 <li>Đến phần tự viết, thay <code>...</code> bằng lời giải của bạn. Chạy lại ô khai báo hàm rồi ô kiểm. Mở lời giải sau lần thử đầu.</li></ol>
 <div class="row">${out(D.labURL,'Mở Google Colab','primary')} <a href="${D.labFile}" download class="textlink">${icon('down')} Tải sổ</a></div>
 ${n===24?'<p>Muốn kiểm chéo bằng R? Có thể chép mã riêng ở từng mục hoặc <a href="BS-024.R" download>tải cả 21 ví dụ R</a>. Sổ Colab áp dụng cùng cách suy luận vào một bảng mới bằng Python.</p>':''}
 <p><small>Dữ liệu bài tập có sẵn trong sổ. Kết quả thực hành lưu riêng với trang này. ${D.online?'':'Nếu Google mở nhầm tài khoản hoặc bạn muốn giữ bản gốc, hãy tải sổ rồi dùng lệnh Tải sổ tay lên trong Colab.'}</small></p></div>
 <aside class="cue"><b>Khi đóng sổ</b><br>${rich(D.check)}</aside>
 <a class="textlink" href="#m${D.labAt}">${icon('back')} Trở lại ${n}.${D.labAt}</a></section>`
}

function essay(key,label,lines=4){return `<label class="writing">${label}<textarea rows="${lines}" data-essay="${key}" placeholder="Ghi câu trả lời của bạn ở đây…">${esc(st.essay[key])}</textarea></label>`}
function trial(){
 let c=D.final;
 return `<section id="ca" class="tracked section">
 <div class="chapterhead"><div class="over">Vận dụng &nbsp; / &nbsp; Dữ kiện mới</div><h2>${esc(c.title)}</h2><p>${rich(c.brief)}</p></div>
 ${table(c.rows)}<h4>${rich(c.task)}</h4>
 ${essay('case','Lời giải riêng của bạn',6)}
 <small class="persist">Tự lưu trên trình duyệt. Trang này không tự chấm phần viết.</small>
 ${c.hints.map((h,j)=>`<details class="think"><summary>Gợi ý ${j+1}</summary><p>${rich(h)}</p></details>`).join('')}
 <details class="thought" id="answer"><summary>So với lời giải và tự chấm</summary><p>${rich(c.answer)}</p>
 ${c.checks.map((t,j)=>`<label><input type="checkbox" data-grade="${j}" ${st.essay['ok'+j]?'checked':''}><span>${rich(t)}</span></label>`).join('')}
 <p class="grade"></p></details><h4>Kiểm tra lại từng quyết định</h4>
 ${c.quiz.map((_,j)=>quizHTML(findQ('c'+j))).join('')}</section>
 <section id="hen" class="tracked section">
 <div class="chapterhead"><div class="over">Ôn lại &nbsp; / &nbsp; 1 và 7 ngày</div><h2>Khi không còn nhìn bảng cũ</h2>
 <p>Đóng lời giải, thử viết lại với số mới. Mốc ôn tính từ lần đầu làm một câu tự kiểm hoặc viết lời giải vận dụng. Bạn có thể mở trước nếu muốn.</p></div>
 ${c.later.map(([d,quest,answer])=>`<details class="later"><summary>Ngày ${d} <span data-when="${d}"></span></summary><p>${rich(quest)}</p>${essay('day'+d,'Thử giải lại')}<details class="think"><summary>Xem lời giải</summary><p>${rich(answer)}</p></details></details>`).join('')}
 <div class="row">${btn('review','review','Mở sổ ôn','outline teal','Ôn trắc nghiệm')}${btn('export','down','Tải bản ghi chương này','textlink','Sao lưu sổ')}</div></section>`
}
function toWeb(u){
 const points=(D.related||[]).filter(a=>u?D.course&&a[4]===u.i:true);
 if(!points.length)return '';
 if(u)return `<details class="ref"><summary>Thử thêm theo bản web · ${points.length} câu</summary>${points.map(([hash,lab,t])=>`<a href="index.html#${hash}">${esc(lab)} · ${esc(t)} →</a>`).join('')}</details>`;
 return `<details class="info"><summary>Đối chiếu theo các bản web · ${points.length} mục</summary>${points.map(([hash,lab,t,detail])=>`<a class="srcrow" href="index.html#${hash}"><span><small>${esc(lab)}</small>${esc(t)}</span><small>${esc(detail)} →</small></a>`).join('')}</details>`
}
function sources(){
 let next=D.nextB,prev=D.prevB;
 return `<section id="nguon" class="tracked section"><div class="chapterhead"><div class="over">Nguồn &nbsp; / &nbsp; ${D.key}</div><h2>Đối chiếu với sách</h2>
 <p>Istvan Albert · <i>The Biostar Handbook</i>, ấn bản 2, bản PDF ngày 02/08/2024. Chương ${n}, <i>${esc(D.title)}</i>, tr. ${D.start}–${D.last}.</p></div>
 <p>${D.online?'Các biểu đồ trên web do BioAtlas dựng. Mốc trang giúp bạn mở sách mình có để đọc song song. Trang của tác giả có thể dùng một bản khác.':'Bản dùng riêng có '+D.figs.length+' vùng trích từ sách. Có cả đoạn chữ, mã, bảng và chú thích. Bấm vào từng vùng để phóng to hoặc chọn số trang để mở PDF tại máy.'} Phần dẫn giải, câu tự kiểm và tình huống cuối do BioAtlas biên soạn.</p>
 <div class="row">${ext(D.start,D.online?'Trang tác giả':'Mở chương trong PDF','outline')}${!D.online?`<a class="textlink" href="${D.preview}">Bản đọc trước</a>${n===24?'<a class="textlink" href="../26-Ba-nhanh/Biostar.html#mo-chuong">Bản mẫu 24</a>':''}`:''}</div>
 <details class="info"><summary>Bảng đối chiếu ${D.count} mục</summary>${chapters.filter(u=>u.i).map(u=>`<a class="srcrow" href="${place(u)}"><b>${num(u)}</b><span>${esc(u.t)}<small>${esc(u.short)}</small></span><small>${pages(u)}</small></a>`).join('')}</details>
 <details class="info"><summary>Tài liệu bổ sung và kiểm chứng</summary>${Object.values(D.source).map(([a,url])=>out(url,esc(a),'srcrow')).join('')}</details>
 ${toWeb()}<div class="row finalnext"><a class="textlink" href="${file(prev)}">${icon('back')} ${esc(prev.key)}</a><a class="primary" href="${file(next)}">${esc(next.key)} · ${esc(next.name)} ${icon('next')}</a></div>
 </section>`
}
function chapter(){
 const lastPlace=chapters.find(u=>id(u)===st.loc),resume=lastPlace&&lastPlace!==head;
 return `<main class="frame" id="noi-dung"><div class="hero"><div class="opening"><a class="back" href="index.html#handbook">${icon('back')} Handbook · 144 chương</a>
 <div class="over">Biostar &nbsp; / &nbsp; Chương ${pad(n)} &nbsp; · &nbsp; ${esc(D.subject)}</div>
 <h1>${esc(D.name)}</h1><div class="subtitle">${esc(D.title)}</div>
 <a href="#m${D.spot}" class="focus"><small>Câu hỏi dẫn đường</small><b>${esc(D.question)} ${icon('next')}</b></a>
 <div class="row"><a class="primary" href="${resume?place(lastPlace):'#bat-dau'}">${resume?'Đọc tiếp '+num(lastPlace):'Bắt đầu đọc'} ${icon('next')}</a>
 ${btn('gallery','chart','Xem các hình của chương','outline','Học qua hình')}${btn('quick','book','Mở bản đọc nhanh và chọn mục đào sâu','textlink','Đọc nhanh')}${resume?'<a href="#bat-dau" class="textlink">Từ đầu</a>':''}</div></div>
 <a href="#m${D.spot}" class="heroart">${art.cover(n)}<span>${esc(D.focus)} ${icon('next')}</span></a></div>
 <section class="progress"><div class="progresshead"><h2>Tiến độ và ôn lại</h2><button data-act="review">Sổ ôn ${icon('right',15)}</button></div>
 <div id="status"></div><div class="row">${btn('five','','Luyện năm câu','primary','Luyện 5 câu')}${btn('due','','Ôn câu sai hoặc đến hẹn','outline','Ôn câu sai hoặc đến hẹn')}<a class="outline" href="#ca">Làm bài vận dụng</a><a href="#thuc-hanh" class="textlink">${icon('code')} Thực hành Colab</a>${kitButton()}</div></section>
 <div id="bat-dau" class="readgrid">${toc()}<article class="reading">
 <section class="lead tracked" id="dan-nhap"><div class="over">Bắt đầu từ câu hỏi</div><h2>${esc(D.question)}</h2><p>${rich(D.open)}</p><p>${rich(D.base)}</p><p><b>Đích đến</b> &nbsp; ${rich(D.target)}</p></section>
 ${group.map(groupView).join('')}${lab()}${trial()}${sources()}</article>${right()}</div></main><button class="shade" aria-label="Đóng khung bên" data-act="hide"></button>`
}
const absDate=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
const dueNow=()=>questions.filter(({k})=>st.q[k]&&(!st.q[k].ok||st.q[k].due<=Date.now()));
function stats(){
 const l=questions.length,results=Object.values(st.q),done=results.length,ok=results.filter(x=>x.ok).length,spaced=results.filter(x=>x.spaced).length;
 const bar=(t,v)=>`<div><div>${t}<b>${v} / ${l}</b></div><progress value="${v}" max="${l}">${v}</progress></div>`;
 by('status').innerHTML=`<div class="bars">${bar('Câu đã làm',done)+bar('Đúng lại sau ít nhất 24 giờ',spaced)}</div><small>${ok} câu đúng lần gần nhất &nbsp; · &nbsp; ${dueNow().length} cần ôn &nbsp; · &nbsp; ${Object.values(st.read).filter(Boolean).length} / ${chapters.length} phần đã đọc &nbsp; · &nbsp; ${D.figs.length?D.figs.length+' vùng trích sách':'Tr. '+D.start+'–'+D.last}</small>`;
 for(let [k,q] of Object.entries(st.q)){
   let link=$('a[data-loc="'+k+'"]');
   if(link)link.dataset.done=q.ok?'yes':'no';
 }
 for(let el of $$('[data-when]')){
  let v=st.start+(+el.dataset.when)*ONE;
  el.textContent=!st.start?'Mở sớm':(v<=Date.now()?'Có thể ôn · ':'Hẹn ')+absDate(v)
 }
 $('.grade').textContent=[0,1,2].filter(j=>st.essay['ok'+j]).length+' / 3 ý bạn tự xác nhận';
}
function showWord(){
 let u=unitOf(current),here=D.glossary.filter(t=>t[0]===u.i);
 let x=term??D.glossary.indexOf(here[0]);if(x<0||!D.glossary[x])x=0;
 const [i,vi,en,ex,eg]=D.glossary[x];
 const defU=chapters.find(z=>z.i===i);
 by('side').innerHTML=`<h3>Ghi chú khi đọc</h3>
 <label class="lookup">Tra từ trong chương<select id="tu">${D.glossary.map(([at,v,e],j)=>`<option value="${j}" ${j===x?'selected':''}>${esc(v)} · ${esc(e)}</option>`).join('')}</select></label>
 <section class="definition"><h4>${rich(vi)}</h4><small>${rich(en)}</small><p>${rich(ex)}</p>${eg?`<p class="termex">${rich(eg)}</p>`:''}<a class="textlink" href="${place(defU)}">Đến ${num(defU)} ${icon('next',14)}</a></section>
 <div class="related"><b>${num(u)} · ${esc(u.short)}</b>
 ${here.map(t=>`<button data-term="${D.glossary.indexOf(t)}" aria-pressed="${D.glossary.indexOf(t)===x}">${esc(t[1])}</button>`).join('')}</div>
 ${term!=null?'<button class="textlink" data-act="auto-word">Theo từ ở mục đang đọc</button>':''}
 <details class="basis"><summary>Nền cần nhớ</summary><p>${rich(D.base)}</p>${group.map(g=>`<a href="#m${g.first}">${esc(g.label)}<small>${rich(g.desc)}</small></a>`).join('')}</details>
 <button class="textlink" data-act="search">${icon('search',14)} Tìm trong ${D.glossary.length} thuật ngữ</button>`
}

function showFig(force=false){
 const f=getFig(pinned||manual||lastFig)||defaultFig();
 if(!force&&by('side').dataset.last===f.key)return;
 by('side').dataset.last=f.key;
 by('side').innerHTML=`<div class="pswitch"><button data-step="-1" ${!f.j?'disabled':''} aria-label="Hình trước">${icon('left')}</button>
 <b>${f.label} · ${f.j+1}/${figList.length}</b>
 <button data-step="1" ${f.j===figList.length-1?'disabled':''} aria-label="Hình tiếp theo">${icon('right')}</button></div>
 <div class="sidepic"><div class="figbar"><button data-pin="${f.key}" aria-pressed="${!!pinned}">${icon('pin',15)} ${pinned?'Bỏ ghim':'Ghim'}</button>
 <span>${!f.pic?`<button data-reset="${f.key}" aria-label="Đặt lại hình">${icon('review',15)}</button>`:''}
 <button data-zoom="${f.key}">${icon('zoom',15)} Xem lớn</button></span></div>
 ${f.pic?`<h3>${rich(f.title)}</h3>${photo(f,true)}`:sim(f)}</div>
 <a class="textlink" href="#fig-${f.key}">${icon('back')} Đến hình trong bài</a>
 <div class="row">${manual||pinned?'<button class="outline" data-act="follow">Theo mạch đọc</button>':'<small>Đang theo mạch đọc</small>'}
 <button class="textlink" data-pair="${f.key}">So hai hình</button><button class="textlink" data-act="gallery">Tất cả hình</button></div>`
}
const noteTitle=k=>chapters.find(u=>id(u)===k)?.short||({'ca':'Ca vận dụng','hen':'Ôn lại','nguon':'Đối chiếu','thuc-hanh':'Colab'}[k])||'Dẫn nhập';
function showNotes(){
 let k=current==='bat-dau'?'dan-nhap':current;
 by('side').innerHTML=`<h3>${esc(noteTitle(k))}</h3><label class="lookup">Ghi chú riêng<textarea data-note="${k}" rows="8" placeholder="Điều mình muốn nhớ hoặc chưa hiểu…">${esc(st.notes[k])}</textarea></label>
 <small>Lưu riêng theo phần trong trình duyệt.</small>
 <div class="row">${btn('marks','mark','Xem mục đã lưu','textlink','Mục đã lưu')}${btn('export','down','Tải sổ','textlink','Sao lưu')}</div>`
}
function showSide(){
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===rightMode));
 by('side').removeAttribute('data-last');
 if(rightMode==='word')showWord();else if(rightMode==='fig')showFig(true);else showNotes()
}
function revealRight(mode){
 rightMode=mode;root.classList.remove('noright','lshow');root.classList.toggle('rshow',matchMedia('(max-width: 1110px)').matches);
 by('phai').scrollTop=0;showSide();switchRes()
}
const updatePins=()=>{$$('figure [data-pin]').forEach(el=>{
  let on=el.dataset.pin===pinned;
  el.setAttribute('aria-pressed',on);el.innerHTML=icon('pin',15)+(on?' Bỏ ghim':' Ghim')
})};
function pin(f){
 if(pinned===f){pinned=null;manual=null;revealRight('word');say('Đã bỏ ghim và trở về tra từ')}
 else{pinned=f;manual=null;revealRight('fig');say('Đã ghim. Hình vẫn ở đây khi bạn cuộn bài.')}
 updatePins();
}
let anchors=[],drawings=[],raf=0;
function track(){
 raf=0;
 let y=scrollY,at=y+Math.min(235,innerHeight*.29),end=y+innerHeight>=document.documentElement.scrollHeight-8;
 by('flow').style.width=(end?100:100*y/Math.max(1,root.scrollHeight-innerHeight))+'%';
 let selected=anchors[0]?.id;
 for(let el of anchors)if(el.getBoundingClientRect().top+y<=at)selected=el.id;else break;
 if(end)selected='nguon';
 if(selected&&selected!==current){
   current=selected;
   const lab=current==='thuc-hanh',apply=current==='ca'||current==='hen';
   $('.navlab').classList.toggle('now',lab);$('.navcase').classList.toggle('now',apply);
   $('.navread').classList.toggle('idle',lab||apply);
   let active=$('.toc [data-loc="'+current+'"]'),prev=$('.toc [aria-current]');
   prev?.removeAttribute('aria-current');
   if(active){
    active.setAttribute('aria-current','location');
    if(active.closest('details')&&!active.closest('details').open){
      for(let el of $$('.gp'))el.open=el===active.closest('details')
    }
    let a=active.getBoundingClientRect(),toc=by('trai'),tc=toc.getBoundingClientRect();
    if(a.bottom>tc.bottom-25||a.top<tc.top+38)toc.scrollTop+=a.top-tc.top-tc.height*.38;
   }
   if(chapters.some(u=>id(u)===current)&&y>240&&st.loc!==current){st.loc=current;save()}
   if(rightMode!=='fig'&&!by('phai').contains(document.activeElement)){
    if(rightMode==='notes'||term===null){showSide();by('phai').scrollTop=0}
   }
 }
 let seen=null,dist=Infinity;
 for(let el of drawings){
  let q=el.getBoundingClientRect(),d=Math.min(Math.abs(q.top-innerHeight*.39),Math.abs(q.bottom-innerHeight*.39));
  if(q.top<=innerHeight*.39&&q.bottom>=innerHeight*.39)d=0;
  if(d<dist){dist=d;seen=el.id.slice(4)}
 }
 if(lastFig!==seen){
   lastFig=seen;if(rightMode==='fig'&&!pinned&&!manual){showFig();by('phai').scrollTop=0}
 }
}
const requestTrack=()=>{if(n&&!raf)raf=requestAnimationFrame(track)};
function switchRes(){
 if(!n)return;
 let smallL=matchMedia('(max-width: 880px)').matches,smallR=matchMedia('(max-width: 1110px)').matches;
 if(!smallL)root.classList.remove('lshow');if(!smallR)root.classList.remove('rshow');
 $('.switch-l').setAttribute('aria-expanded',smallL?root.classList.contains('lshow'):!root.classList.contains('noleft'));
 $('.switch-r').setAttribute('aria-expanded',smallR?root.classList.contains('rshow'):!root.classList.contains('noright'));
 requestTrack()
}
function jump(key){
 if(!by(key))return;
 if(by('hop').open)by('hop').close();
 root.classList.remove('lshow','rshow');
 if(location.hash!=='#'+key)history.pushState(null,'','#'+key);
 by(key).scrollIntoView({block:'start'});requestTrack()
}
let pop='',queue=[],round=0,points=0,zoom=1,zoomed=null,searchIndex=[];
function dialog(type,label,html,focus=''){
 const w=by('hop');pop=type;w.className=type;w.setAttribute('aria-labelledby','dialog-title');
 by('hop-tren').innerHTML=`<h2 id="dialog-title">${esc(label)}</h2>${btn('close','close','Đóng','bare')}`;
 by('hop-ruot').innerHTML=html;
 if(!w.open)w.showModal();
 by('hop-ruot').scrollTop=0;
 if(focus)$(focus,w)?.focus({preventScroll:true})
}
function enlarge(key){
 const f=getFig(key);zoomed=key;zoom=1;
 dialog('large',f.title,`<div class="viewbar">
 <button data-nextfig="-1" aria-label="Hình trước" ${!f.j?'disabled':''}>${icon('left')}</button><b>${f.label} · ${f.j+1}/${figList.length}</b>
 <button data-nextfig="1" aria-label="Hình tiếp" ${f.j===figList.length-1?'disabled':''}>${icon('right')}</button>
 ${f.pic?`<span>${ext(f.page)}</span>${btn('minus','minus','Thu nhỏ')}<button data-act="fit">100%</button>${btn('plus','plus','Phóng to')}`:`<button data-reset="${key}">${icon('review')} Đặt lại</button>`}
 <button data-pair="${key}">So hình</button><button data-pin="${key}">${icon('pin')} ${pinned===key?'Bỏ ghim':'Ghim'}</button></div>
 ${f.pic?`<div id="light"><img src="${priv.get(key)||'trich/'+key+'.png'}" alt="${esc(f.title)}"></div><p class="caption">${rich(f.note)}</p>`:`<div class="overlive">${sim(f)}</div>`}
 <button class="textlink" data-jump="fig-${key}">Đến hình trong bài ${icon('next')}</button>`)
}
function magnify(factor){
 if(!by('light'))return;
 zoom=Math.max(.5,Math.min(4,factor));let img=$('#light img');
 img.style.width=(zoom*100)+'%';img.style.maxHeight=zoom>1?'none':'58vh';
 $('[data-act="fit"]').textContent=Math.round(100*zoom)+'%'
}
let pairKeys=[];
function plans(){
 const pic=(page,j=1)=>D.figs.filter(f=>f.page===page)[j-1]?.id;
 // Một cặp đo hai câu hỏi. Vẫn dùng được khi chỉ có đồ thị tự dựng.
 return ({
  5:[
   ['Đổi bảng ký hiệu',pic(68,2)||'letters','alphabet','Giữ chữ Y và chuyển từ DNA sang protein. Còn bao nhiêu nghĩa trong từng bảng?',11],
   ['Đếm đúng thứ',pic(74,1)||'region','splice','Thử cho 15 rồi 5 bản dài. Đếm đoạn I và đoạn II. Từ tổng ở phần chung, bạn biết được gì về từng loại?',10],
   ['Mức và dòng',pic(75)||'splice','balance','Một bản tin mới được tạo thành và tổng bản tin đang có có phải cùng đại lượng? Tìm hai cách kết thúc ở 8.',12]],
  19:[
   ['Tên và địa chỉ','tree','path','Chọn tệp B ở bên trái. Bắt đầu từ nhap rồi từ A ở bên phải. Đích có đổi khi tên đường đi đổi không?',11],
   ['Dòng kết thúc',pic(202)||'pipe','newline','Lệnh wc mặc định cho ba số. Khi tắt dấu xuống dòng cuối, số LF và số học sinh có đổi cùng nhau không?',27],
   ['Hai thứ tự lọc','pipe','order','Đọc dòng có B02 trước khi đếm. Khi nào B02 lẫn vào và khi nào B03 bị bỏ sót?',32]],
  24:[
   ['Tìm ô đổi',pic(244,1)||'s1',pic(252,2)||'s13','Dùng tr. 244 bên trái và tr. 252 bên phải. Giữ cùng tên hàng. So lần lượt C1, C2, C3 rồi ba cột P. Tìm ô đổi, tính độ thay đổi của trung bình P trước khi mở lời giải.',13],
   ['Giữ hay bỏ C2',pic(248,2)||'s9',pic(254,1)||'audit','So tr. 248 với tr. 254. Một lần vẫn đủ ba phần tử C, lần kia chỉ còn hai. Đọc lại cột C2 và giải thích giá trị nào đã thay đổi hoặc vắng mặt.',15],
   ['Đọc cột FDR',pic(251,3)||'s11','ladder','Phân biệt cột p thô và cột hiệu chỉnh. Dùng năm mã giả bên phải để thử trường hợp trượt riêng bậc đầu. Các mã giả minh họa quy tắc, không khôi phục hàng trong sách.',11]],
  25:[
   ['Gộp hay tách','denom','strata','Chọn lại nhóm dự ôn rồi tách theo nền. Các tổng có khôi phục được đủ bốn ô ban đầu không?',9],
   ['Mã ghép','pairs','identity','Có thể tìm một thay đổi âm trong từng hình không? Dữ kiện nào cho phép khẳng định nó thuộc về cùng một người?',6],
   ['Ý nghĩa của p',pic(262)||'coin','size','Giữ câu hỏi hai phía. p đang so độ xa trong mô hình hay đang đo độ lớn của hiệu? Đổi giữa A và C ở hình bên phải.',8]]
 })[n]
}
function compare(key='',index=0){
 let plan=plans()[index],f=getFig(key),q=plans().find(p=>p.slice(1,3).includes(key));
 if(!f)pairKeys=[plan[1],plan[2]];
 else if(pinned&&pinned!==key)pairKeys=[pinned,key];
 else if(q)pairKeys=[q[1],q[2]];
 else pairKeys=[key,(figList.find(t=>t.unit===f.unit&&t.pic!==f.pic)||figList.find(t=>t.key!==key&&t.unit>=f.unit)||figList[0]).key];
 if(pairKeys[1]==='alphabet'){states.alphabet={a:2};repaint('alphabet');if(pairKeys[0]==='letters'){states.letters={a:1};repaint('letters')}}
 if(pairKeys[0]==='s1'&&pairKeys[1]==='s13'){states.s13={a:1};repaint('s13')}
 if(pairKeys[0]==='s9'&&pairKeys[1]==='audit'){states.s9={a:0};states.audit={a:3};repaint('s9');repaint('audit')}
 showCompare()
}
function showCompare(){
 let picked=plans().find(p=>p[1]===pairKeys[0]&&p[2]===pairKeys[1]);
 const half=(key,j)=>{
  let f=getFig(key);
  return `<section class="half" data-half="${j}"><select aria-label="Hình ${j?'phải':'trái'}" data-swap="${j}">${figList.map(k=>`<option value="${k.key}" ${k.key===key?'selected':''}>${k.pic?'Tr. '+k.page:k.label} · ${esc(k.title)}</option>`).join('')}</select>
  <div class="figbar"><b>${f.pic?'Tr. '+f.page+' · ':''}${f.label}</b><span>
  ${f.pic?`<button title="Phóng 150%, 200% hoặc vừa khung" data-zoomhalf="${j}">100%</button>`:`<button data-reset="${key}">${icon('review',15)} Đặt lại</button>`}
  <button data-jump="fig-${key}">Về bài ${icon('next',15)}</button></span></div>
  ${f.pic?`<h3>${esc(f.title)}</h3>${photo(f)}`:sim(f)}</section>`
 };
 dialog(n===24&&picked?.[0]==='Tìm ô đổi'?'compare masked':'compare','So hai hình · Chương '+pad(n),`<div class="gchoice">${plans().map((q,i)=>`<button data-plan="${i}" aria-pressed="${q[0]===picked?.[0]}">${q[0]}</button>`).join('')}</div>
 <p>${picked?rich(picked[3])+' <button class="textlink" data-jump="m'+picked[4]+'">Mục '+n+'.'+picked[4]+' ↗</button>':'Chọn hai hình từ danh sách. Trước khi đọc lời giải, gọi tên một điều giữ nguyên và một điều đã thay đổi.'}</p>
 ${n===24&&picked?.[0]==='Tìm ô đổi'?'<details class="think reveal"><summary>Kiểm tra sau khi tìm ô đổi</summary><p>TP53 ở cột P2 giảm 284 đơn vị. Chia cho ba lần đo, trung bình P giảm khoảng 94,67. C giữ nguyên nên hiệu C trừ P tăng từ 436,50 lên khoảng 531,17. Chưa có căn cứ coi đây là hai lần đo của cùng một đối tượng.</p></details>':''}<div class="halves">${pairKeys.map(half).join('')}</div>`)
}
function gallery(mode='all'){
 const list=figList.filter(f=>mode==='all'||(mode==='book'?f.pic:!f.pic));
 dialog('gallery','Học qua hình',`<div class="gchoice"><button data-pair="">So hai hình</button>${D.figs.length?[['all','Tất cả'],['book','Trích sách'],['try','Hình tương tác']].map(([k,t])=>`<button data-gallery="${k}" aria-pressed="${mode===k}">${t}</button>`).join(''):''}<small>${list.length} hình</small>${D.online&&!priv.size?kitButton():''}</div>
 ${list.map(f=>`<div class="gitem"><button data-zoom="${f.key}" title="Mở hình">${f.pic?`<img loading="lazy" src="${priv.get(f.key)||'trich/'+f.key+'.png'}" alt="">`:icon('chart',29)}</button>
 <button data-jump="fig-${f.key}"><small>${f.label} · ${f.pic?'Tr. '+f.page:'Tương tác'}</small>${esc(f.title)}</button>
 <button data-zoom="${f.key}" aria-label="Xem lớn">${icon('zoom')}</button></div>`).join('')}`)
}
function repaint(key,except){
 const state=states[key],body=art.render(key,state);
 for(let el of $$('[data-model="'+key+'"]')){
  let input=except&&el.contains(except),focus=el.contains(document.activeElement)?document.activeElement:null;
  if(input){
    const holder=document.createElement('div');holder.innerHTML=body;
    // Giữ nguyên con trượt đang kéo và nhãn của nó để không mất thao tác chuột hoặc bàn phím.
    const sync=(a,b)=>{
      if(a===except)return;
      if(!a.contains(except)){a.replaceWith(b);return}
      const children=[...b.childNodes];if(a.childNodes.length!==children.length)return;
      children.forEach((node,j)=>sync(a.childNodes[j],node))
    };
    sync(el,holder)
  }else{
    let k=focus?.matches('[data-v]')?'[data-v="'+focus.dataset.v+'"][data-n="'+focus.dataset.n+'"]':focus?.matches('[data-sign]')?'[data-sign="'+focus.dataset.sign+'"]':'';
    el.innerHTML=body;if(k)$(k,el)?.focus({preventScroll:true})
  }
 }
 requestTrack()
}
function tweak(el){
 let key=el.closest('[data-model]').dataset.model,state=states[key],k=el.dataset.v||el.dataset.s,v=+(el.dataset.n??el.value);
 if(el.hasAttribute('data-sign')){
  let j=+el.dataset.sign,ds=[...(state.ds||'11111')];ds[j]=ds[j]==='1'?'0':'1';state.ds=ds.join('')
 }else if(/^s\d+$/.test(key)){
  let i=+key.slice(1);
  if(i===8&&k==='n')state.a=-1;
  window.Stats.set(i,state,k,v)
 }else{
  if(key==='path'&&k==='a')state.j=0;
  state[k]=v
 }
 repaint(key,el.matches('input')?el:null)
}

function grade(el,pick=null){
 let key=el.dataset.quiz,q=findQ(key).q,ok=pick===q[4],fresh=el.dataset.solved!=='yes',assist=el.dataset.help==='yes',quick=el.hasAttribute('data-quick');
 if(pick===null){el.dataset.help='yes';el.dataset.solved='yes'}
 if(pick!==null&&fresh){
   const now=Date.now(),old=st.q[key],clean=ok&&!assist;st.start??=now;
   let spaced=clean&&!!old?.base&&now-old.base>=ONE;
   let base=clean?old?.base||now:null;
   let step=spaced?Math.min((old?.step||0)+1,4):clean?(old?.step||0):0;
   if(spaced)base=now;
   st.q[key]={last:now,ok,assist,base,spaced:clean&&(spaced||!!old?.spaced),step,tries:(old?.tries||0)+1,due:clean?now+[1,3,7,14,30][step]*ONE:now};
   if(quick&&clean)points++;
   save();stats()
 }
 const choices=$$('.ans',el),letter=choices.findIndex(v=>+v.dataset.pick===q[4]);
 choices.forEach(b=>{let j=+b.dataset.pick;
  b.classList.toggle('ok',j===q[4]);b.classList.toggle('miss',j===pick&&!ok);
  b.disabled=true;b.setAttribute('aria-pressed',j===pick)
 });
 el.dataset.solved='yes';
 const [idx,wrong]=D.remedy[key];
 const help=pick!==null&&!ok?`<div class="fix"><p>${rich(wrong[pick])}</p><button data-jump="m${idx}">Xem lại ${num(unitOf('m'+idx))} · ${esc(unitOf('m'+idx).short)} ${icon('next',14)}</button></div>`:'';
 $('.feedback',el).innerHTML=`<b class="${pick!==null&&!ok?'warn':''}">${pick===null?'Lời giải':ok?'Đúng':'Chưa đúng'} · ${'ABC'[letter]}${pick!==null&&!ok?' là đáp án đúng':''}</b>${help} ${rich(q[5])}`;
 $('.qfoot',el).innerHTML=quick?`<button data-act="nextquiz" class="primary">${round+1<queue.length?'Câu sau':'Xem kết quả'} ${icon('next')}</button><button data-jump="${findQ(key).place}">Đọc lại mục này</button>`:`<button data-retry>Thử lại</button><small>${pick===null?'Chưa tính điểm':scoreLabel(st.q[key])}</small>`;
 if(quick)$('[data-act="nextquiz"]',el).focus({preventScroll:true})
}
function redo(el){const holder=document.createElement('div');holder.innerHTML=quizHTML(findQ(el.dataset.quiz));const child=holder.firstElementChild;el.replaceWith(child);$('.ans',child).focus({preventScroll:true})}
function review(){
 const due=dueNow(),fresh=questions.filter(it=>!st.q[it.k]),latest=questions.filter(it=>st.q[it.k]).sort((a,b)=>st.q[a.k].due-st.q[b.k].due);
 dialog('review','Sổ ôn · Chương '+pad(n),`<p>${questions.length-fresh.length}/${questions.length} câu đã làm. ${fresh.length} câu chưa thử. ${due.length} câu sai, có trợ giúp hoặc đã đến hẹn.</p>
 <div class="row">${btn('five','','Luyện 5 câu','primary','Luyện 5 câu')+btn('due','','Câu cần ôn','outline','Cần ôn · '+due.length)+btn('all','','Ôn hết','outline','Luyện toàn chương')}</div>
 <p><small>Lượt ngắn ưu tiên câu cần ôn rồi đến câu chưa làm. Tự trả lời đúng ở hai lần cách nhau ít nhất 24 giờ mới tính là nhớ lại. Xem lời giải trước khi chọn không được tính là một lần đúng. Lịch ôn trắc nghiệm lùi dần từ 1 tới 3, 7, 14 và 30 ngày. Câu sai quay lại ngay.</small></p>
 <div class="row"><button class="textlink" data-jump="ca">Bài vận dụng ${icon('next')}</button><button class="textlink" data-jump="hen">Ôn ngày 1 và 7 ${icon('next')}</button></div>
 <details class="info"><summary>Đã làm và lịch ôn</summary>${latest.map(it=>`<button class="srcrow" data-jump="${it.place}"><b>${it.label}</b> <span>${scoreLabel(st.q[it.k])}</span> <small>${st.q[it.k].due<=Date.now()?'Ôn ngay':absDate(st.q[it.k].due)}</small></button>`).join('')||'<p>Chưa có câu nào được chấm.</p>'}</details>
 <details class="info"><summary>Sao lưu hoặc chuyển máy</summary><p>Ghi chú, đánh dấu, lựa chọn tự chấm và lịch ôn của chương này ở trong trình duyệt hiện tại. Chỉ dùng tệp sao lưu của chính bạn. Khi khôi phục, bản ghi chương này sẽ được thay bằng bản bạn chọn.</p><div class="row"><button data-act="export" class="outline">Tải bản ghi</button><label class="outline restore">Chọn bản ghi<input type="file" id="backup" accept="application/json"></label></div></details>`)
}
function practice(type){
 const due=dueNow();round=points=0;
 queue=type==='due'?due:type==='all'?questions:[...due,...questions.filter(it=>!st.q[it.k]),...questions.filter(it=>st.q[it.k]&&!due.includes(it)).sort((a,b)=>st.q[a.k].due-st.q[b.k].due)].slice(0,5);
 if(!queue.length)return dialog('round','Chưa có câu nào cần ôn','<p>Bạn có thể luyện trước năm câu trong chương.</p><button data-act="five" class="primary">Luyện 5 câu</button>');
 showRound()
}
function showRound(){
 if(round>=queue.length){
  dialog('round','Đã hết lượt ôn',`<h3>${points} / ${queue.length} câu đúng</h3><p>Điểm chỉ tính câu bạn tự trả lời trước khi mở lời giải. Ôn tiếp từ những câu còn vướng hoặc viết lại câu trả lời cho bài vận dụng.</p><div class="row"><button class="primary" data-act="review">Xem sổ ôn</button><button class="outline" data-jump="ca">Bài vận dụng</button></div>`);return
 }
 dialog('round','Câu '+(round+1)+' / '+queue.length,quizHTML(queue[round],true),'.ans')
}
function kitOpen(){
 if(!D.online)return;
 if(priv.size){gallery('book');return}
 dialog('kitBox','Đọc cùng ảnh sách trên máy',`<p>Bản web đã có đủ lời giải thích và mô hình. Để chèn thêm các vùng trích vào đúng chỗ, chọn tệp <b>${esc(D.kit.name)}</b> ở bộ bốn chương đợt A. Ảnh được bổ sung riêng cho trang đang mở.</p>
 <p>Ảnh được đọc ngay trong bộ nhớ của thẻ này. Trang không tải tệp lên mạng và không ghi ảnh vào sổ ôn. Khi chuyển sang một chương khác hoặc tải lại, bạn có thể chọn lại tệp. Bản đọc tại máy đã gắn ảnh sẵn.</p>
 <label class="outline restore">${icon('book')} Chọn tệp từ máy<input type="file" id="bookfile" accept=".bsa"></label>
 <p id="kit-status" role="status"></p>`)
}
async function importBook(file){
 if(!file||!D.online||priv.size)return;
 const line=by('kit-status');
 const feedback=txt=>{if(line?.isConnected)line.textContent=txt};
 try{
  if(file.size!==D.kit.size||!window.crypto?.subtle)throw Error();
  feedback('Đang đối chiếu tệp…');
  const bytes=await file.arrayBuffer();
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(hash!==D.kit.sha)throw Error();
  if(!line.isConnected||!by('hop').open||priv.size)return;
  const offset=new DataView(bytes).getUint32(0,true)+4,info=JSON.parse(new TextDecoder().decode(bytes.slice(4,offset)))[n];
  const ordered=info.map(f=>[f,by('m'+f.u).querySelector('.at-'+f.pos)]);
  if(!ordered.every(([f,t])=>t&&offset+f.off+f.size<=file.size))throw Error();
  const pos=scrollY,where=by(current),y=where?.getBoundingClientRect().top;
  for(let [f,t] of ordered){
    priv.set(f.id,URL.createObjectURL(new Blob([bytes.slice(offset+f.off,offset+f.off+f.size)],{type:'image/png'})));
    D.figs.push(f);t.insertAdjacentHTML('beforebegin',inlineFig(unitOf('m'+f.u),f))
  }
  drawings=$$('figure');
  const order=new Map(drawings.map((el,i)=>[el.id.slice(4),i]));
  figList.sort((a,b)=>order.get(a.key)-order.get(b.key)).forEach((f,j)=>f.j=j);
  searchIndex=[];manual=null;lastFig=null;
  for(const s of $$('[data-act="kit"] span'))s.textContent='Ảnh đã mở';
  stats();showSide();by('hop').close();
  if(y<0&&pos>0)scrollBy(0,where.getBoundingClientRect().top-y);
  say('Đã chèn '+priv.size+' vùng trích vào chương '+pad(n)+'.');
  requestTrack()
 }catch(e){
  feedback('Tệp chưa khớp với bản này. Hãy chọn Anh-sach.bsa đi cùng đợt A hoặc mở trực tiếp bản đọc tại máy.')
 }
}
function quick(){
 let q=D.quick;
 dialog('quick','Đọc nhanh · Chương '+pad(n),`<div class="mini"><h2>${esc(q.title)}</h2>
 <p>${rich(q.core[0])}</p>
 ${n===24?table([['A trừ B','Buổi 1','Buổi 2','Buổi 3','Trung bình'],['Lần đầu','+1','+2','+3','+2'],['Đổi số','−4','+2','+8','+2']]):''}
 <p>${rich(q.core[1])}</p><p>${rich(q.core[2])}</p></div>
 <h3>Đọc tiếp theo điểm còn vướng</h3>
 ${q.steps.map(([first,end,t])=>`<div class="qstep"><p>${rich(t)}</p>${chapters.filter(u=>u.i>=first&&u.i<=end).map(u=>`<button class="textlink" data-jump="${id(u)}"><b>${num(u)}</b> ${esc(u.short)} ${icon('next',14)}</button>`).join('')}</div>`).join('')}
 <button class="primary" data-jump="ca">Thử bài vận dụng ${icon('next')}</button>`)
}
function marks(){
 const links=[...new Set([...Object.keys(st.marks).filter(k=>st.marks[k]),...Object.keys(st.notes).filter(k=>st.notes[k].trim())])];
 dialog('marks','Mục đã lưu và ghi chú',links.map(k=>`<button class="hit" data-jump="${esc(k)}"><b>${esc(noteTitle(k))}</b><span>${esc(st.notes[k]||'Đã đánh dấu')}</span></button>`).join('')||'<p>Chọn dấu trang cạnh tên mục hoặc viết một ghi chú trong cột bên phải.</p>')
}
function search(){
 if(!searchIndex.length){
  searchIndex=[...D.glossary.map(([i,vi,en,ex],j)=>({id:'m'+i,idx:j,title:vi+' · '+en,label:'Thuật ngữ',text:ex})),...chapters.map(u=>({id:id(u),title:num(u)+' · '+u.title,label:pages(u),text:u.t+' '+u.short+' '+u.blocks.map(b=>b.slice(1).flat(2).join(' ')).join(' ')})),...figList.map(f=>({id:'fig-'+f.key,title:f.title,label:f.pic?'Tr. '+f.page:'Hình · '+f.label,text:f.note||''})),{id:'ca',title:D.final.title,label:'Vận dụng',text:D.final.task}];
  for(let v of searchIndex){v.a=fold(v.title);v.b=fold(v.text)}
 }
 dialog('find','Tìm trong chương',`<input id="query" type="search" aria-label="Tìm trong chương" placeholder="Tên mục, thuật ngữ, cách tính…"><div id="results"></div>`,'#query');matches('')
}
function matches(input){
 let q=fold(input);
 const list=!q?searchIndex.filter(v=>v.idx===undefined&&!v.id.startsWith('fig-')):[...searchIndex.filter(v=>v.a.includes(q)),...searchIndex.filter(v=>!v.a.includes(q)&&v.b.includes(q))];
 by('results').innerHTML=list.map(v=>`<button class="hit" data-jump="${v.id}" ${v.idx!==undefined?'data-showterm="'+v.idx+'"':''}><small>${v.label}</small><b>${esc(v.title)}</b></button>`).join('')||'<p>Chưa tìm thấy. Hãy thử một cụm ngắn hơn.</p>'
}
async function copy(k){
 const text=codes[k];
 try{await navigator.clipboard.writeText(text);say('Đã chép mã')}
 catch(e){dialog('copy','Chép mã',`<textarea rows="10" readonly>${esc(text)}</textarea><p>Nhấn Ctrl + C để chép.</p>`);$('#hop textarea').select()}
}
function backup(){
 const url=URL.createObjectURL(new Blob([JSON.stringify({edition:'biostar-a-1',chapter:n,data:st},null,2)],{type:'application/json'}));
 let a=document.createElement('a');a.href=url;a.download='So-'+D.key+'-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
let restored;
async function restore(file){
 if(!file)return;
 try{
  if(file.size>4000000)throw Error();
  const {edition,chapter,data:v}=JSON.parse(await file.text());
  if(edition!=='biostar-a-1'||chapter!==n)throw Error();
  let clean={q:{},notes:{},read:{},marks:{},essay:{}};
  for(let type of ['q','notes','read','marks','essay']){
   if(!v[type]||typeof v[type]!=='object'||Array.isArray(v[type]))throw Error();
   for(let [k,x]of Object.entries(v[type])){
    if(type==='q'){
      if(!findQ(k)||!Number.isFinite(x?.due)||!Number.isFinite(x?.last)||typeof x.ok!=='boolean'||!Number.isInteger(x.step)||x.step<0||x.step>4||(!Number.isFinite(x.base)&&x.base!=null))throw Error()
    }else if(type==='essay'){
      if(!(/^(day1|day7|case)$/.test(k)&&typeof x==='string'||/^ok[012]$/.test(k)&&typeof x==='boolean'))throw Error()
    }else if(!anchors.some(el=>el.id===k)||typeof x!==(type==='notes'?'string':'boolean'))throw Error();
    clean[type][k]=x
   }
  }
  if(v.loc&&chapters.some(u=>id(u)===v.loc))clean.loc=v.loc;
  if(Number.isFinite(v.start))clean.start=v.start;
  restored=clean;
  dialog('restore','Khôi phục sổ '+D.key+'?',`<p>Tệp có ${Object.keys(clean.q).length} câu và ${Object.keys(clean.notes).length} mục ghi chú. Xác nhận để thay bản ghi hiện trên trình duyệt.</p><div class="row"><button class="outline" data-act="close">Hủy</button><button class="primary" data-act="apply">Khôi phục</button></div>`)
 }catch(e){say('Không thể đọc bản ghi này. Kiểm tra tệp và đúng mã chương.')}
}

const setFont=v=>{let size=Math.max(16,Math.min(23,Number(v)||18));root.style.setProperty('--size',size+'px');store('size',size);if(by('fsize'))by('fsize').textContent=size+' px';requestTrack()};
function action(type,el){
 switch(type){
 case 'theme':{
   let t=root.dataset.theme==='sang'?'toi':'sang';root.dataset.theme=t;
   try{localStorage.setItem('ba.bsb.v1.theme',t)}catch(e){}
   break
 }
 case 'type':dialog('typeBox','Điều chỉnh trang',`<p>Cỡ chữ phần đọc</p><div class="row sizes"><button data-act="smaller" aria-label="Chữ nhỏ lại">${icon('minus')}</button><b id="fsize">${get('size',18)} px</b><button data-act="bigger" aria-label="Chữ lớn lên">${icon('plus')}</button><button class="textlink" data-act="default">Mặc định</button></div>
 <button class="outline" data-act="theme">${icon('theme')} Đổi sáng / tối</button>
 ${n?'<button class="outline" data-act="reader">Đọc một cột / ba cột</button>':''}`);break
 case 'smaller':case 'bigger':case 'default':setFont(type==='default'?18:+get('size',18)+(type==='bigger'?1:-1));break
 case 'reader':{
  const one=!root.classList.contains('noleft')||!root.classList.contains('noright');
  root.classList.toggle('noleft',one);root.classList.toggle('noright',one);by('hop').close();switchRes();break
 }
 case 'left':case 'right':{
  let isL=type==='left',small=matchMedia(isL?'(max-width: 880px)':'(max-width: 1110px)').matches;
  root.classList.remove(isL?'rshow':'lshow');
  root.classList.toggle(small?(isL?'lshow':'rshow'):(isL?'noleft':'noright'));
  if(small)root.classList.remove(isL?'noleft':'noright');
  if(!isL&&el.classList.contains('switch-r')&&by('bat-dau').getBoundingClientRect().top>innerHeight*.6&&!small)jump('bat-dau');
  switchRes();break
 }
 case 'hide':root.classList.remove('lshow','rshow');switchRes();break
 case 'close':by('hop').close();break
 case 'follow':manual=pinned=null;updatePins();showSide();break
 case 'auto-word':term=null;showWord();break
 case 'search':search();break
 case 'gallery':gallery();break
 case 'plus':magnify(zoom+.25);break
 case 'minus':magnify(zoom-.25);break
 case 'fit':magnify(1);break
 case 'review':review();break
 case 'five':case 'due':case 'all':practice(type);break
 case 'nextquiz':round++;showRound();break
 case 'kit':kitOpen();break
 case 'quick':quick();break
 case 'marks':marks();break
 case 'export':backup();break
 case 'apply':if(restored&&store(n,restored))location.reload();else say('Chưa thể khôi phục, hãy kiểm tra quyền lưu của trình duyệt.');break
 }
}
function figTravel(step,large){
 let v=getFig(large?zoomed:by('side').dataset.last),f=figList[v.j+step];
 if(!f)return;
 if(large)enlarge(f.key);
 else{if(pinned)pinned=f.key;else manual=f.key;updatePins();showFig(true)}
}
document.addEventListener('click',event=>{
 let el=event.target.closest('button,a');
 if(!el||el.disabled||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 let d=el.dataset;
 if(d.act){action(d.act,el);return}
 if(el.matches('a[href^="#"]')){
   let key=el.getAttribute('href').slice(1);
   if(by(key)){event.preventDefault();jump(key)}return
 }
 if(d.jump){jump(d.jump);if(d.showterm!==undefined){term=+d.showterm;revealRight('word')}return}
 if(d.go!==undefined){jump(+d.go===21?'ca':'m'+d.go);return}
 if(d.tab){rightMode=d.tab;showSide();by('phai').scrollTop=0;return}
 if(d.term!==undefined){term=+d.term;showWord();return}
 if(d.copy!==undefined){copy(+d.copy);return}
 if(d.v||d.sign!==undefined){tweak(el);return}
 if(d.reset){states[d.reset]={};repaint(d.reset);say('Đã đặt lại hình');return}
 if(d.pin){if(by('hop').open)by('hop').close();pin(d.pin);return}
 if(d.zoom){enlarge(d.zoom);return}
 if(d.pair!==undefined){compare(d.pair);return}
 if(d.plan!==undefined){compare('',+d.plan);return}
 if(d.zoomhalf!==undefined){
  let img=$('.compare .half[data-half="'+d.zoomhalf+'"] .imgBtn img');if(!img)return;
  let v=(+(img.dataset.scale||0)+1)%3;img.dataset.scale=v;img.style.width=100+50*v+'%';img.style.maxHeight=v?'none':'550px';el.textContent=100+50*v+'%';return
 }
 if(d.step){figTravel(+d.step,false);return}
 if(d.nextfig){figTravel(+d.nextfig,true);return}
 if(d.gallery){gallery(d.gallery);return}
 if(d.mark){
  const yes=st.marks[d.mark]=!st.marks[d.mark];el.setAttribute('aria-pressed',yes);save();
  say(yes?'Đã đánh dấu trong Mục đã lưu':'Đã bỏ dấu');return
 }
 if(d.read){
  const yes=st.read[d.read]=!st.read[d.read];el.setAttribute('aria-pressed',yes);el.innerHTML=icon('tick')+(yes?' Đã đọc':' Đánh dấu đã đọc');
  save();stats();return
 }
 let quiz=el.closest('[data-quiz]');
 if(quiz){
  if(d.pick!==undefined)grade(quiz,+d.pick);
  if(d.why!==undefined)grade(quiz);
  if(d.retry!==undefined)redo(quiz)
 }
});
document.addEventListener('input',e=>{
 let el=e.target,d=el.dataset;
 if(el.matches('[data-s]'))tweak(el);
 if(d.note){st.notes[d.note]=el.value;save()}
 if(d.essay){
  st.essay[d.essay]=el.value;if(d.essay==='case'&&!st.start&&el.value.trim()){st.start=Date.now();stats()}save()
 }
 if(el.id==='query')matches(el.value)
});
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.dataset.swap!==undefined){
  let i=+el.dataset.swap;
  if(pairKeys[1-i]===el.value)pairKeys[1-i]=pairKeys[i];pairKeys[i]=el.value;showCompare();return
 }
 if(el.id==='tu'){term=+el.value;showWord();by('tu').focus({preventScroll:true})}
 if(el.dataset.grade!==undefined){st.essay['ok'+el.dataset.grade]=el.checked;save();stats()}
 if(el.id==='backup')restore(el.files[0]);
 if(el.id==='bookfile')importBook(el.files[0])
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return;
 if(by('hop').open){
   if(pop==='large'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();figTravel(e.key==='ArrowLeft'?-1:1,true)}
   if(pop==='large'&&e.key==='+')magnify(zoom+.25);
   if(pop==='large'&&e.key==='-')magnify(zoom-.25);
   return
 }
 if(e.key==='Escape')action('hide');
 if(n&&e.key==='/'){e.preventDefault();search()}
});
by('hop').addEventListener('click',e=>{
 if(e.target===by('hop')){let r=by('hop').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)by('hop').close()}
});
by('hop').addEventListener('close',()=>{if(by('hop').open)return;pop='';by('hop-ruot').replaceChildren();requestTrack()});
by('app').innerHTML=nav()+(n?chapter():intro())+footer();
setFont(get('size',18));
if(n){
 anchors=$$('.tracked');drawings=$$('figure');
 stats();showSide();switchRes();
 addEventListener('resize',switchRes,{passive:true});addEventListener('scroll',requestTrack,{passive:true});
 addEventListener('pageshow',stats);
 addEventListener('focus',stats);
 new ResizeObserver(requestTrack).observe($('.reading'));
 document.addEventListener('focusout',e=>{
   if(e.target.matches('[data-note]'))requestAnimationFrame(()=>{if(rightMode==='notes'&&!by('phai').contains(document.activeElement)&&e.target.dataset.note!==current)showNotes()})
 })
}
if(n&&/^#so-[123]$/.test(location.hash)){
 const j=+location.hash.slice(-1)-1;
 requestAnimationFrame(()=>{by('m'+plans()[j][4])?.scrollIntoView();compare('',j);requestTrack()})
}
if(location.hash&&by(location.hash.slice(1)))requestAnimationFrame(()=>{by(location.hash.slice(1))?.scrollIntoView();requestTrack()})
})();